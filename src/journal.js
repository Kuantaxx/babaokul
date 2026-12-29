// Store observations at the moment the student asks for them, independent of later changes.
function recordActivity(title,solo=null){
 const list=ui.activity??=[]
 list.push({day:today(),title,solo})
 if(list.length>2000)list.splice(0,list.length-2000)
 persist()
}
const journalPrompts=[
 'Aynı kuvveti 20 N ve 40 N kapasiteli araçlarla ölçersen kaç bölme ilerler?',
 'Kapsülün kütlesini değiştirirsen ağırlığı ve yere inme süresi nasıl değişir?',
 'Başlangıç hızını artırırsan hangi kızak en uzun yolu alır?',
 'Hücre zarını seçip iki model arasında geçiş yap. Zarın dışında ne görmeyi bekliyorsun?',
 'İlk dördün ile son dördünde aydınlık oranı ve aydınlık taraf nasıl değişir?'
]
function journalSnapshot(i){
 const pressed=sel=>$(sel+'[aria-pressed=true]')?.textContent
 if(i===3)return [pressed('[data-plant]')+' · '+$('.partNote h3').textContent,$('.partNote p').textContent+' '+$('.partNote small').textContent]
 if(i===4){
  if(!$('#moonDay').textContent)return null
  return [$('#moonDay').textContent+' · '+$('.moonRead b').textContent,$('.moonRead span').textContent+' · '+$('#moonExplain').textContent]
 }
 const setting=$('#labNumber').textContent
 if(i===0)return [pressed('[data-cap]')+' · '+setting,$('#labResult').textContent]
 if($('#labRun').disabled||$('#labRun').textContent!=='Tekrar dene')return null
 const mass=Number($('#labRange').value)
 return [i===1?'Kütle · '+setting:'İlk hız · '+setting,(i===1?'Ağırlık Dünya’da '+mass*10+' N, Ay’da yaklaşık '+mass*10/6+' N. ':'')+$('#labResult').textContent]
}
function journalSheet(t){
 const txt=escapeHtml
 return `<article class="journalSheet"><small>${dateText(t.day)} · ${discoveryLabs[t.i][1]}</small><h3>${journalPrompts[t.i]}</h3>
 <p><b>Tahminim</b> · ${txt(t.guess)}</p><div class="obPair">${t.pair.map(([setting,result],n)=>`<div><small>${n+1}. gözlem</small><b>${txt(setting)}</b><p>${txt(result)}</p></div>`).join('')}</div><p><b>Çıkarımım</b> · ${txt(t.note)}</p></article>`
}
function journalPrint(items){
 $('#paper').innerHTML='<h1>Deney defterim</h1><p>'+nick()+'</p>'+items.map(journalSheet).join('')
 document.fonts.ready.then(()=>window.print())
}
function journalView(){
 const list=ui.journal||[]
 show('journal',`<div class="narrow">${btn('learn',icon('back')+'Keşfet','link')}<div class="row spread jbHead"><h1>Deney defterim</h1>${list.length?'<button class="btn" id="jbPrint">Tümünü yazdır</button>':''}</div>
 <p>Deneyi seç. Tahminini yaz, iki farklı gözlemi kaydet ve bulduklarını karşılaştır.</p>
 <div class="jbActions">${discoveryLabs.map(([,t],i)=>btn('observe:'+i,t+(ui.jDraft?.[i]?' · Devam et':'')+icon('arrow'))).join('')}</div>
 ${list.length?list.map((t,i)=>'<section class="panel">'+journalSheet(t)+'<button class="link" data-sheet="'+i+'">Bu sayfayı yazdır</button></section>').join(''):'<p class="panel">İlk deneyini tamamladığında burada göreceksin.</p>'}
 ${ui.reasons?.length?'<h2>Gerekçeli cevaplarım</h2>'+ui.reasons.map(r=>'<details class="panel"><summary>'+discoveryLabs[r.i][1]+' · '+dateText(r.day)+'</summary><p>'+whyTasks[r.i][0]+'</p><p>İlk deneme · Değer '+(r.first[0]?'doğru':'tekrar edildi')+' · Birim '+(r.first[1]?'doğru':'tekrar edildi')+'</p><p>Açıklamam · '+escapeHtml(r.note)+'</p><p>Öz değerlendirme · '+(r.explained?'Açıkladım':'Tekrar çalışacağım')+'</p><p>Örnek · '+whyTasks[r.i][3]+'</p></details>').join(''):''}</div>`)
 if(list.length)$('#jbPrint').onclick=()=>journalPrint(list)
 main.querySelectorAll('[data-sheet]').forEach(b=>b.onclick=()=>journalPrint([list[b.dataset.sheet]]))
}
function mountJournal(i){
 const section=$('#labDesk')
 let root=section.querySelector('.jb')
 if(!root){
  root=document.createElement('details')
  root.className='jb panel'
  section.querySelector('.labFoot').before(root)
 }
 const drafts=ui.jDraft??={}
 let draft=drafts[i]||{guess:'',pair:[],note:''}
 const saveDraft=()=>{drafts[i]=draft;persist()}
 const visual=section.querySelector('.labScene,#scienceHost')
 const render=(msg='')=>{
  root.innerHTML=`<summary>Deney defterim · ${discoveryLabs[i][1]} <span>${draft.pair.length} / 2 gözlem</span></summary>
   <p>${journalPrompts[i]}</p>
   <label>Tahminim<textarea maxlength="480" rows="2" placeholder="Bence…" ${draft.pair.length?'readonly':''}>${escapeHtml(draft.guess)}</textarea></label>
   <small>${i===1||i===2?'Önce yukarıdaki deneyi çalıştır. Bittiğinde gözlemini ekle.':'Modeli yukarıdan ayarla. Gözlemi eklediğinde o anki bilgiler burada kalır.'}</small>
   <div class="obPair">${[0,1].map(n=>`<div><small>${n+1}. gözlem</small>${draft.pair[n]?'<b>'+escapeHtml(draft.pair[n][0])+'</b><p>'+escapeHtml(draft.pair[n][1])+'</p>':'<p>Henüz eklenmedi.</p>'}
 ${ui.reasons?.length?'<h2>Gerekçeli cevaplarım</h2>'+ui.reasons.map(r=>'<details class="panel"><summary>'+discoveryLabs[r.i][1]+' · '+dateText(r.day)+'</summary><p>'+whyTasks[r.i][0]+'</p><p>İlk deneme · Değer '+(r.first[0]?'doğru':'tekrar edildi')+' · Birim '+(r.first[1]?'doğru':'tekrar edildi')+'</p><p>Açıklamam · '+escapeHtml(r.note)+'</p><p>Öz değerlendirme · '+(r.explained?'Açıkladım':'Tekrar çalışacağım')+'</p><p>Örnek · '+whyTasks[r.i][3]+'</p></details>').join(''):''}</div>`).join('')}</div>
   <div class="jbActions">${draft.pair.length<2?'<button class="btn" data-add>Şu anki gözlemi ekle</button>':''}<button class="link" data-return>Modele dön ↑</button>${draft.pair.length?'<button class="link" data-undo>Son gözlemi geri al</button>':''}</div>
   <label>Ne değişti, ne aynı kaldı? Neden?<textarea maxlength="800" rows="3">${escapeHtml(draft.note)}</textarea></label>
   <div role="status">${msg}</div><div class="jbActions"><button class="primary" data-save>Deftere kaydet</button>${btn('journal','Defterimi aç '+icon('arrow'))}</div>`
  const [a,b]=root.querySelectorAll('textarea'),find=s=>root.querySelector(s)
  a.oninput=()=>{draft.guess=a.value;saveDraft()}
  b.oninput=()=>{draft.note=b.value;saveDraft()}
  const tell=s=>find('[role=status]').textContent=s
  find('[data-return]').onclick=()=>visual.scrollIntoView({block:'center'})
  if(find('[data-add]'))find('[data-add]').onclick=()=>{
   if(!draft.guess.trim()){tell('Önce bir tahmin yaz.');a.focus();return}
   const shot=journalSnapshot(i)
   if(!shot)return tell(i===4?'Ay görüntüsü hazırlanıyor. Birazdan tekrar dene.':'Önce yukarıdaki deneyi çalıştır ve bitmesini bekle.')
   if(draft.pair[0]?.[0]===shot[0])return tell('Karşılaştırmak için bir ayarı değiştirip yeniden dene.')
   draft.pair.push(shot);saveDraft();render(draft.pair.length===1?'Şimdi modelde bir ayarı değiştir.':'İki gözlemi karşılaştırarak çıkarımını yaz.')
  }
  if(find('[data-undo]'))find('[data-undo]').onclick=()=>{draft.pair.pop();saveDraft();render()}
  find('[data-save]').onclick=()=>{
   if(draft.pair.length!==2)return tell('İki farklı gözleme ihtiyacın var.')
   if(!draft.note.trim()){tell('Çıkarımını da yaz.');b.focus();return}
   ;(ui.journal??=[]).unshift({...draft,day:today(),i})
   delete drafts[i]
   recordActivity('Deney defteri · '+discoveryLabs[i][1])
   journalView()
  }
 }
 root.open=!!drafts[i]
 render()
}
const whyTasks=[
 ['Bir öğrenci, 50 N kapasiteli dinamometrenin sıfırdan sonuna kadar 10 eşit aralığı olduğunu görüyor. İbre sıfırdan sonra altıncı çizgide. Ölçülen kuvveti bul.',30,'N','50 ÷ 10 = 5 N bir aralığın değeridir. Altı aralık için 6 × 5 = 30 N olur.','Önce tek aralığın değerini nasıl bulduğumu, sonra aralık sayısını nasıl kullandığımı yazdım.'],
 ['Bir robot Dünya’da 240 N ağırlığındadır. Ay’da yer çekimi Dünya’dakinin yaklaşık altıda biridir. Robotun Ay’daki ağırlığını hesapla.',40,'N','Kütle değişmez. Ağırlık yer çekimine bağlıdır. 240 ÷ 6 = 40 N olur.','Ağırlığın yer çekimine bağlı olduğunu ve altıya neden böldüğümü açıkladım.'],
 ['Özdeş araçlar aynı hızla iki yatay pistte yola çıktı. Biri 11 metre, diğeri 4 metre sonra durdu. Durma mesafeleri farkını bul. Sürtünmenin hangi pistte daha fazla olduğunu açıkla.',7,'m','11 − 4 = 7 m. Diğer koşullar aynı olduğu için 4 metrede duran aracın pistinde sürtünme daha büyüktür.','Farkı nasıl bulduğumu ve kısa mesafeyle daha büyük sürtünme arasındaki ilişkiyi yazdım.']
]
function labWhy(i){
 const [q,value,unit,example,criterion]=whyTasks[i]
 const d=(ui.reasonDraft??={})[i]??={}
 popup.innerHTML=`<div class="row spread"><h2>Yöntemimi anlatıyorum</h2>${btn('close','Kapat')}</div><p>${q}</p>
 <form class="jbWhy"><div class="obPair"><label>Sonuç<input required type="text" inputmode="numeric" pattern="[0-9]+" maxlength="5" value="${escapeHtml(d.value||'')}"></label><label>Birim<select required><option value="">Seç</option>${['kg','m','N','s'].map(u=>'<option '+(u===d.unit?'selected':'')+'>'+u+'</option>').join('')}</select></label></div>
 <label>Nasıl buldun?<textarea rows="3" required maxlength="700">${escapeHtml(d.note||'')}</textarea></label>
 <p role="status"></p><button class="primary">Kontrol et</button></form>`
 const form=popup.querySelector('form'),[v,u,n]=form.elements
 form.oninput=()=>{Object.assign(d,{value:v.value,unit:u.value,note:n.value});persist()}
 form.onsubmit=e=>{
  e.preventDefault()
  if(!n.value.trim())return n.focus()
  const right=Number(v.value)===value,correctUnit=u.value===unit
  d.first??=[right,correctUnit]
  persist()
  if(!right||!correctUnit){
   form.querySelector('p').textContent=(right?'Değer doğru. ':'Değeri yeniden hesapla. ')+(correctUnit?'Birim doğru.':'Birimi gözden geçir.')
   return
  }
  form.innerHTML=`<b>Değer ve birim doğru · ${value} ${unit}</b><p>Senin açıklaman · ${escapeHtml(n.value)}</p><p>Örnek çözüm · ${example}</p><p>${criterion}</p><div class="jbActions"><button type="button" class="primary">Evet, açıkladım</button><button type="button" class="btn">Tekrar çalışacağım</button></div>`
  form.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{
   const solo=d.first.every(Boolean)&&!j
   ;(ui.reasons??=[]).unshift({i,first:d.first,day:today(),note:d.note,explained:!j})
   delete ui.reasonDraft[i]
   if(!solo)((ui.applyLog??={})[i]??={solved:0,solo:0}).supportAt=Date.now()
   recordActivity('Gerekçeli soru · '+discoveryLabs[i][1],solo)
   popup.close()
   journalView()
  })
 }
 if(!popup.open)popup.showModal()
}
