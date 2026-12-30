// Angles are measured counterclockwise from the positive horizontal ray.
// The angle marks, ticks and blades all use the same pivot and unit vector.
function examAngle(protractor){
 const xy=(a,r)=>[r*Math.cos(a*Math.PI/180),-r*Math.sin(a*Math.PI/180)]
 const point=(a,r)=>xy(a,r).join(' ')
 const sector=(a,b,r,fill)=>`<path d="M0 0L${point(a,r)}A${r} ${r} 0 0 0 ${point(b,r)}Z" fill="${fill}" stroke="none"/>`
 const ray=(a,r,color)=>`<line data-ray="" x1="0" y1="0" x2="${xy(a,r)[0]}" y2="${xy(a,r)[1]}" stroke="${color}" stroke-width="3"/>`
 if(protractor){
  const ticks=drawSeries(181,a=>`<path data-degree="${a}" d="M${point(a,151)}L${point(a,a%10===0?135:a%5===0?139:145)}" stroke-width="${a%5?1:1.9}" stroke="#19496c"/>`)
  const numbers=[0,30,65,90,120,150,180].map(a=>[126,99].map((r,i)=>{
   const [x,y]=xy(a,r)
   const tag=words(x,y+(a===0||a===180?-7:5),(i?a:180-a)+'°',14,'middle',i?'#006b69':'#963b12')
   return a===65?`<rect x="${x-16}" y="${y-9}" width="32" height="18" rx="5" fill="white" stroke="none"/>`+tag:tag
  }).join('')).join('')
  const blades=[0,65].map(a=>`<g transform="rotate(${-a})"><path d="M0-6L58-6Q76-5 82 0L0 6Z" fill="#b5d8ea" stroke="#184c72" stroke-width="1.6"/><path d="M-2 0H-24" stroke="#15606e" stroke-width="8"/><ellipse cx="-36" rx="15" ry="9" stroke="#00897d" stroke-width="6"/></g>`+ray(a,152,'#1c4f99').replace('stroke-width="3"','stroke-width="2" stroke-dasharray="4 4"')).join('')
  const arc='<path d="M-153 0A153 153 0 0 1 153 0Z" fill="#fefefe" stroke="#183f69"/><path d="M-85 0A85 85 0 0 1 85 0Z" fill="#dff2ff" stroke="#82b4d8"/>'
  return svg('336 222',figPanel(336,222)+figGroup(168,165,arc+sector(0,65,72,'#ffdb70')+ticks+blades+numbers+peg(0,0)),'diagram wide','Makasın bir kolu sağdaki sıfırda. Diğer kol sağdan başlayan ölçekte 65°, soldan başlayanda 115° çizgisinde.')
 }
 const camera='<g transform="translate(110 0) rotate(37)"><rect x="-17" y="-12" width="34" height="24" rx="5" fill="#28c7b4" stroke="#143d61"/><path d="M-10-12v-5H0v5" fill="#ffbb36" stroke="#143d61"/><circle r="8" fill="#123659" stroke="white"/><circle cx="-2" cy="-2" r="2" fill="white" stroke="none"/></g>'
 const arm=`<g transform="rotate(-37)"><path d="M0 0H110" stroke="#f2b52e" stroke-width="8"/>${camera}</g>`
 return svg('318 186',draftingPad(318,186)+figGroup(85,149,sector(0,37,103,'#9ce9de')+sector(37,90,103,'#cbd9ff')+ray(0,160,'#163956')+ray(90,131,'#163956')+arm+ray(37,91,'#91520b')+'<path d="M0-14H14V0" stroke="#163956"/>'+peg(0,0)+words(69,-16,'37°',17)+words(32,-62,'?',24)+words(155,23,'Başlangıç',14)+words(-9,-118,'Bitiş',15,'end')),'diagram wide','Yatay başlangıç kolu ile dikey bitiş kolu dik açı oluşturuyor. İlk dönüş 37°, ikinci dönüş bilinmiyor.')
}
function planTree(x,y,r){
 return `<g transform="translate(${x} ${y}) scale(${r/12})" stroke="none"><circle cx="2" cy="4" r="12" fill="#227856" opacity=".24"/><circle r="12" fill="#137450"/><circle cx="-1" cy="-2" r="10.5" fill="#3fb964"/><circle cx="-3" cy="-5" r="6" fill="#87de64"/><path d="M-7-5L-5-7" stroke="#dcff9a" stroke-width="3"/></g>`
}
function streetPlan(){
 const streets=[53,145].map((y,i)=>figGroup(0,y,'<path d="M0 0H360" stroke="#fff" stroke-width="42"/><path d="M0 0H360" stroke="#476381" stroke-width="35"/><path d="M14 0H107M192 0H215" stroke="white" stroke-width="2" stroke-dasharray="10 9"/>'+words(282,5,(i?'Lale':'Çınar')+' Caddesi',15,'middle','#fff'))).join('')
 const path='<path d="M145 0V198" stroke="white" stroke-width="30"/><path d="M145 0V198" stroke="#087875" stroke-width="25"/><path d="M145 0V198" stroke="white" stroke-dasharray="4 6" stroke-width="1.8"/><path data-angle="" d="M145 53H159V39H145Z M151 46h1" fill="#ffe275" stroke="#152c49" stroke-width="2"/>'
 const bike='<g stroke="#184d62" stroke-width="2"><circle cx="24" cy="100" r="9"/><circle cx="57" cy="100" r="9"/><path d="M24 100L32 88H49L39 100H24M39 100L29 83H34M57 100L46 82H53"/></g>'
 const trees=[[23,15,10],[50,21,7],[91,16,12],[255,17,10],[330,15,9],[97,102,13],[324,96,14],[30,182,12],[73,178,7],[283,180,9],[338,181,11]].map(t=>planTree(...t)).join('')
 return svg('360 198',figPanel(360,198,'#d5f2c7')+trees+streets+path+bike+words(232,104,'Bisiklet yolu',15)+'<path d="M174 99H152" stroke="#143d60"/>','diagram wide','Çınar ve Lale caddeleri paralel. İkisini de kesen bisiklet yoluyla Çınar Caddesi arasında dik açı işareti var.')
}
function gardenPlan(pool){
 const w=pool?240:162,h=pool?160:162,x=pool?64:87,y=32
 const turf=drawSeries(50,j=>`<path d="M${7+47*j%(w-14)} ${8+71*j%(h-16)}l-2-4m2 4 2-5" stroke="#7cbd66" stroke-width="1.4"/>`)
 const lawn=`<rect data-garden="" width="${w}" height="${h}" fill="#d0ee9e" stroke="#327453" stroke-width="2"/>`+turf
 const trees=[[22,21,12],[w-20,28,13],[w-40,17,7],[w-18,h-24,10],[20,h-19,9]].map(t=>planTree(...t)).join('')
 const water='<rect data-pool="" x="87" y="52" width="60" height="60" fill="#21b9ed" stroke="#075082" stroke-width="2.4"/><path d="M91 107V56H143" stroke="#85e6ff" stroke-width="3"/>'+drawSeries(3,i=>`<path d="M96 ${68+i*14}q5-5 10 0t10 0t10 0t10 0" stroke="#d7ffff" stroke-width="2.5"/>`)+words(117,44,'3 m')+words(117,132,'Havuz')
 const fence='<path data-fence="" d="M63 162H0V0M162 0V162H99" stroke="#935121" stroke-width="5" stroke-linecap="butt"/>'+[0,162].map(u=>drawSeries(7,j=>`<rect x="${u-4}" y="${27*j-4}" width="8" height="8" fill="#ffce71" stroke="#763d1e" stroke-width="1.8"/>`)).join('')+
 '<rect x="-4" y="-6" width="170" height="13" fill="#748ba3" stroke="#274566" stroke-width="1.6"/>'+drawSeries(9,j=>`<path d="M${9+j*18}-5V6" stroke="white" stroke-width="1.2"/>`)+words(81,27,'Duvar')+
 '<path d="M63 155V169M99 155V169" stroke="#74311e" stroke-width="4"/><path d="M63 162H99" stroke="#546d7f" stroke-width="1.8" stroke-dasharray="3 4"/>'+words(81,187,'Kapı boşluğu 2 m',15)
 const measure=`<path d="M-8 0H-20M-14 0V${h/2-14}M-14 ${h/2+14}V${h}M-8 ${h}H-20" stroke="#234860" stroke-width="1.8"/>`+words(-14,h/2+5,pool?'8 m':'9 m',15)
 const header=pool?'<path d="M0-6V-20M0-14H94M146-14H240M240-6V-20" stroke="#234860" stroke-width="1.8"/>'+words(120,-9,'12 m'):words(81,-14,'Kare bahçe',15)
 return svg('336 '+(pool?207:232),figPanel(336,pool?207:232,'#f2f9ff')+figGroup(x,y,lawn+trees+(pool?water:fence)+measure+header),'diagram wide',pool?'12 m × 8 m dikdörtgen çim alanın içinde bir kenarı 3 m olan kare havuz.':'9 m kenarlı kare bahçenin üst kenarı duvar. Diğer üç kenarda çit var. Altta 2 m kapı boşluğu bırakılmış.')
}
function workshopRuler(){
 const ticks=drawSeries(39,i=>`<path data-cm="${i}" d="M${20+8*i} 50v${i%5?10:20}" stroke="#624419" stroke-width="1.5"/>`+(i%5?'':words(20+8*i,89,i,14)))
 const wood='<rect data-strip="" x="84" y="10" width="216" height="29" rx="2" fill="#de9651" stroke="#854319"/><path d="M89 16H175Q197 25 218 16H282M95 32H183M224 30H293" stroke="#f8c17b" stroke-width="3"/><ellipse cx="196" cy="29" rx="11" ry="4" stroke="#ac6020" stroke-width="2"/>'
 return svg('348 112',figPanel(348,112)+wood+'<rect x="6" y="50" width="336" height="53" rx="6" stroke="#875420" fill="#ffe5a2"/>'+ticks+words(321,89,'cm',13)+'<path d="M84 39V66M300 39V66" stroke="#c63221" stroke-width="2.7"/>'+words(84,76,8,13,'middle','#9c220f'),'diagram wide','Cetvel üzerinde çıtanın sol ucu 8, sağ ucu 35 santimetreye denk geliyor.')
}


function wireModels(){
 const a=16*6,h=a*Math.sqrt(3)/2
 return svg('340 172',draftingPad(340,172)+'<rect data-wire="" x="27" y="25" width="108" height="108" fill="#bcf5e6" stroke="#126c70" stroke-width="4"/>'+
 `<polygon data-wire="" points="205,133 301,133 253,${133-h}" fill="#ffe3a1" stroke="#a75318" stroke-width="4"/>`+words(81,156,'18 cm')+words(253,156,'? cm'),'diagram wide','18 cm kenarlı kare ve kalan telden yapılmış eşkenar üçgen.')
}
function octagonalKite(){
 const pts=octagon.map(([x,y])=>[x,y]).join(' ')
 const ribbons=[[92,150],[111,175],[163,164],[203,172]].map(([x,y],i)=>figGroup(x,y,`<path transform="rotate(${i===0?32:-4})" d="M-8-7L8 7V-7L-8 7Z" fill="${i%2?'#ffb21f':'#00a195'}" stroke="none"/>`)).join('')
 const cloud='<path d="M13 90h58q3-17-13-15q-10-30-31-4q-17-3-14 19ZM220 43h53q3-14-9-13q-12-22-27 0q-18-3-17 13Z" fill="white" stroke="none"/>'
 return svg('290 195',figPanel(290,195,'#dff4ff')+cloud+'<path d="M123 130Q68 133 108 173C128 188 151 145 209 174" stroke="#315175" stroke-width="2"/>'+ribbons+
 `<polygon points="${pts}" fill="#ffcf52" stroke="#904520" stroke-width="3"/>`+octagon.map(([x,y],i)=>peg(x,y)+(!i?`<circle r="8" cx="${x}" cy="${y}" fill="#df512b" stroke="#fff"/>`:'')).join(''),'diagram wide','Sekizgen uçurtmanın sol üstteki bir köşesi turuncu noktayla işaretli. İç ipler henüz gerilmemiş.')
}
function sunspotSeries(){
 const cards=[-25,0,25].map((x,i)=>{
  const grain=drawSeries(88,j=>{
   const r=Math.sqrt(j/88)*40,a=j*2.4
   return `<circle cx="${r*Math.cos(a)}" cy="${r*Math.sin(a)}" r="${j%2+1}" fill="${j%3?'#ffb42d':'#ffec99'}"/>`
  })
  return figGroup(60+120*i,57,`<g stroke="none"><circle r="50" fill="#ff9948" opacity=".14"/><circle r="44" fill="#f48322"/><circle r="42" fill="#ffb528"/><circle r="39" fill="#ffd051"/>${grain}<circle data-spot="" cx="${x}" cy="-7" r="6.1" fill="#ac491c"/><circle cx="${x}" cy="-7" r="3.8" fill="#552619"/></g>`+words(0,70,['İlk kayıt','İkinci kayıt','Son kayıt'][i],15,'middle','#fff'))
 }).join('')
 return svg('360 140',figPanel(360,140,'#112445')+cards,'diagram wide','Gözlemevi kayıtlarının şeması. Aynı leke ilk kayıtta solda, ikinci kayıtta ortada, son kayıtta sağda.')
}
function lampExperiment(turn){
 const torch='<rect x="11" y="-14" width="56" height="28" rx="6" fill="#00ae9d"/><path d="M57-14L80-24V24L57 14Z" fill="#faa72d"/><path d="M80-24V24" stroke="#ffef9c" stroke-width="7"/><path d="M21-7H41" stroke="#a5fff7" stroke-width="4"/>'
 const lamp='<path d="M35 25V-2" stroke="#8ba9c5" stroke-width="6"/><path d="M21 26H48" stroke="#bcd2ea" stroke-width="7"/><circle cx="56" r="12" fill="#ffea85"/><path d="M55-21L26-11V11L55 21Z" fill="#21c8b5"/>'
 const views=drawSeries(turn?2:1,i=>{
  const model=turn?`<path d="M0-49V49" stroke="#5baeb2" stroke-width="2"/><path d="M-41 0H41" stroke="#5baeb2" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="${i?25:-25}" cy="0" r="6" fill="#ff4e40" stroke="white" stroke-width="2"/>`:''
  const globe=figGroup(turn?122:241,0,'<circle r="42" fill="#344b72"/><path d="M0-42A42 42 0 0 0 0 42Z" fill="#ffed9e"/><circle r="42" stroke="#cfe8ff" stroke-width="1.4"/>'+model)
  const beam=turn?'M52-4L122-48V48L52 4Z':'M81-23L241-42V42L81 23Z'
  return figGroup(185*i,64,`<g stroke="none"><path d="${beam}" fill="#ffdf70" opacity=".26"/>`+(turn?lamp:torch)+globe+'</g>'+(turn?words(95,67,i?'Sonra':'Önce',16,'middle','white'):'<path d="M169 43H318" stroke="#87a1c7" stroke-width="3"/>'))
 })
 return svg(turn?'370 170':'342 130',figPanel(turn?370:342,turn?170:130,'#112543')+views+(turn?'<circle cx="119" cy="154" r="5" fill="#ff4e40" stroke="white" stroke-width="1.6"/>'+words(199,159,'Okulun konumu',15,'middle','white'):''),'diagram wide',turn?'Lamba solda sabit duruyor. Küre çevrilince okul işareti aydınlık yarıdan karanlık yarıya geçti.':'Topun soldaki el fenerine bakan yüzü aydınlık, diğer yüzü karanlık. Şematik çizim.')
}
function paperDrop(){
 const flat='<path d="M40 41L124 41L149 63H23Z" fill="#fff" stroke="#25658c"/><path d="M55 46H111M49 52H119M42 58H129" stroke="#96b7e3" stroke-width="2"/>'
 const ball='<path d="M233 47L244 38L253 40L265 35L277 44L275 53L279 61L267 69L254 65L247 69L231 61Z" fill="#fff" stroke="#25658c"/><path d="M235 47L251 55L244 39M251 55L265 36L263 57L276 44M231 61L251 55L254 65M263 57L267 69" stroke="#86abd0" stroke-width="1.8"/>'
 return svg('342 154',figPanel(342,154)+words(171,21,'Bırakılma anı',16)+'<path d="M9 52H333" stroke-dasharray="4 5" stroke="#6885a3" stroke-width="1.5"/>'+flat+ball+[86,255].map(x=>figGroup(x,80,'<path d="M0 0V24M-7 17L0 24L7 17" stroke="#007667" stroke-width="3"/>')).join('')+words(86,128,'Düz kâğıt',15)+words(255,128,'Buruşuk kâğıt',15)+'<path d="M18 142H324" stroke="#65859f" stroke-width="4"/>','diagram wide','Biri düz, diğeri buruşturulmuş özdeş iki kâğıt aynı yükseklikten bırakılıyor.')
}
function gaugeChoices(){
 return svg('330 178',[10,20,30,50].map((max,i)=>figGroup(4+i%2*164,5+Math.floor(i/2)*88,figPanel(158,80)+words(79,24,'0 – '+max+' N',17)+
 '<path d="M14 62H144" stroke="#194267"/>'+drawSeries(11,j=>`<path d="M${14+13*j} 38V62" stroke="#007977" stroke-width="2.3"/>`))).join(''),'diagram wide','0’dan sırasıyla 10, 20, 30 ve 50 N’a kadar ölçekler. Her birinde 10 eşit aralık var.')
}
function bagGauges(){
 const rows=[2,5].map((step,i)=>figGroup(18,4+101*i,forceGauge(null,12,i?null:10)+words(152,89,'KL'[i]+' • Bir aralık '+step+' N',14))).join('')
 return svg('340 202',rows,'diagram wide','K’de bir aralık 2 N, ibre 10. aralığın sonunda. L’de bir aralık 5 N, ibrenin yeri çizilmemiş.')
}


function cargoComparison(){
 const crate='<rect x="-27" y="45" width="54" height="43" rx="4" fill="#ffa343" stroke="#6f391c"/><path d="M-23 49H23V84H-23ZM-23 49L23 84M23 49L-23 84" stroke="#894411" stroke-width="3.5"/><path d="M-23 47H23" stroke="#ffdc82"/>'
 const views=['Dünya','Ay'].map((name,i)=>figGroup(88+i*180,0,
  (i?'<path d="M-78 88L-56 80L-29 88H35L48 82L60 79L78 88V103H-78Z" fill="#c4cbdb" stroke="none"/><ellipse cx="42" cy="94" rx="13" ry="4" fill="#76869f" stroke="none"/>':
  '<path d="M-78 88L-57 73L-24 88H24L57 62L78 88V103H-78Z" fill="#47ad7e" stroke="none"/><path d="M-78 93H78V103H-78Z" fill="#18755e" stroke="none"/>')+
  crate+words(0,29,name,18,'middle','white')+words(0,126,'Kütle '+(i?'?':'12 kg'),16,'middle','white')+words(0,149,'Ağırlık '+(i?'?':'120 N'),16,'middle','white'))).join('')
 return svg('356 163',figPanel(356,163,'#13294e')+drawSeries(44,i=>`<circle cx="${9+113*i%338}" cy="${7+37*i%55}" r="1" stroke="none" fill="#b2d6fc"/>`)+views+'<path d="M168 62H188L182 56M188 62L182 68" stroke="#ffda73"/>','diagram wide','Aynı sandık Dünya’dan Ay’a taşınıyor. Dünya’da kütle 12 kg, ağırlık 120 N. Ay’daki iki değer soruluyor.')
}
function pullExperiment(){
 return svg('350 145',figPanel(350,145)+
 '<rect x="11" y="97" width="328" height="29" rx="4" stroke="#834619" fill="#efb576"/><path d="M19 107H99M65 116H153M189 107H307M234 116H329" stroke="#c6814a"/><rect x="34" y="47" width="81" height="50" fill="#61c8d5" stroke="#16395f" rx="3"/><path d="M42 54H108" stroke="#a4f6fb" stroke-width="4"/>'+
 '<path d="M115 72H161M264 72H324L315 64M324 72L315 80" stroke="#153e65" stroke-width="3"/><rect x="155" y="57" width="119" height="30" rx="9" fill="#ffd45e" stroke="#714327"/><rect x="165" y="63" width="89" height="18" rx="4" fill="#fff9df" stroke="none"/>'+
 drawSeries(11,j=>`<path d="M${170+8*j} 65v${j%5?6:11}" stroke-width="1.6"/>`)+
 '<path d="M210 71l-4 10h8Z" fill="#c43126" stroke="none"/>'+words(75,79,'Blok')+words(212,43,'Dinamometre',14)+words(176,141,'Tahta yüzey',14),'diagram wide','İlk deneyde blok, tahta üzerinde yatay tutulan dinamometreyle sağa doğru sabit hızla çekiliyor.')
}
