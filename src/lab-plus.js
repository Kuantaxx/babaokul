// Interactive benches. Settings are local to the open experiment, notes belong to this profile.
const labPlus=(()=>{
 const units=['Gökyüzündeki Komşularımız ve Biz','Kuvveti Tanıyalım','Canlıların Yapısına Yolculuk','Işığın Dünyası','Maddenin Doğası','Yaşamımızdaki Elektrik']
 const refs=[367,368,388,399,404,407]
 const benches={
  orbit:[1,'Güneş, Dünya ve Ay','28 gün geçince Dünya, Güneş’in çevresinde mi yoksa Ay, Dünya’nın çevresinde mi bir turu tamamlamış olur?','Kuzeyden bak. Dünya, Güneş’in çevresinde dolanır. Ay da Dünya’nın çevresinde dolanır. Dairesel modelde boyutlar ve mesafeler ölçekli değildir. Yörünge eğimleri, tutulmalar ve eksen hareketleri gösterilmez.',4],
  gravity:[2,'Gezegenlerde ağırlık','Aynı çantayı Dünya’dan Mars’a götürürsen kütlesi ve ağırlığı nasıl değişir?','Ağırlık çekim kuvvetidir. Bu modelde her kilogram için yaklaşık değerler kullanılır. Yazılı sorularında verilen yuvarlamaları kullan.',1],
  spring:[2,'Yaylı ölçer','Yükün ağırlığı değişmeden daha sert bir yay kullanırsan uzama nasıl değişir?','Yayın başlangıç boyu 5 cm. Ölçüm sınırı içinde her bölme 1 cm uzamayı gösterir.',0],
  track:[2,'Kızak parkuru','Aynı hızla başlayan kızaklar hangi zeminde daha uzağa gider?','Yatay pistlerde kızağı yavaşlatan kuvvet sürtünmedir. Modelde hava direncini hesaba katmıyoruz. Yavaşlamalar bu deney için seçilen örnek değerlerdir.',2],
  scope:[3,'Sanal mikroskop','Büyütmeyi artırınca aynı anda daha çok hücre görebilir misin?','Boyalı örneklerin temsili çizimleri. Bu renkler ve hücre sayıları örneğe göre değişir. Buradaki örnek, soğanın toprak altında kalan kısmından alındı. Bu hücrelerde kloroplast görülmez.',3],
  build:[3,'Hücre kur','Yaprak ve yanak hücresinde hangi yapılar ortaktır?','Görevi oku ve yapıyı seç. Renkler temsilidir. Burada hücrenin yalnızca bazı bölümleri gösterilir.',3],
  arm:[3,'Dirseğin içinde','Dirseğini bükerken üst kolunun önündeki kas nasıl değişir?','Ön kas turuncu, arka kas mavi gösterilir. Bükülürken ön kas kısalır. Dirseği etkin biçimde açarken arka kas kısalır. Bu şemada kemikler ve iki kas grubu basitleştirilerek gösterilmiştir.'],
  shadow:[4,'Gölge sahnesi','Opak cismi ışık kaynağına yaklaştırınca perdedeki tam gölgenin boyu nasıl değişir?','Noktasal ışık kaynağıyla perde arası 100 cm, cismin boyu 10 cm. Işık doğrusal yayılır. Noktalı çizgiler geometrik sınırları gösterir.'],
  heat:[5,'Karışım masası','60 °C’deki 100 g su ile 20 °C’deki 100 g suyu karıştırırsan son sıcaklık kaç derece olur?','Sıcaklıklar farklıysa sıcak sudan soğuk suya ısı aktarılır. Modelde çevre ve kap ile ısı alışverişi yoktur. İki sıvı da sudur.'],
  circuit:[6,'Işık devresi','Ampulün yanması için devrede neler bulunmalı?','Aynı tür pil ve ampuller seri bağlanıyor. Parlaklık gösterimi nitel bir karşılaştırmadır.']
 }
 const fmt=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:2})
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const round=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const box=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
 const path=(d,c='#cde7ff',w=3,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`
 const text=(x,y,t,n=18,c='#fff')=>`<text text-anchor="middle" x="${x}" y="${y}" font-size="${n}" font-weight="850" fill="${c}">${t}</text>`
 const tr=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`
 const field=many(95,i=>round(11+137*i%497,8+73*i%297,i%4===0?1.6:.8,'#c6e5ff'))
 const art=(label,body)=>`<svg viewBox="0 0 520 318" role="img" aria-label="${label}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
 const theme=['#2c417e','#016b76','#63409c','#125e92','#8e4732','#5d507a']
 const badges={
  orbit:round(27,46,15,'#ffc34c')+round(57,24,10,'#7dcffb')+round(69,15,4,'#fff')+'<ellipse cx="27" cy="46" rx="37" ry="14" transform="rotate(-38 27 46)" stroke="#fff" stroke-width="2" fill="none"/>',
  gravity:round(26,51,15,'#f5885c')+round(23,48,9,'#ffae68')+path('M53 11V47M43 38L53 48L63 38','#c3f6fe',5),
  spring:path('M40 14L27 22L53 30L27 38L53 46L40 53','#ffd875',4)+box(24,52,32,17,'#ff8757'),
  track:path('M11 57H59Q70 57 70 47M24 51V42M52 51V42','#d2f5ff',5)+box(19,23,39,24,'#ffbf56')+box(35,23,7,24,'#ffefbc',0),
  scope:path('M20 67H62M40 67Q80 45 47 25M20 51H44','#a9ddff',6)+path('M26 37L42 14','#ffc059',13),
  build:box(13,14,54,51,'#9aebae',11)+box(34,28,26,31,'#65cbef',8)+round(26,40,9,'#9165df')+box(32,18,17,6,'#259655'),
  arm:path('M25 15V59L61 36','#fff9dd',9)+path('M35 20Q50 34 33 51','#ff7558',10),
  shadow:path('M14 35L68 14V62Z','none',0,'#f7df84')+round(16,35,8,'#fff')+path('M44 28V46M67 19V57','#26364e',6),
  heat:box(27,9,16,55,'#e4f7ff',8)+round(35,58,13,'#fff')+round(35,58,9,'#ff6244')+path('M35 58V26','#ff6244',6)+path('M51 18h9M51 31h7M51 44h9','#fff'),
  circuit:round(40,31,20,'#ffce57')+round(34,25,7,'#fff6ba')+box(31,47,18,17,'#cfedff')+path('M33 54h14m-14 6h14','#356483',2)
 }
 function shelf(){
  const notes=(ui.benchNotes||[]).filter(t=>Object.hasOwn(benches,t.id))
  const list=Object.entries(benches).map(([id,[u,title,q]])=>{
   const pending=ui.benchDraft?.[id],done=notes.some(t=>t.id===id)
   return `<button data-act="labPlus:${id}"><svg viewBox="0 0 80 80" aria-hidden="true" style="background:${theme[u-1]}" stroke-linecap="round" stroke-linejoin="round">${badges[id]}</svg><span><b>${title}</b><small>${u}. ünite${pending?' · Devam et':done?' · Deftere eklendi':''}</small>${q}</span>${icon('arrow')}</button>`
  }).join('')
  show('lab',`<section class="benches">${btn("scienceBase","Fen yazılı oyunları","primary")}${btn("studioLab","Deney bahçesi")}${btn('learn',icon('back')+'Keşfet','link')}${pageHeading('flask','Deney istasyonları','Bir soru seç. Tahminini yaz, düzeneği değiştir ve gözlemlerini karşılaştır.',btn('labPlus:notes','Gözlem defterim')+btn('lab','Deney görevleri'))}<div class="benchList">${list}</div></section>`)
 }
 function notebook(){
  const notes=(ui.benchNotes||[]).filter(t=>Object.hasOwn(benches,t.id))
  const pages=notes.map(({id,guess,pair,note,day})=>`<article class="journalSheet"><small>${dateText(day)} · ${benches[id][1]}</small><h3>${benches[id][2]}</h3><p><b>Tahminim</b> · ${escapeHtml(guess)}</p>${pair.map((row,i)=>'<p><b>'+(i+1)+'. gözlem</b> · '+escapeHtml(row)+'</p>').join('')}<p><b>Sonucum</b> · ${escapeHtml(note)}</p></article>`).join('')
  show('lab',`<section class="benches narrow">${btn('labPlus',icon('back')+'İstasyonlar','link')}${pageHeading('write','Gözlem defterim','',pages?'<button class="btn" data-print-bench>Yazdır</button>':'')}${pages||'<p>Bir deneyin sonucunu kaydettiğinde bu defterde bulacaksın.</p>'}${btn('journal','Diğer deney notlarım')}</section>`)
  if(pages)main.querySelector('[data-print-bench]').onclick=()=>{
   $('#paper').innerHTML='<h1>Gözlem defterim</h1>'+pages
   document.fonts.ready.then(()=>window.print())
  }
 }
 const options=(key,label,values)=>`<fieldset><legend>${label}</legend>${values.map((s,i)=>`<button data-option="${key}" data-index="${i}">${s}</button>`).join('')}</fieldset>`
 const slider=(key,label,low,high,value,unit='',step=1)=>`<label>${label} <output></output><input type="range" min="${low}" max="${high}" step="${step}" value="${value}" data-unit="${unit}" data-range="${key}"></label>`
 const setups={
  orbit:slider('day','Geçen gün',0,366,0,'',.25)+options('view','Bakış',['Üstten','Eğik'])+options('rate','Hız',['1 gün/sn','10 gün/sn','30 gün/sn'])+'<button class="btn" data-run>Oynat</button>',
  gravity:slider('kg','Kütle',1,30,10,'kg')+options('world','Gök cismi',['Dünya','Ay','Mars','Venüs']),
  spring:slider('load','Asılan yükün ağırlığı',0,20,8,'N')+options('spring','Yay sertliği',['2 N/cm','4 N/cm']),
  track:slider('speed','İlk hız',1,6,4,'m/s')+'<button data-run class="btn">Kızakları bırak</button>',
  scope:options('sample','Örnek',['Soğan zarı','Yanak içi'])+options('zoom','Büyütme',['100×','200×','400×'])+slider('focus','Odak',0,100,28),
  build:options('type','Örnek',['Yaprak','Yanak içi'])+'<div class="benchParts"></div><button class="btn" data-reset>Yeniden kur</button>',
  arm:slider('bend','Dirsek bükülmesi',0,120,65,'°')+slider('turn','Bakış açısı',-65,65,15,'°'),
  shadow:slider('dist','Kaynak ile cisim arası',25,80,45,'cm',5)+options('material','Cisim',['Opak','Yarı saydam','Saydam']),
  heat:slider('a','Birinci su',10,80,60,'°C',5)+slider('b','İkinci su',10,80,20,'°C',5)+options('ratio','Su miktarları',['100 g + 100 g','200 g + 100 g','100 g + 200 g'])+'<button class="btn" data-run>Karıştır</button>',
  circuit:options('cells','Pil sayısı',['0','1','2'])+options('bulbs','Ampul sayısı',['1','2'])+options('wire','Kablo',['Bağla','Çıkar'])+options('closed','Anahtar',['Aç','Kapat'])
 }
 function experiment(id){
  const [u,title,question,reason,other]=benches[id]
  const drafts=ui.benchDraft??={},draft=drafts[id]||{guess:'',pair:[],note:''}
  const reference=link('https://tymm.meb.gov.tr/fen-bilimleri-dersi/unite/'+refs[u-1],'MEB · '+units[u-1])+(id==='gravity'?' · '+link('https://nssdc.gsfc.nasa.gov/planetary/factsheet/index.html','NASA · Çekim değerleri'):id==='orbit'?' · '+link('https://eclipse.gsfc.nasa.gov/help/moonorbit.html','NASA · Ay’ın yörüngesi'):id==='arm'?' · '+link('https://openstax.org/books/anatomy-and-physiology/pages/11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems','OpenStax · Kaslar'):'')
  show('lab',`<section class="benches">${btn("studioLab","Deney bahçesi")}${btn('labPlus',icon('back')+'İstasyonlar','link')}
   <div class="benchTitle">${clubPortrait('flask')}<div><small>${u}. ünite · ${units[u-1]}</small><h1>${title}</h1></div></div>
   <label class="benchQuestion">${question}<input maxlength="320" placeholder="Tahminim…" aria-label="Tahminim" value="${escapeHtml(draft.guess)}"></label>
   <div class="benchDesk"><div><div class="benchScene"></div><p class="benchReading" role="status"></p></div>
    <div class="benchTools">${setups[id]}</div></div>
   <div class="benchRecord"><h2>Gözlemlerim</h2><div data-observations></div>
    <div class="row"><button class="btn" data-observe>Gözlem ekle</button><button class="link" data-undo>Son kaydı kaldır</button></div>
    <label>İki gözlemini karşılaştır. Nasıl bir sonuca vardın?<textarea maxlength="720" rows="2">${escapeHtml(draft.note)}</textarea></label>
    <p role="alert"></p><div class="row"><button class="primary" data-save>Deftere kaydet</button>${btn('labPlus:notes','Gözlem defterim','link')}</div></div>
   <details><summary>Modeli nasıl okuyayım?</summary><p>${reason}</p>${reference}</details>${other===undefined?'':btn('lab:'+other,discoveryLabs[other][1]+' görevlerine geç '+icon('arrow'))}</section>`)
  const root=main.querySelector('.benches'),el=sel=>root.querySelector(sel)
  const scene=el('.benchScene'),reading=el('.benchReading')
  const s={cells:1,step:0},guess=el('.benchQuestion input'),note=el('textarea'),warn=el('[role=alert]')
  let frame,shot,cleanup,armView
  const stop=()=>{cancelAnimationFrame(frame);frame=null}
  releaseScience=()=>{stop();cleanup?.()}
  root.querySelectorAll('[data-option]').forEach(b=>s[b.dataset.option]??=0)
  root.querySelectorAll('[data-range]').forEach(r=>s[r.dataset.range]=+r.value)
  function remember(){
   Object.assign(draft,{guess:guess.value,note:note.value})
   drafts[id]=draft;persist()
  }
  function observations(){
   guess.readOnly=draft.pair.length>0
   el('[data-observations]').innerHTML=draft.pair.map((r,i)=>`<p>${i+1}. ${escapeHtml(r)}</p>`).join('')
   el('[data-undo]').hidden=!draft.pair.length
   el('[data-observe]').disabled=draft.pair.length===2
  }
  el('[data-observe]').onclick=()=>{
   warn.textContent=''
   if(!guess.value.trim()){warn.textContent='Önce tahminini yaz.';guess.focus();return}
   if(frame){warn.textContent='Önce hareketi durdur veya tamamlanmasını bekle.';return}
   if(!shot){warn.textContent='Önce deneyi tamamla.';return}
   if(draft.pair.includes(shot)){warn.textContent='Farklı bir ayarla tekrar dene.';return}
   draft.pair.push(shot);remember();observations()
   if(draft.pair.length===1)warn.textContent='Şimdi bir ayarı değiştirip yeniden dene.'
  }
  el('[data-undo]').onclick=()=>{draft.pair.pop();remember();observations();warn.textContent=''}
  el('[data-save]').onclick=()=>{
   if(draft.pair.length!==2){warn.textContent='Önce iki farklı gözlem ekle.';return}
   if(!note.value.trim()){warn.textContent='Sonucunu da yaz.';note.focus();return}
   ;(ui.benchNotes??=[]).unshift({...draft,id,day:today()})
   delete drafts[id]
   recordActivity('Deney · '+title)
   notebook()
  }
  note.oninput=guess.oninput=remember
  observations()
  function update(){
   root.querySelectorAll('[data-option]').forEach(b=>b.setAttribute('aria-pressed',s[b.dataset.option]===+b.dataset.index))
   root.querySelectorAll('[data-range]').forEach(r=>{
    r.value=s[r.dataset.range]
    r.previousElementSibling.textContent=fmt(+r.value)+' '+r.dataset.unit
   })
   const b=el('[data-run]')
   if(id==='arm'){
    armView??=armModel(scene,fn=>cleanup=fn)
    armView(s)
    shot=s.bend+'° bükülme. '+(s.bend===0?'Kol düz.':'Öndeki kas, düz konuma göre daha kısa ve kalın.')
   }else{
    const [image,caption,ready=true]=render(id,s)
    scene.innerHTML=art(caption,image)
    shot=ready?caption:null
    if(id==='build')parts()
    if(id==='orbit')b.textContent=frame?'Duraklat':'Oynat'
    if(id==='track')b.textContent=frame?'Durdur':'Kızakları bırak'
    if(id==='heat')b.textContent=s.mixed?'Ayır':'Karıştır'
    if(!frame&&reading.textContent!==caption)reading.textContent=caption
   }
   if(id==='arm')reading.textContent=shot
  }
  function change(){
   stop();s.mixed=false;s.t=0;s.step=0;warn.textContent=''
   update()
  }
  root.querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{s[b.dataset.option]=+b.dataset.index;change()})
  root.querySelectorAll('[data-range]').forEach(r=>r.oninput=()=>{s[r.dataset.range]=+r.value;change()})
  if(el('[data-reset]'))el('[data-reset]').onclick=change
  function parts(){
   const holder=el('.benchParts'),items=partsFor(s.type)
   holder.innerHTML=s.step===items.length?'':items.filter((_,i)=>i>=s.step).sort((a,b)=>a[0].localeCompare(b[0],'tr')).map(item=>`<button class="btn">${item[0]}</button>`).join('')
   holder.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    if(b.textContent!==items[s.step][0]){reading.textContent='Yeniden düşün. '+items[s.step][1];return}
    s.step++;update();holder.querySelector('button')?.focus({preventScroll:true})
   })
  }
  const run=el('[data-run]')
  if(run)run.onclick=()=>{
   if(id==='heat'){s.mixed=!s.mixed;update();return}
   if(frame){stop();update();return}
   if(s.day>=366)s.day=0
   let last=performance.now(),elapsed=0
   const start=s.day
   function tick(now){
    elapsed+=(now-last)/1000;last=now
    if(id==='orbit'){
     const next=Math.min(366,start+Math.round(elapsed*[1,10,30][s.rate]*4)/4)
     if(next===s.day&&frame){frame=requestAnimationFrame(tick);return}
     s.day=next
    }
    else s.t=elapsed
    frame=(id==='orbit'?s.day<366:s.t<s.speed)?requestAnimationFrame(tick):null
    update()
   }
   tick(last)
  }
  update()
  if(id==='orbit')Promise.all(['moon','earth'].map(async name=>{
   if(lunarImageCache[name])return
   const img=new Image()
   img.src=labTextures[name]
   await img.decode()
   if(!root.isConnected)return
   const canvas=document.createElement('canvas')
   canvas.width=img.naturalWidth;canvas.height=img.naturalHeight
   const ctx=canvas.getContext('2d')
   ctx.drawImage(img,0,0)
   lunarImageCache[name]=ctx.getImageData(0,0,canvas.width,canvas.height)
  })).then(()=>{if(root.isConnected)update()},()=>{})
 }

 // The orbital plane is projected orthographically. z orders bodies from back to front.
 const orbCache={}
 function disk(name,light,tilt){
  const key=name+tilt+Boolean(lunarImageCache[name])
  const globe=orbCache[key]??=projectedGlobe(name,112,!tilt)
  return globe(light.x,light.z,light.y).toDataURL()
 }
 function orbit(s){
  const tilt=s.view?.81:0,year=s.day/365.256,month=s.day/27.322
  const point=(r,t)=>new Cell3.Vector3(r*Math.cos(t*Math.PI*2),r*Math.sin(t*Math.PI*2),0).applyAxisAngle(new Cell3.Vector3(1,0,0),tilt)
  const earth=point(133,year),moon=point(48,month+.5).add(earth)
  const ring=(r,c)=>`<ellipse rx="${r}" ry="${r*Math.cos(tilt)}" stroke="${c}" stroke-width="1.7" opacity=".85" stroke-dasharray="3 5" fill="none"/>`
  const light=earth.clone().normalize().multiplyScalar(-1)
  const body=(pos,key,r)=>tr(pos.x,-pos.y,`<image href="${disk(key,light,tilt)}" x="${-r}" y="${-r}" width="${2*r}" height="${2*r}"/>`)
  const objects=[[0,round(0,0,54,'#ffc04019')+round(0,0,45,'#ffee8733')+round(0,0,36,'#ff932e')+round(-2,-2,33,'#ffcf41')+round(-7,-7,24,'#ffe773')+text(0,6,'Güneş',15,'#8a3906')],[earth.z,body(earth,'earth',19,'Dünya')],[moon.z,body(moon,'moon',10,'Ay')]]
  const graphic=tr(260,159,`<g transform="scale(.79)">${ring(133,'#91beeb')}${tr(earth.x,-earth.y,ring(48,'#ffd761'))}${objects.sort(([a],[b])=>a-b).map(o=>o[1]).join('')}</g>`)
  const day=fmt(s.day)
  return [field+graphic+text(54,33,day+' gün',17,'#ffde80')+round(415,23,8,'#60b8ff')+text(465,29,'Dünya',18)+round(415,50,5,'#eee')+text(465,56,'Ay',18),day+' gün geçti. Dünya Güneş çevresinde '+fmt(year)+' tur, Ay Dünya çevresinde '+fmt(month)+' tur ilerledi.']
 }
 function render(id,s){
  switch(id){
  case 'orbit':return orbit(s)
  case 'gravity':{
   const world=['Dünya','Ay','Mars','Venüs'][s.world],g=[9.8,1.6,3.7,8.9][s.world]
   const color=['#299cd4','#b6beca','#d5693d','#d49e55'][s.world]
   const arrow=s.kg*g*.48,tip=Math.min(5,arrow*.5)
   const planet=round(260,681,430,color)+many(16,i=>{
    const x=17+i*32
    return `<ellipse cx="${x}" cy="${704-Math.sqrt(430**2-(x-260)**2)}" rx="${8+i%4*4}" ry="6" fill="#12284436"/>`
   })
   const bag=tr(260,143,path('M-19-48Q0-75 19-48','#fdce65',10)+box(-54,-48,108,99,'#c35435',21)+box(-54,-51,102,95,'#ff8a4f',20)+box(-43,-4,82,37,'#ffd376',8)+path('M-30 6H28M16 6V14','#9a4929',3)+text(-1,-19,s.kg+' kg',20,'#572016'))
   return [field+planet+bag+text(260,44,world,26)+text(260,228,'≈ '+fmt(s.kg*g)+' N',24,'#ffdc73')+text(260,294,fmt(g)+' N/kg',20,'#0d223b')+
    path(`M367 140v${arrow}m-${tip} -${tip} ${tip} ${tip} ${tip} -${tip}`,'#ffe576',4)+text(428,129,'Ağırlık',18,'#ffe576'),
    world+' · Kütle '+s.kg+' kg. Ağırlık yaklaşık '+fmt(s.kg*g)+' N.']
  }
  case 'spring':{
   const k=[2,4][s.spring],stretch=s.load/k,y=27+14*(5+stretch)
   const coil='M225 27'+many(12,()=>`q-31 0 -18 ${(y-27)/48}l36 ${(y-27)/24}q13 ${(y-27)/48} -18 ${(y-27)/48}`)
   const labels=many(16,i=>path('M299 '+(27+14*i)+'h'+(i%5?12:22),'#143b61',2)+(i%5?'':text(351,33+14*i,i,17,'#123351')))
   return [path('M132 26H299','#66dacc',8)+box(299,17,76,233,'#e4f6ff',6)+labels+text(338,276,'cm')+
    path(coil,'#bd7029',5)+path(coil,'#ffe195',2.5)+path('M225 '+y+'H299','#ff6750',3)+text(117,y+6,fmt(5+stretch)+' cm',22,'#ffde88')+
    (s.load?path('M225 '+y+'v12')+box(185,y+10,80,37,'#ff9b53',9)+text(225,y+35,s.load+' N',20,'#242743'):''),
    'Yay sertliği '+k+' N/cm, '+s.load+' N yük. Uzama '+fmt(stretch)+' cm, toplam boy '+fmt(5+stretch)+' cm.']
  }
  case 'track':{
   const t=s.t||0,done=t>=s.speed,measure=[]
   const tracks=['Buz','Tahta','Halı','Kum'].map((name,i)=>{
    const a=[1,2,4,5][i],dt=Math.min(t,s.speed/a)
    const x=s.speed*dt-a*dt*dt/2
    measure.push(name+' '+fmt(x)+' m')
    const track=box(0,0,520,11,['#50d4ff','#d3894b','#a786dd','#fccb78'][i],0)+many(23,j=>path('M'+(j*23)+' 7'+['l9-4','h15','l4-4 4 4 4-4','h.25'][i],'#fff9',2))
    const rider=tr(50+22*x,-7,path('M-19 3H13Q23 3 23-5','#fff',4)+box(-16,-18,32,18,'#f7864a',4)+box(-4,-18,8,18,'#ffe468',1))
    return tr(0,61+i*75,track+rider+text(50,-34,name,19)+text(450,-34,fmt(x)+' m',18,'#ffe192'))
   }).join('')
   return [tracks,done?s.speed+' m/s ile durma yolları · '+measure.join(', '):t?'Kızaklar yolda…':'Özdeş kızakları aynı hızla bırak.',done]
  }
  case 'scope':{
   const plant=s.sample===0,z=2**s.zoom,perfect=Math.abs(s.focus-65)<=7
   const sample=many(72,i=>{
    const x=(i%8-4)*47+(Math.floor(i/8)%2?22:0),y=(Math.floor(i/8)-4)*37
    const nucleus=round(8+i%6,20,4,'#68478c')+round(9+i%6,19,1.5,'#c090d7')
    return tr(x,y,(plant?box(0,0,46,36,'#ffe0b8',5):path('M2 12Q10-3 30 5T39 27Q32 36 13 33T2 12','#7c7aab',1,'#e2d5ff'))+nucleus)
   })
   const lens='<defs><clipPath id="lpLens"><circle cx="260" cy="159" r="134"/></clipPath></defs>'+round(260,159,146,'#68dad5')+round(260,159,140,'#122a48')+round(260,159,134,plant?'#aa7145':'#f3f6ff')+
    `<g clip-path="url(#lpLens)"><g style="filter:blur(${Math.max(0,Math.abs(s.focus-65)-7)*.11}px)">${tr(260,159,`<g transform="scale(${z}) translate(-13 -18)">${sample}</g>`)}</g></g>`
   return [lens+text(60,40,100*z+'×',24), (plant?'Soğan zarı':'Yanak içi')+' · '+100*z+'×. '+(perfect?(plant?'Hücreler bitişik ve köşeli.':'Örneklerin dış sınırları düzensiz.'):s.focus<65?'Netleştirmek için odağı artır.':'Netleştirmek için odağı azalt.'),perfect]
  }
  case 'build':{
   const items=partsFor(s.type),done=s.step===items.length
   const base=box(86,26,348,266,'#c5e4fa33',40)
   const parts=items.slice(0,s.step).map(o=>o[2]).join('')
   return [(s.step?'':base)+parts+text(260,308,s.type?'Yanak içi':'Yaprak',16),done?((s.type?'Yanak içi':'Yaprak')+' modeli · '+items.map(o=>o[0]).join(', ')):items[s.step][1],done]
  }
  case 'shadow':{
   const x=55+4*s.dist,r=2000/s.dist
   const cast=`<g opacity=".24">${path(`M55 159L455 ${159-r}v${2*r}Z`,'none',0,'#ffe672')}</g>`
   const obj=path(`M${x} 139V179`,['#163760','#87a9b3','#ccfaff'][s.material],8)
   return [box(55,14,402,292,'#fde8a5',2)+cast+
    `<g stroke-dasharray="6 5">${path(`M455 ${159-r}L55 159L455 ${159+r}`,'#855611',2)}</g>`+
    `<g opacity="${[1,.48,0][s.material]}">${path(`M${x} 139L455 ${159-r}v${2*r}L${x} 179Z`,'none',0,'#334765')}</g>`+
    box(448,14,13,292,'#fff',2)+box(448,159-r,13,2*r,['#081a39','#9ba6b9','#fff'][s.material],0)+obj+
    round(55,159,10,'#e68500')+round(55,159,5,'#fff')+text(121,48,'Işık kaynağı',16,'#5e3c1d')+text(416,48,'Perde',17,'#5e3c1d')+text(x,274,s.dist+' cm',18,'#5e3c1d'),
    ['Opak','Yarı saydam','Saydam'][s.material]+' cisim, '+s.dist+' cm uzaklıkta (ışık kaynağından ölçüldü). '+['Tam gölge boyu '+fmt(1000/s.dist)+' cm.','Dağınık ışık alan bölge yarı koyu gösterildi.','İdeal saydam cisimde gölge görünmüyor.'][s.material]]
  }
  case 'heat':{
   const a=s.ratio===1?200:100,b=s.ratio===2?200:100,temp=(s.a*a+s.b*b)/(a+b)
   const cup=(x,t,m)=>tr(x,238,
    box(-59,-200,118,200,'#d5f6ff',12)+box(-54,-5-m*.62,108,m*.62,`hsl(${206-(t-10)*2.8} 82% 59%)`,5)+
    many(6,i=>path('M-59 '+(-5-(i+1)*31)+'h'+(i%2?22:12),'#17466c',2))+
    box(-45,-127,90,38,'#0e2d4be6',9)+text(0,-101,fmt(t)+' °C',19)+text(0,33,m+' g',21))
   return [s.mixed?cup(260,temp,a+b):cup(144,s.a,a)+text(260,152,'+',32)+cup(376,s.b,b),
    a+' g su '+s.a+' °C, '+b+' g su '+s.b+' °C. '+(s.mixed?'Son sıcaklık '+fmt(temp)+' °C.':'Sonucu görmek için karıştır.'),s.mixed]
  }
  case 'circuit':{
   const on=s.closed&&s.cells&&!s.wire,n=s.bulbs+1
   const brightness=s.cells===n?1:s.cells<n?0:2
   const wires=path('M'+(260-27*(s.cells||2))+' 255H74'+(s.wire?'V190M74 120':'')+'V75H440V255H413M359 255H'+(260+27*(s.cells||2)),'#70dad1',7)+
    path('M359 255L413 '+(s.closed?255:220),'#ffe087',7)+round(359,255,7,'#ffa646')+round(413,255,7,'#ffa646')
   const cells=s.cells?many(s.cells,i=>tr(260+(i-(s.cells-1)/2)*54,255,box(-27,-16,54,32,'#fe9350',4)+box(-27,-16,23,32,'#086966',4)+text(-16,5,'–')+text(14,6,'+',18,'#442719'))):''
   const bulbs=many(n,i=>tr(260+(i-(n-1)/2)*160,75,
    (on?round(0,0,[40,50,57][brightness],'#ffde5f48')+round(0,0,[44,58,72][brightness],'#ffda5729'):'')+round(0,0,36,'#b4e4ff')+round(0,0,33,on?['#b79050','#ffcf33','#fff9ad'][brightness]:'#163e62')+path('M-36 0H-16L-10-9L-3 9L5-9L13 0H36',on?'#734211':'#90c8f1',3)))
   return [wires+cells+bulbs+text(260,169,on?'Devre tamamlandı':'Devre açık',21),
    s.cells+' pil, '+n+' ampul, kablo '+(s.wire?'kopuk':'bağlı')+', anahtar '+(s.closed?'kapalı':'açık')+'. '+(on?'Ampul başına parlaklık '+(['düşük.','orta.','yüksek.'][brightness]):'Işık yok.')]
  }
  }
 }

 function partsFor(cheek){
  const outline='M113 91Q159 16 260 34Q378 12 416 127Q434 216 337 259Q221 294 136 236Q69 187 113 91Z'
  const shape=c=>cheek?path(outline,'none',0,c):box(101,37,318,230,c,24)
  const nucleus=tr(cheek?245:166,144,round(0,0,35,'#664097')+round(-1,-2,31,'#b38ae4')+round(5,6,13,'#7949b2')+path('M-22-6Q-21-18-8-22','#eedcff',6))
  const mitochondria=[[188,215,18],[310,70,-14],[368,207,-31]].map(([x,y,a])=>tr(x,y,
   '<g transform="rotate('+a+')">'+box(-22,-10,44,20,'#da6325',10)+box(-20,-8,40,16,'#ffd079',8)+path('M-14 1l5-6 5 10 6-10 6 10 6-7','#ba4723',2)+'</g>')).join('')
  const chloro=[[145,75],[236,67],[272,237],[381,111]].map(([x,y])=>tr(x,y,
   box(-23,-11,46,22,'#177648',11)+box(-20,-9,40,18,'#9ee262',9)+many(4,i=>path('M'+(i*8-12)+'-5v10','#288f3b',4)))).join('')
  return [
   ...cheek?[]:[['Hücre duvarı','Hücre zarının dışındaki kalın destek katmanını yerleştir.',box(84,20,352,264,'#3aaa77',38)+box(94,30,332,244,'#c4f796',30)]],
   ['Hücre zarı','Maddelerin giriş ve çıkışını düzenleyen ince sınırı yerleştir.',shape('#276b96')],
   ['Sitoplazma','Organelleri çevreleyen, birçok yaşamsal olayın gerçekleştiği bölümü ekle.',tr(260,152,'<g transform="scale(.969 .96) translate(-260 -152)">'+shape(cheek?'#ffd9c2':'#dff9c4')+'</g>')],
   ['Çekirdek','Kalıtsal bilgiyi taşıyan ve hücrenin faaliyetlerini yöneten yapıyı seç.',nucleus],
   ['Mitokondri','Besinlerden hücrenin kullanabileceği enerjinin elde edilmesinde görevli organeli ekle.',mitochondria],
   ...cheek?[]:[['Koful','Bu yaprak hücresinde su ve çeşitli maddeleri depolayan büyük merkezî yapıyı yerleştir.',box(210,90,140,125,'#3582b0',28)+box(213,93,134,119,'#90def3',26)+path('M224 119Q226 104 240 104H284','#dcffff',7)],
    ['Kloroplast','Fotosentez yapan yeşil organelleri ekle.',chloro]]
  ]
 }
 // Distinct elbow and wrist pivots. Rotate the whole rig only for a different view.
 function armModel(host,setCleanup){
  const T=Cell3,canvas=document.createElement('canvas')
  const target=new T.Scene(),model=new T.Group(),forearm=new T.Group()
  const camera=new T.OrthographicCamera(-260,260,159,-159,1,1200)
  camera.position.z=650
  let renderer
  try{
   const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
   if(context)renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
  }catch{}
  const ivory='#ffe7be',red='#ff6647',blue='#45c4f5'
  const key=text(99,39,'Ön kas',20,red)+text(99,69,'Arka kas',20,blue)
  const desc='Dirsek hareketi. Ön kas turuncu, arka kas mavi gösteriliyor.'
  if(!renderer)return s=>{
   const a=s.bend*Math.PI/180,projection=Math.cos(s.turn*Math.PI/180),u=s.bend/120
   const bone=(x,y,dx,dy)=>path('M'+x+' '+y+'l'+dx+' '+dy,ivory,13)+round(x,y,11,ivory)+round(x+dx,y+dy,11,ivory)
   const arm=bone(0,0,0,-115)+bone(0,0,113*Math.sin(a),113*Math.cos(a))+
    path('M2-109Q'+(26+26*u)+' -60 12 '+(-4-20*u),red,15+8*u)+path('M-3-112Q-42-63 -6 2',blue,20-8*u)
   host.innerHTML=art(desc,key+tr(233,159,'<g transform="scale('+projection+' 1)">'+arm+'</g>'))
  }
  renderer.setSize(1040,636,false)
  canvas.setAttribute('role','img')
  canvas.setAttribute('aria-label',desc)
  host.innerHTML=art(desc,key)
  host.prepend(canvas)
  const sun=new T.DirectionalLight(0xfff0d8,2.4)
  sun.position.set(-5,6,8)
  const rim=new T.DirectionalLight(0x99c8ff,2.0)
  rim.position.set(2,8,-4)
  target.add(model,sun,rim,new T.HemisphereLight(0xffffff,0x8a96b4,1.6))
  model.position.x=-27;model.add(forearm)
  const geometry=new T.SphereGeometry(1,32,24),materials={}
  const ball=(parent,color,x,y,z,w,h,d=w)=>{
   const material=materials[color]??=new T.MeshStandardMaterial({color,roughness:.49})
   const body=new T.Mesh(geometry,material)
   body.position.set(x,y,z);body.scale.set(w,h,d)
   parent.add(body)
   return body
  }
  ball(model,ivory,0,60,0,8,65)
  ball(model,ivory,0,116,0,17,15)
  ball(model,ivory,0,0,0,13,13,17)
  for(const side of [-1,1]){
   ball(forearm,ivory,side*4,-54,side*6,5,59)
   ball(forearm,ivory,side*4,-105,side*6,8,10)
  }
  const biceps=ball(model,red,18,58,0,12,46)
  const triceps=ball(model,blue,-18,58,0,13,47)
  const tendonColor='#efe2cf'
  const frontTendon=ball(model,tendonColor,0,0,0,2,1)
  ball(model,tendonColor,14,107,0,3,12).rotation.z=.44
  ball(model,tendonColor,-14,107,0,3,12).rotation.z=-.46
  ball(model,tendonColor,-15,9,0,3,18).rotation.z=.32
  setCleanup(()=>{
   geometry.dispose()
   Object.values(materials).forEach(m=>m.dispose())
   renderer.dispose();renderer.forceContextLoss()
  })
  return s=>{
   const a=s.bend*Math.PI/180,u=s.bend/120
   model.rotation.y=s.turn*Math.PI/180
   forearm.rotation.z=a
   const h=45-13*u
   biceps.position.set(21+6*u,104-h,0)
   biceps.scale.set(13+4*u,h,13+4*u)
   triceps.scale.set(14-3*u,44+9*u,14-3*u)
   const x=20*Math.sin(a)+5*Math.cos(a),y=-20*Math.cos(a)+5*Math.sin(a)
   const dx=biceps.position.x-x,dy=111-2*h-y
   frontTendon.position.set(x+dx/2,y+dy/2,3)
   frontTendon.scale.y=Math.hypot(dx,dy)/2+2
   frontTendon.rotation.z=-Math.atan2(dx,dy)
   renderer.render(target,camera)
  }
 }
 return (id='')=>{
  if(id==='notes')notebook()
  else if(Object.hasOwn(benches,id))experiment(id)
  else shelf()
 }
})()
