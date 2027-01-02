// Sidereal periods in Earth years, rounded from JPL planetary physical parameters.
// Circular coplanar orbits with illustrative initial angles and compressed distances.
const skyBodies=[
 ['Merkür',.24085,5,'#c1b2a4'],['Venüs',.6152,8,'#efb651'],['Dünya',1,9,'#39abee'],['Mars',1.8808,7,'#e16442'],
 ['Jüpiter',11.8626,18,'#e9ac74'],['Satürn',29.4475,15,'#ecd291'],['Uranüs',84.0168,11,'#71ddd8'],['Neptün',164.79,10,'#4673ef']
]
function orbitPosition(i,day){
 const theta=i*2.4+2*Math.PI*day/(365.256*skyBodies[i][1]),radius=54+i*32
 return [radius*Math.cos(theta),radius*Math.sin(theta)]
}
function orbitStudio(host){
 const T=Cell3,canvas=document.createElement('canvas')
 let renderer
 try{
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(context)renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 }catch{}
 if(!renderer)return (day,tilt)=>{
  const y=Math.cos(tilt)
  host.innerHTML=`<svg viewBox="-310 -300 620 600" class="studioScene" role="img" aria-label="Güneş ve sekiz gezegen">${skyBodies.map((v,i)=>`<ellipse rx="${54+i*32}" ry="${(54+i*32)*y}" stroke="#497490" fill="none"/>`).join('')}<circle r="30" fill="#ffce5d"/>${skyBodies.map(([name,,r,col],i)=>{
   const [x,z]=orbitPosition(i,day)
   return `<circle cx="${x}" cy="${-z*y}" r="${r}" fill="${col}"><title>${name}</title></circle>`
  }).join('')}</svg>`
 }
 const scene=new T.Scene(),group=new T.Group(),camera=new T.OrthographicCamera(-305,305,280,-280,1,1800)
 camera.position.z=900
 scene.add(group,new T.HemisphereLight(0xffffff,0x52638c,1.6))
 const light=new T.PointLight('#fff5de',2.1,0,0)
 scene.add(light)
 const sphere=new T.SphereGeometry(1,42,32)
 const meshes=[]
 function mesh(geo,mat,parent=group){
  const m=new T.Mesh(geo,mat)
  parent.add(m);meshes.push(m);return m
 }
 function ring(r,color,w,parent){
  const points=Array.from({length:90},(_,i)=>new T.Vector3(r*Math.cos(i*Math.PI/45),r*Math.sin(i*Math.PI/45),0))
  return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points,true),100,w,6,true),new T.MeshBasicMaterial({color}),parent)
 }
 const star=mesh(sphere,new T.MeshBasicMaterial({color:'#ffcd53'}))
 star.scale.setScalar(29)
 const planets=skyBodies.map(([name,,radius,color],i)=>{
  ring(54+i*32,'#42627f',.46)
  const m=mesh(sphere,new T.MeshStandardMaterial({color,roughness:.68}))
  m.scale.setScalar(radius)
  if(i===5){const r=ring(1.43,'#ffdca2',.105,m);r.rotation.x=1.17;r.rotation.z=.3}
  return m
 })
 renderer.setSize(1100,1010,false)
 canvas.setAttribute('aria-label','Üç boyutlu Güneş sistemi')
 canvas.setAttribute('role','img')
 canvas.className='studioScene'
 host.append(canvas)
 studioCleanup=()=>{
  for(const m of meshes){if(m.geometry!==sphere)m.geometry.dispose();m.material.dispose()}
  sphere.dispose();renderer.dispose()
 }
 return (day,tilt)=>{
  planets.forEach((m,i)=>{const [x,y]=orbitPosition(i,day);m.position.set(x,y,0)})
  group.rotation.x=tilt
  renderer.render(scene,camera)
 }
}
function studioLab(mode=0){
 const modes=['Güneş sistemi','Suyun hâlleri','Fasulye günlüğü','Dönüşüm şehri','Devreyi onar','Vücudun katmanları']
 const questions=['Bir Dünya yılı geçince hangi gezegen Güneş çevresinde en fazla tur atmış olur?','Madde kaybı olmadan buz eriyip su buharına dönüştüğünde su moleküllerinin sayısı değişir mi?','Başlangıçta benzer iki fidenin yalnızca birinde ışık süresini veya su miktarını değiştirirsen ne gözlemlersin?','Atık oluşumunu önlemek ve kalan atıkları ayırmak, karışık atık miktarını nasıl etkiler?','Bu devrede ampulün yanması için hangi koşullar birlikte sağlanmalı?','Dirseğinde hangi yapılar bir araya gelir? Kolunu bükerken bunlar nasıl birlikte çalışır?']
 studioShell('Deney bahçesi','Tahmin et, değiştir, gözle ve kendi sözlerinle açıkla.',`${btn('scienceBase',clubPortrait('flask')+'Bilim üssü · Yazılı oyunları','pathLink')}<div class="studioTiles">${modes.map((name,i)=>`<button aria-pressed="${mode===i}" data-bench="${i}">${name}</button>`).join('')}</div>
 <section class="panel"><h2>${modes[mode]}</h2><p>${questions[mode]}</p>
 <label>Tahminim<input maxlength="230" id="labBefore"></label>
 <div id="newStage"></div><div id="newControls"></div><p class="studyHint" id="newObservation" role="status"></p>
 <label>Neden böyle oldu?<textarea rows="2" maxlength="420" id="labAfter"></textarea></label>
 <button class="primary" id="labKeep">Gözlemimi kaydet</button><div id="newRecord"></div></section>
 <h2>Diğer deneyler</h2><div class="studioTiles">${[['labPlus:arm','Kas ve iskelet'],['labPlus:scope','Sanal mikroskop'],['labPlus:track','Sürtünme pistleri'],['labPlus:gravity','Kütle ve ağırlık'],['lab:3','3B hücre'],['lab:4','Ay’ın evreleri'],['labPlus:circuit','Pil ve ampuller'],['labPlus:heat','Karışım masası']].map(([a,t])=>btn(a,t)).join('')}</div>`,'studioLab')
 main.querySelectorAll('[data-bench]').forEach(b=>b.onclick=()=>studioLab(+b.dataset.bench))
 const scene=$('#newStage'),controls=$('#newControls'),note=$('#newObservation')
 const draw=content=>scene.innerHTML=`<svg role="img" aria-label="${modes[mode]}" viewBox="0 0 520 268" class="studioScene">${content}</svg>`
 const range=(id,name,lo,hi,v)=>`<label>${name} <output></output><br><input type="range" id="${id}" min="${lo}" max="${hi}" value="${v}"></label>`
 const number=id=>Number($('#'+id).value)
 let update
 if(!mode){
  const render=orbitStudio(scene)
  controls.innerHTML=`<div class="pathForm">${range('orbitDay','Gün',0,3650,0)}${range('orbitTilt','Bakış açısı',0,60,32)}</div><div class="studioTiles">${skyBodies.map(([name,,r,c],i)=>`<button data-planet="${i}"><span style="color:${c}">●</span> ${name}</button>`).join('')}</div>
  <small>Boyutlar ve uzaklıklar ölçekli değildir. Yörüngeler çember, başlangıç konumları temsilîdir. <a href="https://ssd.jpl.nasa.gov/planets/phys_par.html" target="_blank" rel="noopener">NASA JPL verileri</a></small>`
  const label=document.createElement('span')
  label.className='planetLabel'
  const play=document.createElement('button')
  play.className='btn';play.textContent='Zamanı ilerlet'
  controls.prepend(play)
  let planet=2,frame=0,started=0,baseDay=0
  const dispose=studioCleanup
  const stop=()=>{cancelAnimationFrame(frame);frame=0;play.textContent='Zamanı ilerlet'}
  studioCleanup=()=>{stop();dispose?.()}
  function tick(time){
   if(!started)started=time
   const day=Math.min(3650,baseDay+Math.floor((time-started)*.018))
   if(day!==number('orbitDay')){$('#orbitDay').value=day;controls.oninput()}
   if(day===3650)stop()
   else frame=requestAnimationFrame(tick)
  }
  play.onclick=()=>{
   if(frame)return stop()
   baseDay=number('orbitDay')%3650;started=0;play.textContent='Durdur'
   frame=requestAnimationFrame(tick)
  }
  $('#orbitDay').addEventListener('pointerdown',stop)
  update=()=>{
   const day=number('orbitDay'),[name,period]=skyBodies[planet]
   render(day,number('orbitTilt')*Math.PI/180)
   const [x,y]=orbitPosition(planet,day),z=y*Math.cos(number('orbitTilt')*Math.PI/180)
   const gl=scene.querySelector('canvas')
   label.textContent=name
   label.style.left=50+x*100/(gl?610:620)+'%'
   label.style.top=50+(-z)*100/(gl?560:600)+'%'
   label.style.transform='translate('+(x>185?'-95%':x< -185?'-5%':'-50%')+','+(-z< -174?'12px':'calc(-100% - 12px)')+')'
   scene.append(label)
   controls.querySelectorAll('[data-planet]').forEach((b,i)=>b.setAttribute('aria-pressed',i===planet))
   note.textContent=name+' · Bir tur yaklaşık '+Math.round(period*365.256).toLocaleString('tr')+' Dünya günü. Seçilen sürede '+(day/(period*365.256)).toLocaleString('tr',{maximumFractionDigits:3})+' tur.'
  }
  controls.querySelectorAll('[data-planet]').forEach((b,i)=>b.onclick=()=>{planet=i;update()})
 }else if(mode===1){
  controls.innerHTML=range('tempWater','Su sıcaklığı (°C)',-15,120,-8)+'<p>Saf suyu normal atmosfer basıncında karşılaştırıyoruz. İki hâlin birlikte gösterildiği çizimlerde miktarlar örnektir. Her çizimde aynı sayıda molekül var. Çerçeve bir gözlem alanı. Hacimler ve tanecik aralıkları ölçekli çizilmedi. Her mavi nokta bir su molekülünün simgesidir.</p>'
  update=()=>{
   const t=number('tempWater'),ice=t<0,gas=t>100
   const molecules=Array.from({length:40},(_,i)=>{
    const solid=ice||(t===0&&i<20),vapor=gas||(t===100&&i<20)
    const row=Math.floor(i/10),col=i%10
    const x=vapor?46+col*47+(i*13%17)-8:solid?85+col*39:89+col*37+(i*7%14)
    const y=vapor?42+row*56+(i*7%13):solid?127+row*32:143+row*28+(i*13%9)
    const shift=vapor?12:solid?1:3
    return `<g data-phase="${solid?'ice':vapor?'gas':'water'}" transform="translate(${x} ${y})"><g>${matchMedia('(prefers-reduced-motion:reduce)').matches?'':`<animateTransform attributeName="transform" type="translate" values="0 0;${i%2?shift:-shift} ${shift};0 0" dur="${.6+i%8/12}s" repeatCount="indefinite"/>`}<circle r="8" fill="#6ae0fc"/><circle cx="-3" cy="-3" r="2" fill="white"/></g></g>`
   }).join('')
   draw('<rect x="12" y="12" width="496" height="244" rx="22" fill="#153b64" stroke="#6dc8e4" stroke-width="3"/>'+molecules)
   note.textContent=(t===0?'Erime veya donma sırasında buz ile sıvı su bir arada bulunabilir. Üstte buz, altta sıvı su var.':t===100?'Kaynama veya yoğuşma sırasında sıvı su ile su buharı bir arada bulunabilir. Üstte su buharı, altta sıvı su var.':ice?'Buzda moleküller yerlerinde titreşir.':gas?'Su buharında moleküller birbirinden daha uzaktadır.':'Sıvı suda moleküller birbirlerinin yanından geçebilir.')+' Aynı 40 molekülü gösteriyoruz.'
  }
 }else if(mode===2){
  controls.innerHTML=range('beanTime','Gün',0,14,7)+range('beanSun','B fidesinin ışığı (saat/gün)',0,8,4)+range('beanWater','B fidesine su (birim/gün)',0,4,2)
  update=()=>{
   const day=number('beanTime'),s=number('beanSun'),w=number('beanWater'),health=s/8*(1-Math.abs(w-2)/2)
   function plant(x,f,label){
    const h=21+day*8*f
    return `<g transform="translate(${x} 195)"><path stroke="#74e4ab" stroke-width="7" d="M0 4Q-8 ${-h*.5} 0 ${-h}"/><g transform="translate(0 ${-h})" fill="${day>=3&&f<.3?'#f2c34f':'#6fdd68'}"><path d="M0 4Q-65 8 -57 -32Q-2 -35 0 4"/><path d="M0 4Q68 12 58 -37Q4 -31 0 4"/></g><path d="M-51 0h102l-12 42h-78Z" fill="#de8562"/><rect x="-56" y="-4" width="112" height="11" rx="5" fill="#ffbd83"/><text y="62" text-anchor="middle" fill="white">${label}</text></g>`
   }
   draw('<circle cx="255" cy="42" r="27" fill="#ffe082"/>'+plant(126,1,'A · Kontrol')+plant(392,health,'B · Deney'))
   note.textContent='A fidesi günde 8 saat ışık ve 2 birim su alıyor. B fidesi günde '+s+' saat ışık ve '+w+' birim su alıyor. Gözlem günü '+day+'. '+(s!==8&&w!==2?'İki koşulu birden değiştirdin. Hangisinin etkili olduğunu anlamak için birini A ile aynı tut.':s===8&&w===2?'İki fide de aynı koşullarda. B için suyu veya ışığı değiştir.':day===0?'Başlangıçta fideler benzer. Günü ilerlet ve gözlemle.':'Yalnızca '+(s!==8?'ışık süresini':'su miktarını')+' değiştirdin. Yaprak rengini ve gelişimi karşılaştır.')+' Bu bir sınıf modeli. Gerçek büyüme miktarını tahmin etmez.'
  }
 }else if(mode===3){
  controls.innerHTML=range('ecoAvoid','Önlenen atık (kg)',0,100,20)+range('ecoSort','Kalan atığın ayrılan yüzdesi',0,100,50)
  update=()=>{
   const a=number('ecoAvoid'),b=(100-a)*number('ecoSort')/100,c=100-a-b
   draw(Array.from({length:9},(_,i)=>`<rect x="${14+i*55}" y="${100-i%4*18}" width="48" height="145" rx="4" fill="${['#446fa2','#5c95aa','#467b89'][i%3]}"/>${[0,1,2].map(j=>`<rect x="${26+i*55}" y="${110-i%4*18+j*24}" width="24" height="12" fill="#ffe790"/>`).join('')}`).join('')+`<path fill="#70ca8d" d="M0 194Q185 176 520 193V268H0Z"/><rect x="10" y="212" width="500" height="36" fill="#fd9873"/><rect x="10" y="212" width="${a*5}" height="36" fill="#28a671"/><rect x="${10+5*a}" y="212" width="${5*b}" height="36" fill="#54c5f8"/>`)
   note.textContent='100 kg üzerinden önlenen (yeşil) '+a+' kg, ayrıştırılan (mavi) '+b.toLocaleString('tr')+' kg, karışık kalan (turuncu) '+c.toLocaleString('tr')+' kg. Ayrılan her malzeme geri dönüştürülemeyebilir.'
  }
 }else if(mode===5){
  controls.innerHTML=`<div class="pathForm">${['İskelet','Kaslar','Eklemler'].map((name,i)=>'<label><input type="checkbox" data-body="'+i+'" checked> '+name+'</label>').join('')}</div>${btn('labPlus:arm','Dirseği üç boyutlu hareket ettir')}`
  update=()=>{
   const [bones,muscle,joint]=[...controls.querySelectorAll('input')].map(el=>el.checked)
   const pair=draw=>[-1,1].map(k=>'<g transform="scale('+k+' 1)">'+draw+'</g>').join('')
   const ribs=Array.from({length:6},(_,i)=>`<path d="M0 ${56+i*7} Q30 ${51+i*7} 23 ${67+i*7}"/>`).join('')
   draw(`<g transform="translate(260 0)" stroke-linecap="round" stroke-linejoin="round">
   <g fill="#4583a6" opacity=".45"><ellipse cy="25" rx="18" ry="21"/><path d="M-11 44Q-53 43 -31 105L-30 137H30L31 105Q53 43 11 44Z"/>
   ${pair('<path d="M32 59L49 98L67 143M17 130L20 192L23 245" stroke="#4583a6" stroke-width="21"/>')}</g>
   ${bones?`<g fill="none" stroke="#fff1d5" stroke-width="6"><path d="M0 40V132 M-33 58Q0 50 33 58 M-22 122Q0 143 22 122"/><ellipse cy="24" rx="13" ry="16"/>
   ${pair('<path d="M33 59L49 98L67 143M17 132L20 192L23 245L35 248"/><g stroke-width="3">'+ribs+'</g>')}</g>`:''}
   ${muscle?pair('<g fill="#f97467" stroke="#ffb195" stroke-width="2"><path d="M34 61Q56 75 48 96Q29 85 34 61M52 104Q67 111 66 139Q50 125 52 104M15 137Q38 153 20 187Q2 165 15 137M20 198Q39 210 24 239Q11 210 20 198"/><path d="M5 61Q28 52 30 70Q16 84 5 77Z"/></g>'):''}
   ${joint?pair([[33,58],[49,98],[67,143],[17,132],[20,192],[23,245]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#4de5de" stroke="#175970" stroke-width="2"/>`).join('')):''}</g>
   <g fill="white" font-size="15">${bones?'<text x="36" y="39">Kemik</text><path d="M96 34H224L247 24" stroke="#fff1d5" fill="none"/>':''}${joint?'<text x="383" y="103">Dirsek eklemi</text><path d="M318 98H375" stroke="#4de5de"/>':''}${muscle?'<text x="60" y="164">Kas</text><path d="M95 159H226" stroke="#ffb195"/>':''}</g>`)
   note.textContent='Basitleştirilmiş ön görünüm. Seçili kemikler açık renkte, kaslar kırmızı, hareketli eklemler turkuaz gösterilir. Kolunu bükerken üst kolunun önündeki kas kısalır ve ön kol kemiğini çeker. Dirsek eklemi bu harekete izin verir.'
  }
 }else{
  controls.innerHTML=['Pil bağlı','Anahtar kapalı','Kablo sağlam','Ampul sağlam'].map((v,i)=>`<label><input type="checkbox" ${i!==2?'checked':''}> ${v}</label>`).join(' ')
  update=()=>{
   const [p,s,w,l]=[...controls.querySelectorAll('input')].map(e=>e.checked),on=p&&s&&w&&l
   draw(`<path d="M82 112V56H212 M268 56H435V79 M435 169V201H324 M279 201H82V157" stroke="#dfecfe" stroke-width="6" fill="none"/><path d="M212 56 L268 ${s?56:20}" stroke="#ffd56c" stroke-width="6"/>${w?'<path d="M279 201H324" stroke="#75efdf" stroke-width="6"/>':''}${p?'<path d="M82 112V126 M52 126H112 M64 141H100 M82 141V157" stroke="white" stroke-width="5"/><text x="120" y="122" fill="white">+</text>':''}<circle cx="435" cy="124" r="45" fill="${on?'#ffda54':'#465875'}" stroke="white" stroke-width="4"/><path d="M403 92L467 156 M403 156L${l?'467 92':'428 131'}" stroke="#112c48" stroke-width="5"/>`)
   note.textContent=on?'Kapalı yol tamamlandı. Ampul ışık veriyor.':'Ampul sönük. Pil, anahtar, kablo ve ampulü sırayla kontrol et.'
  }
 }
 controls.oninput=()=>{
  controls.querySelectorAll('input[type=range]').forEach(el=>el.closest('label').querySelector('output').textContent=el.value)
  update()
 }
 controls.oninput()
 const saved=()=>$('#newRecord').innerHTML=(ui.labTrials||[]).filter(v=>v.mode===mode).slice(0,4).map(v=>'<p><b>'+escapeHtml(v.date)+'</b> · '+escapeHtml(v.text)+'</p>').join('')
 $('#labKeep').onclick=()=>{
  if(!$('#labBefore').value.trim()||!$('#labAfter').value.trim()){$('#newRecord').textContent='Tahminini ve açıklamanı yaz.';return}
  ui.labTrials=[{date:today(),mode,text:[$('#labBefore').value,note.textContent,$('#labAfter').value].join(' · ')},...(ui.labTrials||[])].slice(0,50)
  persist();saved()
 }
 saved()
}
