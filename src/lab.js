const labLevels=[
  [[20,7],[40,3],[20,9],[40,8]],
  [[30],[40],[10],[60]],
  [[0],[2],[1]],cellChallenges,moonChallenges
 ]
// Kuvveti Tanıyalım • 5. sınıf. Bağımsız SVG düzenekleri ve basitleştirilmiş fizik modelleri.
function labView(start=0,fromCoach=false){
 if(start>=3)return scienceView(start,fromCoach)
 const tabs=discoveryLabs.map(row=>row[1])
 const tr=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:3})
 const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const text=(x,y,t,size=18,c='#fff',anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="900" fill="${c}">${t}</text>`
 const box=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
 const grad=(id,colors,h=false)=>`<linearGradient id="lab${id}" x2="${h?1:0}" y2="${h?0:1}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
 const starfield=series(68,i=>`<circle cx="${(97*i+41)%600}" cy="${(37*i+65)%326}" r="${1+i%3*.4}" fill="#def6ff" opacity="${.28+.16*(i%5)}"/>`)
 const art=(label,body)=>`<svg viewBox="0 0 600 ${active===0?498:440}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`
 const card=(x,y,title,val)=>box(x,y,164,84,17,'#112d44')+text(x+82,y+29,title,19,'#b1d6ea')+text(x+82,y+65,val,30,'#fff1ae')
 function spring(){
  const n=force*10/cap,y=118+13*n
  const coil='M270 57L270 66'+series(12,i=>'L'+(i%2?251:289)+' '+(66+(y-73)*(i+.5)/12))+'L270 '+(y-7)+'V'+y
  return art(`Dinamometre. ${cap} N kapasite, 10 eşit aralık. ${force} N ile yay ${tr(n)} bölme uzadı.`,
   '<defs>'+grad('Bench',['#1a3450','#1c5065','#216577'])+grad('Alloy',['#537496','#f0fbff','#8cb0c5','#5a7896'],true)+grad('Coil',['#fb8a36','#ffde7d','#fff4be','#ffad4c'],true)+
   '<pattern id="labGraph" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#fff" opacity=".13"/></pattern></defs>'+
   box(0,0,600,498,0,'url(#labBench)')+box(0,0,600,498,0,'url(#labGraph)')+
   '<circle cx="270" cy="28" r="21" fill="none" stroke="#a6c5d8" stroke-width="9"/>'+box(191,18,158,14,7,'url(#labAlloy)')+
   box(213,49,171,232,23,'#0b2649')+box(207,44,171,232,23,'url(#labAlloy)')+box(216,54,153,210,13,'#112f47')+
   box(302,58,62,202,11,'#dfedf1')+text(333,88,'N',20,'#143c50')+
   series(11,i=>`<path d="M302 ${118+i*13}h${i%2?12:19}" stroke="#295369" stroke-width="2.4"/>`+(i%2?'':text(344,124+i*13,i*cap/10,18,'#153e51')))+
   box(262,y,16,171,6,'url(#labAlloy)')+
   `<path d="${coil}" stroke="#132338" stroke-width="9" fill="none"/><path d="${coil}" stroke="url(#labCoil)" stroke-width="6" fill="none"/>`+
   box(227,56,7,201,3,'#ffffff24')+
   `<g transform="translate(0,${y})"><path d="M245-6H289L302 0L289 6H245Z" fill="#ff7755" stroke="#fef2c8" stroke-width="2"/>
   <path d="M270 171V176q0 8-7 11a12 12 0 1 0 19 10" fill="none" stroke="#bddeeb" stroke-width="7"/>
   ${force>0?'<path d="M269 213v24m-11-11 11 11 11-11" stroke="#ffe293" stroke-width="6" fill="none"/>':''}
   <path d="M207 0H174" stroke="#ffce96" stroke-width="2" stroke-dasharray="6 7"/></g>`+
   card(21,23,'Kapasite',cap+' N')+card(413,23,'Bir bölme',cap/10+' N')+
   card(21,325,'Uzama',tr(n)+' bölme')+card(413,325,'Kuvvet',force+' N')+
   '<path d="M186 118H160M186 248H160" stroke="#b8deee" stroke-width="2"/>'+
   (n?box(170,118,6,n*13,3,'#ffda80'):'')+text(145,205,'10 eşit',20,'#fff','end')+text(145,229,'aralık',20,'#fff','end')+
   `<path d="M393 118H411V248H393" stroke="#b8deee" fill="none" stroke-width="2"/>`+
   text(426,206,'Ölçek',20,'#fff','start')+text(425,230,'0 – '+cap+' N',20,'#fff','start'))
 }
 function space(){
  return art(`Aynı ${mass} kg kütlenin ağırlığı Dünya’da yaklaşık ${mass*10} N, Ay’da yaklaşık ${mass*10/6} N.`,
   '<defs>'+grad('Sky',['#101d44','#3d407b','#7299d6'])+grad('Sea',['#4ac4ef','#2765b6'])+grad('Dust',['#d7e5ef','#8b99b0'])+grad('Gold',['#fef1a9','#f7ab30','#eb7e2e'])+'</defs>'+
   box(0,0,600,440,0,'url(#labSky)')+starfield+
   '<path d="M0 150Q200-64 413 140T670 220" fill="none" stroke="#c3deff" stroke-opacity=".18" stroke-dasharray="5 8" stroke-width="2"/>'+
   '<path d="M-120 455Q150 139 420 455" stroke="#82e7ff" stroke-width="13" fill="url(#labSea)"/>'+
   '<path d="M-12 362Q61 293 118 302L147 319L112 337L96 369L53 366L23 387L-12 389M165 328L224 306L263 325L282 362L239 370L220 390L177 384L174 351Z" fill="#75d3a3"/>'+
   '<path d="M-10 342q55-35 120-26m49 42q44-22 118-10" fill="none" stroke="#fff" stroke-width="9" opacity=".7"/>'+
   '<path d="M180 455Q450 139 720 455" fill="url(#labDust)" stroke="#e0e9ff" stroke-width="4"/>'+
   [[435,332,19],[493,311,11],[565,356,26],[369,359,37],[389,325,9],[484,373,15]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.31}" fill="#8d98ad" stroke="#c9d4db" stroke-width="3"/>`).join('')+
   [150,450].map((x,i)=>`<g transform="translate(${x},0)">
   ${text(0,47,i?'Ay':'Dünya',29)}${text(0,82,'≈ '+(mass*10/(i?6:1))+' N',29,'#ffe69b')}
   ${box(-88,96,176,10,5,'#112a48')}${box(-88,96,176*mass/(i?216:36),10,5,'#ffcd6a')}
   <path d="M-70 190V295M-76 190H-64M-76 295H-64" fill="none" stroke="#ecfaff" stroke-width="1.5" stroke-dasharray="4 4"/>
   ${text(-81,221,'5 m',19,'#fff','end')}
   <g id="labPod${i}"><path d="M-34 116L-20 100H20L34 116" fill="#ec7840" transform="translate(0,11)"/>
   <rect x="-43" y="126" width="86" height="53" rx="13" fill="url(#labGold)" stroke="#172a52" stroke-width="3"/>
   ${box(-34,140,68,28,8,'#182f4e')}${text(0,160,mass+' kg',18)}
   <path d="M-28 183H-16M16 183H28" stroke="#1c3555" stroke-width="6"/></g>
   ${box(-117,374,234,49,17,'#11264a')}${text(0,406,'',22).replace('<text','<text id="labSeconds'+i+'"')}
   </g>`).join(''))
 }
 function race(){
  return art('Buz, ahşap ve halı üzerinde sağa doğru aynı ilk hızla kaymaya başlayan özdeş kızaklar.',
   '<defs>'+grad('Dawn',['#faf0ca','#ffc593'])+grad('Sled',['#ffbd5d','#fc6f47'])+'</defs>'+
   box(0,0,600,440,0,'url(#labDawn)')+
   '<circle cx="484" cy="65" r="40" fill="#fff9d4"/><path d="M0 108L96 46L180 100L263 48L330 81L411 35L490 100L557 51L609 85V440H0Z" fill="#aab8ad"/><path d="M377 54L411 35L437 56L406 50L392 59ZM231 68L263 48L302 68L267 60L250 70Z" fill="#fff8da"/><path d="M0 94Q120 57 280 99T600 71V440H0Z" fill="#498681"/>'+
   series(30,i=>`<path d="M${20*i-5} 135l13-${32+i%4*10} 13 ${32+i%4*10}" fill="#276367"/>`)+
   box(0,132,600,308,0,'#244863')+
   ['Buz','Ahşap','Halı'].map((s,i)=>`<g transform="translate(0,${132+i*119})">
   ${box(0,0,600,30,1,['#84d2f4','#d58a54','#ce6481'][i])}
   ${series(26,j=>`<path d="M${j*24} 0${['l-21 30m11 0 11-17','v30m7-9h10M'+(j*24+4)+' 10h15','l7 9 6-9 6 9 6-9m-25 13 7 9 6-9 6 9 6-9'][i]}" stroke="#fff" stroke-opacity=".45" fill="none" stroke-width="3"/>`)}
   ${box(0,0,600,5,0,'#ffffff94')}
   ${box(15,-108,144,38,11,'#173650')}${text(87,-81,s,23)}
   ${box(440,-108,144,38,11,'#173650')}${text(512,-81,'0 m',23,'#ffe9ae').replace('<text','<text id="labMetres'+i+'"')}
   <path d="M67-63V0" stroke="#fff" opacity=".7" stroke-width="3" stroke-dasharray="6 6"/>
   <path id="labTrail${i}" stroke="#ffe394" stroke-width="5" stroke-dasharray="5 9" fill="none"/>
   <g id="labSled${i}"><path d="M-24-19V-4M21-19V-4" stroke="#19334d" stroke-width="8"/>
   <path d="M-36-3H25Q44-3 44-18" stroke="#f6fbff" stroke-width="6" fill="none"/>
   <rect x="-31" y="-53" width="61" height="36" rx="7" fill="url(#labSled)" stroke="#24344b" stroke-width="3"/>
   ${box(-7,-53,12,36,0,'#ffde8b')}${box(-39,-22,78,9,4,'#673c40')}</g>
   </g>`).join('')+text(300,430,'Başlangıç hızı  ·  '+speed+' m/s',21))
 }
 let active=+start||0,cap=20,force=8,mass=12,speed=4,animation
 const log=ui.labLog??={}
 const rounds=labLevels.map((list,i)=>(log[i]||0)%list.length)
 show('lab',`<section id="labDesk">
  ${btn(fromCoach?'coach':'learn',icon('back')+(fromCoach?'Kişisel çalışmam':'Keşfet'),'link')}
  <div class="labTitle"><h1>Fen laboratuvarı</h1>
  <div class="labTabs" role="group" aria-label="Deney seç">${tabs.map((v,i)=>`<button type="button" data-lab="${i}">${v}</button>`).join('')}</div></div>
  <div class="labScene">
   <div><div id="labCanvas"></div><div id="labResult" role="status" aria-atomic="true"></div></div>
   <section id="labController"></section>
  </div>
  <div class="labFoot">${link('https://tymm.meb.gov.tr/fen-bilimleri-dersi/unite/368','MEB · Kuvveti Tanıyalım')} ${link('https://science.nasa.gov/moon/facts/','NASA · Ay')} ${btn('choose:fen','Fen yazılılarına git '+icon('arrow'),'link')}</div>
 </section>`)
 const root=main.querySelector('#labDesk'),el=id=>root.querySelector('#lab'+id)
 const range=(label,value,min,max,step,unit)=>`<label class="labLabel" for="labRange">${label}<output id="labNumber"></output></label>
  <div class="labAdjust"><button id="labDec" aria-label="Azalt">−</button><input id="labRange" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}"><button id="labInc" aria-label="Artır">+</button></div>`
 function task(){
  const round=rounds[active],list=labLevels[active],[a,b]=list[round]
  const prompts=[a+' N kapasiteli aracı seç. Göstergeyi sıfırdan başlayarak '+b+' aralık ilerlet.','Ay’da ağırlığı yaklaşık '+a+' N olan bir kapsül ayarla.','Kızağın '+['en uzağa gittiği','ilk durduğu','mesafe sıralamasında ortada kaldığı'][a]+' yüzeyi seç.']
  const hints=['Önce kapasiteyi 10’a böl. Bulduğun değeri hedef bölme sayısıyla çarp.','Ay’daki ağırlığın 6 katını bul. Dünya’daki bu değeri 10’a bölersen kütleyi bulursun.','Aynı hızla başlayan kızaklardan daha az sürtünmeyle karşılaşan daha uzun yol alır.']
  el('Task').innerHTML=`<div class="labLabel"><b>Deney görevi</b><small>${round+1} / ${list.length}</small></div>
   <p>${prompts[active]}</p>
   ${active===2?'<div class="labTabs">'+['Buz','Ahşap','Halı'].map((s,j)=>'<button data-guess="'+j+'">'+s+'</button>').join('')+'</div>':'<button id="labCheck" class="primary">Kontrol et</button>'}
   <div id="labMsg" role="status"></div><details><summary>İpucu</summary>${hints[active]}</details>`
  const check=value=>{
   const ok=[cap===a&&force===a*b/10,mass*10/6===a,value===a][active]
   const responses=['Evet! '+a/10+' N × '+b+' = '+force+' N.','Doğru! '+mass+' kg kütle Dünya’da yaklaşık '+mass*10+' N, Ay’da '+a+' N gelir.','Doğru! Bu modelde en fazla sürtünme halıda, en az sürtünme buzda.']
   el('Msg').innerHTML=ok?`${responses[active]}<button class="link" id="labNext">${round+1===list.length?'Baştan dene':'Sonraki görev'} →</button>`:
   [cap!==a?'Önce doğru kapasiteyi seç.':'Yayı biraz daha '+(force<a*b/10?'uzat.':'kısalt.'),mass*10/6<a?'Kütleyi biraz artır.':'Kütleyi biraz azalt.','Durma mesafelerini karşılaştır ve yeniden dene.'][active]
   el('Msg').classList.toggle('labSuccess',ok)
   if(ok&&round+1>(log[active]||0)){
    log[active]=round+1
    recordActivity(discoveryLabs[active][1]+' · Görev '+(round+1))
   }
   if(ok)el('Next').onclick=()=>{rounds[active]=(round+1)%list.length;task();(el('Check')||root.querySelector('[data-guess]')).focus()}
  }
  if(el('Check'))el('Check').onclick=()=>check()
  else root.querySelectorAll('[data-guess]').forEach(button=>button.onclick=()=>check(+button.dataset.guess))
 }
 function update(t=0){
  if(active===1){
   // 5 m yükseklik. Dünya için g ≈ 10 m/s², Ay için aynı değerin altıda biri.
   ;[1,Math.sqrt(6)].forEach((duration,i)=>{
    const progress=Math.min(1,t/duration)
    el('Pod'+i).setAttribute('transform','translate(0 '+(4+105*progress**2)+')')
    el('Seconds'+i).textContent=progress===1?'İndi · '+tr(+duration.toFixed(2))+' s':t?tr(+t.toFixed(1))+' s':'Hazır'
   })
  }
  if(active===2){
   // Sabit sürtünmeli örnek yüzeyler. x = vt − at²/2, t ≤ v/a.
   ;[1,2,4].forEach((a,i)=>{
    const dt=Math.min(t,speed/a),x=speed*dt-a*dt**2/2
    el('Sled'+i).setAttribute('transform','translate('+(67+58*x)+' 0)')
    el('Trail'+i).setAttribute('d','M67 -17H'+(67+58*x))
    el('Metres'+i).textContent=tr(+x.toFixed(dt===speed/a?3:1))+' m'
   })
  }
 }
 function run(){
  const startTime=performance.now(),end=active===1?Math.sqrt(6):speed
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  el('Run').disabled=true
  el('Result').textContent=active===1?'Kapsüller serbest bırakıldı.':'Üç kızak da aynı hızla harekete başladı.'
  const step=now=>{
   if(!root.isConnected)return
   const elapsed=reduced?end:Math.max(0,(now-startTime)/1000)
   update(elapsed)
   if(elapsed<end){animation=requestAnimationFrame(step);return}
   el('Run').disabled=false
   el('Run').textContent='Tekrar dene'
   el('Result').textContent=active===1?'Dünya’da 1 saniyede, Ay’da yaklaşık 2,45 saniyede indi. Kütleyi değiştir ve süreleri karşılaştır.':
    'Durma mesafeleri · Buz '+tr(speed**2/2)+' m, ahşap '+tr(speed**2/4)+' m, halı '+tr(speed**2/8)+' m.'
  }
  animation=requestAnimationFrame(step)
 }
 function draw(){
  cancelAnimationFrame(animation)
  const slider=el('Range'),n=+slider.value
  if(active===0)force=n
  if(active===1)mass=n
  if(active===2)speed=n
  el('Number').textContent=n+' '+slider.dataset.unit
  slider.setAttribute('aria-valuetext',el('Number').textContent)
  el('Dec').disabled=n===+slider.min
  el('Inc').disabled=n===+slider.max
  root.querySelectorAll('[data-cap]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.cap===cap))
  el('Canvas').innerHTML=[spring,space,race][active]()
  update()
  el('Result').textContent=[
    'Bir bölme = '+cap+' N ÷ 10 = '+cap/10+' N. Gösterge '+tr(force*10/cap)+' bölme ilerledi.',
    'Kütle her iki yerde de '+mass+' kg. Ağırlık Dünya’da yaklaşık '+mass*10+' N, Ay’da '+mass*10/6+' N.',
    'Kızaklar özdeş, ilk hızları eşit. Yalnızca yüzeyler farklı.'
   ][active]
  if(el('Msg'))el('Msg').textContent=''
  if(active){
   el('Run').disabled=false
   el('Run').textContent=active===1?'Birlikte bırak':'Kızakları kaydır'
   el('Run').onclick=run
  }
 }
 function select(index){
  if(index>=3)return scienceView(index,fromCoach)
  active=index
  root.querySelectorAll('[data-lab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.lab===index))
  const heads=['Yay ne kadar uzar?','Nerede daha hafif?','Hangisi önce durur?']
  const intro=['Kuvveti değiştir, kırmızı göstergeyi izle. Aynı kuvvetle iki aracı karşılaştır.','Kapsüllerin kütlesini seç. İkisini de 5 metre yükseklikten aynı anda serbest bırak.','Hızı seç ve kızakların duracağı yerleri tahmin et. Ardından ölçümleri karşılaştır.']
  const controls=['<div class="labTabs" role="group" aria-label="Dinamometre kapasitesi"><button data-cap="20">20 N kapasite</button><button data-cap="40">40 N kapasite</button></div>'+range('Uygulanan kuvvet',force,0,cap,2,'N'),range('Kapsülün kütlesi',mass,6,36,6,'kg'),range('Başlangıç hızı',speed,2,4,1,'m/s')]
  const notes=['Her ölçekte 10 eşit aralık var. Ölçüm dengedeki ideal yay içindir. Gerçek bir dinamometrenin kapasitesini aşmak yaya zarar verebilir.','Dünya’da 1 kg için yaklaşık 10 N, Ay’da bunun altıda biri alınır. Hava direnci yok sayılır.','Her yatay pistte sürtünme kuvveti o pist boyunca sabit kabul edilir. Mesafeler bu deney için örnektir. Gerçekte yüzeylerin durumu sonucu etkiler.']
  el('Controller').innerHTML=`<h2>${heads[index]}</h2><p>${intro[index]}</p>
   ${controls[index]}${active?'<button class="primary" id="labRun"></button>':''}
   <div id="labTask"></div><small>${notes[index]}</small><button id="labApply" class="btn">Yeni bir soruda dene ${icon("arrow")}</button><button id="labWhy" class="link">Yöntemimi anlat</button>`
  el('Why').onclick=()=>labWhy(index)
  el('Apply').onclick=()=>labPractice(index)
  root.querySelectorAll('[data-cap]').forEach(b=>b.onclick=()=>{
   cap=+b.dataset.cap
   const oldForce=force
   el('Range').max=cap
   draw()
   if(oldForce>cap)el('Result').textContent=oldForce+' N bu aracın kapasitesini aşıyor. Yayı korumak için kuvvet '+cap+' N değerine indirildi.'
  })
  el('Range').oninput=draw
  el('Dec').onclick=()=>{el('Range').stepDown();draw()}
  el('Inc').onclick=()=>{el('Range').stepUp();draw()}
  draw();task();mountJournal(active)
 }
 root.querySelectorAll('[data-lab]').forEach(b=>b.onclick=()=>select(+b.dataset.lab))
 select(active)
}

// Students first answer without a worked solution. Keep first-attempt results across visits.
function labPractice(index){
 const progress=(ui.applyLog??={})[index]??={solved:0,solo:0,help:false}
 const level=progress.solved%3
 function scale(){
  const [max,n,step]=[[30,10,7],[24,6,4],[45,9,5]][level]
  const x=36+288*step/n
  const chart=svg('360 84','<path d="M36 43H324"/>'+Array.from({length:n+1},(_,i)=>'<path d="M'+(36+288*i/n)+' 43v14"/>').join('')+
   '<path fill="#ef865b" d="M'+x+' 40l-10-22h20Z"/>'+words(36,77,'0 N')+words(324,77,max+' N'),'transferScale','Dinamometrenin yatay ölçeği. 0 ile '+max+' N arasında '+n+' eşit aralık, ok sıfırdan sonra '+step+'. çizgide.')
  return ['Bir öğrenci çantasını dinamometreye astı. Ölçeği yatay çizdi. Bir aralık kaç N? Okun gösterdiği kuvvet kaç N?',chart,
   [['Bir aralık (N)',max/n],['Kuvvet (N)',max*step/n]],'Sıfır çizgisinden başla. Çizgiler arasındaki boşlukları say.','Bir aralık '+max+' ÷ '+n+' = '+max/n+' N. Ok '+step+' aralık ilerlemiş. Kuvvet '+step+' × '+max/n+' = '+max*step/n+' N.']
 }
 function capsule(){
  const m=[9,15,21][level]
  return ['Dünya’da yaklaşık '+m*10+' N ağırlığındaki bir araştırma aracı Ay’a indiriliyor. Ay’daki kütlesi ve ağırlığı nedir? Dünya’da 1 kg için 10 N, Ay’da bunun altıda birini kullan.','',
   [['Kütle (kg)',m],['Ağırlık (N)',m*10/6]],'Yer değiştirince kütle sabit kalır. Ağırlık ise yer çekimine bağlıdır.','Kütle '+m*10+' ÷ 10 = '+m+' kg olarak kalır. Ay’daki ağırlığı yaklaşık '+m*10+' ÷ 6 = '+m*10/6+' N olur.']
 }
 function track(){
  const [a,b,c]=[[4,9,2],[8,3,5],[6,2,10]][level]
  const bars=[a,b,c].map((v,i)=>'<div><b>'+('ABC'[i])+'</b><span style="width:'+v*6+'%"></span>'+v+' m</div>').join('')
  return ['Özdeş oyuncak arabalar üç yatay pistte aynı hızla harekete başlıyor. Durana kadar aldıkları yollar aşağıda. Tek fark, her pistteki sabit sürtünme kuvveti. Hangi pistte sürtünme en fazla, hangisinde en az?','<div class="transferBars">'+bars+'</div>',
   [['En fazla','ABC'[[a,b,c].indexOf(Math.min(a,b,c))]],['En az','ABC'[[a,b,c].indexOf(Math.max(a,b,c))]]],
   'Aynı hızla başlayan arabalardan hangisi önce durur?','En kısa mesafe '+Math.min(a,b,c)+' m olduğundan bu pistte sürtünme en fazladır. En uzun mesafe '+Math.max(a,b,c)+' m olduğundan burada sürtünme en azdır.']
 }
 const [prompt,visual,fields,hint,solution]=[scale,capsule,track][index]()
 popup.innerHTML=`<section class="routePopup"><div class="row spread"><h2 id="applyTitle">Şimdi sen dene</h2>${btn('close','Kapat','btn')}</div>
  <p>${prompt}</p>${visual}
  <form id="applyForm"><div class="applyFields">${fields.map(([label,val])=>'<label>'+label+(typeof val==='number'?'<input type="text" inputmode="numeric" required pattern="[0-9]+" maxlength="4">':'<select required><option value="">Seç</option><option>A</option><option>B</option><option>C</option></select>')+'</label>').join('')}</div>
  <details><summary>İpucu al</summary><p>${hint}</p></details>
  <p role="status"></p><button class="primary">Kontrol et</button></form></section>`
 popup.setAttribute('aria-labelledby','applyTitle')
 if(!popup.open)popup.addEventListener('close',()=>popup.removeAttribute('aria-labelledby'),{once:true})
 const form=popup.querySelector('form')
 const helped=()=>{progress.help=true;persist()}
 form.querySelector('details').ontoggle=e=>{if(e.target.open&&form.isConnected)helped()}
 form.onsubmit=e=>{
  e.preventDefault()
  const status=form.querySelector('[role=status]')
  const inputs=[...form.querySelectorAll('input,select')]
  const incorrect=fields.findIndex(([,v],j)=>(typeof v==='number'?Number(inputs[j].value):inputs[j].value)!==v)
  if(incorrect!==-1){
   helped()
   status.textContent=fields[incorrect][0]+' alanını yeniden kontrol et. '+hint
   inputs[incorrect].focus()
   return
  }
  if(!progress.help&&!form.querySelector('details').open)progress.solo++
  else progress.supportAt=Date.now()
  progress.solved++
  recordActivity(discoveryLabs[index][1]+' · Uygulama',!progress.help&&!form.querySelector('details').open)
  progress.help=false
  persist()
  form.querySelector('details').ontoggle=null
  form.innerHTML='<div role="status"><h3>İkisi de doğru!</h3><p>'+solution+'</p><p>Yardımsız ilk deneme · '+progress.solo+' / '+progress.solved+'</p></div><button class="primary" type="button">' + (progress.solved%3?'Yeni soru':'Üç soruyu tekrar çöz') + '</button>'
  form.querySelector('button').onclick=()=>labPractice(index)
  if(progress.solved%3===0){
   const next=document.createElement('button')
   next.type='button';next.className='btn';next.textContent='Yöntemimi anlat';next.onclick=()=>labWhy(index)
   form.append(next)
  }
  form.querySelector('button').focus()
 }
 if(!popup.open)popup.showModal()
 form.querySelector('input,select').focus()
}
