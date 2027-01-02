let studioCleanup=null
const key='yazili-kulubu-v1'+profileSuffix
let historyList=[], current, page='home', course='mat', scenario=0, form=5, duration=40
function warn(){ $('#warning').textContent='Tarayıcı kayıt alanına erişilemiyor. Sayfa kapanırsa son değişiklikler kaybolabilir.' }
try{historyList=JSON.parse(localStorage.getItem(key)||'[]')}catch{warn()}
// Keep previous E attempts attached to their original text and two-part mark scheme.
for(const t of historyList)if(t.f===5&&((!t.revision&&tegmCourses.includes(t.k))||(newCourses.includes(t.k)&&(t.revision||0)<3))){
 t.legacy=true
 t.q.forEach(x=>x.legacy=true)
}
for(const t of historyList){
 if(t.legacy||t.revision>=4)continue
 if(t.f===5)for(const x of t.q)if(previousItems.has(tagOf(x)))x.previous=true
 if(t.q.some(x=>x.previous)||(t.k==='pey'&&[1,2,3].includes(t.s)&&!t.extra&&!t.retry))t.legacy=true
}
identifyArchivedSheets(historyList)
const save=()=>{pathTick();try{localStorage.setItem(key,JSON.stringify(historyList));queueArchive();if(page!=='exam'||current?.status!=='exam')queueReport();return true}catch{warn();return false}}
const escapeHtml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(action,title,cls='btn',args='')=>`<button class="${cls}" data-act="${action}" ${args}>${title}</button>`
const name=k=>courses[k].title
const theme=k=>`--pastel:${tint(k)[0]};--tone:${tint(k)[1]}`
const short=k=>k==='din'?'Din Kültürü':name(k)
const label=t=>t.topicPractice?'Konu dağılımı provası':isChoice(t)?choiceLabel(t):t.homework?'Veli ödevi · '+t.q.length+' soru':t.personal?'Kişisel kontrol · '+coachTitle(t.personal):`${t.legacy?'Önceki sürüm · ':''}${t.q[0]?.code===bonusCode?'Kur’an’ın iç düzeni · ':''}${t.retry?'Tekrar · ':''}${t.extra?'Ek çalışma · '+t.q.length+' soru':'Senaryo '+(t.s+1)+' · '+forms[t.f]}`
const link=(href,title)=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`
function show(p,html,top=true){
 $('#studyWord')?.remove()
 studioCleanup?.();studioCleanup=null
 if(teacherCleanup){teacherCleanup();teacherCleanup=null}
 if(yearCleanup){yearCleanup();yearCleanup=null}
 pathWatch(p)
 stopInk()
 if(page==='parent')closeGuardianView()
 if(page==='lab')stopScience()
 if(page==='listen')main.querySelector('audio')?.pause()
 const arriving=page!==p
 page=p;main.dataset.view=p;nav();main.innerHTML=html
 main.querySelectorAll('.stim svg.diagram,.stim img').forEach(el=>{
  if(el.closest('.inkPaper,button'))return
  el.setAttribute('tabindex','0')
  el.setAttribute('aria-keyshortcuts','Enter')
 })
 main.removeAttribute("tabindex")
 if(arriving&&['learn','game','lab','coach','coachInfo','listen','workshop','week','family','story','journal'].includes(p)){
  const topHeading=main.querySelector('h1')||main
  topHeading.tabIndex=-1
  topHeading.classList.add("arrival")
  topHeading.focus({preventScroll:true})
 }
 if(top)window.scrollTo(0,0)
}
const back=()=>btn(origin==='catalog'?'libraryBack':'home',icon('back')+(origin==='catalog'?'Ders kitaplığım':'Ana sayfa'),'link')
function contextProgress(k,f=2){
 const token=tagOf
 const pool=new Map()
 tables[k].forEach((_,s)=>questions(k,s,f).forEach(x=>pool.set(token(x),x)))
 const records=historyList.filter(t=>t.k===k&&(t.f===f||t.f===4))
 const pending=records.find(t=>!t.personal&&!t.legacy&&t.q[0]?.code!==bonusCode&&t.f===f&&t.extra&&!t.retry&&t.status!=='done')
 const seen=new Set(records.filter(t=>t.status==='done').flatMap(t=>t.q.map(token)))
 const fresh=[...pool.values()].filter(x=>!seen.has(token(x)))
 return {fresh,total:pool.size,pending}
}
function extraPanel(k,f){
 const {fresh,total,pending}=contextProgress(k,f)
 if(total===fresh.length&&!pending)return ''
 let action=''
 if(pending)action=btn('open:0',(pending.status==='review'?'Puanlamaya devam et':'Ek çalışmaya devam et')+icon('arrow'),'btn',`data-id="${pending.id}"`)
 else if(fresh.length)action=btn('extra:'+k+':'+f,Math.min(5,fresh.length)+' yeni soru çöz'+icon('arrow'),'btn')
 return `<section class="extra"><h3>${forms[f][0]} · Bağlam temelli sorular</h3><p>${total} farklı sorudan ${total-fresh.length} tanesini tamamladın. ${fresh.length?'Kalan soruları en fazla beşer soruluk süresiz çalışmalarla çözebilirsin.':'Bu dersteki tüm bağlam sorularını gördün.'}</p>${action}</section>`
}
// A mix is held fixed between preview, print and start. A saved attempt owns its question IDs.
let mix=null
function selectedQuestions(k,s,f){
 if(f!==4)return questions(k,s,f)
 const pending=historyList.find(t=>!t.legacy&&t.k===k&&t.s===s&&t.f===4&&!t.extra&&!t.retry&&t.status!=='done')
 if(pending)return pending.q
 if(!mix||mix.k!==k||mix.s!==s){
  const used=new Set(historyList.filter(t=>t.status==='done'&&t.k===k).flatMap(t=>t.q.map(x=>tagOf(x))))
  const c=questions(k,s,2),d=questions(k,s,3)
  const choices=c.map((x,i)=>[x,d[i]].map(q=>+used.has(q.code+'_'+q.idx)))
  const first=Math.random()<0.5?0:1
  const order=c.map((_,i)=>i)
  for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  const q=c.map((x,i)=>{
   const [a,b]=choices[i]
   const pick=a===b?(first+order[i])%2:a>b?1:0
   return pick?d[i]:x
  })
  mix={k,s,q}
 }
 return mix.q
}
function detail(top=true){
 let k=course,ss=tables[k],q=selectedQuestions(k,scenario,form)
 const same=historyList.filter(t=>!t.legacy&&t.k===k&&!t.retry&&!t.extra&&t.s===scenario&&t.f===form)
 const active=same.find(t=>t.status!=='done')
 const done=form===4?null:same.find(t=>t.status==='done')
 const seen=new Set(historyList.filter(t=>t.status==='done').flatMap(t=>t.q.map(x=>tagOf(x))))
 if(active)q=active.q
 const repeated=q.filter(x=>seen.has(tagOf(x))).length
 show('detail',`${back()}<div style="${theme(k)}"><div class="row title">${tile(k)}<div><h1>${name(k)}</h1><div class="muted">${dateLabel(k)} · 1. dönem 2. yazılı</div></div></div>
 ${k==='fen'?btn('scienceBase:'+(scenario+1),clubPortrait('flask')+'Yazılı oyunları · Senaryo '+(scenario+1),'pathLink'):''}
 ${k==='mat'?btn('mathPort:'+(scenario+1),clubPortrait('star')+'Yazılı oyunları · Senaryo '+(scenario+1),'pathLink'):''}
 ${choiceEntry(k)}
 ${practiceBar(k)}
 ${localSlots[k]?'<p class="small localNote">Sakarya 2026–2027 örnek dağılımı · Okul yazılısı için açık uçlu prova. Okulunun duyurduğu konular ve tarih önceliklidir. '+(k==='de'?'ÇYDEM Almanca · Yanıtlarını Almanca yaz. Dinleme sorularında kaydı iki kez dinleyebilirsin.':btn('work:pey','Emanet etkinliği','link'))+'</p>':''}
 ${programNote(k)}
 ${k==='masal'?masalNote():''}
 ${form===6&&k!=='masal'?'<p class="small localNote">F · '+(k==='mat'?'İşlemlerini sırayla yaz ve sonucunu kontrol et.':sourceNotes[k]||'MEB’in hazırlık dosyasına göre yeni sorular. Her alt maddeyi kendi alanında yanıtla.')+'</p>':''}
 ${form>=7?'<p class="small localNote">İki bölümü de gerekçenle yanıtla. Sınav bitince adım adım çözümü açabilirsin.</p>':''}
 ${form===5&&sourceNotes[k]?'<p class="small localNote">E · '+sourceNotes[k]+'</p>':''}
 ${form===5&&tegmCourses.includes(k)?'<p class="small localNote">E · Yazılıya Hazırlanıyorum &nbsp; · &nbsp; MEB TEGM çalışma dosyasına göre hazırlanmış özgün sorular. Her alt maddeyi kendi kutusunda yanıtla.</p>':''}
 ${k==='eng'?'<p>Standart İngilizce programı içindir. Çoklu yabancı dil sınıflarında öğretmenin duyurduğu kapsamı izleyin.</p>':''}
 <div class="columns"><section class="panel"><h2>Senaryonu seç</h2><p>Öğretmenin bir numara duyurduysa onu seç. Henüz bilmiyorsan herhangi biriyle başlayabilirsin.</p>
 <div class="tabs">${ss.map((_,i)=>btn('scenario:'+i,(i+1)+(historyList.some(t=>t.k===k&&t.s===i&&t.status==='done'&&!isChoice(t)&&!t.retry&&!t.extra)?' ✓':''),'tab',`aria-label="Senaryo ${i+1}" aria-pressed="${scenario===i}"`)).join('')}</div>
 <h3>Kitapçık</h3>
 <div class="tabs editions">${[...editions(k),4].map(i=>{
 const n=(i===4?selectedQuestions(k,scenario,4):questions(k,scenario,i)).filter(x=>!seen.has(tagOf(x))).length
 const note=historyList.some(t=>!t.legacy&&!t.retry&&!t.extra&&t.k===k&&t.s===scenario&&t.f===i&&t.status!=='done')?'Devam ediyor':n?n+' yeni soru':'Daha önce çözüldü'
 return btn('form:'+i,'<span>'+forms[i]+'</span><small>'+note+'</small>','tab',`aria-pressed="${form===i}"`)}).join('')}</div>
 ${form===4?`<p class="small caseHint">C ve D sorularından, senaryondaki konu dağılımına göre seçilir. Daha önce çözmediğin sorulara öncelik verilir.</p>${active?'':btn('shuffle',icon('repeat')+'Yeniden karıştır','link')}`:isContext(k,form)?'<p class="small caseHint">Önce metni, tabloyu veya görseli incele. Yanıtında kullandığın ipucunu ya da işlemi göster.</p>':''}
 ${repeated?'<p class="small">'+q.length+' sorudan '+repeated+' tanesini daha önce çözdün.</p>':''}
 <h3>Çalışma süresi</h3><div class="tabs">${[40,0].map(i=>btn('duration:'+i,i?'40 dakika':'Süresiz','tab',`aria-pressed="${duration===i}"`)).join('')}</div>
 <p class="small">Cevabını klavyeyle, kalemle veya kâğıda yaz. Bitirince örnek cevapları açıp birlikte puanlayın.</p>
 ${active?btn('open:0', (active.status==='review'?'Puanlamaya devam et':'Devam et')+icon('arrow'),'primary',`data-id="${active.id}"`):btn('begin',(done?'Yeniden çöz':'Denemeye başla')+icon('arrow'),'primary')}
 ${!active?btn('penBegin',inkIcon('pen')+'Kalemle başla','btn inkStart'):''}
 ${done?btn('open:0','Sonucun · '+sum(grade(done))+' / 100','link',`data-id="${done.id}"`):''}
 </section><section class="panel"><h2>Senaryo ${scenario+1}</h2><p class="muted">${q.length} açık uçlu soru · 100 puan</p>
 ${[...new Set(ss[scenario])].map(code=>`<div class="topic row spread"><div>${bank[code].name}<small>${code}</small></div><b>${q.filter(j=>j.code===code).length} soru</b></div>`).join('')}
 <div class="row actions">${btn('print',icon('print')+'Sınavı yazdır')}${btn('key',icon('book')+'Cevap anahtarı','link')}</div>${isContext(k,form)&&form!==4?extraPanel(k,form):''}${k==='din'&&form===5?supplementPanel():''}</section></div></div>`,top)
}
function begin(q=selectedQuestions(course,scenario,form),retry=false,extra=false,personal=null,handMode=false,homework=null,topicPractice=false){
 // A retry uses the current wording even when it came from an archived sheet.
 q=q.map(ref=>archivedRefs.has(ref)?{...ref}:ref)
 current={revision:5,handMode,personal,legacy:q.some(x=>x.legacy||x.previous),k:course,s:scenario,f:form,q,retry,extra,id:Date.now(),left:duration&&!retry&&(!extra||form===choiceForm)?duration*60:null,i:0,answers:q.map(()=>''),marks:q.map(x=>Array(form===choiceForm?1:getQ(x).parts?.length||2).fill(false)),flags:q.map(()=>false),status:'exam'}
 if(homework)current.homework=homework
 if(topicPractice){current.topicPractice=true;current.left=duration?duration*60:null}
 historyList.unshift(current);mix=null;save();openCurrent()
}
let deadline
function openCurrent(){
 if(current.status==='exam'){
  deadline=current.left===null?null:Date.now()+current.left*1000
  if(current.left===0)finish()
  else exam()
 }else if(current.status==='review')review()
 else result()
}
function stamp(n){return n===null?'Süresiz':String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function exam(){
 adaptiveNext(current)
 let t=current,i=t.i,q=getQ(t.q[i]),n=t.q.length
 if(t.handMode)return inkExam(t,i)
 if(isChoice(t))return choiceExam(t,i,q)
 show('exam',`<div class="narrow"><div class="row spread topbar"><div><h2>${short(t.k)}</h2><div class="muted">${label(t)}</div></div><div class="row timer">${icon('clock')}<b id="timer">${stamp(t.left)}</b></div></div>
 <div class="row steps">${t.q.map((x,j)=>btn('go:'+j,(j+1)+(t.flags[j]?' ⚑':''),'step '+(j===i?'this':t.answers[j].trim()||hasWrittenInk(t,j)?'filled':''),`aria-label="Soru ${j+1}"`)).join('')}</div>
 <section class="panel"><div class="row spread"><b>Soru ${i+1} / ${n} <em>·</em> ${points(n,i)} puan</b>${btn('flag',icon('flag')+(t.flags[i]?'İşaretli':'İşaretle'),'link '+(t.flags[i]?'marked':''))}</div>
 <div class="inkLaunch">${btn('handMode',inkIcon('pen')+(hasInk(t,i)?'El yazımı aç':'Kalemle çöz'))}<small>Kalem veya parmağınla sorunun üzerine yaz.</small></div>
 <div lang="${t.k==='eng'?'en':t.k==='de'?'de':'tr'}">${stimulus(q.fig)}${answerBoxes(t,i,q)}</div>
 <div class="row spread actions">${btn('go:'+(i-1),icon('back')+'Önceki','btn',i===0?'disabled':'')}${i<n-1?btn('go:'+(i+1),'Sonraki'+icon('arrow'),'primary'):btn('finish',t.homework?'Ödevi teslim et':'Sınavı bitir'+icon('check'),'primary')}</div>
 </section><div class="row spread actions">${btn('home',icon('pause')+'Kaydet ve çık','link')}${i<n-1?btn('finish',t.homework?'Ödevi teslim et':'Sınavı bitir','link'):''}</div></div>`)
 wireAnswer(t,i,q)
 geometryTool(t,i)
}
function tick(){
 if(page!=='exam'||deadline===null)return
 const sec=Math.max(0,Math.ceil((deadline-Date.now())/1000))
 if(current.left!==sec){current.left=sec;save();$('#timer').textContent=stamp(sec)}
 if(!sec){popup.close();finish()}
}
setInterval(tick,300)
window.addEventListener('pagehide',()=>{tick()})
function hasGap(t,i){
 const x=t.answers[i]
 if(isChoice(t))return !x
 return !hasWrittenInk(t,i)&&(!x.trim()||t.fields?.[i]?.some(v=>!v.trim())||Object.values(t.cells?.[i]||{}).some(list=>list.some(v=>!v.trim())))
}
function examLinks(t){
 const links=t.q.map((_,i)=>{
  const open=hasGap(t,i)
  if(!open&&!t.flags[i])return ''
  const hint=[open?'Boş':'',t.flags[i]?'İşaretli':''].filter(Boolean).join(' · ')
  return btn('go:'+i,(i+1)+'. '+hint,'btn','aria-label="Soru '+(i+1)+' · '+hint+'"')
 }).join('')
 return links?'<section class="checkLinks"><b>Bir soruya geri dön</b><div>'+links+'</div></section>':''
}
function ask(title,html,action,yes){
 popup.innerHTML=`<h2>${title}</h2><p>${html}</p>${action==='review'?examLinks(current):''}<div class="row actions">${btn('close','Geri dön')}${btn(action,yes,'primary')}</div>`
 popup.showModal()
}
function finish(){pathWatch('');stopInk();if(isChoice(current))return finishChoice();current.status='review';save();examEnded(current);review()}
function solution(q,n,i,interactive=false){
 const pts=splitPts(n,i,q.keys?.length||2)
 return (interactive&&q.listening?'<p lang="de">'+q.listening+'</p>':'')+(q.keys||[q.a,q.b]).map((a,j)=>`<label class="criterion">${interactive?`<input type="checkbox" data-i="${i}" data-j="${j}" ${current.marks[i][j]?'checked':''}>`:''}<span>${q.keys?letter(j)+" ":""}${a}</span><b>+${pts[j]} p</b></label>`).join('')
}
function review(){
 if(current.homework&&familyDevice?.writer)return submittedTask(current)
 const t=current,n=t.q.length
 show('review',`<div class="narrow">${pageHeading('check',(t.left===0?'Süre doldu. ':'')+'Birlikte puanlayın')}
 <p>${recordName(t)} · ${label(t)}</p><p>Ekrandaki veya kâğıttaki yanıtı örnekle karşılaştırın. Doğru yaptığı her bölümün kutusunu işaretleyin. Aynı anlamı taşıyan farklı cevapları da kabul edin. Boş veya yanlış bölümleri işaretlemeyin.</p>
 ${familyDevice?.writer?'<p class="familyStatus" role="status">Velin telefonundan puanlayabilir. Sınavı aktarırken internet bağlantısını açık tut.</p>':''}
 <div class="bar row spread"><strong id="total">${sum(grade(t))} / 100</strong>${btn('complete','Puanlamayı bitir'+icon('check'),'primary')}</div>
 <div class="jbActions">${btn('solutions','Tüm çözümleri aç','btn')}</div>
 ${t.q.map((x,i)=>{const q=getQ(x);return `<section class="panel review"><h3>${i+1}. ${q.name}</h3>${writtenAnswer(t,i,q,'Ekranda yanıt yok. Kâğıtta çözdüysen oradan kontrol et.')}${workedSolution(q)}<h4>Örnek yanıt ve puanlama</h4>${solution(q,n,i,true)}</section>`}).join('')}
 ${btn('complete','Puanlamayı bitir'+icon('check'),'primary')}</div>`)
 main.querySelectorAll('.review').forEach((node,i)=>drawSegments(node,t.edges?.[i]||[]))
 fitSheets()
}
document.addEventListener('change',e=>{
 if(!e.target.matches('input[type=checkbox][data-i]'))return
 const {i,j}=e.target.dataset
 current.marks[i][j]=e.target.checked;save();$('#total').textContent=sum(grade(current))
 +' / 100'
})
function weak(t){return t.q.filter((x,i)=>!t.marks[i].every(Boolean))}
function result(){
 const t=current,scores=grade(t),lost=weak(t)
 show('result',`<div class="narrow">${btn('stats',icon('back')+'Sonuçlarım','link')}<div class="panel"><div class="row spread title scoreHeading">${clubPortrait(lost.length?'plant':'star')}<div><h2>${recordName(t)}</h2><p>${label(t)}</p></div><strong class="score">${sum(scores)}<small>100 üzerinden</small></strong></div>
 ${t.parentAt?'<p>'+(isChoice(t)?'Velin inceledi':'Velin puanladı')+' · '+familyTime(t.parentAt)+(t.selfMarks?' · Önceki puanın '+sum(grade({...t,marks:t.selfMarks}))+' / 100':'')+'</p>':''}
 ${practiceResults(t)}${isChoice(t)?choiceBreakdown(t):''}
 ${parentSummary(t)}
 <h2>${lost.length?'Tekrar edilecek konular':'Tüm ölçütleri karşıladın!'}</h2><p>${lost.length?[...new Set(lost.map(x=>questionTitle(t,t.q.indexOf(x),getQ(x))))].join(' · '):isChoice(t)?'Tüm soruları doğru yanıtladın.':'Yeni bir deneme için diğer kitapçığa geçebilirsin.'}</p>
 ${isChoice(t)?'':labFollowUp(lost)}
 ${btn("studio","Bugünkü dersime dön","link")}${coachResult(t)}${btn('path:'+t.k,'Öğrenme haritam','link')}
 <div class="row actions">${lost.length?btn('retry',icon('repeat')+'Eksikleri çalış','primary'):''}${isPractice(t)?btn('practice','Yeni test oluştur'):isChoice(t)?btn('testHub:'+t.k,'Testlere dön'):t.extra?btn('choose:'+t.k,'Senaryolara dön'):btn('alternate','Diğer kitapçığı seç')}${isChoice(t)?'<b>Otomatik puan</b>':t.parentAt?'<b>Veli puanı</b>':btn('edit','Puanı düzenle','link')}</div>${!isChoice(t)&&!t.personal&&isContext(t.k,t.f)&&t.f!==4?extraPanel(t.k,t.f):''}</div>
 <p>${t.extra&&!isChoice(t)?'Bu puan yalnızca ek çalışmandaki soruları kapsar. ':''}Yanıtları ve örnek çözümleri görmek için sorulara dokun.</p>
 <div class="jbActions">${btn('solutions','Tüm çözümleri aç','btn')}</div>
 ${t.q.map((x,i)=>{let q=getQ(x);return `<details class="panel" data-result-question="${i}"><summary>${i+1}. ${questionTitle(t,i,q)} <b>${scores[i]} / ${points(t.q.length,i)}</b></summary><small>${isChoice(t)?(t.marks[i][0]?'Doğru':t.answers[i]?'Yanlış':'Boş'):x.code}</small>${parentNote(t,i)}${writtenAnswer(t,i,q,'Ekranda yanıt yok.')}${isChoice(t)?choiceSolution(q):workedSolution(q)+solution(q,t.q.length,i)}${optionComparison(t,i,q)}${pathReflection(t,i)}</details>`}).join('')}</div>`)
 main.querySelectorAll('details.panel').forEach((node,i)=>drawSegments(node,t.edges?.[i]||[]))
 fitSheets()
}
function stats(){
 show('stats',`<div class="narrow">${pageHeading('plant','Gelişimim','Neleri öğrendin, hangi konuları tekrar etmek istersin?',btn('family','Haftalık veli özeti'+icon('arrow')))}<p>Denemelerin bu tarayıcıda saklanır. Tarayıcı verilerini silersen kayıtlar da silinir.</p>
 ${guardianLink()}
 ${coachBanner()}
 ${pathDoor()}${practiceMetrics(historyList)}
 ${overview()}${discoveryStats()}
 ${!historyList.length?`<div class="panel"><h2>Henüz deneme yok</h2><p>Başladığın denemeleri ve puanlarını burada göreceksin.</p>${btn('home','Derslere git'+icon('arrow'),'primary')}</div>`:historyList.map((t,i)=>`<div class="panel record row spread"><div><small>${new Date(t.id).toLocaleDateString('tr-TR')} · ${label(t)}</small><h3>${recordName(t)}</h3>${t.parentAt?'<small>'+(isChoice(t)?'Velin inceledi':'Veli puanı')+' · '+(t.parentComments?.filter(Boolean).length||0)+' yorum</small>':''}</div><div class="row">${btn('open:'+i,(t.status==='done'?sum(grade(t))+' / 100':t.status==='exam'?'Devam et':t.homework?'Kontrol bekliyor':'Puanla')+icon('arrow'))}${btn('remove:'+i,icon('close'),'link','aria-label="Kaydı sil"')}</div></div>`).join('')}</div>`)
}
function guide(){
 show('guide',`<article class="narrow guideBook">${pageHeading('compass','Çalışma rehberi','Merak ettiğin başlığa dokun.')}
 <details class="panel" open><summary>Nereden başlayalım?</summary>
 <p>Ana sayfada <b>Test çöz</b> düğmesine dokun ve bir ders seç. Mini testte 5, tam testte 10 soru var. Önce görmediğin sorular gelir.</p>
 <div class="jbActions">${btn('testList','Test çöz'+icon('arrow'),'primary')}${btn('catalog','Derslerimi aç')}</div>
 </details><details class="panel"><summary>Görünümü nasıl ayarlarım?</summary>
 <p>Profilinin yanındaki yarım daireden temayı ve soru yazısının büyüklüğünü seç. Kalem ekranında iki parmağını açarak yakınlaştırabilir, birleştirerek uzaklaştırabilirsin. Alttaki odak düğmesi araçları gizler. Aynı düğmeden geri açabilirsin.</p>
 </details><details class="panel"><summary>Yazılıya nasıl hazırlanırım?</summary>
 <p>Dersi açınca E kitapçığı seçili gelir. Öğretmeniniz bir senaryo numarası verdiyse o numarayı seçin. Henüz bilinmiyorsa aşağıdaki öneriler her dersin tüm konularını en az bir kez kapsar. Kitapçıklar aynı konu dağılımını farklı sorularla ölçer. Matematikte G, H, I ve J de seçilebilir. C, D, E ve F bağlam temellidir. Karma deneme C ve D’den seçilir.</p>
 ${Object.entries(covers()).map(([k,s])=>`<div class="row spread topic"><b>${short(k)}</b><span>Senaryo ${s.join(', ')}</span></div>`).join('')}
 <p>İlk denemede 40 dakika ayırın. Puanlama sonrası “Eksikleri çalış” ile kaçırdığınız sorulara dönün. Ertesi gün aynı senaryonun F kitapçığını deneyin. Kâğıt kullanıyorsanız “Sınavı yazdır” ve “Cevap anahtarı” ayrı çıktılar verir.</p>
 <details class="hint"><summary>E kitapçığında tekrarsız çalışma</summary>${practiceMap()}</details>
 <details class="hint"><summary>F kitapçığında tekrarsız çalışma</summary>${practiceMap(6)}</details>
 ${firstExamAnalysis()}
 </details><details class="panel"><summary>Kişisel çalışmam</summary>
 <p>Kısa tekrardan veya değerlendirilen yazılıdan sonra zorlandığın konuları bulabilirsin. Kontrol soruları ertesi gün açılır. Farklı bir soruyu tam yapınca 3 gün, ardından 7 gün sonra birer kontrol daha gelir. Aynı soruyu tekrar çözmek için Tekrar Defteri’ni kullan.</p>
 ${btn('coach','Kişisel çalışmam'+icon('arrow'))}
 </details><details class="panel"><summary>Tablet kalemiyle çözme</summary>
 <p>Sınavda Kalemle çöz’ü aç. Kalemle yaz, fosforlu kalemle metni işaretle, cetvelle düz çizgi çiz. Silgi dokunduğun çizgiyi kaldırır. Kaydır ile sayfayı taşıyabilir ve ses kaydını oynatabilirsin. Renk paleti çizgi kalınlığını da değiştirir.</p>
 <p>Ayarlar menüsünde kâğıt türünü seçebilirsin. Cihazın kalemi tanıyorsa Yalnızca kalem’i aç. Böylece parmağın yazmadan sayfayı kaydırır. + Yazma alanı sayfayı uzatır. Klavye düğmesiyle yazılı yanıtlarına dönersin. İkisini de puanlamada görebilirsin.</p>
 </details><details class="panel"><summary>Atölyeler ve deney defteri</summary>
 <p>Keşfet’te çemberlerden üçgen kurabilir, haritada yol bulabilir, masal yazabilir, olay kartı çözebilir veya İngilizce ve Almanca duyuruları dinleyebilirsin. Deney defterinde tahminini yazıp iki farklı gözlemi karşılaştır.</p>
 <div class="jbActions">${btn('learn','Atölyeleri aç')}${btn('journal','Deney defterim')}</div>
 </details><details class="panel"><summary>Haftamı nasıl planlarım?</summary>
 <p>Çalışma planım içinde Haftamı dengele’yi aç. Her güne ayırabileceğin süreyi seç. Gelişimim içindeki haftalık veli özetinde birlikte çalışmak için iki konu belirleyebilirsin.</p>
 <div class="jbActions">${btn('week','Haftamı dengele')}${btn('family','Haftalık veli özeti')}</div>
 </details><details class="panel"><summary>Veli telefondan nasıl takip eder?</summary>
 <p>Tablette aileye özel kurulum kodunu okutun. Doğru profili seçtiyseniz paylaşımı açın. Telefonla tabletin gösterdiği ikinci kodu okutun. Telefonda Bildirimleri aç ile izin verin. Yanıtlar ve çözümler bölümünde Puanla seçeneğini kullanın. Bağlantıyı gizli tutun. Paylaşım açıksa biten sınavlar, yanıtlar ve haftalık etkinlik sayıları şifrelenerek aktarılır. Sonuç ekranında Tüm çözümleri aç ile yanıtları inceleyebilirsiniz.</p>
 ${btn('parent','Veli paneli')}
 </details><details class="panel"><summary>Günün 5 Sorusu ve özel testler</summary>
 <p>Günün 5 Sorusu seçtiğin derslerden önce görmediğin soruları getirir. Yaklaşan sınavların da dikkate alınır. Yarım kaldıysa aynı düğmeden devam et.</p>
 <p>Kendi testini oluştururken birden çok ders, süre ve soru sayısı seçebilirsin. İşaretli havuzu her sorunun son tamamlanan denemesindeki bayrağı kullanır. Yarım kalan testlerdeki sorular ayrılır. Gelişimim ekranında son yanıtına göre hangi sorularını düzelttiğini görebilirsin.</p>
 ${btn('practice','Kendi testini oluştur')}
 </details><details class="panel"><summary>Dört seçenekli testler</summary><p>Derslerim içinden bir ders seçip Dört seçenekli test’i aç. A, B, C veya D düğmesine dokun. Kalemle işlem yapabilirsin. Puanı için seçeneğe dokunman gerekir. Tam test 10 sorudur. Mini testler 5 sorudur. Tüm test türlerinde önce yeni sorular, sonra en uzun süredir çözmediklerin gelir. İstersen sadece yeni sorularla çalışabilirsin.</p>
 ${btn('testList','Tüm testler')}
 </details><details class="panel"><summary>Veli ödevini nasıl çözerim?</summary>
 <p>Velin puanlanmış bir sınavdaki eksik sorulardan sana ödev verebilir. Ana sayfada Ödevlerim’i aç. Cevabını yaz veya kalemle çöz. Ödevi teslim et seçeneğiyle yeni cevaplarını gönder. Velin kontrol edince Gelişimim bölümünde puanını ve yorumlarını göreceksin.</p>
 </details><details class="panel"><summary>Çalışmalarımı nasıl taşırım?</summary>
 <p>Öğrenci profilinden Profiller ve yedekler’i aç. Yedeği indirip diğer cihazda aynı menüden seç. Önizlemeyi kontrol ettiğinde yeni bir profil açılır. Dosyada kişisel yanıtların yer alır. Yalnızca kendi yedeğini kullan.</p>
 ${btn('profiles','Profiller ve yedekler')}
 </details><details class="panel"><summary>Deney ve oyunları nasıl kullanabilirim?</summary>
 <p>Keşfet bölümünden deney veya oyun seç. Önce sonucu tahmin et, sonra ayarları değiştirip gözlemini anlat. İpucu istediğinde puan kaybetmezsin. Gelişimim bölümünde oyunlardaki son turunu ve tamamladığın deney görevlerini görebilirsin. Bu etkinlikler yazılı puanına katılmaz.</p>
 ${btn('learn','Keşfet'+icon('arrow'),'btn')}
 </details><details class="panel"><summary>Bu denemeler nasıl hazırlandı?</summary>
 <p>Türkiye Yüzyılı Maarif Modeli (TYMM) kapsamındaki 5. sınıf için 2026–2027 ilk dönem ikinci yazılı tabloları kullanıldı. Ortak Yazılı Sınav Sistemi’nde (OYSS) okul zümresi senaryoyu seçer, kendi iki açık uçlu sorusunu ve puanlama anahtarını hazırlar. Soru puanlarını öğretmenler belirler.</p>
 <p>Her senaryoda konu başına kaç soru düşeceğini dağılım tablosu belirler. Ortak konularda bir soru farklı senaryolarda karşına çıkabilir. MEB’in gerçek sınav soruları kullanılmadı. 100 puanı sorulara yaklaşık eşit dağıttık. Sonuç, evdeki değerlendirmeyi gösterir. Türkçe ve İngilizcede yalnızca yazılı bölümü kapsar.</p>
 <p>Denemeden çıkınca süre durur. Çalışmalar aynı cihaz ve tarayıcıda tutulur. Kişisel bilgi girmeyin. Okulun bildirdiği tarih ve kapsam önceliklidir.</p>
 </details><details class="panel"><summary>Diğer dersleri nasıl kullanabilirim?</summary><p>Derslerim bölümünde Tümü ile diğer dersleri gör. Dersleri düzenle düğmesinden seçmeli derslerini ekleyebilirsin.</p><p>Her derste anında açıklamalı kısa tekrar var. Bunlar ev alıştırmasıdır. Dokuz dersin açık uçlu yazılılarını örnek anahtarla birlikte puanlayın. Diğer derslerde etkinlik yanıtlarını kendi kontrol listenle değerlendir. Gelişimim ekranında kısa tekrar için her sorunun en son yanıtı sayılır.</p>
 </details><details class="panel"><summary>E ve F kitapçıklarının kaynakları</summary>
 <p>F, programlarda yer alan becerileri yeni bağlamlarda çalıştırır. Ders kartından ilgili MEB programına ulaşabilirsiniz. Siyer 2, 3 ve 4. senaryolarda soru sayıları sırasıyla 5, 5 ve 6 olarak düzeltildi.</p>
 <p>Matematik, Türkçe, Fen Bilimleri, Sosyal Bilgiler, İngilizce ve Din Kültürü denemelerini, paylaştığınız MEB Temel Eğitim Genel Müdürlüğü “Yazılıya Hazırlanıyorum” dosyalarındaki görev türlerine ve öğrenme çıktılarına göre düzenledik. Bu dosyalar yazılı öncesi çalışma amacı taşır. Bazı görseller doğrudan bu dosyalardan alınmıştır. Soru ve yanıtlar özgün ev çalışmalarıdır. Her alt maddeyi ayrı puanlayın.</p>
 <p>Din Kültürü dosyasındaki DKAB.5.3.1 konusunu beş senaryonun dışında ek çalışma olarak bulabilirsiniz. İngilizce dosyasındaki dokuz öğrenme çıktısına ek olarak senaryo tablosundaki diğer sekiz çıktı için de benzer görevler hazırladık. Matematik F’de 21 hazırlık sorusunun görevleri 20 farklı soruda çalışılır. İki alan görevi aynı sorunun alt maddeleridir. ÖDSGM’nin 2024–2025 örnekleri de incelendi.</p>
 <p>Matematikte verileri karşılaştır, fende deneyde hangi koşulların değiştiğini bul. Türkçede yorumunu metinle destekle. Sosyal Bilgilerde örneği yaşadığın yerle ilişkilendir. İngilizce ve Almancada yanıtını o dilde yaz.</p>
 ${masalNote()}
 <p>Almanca ve Siyer okul yazılısına hazırlık içindir. Sakarya’nın 2026–2027 tabloları esas alındı. Bu iki ders için sınava özel bir MEB örnek kitapçığı doğrulanamadı. E soruları ÇYDEM Almanca 5’in 2 ve 3. ünitelerindeki etkinlikler ile Peygamberimizin Hayatı 5’in ilk iki ünitesindeki değerlendirme sorularına göre hazırlandı. ÇYDEM Almancada bazı senaryolarda iki soru var. Dinleme metni cevap anahtarında yer alıyor. Almanca E kitapçığında 2 ve 9. senaryoların konuları aynı olsa da soruları farklıdır.</p>
 <div class="refs">
 ${link('https://cdn.eba.gov.tr/yardimcikaynaklar/2024/12/ornek1_2_1/mat5.pdf','Matematik · 1. dönem 2. yazılı örnekleri')}
 ${link('https://tymm.meb.gov.tr/kitap/254/coklu-yabanci-dil-egitim-modeli-almanca-ders-kitabi','ÇYDEM Almanca · s. 41–44 ve 47–60')}
 ${link('https://tymm.meb.gov.tr/kitap/535/peygamberimizin-hayati-5sinif-ders-kitabi','Siyer · s. 36–40 ve 66–70')}
 ${link('https://odsgm.meb.gov.tr/www/1-donem-2-yazili-ornek-soru-kitapciklari-2024-2025/icerik/1365/tr','MEB · 5. sınıf ikinci yazılı örnekleri')}
 ${link('https://tymm.meb.gov.tr/coklu-yabanci-dil-egitim-modeli-almanca/unite/637','Almanca · Das bin ich')}
 ${link('https://tymm.meb.gov.tr/coklu-yabanci-dil-egitim-modeli-almanca/unite/656','Almanca · Meine Familie')}
 ${link('https://tymm.meb.gov.tr/peygamberimizin-hayati-dersi/unite/202','Siyer · Çocukluk yıllarında Peygamberimiz')}
 ${link('https://eba.gov.tr/din-kulturu-ve-ahlak-bilgisi-5-sinif-yaziliya-hazirlik-calisma-sorulari','EBA · 5. sınıf açık uçlu hazırlık setleri')}
 ${link('https://cdn.eba.gov.tr/yardimcikaynaklar/2024/12/ornek1_2_1/dkab5.pdf','MEB · Din Kültürü ikinci yazılı örneği')}
 ${link('https://sakaryaodm.meb.gov.tr/www/2026-2027-egitim-ogretim-yili-1-donem-konu-soru-dagilim-tablolari/icerik/648','Sakarya ÖDM · ÇYDEM Almanca ve Peygamberimizin Hayatı')}
 ${link('https://tymm.meb.gov.tr/peygamberimizin-hayati-dersi-temel-egitim/unite/203','TYMM · Peygamberimizin çevresindeki çocuklar')}
 ${link('https://www.yazilizamani.com/5-sinif-yazili-sinavlari/peygamberimizin-hayati/5-sinif-peygamberimizin-hayati-dersi-1-donem-2-yazili-sinavlari/','Yazılı Zamanı · Siyer yazılı örneği')}
 ${link('https://www.almancaeskisehir.com/ortaokul-almanca/5-sinif/1-donem-2-yazili/','Almanca Eskişehir · Yazılı örnekleri')}
 </div>
 </details><details class="panel"><summary>MEB kaynakları</summary><div class="refs">
 ${link('https://ttkb.meb.gov.tr/meb_iys_dosyalar/2026_09/6aba1693eaf3b700797496_%C4%B0lk%C3%B6%C4%9Fretim_Kurumlar%C4%B1_%C4%B0lkokul_ve_Ortaokul_Haftal%C4%B1k_Ders_%C3%87izelgesi_115.pdf','2026–2027 haftalık ders çizelgesi · 5. sınıf')}
 ${link('https://odsgm.meb.gov.tr/www/1donem-konu-soru-dagilim-tablolari-2026-2027/icerik/1724','Altı dersin konu ve soru dağılımı')}
 ${link('https://www.meb.gov.tr/meb_iys_dosyalar/2026_12/6b2a6d915132f162893744_Ortak_Yazili_Sinav_Sistemi_OYSS_Uygulama_Kilavuzu.pdf','OYSS uygulama kılavuzu')}
 ${link('https://www.meb.gov.tr/meb_iys_dosyalar/2026_12/6b2a80370e5cf956989709_6b2a6da61ff1d791537068_Ortak_Yazili_Sinav_Sistemi_OYSS_Uygulama_Tarihleri.pdf','Ocak 2027 tarihleri ve süreler')}
 ${link('https://tymm.meb.gov.tr/','Türkiye Yüzyılı Maarif Modeli')}
 ${link('https://odsgm.meb.gov.tr/www/sss.php','Çoklu yabancı dil programı ve diğer istisnalar')}</div>
 </details><details class="panel"><summary>İncelenen örnekler</summary><p>Materyaal’in Türkçe şiir çözümlemeleri ve matematikte işlem gösterme soruları ile YDS Publishing’in alt adımlara puan veren soru örneklerini inceledik. Kapsam ve soru sayılarında MEB tablolarını esas aldık.</p><div class="refs">
 ${link('https://www.materyaal.com/web/content/4592?download=true&unique=050f224a738d61c37d15bd4432b591bb393d0412','Materyaal · Türkçe')}
 ${link('https://www.materyaal.com/web/content/4598?download=true&unique=bab55d79360ed3581870eff429386c4ad9d6ad5f','Materyaal · Matematik')}
 ${link('https://oyss.ydspublishing.com/ogrenci/matematik/5/?senaryo=5','YDS Publishing · OYSS Soru Atölyesi')}</div></details></article>`)
}
function covers(){
 const res={}
 for(const [k,ss] of Object.entries(tables)){
 let best=ss.map((_,i)=>i+1)
 for(let mask=1;mask<2**ss.length;mask++){
  const ids=ss.map((_,i)=>i+1).filter(i=>mask&(1<<(i-1)))
  if(ids.length<best.length&&new Set(ids.flatMap(i=>ss[i-1])).size===new Set(ss.flat()).size)best=ids
 }
 res[k]=best
 }
 return res
}
function paper(k,s,f,keyOnly){
 const active=historyList.find(t=>!t.legacy&&t.k===k&&t.s===s&&t.f===f&&!t.retry&&!t.extra&&t.status!=='done')
 const list=active?.q||selectedQuestions(k,s,f),seen=new Set()
 if(f>=5||k==='masal')return partSheet(k,s,list,keyOnly,f)
 const blocks=list.map((x,i)=>{
  const q=getQ(x),fig=seen.has(q.fig)?'<small>Yukarıdaki öyküye göre yanıtla.</small>':stimulus(q.fig)
  if(q.fig)seen.add(q.fig)
  const middle=!keyOnly && i===Math.floor(list.length/2)
  return `${middle?'<h3 class="second">'+name(k)+' · Senaryo '+(s+1)+' · '+booklet(f)+' &nbsp; / &nbsp; 2. sayfa</h3>':''}<section class="printQ"><div class="row spread"><b>${i+1}. ${keyOnly?q.name:'Soru'}</b>${keyOnly?'<small>'+x.code+'</small>':''}<b>${points(list.length,i)} puan</b></div>${keyOnly?(q.listening?'<p lang="de"><b>İki kez okuyun.</b> '+q.listening+'</p>':'')+solution(q,list.length,i):fig+'<div>'+q.text+'</div><div class="lines '+(x.code==='T.Y.5.5'?'long':'')+'">'+writingGuides+'</div>'}</section>`
 })
 const contextPages=isContext(k,f)&&!keyOnly
 const half=Math.floor(list.length/2)
 const body=contextPages?'<div class="sheet">'+blocks.slice(0,half).join('')+'</div><div class="sheet">'+blocks.slice(half).join('')+'</div>':blocks.join('')
 return `<article class="printExam ${k==="fen"&&f===4?"fenMix":""} ${isContext(k,f)?'contextPaper':''} ${keyOnly?'printKey':''} ${list.length>9?'many dense':list.length>7?'many':''}"><h2>${name(k)} · Senaryo ${s+1} · ${booklet(f)} ${isContext(k,f)&&!keyOnly?'· Bağlam temelli':''} ${keyOnly?'· Cevap anahtarı':''}</h2><b>5. sınıf · 1. dönem 2. yazılı provası · ${list.length} soru · 40 dakika · 100 puan</b>
 <p>${keyOnly?'Her doğru bölümün puanını ayrı verin. Eş değer yanıtları kabul edin.':'Ad soyad ................................................................................. &nbsp; Tarih ..................................'}</p>${body}</article>`
}
function printOne(keyOnly){
 $('#paper').innerHTML=paper(course,scenario,form,keyOnly)
 document.fonts.ready.then(()=>window.print())
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return
 const [a,arg]=b.dataset.act.split(':'),j=Number(arg)
 if(a==='restoreDates'){for(const k of Object.keys(lessons))$('#editor').elements.namedItem(k).value='2027-01-'+String(lessons[k][1]).padStart(2,'0');return}
 if(popup.open)popup.close()
 switch(a){
 case 'familyGame':familyGame();break
 case 'studio':studyDay();break
 case 'tide':gameHub(j,false,true);break
 case 'scienceBase':scienceBase(j);break
 case 'mathPort':mathPort(j);break
 case 'studioMath':studioMath();break
 case 'studioLab':studioLab();break
 case 'studioPlay':studioPlay();break
 case 'studioSafe':studioSafe();break
 case 'studioQuiz':studioQuiz(arg);break
 case 'studyTutor':tutorView(null,arg);break
 case 'studyReview':studioReview(Number(b.dataset.exam),j);break
 case 'studyWeak':{const v=studyEvidence(historyList,arg||'').missed[0];if(v)studioReview(v.t.id,v.i);else studyDay();break}
 case 'year':yearStudy(arg,Number(b.dataset.act.split(':')[2]));break
 case 'tutor':tutorView(j);break
 case 'path':pathHub(arg);break
 case 'pathStart':startPath(arg);break
 case 'pathTry':{const x=current.q[j];startPath(pathGroup(questionCourse(current,j),x.idx).id,tagOf(x));break}
 case 'appearance':appearanceMenu();break
 case 'inspection':inspectionView(keys.includes(arg)?arg:'');break
 case 'dailyFive':startDaily();break
 case 'practice':practiceBuilder(keys.includes(arg)?arg:'');break
 case 'prFresh':practiceBuilder(keys.includes(arg)?arg:'','new');break
 case 'prRepeat':practiceBuilder(keys.includes(arg)?arg:'','missed');break
 case 'testList':choiceCatalog();break
 case 'testHub':duration=0;choiceHub(arg);break
 case 'testTime':duration=j;main.querySelectorAll('.mcTimes button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));break
 case 'testStart':startChoice(j);break
 case 'pick':pickChoice(j);break
 case 'unpick':pickChoice(-1);break
 case 'homework':solveTask(arg);break
 case 'seeNote':{
  const panel=main.querySelector('[data-result-question="'+j+'"]')
  if(panel){panel.open=true;panel.querySelector('summary').focus({preventScroll:true});panel.scrollIntoView({block:'start'})}
  break
 }
 case 'solutions':{
  const open=b.textContent==='Tüm çözümleri aç'
  main.querySelectorAll('details.worked,details.panel').forEach(node=>node.open=open)
  b.textContent=open?'Çözümleri kapat':'Tüm çözümleri aç'
  break
 }
 case 'parent':guardianView();break
 case 'home':home();break
 case 'coach':coachView();break
 case 'coachGoal':coachGoalEditor();break
 case 'coachCheck':coachCheck(arg);break
 case 'coachInfo':coachInfo(arg);break
 case 'coachQuick':{const [k,i]=arg.split('-');startQuiz(k,[Number(i)]);break}
 case 'coachLab':labView(discoveryLabs.findIndex(([id])=>id===arg),true);break
 case 'coachGame':gameView(arg.startsWith('MAT')?'mat':'tur',true);break
 case 'learn':
  learnView()
  if(arg==='games'){
   const heading=$('#gamesHeading')
   heading.tabIndex=-1
   heading.focus({preventScroll:true})
   heading.scrollIntoView({block:'start'})
  }
  break
 case 'listen':listenView(arg);break
 case 'week':weekView();break
 case 'family':familyView();break
 case 'journal':journalView();break
 case 'observe':labView(j);$('.jb').open=true;$('.jb').scrollIntoView({block:'center'});break
 case 'story':storyView(arg);break
 case 'atolye':atolyeView(arg);break
 case 'profiles':profileManager();break
 case 'method':methodView(arg);break
 case 'game':gameView(arg);break
 case 'labPlus':labPlus(arg);break
 case 'mathDesk':mathDesk(arg);break
 case 'adventure':adventure();break
 case 'lab':labView(arg===undefined?0:j);break
 case 'stats':stats();break
 case 'guide':guide();break
 case 'libraryBack':catalog();break
 case 'choose':if(!tables[arg]){study(arg);break}course=arg;scenario=0;form=firstForm(arg);duration=40;detail();break
 case 'shuffle':{
  const prev=selectedQuestions(course,scenario,4)
  mix=null
  const next=selectedQuestions(course,scenario,4)
  if(next.every((x,i)=>x.idx===prev[i].idx)){
   const i=Math.floor(Math.random()*next.length),c=questions(course,scenario,2)[i]
   next[i]=prev[i].idx===c.idx?questions(course,scenario,3)[i]:c
  }
  detail(false);break}
 case 'scenario':scenario=j;detail(false);break
 case 'form':form=j;detail(false);break
 case 'duration':duration=j;detail(false);break
 case 'print':printOne(false);break
 case 'key':printOne(true);break
 case 'begin':begin();break
 case 'penBegin':begin(undefined,false,false,null,true);break
 case 'handMode':case 'typeMode':current.handMode=a==='handMode';save();exam();break
 case 'go':current.i=j;save();exam();break
 case 'flag':current.flags[current.i]=!current.flags[current.i];save();exam();break
 case 'finish':{
  if(isChoice(current)){
   const blank=current.answers.filter(x=>!x).length
   const flags=current.flags.filter(Boolean).length
   ask(current.homework?'Ödevi teslim ediyor musun?':'Testi bitiriyor musun?',(blank?blank+' soruyu boş bıraktın. ':'Tüm soruları yanıtladın. ')+(flags?flags+' soru işaretli. ':'')+'Puanın seçtiğin şıklara göre hesaplanacak. Kalem çizimleri cevap yerine geçmez.','review',current.homework?'Ödevi teslim et':'Testi bitir')
   break
  }
  const n=current.answers.filter((x,i)=>hasGap(current,i)).length,flags=current.flags.filter(Boolean).length
  if(current.homework){
   ask('Ödevini teslim ediyor musun?',(n?n+' soruda boş alan var. ':'')+'Teslimden sonra cevaplarını değiştiremezsin. Velin yeni çözümünü inceleyip sana yorum gönderebilir.','review','Ödevi teslim et')
   break
  }
  ask('Sınavı bitiriyor musun?',(n?n+' soruda boş yanıt alanı var. Kâğıtta çözdüysen sorun yok. ':'Tüm sorulara yanıt yazdın. ')+(flags?flags+' işaretli sorun var. ':'')+(current.q.some((_,i)=>hasWrittenInk(current,i))?'Kalemle veya cetvelle çizim olan sayfaları yanıtlı saydım. Tüm bölümleri kontrol et. ':'')+'Puanlamaya geçince yanıtların kilitlenir.','review','Puanlamaya geç');break}
 case 'review':finish();break
 case 'complete':{
  const left=current.marks.filter(m=>!m.some(Boolean)).length
  if(left)ask('Puanı kaydedelim mi?',left+' soru için hiçbir ölçüt işaretlenmedi. Bu sorular sıfır puan alacak. Daha sonra puanı düzenleyebilirsin.','done','Kaydet')
  else{gradeComplete()}break}
 case 'done':gradeComplete();break
 case 'open':current=b.dataset.id?historyList.find(t=>t.id===Number(b.dataset.id)):historyList[j];openCurrent();break
 case 'edit':if(isChoice(current))break;current.status='review';save();review();break
 case 'zoom':{
  const box=b.closest('.sourceCase')
  const visual=box.querySelector('.pictureRow, img, svg')
  popup.innerHTML='<div class="row spread"><h2>Görsel</h2>'+btn('close','Kapat')+'</div><div class="largePicture" tabindex="0"></div>'
  const frame=popup.querySelector('.largePicture')
  frame.lang=box.lang
  frame.append(visual.cloneNode(true))
  popup.showModal()
  break}
 case 'supplement':{
  const active=historyList.find(t=>!t.personal&&t.q[0]?.code===bonusCode&&!t.retry&&t.status!=='done')
  if(active){current=active;openCurrent()}else{course='din';form=5;scenario=0;begin(bonusList,false,true)}
  break}
 case 'extra':{
  course=arg;form=Number(b.dataset.act.split(':')[2]||2);scenario=0
  const {fresh,pending}=contextProgress(arg,form)
  if(pending){current=pending;openCurrent()}
  else if(fresh.length)begin(fresh.slice(0,5),false,true)
  break}
 case 'retry':course=current.k;scenario=current.s;form=current.f;begin(weak(current),true,!!current.extra);break
 case 'alternate':course=current.k;scenario=current.s;form=course==='mat'&&current.f>=6?(current.f===10?2:current.f+1):({0:1,1:5,2:3,3:0,4:0,5:6,6:2})[current.f];duration=40;detail();break
 case 'remove':ask('Bu kaydı silelim mi?',recordName(historyList[j])+' · '+label(historyList[j])+' yanıtlarıyla birlikte silinecek.','delete:'+j,'Sil');break
 case 'delete':historyList.splice(j,1);save();stats();break
 default:portalAction(a,arg,j)
 }
})
startGuardian()
