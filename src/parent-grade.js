let parentScores=[],parentRevision='',markDraft=null,gradeSending=false,gradeLoading=false
const graderURL=d=>familyUrl+'#veli='+d.reader+'.'+d.secret+(d.grader?'.'+d.grader:'')
const examStamp=t=>familyDigest(JSON.stringify([t.id,t.k,t.s,t.f,t.q,t.answers,t.ink,t.edges]))
async function unpackGrades(data,d){
 if(!data.grades)return []
 const doc=await familyUnseal(data.grades,d.secret,true)
 if(doc.type!=='grades'||!Array.isArray(doc.list)||!familyValid(data.revision))throw Error('format')
 const rows=doc.list.filter(r=>Number.isSafeInteger(r.id)&&Number.isSafeInteger(r.at)&&r.at>0&&r.at<8640000000000000&&familyValid(r.stamp)&&Array.isArray(r.marks))
 if(validAgenda(doc.agenda))rows.agenda=doc.agenda
 return rows
}
// Authenticate the question set and submitted answers before applying an assessment.
async function gradeMatches(exams,rows){
 const byId=new Map(rows.map(r=>[r.id,r]))
 const pending=[]
 for(const t of exams){
  const r=byId.get(t.id)
  if(!r||t.status==='exam'||r.marks.length!==t.q.length)continue
  if(!validFeedbackMedia(r.media,t.q.length))continue
  if((!r.media||t.parentMedia)&&r.at===t.parentAt&&(!r.comments||t.parentComments)&&(!r.ticket||t.parentTicket))continue
  if(isChoice(t)&&r.marks.some((m,i)=>m?.[0]!==t.marks[i][0]))continue
  if(r.comments!=null&&!validComments(r.comments,t.q.length))continue
  if(!r.marks.every((m,i)=>Array.isArray(m)&&m.length===t.marks[i].length&&m.every(v=>typeof v==='boolean')))continue
  if(r.stamp===await examStamp(t))pending.push([t,r])
 }
 return pending
}
function installGrade(t,r){
 if(!isChoice(t)&&!t.parentAt&&t.status==='done')t.selfMarks=t.marks.map(m=>m.slice())
 t.marks=r.marks.map(m=>m.slice())
 t.status='done'
 t.parentAt=r.at
 t.parentMedia=r.media||null
 t.parentComments=r.comments?.slice()||t.q.map(()=>'')
 if(familyValid(r.ticket))t.parentTicket=r.ticket
 t.gradedAt??=r.at
}
async function pullParentGrades(){
 const d=familyDevice
 if(!d?.writer||!d.grader||gradeLoading||document.hidden)return
 gradeLoading=true
 try{
  const data=await familyCall('feedback',d)
  const newTasks=await syncAssignments(data,d)
  const grades=await unpackGrades(data,d)
  if(d!==familyDevice)return
  if(grades.agenda&&grades.agenda.id!==d.agenda?.id){
   d.agenda=grades.agenda
   familyRemember(d)
   if(page==='home')home()
   else if($('#studio'))studyDay()
  }
  const changes=await gradeMatches(historyList,grades)
  if(d===familyDevice&&newTasks&&page==='home')home()
  if(d!==familyDevice||!changes.length)return
  // A different tablet tab may have saved a more recent attempt.
  if(JSON.stringify(historyList)!==localStorage.getItem(key))return familyNotice('Yeni veli puanı var. Sayfayı yenileyin.')
  for(const [t,r] of changes)installGrade(t,r)
  save()
  if(page==='review'&&current.parentAt)popup.close()
  if(['result','review'].includes(page)&&current.parentAt)result()
  else if(page==='stats')stats()
  else if(page==='home')home()
  familyNotice('Veli puanı alındı · '+familyTime(Date.now()))
 }catch{if(familyDevice===d&&page==='parent')familyNotice('Veli puanı kontrol edilemedi. Yeniden denenecek.')}
 finally{
  gradeLoading=false
  if(d===familyDevice&&requestedResult)openRequestedResult()
  if(d===familyDevice)focusTask()
 }
}
function parentGradeHeader(t){
 if(!familyDevice.grader)return ''
 const editing=markDraft?.id===t.id
 return `<div class="gradeBar">
 ${editing?`<strong id="gradeTotal">${sum(grade(markDraft))} / 100</strong><button class="primary" id="submitGrade">${isChoice(t)?'Yorumları gönder':'Puanı kaydet'}</button><button class="link" id="cancelGrade">Vazgeç</button>`:`<button class="primary" id="startGrade">${isChoice(t)?(t.parentAt?'Yorumu düzenle':'Yorum yaz'):t.parentAt?'Veli puanını düzenle':t.homework?'Ödevi kontrol et':'Puanla'}</button>`}
 </div>${editing&&isChoice(t)?'<p>Bu test otomatik puanlandı. Her soruya yorum yazabilirsiniz.</p>':editing?'<p>Doğru bölümleri işaretleyin. İşaretlenmeyen bölümler sıfır puan alır. Kaydettiğiniz puan gelişim hesabında kullanılır.</p>':''}`
}
function parentRubric(t,q,i){
 if(markDraft?.id!==t.id)return parentNote(t,i,'Yorumunuz')
 const pts=splitPts(t.q.length,i,t.marks[i].length)
 return `<fieldset class="gradeParts"><legend>${i+1}. soru · <span data-subtotal="${i}">${grade(markDraft)[i]}</span> / ${points(t.q.length,i)} puan</legend>
 ${isChoice(t)?'<p>'+(t.marks[i][0]?'Doğru':t.answers[i]?'Yanlış':'Boş')+'</p>':(q.keys||[q.a,q.b]).map((answer,j)=>`<label class="criterion"><input type="checkbox" data-mark="${i},${j}" ${markDraft.marks[i][j]?'checked':''}><span>${letter(j)} ${answer}</span><b>+${pts[j]}</b></label>`).join('')}
 <label class="commentLabel">${i+1}. soru için yorum <small>İsteğe bağlı</small>
 <textarea data-comment="${i}" rows="3" maxlength="1000" placeholder="Neyi iyi yaptı? Hangi adımı tekrar deneyebilir?">${escapeHtml(markDraft.comments[i])}</textarea></label>
 <small class="commentCount">${markDraft.comments[i].length} / 1000</small></fieldset>`
}
function bindGrade(node,t){
 if(!familyDevice.grader)return
 function draw(){
  drawFamily(node)
  node.querySelector('[data-report="'+t.id+'"]').closest('article').scrollIntoView({block:'start'})
 }
 if(!markDraft){
  $('#startGrade').onclick=()=>{
   markDraft={id:t.id,q:t.q,media:t.q.map((_,i)=>JSON.parse(JSON.stringify(t.parentMedia?.[i]||{lines:[],voice:''}))),marks:t.marks.map(m=>m.slice()),comments:t.q.map((_,i)=>t.parentComments?.[i]||'')}
   draw()
  }
  return
 }
 parentPencil(node,t)
 $('#familyFilter').disabled=true
 node.querySelectorAll('[data-report]').forEach(b=>b.disabled=true)
 $('#cancelGrade').onclick=()=>{if(!gradeSending){markDraft=null;draw();$('#familyReload')?.click()}}
 node.querySelectorAll('[data-comment]').forEach(el=>el.oninput=()=>{
  markDraft.comments[Number(el.dataset.comment)]=el.value
  el.closest('fieldset').querySelector('.commentCount').textContent=el.value.length+' / 1000'
 })
 node.querySelectorAll('[data-mark]').forEach(input=>input.onchange=()=>{
  const [i,j]=input.dataset.mark.split(',').map(Number)
  markDraft.marks[i][j]=input.checked
  const scores=grade(markDraft)
  node.querySelector('[data-subtotal="'+i+'"]').textContent=scores[i]
  $('#gradeTotal').textContent=sum(scores)+' / 100'
 })
 $('#submitGrade').onclick=()=>{
  const count=markDraft.comments.filter(x=>x.trim()).length
  const blank=isChoice(t)?0:markDraft.marks.filter(row=>!row.some(Boolean)).length
  popup.innerHTML=`<h2>${recordName(t)} · ${sum(grade(markDraft))} / 100</h2>
   <p>${blank?blank+' soruya sıfır puan verdiniz. ':''}${count?count+' soruya yorum yazdınız. ':''}Değerlendirmeyi gönderelim mi? Bildirim açıksa tablete haber verilecek.</p>
   <p id="gradeMessage" role="status"></p><div class="jbActions"><button id="backGrade" class="btn">Geri dön</button><button id="confirmGrade" class="primary">Kaydet</button></div>`
  popup.showModal()
  $('#backGrade').onclick=()=>popup.close()
  $('#confirmGrade').onclick=async()=>{
   if(gradeSending)return
   gradeSending=true
   const d=familyDevice,b=$('#confirmGrade'),msg=$('#gradeMessage')
   b.disabled=true;$('#backGrade').disabled=true
   msg.textContent='Değerlendirme kaydediliyor…'
   try{
    const record={id:t.id,media:markDraft.media,at:Date.now(),ticket:t.parentTicket||familyRandom(),comments:markDraft.comments.map(x=>x.trim()),marks:markDraft.marks.map(m=>m.slice()),stamp:await examStamp(t)}
    const active=new Set(remoteReport.exams.map(x=>x.id))
    const list=[record,...parentScores.filter(r=>r.id!==t.id&&active.has(r.id))]
    const version=familyRandom(),box=await familySeal(familyEncoder.encode(JSON.stringify({type:'grades',list,agenda:parentScores.agenda})),d.secret)
    if(box.length>1990000){msg.textContent='Alan doldu. Birkaç ses kaydını kaldırıp tekrar deneyin.';b.disabled=false;$('#backGrade').disabled=false;return}
    list.agenda=parentScores.agenda
    const reply=await familyCall('grade',d,{box,previous:parentRevision,version,ticket:record.ticket})
    if(d!==familyDevice)return
    parentScores=list;parentRevision=version
    installGrade(t,record)
    popup.close();markDraft=null
    if(node.isConnected){
     draw()
     const text='Değerlendirme kaydedildi. '+(reply.alert==='sent'?'Tablete bildirim gönderildi.':reply.alert==='failed'?'Bildirim gönderilemedi. Sonuç uygulamada açılabilir.':'Tablet bildirimleri kapalı. Sonuç uygulamada açılabilir.')
     familyNotice(text)
     const bar=node.querySelector('.gradeBar')
     if(bar){const note=document.createElement('p');note.className='gradeReceipt';note.role='status';note.textContent=text;bar.after(note)}
    }
   }catch(e){
    msg.textContent=e.message==='409'?'Başka bir cihaz puanı değiştirdi. Vazgeç ile çıkıp güncel puanı kontrol edin.':e.message==='403'?'Puanlama yetkisi geçersiz. Tabletteki yeni QR kodunu okutun.':'Kaydedilemedi. Bağlantınızı kontrol edip tekrar deneyin.'
    b.disabled=false;$('#backGrade').disabled=false
   }finally{gradeSending=false}
  }
 }
}

function validComments(items,n){
 return Array.isArray(items)&&items.length===n&&items.every(x=>typeof x==='string'&&x.length<=1000)
}
function parentNote(t,i,title='Velinin yorumu'){
 const comment=t.parentComments?.[i]
 if(!comment)return feedbackNote(t,i)
 return feedbackNote(t,i)+`<div class="parentNote"><b>${title}</b><p>${escapeHtml(comment)}</p></div>`
}
function parentSummary(t){
 const scores=grade(t)
 const rows=t.q.map((x,i)=>(t.parentComments?.[i]||t.parentMedia?.[i]?.lines.length||t.parentMedia?.[i]?.voice)?`<button class="commentJump" data-act="seeNote:${i}"><b>${i+1}. soru · ${scores[i]} / ${points(t.q.length,i)} puan</b><span>${escapeHtml(t.parentComments?.[i]||'Çizim veya sesli not')}</span><small>Soruyu incele →</small></button>`:'').join('')
 return rows?`<section class="feedbackList"><h2>Velinin yorumları</h2>${rows}</section>`:''
}
function latestAssessment(){
 const last=historyList.filter(t=>t.parentAt&&t.status==='done').sort((a,b)=>b.parentAt-a.parentAt)[0]
 if(!last)return ''
 const count=last.parentComments?.filter(Boolean).length||0
 return btn('open:0',icon('book')+'<span><b>Velin değerlendirdi · '+recordName(last,short)+'</b><small>'+sum(grade(last))+' / 100'+(count?' · '+count+' yorum':'')+' · Sonucu gör</small></span>'+icon('arrow'),'familyEntry latestGrade','data-id="'+last.id+'"')
}
let requestedResult=''
function requestResult(ticket){
 if(!familyValid(ticket)||!familyDevice?.writer)return
 requestedResult=ticket
 if(!main.childElementCount)home()
 if(!document.hidden)pullParentGrades()
}
function openRequestedResult(){
 const ticket=requestedResult
 requestedResult=''
 const t=historyList.find(x=>x.parentTicket===ticket&&x.status==='done')
 if(!t){familyNotice('Sonuç bulunamadı. İnterneti ve öğrenci profilini kontrol edin.');return}
 if(page==='exam'||popup.open)return
 current=t;result()
}
