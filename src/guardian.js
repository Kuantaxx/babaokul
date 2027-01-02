// Pairing material belongs to the current device, never to exported student backups.
const familyUrl='https://kuantaxx.github.io/babaokul/'
const familyAPI='https://babaokul-veli.vercel.app/api/report'
const familyLocal='yk-family-1'+profileSuffix
const familyEncoder=new TextEncoder()
const familyHex=bytes=>Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
const familyRandom=()=>familyHex(crypto.getRandomValues(new Uint8Array(32)))
const familyDigest=async text=>familyHex(await crypto.subtle.digest('SHA-256',familyEncoder.encode(text)))
const familyKey=key=>crypto.subtle.importKey('raw',new Uint8Array(key.match(/../g).map(h=>parseInt(h,16))),{name:'AES-GCM'},false,['encrypt','decrypt'])
let familyDevice,familyPending,remoteReport,familyTimer,familyPoll,familyBusy=false,familyAgain=false,familyLast='',familyMsg='',familyRevision='',familyOpen
const familyValid=s=>typeof s==='string'&&/^[0-9a-f]{64}$/.test(s)
async function familyCall(op,d,more={}){
 const id=await familyDigest(d.reader)
 const result=await fetch(familyAPI,{method:'POST',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',
  headers:{'Content-Type':'application/json',Authorization:'Bearer '+(op==='read'?d.reader:['assign','grade','subscribe','unsubscribe','test','prefs','weekly'].includes(op)?d.grader:d.writer)},
  body:JSON.stringify({op,id,...more}),signal:AbortSignal.timeout(25000)})
 if(!result.ok)throw Error(String(result.status))
 return result.json()
}
async function familySeal(bytes,secret){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const compressed=typeof CompressionStream==='function'&&typeof DecompressionStream==='function'
 const body=compressed?await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer():bytes
 const data=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await familyKey(secret),body))
 let s=String.fromCharCode(+compressed,...iv)
 for(let i=0;i<data.length;i+=8192)s+=String.fromCharCode(...data.subarray(i,i+8192))
 return btoa(s)
}
async function familyUnseal(box,secret,grades=false){
 const data=Uint8Array.from(atob(box),v=>v.charCodeAt(0))
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(1,13)},await familyKey(secret),data.slice(13))
 const text=data[0]?await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text():new TextDecoder().decode(bytes)
 const doc=JSON.parse(text)
 if(grades)return doc
 if(!doc.week||!validateDate(doc.week.day)||doc.format!==1||!Number.isSafeInteger(doc.at)||!Array.isArray(doc.exams))throw Error()
 validateBackup({format:'yk-profile-1',panel:{nick:'',chosen:[],dates:{},plan:[],quiz:{},work:{}},games:[null,null],exams:doc.exams})
 identifyArchivedSheets(doc.exams)
 return doc
}
function familyReport(){
 const exams=historyList.filter(t=>t.status==='review'||t.status==='done').map(t=>{
  const {id,k,s,f,q,status,personal,extra,topicPractice,retry,answers,flags,ink,edges,gradedAt,parentAt,parentComments,parentTicket,selfMarks,homework,legacy,activeMs,reflections}=t
  return {id,k,s,f,q,status,personal,extra,topicPractice,retry,answers,flags,ink,edges,gradedAt,parentAt,parentComments,parentTicket,selfMarks,homework,legacy,activeMs,reflections,marks:status==='done'?t.marks:t.marks.map(m=>m.map(()=>false)),i:0}
 })
 const cutoff=coachPlus(today(),-6)
 const work=(ui.activity||[]).filter(x=>x.day>=cutoff&&x.day<=today())
 const plan=ui.plan.filter(x=>x.date>=cutoff&&x.date<=today())
 return {format:1,exams,week:{tide:portWeek(work,today(),tideGames,'Hazine rotası'),base:portWeek(work,today(),baseGames,'Bilim üssü'),port:portWeek(work,today()),agenda:ui.agendaChecks,day:today(),tasks:work.length,solo:work.filter(x=>x.solo===true).length,tracked:work.filter(x=>x.solo!=null).length,planned:plan.length,done:plan.filter(x=>x.done).length}}
}
const familyTime=ts=>new Date(ts).toLocaleString('tr-TR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Istanbul'})
function familyNotice(text){
 familyMsg=text
 const el=main.querySelector('.familyStatus')
 if(el)el.textContent=text
}
function familyRemember(d){
 if(d)localStorage.setItem(familyLocal,JSON.stringify(d))
 else localStorage.removeItem(familyLocal)
 familyDevice=d
}
function queueReport(){
 if(!familyDevice?.writer)return
 if(familyTimer)clearTimeout(familyTimer)
 familyTimer=setTimeout(()=>sendReport(),900)
}
async function sendReport(force=false){
 const device=familyDevice
 if(!device?.writer)return
 if(familyBusy){familyAgain=true;return}
 familyBusy=true
 try{
  const local=JSON.parse(localStorage.getItem(familyLocal))
  if(local?.reader!==device.reader||local.writer!==device.writer)return
  const event=device.event
  const doc=familyReport(),signature=await familyDigest(JSON.stringify(doc))
  if(!force&&!device.event&&signature===familyLast)return
  doc.at=Date.now()
  const box=await familySeal(familyEncoder.encode(JSON.stringify(doc)),device.secret)
  if(box.length>4000000)throw Error('large')
  familyNotice('Sonuçlar aktarılıyor…')
  const response=await familyCall('save',device,{box,grant:await familyDigest(device.reader),version:familyRandom(),event,returned:device.returns?.[event],grader:await familyDigest(device.grader)})
  if(event&&device.event===event){
   if(device.returns)delete device.returns[event]
   device.event=device.waiting?.shift()
   if(device.event)familyAgain=true
  }
  if(device!==familyDevice)return
  familyLast=signature
  device.signature=signature;device.sent=doc.at;familyRemember(device)
  familyNotice((page==='review'&&current?.homework?'Ödevin velinle paylaşıldı · ':'Son aktarım · ')+familyTime(doc.at)+(response.alert==='failed'?' · Bildirim gönderilemedi.':''))
  if(force)pullParentGrades()
 }catch(e){
  familyNotice(e.message==='large'?'Rapor aktarım sınırını aşıyor. Tablet kayıtları korundu.':e.message==='403'?'Tablet bağlantısı geçersiz. Kurulum kodunu kontrol edin.':'Aktarım bekliyor. İnternet gelince yeniden denenecek.')
  familyLast=''
  if(!['403','large'].includes(e.message)){
   clearTimeout(familyTimer)
   familyTimer=setTimeout(()=>sendReport(),30000)
  }
 }finally{
  familyBusy=false
  if(familyAgain){familyAgain=false;queueReport()}
 }
}
function closeGuardianView(){clearInterval(familyPoll);markDraft=null}
function guardianLink(){
 const sub=familyDevice?.writer?'Tablet bağlı · '+(familyMsg||'Paylaşım açık'):familyDevice?'Sınavları ve gelişimi görüntüle':'Tableti ve telefonu eşleştir'
 return btn('parent',icon('stats')+'<span><b>Veli paneli</b><small class="familyStatus">'+escapeHtml(sub)+'</small></span>'+icon('arrow'),'familyEntry')
}
function familyFrame(body){
 show('parent',`<section class="narrow familyDesk"><div class="row spread">${btn('home',icon('back')+'Ana sayfa','link')}<small>Yazılı Kulübü</small></div>${pageHeading('plant','Veli paneli')}${familyPending?'':'<div class="mcReportLink">'+btn('inspection',icon('book')+'Testler ve soru inceleme raporu')+'</div>'}${body}</section>`)
}
function guardianView(){
 if(familyPending){
  familyFrame(`<div class="panel"><h2>Bu tableti bağla</h2><p>Seçili profil · <b>${nick()}</b></p>
   <p>Bu profildeki bitmiş sınavlar, el yazısı, yanıtlar, soru süreleri, öğrencinin zorlanma nedenleri, puanlar, veli yorumları ve son yedi günün etkinlik sayıları şifrelenerek özel Vercel depolama alanına gönderilir. Yeni veli bağlantısına sahip kişiler yanıtları okuyabilir, puan ve yorum verebilir, ödev gönderebilir, sınav bildirimlerini açabilir.</p>
   <p>Devam eden sınavlar ve çalışma planındaki kişisel notlar paylaşılmaz. Paylaşımı kapatınca uzaktaki rapor silinir. Daha önce görüntülenen veya kopyalanan bilgiler geri alınamaz.</p>
   <button class="primary" id="familyEnable">Bu profil için paylaşımı aç</button>
   <button class="btn" id="familyCancel">Vazgeç</button><p class="familyStatus" role="status"></p></div>`)
  $('#familyCancel').onclick=()=>{familyPending=null;home()}
  $('#familyEnable').onclick=async e=>{
   const b=e.currentTarget;b.disabled=true
   try{
    const d={writer:familyPending,reader:familyRandom(),secret:familyRandom(),grader:familyRandom()}
    await familyCall('check',d)
    if(!b.isConnected)return
    familyRemember(d);familyPending=null
    await sendReport(true)
    if(b.isConnected){guardianView();$('#familyPair').open=true}
   }catch{familyNotice('Bağlantı kurulamadı. İnterneti, özel kurulum kodunu ve tarayıcı kayıt iznini kontrol edin.');b.disabled=false}
  }
  return
 }
 if(!familyDevice){
  familyFrame(`<section class="panel familyStart"><h2>İki cihazı eşleştir</h2>
   <ol><li><b>Öğrenci tabletinde</b> aileye özel kurulum dosyasındaki QR kodu okutun. Daha önce kullandığınız tarayıcıda öğrenci profilini kontrol edip paylaşımı açın.</li><li><b>Veli telefonunda</b> tabletin gösterdiği ikinci QR kodu okutun. Yeni bağlantı inceleme ve puanlama yetkisi verir.</li><li>Sonraki ziyaretlerde aynı tarayıcıdan Veli paneli’ni açın. Tablet sonuçları yükledikten sonra iki cihazın aynı anda açık kalması gerekmez.</li></ol>
   <details><summary>QR yerine özel bağlantıyı kullan</summary><form id="familyPaste"><label>Tablet kurulum veya veli bağlantısı<input type="password" autocomplete="off" required></label><button class="primary">Bağlan</button></form></details>
   <p class="familyStatus" role="status"></p></section>`)
  $('#familyPaste').onsubmit=e=>{
   e.preventDefault()
   const s=e.target.querySelector('input').value.trim()
   if(!s.startsWith(familyUrl+'#')||!familyAccept(s.split('#')[1]))familyNotice('Geçerli bir özel bağlantı girin.')
  }
  return
 }
 if(familyDevice.writer){
  const d=familyDevice,link=graderURL(d)
  familyFrame(`<section class="panel"><h2>Tablet bağlı · ${nick()}</h2><p class="familyStatus" role="status">${escapeHtml(familyMsg||(d.sent?'Son aktarım · '+familyTime(d.sent):'Aktarım bekleniyor'))}</p>
   <button class="primary" id="familySync">Şimdi aktar</button>
   ${tabletNotifications()}
   <details id="familyPair"><summary>Veli telefonunu bağla</summary><p>Bu kod yanıtları okuma, puanlama, ödev gönderme ve bildirim alma yetkisi verir. Veli telefonunun kamerasıyla okutun. Kodu veya bağlantıyı başka kişilerle paylaşmayın.</p><div class="pairCode"></div><button class="btn" id="copyFamily">Özel veli bağlantısını kopyala</button><p id="copyState" role="status"></p></details>
   <p>Yalnızca bu profilde biten sınavlar ve son yedi günün çalışma sayıları aktarılır. Bağlantı kesilirse siteyi internete bağlıyken tekrar açın.</p>
   <button id="familyRevoke" class="link">Paylaşımı kapat ve uzaktaki raporu sil</button></section>`)
  bindNotifications(d)
  const qr=qrcode(0,'M');qr.addData(link);qr.make()
  $('.pairCode').innerHTML=qr.createSvgTag(5,20,'Veli için özel eşleştirme kodu')
  $('#copyFamily').onclick=async()=>{try{await navigator.clipboard.writeText(link);$('#copyState').textContent='Kopyalandı.'}catch{$('#copyState').textContent='Kamera ile QR kodu okutun.'}}
  $('#familySync').onclick=()=>sendReport(true)
  $('#familyRevoke').onclick=()=>{
   if(familyBusy)return familyNotice('Aktarım tamamlandıktan sonra yeniden deneyin.')
   popup.innerHTML='<h2>Paylaşım kapatılsın mı?</h2><p>Bu profildeki kayıtlar tablette kalır. Veli bağlantısı geçersiz olur. Yeniden açmak için aile kurulum dosyanız gerekir.</p><div class="jbActions">'+btn('close','Vazgeç')+'<button class="primary" id="confirmRevoke">Paylaşımı kapat</button></div>'
   popup.showModal()
   $('#confirmRevoke').onclick=async e=>{
    if(familyBusy)return
    e.target.disabled=true;familyBusy=true
    try{
     await familyCall('remove',d);familyRemember(null);familyLast='';familyMsg=''
     popup.close();guardianView();familyNotice('Uzaktaki rapor silindi. Paylaşım kapalı.')
    }catch{popup.close();familyNotice('Silinemedi. Bağlantınızı kontrol edip tekrar deneyin.')}
    finally{familyBusy=false}
   }
  }
  return
 }
 familyFrame(`<div class="familyBar"><span class="familyStatus" role="status"></span><button class="btn" id="familyReload">Yenile</button></div>
  ${parentNotifications()}<div class="familyContents"></div><button class="link" id="familyForget">Bu telefondaki bağlantıyı unut</button>`)
 const node=$('.familyContents'),d=familyDevice
 bindNotifications(d)
 let busy=false
 async function refreshRemote(){
  if(popup.open&&$('#taskSend'))return
  if(markDraft){familyNotice('Puanlama bitince rapor güncellenecek.');return}
  if(busy||!node.isConnected||document.hidden)return
  busy=true
  if(!remoteReport)familyNotice('Rapor alınıyor…')
  try{
   const data=await familyCall('read',d,{version:familyRevision})
   if(!node.isConnected||(popup.open&&$('#taskSend')))return
   const changed=!data.same||taskRevision!==(data.taskRevision||'')||parentRevision!==(data.revision||'')
   if(changed){
    const doc=data.same?remoteReport:await familyUnseal(data.box,d.secret)
    const rows=await unpackGrades(data,d)
    const tasks=await readAssignments(data,d,doc.exams)
    const changes=await gradeMatches(doc.exams,rows)
    if(!node.isConnected||markDraft)return
    for(const [t,r] of changes)installGrade(t,r)
    parentRevision=data.revision||'';parentScores=rows
    taskRevision=data.taskRevision||'';sentTasks=tasks
    if(!data.same)familyRevision=data.version
    remoteReport=doc
   }
   if(changed||!node.childElementCount||requestedSubmission)drawFamily(node)
   familyNotice('Tablet güncellemesi · '+familyTime(remoteReport.at))
  }catch(e){
   if(!node.isConnected)return
   if(['403','404'].includes(e.message)){stopInk();node.replaceChildren();familyRevision='';remoteReport=null;familyNotice('Rapor bulunamadı. Tablette aktarımı veya bağlantıyı kontrol edin.')}
   else familyNotice('Güncellenemedi. İnterneti kontrol edin veya tabletle tekrar eşleştirin.')
  }finally{busy=false}
 }
 $('#familyReload').onclick=refreshRemote
 $('#familyForget').onclick=async()=>{
  await disconnectPhone(d).catch(()=>{})
  parentRevision='';parentScores=[];sentTasks=[];taskRevision='';requestedSubmission=''
  familyRemember(null);remoteReport=null;familyRevision='';familyMsg='';familyOpen=null;guardianView()
 }
 familyPoll=setInterval(refreshRemote,90000)
 refreshRemote()
}
let familySubject=''
function drawFamily(node){
 stopInk()
 const {week:w,exams}=remoteReport
 const keys=[...new Set(exams.flatMap(recordCourses))]
 if(!keys.includes(familySubject))familySubject=''
 const list=exams.filter(t=>!familySubject||recordCourses(t).includes(familySubject)).sort((a,b)=>b.id-a.id)
 const done=list.filter(t=>t.status==='done'),pending=list.length-done.length
 const tests=done.filter(t=>!t.extra&&!t.personal&&!t.retry)
 const scores=tests.map(t=>sum(grade(t)))
 const topics=new Map()
 for(const t of tests.slice(0,5))for(const x of weak(t)){
  const topic=getQ(x).name
  topics.set(topic,(topics.get(topic)||0)+1)
 }
 const top=[...topics].sort((a,b)=>b[1]-a[1]).slice(0,3)
 const detail=list.find(t=>t.id===familyOpen)
 const lastWeek=exams.filter(t=>t.status==='done'&&!t.extra&&!t.personal&&!t.retry&&coachDay(t.gradedAt||t.id)>=coachPlus(w.day,-6)&&coachDay(t.gradedAt||t.id)<=w.day)
 const delta=scores[0]-scores[1]
 const n=x=>Number.isSafeInteger(x)?x:0
 node.innerHTML=`${taskInbox(exams)}<section class="familyWeek"><h2>Son 7 gün · tüm dersler</h2>
 <p>${lastWeek.length} tam sınav puanlandı. ${n(w.tasks)} etkinlik tamamlandı. ${w.tracked?n(w.tracked)+' değerlendirmeden '+n(w.solo)+' tanesi yardımsız yapıldı.':''} ${w.planned?'Planlanan '+n(w.planned)+' görevin '+n(w.done)+' tanesi bitti.':''}</p>
 ${portReport(w.port)}${portReport(w.tide,tideGames,'Hazine rotası')}${portReport(w.base,baseGames,'Bilim üssü')}
 <small>Tablet güncellemesiyle biten yedi gün</small></section>
 <label class="familyBar">Ders seç<select id="familyFilter"><option value="">Tüm dersler</option>${keys.map(k=>'<option value="'+k+'" '+(k===familySubject?'selected':'')+'>'+courseName(k)+'</option>').join('')}</select></label>
 <div class="familyCounts"><div><b>${tests.length}</b>Tam sınav</div><div><b>${tests.length?Math.round(sum(scores)/scores.length):'–'}</b>Ortalama</div><div><b>${pending}</b>Puan bekliyor</div></div>
 ${tests.length?`<section class="panel familyTrend"><h2>Son sınavlar</h2><small>Yalnızca puanlanan tam sınavlar · en yeni üstte</small>
 ${tests.slice(0,5).map((t,i)=>`<div><span>${short(t.k)} · ${familyTime(t.id)}</span><div class="familyTrack"><i style="width:${scores[i]}%"></i></div><b>${scores[i]}/100</b></div>`).join('')}
 ${familySubject&&scores.length>1?'<p>Önceki sınava göre '+(delta===0?'puan aynı kaldı.':Math.abs(delta)+' puan '+(delta>0?'artış.':'düşüş.'))+'</p>':''}
 <h3>Tekrar önerisi</h3><p>${top.length?top.map(([key,v])=>escapeHtml(key)+' ('+v+' soru)').join(' · '):'Bu sınavlarda tüm sorular tam puan aldı.'}</p></section>`:''}
 ${familyStudio(exams)}${familyProgress(exams,familySubject,w.day)}${practiceMetrics(exams,familySubject,true)}
 <h2>Sınavlar ve çalışmalar</h2>
 ${list.length?'':'<p>Bu profilde biten sınavlar burada görünecek.</p>'}
 ${list.map(t=>`<article class="panel familyItem">
 <small>${familyTime(t.id)} · ${escapeHtml(label(t))}</small><h3>${recordName(t)}</h3>${practiceResults(t)}
 <div class="familyBar"><strong>${t.status==='done'?sum(grade(t))+' / 100':'Puanlama bekliyor'}</strong>
 <button class="btn" data-report="${t.id}" aria-expanded="${t===detail}">${t===detail?'Yanıtları kapat':'Yanıtlar ve çözümler'}</button></div>
 ${t.parentAt?'<small>Veli puanı · '+familyTime(t.parentAt)+(Array.isArray(t.selfMarks)?' · Önceki puan '+sum(grade({...t,marks:t.selfMarks}))+'/100':'')+'</small>':''}
 ${assignmentButton(t)}
 ${t===detail?parentGradeHeader(t):''}
 ${t===detail?t.q.map((x,i)=>{
  const q=getQ(x)
  return `<section class="familyQuestion"><h4>${i+1}. ${questionTitle(t,i,q)}</h4>${t.status==='done'?'<small>'+grade(t)[i]+' / '+points(t.q.length,i)+' puan</small>':''}
   ${familyEvidence(t,i)}${originalResponse(t,i)}<div class="currentWork">${writtenAnswer(t,i,q,'Ekrana yanıt girilmedi.')}</div>${isChoice(t)?choiceSolution(q):workedSolution(q)}${parentRubric(t,q,i)}</section>`
 }).join(''):''}</article>`).join('')}`
 if(detail){
  bindGrade(node,detail)
  node.querySelectorAll('.familyQuestion').forEach((el,i)=>{
   drawSegments(el.querySelector('.currentWork'),detail.edges?.[i]||[])
   const prior=el.querySelector('[data-old]')
   if(prior)drawSegments(prior,taskSource(exams,detail.homework)?.edges?.[prior.dataset.old]||[])
  })
  const fit=fitSheets()
  for(const sheet of node.querySelectorAll('.inkRead')){
   const zoom=document.createElement('button')
   zoom.className='btn'
   zoom.textContent='El yazısını büyüt'
   zoom.onclick=()=>{
    const large=sheet.dataset.zoom!=='2'
    sheet.dataset.zoom=large?'2':'1'
    zoom.textContent=large?'Sayfaya sığdır':'El yazısını büyüt'
    fit()
   }
   sheet.before(zoom)
  }
 }
 $('#familyFilter').onchange=e=>{familySubject=e.target.value;familyOpen=null;drawFamily(node)}
 for(const b of node.querySelectorAll('[data-report]'))b.onclick=()=>{
  const id=Number(b.dataset.report)
  familyOpen=id===familyOpen?null:id
  drawFamily(node)
  node.querySelector('[data-report="'+id+'"]').closest('article').scrollIntoView({block:'start'})
 }
 if($('#familyAgenda'))$('#familyAgenda').onclick=()=>editFamilyWeek(node)
 familyPlusBind(node)
 bindAssignments(node)
}
function familyAccept(hash){
 const tablet=/^tablet=([a-f0-9]{64})$/.exec(hash)
 const viewer=/^veli=([a-f0-9]{64})\.([a-f0-9]{64})(?:\.([a-f0-9]{64}))?$/.exec(hash)
 if(!tablet&&!viewer)return false
 if(familyDevice?.writer){guardianView();$('#familyPair').open=true;return true}
 if(tablet)familyPending=tablet[1]
 else{
  const old=familyDevice
  if(old&&old.reader!==viewer[1])disconnectPhone(old).catch(()=>{})
  try{familyRemember({reader:viewer[1],secret:viewer[2],grader:viewer[3]||(old?.reader===viewer[1]?old.grader:undefined)})}catch{warn();return false}
  familyPending=null;familyOpen=null;familySubject='';remoteReport=null;familyRevision=''
 }
 guardianView()
 return true
}
function startGuardian(){
 try{
  const d=JSON.parse(localStorage.getItem(familyLocal))
  if(d&&familyValid(d.reader)&&familyValid(d.secret)&&(!d.writer||familyValid(d.writer))){
   familyDevice=d;familyLast=d.signature||''
   if(d.writer&&!familyValid(d.grader)){d.grader=familyRandom();delete d.signature;familyRemember(d);familyLast=''}
   if(d.sent)familyMsg='Son aktarım · '+familyTime(d.sent)
  }
 }catch{warn()}
 function link(){
  const hash=location.hash.slice(1)
  if(taskLink(hash)){
   history.replaceState(null,'',location.pathname+location.search)
   return true
  }
  if(/^sonuc=[a-f0-9]{64}$/.test(hash)&&familyDevice?.writer){
   history.replaceState(null,'',location.pathname+location.search)
   requestResult(hash.slice(6))
   return true
  }
  if(!/^(tablet|veli)=/.test(hash))return false
  history.replaceState(null,'',location.pathname+location.search)
  return familyAccept(hash)
 }
 window.addEventListener('hashchange',link)
 window.addEventListener('storage',event=>{
  if(event.key!==familyLocal&&event.key!==null)return
  const other=JSON.parse(localStorage.getItem(familyLocal))
  if(other?.reader===familyDevice?.reader&&other?.grader===familyDevice?.grader)return
  clearTimeout(familyTimer)
  familyDevice=null;familyPending=null;remoteReport=null;familyRevision='';familyLast='';familyMsg=''
  if(page==='parent')guardianView()
  if(other)familyNotice('Bağlantı başka bir sekmede değişti. Bu sayfayı yenileyin.')
 })
 if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',e=>{
  if(typeof e.data==='string'&&taskLink(e.data))return
  if(typeof e.data==='string'&&e.data.startsWith('sonuc='))requestResult(e.data.slice(6))
  if(e.data==='veli-panel'&&familyDevice&&!familyDevice.writer&&!markDraft){
   familySubject='';familyOpen=null;guardianView()
  }
 })
 setInterval(()=>{if(familyDevice?.writer)pullParentGrades()},60000)
 window.queueFamily=queueReport
 window.addEventListener('online',()=>{queueReport();pullParentGrades()})
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)return
  if(familyDevice?.writer){queueReport();pullParentGrades()}
  else if(page==='parent')$('#familyReload')?.click()
 })
 if(!link()&&!openTestPage()){
  if(familyDevice&&!familyDevice.writer)guardianView()
  else home()
 }
 queueReport()
 if(familyDevice?.writer)pullParentGrades()
}
