let parentScores=[],parentRevision='',markDraft=null,gradeSending=false,gradeLoading=false
const graderURL=d=>familyUrl+'#veli='+d.reader+'.'+d.secret+(d.grader?'.'+d.grader:'')
const examStamp=t=>familyDigest(JSON.stringify([t.id,t.k,t.s,t.f,t.q,t.answers,t.ink,t.edges]))
async function unpackGrades(data,d){
 if(!data.grades)return []
 const doc=await familyUnseal(data.grades,d.secret,true)
 if(doc.type!=='grades'||!Array.isArray(doc.list)||!familyValid(data.revision))throw Error('format')
 return doc.list.filter(r=>Number.isSafeInteger(r.id)&&Number.isSafeInteger(r.at)&&r.at>0&&r.at<8640000000000000&&familyValid(r.stamp)&&Array.isArray(r.marks))
}
// Authenticate the question set and submitted answers before applying an assessment.
async function gradeMatches(exams,rows){
 const byId=new Map(rows.map(r=>[r.id,r]))
 const pending=[]
 for(const t of exams){
  const r=byId.get(t.id)
  if(!r||t.status==='exam'||r.at===t.parentAt||r.marks.length!==t.q.length)continue
  if(!r.marks.every((m,i)=>Array.isArray(m)&&m.length===t.marks[i].length&&m.every(v=>typeof v==='boolean')))continue
  if(r.stamp===await examStamp(t))pending.push([t,r])
 }
 return pending
}
function installGrade(t,r){
 if(!t.parentAt&&t.status==='done')t.selfMarks=t.marks.map(m=>m.slice())
 t.marks=r.marks.map(m=>m.slice())
 t.status='done'
 t.parentAt=r.at
 t.gradedAt??=r.at
}
async function pullParentGrades(){
 const d=familyDevice
 if(!d?.writer||!d.grader||gradeLoading||document.hidden)return
 gradeLoading=true
 try{
  const data=await familyCall('feedback',d)
  const changes=await gradeMatches(historyList,await unpackGrades(data,d))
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
 finally{gradeLoading=false}
}
function parentGradeHeader(t){
 if(!familyDevice.grader)return ''
 const editing=markDraft?.id===t.id
 return `<div class="gradeBar">
 ${editing?`<strong id="gradeTotal">${sum(grade(markDraft))} / 100</strong><button class="primary" id="submitGrade">Puanı kaydet</button><button class="link" id="cancelGrade">Vazgeç</button>`:`<button class="primary" id="startGrade">${t.parentAt?'Veli puanını düzenle':'Puanla'}</button>`}
 </div>${editing?'<p>Doğru bölümleri işaretleyin. İşaretlenmeyen bölümler sıfır puan alır. Kaydettiğiniz puan gelişim hesabında kullanılır.</p>':''}`
}
function parentRubric(t,q,i){
 if(markDraft?.id!==t.id)return ''
 const pts=splitPts(t.q.length,i,t.marks[i].length)
 return `<fieldset class="gradeParts"><legend>${i+1}. soru · <span data-subtotal="${i}">${grade(markDraft)[i]}</span> / ${points(t.q.length,i)} puan</legend>
 ${(q.keys||[q.a,q.b]).map((answer,j)=>`<label class="criterion"><input type="checkbox" data-mark="${i},${j}" ${markDraft.marks[i][j]?'checked':''}><span>${letter(j)} ${answer}</span><b>+${pts[j]}</b></label>`).join('')}</fieldset>`
}
function bindGrade(node,t){
 if(!familyDevice.grader)return
 function draw(){
  drawFamily(node)
  node.querySelector('[data-report="'+t.id+'"]').closest('article').scrollIntoView({block:'start'})
 }
 if(!markDraft){
  $('#startGrade').onclick=()=>{
   markDraft={id:t.id,q:t.q,marks:t.marks.map(m=>m.slice())}
   draw()
  }
  return
 }
 $('#familyFilter').disabled=true
 node.querySelectorAll('[data-report]').forEach(b=>b.disabled=true)
 $('#cancelGrade').onclick=()=>{if(!gradeSending){markDraft=null;draw();$('#familyReload')?.click()}}
 node.querySelectorAll('[data-mark]').forEach(input=>input.onchange=()=>{
  const [i,j]=input.dataset.mark.split(',').map(Number)
  markDraft.marks[i][j]=input.checked
  const scores=grade(markDraft)
  node.querySelector('[data-subtotal="'+i+'"]').textContent=scores[i]
  $('#gradeTotal').textContent=sum(scores)+' / 100'
 })
 $('#submitGrade').onclick=()=>{
  const blank=markDraft.marks.filter(row=>!row.some(Boolean)).length
  popup.innerHTML=`<h2>${name(t.k)} · ${sum(grade(markDraft))} / 100</h2>
   <p>${blank?blank+' soruya sıfır puan verdiniz. ':''}Veli puanı kaydedilsin mi? Tablet internete bağlandığında bu puanı alacak.</p>
   <p id="gradeMessage" role="status"></p><div class="jbActions"><button id="backGrade" class="btn">Geri dön</button><button id="confirmGrade" class="primary">Kaydet</button></div>`
  popup.showModal()
  $('#backGrade').onclick=()=>popup.close()
  $('#confirmGrade').onclick=async()=>{
   if(gradeSending)return
   gradeSending=true
   const d=familyDevice,b=$('#confirmGrade'),msg=$('#gradeMessage')
   b.disabled=true;$('#backGrade').disabled=true
   msg.textContent='Puan kaydediliyor…'
   try{
    const record={id:t.id,at:Date.now(),stamp:await examStamp(t),marks:markDraft.marks.map(m=>m.slice())}
    const active=new Set(remoteReport.exams.map(x=>x.id))
    const list=[record,...parentScores.filter(r=>r.id!==t.id&&active.has(r.id))]
    const version=familyRandom(),box=await familySeal(familyEncoder.encode(JSON.stringify({type:'grades',list})),d.secret)
    await familyCall('grade',d,{box,previous:parentRevision,version})
    if(d!==familyDevice)return
    parentScores=list;parentRevision=version
    installGrade(t,record)
    popup.close();markDraft=null
    if(node.isConnected){draw();familyNotice('Veli puanı kaydedildi. Tablet çevrimiçi olduğunda güncellenecek.')}
   }catch(e){
    msg.textContent=e.message==='409'?'Başka bir cihaz puanı değiştirdi. Vazgeç ile çıkıp güncel puanı kontrol edin.':e.message==='403'?'Puanlama yetkisi geçersiz. Tabletteki yeni QR kodunu okutun.':'Kaydedilemedi. Bağlantınızı kontrol edip tekrar deneyin.'
    b.disabled=false;$('#backGrade').disabled=false
   }finally{gradeSending=false}
  }
 }
}
