// Question diagrams. The same SVG is embedded in the exam, zoom window and printout.
{
 const fig=(w,h,body,desc)=>svg(w+' '+h,body,'diagram teachFig',desc)
 const at=(x,y,body)=>'<g transform="translate('+x+' '+y+')">'+body+'</g>'
 const box=(w,h,col='#eff7f4')=>'<rect x="2" y="2" width="'+(w-4)+'" height="'+(h-4)+'" rx="12" fill="'+col+'" stroke="#789abb" stroke-width="1.4"/><path d="M18 9H'+(w-18)+'" stroke="white" stroke-width="3" opacity=".85"/>'
 const dot=(x,y,r,col)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>'
 const row=(items,dx,fn)=>items.map((v,i)=>at(dx*i,0,fn(v,i))).join('')
 const cards=(items,w=150,h=100,size=16)=>fig(items.length*w,h,row(items,w,(lines,i)=>box(w,h,['#d4f5fb','#fff0c0','#e1e2ff','#d3f4d8','#f9e6ed'][i])+lines.map((v,j)=>words(w/2,h/2+(j-(lines.length-1)/2)*(size+6)+5,v,size)).join('')),items.map(l=>l.join(', ')).join('. '))
 const label=(x,y,v)=>words(x,y,v,15)
 const faucet='<path d="M15 44H68Q105 44 105 76V80H85V74Q85 64 73 64H15Z" fill="#acd7eb"/><path d="M46 44V26" stroke-width="8"/>'
 const prohibition='<circle r="49" stroke="#b72a33" stroke-width="7"/><path d="M-35 -35L35 35" stroke="#b72a33" stroke-width="6"/>'
 const house='<path d="M7 16V31H30V16L18 6Z" fill="#ffe3a1" stroke="#653a32" stroke-width="1.6"/><path d="M3 18L18 4 34 18Z" fill="#fa7656" stroke="#944137" stroke-width="1.7"/><path d="M16 31V22H22V31" fill="#ad6446" stroke="#783f30" stroke-width="1.4"/>'
 const tree='<path d="M18 31V14" stroke="#845931" stroke-width="4"/><path d="M8 23Q4 17 10 13Q11 2 19 3Q27 4 28 13Q35 24 21 25Z" fill="#45bc64" stroke="#14714b" stroke-width="1.8"/><path d="M14 14Q15 9 19 8" stroke="#b1f18f" stroke-width="3"/>'
 const land=n=>Array.from({length:12},(_,i)=>at(10+i%4*38,7+Math.floor(i/4)*38,'<rect width="38" height="38" stroke-width="1" fill="#fff"/>'+(i<n?tree:house))).join('')
 const seasons=['İlkbahar','Yaz','Sonbahar','Kış']
 Object.assign(visuals,{
 fWire:fig(360,118,draftingPad(360,118)+'<path stroke="#126889" d="M12 80L57 12 102 80ZM138 80V15H221V80M305 8L350 37 335 80H273L258 37Z" stroke-width="3"/>'+[57,180,304].map((x,i)=>words(x,105,'KLM'[i])).join(''),'K üç düz kenarla kapalı, L altta açık, M beş düz kenarla kapalı.'),
 fEqual:barePair(6,6,6), fUnequal:barePair(3,5,5),
 fDigits:cards([['24'],['006'],['180'],['009']],94,55,23),
 fMoon:phaseStrip('KLMN',[2,1,-1,0]),
 fBodies:modelOrbs(true),
 fScales:fig(397,180,[20,40].map((max,j)=>at(47,90*j,forceGauge(max,10,j?3:6)+words(-22,53,j?'B':'A'))).join(''),'A 0 ile 20 N arasında 10 aralık, ok 6. aralık sonunda. B 0 ile 40 N arasında 10 aralık, ok 3. aralık sonunda.'),
 fSlide:bars('Durana kadar alınan yol (cm)',[['P',40],['R',20],['S',60]]),
 fCell:cellPair('KL',true),
 fPoem:'Sokağın ucunda bir fırın<br>Camında buğudan bulutlar<br>Bir kapı açılır usulca<br>Uyanır bizim sokak<br><br>Bir kedi gerinir eşikte<br>Çaydanlık seslenir mutfaktan<br>Çınlar ilk bisiklet zili<br>Uyanır bizim sokak',
 fWater:fig(350,142,at(14,0,faucet+'<path d="M24 26H68" stroke-width="8"/><path d="M95 88Q76 113 95 113Q114 113 95 88Z" fill="#73c7fa"/>'+dot(95,130,5,'#73c7fa'))+'<path d="M148 68H201L187 55M201 68L187 81" stroke-width="4"/>'+at(221,0,faucet+'<path d="M39 26H53" stroke-width="9"/>'),'Soldaki musluktan damlalar düşüyor. Ok, kolu çevrilmiş ve damlatmayan musluğa yöneliyor.'),
 fMap:visuals.mapE,
 fLand:fig(378,156,land(9)+at(195,0,land(5))+words(86,146,'2005')+words(281,146,'2025'),'2005 yılında dokuz ağaç ve üç ev simgesi, 2025 yılında beş ağaç ve yedi ev simgesi.'),
 fPoster:cards([['ART CLUB','Art room','Monday · 2 p.m.'],['CHESS CLUB','Library','Friday · 3 p.m.']],190,105),
 fSigns:fig(310,146,at(79,58,dot(6,-28,6,ink)+'<path d="M4 -17L-6 3 -27 6 M-6 3L12 12 6 31 M-20 -7L4 -17 14 -5 27 -12" stroke-width="6"/>'+prohibition)+at(232,58,'<circle cx="-21" cy="10" r="13"/><circle cx="21" cy="10" r="13"/><path d="M-21 10L-11 -8 2 10H-21M2 10L14 -9H-11L-14 -16M-20 -16H-10M21 10L11 -20H21"/>'+prohibition)+words(79,132,'A')+words(232,132,'B'),'A crossed-out running person and a crossed-out bicycle.'),
 fSchedule:cards([['09.00','Maths','Ruler'],['10.00','English','Dictionary'],['11.00','Art','Brush']],124,100),
 fDesk:fig(380,112,'<path d="M13 44L26 36H106V52H26Z" fill="#f6ce6b"/><path d="M27 36V52M94 36V52"/><rect x="136" y="30" width="106" height="29" rx="3" fill="#fff2c6"/>'+Array.from({length:10},(_,i)=>'<path d="M'+(144+i*10)+' 30v'+(i%2?7:15)+'" stroke-width="1.3"/>').join('')+'<path d="M272 16H337L361 65H297Z" fill="#7bdbce"/><path d="M272 16V26L297 75H361V65M297 65V75"/><path d="M291 29H329M299 39H324"/>'+[60,189,315].map((x,i)=>words(x,100,'ABC'[i])).join(''),'A a pencil, B a ruler and C a closed book.'),
 fTeam:cards([['Ivy','Long hair','Red cap'],['Leo','Curly hair','Blue T-shirt'],['Mia','Short hair','White skirt']],130,98),
 fFamily:fig(370,170,'<path d="M67 69V48H180V69M278 29V69M180 84H278M229 84V134"/>'+[[67,84,'Emil'],[180,84,'Ria'],[278,84,'Jan'],[278,19,'Tina'],[229,146,'Mia']].map(([x,y,n])=>at(x-40,y-16,box(80,32)+words(40,21,n))).join(''),'Emil und Ria sind Geschwister. Tina ist Jans Mutter. Ria und Jan sind Mias Eltern.'),
 fTree:fig(468,148,row(seasons,117,(v,i)=>'<path d="M58 106V30M56 75L32 48M58 68L84 35" stroke="#72503b" stroke-width="6"/>'+(i===3?'':dot(58,50,39,['#dff0d0','#91cb8e','#edca74'][i]))+([0,2].includes(i)?[[48,29],[75,46],[37,60],[62,75]].map(([x,y])=>dot(x,y,i?7:5,i?'#b63a22':'#fff')).join(''):'')+words(58,131,v,14)),'İlkbaharda beyaz çiçekler, yazın yeşil yapraklar, sonbaharda elmalar, kışın çıplak dallar.'),
 fPrayer:cards([['Sabah','2'],['Öğle','?'],['İkindi','4'],['Akşam','?'],['Yatsı','?']],85,72),
 fFile:cards([['A','Ebrehe Kâbe’yi','yıkmak istedi.'],['B','Halime sütannelik','yaptı.'],['C','Saldıran ordu','başarısız oldu.']],158,105,15)
 })
}
{
 const squares=(x,w,h,partial)=>Array.from({length:w*h},(_,i)=>partial&&i>=w&&i%w?'':'<rect x="'+(x+22*(i%w))+'" y="'+(8+22*Math.floor(i/w))+'" width="22" height="22" fill="#d9f4ff" stroke="#22648b" stroke-width="1.5"/>').join('')
 const clockFace=(x,h,m)=>{
  const tip=(deg,r)=>[x+Math.sin(deg*Math.PI/180)*r,78-Math.cos(deg*Math.PI/180)*r]
  const path=(a,b,w)=>'<path stroke-width="'+w+'" d="M'+a.join(' ')+'L'+b.join(' ')+'"/>'
  return '<circle cx="'+x+'" cy="78" r="75" fill="#fff" stroke="#167984" stroke-width="6"/>'+Array.from({length:60},(_,i)=>path(tip(i*6,70),tip(i*6,i%5?67:62),i%5?1:2.4)).join('')+Array.from({length:12},(_,i)=>{const [a,b]=tip(i*30,52);return words(a,b+5,i||12,14)}).join('')+'<g data-clock="" stroke="#173e66">'+path([x,78],tip(30*h+m/2,33),5)+'<g stroke="#cc401f">'+path([x,78],tip(m*6,m%5?64:42),3)+'</g></g>'+peg(x,78)
 }
 Object.assign(visuals,{
 fMissing:svg('354 128',squares(8,6,4,false)+squares(190,7,5,true)+'<path d="M344 30V118H212" stroke-dasharray="5 4" stroke-width="1.2"/>','diagram wide','Solda altı sütun ve dört sıra. Sağda yalnız üst satırdaki yedi ve sol sütundaki beş birim kare çizili.'),
 fFrame:svg('280 155',draftingPad(280,155)+'<rect x="75" y="17" width="64" height="120" fill="#c1edff" stroke="#185988" stroke-width="3"/><circle cx="118" cy="43" r="11" stroke="none" fill="#ffb530"/><path d="M77 92L95 56 115 85 125 72 137 91V109H77Z" fill="#3dbb95" stroke="none"/><path d="M77 97Q97 77 137 104V109H77Z" fill="#177965" stroke="none"/>'+words(65,150,'A')+words(149,150,'B')+words(149,16,'C')+words(65,16,'D')+words(107,128,'8 cm',14)+words(159,80,'?'),'diagram','AB altta, 8 cm. BC sağda, uzunluğu bilinmiyor.'),
 fClocks:svg('368 160',clockFace(91,9,40)+clockFace(277,11,32),'diagram wide','Solda saat dokuzu geçmiş, yelkovan 8’de. Sağda saat on biri geçmiş, yelkovan 6’dan iki dakika ileride.'),
 fGarden:grid(9,5)
 })
}
