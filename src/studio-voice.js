function localDocument(host,file,caption,accept){
 host.replaceChildren()
 let url
 if(file.type.startsWith('image/')){
  const picture=document.createElement('img')
  picture.alt='Yüklediğin soru'
  picture.style.cssText='width:100%;max-height:280px;object-fit:contain'
  url=URL.createObjectURL(file);picture.src=url;host.append(picture)
 }
 const dispose=bindStudyReader(host,file,{caption,accept})
 return ()=>{dispose?.();if(url)URL.revokeObjectURL(url)}
}
function studioVoice(input){
 const panel=document.createElement('details')
 panel.innerHTML=`<summary>Fotoğraftan sor · Sesli çalış</summary>
 <p>Fotoğrafta yalnızca soruyu bırak. Görselden metni çıkarıp düzenleyebilirsin. Şekil ve çizelgeleri metin olarak tarif et.</p>
 <label>Fotoğraf veya PDF <input class="studioField" type="file" id="askPicture" accept="image/*,application/pdf"></label><div id="askPreview"></div>
 <div class="row"><button type="button" class="btn" id="hearLesson">Son açıklamayı dinle</button><button type="button" class="btn" id="sayQuestion">Sorumu söyle</button><button class="link" id="stopTalking">Durdur</button></div>
 <p id="speechState" role="status">Ses özellikleri için cihazda Türkçe ses veya konuşma tanıma desteği gerekir.</p>
 <label><input type="checkbox" id="autoSpeech"> Açıklamaları seslendir</label>`
 $('#mentorAI').before(panel)
 let reader,voice
 const status=$('#speechState'),preview=$('#askPreview')
 const reset=()=>{reader?.();reader=null;preview.replaceChildren();$('#askPicture').value='';voice?.abort();window.speechSynthesis?.cancel()}
 $('#askPicture').onchange=e=>{
  const file=e.target.files[0]
  reader?.()
  if(!file)return
  reader=localDocument(preview,file,'Soruma aktar',value=>{
   const match=value.match(/\b\d{1,4}\s*[×xX*÷/:+\-−]\s*\d{1,4}\s*(?:=\s*\d{1,8})?/)
   input.value=(match&&$('#tutorCourse').value==='mat'?match[0]:value).slice(0,input.maxLength)
   input.focus();input.scrollIntoView({block:'center'})
   status.textContent='Soru metnini kontrol et. Göndermek için Sor düğmesine dokun.'
  })
 }
 function speak(){
  const text=[...main.querySelectorAll('#mentorLog .mentorReply')].at(-1)?.innerText
  if(!text){status.textContent='Önce öğretmenine bir soru sor.';return}
  const engine=window.speechSynthesis
  const tr=engine?.getVoices().find(v=>v.localService&&/^tr/i.test(v.lang))
  if(!tr){status.textContent='Cihazda Türkçe ses bulunamadı. Türkçe ses paketini yükleyip tekrar dene.';return}
  engine.cancel()
  const msg=new SpeechSynthesisUtterance(text.slice(0,1000))
  msg.lang='tr-TR';msg.rate=.92;msg.voice=tr
  msg.onerror=()=>status.textContent='Seslendirme durdu.'
  engine.speak(msg)
  status.textContent='Açıklama okunuyor.'
  msg.onend=()=>status.textContent='Seslendirme tamamlandı.'
 }
 window.speechSynthesis?.getVoices()
 $('#hearLesson').onclick=speak
 $('#stopTalking').onclick=()=>{voice?.abort();window.speechSynthesis?.cancel()}
 $('#sayQuestion').onclick=()=>{
  const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
  const fallback='Cihazda Türkçe ses tanıma açılamadı. Soru kutusunda klavyenin mikrofonunu kullanabilirsin.'
  if(!Speech||!('processLocally' in Speech.prototype)){status.textContent=fallback;return}
  try{
   voice?.abort()
   voice=new Speech()
   voice.lang='tr-TR';voice.processLocally=true
   voice.onresult=e=>{input.value=e.results[0][0].transcript.slice(0,input.maxLength);status.textContent='Metni kontrol edip Sor düğmesine dokun.'}
   voice.onerror=()=>status.textContent=fallback
   voice.start();status.textContent='Dinliyorum…'
  }catch{status.textContent=fallback}
 }
 const observer=new MutationObserver(()=>{if($('#autoSpeech')?.checked&&$('#mentorLog')?.lastElementChild?.classList.contains('mentorReply'))speak()})
 observer.observe($('#mentorLog'),{childList:true})
 studioCleanup=()=>{observer.disconnect();reset()}
 return reset
}
function studyPdfPanel(){
 return `<section class="panel"><h2>Konu dağılımından prova</h2><p>Dersi yukarıdan seç. Öğretmeninin dağılım tablosundan bir sayfa yükle ya da konuları yaz. Eşleşmeleri sınava başlamadan kontrol et.</p>
 <input type="file" id="topicsFile" accept="application/pdf,image/*" aria-label="Konu dağılımı dosyası"><div id="topicsReader"></div>
 <label>Konu adları veya öğrenme çıktıları<textarea id="topicText" rows="3" maxlength="3000"></textarea></label>
 <button class="btn" id="topicFind">Soruları eşleştir</button><div id="topicMatches"></div></section>`
}
function bindStudyPdf(k){
 let reader
 studioCleanup=()=>reader?.()
 $('#topicsFile').onchange=e=>{
  reader?.()
  const file=e.target.files[0]
  if(file)reader=localDocument($('#topicsReader'),file,'Konuları kullan',v=>{$('#topicText').value=v.slice(0,3000);$('#topicFind').click()})
 }
 $('#topicFind').onclick=()=>{
  const box=$('#topicMatches'),text=$('#topicText').value.trim()
  if(!text){box.textContent='Önce konu ekle.';return}
  const candidates=new Map()
  const tokens=text.toUpperCase().replace(/\s*\.\s*/g,'.').match(/[\p{L}\d]+(?:\.[\p{L}\d]+){2,}/gu)||[]
  const available=new Map((tables[k]||[]).flat().filter(code=>bank[code]).map(code=>[code.toUpperCase(),code]))
  const codes=[...new Set(tokens.map(code=>available.get(code)).filter(Boolean))]
  for(const term of [...codes.map(c=>bank[c]?.name||c),...text.split(/\n|,|;/).filter(s=>s.trim()).slice(0,45)]){
   for(const {idx} of tutorFind(k,term))candidates.set(idx,choiceBank[k][idx])
  }
  const busy=practiceHistory(historyList).busy
  const refs=[...candidates].filter(([idx])=>!busy.has(tagOf({code:'TEST.'+k,idx}))).slice(0,20)
  box.innerHTML=`<p>Öneriler sözcük benzerliğine dayanır. Soru sayısını ve konuları kendin kontrol et.</p>
  ${codes.length?'<p>Eşleşen kodlar · '+codes.join(', ')+'</p>':''}
  ${refs.map(([idx,q],j)=>`<label style="display:block;padding:8px"><input type="checkbox" value="${idx}" ${j<5?'checked':''}> ${escapeHtml(q.name)} · ${escapeHtml(q.prompt.slice(0,65))}…</label>`).join('')}
  ${refs.length?'<button class="primary" id="topicBegin">Seçtiklerimle prova yap</button>':'Uygun test sorusu yok. Daha belirgin bir konu yaz.'}
  <p role="status"></p>`
  if(codes.length){
   const used=new Set(historyList.filter(t=>t.status!=='done').flatMap(t=>t.q.map(tagOf)))
   const done=new Set(historyList.filter(t=>t.status==='done').flatMap(t=>t.q.map(tagOf)))
   const pool=new Map(codes.map(c=>[c,new Map()]))
   for(const f of [5,6,2,3])tables[k].forEach((_,s)=>{
    for(const ref of questions(k,s,f)){
     const id=tagOf(ref)
     if(pool.has(ref.code)&&!used.has(id))pool.get(ref.code).set(id,ref)
    }
   })
   const panel=document.createElement('section')
   panel.innerHTML='<h3>Açık uçlu yazılı</h3><p>Her konu için soru sayısını tablodan kontrol et. Önce yeni sorular seçilir.</p>'+codes.map(c=>{
    const total=pool.get(c).size
    return `<label class="row spread">${escapeHtml(c)} · ${escapeHtml(bank[c].name)}<input type="number" style="width:92px" min="0" max="${total}" value="${Math.min(total,1)}"></label>`
   }).join('')+'<button class="primary">Yazılı provası başlat</button><p role="status"></p><h3>Dört seçenekli test</h3>'
   box.prepend(panel)
   panel.querySelector('button').onclick=()=>{
    const counts=[...panel.querySelectorAll('input')]
    if(counts.some(el=>!el.value||!el.checkValidity())||sum(counts.map(el=>+el.value))>20||!counts.some(el=>+el.value)){
     panel.querySelector('p[role]').textContent='Konu başına mevcut sınırı aşmadan toplam 1–20 soru seç.';return
    }
    const q=codes.flatMap((code,j)=>choiceMix([...pool.get(code).values()]).sort((a,b)=>Number(done.has(tagOf(a)))-Number(done.has(tagOf(b)))).slice(0,+counts[j].value))
    course=k;form=4;scenario=0;duration=+$('#studyMinutes').value
    begin(q,false,true,null,false,null,true)
   }
  }
  if($('#topicBegin'))$('#topicBegin').onclick=()=>{
   const selected=[...box.querySelectorAll('input[type=checkbox]:checked')].map(el=>({k,idx:+el.value}))
   if(!selected.length){box.querySelector('[role=status]').textContent='Bir soru seç.';return}
   startPractice(orderedChoices(selected),4,+$('#studyMinutes').value)
  }
 }
}
