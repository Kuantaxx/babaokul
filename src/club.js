function clubShelf(){
 const list=[
 ['atolye:geo','mat','Geometri atölyesi','İki çemberle üçgen kur.','#edf0ff'],
 ['atolye:map','sos','Harita görevleri','Krokide kendi yolunu çiz.','#e1f4ec'],
 ['story:tale','masal','Masal kur','Üç kartla bir dünya yarat.','#fff0da'],
 ['listen:eng','eng','İngilizce dinle','Okul duyurusunu çöz.','#e2f1ff'],
 ['listen:de','de','Almanca dinle','Duyurudaki günü, dersliği ve saati bul.','#ffebed'],
 ['story:cases','pey','Olay kartları','Din Kültürü ve Siyer','#f0edfe']
 ]
 return `<div class="jbActions shelfTop">${btn('journal',icon('book')+'Deney defterim') }<small>İki gözlemi kaydet, karşılaştır ve yazdır.</small></div><h2>Atölyeler</h2><div class="clubShelf">${list.map(([act,k,t,desc,col])=>btn(act,tile(k)+'<span><b>'+t+'</b><small>'+desc+'</small></span>'+icon('arrow'),'clubPick','style="background:'+col+'"')).join('')}</div>`
}
function listenView(k,n){
 const ids=clubTracks.map((r,i)=>r[0]===k?i:-1).filter(i=>i>=0)
 const logs=ui.listening??={}
 n=n??ids.find(x=>!logs[x]?.done)??ids[0]
 const [lang,title,script,...answers]=clubTracks[n]
 const d=logs[n]??={picks:['','',''],help:false}
 const labels=['Gün','Derslik numarası','Saat']
 const choices=answers.map((v,i)=>ids.map(x=>clubTracks[x][3+i]).sort((a,b)=>a.localeCompare(b,lang==='eng'?'en':'de',{numeric:true})))
 const done=ids.filter(x=>logs[x]?.done),solo=done.filter(x=>!logs[x].help)
 show('listen',`<div class="narrow listenDesk">${btn('learn',icon('back')+'Keşfet','link')}${pageHeading('ideas',name(k)+' dinleme','',btn('listen:'+(k==='eng'?'de':'eng'),k==='eng'?'Almanca':'İngilizce'))}
 <p>Okul duyurusunu dinle. Gün, derslik ve saat bilgilerini seç. Kaydı dilediğin kadar dinleyebilir ve yavaşlatabilirsin. Metni açarsan veya yeniden denersen görev destekli sayılır.</p>
 <div class="jbActions">${ids.map((x,i)=>'<button class="btn" data-track="'+x+'" aria-pressed="'+(x===n)+'">'+(logs[x]?.done?'✓ ':'')+(i+1)+'. kayıt</button>').join('')}</div>
 <section class="listenPlayer"><div><small>OKUL RADYOSU · ${ids.indexOf(n)+1} / 4</small><h2 lang="${k==='eng'?'en':'de'}">${title}</h2></div>
 <svg viewBox="0 0 320 72" aria-hidden="true">${Array.from({length:48},(_,j)=>{const h=4+Math.abs(Math.sin(j*3.74)*Math.cos(j*.21))*60;return '<rect x="'+(j*6.7)+'" y="'+(36-h/2)+'" width="4" height="'+h+'" rx="2" fill="'+(j%7?'#8ee6d7':'#ffe48d')+'"/>'}).join('')}</svg>
 <audio controls preload="metadata" aria-label="Duyuru" src="data:audio/mpeg;base64,${clubClips[n]}"></audio><button class="btn" id="slow" aria-pressed="false">Yavaş dinle</button></section>
 <form class="panel"><div class="listenFields">${answers.map((v,i)=>'<label>'+labels[i]+'<select required '+(d.done?'disabled':'')+'><option value="">Seç</option>'+choices[i].map(c=>'<option '+(c===d.picks[i]?'selected':'')+'>'+c+'</option>').join('')+'</select></label>').join('')}</div>
 <details ${d.done?'open':''}><summary>Metni göster ${d.done?'':'· ipucu'}</summary><p lang="${k==='eng'?'en':'de'}">${script}</p></details>
 <p role="status">${d.done?'Üçü de doğru! '+(d.help?'Destekle tamamladın.':'İlk denemede yardımsız tamamladın.'):''}</p>
 <div class="jbActions">${d.done?'<button type="button" class="primary" id="advance">'+(done.length===4?'Diğer dile geç':'Sonraki kayıt')+'</button>':'<button class="primary">Kontrol et</button>'}<small>${done.length} / 4 tamamlandı · ${solo.length} yardımsız</small></div></form></div>`)
 main.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>listenView(k,+b.dataset.track))
 const audio=main.querySelector('audio'),form=main.querySelector('form'),details=form.querySelector('details')
 const assist=()=>{if(!d.done){d.help=true;persist()}}
 $('#slow').onclick=e=>{
  audio.playbackRate=audio.playbackRate===1?.75:1
  e.target.textContent=audio.playbackRate===1?'Yavaş dinle':'Normal hıza dön'
  e.target.setAttribute('aria-pressed',audio.playbackRate!==1)
 }
 details.ontoggle=()=>{if(details.open)assist()}
 if(d.done){$('#advance').onclick=()=>done.length===4?listenView(k==='eng'?'de':'eng'):listenView(k);return}
 form.onchange=()=>{d.picks=[...form.querySelectorAll('select')].map(s=>s.value);persist()}
 form.onsubmit=e=>{
  e.preventDefault()
  const missing=labels.filter((_,j)=>d.picks[j]!==answers[j])
  if(details.open||missing.length)assist()
  if(missing.length){form.querySelector('[role=status]').textContent=missing.map((s,i)=>i?s.toLocaleLowerCase('tr'):s).join(', ')+' bilgisi için yeniden dinle.';return}
  d.done=true
  recordActivity(name(k)+' dinleme · '+title,!d.help)
  listenView(k,n)
 }
}

function studioProgress(){
 const row=(act,title,n,max,solo)=>!n?'':btn(act,'<span>'+title+'<small>'+n+(max?' / '+max:'')+(solo!=null?' · '+solo+' yardımsız':'')+'</small></span>'+icon('arrow'),'topic row spread single')
 const cards=Object.values(ui.story?.cases?.done||{})
 return ['geo','map'].map((kind,i)=>{
  const r=ui.atolye?.[kind]
  return row('atolye:'+kind,['Geometri atölyesi','Harita görevleri'][i],r?.done,6,r?.solo)
 }).join('')+['eng','de'].map(k=>{
  const records=clubTracks.map((x,i)=>x[0]===k?ui.listening?.[i]:null).filter(x=>x?.done)
  return row('listen:'+k,name(k)+' dinleme',records.length,4,records.filter(r=>!r.help).length)
 }).join('')+row('story:cases','Olay kartları',cards.length,6,cards.filter(Boolean).length)
 +row('story:tale','Masal kitaplığım',ui.story?.shelf?.length)
 +row('journal','Deney defterim',(ui.journal?.length||0)+(ui.reasons?.length||0))
}
