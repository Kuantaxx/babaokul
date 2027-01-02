// Assignments reference the original answers by digest. Only a submitted retry is shared.
let sentTasks=[],taskRevision='',requestedTask='',requestedSubmission=''
const taskAttempt=(list,task)=>list.find(t=>t.homework?.ticket===task.ticket)
const taskSource=(list,task)=>task.custom?{id:task.source,k:task.custom[0].code.slice(5),q:task.custom,f:choiceForm,s:4,answers:[]}:list.find(t=>t.id===task.source)
function validTask(row){
 return !!row&&validTaskExtras(row)&&familyValid(row.ticket)&&familyValid(row.stamp)&&Number.isSafeInteger(row.source)&&
  Number.isSafeInteger(row.at)&&row.at>0&&row.at<8640000000000000&&Array.isArray(row.indices)&&
  row.indices.length>0&&row.indices.length<=100&&row.indices.every((i,j)=>Number.isSafeInteger(i)&&i>=0&&i<100&&(!j||i>row.indices[j-1]))
}
async function readAssignments(data,d,exams){
 if(!data.tasks)return []
 const doc=await familyUnseal(data.tasks,d.secret,true)
 if(!familyValid(data.taskRevision)||doc.type!=='assignments'||!Array.isArray(doc.list))throw Error('assignments')
 const rows=[],seen=new Set(),stamps=new Map()
 for(const row of doc.list){
  if(!validTask(row)||seen.has(row.ticket))continue
  const source=taskSource(exams,row)
  if(!source||source.status==='exam'||row.indices.some(i=>!source.q[i]))continue
  if(row.custom){if(row.stamp!==await examStamp(source))continue}
  else if(!stamps.has(source.id))stamps.set(source.id,await examStamp(source))
  if(!row.custom&&row.stamp!==stamps.get(source.id))continue
  seen.add(row.ticket);rows.push(row)
 }
 return rows
}
async function syncAssignments(data,d){
 if((data.taskRevision||'')===(d.taskRevision||''))return false
 const rows=await readAssignments(data,d,historyList)
 if(d!==familyDevice)return false
 d.tasks=rows
 d.taskRevision=data.taskRevision||''
 familyRemember(d)
 return true
}
function assignmentOptions(t){
 const pending=new Set()
 for(const task of sentTasks){
  if(task.source!==t.id)continue
  const attempt=taskAttempt(remoteReport.exams,task)
  if(!attempt?.parentAt)for(const i of task.indices)pending.add(i)
 }
 return t.q.map((x,i)=>({i,x})).filter(({i})=>!t.marks[i].every(Boolean)&&!pending.has(i))
}
function assignmentButton(t){
 if(!familyDevice.grader||t.status!=='done'||markDraft)return ''
 const n=assignmentOptions(t).length
 if(!n)return weak(t).length?'<small>Eksik sorular için ödev gönderildi.</small>':''
 return `<button class="btn assignBtn" data-assign="${t.id}">${icon('book')} Ödev ver · ${n} soru</button>`
}
function chooseAssignment(t,node){
 const choices=t?assignmentOptions(t):[]
 if(t&&!choices.length)return
 const d=familyDevice,previous=taskRevision,gradeRevision=parentRevision
 popup.innerHTML=(t?`<h2>Ödev ver · ${recordName(t,short)}</h2>
 <p>Eksik veya yanlış sorular seçili. Tekrar çözmesini istediğiniz soruları bırakın. İlk sınav puanı değişmez.</p>
 <div class="taskChoices">${choices.map(({i,x})=>`<label><input type="checkbox" data-task-choice="${i}" checked><span>${i+1}. ${questionTitle(t,i,getQ(x))}</span><b>${grade(t)[i]} / ${points(t.q.length,i)}</b></label>`).join('')}</div>
 `:`<h2>Özel test gönder</h2><p>Bir veya birkaç dersten en fazla 20 soru seçin. Bu test ana ortalamaya katılmaz.</p><select id="taskCourse" aria-label="Test dersi" style="max-width:100%">${keys.map(k=>`<option value="${k}">${courseName(k)}</option>`).join('')}</select><b id="taskCount" role="status"></b><div class="taskChoices" id="taskSelect"></div>`)+taskExtras()+`
 <p id="taskMessage" role="status"></p>
 <div class="jbActions"><button id="taskCancel" class="btn">Vazgeç</button><button id="taskSend" class="primary">Ödevi gönder</button></div>`
 popup.showModal()
 const send=$('#taskSend'),msg=$('#taskMessage'),cancel=$('#taskCancel')
 const getExtras=taskVoice(),custom=t?null:setCustomTask()
 const inputs=[...popup.querySelectorAll('[data-task-choice]')]
 const selected=()=>inputs.filter(el=>el.checked).map(el=>Number(el.dataset.taskChoice))
 function count(){
  send.disabled=!selected().length
  send.textContent='Ödevi gönder ('+selected().length+')'
 }
 inputs.forEach(el=>el.onchange=count);if(t)count()
 cancel.onclick=()=>popup.close()
 send.onclick=async()=>{
  const extras=getExtras()
  if(!extras){msg.textContent='Önce ses kaydını bitirin.';return}
  if(extras.due&&extras.due<today()){msg.textContent='Bugünü veya ileri bir tarihi seçin.';return}
  const refs=custom?.()
  const indices=refs?refs.map((x,i)=>i):selected()
  if(!indices.length){msg.textContent='En az bir soru seçin.';return}
  if(!indices.length||send.disabled)return
  send.disabled=cancel.disabled=true;inputs.forEach(el=>el.disabled=true)
  msg.textContent='Ödev gönderiliyor…'
  try{
   const row={ticket:familyRandom(),source:t?.id||Date.now(),indices,at:Date.now(),...extras}
   if(refs)row.custom=refs
   row.stamp=await examStamp(t||taskSource([],row))
   // Clear voice only from reviewed assignments on the next send. Retain the written notes.
   const list=[row,...sentTasks.map(old=>old.voice&&taskAttempt(remoteReport.exams,old)?.parentAt?{...old,voice:''}:old)],version=familyRandom()
   const box=await familySeal(familyEncoder.encode(JSON.stringify({type:'assignments',list})),d.secret)
   if(box.length>495000){msg.textContent='Ödev kayıt alanı doluyor. Sesli notu kaldırıp yeniden deneyin.';send.disabled=cancel.disabled=false;return}
   const reply=await familyCall('assign',d,{box,version,previous,gradeRevision,ticket:row.ticket})
   if(d!==familyDevice)return
   sentTasks=list;taskRevision=version
   if(send.isConnected)popup.close()
   if(node.isConnected){
    drawFamily(node)
    const text='Ödev kaydedildi. '+(reply.alert==='sent'?'Tablete bildirim gönderildi.':reply.alert==='failed'?'Bildirim gönderilemedi. Ödev tablette uygulama açıldığında görünecek.':'Tablet bildirimleri kapalı. Ödev uygulamada görünecek.')
    familyNotice(text)
    const inbox=$('#taskInbox')
    if(inbox){inbox.querySelector('[role=status]').textContent=text;inbox.scrollIntoView({block:'start'})}
   }
  }catch(e){
   msg.textContent=e.message==='409'?'Kayıt değişti. Pencereyi kapatıp Yenile ile tekrar kontrol edin.':'Ödev gönderilemedi. Bağlantınızı kontrol edin ve tekrar deneyin.'
   cancel.disabled=false
   if(e.message!=='409'){inputs.forEach(el=>el.disabled=false);if(t)count();else send.disabled=false}
  }
 }
}
function taskInbox(exams){
 if(!sentTasks.length)return ''
 const ranked=sentTasks.slice().sort((a,b)=>{
  const rank=task=>{const t=taskAttempt(exams,task);return t?(t.parentAt?2:0):1}
  return rank(a)-rank(b)
 })
 const rows=ranked.map(task=>{
  const source=taskSource(exams,task),t=taskAttempt(exams,task)
  if(!source)return ''
  const status=t?(t.parentAt?'Kontrol edildi · '+sum(grade(t))+'/100':'Kontrol bekliyor'):'Öğrencide'
  return `<button class="taskRow" data-task-open="${t?.id||source.id}">
   <span><b>${recordName({...source,q:task.indices.map(i=>source.q[i])},short)} · ${task.indices.length} soru</b><small>${familyTime(task.at)}${taskCaption(task)} · Soru ${task.indices.map(i=>i+1).join(', ')}</small></span>
   <strong class="${t&&!t.parentAt?'needsGrade':''}">${status} →</strong></button>${taskClip(task)}`
 }).filter(Boolean)
 if(!rows.length)return ''
 return `<section class="panel taskBox" id="taskInbox"><h2>Verdiğim ödevler</h2><p role="status"></p>${rows.slice(0,4).join('')}${rows.length>4?'<details><summary>Diğer ödevler</summary>'+rows.slice(4).join('')+'</details>':''}</section>`
}
function openTaskReport(node,id){
 familySubject='';familyOpen=id
 drawFamily(node)
 node.querySelector('[data-report="'+id+'"]')?.closest('article').scrollIntoView({block:'start'})
}
function bindAssignments(node){
 for(const b of node.querySelectorAll('[data-assign]'))b.onclick=()=>chooseAssignment(remoteReport.exams.find(t=>t.id===Number(b.dataset.assign)),node)
 for(const b of node.querySelectorAll('[data-task-open]')){
  b.disabled=!!markDraft||!remoteReport.exams.some(t=>t.id===Number(b.dataset.taskOpen))
  b.onclick=()=>openTaskReport(node,Number(b.dataset.taskOpen))
 }
 if(requestedSubmission&&!markDraft){
  const t=remoteReport.exams.find(t=>t.homework?.ticket===requestedSubmission)
  if(t){requestedSubmission='';openTaskReport(node,t.id)}
 }
}
function originalResponse(t,i){
 if(!t.homework||t.homework.custom)return ''
 const old=taskSource(remoteReport.exams,t.homework),j=t.homework.indices[i]
 if(!old?.q[j]||tagOf(old.q[j])!==tagOf(t.q[i]))return '<h4>Yeni çözüm</h4>'
 return `<details class="priorWork" data-old="${j}"><summary>İlk çözümü gör · ${j+1}. soru · ${grade(old)[j]} / ${points(old.q.length,j)} puan</summary>
 ${writtenAnswer(old,j,getQ(old.q[j]),'İlk yanıtta ekran kaydı yok.')}${parentNote(old,j,'Önceki yorumunuz')}</details><h4>Yeni çözüm</h4>`
}
function myAssignments(){
 if(!familyDevice?.writer)return ''
 const cards=(familyDevice.tasks||[]).map(task=>{
  const source=taskSource(historyList,task),t=taskAttempt(historyList,task)
  if(!source||t?.status==='done')return ''
  const title=t?.status==='review'?(taskQueued(t)?'Aktarım bekliyor':'Kontrol bekliyor'):t?'Devam et':'Ödevi çöz'
  return `<button data-act="homework:${task.ticket}" class="taskRow" id="task-${task.ticket}"><span><b>${recordName({...source,q:task.indices.map(i=>source.q[i])},short)} · ${task.indices.length} soru</b><small>${familyTime(task.at)}${taskCaption(task)} · Süresiz</small></span><strong>${title} →</strong></button>${taskClip(task)}`
 }).join('')
 return cards?`<section id="myTasks" class="panel taskBox"><h2>Ödevlerim</h2>${cards}</section>`:''
}
function solveTask(ticket){
 if(!familyDevice?.writer)return
 const row=familyDevice.tasks?.find(a=>a.ticket===ticket)
 if(!row)return
 const pending=taskAttempt(historyList,row)
 if(pending){current=pending;openCurrent();return}
 const source=taskSource(historyList,row)
 if(!source||row.indices.some(i=>!source.q[i]))return
 course=source.k;form=source.f;scenario=source.s
 const {voice,...details}=row
 begin(row.indices.map(i=>({...source.q[i]})),true,false,null,false,details)
}
function submittedTask(t){
 show('review',`<section class="narrow"><article class="panel"><h1>Ödevini tamamladın</h1>
 <h2>${recordName(t,short)} · ${t.q.length} soru</h2>
 <p class="familyStatus" role="status">${taskQueued(t)?'Yanıtların tablette kayıtlı. Aktarım için internet bağlantını açık tut.':'Velinin kontrolünü bekliyor.'}</p>
 <p>Velin kontrol ettikten sonra puanını ve yorumlarını Gelişimim bölümünde görebilirsin.</p>
 ${btn('home','Ana sayfa','primary')}</article></section>`)
}
const taskQueued=t=>Object.values(familyDevice?.returns||{}).includes(t.homework.ticket)
function taskLink(hash){
 const m=/^(odev|kontrol)=([a-f0-9]{64})$/.exec(hash)
 if(!m||!familyDevice||markDraft)return false
 if(m[1]==='odev'&&familyDevice.writer){
  if(page==='exam'||popup.open)return true
  requestedTask=m[2]
  home();pullParentGrades()
  return true
 }
 if(m[1]==='kontrol'&&!familyDevice.writer){
  requestedSubmission=m[2];familySubject='';guardianView()
  return true
 }
 return false
}
function focusTask(){
 if(!requestedTask||page!=='home')return
 const el=$('#task-'+requestedTask)
 if(el){requestedTask='';el.focus({preventScroll:true});el.scrollIntoView({block:'center'})}
}
