// A rolling seven-day plan uses weekday limits. Keep calendar dates in Istanbul.
const weekDayIndex=date=>(new Date(date).getUTCDay()+6)%7
const weekStart=date=>coachPlus(date,-weekDayIndex(date))
const weekRange=(a,b)=>dateText(a,a.slice(0,4)===b.slice(0,4)?undefined:{day:'numeric',month:'long',year:'numeric'})+' – '+dateText(b,{day:'numeric',month:'long',year:'numeric'})
const weekBudget=()=>ui.week?.limits?.slice()||Array(7).fill(50)
function weekFocus(day){
 const pairs=Object.entries(ui.week?.reviews||{}).filter(([start,r])=>start<=day&&r.chosenAt>=coachPlus(day,-6)&&r.chosenAt<=day)
 pairs.sort(([a],[b])=>b.localeCompare(a))
 return pairs[0]?.[1].focus||[]
}
function weekDraft(day=today(),limits=weekBudget()){
 const cal=coachCalendar(),exams=schedule(),proposed=[],skipped=[]
 const days=Array.from({length:7},(_,i)=>{
  const date=coachPlus(day,i),tasks=ui.plan.filter(t=>t.date===date)
  const controls=cal.get(date)||[],limit=limits[weekDayIndex(date)]
  const reserved=sum(tasks.map(t=>+t.minutes))+5*controls.length
  return {date,controls,tasks,limit,reserved,used:reserved,exams:exams.filter(t=>t.date===date)}
 })
 const present=(k,kind,note,from,until)=>ui.plan.some(t=>t.k===k&&t.date>=from&&t.date<until&&
  (t.note===note||kind!=='family'&&t.kind===kind))
 let id=Date.now()
 const propose=(k,kind,note,minutes,until,preferred,after='',from=day)=>{
  if(present(k,kind,note,from,until))return
  const available=days.filter(d=>d.date<until&&d.date>after&&d.used+minutes<=d.limit)
  // Favor an emptier day, with a small preference for the target date.
  const cost=d=>(d.used+minutes)/d.limit+Math.abs(Date.parse(d.date)-Date.parse(preferred))/86400000*.13
  const best=available.sort((a,b)=>cost(a)-cost(b))[0]
  if(!best){skipped.push({k,note,minutes});return}
  while(ui.plan.some(t=>t.id===id))id++
  best.used+=minutes
  proposed.push({date:best.date,k,kind,note,minutes,id:id++,done:false})
  return best.date
 }
 const near=exams.filter(t=>t.date>day&&t.date<=coachPlus(day,9))
 for(const {k,date} of near){
  const exam=!!tables[k],kind=exam?'exam':'work'
  const last=coachPlus(date,-1)
  let practice=ui.plan.find(t=>t.date>=day&&t.date<date&&t.k===k&&t.kind===kind)?.date
  if(last>day&&!practice)practice=propose(k,kind,exam?'Bağlam temelli deneme çöz':'Uygulama etkinliğini yap',exam?40:20,last,coachPlus(date,-3))
  if(last<=days[6].date)propose(k,'quick','Kısa tekrar yap',10,date,last,practice||'')
 }
 for(const t of learningPath().topics.filter(t=>t.due&&t.due<=days[6].date&&mine().includes(t.k))){
  const exam=exams.find(x=>x.k===t.k&&x.date>day)
  const until=exam?.date||coachPlus(day,7)
  const due=t.due<day?day:t.due
  if(due<until)propose(t.k,'path',t.title+' · Test tekrarı',5,until,due,coachPlus(due,-1))
 }
 for(const {k,title} of weekFocus(day)){
  const exam=exams.find(t=>t.k===k&&t.date>day)
  const until=exam?.date||coachPlus(day,7)
  propose(k,'family',('Birlikte çalış · '+title).slice(0,90),10,until,day,'',coachPlus(day,-6))
 }
 proposed.sort((a,b)=>a.date.localeCompare(b.date))
 return {days,proposed,skipped}
}
function weekSuggest(){return weekDraft().proposed}
function weekView(){
 const day=today(),limits=weekBudget(),draft=weekDraft(day,limits)
 show('week',`<section class="wkPage">
 ${btn('plan',icon('back')+'Çalışma planım','link')}
 ${pageHeading('calendar','Haftamı dengele','',btn('dates',icon('calendar')+'Sınav tarihleri'))}
 <p>Önündeki yedi gün için süre seç. Dinlenmek istediğin günlerde “Boş” seç. Seçtiğin süreler sonraki haftalarda da geçerli.</p>
 <section class="wkBoard">
 <div class="wkTop"><h2>${weekRange(day,draft.days[6].date)}</h2><b id="wkTotal"></b></div>
 <div class="wkDays">${draft.days.map(({date,limit},i)=>{
  const label=dateText(date,{weekday:'long'}),tag=dateText(date,{month:'short',day:'numeric'})
  return `<div class="wkDay"><label for="wk${i}">${i===0?'Bugün':label}<small>${tag}</small></label>
   <select id="wk${i}" aria-label="${label} için süre" data-limit="${weekDayIndex(date)}">${[0,5,10,15,20,25,30,40,45,50,60,75,90,120,150,180].map(v=>'<option value="'+v+'" '+(limit===v?'selected':'')+'>'+(v?v+' dk':'Boş')+'</option>').join('')}</select>
   <div class="wkLoad"></div></div>`
 }).join('')}</div>
 <div class="wkLegend"><span>Plan ve kontroller</span><span>Seçilen öneriler</span></div>
 <small>Her kişisel kontrol için 5 dakika ayırdık. Mevcut çalışmaları ve kontrol günlerini değiştirmiyoruz.</small>
 <div id="wkWarning" role="status"></div>
 </section>
 <section id="wkIdeas" class="wkBox"></section>
 <details class="wkBox"><summary>Hangi çalışmalarım hesaba katıldı?</summary>
 ${draft.days.map(d=>`<div class="wkExisting"><b>${dateText(d.date)} · ${d.reserved} dk</b>${[...d.exams.map(x=>shortName(x.k)+' yazılısı'),...d.tasks.map(t=>shortName(t.k)+' · '+escapeHtml(t.note)+' · '+t.minutes+' dk'),...d.controls.map(t=>t.title+' · Kontrol · 5 dk')].map(t=>'<small>'+t+'</small>').join('')}</div>`).join('')}
 </details></section>`)
 let chosen=[]
 function render(){
  const {days,proposed,skipped}=weekDraft(day,limits)
  const box=$('#wkIdeas')
  box.innerHTML=`<h2>Çalışma önerilerim</h2>
  <p>Yaklaşan sınavları ve son yedi gündeki aile seçimini dikkate aldık. Süreyi değiştirirsen öneriler yeniden seçilir.</p>
  ${proposed.map((item,i)=>`<label class="selectRow"><input type="checkbox" data-proposal="${i}" checked><span><b>${dateText(item.date)} · ${shortName(item.k)}</b><small>${escapeHtml(item.note)} · ${item.minutes} dk</small></span></label>`).join('')}
  ${skipped.length?'<div class="wkNotice">Uygun gün bulunamadı. Süreyi artırabilir veya çalışmayı kendin ekleyebilirsin.'+skipped.map(x=>'<small>'+shortName(x.k)+' · '+escapeHtml(x.note)+' · '+x.minutes+' dk</small>').join('')+'</div>':''}
  ${!skipped.length&&!proposed.length?'<p>Bu yedi güne eklenecek yeni öneri yok. İstersen ailece bir konu seçin.</p>'+btn('family','Veli özetini aç'+icon('arrow')):''}
  <div class="wkTop">${proposed.length?'<button id="wkAdd" class="primary"></button>':''}${btn('add',icon('plus')+'Kendim ekle','link')}</div>`
  const update=()=>{
   chosen=[...box.querySelectorAll('[data-proposal]:checked')].map(b=>proposed[+b.dataset.proposal])
   const warnings=[]
   days.forEach((d,i)=>{
    const added=sum(chosen.filter(p=>p.date===d.date).map(p=>p.minutes)),used=d.reserved+added
    const pct=m=>d.limit?Math.min(100,100*m/d.limit):m?100:0
    const load=main.querySelectorAll('.wkLoad')[i]
    load.classList.toggle('over',used>d.limit)
    load.innerHTML='<div class="wkTrack"><i style="width:'+pct(d.reserved)+'%"></i><i style="width:'+pct(added)+'%"></i></div><b>'+used+' dk</b>'
    if(used>d.limit)warnings.push(dateText(d.date)+' · '+(used-d.limit)+' dk fazla')
   })
   $('#wkTotal').textContent=(sum(days.map(d=>d.reserved))+sum(chosen.map(p=>p.minutes)))+' / '+sum(limits)+' dk'
   $('#wkWarning').textContent=warnings.length?'Mevcut çalışmalar seçtiğin süreyi aşıyor. '+warnings.join(' · '):''
   const add=$('#wkAdd')
   if(add){add.textContent=chosen.length+' çalışmayı planıma ekle';add.disabled=!chosen.length}
  }
  update()
  box.onchange=update
  if($('#wkAdd'))$('#wkAdd').onclick=()=>{
   if(today()!==day)return weekView()
   ui.plan.push(...chosen)
   ;(ui.week??={}).limits=limits
   persist()
   planner()
  }
 }
 main.querySelectorAll('[data-limit]').forEach(el=>el.onchange=()=>{
  limits[+el.dataset.limit]=+el.value
  ;(ui.week??={}).limits=limits
  persist()
  render()
 })
 render()
}

// Keep evidence from graded work separate from self-reported tasks and activity logs.
function familyData(start,end){
 const within=d=>d>=start&&d<=end
 const done=historyList.filter(t=>t.status==='done'&&Number.isFinite(t.gradedAt||t.id)&&within(coachDay(t.gradedAt||t.id)))
 const full=done.filter(t=>!t.retry&&!t.extra&&!t.personal)
 const checks=done.filter(t=>t.personal)
 const tasks=ui.plan.filter(t=>within(t.date))
 const events=(ui.activity||[]).filter(e=>within(e.day)).reverse()
 const tracked=events.filter(e=>typeof e.solo==='boolean')
 const complete=arr=>sum(arr.map(t=>t.marks.filter(m=>m.every(Boolean)).length))
 const count=arr=>sum(arr.map(t=>t.q.length))
 // Each personal check contains one question. Previously opened questions are not fresh.
 const firstSeen=new Map()
 for(const t of historyList)for(const q of t.q){
  const key=tagOf(q)
  firstSeen.set(key,Math.min(firstSeen.get(key)??Infinity,t.id))
 }
 const fresh=checks.filter(t=>t.q.every(q=>firstSeen.get(tagOf(q))===t.id))
 const metrics=[
  [complete(full)+' / '+count(full),'Tam puanlı soru','Tam denemelerde'],
  [complete(checks)+' / '+count(checks),'Tam puanlı kontrol','İlk kez açılanlarda '+complete(fresh)+' / '+count(fresh)],
  [tracked.filter(e=>e.solo).length+' / '+tracked.length,'Yardımsız görev','İpucu ve tekrar takibi'],
  [tasks.filter(t=>t.done).length+' / '+tasks.length,'Biten çalışma','Planlanan tarihe göre']
 ]
 const examples=[
  ...done.map(t=>({day:coachDay(t.gradedAt||t.id),title:recordName(t,shortName)+' · '+label(t),note:complete([t])+' / '+t.q.length+' soru tam puan',id:t.id})),
  ...events.map(e=>({day:e.day,title:e.title,note:e.solo===true?'Yardımsız tamamlandı':e.solo===false?'Destekle tamamlandı':'Etkinlik tamamlandı'})),
  ...tasks.filter(t=>t.done).map(t=>({day:t.date,title:shortName(t.k)+' · '+t.note,note:'Planda tamamlandı olarak işaretlendi'}))
 ].sort((a,b)=>b.day.localeCompare(a.day))
 const unique=new Map()
 for(const e of examples)if(!unique.has(e.title))unique.set(e.title,e)
 return {metrics,examples:[...unique.values()].slice(0,3),legacy:done.some(t=>!t.gradedAt),events:events.length}
}
function familyView(start=weekStart(today())){
 const current=weekStart(today()),active=start===current,end=active?today():coachPlus(start,6)
 const data=familyData(start,end)
 const range=weekRange(start,end),summary=data.metrics.map(([value,label,desc])=>`<div><b>${value}</b><strong>${label}</strong><small>${desc}</small></div>`).join('')
 const review=ui.week?.reviews?.[start]||{focus:[],notes:[]}
 const options=[],titles=new Set()
 const add=(k,title)=>{
  const id=k+'|'+title
  if(!titles.has(id)){titles.add(id);options.push({k,title})}
 }
 for(const {k,title} of review.focus)add(k,title)
 if(active){
  const plan=coachPlan()
  for(const item of [...plan.due,...plan.later])add(item.k,item.title)
  for(const k of mine())for(const q of courses[k].quiz)add(k,q.title)
 }
 const choice=(i)=>`<label>Birlikte çalışalım · ${i+1}<select class="wkFocus"><option value="">Konu seç</option>${options.map(({k,title},j)=>'<option value="'+j+'" '+(k===review.focus[i]?.k&&title===review.focus[i]?.title?'selected':'')+'>'+shortName(k)+' · '+escapeHtml(title)+'</option>').join('')}</select></label>`
 const prompts=['Bu hafta öğrendiğim bir şey','Zorlanınca denediğim yol','Yeni bir soruda kullanabildiğim bilgi']
 const evidence=data.examples.map(e=>`<div class="wkExample"><div><b>${escapeHtml(e.title)}</b><small>${dateText(e.day)} · ${e.note}</small></div>${e.id?btn('open:0','Sonucu gör'+icon('arrow'),'link','data-id="'+e.id+'"'):''}</div>`).join('')
 const selections=()=>review.focus.map(x=>'<p>'+shortName(x.k)+' · '+escapeHtml(x.title)+'</p>').join('')||'<p>Konu seçilmedi.</p>'
 show('family',`<section class="wkPage">
 ${btn('stats',icon('back')+'Gelişimim','link')}
 ${pageHeading('plant','Haftalık veli özeti','',`<button id="wkPrint" class="btn">${icon('print')}Yazdır</button>`)}
 <div class="wkTop wkNav"><button class="link" id="wkPrev">${icon('back')}Önceki hafta</button><b>${range}</b><button class="link" id="wkNext" ${active?'disabled':''}>Sonraki hafta${icon('arrow')}</button></div>
 <div class="wkMetrics">${summary}</div>
 <small>0 / 0 bu dönemde kayıt bulunmadığını gösterir. ${data.legacy?'Eski denemeler açılış gününe göre sayıldı. ':''}Tarihli etkinlik sayısı · ${data.events}</small>
 <section class="wkBox"><h2>Birlikte inceleyelim</h2>
 ${evidence||'<p>Bu dönemde henüz örnek yok. Bir deneme, etkinlik veya plan çalışması bitirdiğinde burada görebilirsin.</p>'}
 ${active?'<p>Kendi çalışmalarından üç örnek düşün. Neyi nasıl öğrendiğini kendi cümlelerinle anlat.</p>':''}
 <div class="wkNotes">${prompts.map((prompt,i)=>`<label>${prompt}<textarea rows="3" maxlength="260" ${active?'':'readonly'}>${escapeHtml(review.notes[i]||'')}</textarea></label>`).join('')}</div></section>
 <section class="wkBox"><h2>Aile hedefimiz</h2>
 ${active?`<p>En fazla iki konu seçin. Önce kişisel plandaki konular gelir. Seçtikleriniz önümüzdeki yedi gün için 10’ar dakikalık çalışma önerilerine dönüşür.</p>
 <div class="wkSelect">${choice(0)}${choice(1)}</div>
 <div class="wkTop"><small role="status" id="wkFeedback">Notlar ve seçimler bu tarayıcıya kaydedilir.</small>${btn('week','Haftamı dengele'+icon('arrow'),'primary')}</div>`:selections()}
 </section></section>`)
 $('#wkPrev').onclick=()=>familyView(coachPlus(start,-7))
 $('#wkNext').onclick=()=>familyView(coachPlus(start,7))
 if(active){
  const fields=[...main.querySelectorAll('.wkFocus')]
  const sync=()=>{
   for(const [i,f] of fields.entries()){
    const other=fields[1-i].value
    for(const o of f.options)o.disabled=!!other&&o.value===other
   }
  }
  sync()
  function saveReview(){
   const store=ui.week??={}
   ;(store.reviews??={})[start]=review
   persist()
  }
  for(const el of fields)el.onchange=()=>{
   review.focus=fields.filter(f=>f.value!=='').map(f=>options[+f.value])
   review.chosenAt=today()
   sync();saveReview()
   $('#wkFeedback').textContent=review.focus.length+' konu seçildi.'
  }
  main.querySelectorAll('.wkNotes textarea').forEach((field,i)=>field.oninput=()=>{
   review.notes[i]=field.value
   saveReview()
  })
 }
 $('#wkPrint').onclick=()=>{
  $('#paper').innerHTML=`<article class="printExam wkPrint"><h2>${nick()} · Haftalık veli özeti</h2><p>${range}</p>
  <div class="wkMetrics">${summary}</div>
  <p>0 / 0 kayıt bulunmadığını gösterir. ${data.legacy?'Eski denemeler açılış gününe göre sayıldı.':''}</p>
  ${data.examples.map(e=>'<p><b>'+dateText(e.day)+' · '+escapeHtml(e.title)+'</b> · '+e.note+'</p>').join('')}
  ${prompts.map((q,i)=>'<div class="printQ"><b>'+q+'</b><p>'+escapeHtml(review.notes[i]||'')+'</p></div>').join('')}
  <h3>Aile hedefimiz</h3>${selections()}</article>`
  document.fonts.ready.then(()=>window.print())
 }
}
