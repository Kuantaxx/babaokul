// Keep parent messages in the existing encrypted assignment envelope.
function familyProgress(exams,subject,day){
 const since=coachPlus(day,-6),prior=coachPlus(day,-13)
 const done=exams.filter(t=>t.status==='done'),rows=new Map(),misses=new Map(),codes=new Map()
 for(const t of done){
  const date=coachDay(t.gradedAt||t.id)
  t.q.forEach((x,i)=>{
   const k=questionCourse(t,i)
   if(subject&&subject!==k)return
   const right=t.marks[i].every(Boolean),id=tagOf(x)
   if(!rows.has(k))rows.set(k,[[],[]])
   if(date>=prior&&date<=day)rows.get(k)[date>=since?1:0].push(+right)
   if(!right)misses.set(id,{n:(misses.get(id)?.n||0)+1,title:questionTitle(t,i,getQ(x))})
   if(!isChoice(t)){
    const code=codes.get(x.code)||{n:0,good:0}
    code.n++;code.good+=+right;codes.set(x.code,code)
   }
  })
 }
 const pct=a=>a.length?'%'+Math.round(sum(a)*100/a.length)+' ('+sum(a)+'/'+a.length+')':'Veri yok'
 const progress=(label,good,n)=>`<div class="pathTopic"><b>${label}</b><small>${good} / ${n} tam doğru</small><progress max="${n}" value="${good}" aria-label="${label}"></progress></div>`
 const repeat=[...misses.values()].filter(x=>x.n>1).sort((a,b)=>b.n-a.n)
 const topics=learningPath(done).topics.filter(t=>t.n&&(!subject||subject===t.k))
 const report=`<div class="pathSummary"><h2>Öğrenme raporu</h2><p>${weekRange(since,day)} ile önceki yedi günün karşılaştırması. Tüm puanlanmış çalışmalarda tam doğru yanıt oranı, tekrarlar dâhil.</p>
 ${[...rows].map(([k,[a,b]])=>`<p><b>${shortName(k)}</b><br>Önceki hafta ${pct(a)}<br>Son hafta ${pct(b)}</p>`).join('')||'<p>Henüz puanlanmış çalışma yok.</p>'}
 <h3>Tekrarlanan yanlışlar ve boşlar</h3>${repeat.length?repeat.map(x=>'<p>'+x.title+' · '+x.n+' kez</p>').join(''):'<p>Tekrarlanan hata görünmüyor.</p>'}
 <h3>Testlerde son durum</h3>${topics.map(t=>progress(shortName(t.k)+' · '+t.title,t.correct,t.n)+(t.due?'<small>Tekrar önerisi · '+dateText(t.due)+'</small>':'')).join('')||'<p>Test sonucu bekleniyor.</p>'}
 <h3>Yazılı kazanımları</h3>${[...codes].map(([c,v])=>progress(c+' · '+coachTitle(c),v.good,v.n)).join('')||'<p>Yazılı sonucu bekleniyor.</p>'}
 <p>Yüzdeler çalışma sonuçlarını gösterir. Sınav puanı tahmini yapılmaz.</p></div>`
 return `<section class="panel pathData"><details><summary>Haftaları ve konuları karşılaştır</summary>${report}<button id="pathPrint" class="btn">Öğretmen raporunu yazdır / PDF</button></details>
 ${familyDevice.grader&&!markDraft?'<button class="primary" id="pathAssign">Özel test gönder</button>':''}</section>`
}
function familyEvidence(t,i){
 const ms=t.activeMs?.[i],why=t.reflections?.[i]
 return '<small>'+(Number.isFinite(ms)&&ms>0?'Ekranda yaklaşık '+Math.ceil(ms/1000)+' sn · ':'')+(Number.isInteger(why)&&pathReasons[why]?'Öğrencinin notu · '+pathReasons[why]:'')+'</small>'
}
function familyPlusBind(node){
 const print=node.querySelector('#pathPrint'),add=node.querySelector('#pathAssign')
 if(print)print.onclick=()=>{
  $('#paper').innerHTML=node.querySelector('.pathSummary').outerHTML
  window.print()
 }
 if(add)add.onclick=()=>chooseAssignment(null,node)
}
function taskExtras(){
 return `<div class="pathForm"><label>Son teslim günü <input id="taskDue" type="date" min="${today()}"></label>
 <label>Öğrenciye not <input id="taskText" maxlength="240"></label>
 <button class="btn" type="button" id="taskRecord">Sesli not kaydet</button>
 <small id="voiceState" role="status">En fazla 10 saniye. Ses yalnızca ödevi gönderdiğinizde paylaşılır. Kontrol edilmiş ödevlerin ses kayıtları yeni bir ödev gönderdiğinizde ödev listesinden kaldırılır.</small>
 <audio id="taskListen" hidden controls></audio><button id="taskDiscard" class="link" hidden>Kaydı sil</button></div>`
}
function taskVoice(){
 const b=$('#taskRecord'),info=$('#voiceState'),player=$('#taskListen'),del=$('#taskDiscard')
 let recorder,stream,voice='',timer,cancelled=false
 const stop=()=>{
  clearTimeout(timer)
  if(recorder?.state==='recording')recorder.stop()
  stream?.getTracks().forEach(t=>t.stop())
 }
 popup.addEventListener('close',()=>{cancelled=true;stop()},{once:true})
 del.onclick=()=>{voice='';player.removeAttribute('src');player.hidden=del.hidden=true;info.textContent='Ses silindi.'}
 b.onclick=async()=>{
  if(recorder?.state==='recording')return stop()
  if(voice)del.click()
  b.disabled=true
  try{
   stream=await navigator.mediaDevices.getUserMedia({audio:true})
   if(cancelled||!b.isConnected)return stop()
   recorder=new MediaRecorder(stream,{audioBitsPerSecond:24000})
   const chunks=[]
   recorder.ondataavailable=e=>chunks.push(e.data)
   recorder.onstop=async()=>{
    if(cancelled)return
    b.textContent='Sesli not kaydet'
    b.disabled=true
    const blob=new Blob(chunks,{type:recorder.mimeType.split(';')[0]})
    if(!blob.size||blob.size>100000||!/^audio\/(mp4|webm|ogg)$/.test(blob.type)){b.disabled=false;info.textContent='Kayıt saklanamadı. Daha kısa bir not deneyin.';return}
    const reader=new FileReader()
    reader.onerror=()=>{b.disabled=false;info.textContent='Ses okunamadı.'}
    reader.onload=()=>{b.disabled=false;voice=reader.result;player.src=voice;player.hidden=del.hidden=false;info.textContent='Göndermeden önce dinleyebilirsiniz.'}
    reader.readAsDataURL(blob)
   }
   recorder.start();timer=setTimeout(stop,10000)
   b.textContent='Kaydı bitir';info.textContent='Mikrofon açık.'
  }catch{stop();info.textContent='Kayıt için mikrofon izni ve uyumlu tarayıcı gerekiyor.'}
  finally{b.disabled=false}
 }
 return ()=>{
  if(b.disabled||recorder?.state==='recording'||b.textContent==='Kaydı bitir')return null
  return {due:$('#taskDue').value,note:$('#taskText').value.trim(),voice}
 }
}
function validTaskExtras(row){
 return (!row.due||typeof row.due==='string'&&validateDate(row.due)&&Number.isFinite(Date.parse(row.due)))&&
 (!row.voice||typeof row.voice==='string'&&row.voice.length<140000&&/^data:audio\/(mp4|webm|ogg);base64,[a-zA-Z0-9+/]+=*$/.test(row.voice))&&
 (!row.note||typeof row.note==='string'&&row.note.length<=240)&&
 (!row.custom||Array.isArray(row.indices)&&Array.isArray(row.custom)&&row.custom.length>0&&row.custom.length<=20&&row.indices.length===row.custom.length&&row.custom.every((x,i)=>row.indices[i]===i&&x&&typeof x.code==='string'&&validChoiceRef(x,x.code.slice(5)))&&new Set(row.custom.map(tagOf)).size===row.custom.length)
}
function taskCaption(row){
 return (row.due?' · '+(row.due<today()?'Teslim günü geçti · ':'Son gün ')+dateText(row.due):'')+(row.note?' · '+escapeHtml(row.note):'')
}
const taskClip=row=>row.voice?`<audio controls preload="none" style="max-width:100%" aria-label="Veli sesli notu" src="${row.voice}"></audio>`:''
function setCustomTask(){
 const menu=$('#taskCourse'),box=$('#taskSelect')
 const picks=new Map()
 function draw(){
  const k=menu.value
  box.innerHTML=choiceBank[k].map((q,i)=>`<label><input type="checkbox" data-index="${i}" ${picks.has(k+'_'+i)?'checked':''}><span>${i+1}. ${escapeHtml(q.name)}<small>${escapeHtml(q.prompt)}</small></span></label>`).join('')
 }
 menu.onchange=draw
 box.onchange=e=>{
  const k=menu.value,idx=Number(e.target.dataset.index),id=k+'_'+idx
  if(e.target.checked&&picks.size<20)picks.set(id,{k,idx})
  else{picks.delete(id);e.target.checked=false}
  $('#taskCount').textContent=picks.size+' / 20 seçildi'
 }
 draw()
 return ()=>orderedChoices([...picks.values()])
}
