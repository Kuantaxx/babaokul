// Daily and custom sets use the existing test bank and keep each question's own subject.
const isPractice=t=>isChoice(t)&&(t.s===3||t.s===4)
const questionCourse=(t,i)=>isChoice(t)?t.q[i].code.slice(5):t.k
const recordCourses=t=>isPractice(t)?[...new Set(t.q.map((_,i)=>questionCourse(t,i)))]:[t.k]
function recordName(t,display=courseName){
 const list=recordCourses(t)
 return list.length===1?display(list[0]):list.length+' ders · Karma çalışma'
}
const questionTitle=(t,i,q)=>(isPractice(t)?shortName(questionCourse(t,i))+' · ':'')+q.name

// Resolve the latest completed response per question, independently of option order.
// A question counts as recovered only if it was missed before and is now correct.
function practiceHistory(exams,day=today()){
 const seen=new Map(),busy=new Set()
 const days=Array.from({length:7},(_,i)=>({date:coachPlus(day,i-6),count:0}))
 const records=exams.filter(isChoice).sort((a,b)=>(a.gradedAt||a.id)-(b.gradedAt||b.id)||a.id-b.id)
 for(const t of records){
  if(t.status!=='done'){for(const x of t.q)busy.add(tagOf(x));continue}
  const stamp=t.gradedAt||t.id
  if(!Number.isFinite(new Date(stamp).valueOf()))continue
  const date=coachDay(stamp)
  t.q.forEach((x,i)=>{
   const id=tagOf(x),old=seen.get(id),right=t.marks[i][0]
   seen.set(id,{k:questionCourse(t,i),idx:x.idx,stamp,right,empty:!t.answers[i],
    missed:!right||!!old?.missed,flag:t.flags[i],tries:(old?.tries||0)+1})
  })
  const slot=days.find(d=>d.date===date)
  if(slot)slot.count+=t.q.length
 }
 return {seen,busy,days}
}
function practicePool(lessons,kind,h){
 const pool=[]
 for(const k of lessons)choiceBank[k].forEach((q,idx)=>{
  const ref={code:'TEST.'+k,idx},id=tagOf(ref),last=h.seen.get(id)
  if(h.busy.has(id))return
  if(kind==='new'&&last)return
  if(kind==='missed'&&(!last||last.right))return
  if(kind==='flag'&&!last?.flag)return
  pool.push({k,idx,last})
 })
 return pool
}
function pickPractice(pool,n,daily=false,day=today()){
 // All default modes exhaust unseen questions first, regardless of previous mode.
 // A shuffle breaks ties for questions completed in the same attempt.
 const picked=[],counts=new Map(),candidates=pool.slice()
 const turn=Math.floor(Date.parse(day)/86400000)
 const upcoming=new Map(daily?schedule().filter(t=>t.date>=day&&t.date<=coachPlus(day,7)).map(t=>[t.k,t.date]):[])
 const rank=x=>x.last?1:0
 if(!daily)choiceMix(candidates)
 else if(candidates.length)candidates.push(...candidates.splice(0,turn%candidates.length))
 while(picked.length<n&&candidates.length){
  candidates.sort((a,b)=>rank(a)-rank(b)||
   (counts.get(a.k)||0)-(counts.get(b.k)||0)||
   (a.last?.stamp||0)-(b.last?.stamp||0)||
   (daily?(upcoming.get(a.k)||'z').localeCompare(upcoming.get(b.k)||'z'):0))
  const x=candidates.shift()
  picked.push(x);counts.set(x.k,(counts.get(x.k)||0)+1)
 }
 return orderedChoices(picked)
}
function todayPractice(){
 const day=today()
 const all=historyList.filter(t=>isPractice(t)&&t.s===3&&!t.retry&&!t.homework)
 return all.find(t=>t.status==='done'&&coachDay(t.gradedAt||t.id)===day)||all.find(t=>t.status==='exam')
}
function practiceCard(){
 const t=todayPractice()
 const done=t?.status==='done'
 const caption=done?sum(grade(t))+' puan · Çözümleri gör':t?t.answers.filter(Boolean).length+' / 5 yanıt · Devam et':'Önce görmediğin sorular'
 return `<section class="prQuick" aria-label="Kişisel testler">
 ${btn('dailyFive',(done?'<span class="prFive">'+icon('check')+'</span>':'<span class="activityArt" aria-hidden="true"></span>')+'<span><b>Günün 5 Sorusu</b><small>'+caption+'</small></span>'+icon('arrow'),'prDay')}
 ${btn('practice','<span class="activityArt" aria-hidden="true"></span><span><b>Kendi testini oluştur</b><small>Dersi ve süreyi seç</small></span>','prMake')}
 </section>`
}
function startDaily(){
 const active=todayPractice()
 if(active){current=active;openCurrent();return}
 const pool=practicePool(mine(),'all',practiceHistory(historyList))
 if(pool.length<5){
  popup.innerHTML='<h2>Yeni çalışma için yeterli soru yok</h2><p>Yarım kalan testlerdeki soruları ayırdık. Bir testi tamamlayarak yer açabilirsin.</p>'+btn('stats','Çalışmalarımı aç','primary')+btn('close','Geri dön','link')
  popup.showModal()
  return
 }
 startPractice(pickPractice(pool,5,true),3,0)
}
function startPractice(refs,kind,minutes){
 if(!refs.length)return
 course=refs[0].code.slice(5);scenario=kind;form=choiceForm;duration=minutes
 begin(refs,false,true)
}
function practiceBuilder(subject='',mode='all'){
 const h=practiceHistory(historyList)
 const selected=new Set(subject?[subject]:mine())
 const modes=[['all','Tümü'],['new','Yeni'],['missed','Yanlış ve boş'],['flag','İşaretli']]
 const group=(name,items,init)=>`<div class="prOptions" data-setting="${name}">${items.map(([val,title])=>`<button class="tab" type="button" data-pref="${val}" aria-pressed="${val===init}">${title}</button>`).join('')}</div>`
 const pending=historyList.filter(t=>isPractice(t)&&!t.retry&&t.status==='exam')
 show('testHub',`<section class="narrow prBuild">
 ${btn('testList',icon('back')+'Tüm testler','link')}
 ${pageHeading('write','Kendi testini oluştur','Bir veya birkaç ders seç. Bu çalışma sınav ortalamanı değiştirmez.')}
 ${pending.length?'<details class="prPending"><summary>Yarım kalan çalışmalar · '+pending.length+'</summary>'+pending.map(t=>btn('open:0',label(t)+' · '+t.answers.filter(Boolean).length+' yanıt '+icon('arrow'),'btn','data-id="'+t.id+'"')).join('')+'</details>':''}
 <section class="panel">
 <h2>Dersler <small id="prSelected"></small></h2>
 <div class="prBulk"><button id="prMine" class="link">Derslerim</button><button id="prAll" class="link">Tümünü seç</button><button id="prClear" class="link">Temizle</button></div>
 <input id="prSearch" type="search" aria-label="Ders ara" placeholder="Ders ara…">
 <p id="prEmpty" role="status" hidden>Eşleşen ders yok.</p>
 <div class="prLessons">${keys.map(k=>`<button type="button" data-lesson="${k}"><span>${shortName(k)}</span><b aria-hidden="true">✓</b></button>`).join('')}</div>
 <h2>Soru havuzu</h2>${group('mode',modes,mode)}
 <small id="prPool"></small>
 <h2>En fazla kaç soru?</h2>${group('count',[[5,5],[10,10],[15,15],[20,20]],5)}
 <h2>Süre</h2>${group('time',[[0,'Süresiz'],[5,'5 dk'],[10,'10 dk'],[20,'20 dk']],0)}
 <div class="prReady"><div id="prPlan" role="status"></div><button id="prStart" class="primary">Başla ${icon('arrow')}</button></div>
 <small>Yarım kalan testlerdeki sorular ayrılır. Seçtiğin ders sayısı soru sayısından fazlaysa derslerin bir kısmı seçilir.</small>
 </section></section>`)
 const root=main.querySelector('.prBuild')
 const search=root.querySelector('#prSearch')
 search.oninput=()=>{
  const needle=courseSearchText(search.value.trim())
  let matches=0
  root.querySelectorAll('[data-lesson]').forEach(el=>{
   const k=el.dataset.lesson
   el.hidden=!courseSearchText(courseName(k)+' '+shortName(k)).includes(needle)
   if(!el.hidden)matches++
  })
  root.querySelector('.prLessons').scrollTop=0
  root.querySelector('#prEmpty').hidden=matches>0
 }
 const value=key=>root.querySelector('[data-setting="'+key+'"] [aria-pressed=true]').dataset.pref
 let pool=[]
 function update(){
  root.querySelectorAll('[data-lesson]').forEach(b=>b.setAttribute('aria-pressed',String(selected.has(b.dataset.lesson))))
  $('#prSelected').textContent=selected.size+' seçili'
  const kind=value('mode')
  pool=practicePool(selected,kind,h)
  const n=Math.min(pool.length,+value('count'))
  const labels={all:'Önce yeni sorular, sonra en uzun süredir çözmediklerin seçilir.',new:'Bitirdiğin testlerde henüz karşına çıkmayan sorular.',missed:'Son denemende yanlış yaptığın veya boş bıraktığın sorular.',flag:'Son denemende bayrakla işaretlediğin sorular.'}
  $('#prPool').textContent=labels[kind]
  $('#prPlan').textContent=!selected.size?'Önce bir ders seç.':n?n+' soru · '+(value('time')==='0'?'Süresiz':value('time')+' dakika'):'Bu seçimde uygun soru yok. Başka bir havuz veya ders seç.'
  $('#prStart').disabled=!n
 }
 root.onclick=e=>{
  const b=e.target.closest('button')
  if(!b||b.dataset.act)return
  if(b.id==='prStart'){
   const refs=pickPractice(pool,+value('count'))
   if(refs.length)startPractice(refs,4,+value('time'))
   return
  }
  if(b.dataset.lesson){
   const k=b.dataset.lesson
   if(selected.has(k))selected.delete(k);else selected.add(k)
  }else if(b.dataset.pref!=null){
   b.parentElement.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
  }else{
   selected.clear();search.value='';search.oninput()
   for(const k of b.id==='prMine'?mine():b.id==='prAll'?keys:[])selected.add(k)
  }
  update()
 }
 update()
}
function practiceMetrics(exams,subject='',parent=false){
 const {seen,days}=practiceHistory(exams)
 const rows=[...seen.values()].filter(x=>!subject||x.k===subject)
 if(!rows.length)return parent?'':'<section class="panel prEmpty"><h2>Test gelişim karnem</h2><p>İlk dört seçenekli testten sonra doğruya çevirdiğin ve tekrar gerektiren soruları burada göreceksin.</p>'+btn('dailyFive','Günün 5 Sorusu','primary')+'</section>'
 const right=rows.filter(x=>x.right).length,improved=rows.filter(x=>x.right&&x.missed).length
 const missing=rows.length-right
 const max=Math.max(1,...days.map(x=>x.count))
 const subjects=keys.map(k=>({k,items:rows.filter(x=>x.k===k)})).filter(x=>x.items.length)
 const groups=subjects.map(({k,items})=>{
  const pending=items.filter(x=>!x.right),fixed=items.filter(x=>x.right&&x.missed)
  const chips=list=>[...new Set(list.map(x=>choiceBank[k][x.idx].name))].map(escapeHtml).join(' · ')
  return `<article class="prTopic">
  <div class="row spread"><b>${shortName(k)}</b><strong>${items.length-pending.length} / ${items.length} doğru</strong></div>
  <div class="prBar"><i style="width:${(1-pending.length/items.length)*100}%"></i></div>
  ${fixed.length?'<p class="prFixed">Düzeltilen sorular · '+chips(fixed)+'</p>':''}
  ${pending.length?'<p>Tekrar · '+chips(pending)+'</p>':''}
  ${!parent&&pending.length?btn('prRepeat:'+k,'Eksikleri çalış'+icon('arrow'),'link'):''}
  </article>`
 }).join('')
 return `<section class="panel prMetrics"><h2>${parent?'Test gelişim karnesi':'Test gelişim karnem'}</h2>
 <p>Dört seçenekli testlerde her sorunun son yanıtı sayılır. Düzelenler, önceden yanlış veya boş olup sonradan doğru yanıtlanan sorulardır.</p>
 <div class="prNumbers">${[[rows.length,'Farklı soru'],[right,'Doğru'],[improved,'Düzelen'],[missing,'Tekrar']].map(([v,l])=>'<div><b>'+v+'</b><span>'+l+'</span></div>').join('')}</div>
 ${subject?'':`<h3>Son 7 gün · Çalışılan soru sayısı</h3><div class="prWeek">${days.map(({date,count})=>`<div><b>${count}</b><div><i style="height:${count*100/max}%"></i></div><span>${dateText(date,{day:'numeric',month:'short'})}</span></div>`).join('')}</div><small>Bitirilen testlerdeki tekrarlar ve boş bırakılan sorular da sayılır.</small>`}
 <details class="prSubjects"><summary>Derslere göre incele · ${subjects.length} ders</summary>${groups}</details>
 </section>`
}
function practiceResults(t){
 if(!isPractice(t))return ''
 return '<div class="prRows">'+recordCourses(t).map(k=>{
  const list=t.marks.filter((m,i)=>questionCourse(t,i)===k)
  return '<div class="row spread"><b>'+shortName(k)+'</b><span>'+list.filter(m=>m[0]).length+' / '+list.length+' doğru</span></div>'
 }).join('')+'</div>'
}
