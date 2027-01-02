// Parent overlays are separate from the student's original digital ink.
function validFeedbackMedia(a,n){
 return !a||Array.isArray(a)&&a.length===n&&a.every(m=>!m||Array.isArray(m.lines)&&m.lines.length<=200&&m.lines.every(s=>typeof s==='string'&&s.length<=24000&&s.length%4===0&&/^[a-zA-Z0-9_-]+$/.test(s))&&validTaskExtras({voice:m.voice}))
}
const feedbackPaths=m=>(m?.lines||[]).map(s=>inkStroke(['pen',2,3.5,s])).join('')
function feedbackLayer(t,i){
 return t.parentMedia?.[i]?.lines.length?'<svg class="gradeOverlay" aria-label="Veli düzeltmesi">'+feedbackPaths(t.parentMedia[i])+'</svg>':''
}
function feedbackNote(t,i){
 const m=t.parentMedia?.[i]
 if(!m)return ''
 return taskClip(m)+(m.lines.length?(hasInk(t,i)?'<p>Velinin kırmızı kalem notu aşağıda.</p>':'<svg class="gradePad" viewBox="0 0 720 210" aria-label="Veli çizimi">'+feedbackPaths(m)+'</svg>'):'')
}
function parentPencil(node,t){
 if(!markDraft)return
 node.querySelectorAll('.familyQuestion').forEach((panel,i)=>{
  const field=panel.querySelector('fieldset')
  const m=markDraft.media[i]??={lines:[],voice:''}
  const paper=panel.querySelector('.currentWork .inkPaper')
  const tools=document.createElement('div')
  tools.className='row'
  tools.innerHTML='<button type="button" class="btn" aria-pressed="false">Kırmızı kalem</button><button type="button" class="btn">Geri al</button><button type="button" class="btn">Sesli yorum</button><span>'+taskClip(m)+'</span>'
  field.append(tools)
  const [pen,undo,voice]=tools.querySelectorAll('button')
  paper?.querySelector('.gradeOverlay')?.remove()
  const layer=document.createElementNS('http://www.w3.org/2000/svg','svg')
  layer.setAttribute('class',paper?'gradeOverlay':'gradePad')
  if(!paper)layer.setAttribute('viewBox','0 0 720 210')
  ;(paper||field).append(layer)
  const paint=()=>{layer.innerHTML=feedbackPaths(m);undo.disabled=!m.lines.length}
  paint()
  let id=null,pts=[]
  pen.onclick=()=>{
   const active=layer.classList.toggle('grading')
   pen.setAttribute('aria-pressed',String(active))
   if(active)layer.scrollIntoView({block:'center'})
  }
  undo.onclick=()=>{m.lines.pop();paint()}
  function point(e){
   const b=layer.getBoundingClientRect()
   const scale=720/b.width
   pts.push([Math.min(720,Math.max(0,(e.clientX-b.x)*scale)),Math.max(0,Math.min(8190,(e.clientY-b.y)*scale))])
   layer.lastElementChild.setAttribute('d',inkPath(pts))
  }
  layer.onpointerdown=e=>{
   if(id!=null||m.lines.length>=200||!layer.classList.contains('grading'))return
   layer.setPointerCapture(id=e.pointerId)
   pts=[];layer.insertAdjacentHTML('beforeend',inkStroke(['pen',2,3.5]));point(e)
  }
  layer.onpointermove=e=>{if(id===e.pointerId&&pts.length<5999)point(e)}
  layer.onpointerup=layer.onpointercancel=layer.onlostpointercapture=e=>{
   if(id!==e.pointerId)return
   if(e.type==='pointerup'){point(e);m.lines.push(inkPack(pts))}
   id=null;paint()
  }
  voice.onclick=()=>{
   popup.innerHTML='<h2>Sesli yorum · '+(i+1)+'. soru</h2>'+taskExtras()+'<div class="row"><button class="primary" id="keepAudio">Yoruma ekle</button><button id="dropAudio" class="btn">Önceki kaydı sil</button>'+btn('close','Vazgeç')+'</div>'
   popup.querySelectorAll('label').forEach(el=>el.hidden=true)
   $('#voiceState').textContent='En fazla 10 saniye. Puanı kaydedince gönderilir.'
   popup.showModal()
   const get=taskVoice()
   const add=value=>{m.voice=value;tools.querySelector('span').innerHTML=taskClip(m);popup.close()}
   $('#keepAudio').onclick=()=>{const v=get();if(v?.voice)add(v.voice);else $('#voiceState').textContent='Önce kaydınızı bitirin.'}
   $('#dropAudio').onclick=()=>add('')
  }
 })
}
function validAgenda(a){
 return a&&Number.isSafeInteger(a.id)&&validateDate(a.day)&&Array.isArray(a.days)&&a.days.length===7&&a.days.every(k=>k===''||keys.includes(k))&&typeof a.reward==='string'&&a.reward.length<=100&&validChallenge(a.duel)
}
function familyAgendaCard(){
 const a=familyDevice?.writer&&familyDevice.agenda
 if(!validAgenda(a)||today()>coachPlus(a.day,6))return ''
 const checks=ui.agendaChecks?.id===a.id?ui.agendaChecks:{id:a.id,days:[]}
 const list=a.days.map((k,i)=>!k?'':`<div class="row spread">${btn('studyTutor:'+k,dateText(coachPlus(a.day,i))+' · '+shortName(k),'link')}<label><input type="checkbox" data-agenda="${i}" ${checks.days[i]?'checked':''}> Bitti</label></div>`).join('')
 const won=list&&a.days.every((k,i)=>!k||checks.days[i])
 return `<section class="panel"><h2>Ailemle planım</h2>${list}${a.reward?'<p>'+(won?'Hedefine ulaştın! ':'Birlikte seçtiğimiz ödül · ')+escapeHtml(a.reward)+'</p>':''}${a.duel?btn('familyGame','Ailemle oyna'):''}</section>`
}
main.addEventListener('change',e=>{
 if(!e.target.matches('[data-agenda]'))return
 const a=familyDevice?.agenda
 if(!validAgenda(a))return
 if(ui.agendaChecks?.id!==a.id)ui.agendaChecks={id:a.id,days:[]}
 ui.agendaChecks.days[+e.target.dataset.agenda]=e.target.checked
 persist();queueReport()
 if(page==='home')home();else studyDay()
})
function familyStudio(exams){
 const a=parentScores.agenda
 const progress=remoteReport.week.agenda
 return `<section class="panel"><details><summary>Hata analizi ve konu haritası</summary>${studySummary(exams,familySubject,true)}</details>
 ${familyDevice.grader&&!markDraft?`<button class="btn" id="familyAgenda">Haftalık plan ve ödül</button>
 ${validAgenda(a)?'<p>'+dateText(a.day)+' · '+a.days.filter(Boolean).length+' görev · '+(progress?.id===a.id&&Array.isArray(progress.days)?progress.days.filter((d,i)=>a.days[i]&&d===true).length:0)+' tamamlandı</p>'+challengeScore(a,progress):''}`:''}</section>`
}
function editFamilyWeek(node){
 const d=familyDevice,prev=parentRevision,old=parentScores.agenda
 const day=today(),days=Array.from({length:7},(_,i)=>coachPlus(day,i))
 const draft={duel:old?.duel||null}
 popup.innerHTML=`<h2>Önümüzdeki yedi gün</h2><p>Boş günleri dinlenmeye ayırabilirsiniz. Yeni plan önceki haftalık hedefin yerini alır.</p>
 ${days.map((date,i)=>`<label class="row spread">${dateText(date)}<select class="studioField" data-plan-day="${i}"><option value="">Dinlenme</option>${keys.map(k=>'<option value="'+k+'" '+(old?.days?.[i]===k?'selected':'')+'>'+shortName(k)+'</option>').join('')}</select></label>`).join('')}
 <label>Birlikte seçtiğimiz ödül<input id="weekPrize" class="studioField" maxlength="100" value="${escapeHtml(old?.reward||'')}" placeholder="Birlikte bisiklet turu"></label>
 <div id="duelForm"></div><p id="planState" role="status"></p><div class="row"><button class="primary" id="sendWeek">Tablete gönder</button>${btn('close','Vazgeç')}</div>`
 popup.showModal()
 buildChallenge(draft)
 const send=$('#sendWeek'),status=$('#planState')
 send.onclick=async()=>{
  const agenda={id:Date.now(),day,days:[...popup.querySelectorAll('[data-plan-day]')].map(el=>el.value),reward:$('#weekPrize').value,duel:draft.duel}
  if(!agenda.days.some(Boolean)&&!agenda.duel){status.textContent='Bir ders veya aile oyunu seçin.';return}
  send.disabled=true
  try{
   const version=familyRandom(),box=await familySeal(familyEncoder.encode(JSON.stringify({type:'grades',list:parentScores,agenda})),d.secret)
   await familyCall('grade',d,{box,version,previous:prev})
   if(d!==familyDevice)return
   parentRevision=version;parentScores.agenda=agenda
   if(send.isConnected)popup.close()
   drawFamily(node);familyNotice('Plan kaydedildi. Tablet ilk eşitlemede alacak.')
  }catch{status.textContent='Plan kaydedilemedi. Güncel raporu yükleyip yeniden deneyin.';send.disabled=false}
 }
}
