// The original profile keeps its original storage keys. A tab always writes to its own namespace.
const activeProfileKey='yk-active-v1'
const profileSuffix=(()=>{
 try{
  const s=localStorage.getItem(activeProfileKey)||''
  if(/^:p[0-9]+$/.test(s)&&localStorage.getItem('yazili-kulubu-panel-1'+s))return s
 }catch{}
 return ''
})()
const profileKeys=['yazili-kulubu-panel-1','yazili-kulubu-v1','yk-gezi-v1-mat','yk-gezi-v1-tur']
function validateBackup(data){
 const {format,panel:p,exams,games}=data
 const requireValid=v=>{if(!v)throw Error('format')}
 const arr=Array.isArray,int=Number.isSafeInteger
 const inspect=(v,depth=0,field='')=>{
  requireValid(depth<22)
  if(typeof v==='string'&&/[<>"&]/.test(v))requireValid(['nick','note','notes','fields','cells','answers','parentComments','text','parts','why','title','guess','pair','work','value','transcript'].includes(field))
  if(!v||typeof v!=='object')return
  for(const [k,x] of Object.entries(v)){
   requireValid(!Object.hasOwn(Object.prototype,k)&&k!=='prototype'&&!/[<>"'&]/.test(k))
   inspect(x,depth+1,arr(v)||(['fields','cells'].includes(field)&&/^\d+$/.test(k))?field:k)
  }
 }
 inspect(data)
 if(p.baseTrips!=null)requireValid(portValid(p.baseTrips,baseRoutes))
 if(p.tide!=null)requireValid(portValid(p.tide))
 if(p.port!=null)requireValid(portValid(p.port))
 requireValid(format==='yk-profile-1'&&typeof p.nick==='string'&&p.nick.length<=16&&arr(p.chosen)&&p.chosen.every(k=>keys.includes(k))&&arr(p.plan)&&p.quiz&&p.work&&p.dates)
 requireValid(arr(exams)&&arr(games)&&games.length===2&&games.every(x=>x===null||typeof x==='object'))
 const day=x=>typeof x==='string'&&validateDate(x)&&Number.isFinite(Date.parse(x))
 requireValid(Object.entries(p.dates).every(([k,v])=>keys.includes(k)&&(!v||day(v))))
 requireValid(p.plan.every(t=>day(t.date)&&keys.includes(t.k)&&int(t.id)&&Number(t.minutes)>0&&typeof t.note==='string'))
 for(const [k,v] of Object.entries(p.quiz))requireValid(keys.includes(k)&&Object.entries(v).every(([j,a])=>courses[k].quiz[j]&&[0,1,2].includes(a)))
 for(const t of exams){
  requireValid(checkInk(t))
  for(const [i,v] of Object.entries(t.activeMs||{}))requireValid(/^\d+$/.test(i)&&t.q[i]&&int(v)&&v>=0)
  for(const [i,v] of Object.entries(t.reflections||{}))requireValid(/^\d+$/.test(i)&&t.q[i]&&int(v)&&v>=0&&v<5)
  if(t.homework!=null)requireValid(validTask(t.homework)&&t.retry===true&&t.q.length===t.homework.indices.length)
  requireValid(validFeedbackMedia(t.parentMedia,t.q.length))
  if(t.parentComments!=null)requireValid(validComments(t.parentComments,t.q.length))
  if(t.parentTicket!=null)requireValid(familyValid(t.parentTicket))
  if(t.parentAt!=null)requireValid(int(t.parentAt)&&t.parentAt>0&&t.parentAt<8640000000000000)
  if(t.selfMarks!=null)requireValid(arr(t.selfMarks)&&t.selfMarks.length===t.q.length&&t.selfMarks.every((m,i)=>arr(m)&&m.length===t.marks[i].length&&m.every(x=>typeof x==='boolean')))
  requireValid(int(t.id)&&keys.includes(t.k)&&int(t.s)&&int(t.f)&&forms[t.f]&&['exam','review','done'].includes(t.status))
  requireValid(arr(t.q)&&t.q.length&&int(t.i)&&t.q[t.i]&&(!t.personal||Object.hasOwn(bank,t.personal)||t.personal===bonusCode))
  if(isChoice(t)){
   requireValid([0,1,2,3,4].includes(t.s))
   if(isPractice(t)){
    requireValid((t.extra===true||t.retry===true)&&t.q.length<=20&&new Set(t.q.map(tagOf)).size===t.q.length)
    if(t.s===3&&!t.retry)requireValid(t.q.length===5)
   }
   requireValid(t.q.every((x,i)=>validChoiceRef(x,isPractice(t)?questionCourse(t,i):t.k)&&t.marks[i].length===1&&(!t.answers[i]||getQ(x).choices.includes(t.answers[i]))))
  }
  else requireValid(t.q.every(x=>!x.code.startsWith('TEST.')))
  requireValid(t.q.every((q,i)=>int(q.idx)&&getQ(q).text&&typeof t.answers[i]==='string'&&arr(t.marks[i])&&t.marks[i].length&&t.marks[i].every(x=>typeof x==='boolean')&&typeof t.flags[i]==='boolean'))
 }
 if(p.fileDeck)requireValid(arr(p.fileDeck)&&p.fileDeck.every(v=>[5,6,7,8].includes(v.g)&&keys.includes(v.k)&&typeof v.title==='string'&&typeof v.text==='string'))
 for(const [id,l] of Object.entries(p.yearLog||{})){
  requireValid(/^[5-8]-[a-z]+-[12]-[12]$/.test(id)&&keys.includes(id.split('-')[1])&&int(l.turn)&&l.turn>=0&&arr(l.answers)&&l.answers.every(v=>v===null||typeof v==='string'))
  if(l.finished)requireValid(day(l.finished)&&arr(l.self)&&l.self.every(v=>typeof v==='boolean'))
  if(l.orders)requireValid(arr(l.orders)&&l.orders.length===3&&l.orders.every(order=>arr(order)&&order.slice().sort().join('')==='0123'))
 }
 if(p.week?.limits)requireValid(arr(p.week.limits)&&p.week.limits.length===7&&p.week.limits.every(v=>int(v)&&v>=0&&v<=1440))
 for(const [start,review] of Object.entries(p.week?.reviews||{})){
  requireValid(day(start)&&arr(review.focus)&&review.focus.length<=2&&review.focus.every(x=>keys.includes(x.k)&&typeof x.title==='string')&&arr(review.notes))
 }
 for(const [kind,t] of Object.entries(p.atolye||{})){
  requireValid(['geo','map'].includes(kind)&&int(t.n)&&t.n>=0&&t.n<6&&int(t.done)&&int(t.solo))
  if(kind==='geo')requireValid([t.a,t.b].every(v=>int(v)&&v>=1&&v<=8))
  else requireValid(arr(t.route)&&t.route.length&&t.route.every((v,i)=>int(v)&&v>=0&&v<9&&(!i||[1,3].includes(Math.abs(v-t.route[i-1])))))
 }
 for(const [k,v] of Object.entries(p.jDraft||{}))requireValid(discoveryLabs[k]&&arr(v.pair)&&v.pair.length<=2&&typeof v.guess==='string'&&typeof v.note==='string')
 if(p.story?.shelf)requireValid(arr(p.story.shelf))
 for(const t of [p.story?.draft,...(p.story?.shelf||[])].filter(Boolean)){
  requireValid(arr(t.parts)&&t.parts.length===5&&t.parts.every(v=>typeof v==='string')&&arr(t.picks)&&t.picks.length===3&&t.picks.every(v=>[0,1,2].includes(v))&&typeof t.why==='string'&&typeof t.title==='string')
 }
 if(p.story?.cases)requireValid(int(p.story.cases.i)&&p.story.cases.i>=0&&p.story.cases.i<6&&p.story.cases.done&&p.story.cases.started)
 if(p.activity)requireValid(arr(p.activity)&&p.activity.every(x=>day(x.day)&&typeof x.title==='string'))
 if(p.journal)requireValid(arr(p.journal)&&p.journal.every(t=>day(t.day)&&int(t.i)&&discoveryLabs[t.i]&&arr(t.pair)&&t.pair.length===2))
 if(p.reasons)requireValid(arr(p.reasons)&&p.reasons.every(t=>day(t.day)&&int(t.i)&&whyTasks[t.i]&&arr(t.first)))
 return data
}
function profileManager(){
 popup.innerHTML=`<div class="row spread"><h2>Profiller ve yedekler</h2>${btn('close','Kapat')}</div>
 <p>Aynı tarayıcıda her öğrencinin kendi çalışma planı ve kayıtları vardır. Profil seçimi parola koruması sağlamaz.</p>
 <div class="profileList"></div><form id="createPerson"><label>Yeni profil için takma ad<input required maxlength="16" autocomplete="off"></label><button class="btn">Boş profil aç</button></form>
 ${btn("studioSafe","Otomatik yedek ve çevrimdışı paket")}<h3>Bu profili yedekle</h3><p>Dosyada yanıtların ve notların bulunur. Yedeği güvenli bir yerde sakla.</p>
 <button id="savePerson" class="primary">Yedeği indir</button>
 <label>Yedekten yeni bir profil oluştur<input type="file" id="readPerson" accept=".json,application/json"></label>
 <div role="status" id="personHint"></div><button id="importPerson" class="primary" hidden>Yeni profil olarak aç</button>`
 popup.showModal()
 const list=$('.profileList'),hint=$('#personHint'),restore=$('#importPerson')
 const storageError=()=>{hint.textContent='Tarayıcıda yeterli kayıt alanı yok veya erişim kapalı. Önce yedeğini indir.'}
 function activate(suffix){
  try{localStorage.setItem(activeProfileKey,suffix);location.reload()}catch{storageError()}
 }
 try{
  const suffixes=['',...Object.keys(localStorage).filter(x=>/^yazili-kulubu-panel-1:p\d+$/.test(x)).map(k=>k.slice(profileKeys[0].length)).sort()]
  for(const suffix of suffixes){
   const panel=JSON.parse(localStorage.getItem(profileKeys[0]+suffix)||'{}')
   const b=document.createElement('button')
   b.className='btn';b.disabled=suffix===profileSuffix
   b.setAttribute('aria-current',String(b.disabled))
   b.textContent=(panel.nick||'Öğrenci')+(b.disabled?' · Açık':' · Geçiş yap')
   b.onclick=()=>activate(suffix);list.append(b)
  }
 }catch{storageError()}
 function create(panel,exams=[],games=[]){
  let suffix=':p'+Date.now()
  const written=[]
  try{
   while(localStorage.getItem(profileKeys[0]+suffix))suffix+='1'
   ;[panel,exams,...games].forEach((v,i)=>{
    if(v==null)return
    const k=profileKeys[i]+suffix
    localStorage.setItem(k,JSON.stringify(v));written.push(k)
   })
   activate(suffix)
  }catch{
   written.forEach(k=>localStorage.removeItem(k))
   storageError()
  }
 }
 $('#createPerson').onsubmit=e=>{
  e.preventDefault()
  const value=e.target.querySelector('input').value.trim()
  if(!value){hint.textContent='Bir takma ad yaz.';return}
  create({nick:value,chosen:['de','pey','masal'],plan:[],dates:{},quiz:{},work:{}})
 }
 $('#savePerson').onclick=()=>{
  let games=[null,null]
  try{games=profileKeys.slice(2).map(k=>JSON.parse(localStorage.getItem(k+profileSuffix)||'null'))}catch{storageError()}
  const data=JSON.stringify({format:'yk-profile-1',date:today(),panel:ui,exams:historyList,games})
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}))
  a.download='Yazili-Kulubu-'+today()+'.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),15000)
 }
 $('#readPerson').onchange=async e=>{
  const file=e.target.files[0]
  restore.hidden=true;restore.onclick=null;hint.textContent=''
  if(!file)return
  try{
   if(file.size>10*1024*1024)throw Error()
   const {panel,exams,games}=validateBackup(JSON.parse(await file.text()))
   if(file!==e.target.files[0]||!hint.isConnected)return
   hint.textContent=(panel.nick||'Öğrenci')+' · '+exams.length+' sınav kaydı · '+panel.plan.length+' plan kaydı · '+(panel.journal?.length||0)+' deney sayfası. Var olan profiller korunacak.'
   restore.hidden=false
   restore.onclick=()=>create({...panel,nick:((panel.nick||'Öğrenci').slice(0,8)+' · Yedek')},exams,games)
  }catch{hint.textContent='Bu dosya geçerli bir Yazılı Kulübü yedeği değil. Kayıtlar değiştirilmedi.'}
 }
}
