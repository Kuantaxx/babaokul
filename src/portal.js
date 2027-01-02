const $=s=>document.querySelector(s), main=$('main'), popup=$('dialog')
const courses={}
const groups=['Zorunlu dersler','İnsan, Toplum ve Bilim','Din, Ahlak ve Değer','Kültür, Sanat ve Spor','Çoklu Yabancı Dil Eğitimi']
const colors={de:['#fee8e8','#9d3541'],pey:['#f8edd6','#805321'],bil:['#e3efff','#3058a2'],art:['#ffe7df','#984236'],muz:['#f3e4fa','#75469c'],spor:['#e3f4d8','#346421'],reh:['#fff1cb','#8a550c']}
let subject
for(const line of schoolSource.split('\n')){
 if(!line)continue
 if(line.startsWith('# ')){
  const [k,title,g,pic]=line.slice(2).split('|')
  subject=courses[k]={k,title:title||lessons[k][0],group:Number(g||0),pic:pic||k,quiz:[]}
 }else if(line.startsWith('!')){
  const [title,task,a,b,sample]=line.slice(1).split('|')
  subject.work={title,task,a,b,sample}
 }else{
  const [title,prompt,correct,alt1,alt2,explain]=line.split('|')
  subject.quiz.push({title,prompt,choices:[correct,alt1,alt2],explain})
 }
}
Object.assign(art,{
 de:art.eng.replace('Hi!', 'Hallo!').replace('font-size="23"','font-size="16"').replace('x="19" y="45"','x="14" y="39"').replace('#ffb459','#ff998d'),
 pey:'<path fill="#f2bc64" d="M17 15H71Q80 15 80 24V80H20Q10 80 10 70V24Q10 15 17 15Z"/><path fill="white" d="M22 64H82V80H22Q8 73 22 64Z"/><path d="M23 16V63M29 72H79"/><path fill="#398879" d="M44 64H58V88L51 82 44 88Z"/>'+star(52,39,1.6,'#fff5cb')+star(80,14,.85,'#8ad9b5'),
 bil:'<g transform="rotate(6 48 48)"><rect x="13" y="15" width="70" height="51" rx="6" fill="#639de4"/><rect x="19" y="21" width="58" height="39" rx="2" fill="#f5fbff"/><path d="M13 66h70l8 11q-1 6-9 6H13q-8 0-9-6z" fill="#88baff"/><path d="M37 33l-9 7 9 7m21-14 9 7-9 7m-7-18-7 22" stroke-width="4"/><path d="M41 76h14"/></g>'+star(80,13,.74,'#ffd259'),
 art:'<path d="M47 13C14 8-2 56 19 75s36 11 36-2c0-13-15-10-8-18s32 14 38-10Q90 19 47 13Z" fill="#ffd6a0"/><circle cx="33" cy="65" r="6" fill="white"/>'+['#ed806a','#ffcf3b','#30ad86','#5fa4f7'].map((c,i)=>'<circle cx="'+[21,32,49,67][i]+'" cy="'+[46,29,25,34][i]+'" r="6.5" fill="'+c+'"/>').join('')+'<g transform="rotate(31 65 60)"><path d="M63 89l-3-53h13l-4 53q-3 8-6 0Z" fill="#58c0ae"/><path d="M60 34q-9-12 7-27 1 10 7 15t-2 14Z" fill="#f48468"/><path d="M59 35h15v9H59Z" fill="white"/></g>',
 muz:'<g transform="rotate(8 45 48)"><path d="M27 64V22L76 8v55h-7V26l-35 9v34Z" fill="#bb9de7"/><ellipse cx="22" cy="70" rx="14" ry="10" fill="#fd9773"/><ellipse cx="64" cy="64" rx="14" ry="10" fill="#fbc452"/></g>'+star(12,27,.65,'#ffcd5a')+star(84,72,.67,'#fff'),
 spor:'<circle cx="48" cy="48" r="37" fill="#fff"/><g fill="#4da987"><path d="M32 42l16-12 16 12-6 19H38zM18 26l12-10 9 3-13 10zM59 13l12 6 6 8-10-1zM12 51l9 7 1 14-7-9zM44 84l-8-9 16-2 7 10zM81 33l-9 20 8 10 5-13z"/></g><path d="M26 29l6 13m32 0 8 11M48 30l-9-11m19 42-6 12M38 61l-17-3M67 26l-3 16M22 72l14 3m23 8 21-20"/>',
 reh:'<g transform="rotate(-9 48 48)"><circle cx="48" cy="48" r="36" fill="#f4b54f"/><circle cx="48" cy="48" r="29" fill="#fffaf1"/><path d="M48 19v5m0 48v5M19 48h5m48 0h5"/><path d="M63 29L53 53 33 67l10-24Z" fill="#e87669"/><path d="M53 53L33 67l10-24Z" fill="#83cfbe"/><circle cx="48" cy="48" r="4" fill="#fff"/></g>'+star(81,16,.7,'#fff')
})
const portalKey='yazili-kulubu-panel-1'+profileSuffix
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Istanbul'})
const dateText=(v,opts={day:'numeric',month:'long'})=>new Date(v+'T12:00:00').toLocaleDateString('tr-TR',opts)
const ui={chosen:['de','pey'],dates:{},quiz:{},work:{},plan:[],nick:''}
try{Object.assign(ui,JSON.parse(localStorage.getItem(portalKey)||'{}'))}catch{warn()}
if(!ui.extraAdded){
 ui.chosen=[...new Set([...ui.chosen,'de','pey'])]
 ui.extraAdded=true
}
if(!ui.masalAdded){
 if(!ui.chosen.includes('masal'))ui.chosen.push('masal')
 ui.masalAdded=true
}
function persist(){try{localStorage.setItem(portalKey,JSON.stringify(ui));window.queueFamily?.();window.queueArchive?.()}catch{warn();return false}}
const keys=Object.keys(courses)
const mine=()=>keys.filter(k=>!courses[k].group||ui.chosen.includes(k))
const schedule=()=>mine().map(k=>({k,date:ui.dates[k]??(lessons[k]?'2027-01-'+String(lessons[k][1]).padStart(2,'0'):'')})).filter(m=>m.date).sort((a,b)=>a.date.localeCompare(b.date))
const examDay=k=>schedule().find(t=>t.k===k)?.date
const dateLabel=k=>examDay(k)?dateText(examDay(k),{day:'numeric',month:'long',year:'numeric',weekday:'long'}):'Tarih girilmedi'
const nick=()=>escapeHtml(ui.nick.trim()||'Öğrenci')
const tint=k=>lessons[k]?.slice(3)||colors[courses[k].pic]||lessons[courses[k].pic].slice(3)
const tile=k=>'<span class="bubble" style="'+theme(k)+'">'+(k==='masal'?taleBook:figure(courses[k].pic))+'</span>'
const scoreFor=k=>Object.values(ui.quiz[k]||{}).filter(x=>x===0).length
const completed=k=>historyList.filter(t=>t.k===k&&!t.retry&&!t.extra&&t.status==='done')
const doneCount=k=>new Set(completed(k).filter(t=>!isChoice(t)).map(t=>t.s)).size
const courseName=k=>courses[k].group&&['smuz','dil'].includes(k)?'Seçmeli '+name(k):name(k)
const shortName=k=>({bil:'Bilişim Teknolojileri',spor:'Beden Eğitimi',reh:'Rehberlik',din:'Din Kültürü',pey:'Siyer'})[k]||courseName(k)
const menu=[['home','Ana sayfa','home'],['catalog','Derslerim','book'],['learn','Keşfet','explore'],['plan','Çalışma planım','calendar'],['stats','Gelişimim','stats'],['mistakes','Tekrar defteri','repeat'],['guide','Rehber','help']]
let quizOrders=[]
let filter='core',search='',quizIndex=0,quizSet=[],quizChoice=null,quizPicks=[],origin='home'
function nav(){
 const parent=({path:'learn',tutor:'learn',year:'learn',adventure:'learn',mathDesk:'learn',testHub:'catalog',parent:'stats',week:'plan',family:'stats',journal:'learn',listen:'learn',workshop:'learn',story:'learn',coach:'plan',coachInfo:'plan',lab:'learn',game:'learn',exam:'catalog',review:'stats',result:'stats',detail:'catalog',study:'catalog',quiz:'catalog',work:'catalog',summary:'catalog'})[page]||page
 const title=menu.find(([k])=>k===parent)?.[1]||'Derslerim'
 $('header').innerHTML=`<div class="rail"><div class="brandbox">${btn('home',logo+'Yazılı Kulübü','brand')}<small>${page==='year'?'Yıl boyunca':'5. sınıf &nbsp; · &nbsp; 1. dönem'}</small></div>
 <nav>${menu.map(([id,t,i])=>btn(id,icon(i)+'<span class="fullNav">'+t+'</span><span class="smallNav">'+({catalog:'Dersler',plan:'Plan',stats:'Gelişim',mistakes:'Tekrar'}[id]||t)+'</span>','nav '+(parent===id?'active':''),'aria-label="'+t+'" '+(parent===id?'aria-current="page"':''))).join('')}</nav>
 <div class="railbottom">${btn('manage',icon('settings')+'Dersleri düzenle','nav')}<small>2026–2027 eğitim yılı</small></div></div>
 <div class="mast row spread"><div class="stateTitle">${title}</div><div class="row headright"><span class="today row">${icon('calendar')}${dateText(today(),{day:'numeric',month:'long',weekday:'long'})}</span>
 ${btn('appearance',svg('24 24','<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/>','icon'),'viewSettings','aria-label="Görünüm ve karanlık mod" title="Görünüm ve karanlık mod"')}
 ${btn('profile','<span class="avatar">'+escapeHtml((ui.nick.trim()[0]||'Ö').toLocaleUpperCase('tr'))+'</span><span class="user">'+nick()+'</span>'+icon('down'),'profile','aria-label="Öğrenci profilini düzenle"')}</div></div>`
}
// One transparent sprite sheet, bundled for offline use.
function clubPortrait(role){
 return `<span class="clubPortrait pose-${role}" aria-hidden="true"></span>`
}
function pageHeading(role,title,tip='',controls=''){
 return `<div class="clubHead scene-${role}">
 <div class="clubCopy"><h1>${title}</h1>${tip?'<p>'+tip+'</p>':''}
 ${controls?'<div class="clubActions">'+controls+'</div>':''}</div>
 <div class="clubScene" aria-hidden="true">
 <svg viewBox="0 0 310 152" focusable="false" fill="none">
 <path fill="white" opacity=".55" d="M0 152q15-21 41-18q13-38 51-24q30-36 72 0q19-16 49-2q26-36 54-14q24-32 66-23v81Z"/>
 <path d="M13 98q36 3 45-19c18-37-27-36-16-8q17 27 63-19" stroke="currentColor" stroke-width="2" stroke-dasharray="4 7" stroke-linecap="round" opacity=".45"/>
 <path d="m109 28 4 12 12 4-12 4-4 12-4-12-12-4 12-4zm171 22 3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="white"/>
 <path d="m80 86 3 8 8 3-8 3-3 8-3-8-8-3 8-3zm187-72 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffc444"/>
 </svg>${clubPortrait(role)}</div></div>`
}
function homeActivities(){
 const daily=todayPractice()
 const status=daily?.status==='done'?sum(grade(daily))+' puan · Sonucu gör':daily?daily.answers.filter(Boolean).length+' / 5 yanıt · Devam et':'Kısa bir tur'
 const actions=[
  ['dailyFive','dailyStar','Günün 5 Sorusu',status],
  ['testList','testBoard','Test çöz','Bir ders seç'],
  ['lab','labFlask','Fen laboratuvarı','Deneyleri keşfet'],
  ['learn:games','gamePad','Oyunla öğren','Bir oyun seç']
 ]
 return `<section class="homeActivities" aria-label="Bugün ne yapmak istersin?">
 ${actions.map(([act,cls,title,note])=>btn(act,`<span class="activityArt" aria-hidden="true"></span><b>${title}</b><small>${note}</small>`,'homeActivity '+cls)).join('')}
 </section>
 <div class="homeTools">
 ${coachBanner()}
 ${btn('practice',icon('settings')+'<span><b>Kendi testini oluştur</b><small>Ders, süre ve soru sayısı seç</small></span>'+icon('arrow'),'buildTest')}
 </div>`
}
const taleBook=svg('96 96',`
 <path d="M9 45L48 56L87 45L90 79Q68 77 48 89Q31 78 6 79Z" fill="#ba96ed"/>
 <path d="M12 38Q32 38 48 52Q63 38 84 38L85 72Q64 73 48 84Q33 74 11 72Z" fill="#fffaf0"/>
 <path d="M48 52V84M19 50L37 56M19 59L33 64M58 57L76 50M58 65L71 60"/>
 <path d="M36 38L31 17L42 24L49 9L56 24L69 17L63 38Q48 36 36 38Z" fill="#ffce58"/>
 ${star(16,21,.59,'#fc9680')}${star(83,26,.65,'#71c9ac')}
`)
function subjectCard(k){
 const c=courses[k],isExam=!!tables[k], total=isExam?tables[k].length:c.quiz.length+1
 const n=isExam?doneCount(k):scoreFor(k)+Number(!!ui.work[k]?.done)
 const d=examDay(k)
 const sub=isExam?'Yazılıya hazırlan':c.group?'Seçmeli ders':'Tekrar ve etkinlik'
 const status=n?n+' / '+total+(isExam?' senaryo':' adım')+' tamamlandı':d?dateText(d,{month:'long',day:'numeric',weekday:'long'}):'Çalışmaya başla'
 const art=tile(k)
 return btn('choose:'+k,`<span class="row lesson">${art}<span><b>${shortName(k)}</b><small>${sub}</small></span></span>
 <span class="row spread line"><span>${n===total?icon('check'):!n&&d?icon('calendar'):''}${status}</span><span class="arr">${icon('arrow')}</span></span>
 ${n?'<span class="lessonTrack" aria-hidden="true"><span style="width:'+100*n/total+'%"></span></span>':''}`,'card',`style="${theme(k)}" aria-label="${courseName(k)}, ${sub}, ${status}"`)
}
function dateRows(upcoming){
 return upcoming.map(({k,date})=>{
 const delta=Math.round((Date.parse(date)-Date.parse(today()))/86400000)
 return btn('choose:'+k,`<span class="daybox"><b>${Number(date.slice(-2))}</b>${dateText(date,{month:'short'})}</span><div><b>${shortName(k)}</b><small>${dateText(date,{weekday:'long'})}</small></div><span class="until">${delta<0?'Geçti':delta===0?'Bugün':delta===1?'Yarın':delta+' gün'}</span>`,'dateRow',`style="${theme(k)}"`)
 }).join('')||'<p>Planında yaklaşan sınav yok.</p>'
}
function home(){
 origin='home'
 const upcoming=schedule().filter(t=>t.date>=today())
 const active=historyList.find(t=>t.status!=='done'&&!t.homework)
 const pick=upcoming[0]?.k||'mat'
 const plan=ui.plan.filter(t=>t.date===today())
 const done=plan.filter(t=>t.done).length
 const welcome=ui.nick.trim()?'Merhaba, '+nick()+'!':active?'Devam edelim mi?':'Hazır mısın?'
 const next=active?recordName(active,shortName)+'<br>'+label(active):upcoming.length?
  'Sıradaki sınavın <b>'+shortName(pick)+'</b><br>'+dateText(upcoming[0].date,{day:'numeric',month:'long',weekday:'long'}):
  'Bugün hangi dersi keşfetmek istersin?'
 const start=active?btn('open:0',(active.status==='review'?'Puanlamaya devam':'Devam et')+icon('arrow'),'primary',`data-id="${active.id}"`):
  upcoming.length?btn('choose:'+pick,(tables[pick]?'Yazılıya hazırlan':'Derse git')+icon('arrow'),'primary'):btn('catalog','Derslerimi aç'+icon('arrow'),'primary')
 show('home',`<div class="dash clubHome"><div class="homeDesk">
 <section class="flight"><div class="flightCopy">
 <h1>${welcome}</h1><p>${next}</p>${start}
 </div></section>
 ${myAssignments()}${familyAgendaCard()}
 ${latestAssessment()}
 ${studyDoor()}
 ${homeActivities()}
 </div>
 <div class="homeSubjects">${pathDoor()}
 <div class="row spread heading"><h2>Derslerim</h2>${btn('filter:all','Tüm dersler'+icon('arrow'),'link')}</div>
 <div class="cards">${mine().sort((a,b)=>Number(!tables[a])-Number(!tables[b])||(examDay(a)||'z').localeCompare(examDay(b)||'z')).map(subjectCard).join('')}</div>
 <div class="actions">${btn('manage',icon('plus')+'Seçmeli ders ekle','btn')}</div></div>
 <aside class="side">
 <section class="panel"><div class="row spread"><h3>Bugünkü planım</h3>${btn('add',icon('plus'),'round','aria-label="Planına çalışma ekle"')}</div>
 ${plan.length?'<div class="planMeter"><div style="width:'+done/plan.length*100+'%"></div></div><small>'+done+' / '+plan.length+' tamamlandı</small>'+taskRows(plan,true):
 `<div class="suggestion"><div class="row">${tile(pick)}<div><b>${shortName(pick)}</b><small>Önerilen kısa tekrar</small></div></div>${btn('quick:'+pick,'Tekrara başla'+icon('arrow'),'softBtn')}</div>`}
 ${btn('plan','Planımı aç'+icon('arrow'),'link')}</section>
 ${guardianLink()}
 <section class="panel"><div class="row spread"><h3>Sınav takvimim</h3>${btn('dates',icon('edit'),'round','aria-label="Sınav tarihlerini düzenle"')}</div>
 ${dateRows(upcoming.slice(0,6))}${btn('plan','Tüm takvim'+icon('arrow'),'link')}</section>
 <section class="panel"><h3>Tekrar defterim</h3><p>${weakItems().length?'Tekrar edilecek '+weakItems().length+' soru var.':'Zorlandığın sorular burada toplanır.'}</p>${btn('mistakes','Defteri aç'+icon('arrow'),'link')}</section></aside></div>
 <footer>5. sınıf · 2026–2027 · Bağımsız çalışma materyali</footer>`)
}
function catalog(){
 origin='catalog'
 show('catalog',`${pageHeading('books','Ders kitaplığım','Bugün hangi dersi keşfetmek istersin?',
 btn('testList',icon('book')+'Test çöz','primary')+btn('manage',icon('settings')+'Dersleri düzenle','btn'))}
 <div class="filters"><div class="tabs">${[['core','Derslerim'],['all','Tümü'],['exam','Yazılılar'],['elect','Seçmeliler']].map(([v,l])=>btn('filter:'+v,l,'tab',`aria-pressed="${filter===v}"`)).join('')}</div>
 <input id="search" type="search" aria-label="Ders ara" placeholder="Ders ara…" value="${escapeHtml(search)}"></div>
 <div id="listing"></div>`)
 $('#search').oninput=e=>{search=e.target.value;listing()};listing()
}
const courseSearchText=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')
function listing(){
 const clean=courseSearchText
 const chosen=filter==='core'?mine():filter==='exam'?Object.keys(tables):keys.filter(k=>filter!=='elect'||courses[k].group)
 $('#listing').innerHTML=groups.map((g,i)=>{
  const matches=chosen.filter(k=>courses[k].group===i&&clean(courseName(k)).includes(clean(search.trim())))
  return matches.length?`<h2 class="heading">${i?'Seçmeli · ':''}${g}</h2><div class="cards">${matches.map(subjectCard).join('')}</div>`:''
 }).join('')||'<p>Bu grupta eşleşen ders bulunamadı.</p>'+btn('filter:all','Bütün dersleri göster')
}
function validateDate(d){return d&&/^\d{4}-\d{2}-\d{2}$/.test(d)?d:''}
function modal(title,html,submit){
 popup.innerHTML=`<form id="editor"><div class="row spread"><h2>${title}</h2>${btn('close',icon('close'),'round','type="button" aria-label="Kapat"')}</div>${html}<div class="row actions"><button class="primary" type="submit">Kaydet ${icon('check')}</button>${btn('close','Vazgeç','btn','type="button"')}</div></form>`
 $('#editor').onsubmit=e=>{e.preventDefault();const data=new FormData(e.target);popup.close();submit(data);persist();refresh()}
 popup.showModal()
}
function refresh(){
 if(page==='parent')return guardianView()
 if(page==='week')return weekView()
 if(['learn','game','lab','story','listen','workshop','journal','week','family'].includes(page)){nav();return}
 if(page==='detail')detail(false)
 else if(page==='study')study(course)
 else if(page==='quiz')quizView()
 else if(page==='work')workView(course)
 else if(page==='review')review()
 else if(page==='result')result()
 else if(page==='exam')exam()
 else if(page==='summary')quizSummary()
 else if(page==='coachInfo')coachView()
 else ({catalog,home,coach:coachView,plan:planner,stats,guide,mistakes}[page]||home)()
}
function manage(){
 modal('Seçmeli derslerim','<p>Okulunda aldığın dersleri işaretle. Seçimini değiştirdiğinde önceki çalışmaların korunur.</p>'+groups.slice(1).map((g,i)=>'<h3>'+g+'</h3>'+keys.filter(k=>courses[k].group===i+1).map(k=>`<label class="selectRow"><input type="checkbox" name="picked" value="${k}" ${ui.chosen.includes(k)?'checked':''}>${courseName(k)}</label>`).join('')).join(''),data=>ui.chosen=data.getAll('picked'))
}
function editDates(){
 modal('Sınav tarihlerim','<p>İlk altı tarih MEB takviminden gelir. Okulunun duyurusuna göre değiştirebilirsin. Boş bıraktığın ders takvimden kalkar.</p>'+mine().map(k=>`<label class="dateEdit">${courseName(k)}<input type="date" name="${k}" value="${examDay(k)||''}"></label>`).join('')+btn('restoreDates','MEB tarihlerini geri yükle','link','type="button"'),data=>mine().forEach(k=>ui.dates[k]=validateDate(data.get(k))))
}
function addPlan(k,id){
 const t=ui.plan.find(x=>x.id===id)
 const selected=t?.k||k||schedule().find(x=>x.date>=today())?.k||'mat'
 modal(t?'Çalışmayı düzenle':'Planıma ekle',`<label>Ders<select name="k">${keys.map(k=>`<option value="${k}" ${selected===k?'selected':''}>${courseName(k)}</option>`).join('')}</select></label>
 <label>Tarih<input required type="date" name="date" value="${t?.date||today()}"></label>
 <label>Çalışma hedefim<input name="note" maxlength="90" required pattern=".*\\S.*" value="${escapeHtml(t?.note||'Kısa tekrar yap')}" placeholder="Örneğin, C kitapçığını çöz"></label>
 <label>Süre (dakika)<input required type="number" min="1" max="180" name="minutes" value="${t?.minutes||10}"></label>`,data=>{
 const item={...Object.fromEntries(data),id:t?.id||Date.now(),done:t?.done||false}
 item.kind=item.note==='Kısa tekrar yap'?'quick':(t&&t.k===item.k&&t.note===item.note?t.kind:null)
 if(t)Object.assign(t,item);else ui.plan.push(item)
 if(!mine().includes(item.k))ui.chosen.push(item.k)
 page='plan'
 })
}
function taskRows(arr,compact=false){
 return arr.map(t=>`<div class="taskRow ${t.done?'checked':''}">${btn('toggle:'+t.id,t.done?icon('check'):'','checkBtn',`aria-label="${escapeHtml(t.note)} tamamlandı" aria-pressed="${t.done}"`)}
 <div>${btn(t.kind==='holiday'?'year:'+t.k+':'+Number(t.level):(t.kind==='path'?'path:':t.kind==='quick'?'quick:':t.kind==='work'?'work:':'choose:')+t.k,shortName(t.k),'taskName')}<small>${escapeHtml(t.note)} · ${t.minutes} dk</small></div>
 ${compact?'':btn('modify:'+t.id,icon('edit'),'round','aria-label="Düzenle"')+btn('drop:'+t.id,icon('close'),'round','aria-label="Planımdan kaldır"')}</div>`).join('')
}
function suggest(){
 if(ui.week?.limits)return weekSuggest()
 const byDate=new Map()
 for(const t of ui.plan)byDate.set(t.date,(byDate.get(t.date)||0)+Number(t.minutes))
 const proposed=[]
 for(const {k,date} of schedule()){
  if(date<=today())continue
  const previous=n=>new Date(Date.parse(date)-n*86400000).toISOString().slice(0,10)
  const exam=!!tables[k]
  for(const [lead,minutes,note,kind] of [[3,exam?40:20,exam?'Bağlam temelli deneme çöz':'Uygulama etkinliğini yap',exam?'exam':'work'],[1,10,'Kısa tekrar yap','quick']]){
   if(ui.plan.some(x=>x.k===k&&x.date>=today()&&x.date<date&&(x.kind===kind||x.note===note)))continue
   if(lead===3&&previous(2)<today())continue
   const choices=(lead===3?[3,4,2,5]:[1,2]).map(previous).filter(d=>d>=today())
   const day=choices.find(d=>(byDate.get(d)||0)+minutes<=50)
   if(!day)continue
   byDate.set(day,(byDate.get(day)||0)+minutes)
   proposed.push({date:day,k,kind,note,minutes,id:Date.now()+proposed.length,done:false})
  }
 }
 return proposed.sort((a,b)=>a.date.localeCompare(b.date))
}
function planPreview(){
 const items=suggest()
 if(!items.length){ask('Planın güncel','Yeni öneri yok. Gelecek sınavlarının tarihlerini kontrol edebilir veya kendi çalışmanı ekleyebilirsin.','add','Çalışma ekle');return}
 modal('Sınava hazırlık planı','<p>'+(ui.week?.limits?'Seçtiğin süreleri ve kişisel kontrolleri dikkate aldık.':'Takvimindeki sınavlara göre günde en fazla 50 dakikalık bir plan önerdik.')+' Eklemek istediklerini seç. Var olan çalışmaların korunur.</p>'+items.map((t,i)=>`<label class="selectRow"><input type="checkbox" name="job" value="${i}" checked><span>${dateText(t.date)} · ${shortName(t.k)}<small>${escapeHtml(t.note)} · ${t.minutes} dk</small></span></label>`).join(''),data=>ui.plan.push(...data.getAll('job').map(i=>items[i])))
}
function planner(){
 const calendar=coachCalendar()
 const dates=[...new Set([...calendar.keys(),...ui.plan.map(x=>x.date)])].sort()
 show('plan',`${pageHeading('calendar','Çalışma planım','Bugün ne çalışacaksın? Bitirdiğinde yanına bir işaret koy.',btn('add',icon('plus')+'Çalışma ekle','primary'))}
 <div class="planSuggest row spread"><div><b>Sınavlarına göre planla</b><small>Yaklaşan sınavların için çalışma ve tekrar günleri seç.</small></div><div class="jbActions">${btn('week','Haftamı dengele'+icon('calendar'))}${btn('suggest','Önerileri gör'+icon('arrow'))}</div></div>
 ${coachBanner()}
 <div class="dash"><div class="panel">${dates.length?dates.map(d=>`<h3 class="planDay">${d===today()?'Bugün · ':''}${dateText(d,{day:'numeric',month:'long',year:'numeric',weekday:'long'})}</h3>${coachCalendarRows(calendar.get(d))}${taskRows(ui.plan.filter(t=>t.date===d))}`).join(''):`<h2>İlk çalışmanı planla</h2><p>Bir dersle başla. Örneğin bugün matematikten 10 dakika tekrar yapabilirsin.</p>${btn('add','Planıma ekle'+icon('arrow'))}`}</div>
 <div class="panel side"><div class="row spread"><h3>Sınav takvimim</h3>${btn('dates',icon('edit'),'round','aria-label="Tarihleri düzenle"')}</div>${dateRows(schedule())}${btn('dates','Tarihleri düzenle','link')}</div></div>`)
}
function practiceBar(k){
 const c=courses[k]
 return `<div class="practiceBar"><div>${btn('quick:'+k,icon('repeat')+'Kısa tekrar · '+c.quiz.length+' soru','pill')}${studyLinks(k)}${btn('add:'+k,icon('calendar')+'Planıma ekle','pill')}</div>${c.group?btn('pin:'+k,(mine().includes(k)?icon('check')+'Derslerimde':icon('plus')+'Derslerime ekle'),'link'):''}</div>`
}
function study(k){
 course=k
 const c=courses[k],w=c.work
 show('study',`${back()}<div class="row title">${tile(k)}<div><h1>${courseName(k)}</h1><small>${groups[c.group]}${examDay(k)?' · '+dateLabel(k):''}</small></div></div>
 ${programNote(k)}
 ${choiceEntry(k)}
 ${practiceBar(k)}
 <div class="columns"><section class="panel"><h2>Kısa tekrar</h2><p>Bir cevap seç ve açıklamayı hemen gör.</p>
 ${c.quiz.map((q,i)=>btn('single:'+i,`<span>${q.title}</span><span>${ui.quiz[k]?.[i]===0?'Doğru':ui.quiz[k]?.[i]!=null?'Tekrar et':'Başla'} ${icon('arrow')}</span>`,'topic row spread single')).join('')}
 <p class="small">${scoreFor(k)} / ${c.quiz.length} doğru · Son cevapların</p>
 ${btn('quick:'+k,'Tekrarı başlat'+icon('arrow'),'primary')}</section>
 <section class="panel workCard"><small>Uygulama etkinliği</small><h2>${w.title}</h2><p>${w.task}</p>${btn('work:'+k,(ui.work[k]?.done?'Çalışmamı gör':ui.work[k]?.text?'Devam et':'Etkinliği aç')+icon('arrow'))}</section></div>
 <p class="small">Bu ders için kısa ev çalışmaları hazırladık. Okulundaki etkinlik ve değerlendirme biçimi farklı olabilir.</p>`)
}
function startQuiz(k,ids=null){
 course=k;quizIndex=0;quizSet=ids||courses[k].quiz.map((_,i)=>i);quizChoice=null;quizPicks=[];quizOrders=quizSet.map(()=>choiceMix([0,1,2]));quizView()
}
function quizView(){
 const k=course,i=quizSet[quizIndex],q=courses[k].quiz[i],done=quizChoice!==null
 const order=quizOrders[quizIndex]??=choiceMix([0,1,2])
 show('quiz',`<div class="narrow">${btn('choose:'+k,icon('back')+shortName(k),'link')}<div class="row spread title"><h2>Kısa tekrar</h2><b>${quizIndex+1} / ${quizSet.length}</b></div>
 <section class="panel"><small>${q.title}</small><p class="question">${q.prompt}</p>
 ${order.map((x,j)=>btn('answer:'+x,'<b>'+String.fromCharCode(65+j)+'</b><span>'+q.choices[x]+'</span>'+(done&&x===0?icon('check'):done&&quizChoice===x?icon('close'):''),'option '+(done?(x===0?'right':quizChoice===x?'wrong':''):''),done?'disabled':'')).join('')}
 ${done?`<div role="status" class="feedback"><h3>${quizChoice===0?'Doğru cevap!':'Birlikte bakalım'}</h3><p>${q.explain}</p></div>${btn('quizNext',(quizIndex+1<quizSet.length?'Sonraki soru':'Sonucu gör')+icon('arrow'),'primary')}`:''}</section></div>`)
}
function quizSummary(){
 const k=course,c=courses[k]
 show('summary',`<div class="narrow"><section class="panel">${pageHeading('star',shortName(k)+' · Kısa tekrar')}
 <h2>${quizPicks.filter(x=>x===0).length} / ${quizSet.length} doğru</h2>
 ${quizSet.map((i,j)=>'<div class="topic"><b>'+c.quiz[i].title+' · '+(quizPicks[j]===0?'Doğru':'Tekrar et')+'</b><p>'+c.quiz[i].explain+'</p></div>').join('')}
 ${coachBanner()}
 <div class="actions">${btn('choose:'+k,'Derse dön','primary')}${btn('mistakes','Tekrar defteri')}${btn('home','Ana sayfa','link')}</div></section></div>`)
}
function workView(k){
 course=k
 const w=courses[k].work,r=ui.work[k]||{text:'',checks:[false,false],done:false}
 show('work',`<div class="narrow">${btn('choose:'+k,icon('back')+shortName(k),'link')}<div class="panel">${pageHeading('write',w.title)}<p>${w.task}</p>
 <textarea maxlength="4000" id="workNote" aria-label="Çalışmam" placeholder="Yanıtını veya kâğıtta yaptığın çalışmanın kısa açıklamasını yaz.">${escapeHtml(r.text)}</textarea><small>Bu tarayıcıda otomatik kaydedilir.</small>
 <details class="hint"><summary>Örnek çalışma</summary><p>${w.sample}</p></details><h3>Kendimi değerlendireyim</h3>
 ${[w.a,w.b].map((txt,i)=>`<label class="selectRow"><input type="checkbox" class="workCheck" ${r.checks[i]?'checked':''}>${txt}</label>`).join('')}
 <div class="actions">${btn('workDone',r.done?'Tamamlandı '+icon('check'):'Çalışmayı tamamla','primary',r.done?'disabled':'')}${btn('choose:'+k,'Kaydet ve çık','link')}</div><small id="workMsg" role="status"></small></div></div>`)
 const sync=()=>{
  const checks=[...document.querySelectorAll('.workCheck')].map(el=>el.checked)
  ui.work[k]={text:$('#workNote').value,checks,done:false}
  const b=$('[data-act="workDone"]');b.disabled=false;b.textContent='Çalışmayı tamamla'
  $('#workMsg').textContent='';persist()
 }
 $('#workNote').oninput=sync
 document.querySelectorAll('.workCheck').forEach(el=>el.onchange=sync)
}
function weakItems(){
 const items=new Map()
 for(const t of historyList.filter(t=>t.status==='done').sort((a,b)=>(b.gradedAt||b.id)-(a.gradedAt||a.id)||b.id-a.id))t.q.forEach((x,i)=>{
  const id=tagOf(x)
  if(!items.has(id))items.set(id,t.marks[i].every(Boolean)?null:{x,k:questionCourse(t,i),s:t.s,f:t.f})
 })
 const result=[...items.values()].filter(Boolean)
 for(const k of keys)for(const [i,val] of Object.entries(ui.quiz[k]||{}))if(val!==0)result.push({k,quiz:Number(i)})
 return result
}
function mistakes(){
 const items=weakItems()
 show('mistakes',`<div class="narrow">${pageHeading('ideas','Tekrar defterim','Zorlandığın soruları yeniden dene. Doğru çözdüklerin bu listeden çıkar.')}
 ${coachBanner()}
 ${items.length?keys.map(k=>{
 const sub=items.filter(t=>t.k===k)
 if(!sub.length)return ''
 return `<section class="panel"><div class="row">${tile(k)}<h2>${shortName(k)}</h2></div>${sub.map(item=>{
 const m=items.indexOf(item)
 return btn('revisit:'+m,'<span>'+(item.x?getQ(item.x).name:courses[k].quiz[item.quiz].title)+'<small>'+(item.x?(isChoice(item)?'Dört seçenekli test':'Açık uçlu soru'):'Kısa tekrar')+'</small></span>'+icon('arrow'),'topic row spread single')
 }).join('')}</section>`
 }).join(''):'<section class="panel"><h2>Şu an tekrar sorusu yok.</h2><p>Bir dersten kısa tekrar yaparak başlayabilirsin.</p>'+btn('catalog','Derslerime git','primary')+'</section>'}</div>`)
}
function overview(){
 const exams=historyList.filter(t=>!t.extra&&!t.retry&&t.status==='done')
 const attempts=keys.filter(k=>ui.quiz[k]||ui.work[k]||exams.some(t=>t.k===k))
 return `<div class="panel"><div class="counters">${[[exams.length,'Tam deneme'],[sum(keys.map(scoreFor)),'Kısa tekrar doğrusu'],[keys.filter(k=>ui.work[k]?.done).length,'Etkinlik'],[weakItems().length,'Tekrar sorusu']].map(([n,l])=>'<div><b>'+n+'</b><small>'+l+'</small></div>').join('')}</div>
 ${attempts.map(k=>{
 const t=exams.find(t=>t.k===k)
 return btn('choose:'+k,`<span>${shortName(k)}<small>${[t?'Son deneme '+sum(grade(t))+' / 100':'',ui.quiz[k]?'Kısa tekrar '+scoreFor(k)+' / '+courses[k].quiz.length:'',ui.work[k]?.done?'Etkinlik tamamlandı':ui.work[k]?'Etkinlik taslağı':''].filter(Boolean).join(' · ')}</small></span>${icon('arrow')}`,'topic row spread single')
 }).join('')}${btn('mistakes','Tekrar defterine git'+icon('arrow'),'link')}</div><h2 class="heading">Deneme geçmişim</h2>`
}
function portalAction(a,arg,j){
 switch(a){
 case 'catalog':filter='core';search='';catalog();break
 case 'filter':filter=arg;search='';catalog();break
 case 'manage':manage();break
 case 'profile':modal('Öğrenci profili',`<label>Takma adın<input maxlength="16" name="nick" value="${escapeHtml(ui.nick)}" placeholder="Öğrenci"></label><p>Adını yazmak zorunda değilsin. Çalışmaların bu tarayıcıda saklanır.</p>${btn('profiles','Profiller ve yedekler '+icon('arrow'),'btn','type="button"')}`,data=>ui.nick=data.get('nick').trim());break
 case 'pin':ui.chosen=mine().includes(arg)?ui.chosen.filter(k=>k!==arg):[...ui.chosen,arg];persist();if(tables[arg])detail(false);else study(arg);break
 case 'plan':planner();break
 case 'suggest':planPreview();break
 case 'dates':editDates();break
 case 'add':addPlan(arg);break
 case 'modify':addPlan(null,j);break
 case 'toggle':{
  const t=ui.plan.find(x=>x.id===j);t.done=!t.done;persist()
  if(page==='home')home();else planner()
  break}
 case 'drop':ask('Çalışma kaldırılsın mı?',escapeHtml(ui.plan.find(t=>t.id===j).note),'unplan:'+j,'Kaldır');break
 case 'unplan':ui.plan=ui.plan.filter(t=>t.id!==j);persist();planner();break
 case 'quick':startQuiz(arg);break
 case 'single':startQuiz(course,[j]);break
 case 'answer':
  if(page!=='quiz'||quizChoice!==null)break
  quizChoice=j;quizPicks.push(j)
  ui.quiz[course]??={};ui.quiz[course][quizSet[quizIndex]]=j;coachQuizMark(course,quizSet[quizIndex],j);persist();quizView();break
 case 'quizNext':
  if(quizIndex+1>=quizSet.length)quizSummary()
  else{quizIndex++;quizChoice=null;quizView()}break
 case 'work':workView(arg);break
 case 'workDone':{
  const r=ui.work[course]
  if(!r?.text.trim()||!r.checks.every(Boolean)){$('#workMsg').textContent='Önce yanıtını yaz ve iki ölçütü de kontrol et.';break}
  r.done=true;persist();workView(course);break}
 case 'mistakes':mistakes();break
 case 'revisit':{
  const item=weakItems()[j]
  if(item.x){course=item.k;scenario=item.s;form=item.f;begin([item.x],true)}
  else startQuiz(item.k,[item.quiz])
  break}
 }
}
