// Standalone, deterministic illustrations. Every label stays legible when enlarged.
function islandScene(night){
 const id=(night?'dusk':'mist')+sceneFor.serial++
 const ridge=(y,rough,shade,seed)=>'<path fill="'+shade+'" d="M0 202 '+Array.from({length:181},(_,i)=>{
  const x=i*3
  return 'L'+x+' '+(y+rough*(Math.sin(i*.05+seed)+.27*Math.sin(i*.17)+.08*Math.cos(i*1.41))).toFixed(1)
 }).join(' ')+' V202Z"/>'
 const sun=night?'<circle cx="328" cy="64" r="44" fill="#e1f4fc" opacity=".08"/><circle cx="328" cy="64" r="35" fill="#fffbed"/>'+[[14,9,10],[-13,-13,8],[-5,15,5],[12,-12,4],[-19,3,6],[4,-17,3],[20,-3,5]].map(([x,y,r])=>`<circle cx="${328+x}" cy="${64+y}" r="${r}" fill="#d8dddb" opacity=".69"/>`).join(''):'<circle cx="328" cy="64" r="52" fill="#fff1c9" opacity=".38"/><circle cx="328" cy="64" r="32" fill="#fff9cf"/>'
 const trees=Array.from({length:94},(_,i)=>{
  const x=i*6,h=15+14*Math.cos(i*12.3)+Math.abs(265-x)*.14
  return `<path transform="translate(${x} ${202-h}) scale(${h/40})" d="M0 0L8 15H5L12 26H8L16 40H-16L-8 26H-12L-5 15H-8Z" fill="${i%2?'#0c243a':'#142d47'}"/>`
 }).join('')
 const homes=[35,87,159,225,350,402,449,483].map((x,i)=>`<g transform="translate(${x} ${98+(i%3)*10}) scale(${i%2?.83:1})"><path d="M0 24L17 7 34 24V48H0Z" fill="#ffeacf"/><path d="M34 24H58V48H34Z" fill="#d5a48c"/><path d="M-4 25L17 4H43L63 25H33L17 11 3 25Z" fill="#bf6448"/><path d="M7 29H14V37H7ZM20 29H28V48H20ZM41 28H50V37H41Z" fill="#43636c"/></g>`).join('')
 const sky=night?['#101b3d','#274c81','#819ecd']:['#ffad79','#ffe1ab','#ffecc8']
 const body=`<defs><linearGradient id="sky-${id}" x2="0" y2="1">${sky.map((c,i)=>'<stop offset="'+i/2+'" stop-color="'+c+'"/>').join('')}</linearGradient></defs>
 <g stroke="none"><rect width="540" height="202" fill="url(#sky-${id})"/>
 ${night?Array.from({length:78},(_,i)=>`<circle cx="${(i*137)%535}" cy="${(i*i*73)%120}" r="${i%6?.76:1.45}" fill="#ffeac6" opacity="${.42+(i%5)/8}"/>`).join(''):''}${sun}
 ${ridge(111,24,night?'#465c8b':'#c99480',2)}${ridge(137,24,night?'#263f69':'#789796',4)}
 ${night?'':homes}${ridge(160,20,night?'#1b3956':'#4b8178',4)}
 ${night?trees:'<path d="M0 99Q140 158 290 123T540 125V164H0Z" fill="#fff5dc" opacity=".55"/><path d="M0 128Q245 172 540 130V193H0Z" fill="#fcf6db" opacity=".52"/>'+ridge(191,25,'#235557',0)}</g>`
 return svg('540 202',body,'diagram landscape',night?'Defne’nin ilk gözlemi. Gece gökyüzünde Ay’ın görünen yüzünün tamamı aydınlık.':'Sis tabakasının ardında, gün doğarken görünmeye başlayan evler.')
}
function sceneFor(k,i){
 const art=(w,h,content,alt)=>svg(w+' '+h,content,'diagram wide',alt)
 const days=(title,v)=>bars(title,['Pazartesi','Salı','Çarşamba'].map((d,j)=>[d,v[j]]))
 switch(k+i){
 case 'mat19':return art(324,116,Array.from({length:48},(_,j)=>`<rect x="${7+j%12*26}" y="${7+Math.floor(j/12)*26}" width="24" height="24" rx="3" fill="${j%2?'#b7e8de':'#d4effa'}" stroke="#32716a" stroke-width="1.3"/>`).join(''),'İlk diziliş, dört satır ve on iki sütunda eş kare taşlar.')
 case 'mat20':return art(348,112,
  '<rect x="12" y="49" width="324" height="56" rx="6" fill="#ffedbd" stroke="#a87628"/><rect x="84" y="10" width="216" height="28" rx="4" fill="#bd7547" stroke="#844227"/><path d="M84 38V70M300 38V70" stroke="#903827" stroke-dasharray="3 3"/>'+
  Array.from({length:39},(_,j)=>`<path d="M${20+j*8} 49v${j%5&&j!==8?10:19}" stroke="#674514" stroke-width="1.4"/>`).join('')+
  [0,5,8,15,20,25,30,35].map(n=>words(20+n*8,90,n,14)).join(''),
  'Cetvel üzerinde çıtanın sol ucu 8, sağ ucu 35 santimetreye denk geliyor.')
 case 'mat22':return art(310,174,'<circle cx="155" cy="88" r="78" fill="#d7f0ef" stroke="#256a6a"/><path d="M77 88H233" stroke="#874327" stroke-width="3"/><circle cx="155" cy="88" r="5" fill="#173954"/>'+words(155,73,'14 m')+words(155,114,'Merkez',14),'Merkezden geçen 14 metrelik şerit çemberin iki noktasını birleştiriyor.')
 case 'mat28':return art(310,210,'<rect x="37" y="29" width="252" height="168" rx="2" fill="#dbefc7" stroke="#387154"/><rect x="94" y="82" width="63" height="63" fill="#9ed8f3" stroke="#216287"/>'+words(163,21,'12 m')+words(18,115,'8 m',14)+words(125,74,'3 m',14)+words(125,119,'Havuz',14),'12 metreye 8 metre dikdörtgenin içinde bir kenarı 3 metre olan kare havuz.')
 case 'mat29':return art(300,107,Array.from({length:4},(_,j)=>`<rect x="${14+68*j}" y="30" width="68" height="68" stroke="#2c6667" stroke-width="2" fill="${j%2?'#dcf4eb':'#bfdfed'}"/>`).join('')+words(48,21,'5 cm',15),'Tek sıra halinde kenarları bitişik dört eş kare. Bir kenar 5 cm.')
 case 'fen25':return bars('Durana kadar alınan yol (cm)',[['K',80],['L',30],['M',55]])
 case 'sos13':return art(316,166,'<rect x="2" y="2" width="312" height="162" rx="12" fill="#e2f1eb" stroke="none"/><path d="M74 122V40H215" stroke="white" stroke-width="19" fill="none"/><path d="M74 122V40H215" stroke="#477669" stroke-width="2" stroke-dasharray="5 4" fill="none"/><path d="M280 79V33l-7 11m7-11 7 11" stroke="#26547a" stroke-width="3" fill="none"/>'+words(280,24,'K',14)+[[74,40,'Müze'],[215,40,'Meydan'],[74,122,'Postane']].map(([x,y,name])=>`<circle cx="${x}" cy="${y}" r="6" fill="#ac4c2f" stroke="white"/>`+words(x,y===40?24:150,name,15)).join(''),'Kuzey yukarıdadır. Müze meydanın batısında, postane müzenin güneyindedir.')
 case 'art11':return art(280,78,['white','#d4d4d4','#e4f2fa','#111'].map((c,i)=>`<rect x="${6+69*i}" y="8" width="60" height="60" rx="6" fill="${c}" stroke="#535963" stroke-width="1.5"/>`).join('')+words(174,47,'?',24),'Beyaz, açık gri, soru işaretli boşluk ve siyah.')
 case 'fen1':return islandScene(true)
 case 'tur0':return islandScene(false)
 case 'tur2':return days('Ödünç verilen kitap sayısı',[14,21,18])
 case 'proje8':return days('Toplanan atık pil sayısı',[8,12,9])
 case 'mat2':return circlePair(4,7,6,'onlyC','cm',16).replace(words(125,136,'6 cm'),words(113,138,'6 cm',14)).replace(/\b[ABC]\b/g,c=>({A:'K',B:'L',C:'M'})[c]).replace('AB uzunluğu','KL uzunluğu')
 case 'mat3':return art(340,78,'<rect x="2" y="2" width="336" height="74" rx="15" fill="#163748"/>'+['80','036','005'].map((s,j)=>`<rect stroke="none" x="${10+j*109}" y="10" width="101" height="58" rx="9" fill="#21485a"/>${words(61+109*j,51,s,34,'middle','#bbf8de')}`).join(''),'Sayaçta 80 036 005 okunuyor.')
 case 'mat7':return art(352,180,'<rect x="72" y="32" width="216" height="128" fill="#e6b470" stroke="#824b28"/><rect x="85" y="45" width="190" height="102" fill="#c9eaf3" stroke="#824b28"/><g stroke="none"><circle cx="228" cy="72" r="17" fill="#ffc75e"/><path d="M85 128L146 74 184 124 214 99 275 145H85Z" fill="#60a69f"/><path d="M85 145L190 113 275 145Z" fill="#207b67"/></g>'+words(180,22,'? cm')+words(36,101,'16 cm'),'Dikdörtgen çerçevenin kısa kenarı 16 cm. Uzun kenar bilinmiyor.')
 case 'fen2':return art(414,144,'<g stroke="none"><rect width="414" height="144" rx="14" fill="#102942"/><path d="M92 59L293 16V128L92 85Z" fill="#ffed99" opacity=".38"/><rect x="22" y="55" width="63" height="34" rx="8" fill="#349c90"/><path d="M70 55L94 45V99L70 89Z" fill="#edaa42"/><rect x="93" y="45" width="9" height="54" rx="3" fill="#fff6aa"/><circle cx="294" cy="72" r="49" fill="#38516e"/><path d="M294 23a49 49 0 0 0 0 98Z" fill="#fff2bc"/><path d="M38 62H60" stroke="#92e6d6" stroke-width="5"/></g>','Soldaki el fenerine bakan yüzü aydınlanan bir top.')
 case 'fen8':return cellPair()
 case 'sos3':return art(354,204,`<g stroke="none"><rect width="354" height="204" rx="14" fill="#d9ede6"/><path d="M76 0V204M264 0V204M0 145H354M0 48H354" stroke="#fff" stroke-width="21"/><path d="M165 0L141 108 170 204" stroke="#88c9eb" stroke-width="18"/></g>
 <path d="M32 68V26L22 43M32 26L42 43" stroke="#1a6059"/>${words(35,88,'Kuzey',15)}
 <g transform="translate(76 144)"><path d="M-28 15V-7H28V15Z" fill="#ffc868"/><path d="M-33-7L0-28 33-7Z" fill="#d26e4b"/><path d="M-6 15V0H6V15" fill="#fff"/></g>
 <g transform="translate(264 144)"><path d="M-34-9L0-28 34-9Z" fill="#e3ac79"/><path d="M-24-7V13M-8-7V13M8-7V13M24-7V13M-30 15H30" stroke="#455778" stroke-width="5"/></g>
 <path d="M264 27V59M237 32V59M290 32V59" stroke="#89522b" stroke-width="5"/>
 <g fill="#53ac74" stroke="#226649"><circle cx="237" cy="33" r="13"/><circle cx="291" cy="33" r="13"/><circle cx="264" cy="26" r="17"/></g>
 ${words(76,187,'Okul')}${words(264,187,'Müze')}${words(264,80,'Park')}`,'Kuzey yukarıda. Müze okulun sağında, park müzenin tam yukarısında.')
 case 'art2':return art(330,74,['#2359a2','#477ecc','#70a7ed','#a9cbf5','#dcecfb'].map((c,i)=>`<rect x="${4+i*65}" y="5" width="61" height="64" rx="8" fill="${c}" stroke="none"/>`).join(''),'Soldan sağa açılan beş mavi ton.')
 case 'art5':return art(358,70,Array.from({length:6},(_,j)=>`<g transform="translate(${31+j*59} 35)">${j%3===2?'<circle r="21" fill="#f2bd57"/>':'<path d="M0-24L24 20H-24Z" fill="#4ab8a6"/>'}</g>`).join(''),'Üçgen, üçgen, daire dizisi iki kez tekrarlanıyor.')
 case 'art7':return art(340,96,[20,65,110,181,252,297].map((x,j)=>`<circle cx="${x}" cy="48" r="${j===3?41:12}" fill="#111" stroke="none"/>`).join(''),'Aynı renkli siyah dairelerden biri daha büyük.')
 case 'muz4':return art(312,108,[0,1,2,3,4].map(i=>'<path d="M10 '+(12+21*i)+'h292" stroke-width="2"/>').join(''),'Alt alta eşit aralıklı beş yatay çizgi.')
 case 'robot0':return art(276,184,Array.from({length:6},(_,j)=>`<rect x="${j%3*92+4}" y="${j<3?4:96}" width="84" height="84" rx="11" stroke="#a1bdb8" fill="#fff"/>`).join('')+'<path d="M46 46H230V138" stroke-dasharray="4 7" stroke="#147660" stroke-width="4"/><rect x="15" y="24" width="46" height="44" rx="11" fill="#5fd1bb"/><path d="M61 37L76 46 61 55Z" fill="#203f45"/><path d="M27 40V46M48 40V46M32 56Q38 60 43 56"/><circle cx="230" cy="138" r="20" fill="#ffca73"/><circle cx="230" cy="138" r="8" fill="#e27d51"/>','Sağa bakan robot sol üst karede. Hedef sağ alt karede. Yol sağ üst köşeden geçiyor.')
 default:return ''
 }
}

sceneFor.serial=0
