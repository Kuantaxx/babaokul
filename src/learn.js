// The same club mascot appears on the desk and in the observatory.
const discoverySky=svg('440 268',`
 <g stroke="none" fill="#c4f5ff">${Array.from({length:39},(_,i)=>'<circle cx="'+((i*47+9)%430)+'" cy="'+((i*i*13+30)%265)+'" r="'+(1+i%3*.55)+'"/>').join('')}</g>
 <path stroke="#88cfe6" stroke-width="1.5" stroke-dasharray="5 8" d="M25 165C111 19 299 13 414 99S178 315 83 177"/>
 ${star(119,28,.82,'#ffe47a')}${star(381,149,1,'#ffe47a')}${star(63,128,.7)}${star(265,212,.75)}
 <g transform="translate(23 19) scale(.68)">
  <circle cx="60" cy="60" r="54" fill="#50b4f0"/>
  <path fill="#90dea8" d="M14 31L42 31L55 46L37 52L43 69L25 65L18 47L8 45ZM52 79L63 65L89 75L72 99L64 108ZM63 9L76 25L66 35L86 48L98 38L108 36Q92 8 63 9Z"/>
  <path d="M22 43Q27 27 42 23" stroke="#fff" stroke-width="6"/>
  <path d="M87 14A54 54 0 0 1 20 97Q100 105 87 14" stroke="none" fill="#173865" opacity=".22"/>
 </g>
 <path fill="#bee1ee" d="M278 270Q340 187 446 183V270Z"/><path stroke="none" fill="#83b2c9" d="M331 265Q374 229 453 213V270Z"/>
 <g fill="#779bb1" stroke="none"><ellipse cx="395" cy="209" rx="19" ry="6" transform="rotate(-17 395 209)"/><ellipse cx="349" cy="239" rx="14" ry="5" transform="rotate(-28 349 239)"/></g>
 <g class="skyCat"><path stroke="#ffdc86" stroke-width="6" d="M92 277C-80 160 254 312 148 179"/>
 <g transform="translate(218 125) rotate(14)">
 <rect x="-74" y="15" width="120" height="87" rx="16" fill="#83b9cc"/>
 <g fill="#fff"><path d="M-34 54Q-9 40 25 53Q80 69 99 54Q125 40 123 67Q107 93 39 87L37 101H-40V83Q-85 96-98 64Q-108 30-80 45Z"/>
 <path d="M-36 95L-40 119Q-24 138-6 119L1 104L13 121Q40 133 48 108L33 89Z"/></g>
 <path d="M-41 94H40V107H-41ZM-95 72L-77 56M94 59L103 77" fill="#ffb55a" stroke-width="4"/>
 <rect x="-17" y="75" width="33" height="25" rx="5" fill="#69c5b1"/><path stroke="white" d="M-10 84H8M-10 90H-1"/>
 <circle cy="-12" r="83" fill="#f6ffff" stroke-width="4"/><circle cy="-12" r="74" fill="#8ed8f6"/>
 <g transform="translate(-139 -62) scale(.59)">${clubCatFace}</g>
 <path stroke="#fff" stroke-width="6" d="M-56-46Q-42-73-15-76M-4-77L2-77"/>
 <rect x="-89" y="-23" width="15" height="38" rx="7" fill="#fcaa63"/>
 <rect x="74" y="-23" width="15" height="38" rx="7" fill="#fcaa63"/>
 </g></g>
 ${star(349,64,1.3,'#fed983')}${star(331,86,.62)}
`,'discoverySky')
const discoveryArt={
 mat:svg('160 132',`<path stroke="white" stroke-width="12" d="M13 59H43M28 51H38M108 104H149M129 96H140"/><g transform="rotate(10 80 67)">
 <path d="M53 64L69 106H92L107 64" fill="#ffb35f"/>
 <path d="M66 100Q11 36 53 15Q80-1 107 15Q149 36 94 100Z" fill="#fa7759"/>
 <path d="M71 100C46 46 54 10 80 8C106 10 114 46 89 100Z" fill="#ffe37f"/>
 <rect x="66" y="105" width="28" height="20" rx="5" fill="#cf9259"/><rect x="62" y="99" width="36" height="9" rx="4" fill="#fbd095"/>
 <path d="M68 45H92M80 33V57" stroke-width="6"/></g>${star(126,20,.7)}${star(28,94,.7,'#ffcc48')}`,'discoveryArt'),
 tur:svg('160 132',`<path stroke="none" d="M2 109Q68 49 158 105L158 132H2Z" fill="#9cd0ac"/>
 ${[[34,69],[73,51],[126,74]].map(([x,y])=>'<g transform="translate('+x+' '+y+')"><path d="M-6 36H6V4H-6Z" fill="#cf945c"/><path fill="#4fae8e" d="M-11-7L0-43L20-4L14-6L26 21L-25 18Z"/></g>').join('')}
 <path d="M105 86L136 115" stroke="#243e36" stroke-width="21"/><path d="M105 86L136 115" stroke="#ffa768" stroke-width="15"/>
 <circle cx="80" cy="62" r="39" fill="#fff" fill-opacity=".89" stroke-width="5"/><path d="M65 57Q60 34 81 36C105 36 97 57 88 60Q79 63 79 72M79 81V82" stroke-width="7"/>
 ${star(25,23,.75)}${star(138,33,.75,'#ffe195')}`,'discoveryArt')
}
const discoveryLabs=[
 ['FB.5.2.1','Dinamometre'],['FB.5.2.3','Dünya ve Ay'],['FB.5.2.4','Sürtünme'],['FB.5.3.1','3B Hücre'],['FB.5.1.3','Ay’ın evreleri']
]
const gamesList={mat:['Sayı Balonu','Kestirme bir işlem yolu seç, balonu uçur.'],tur:['İpucu Ormanı','Öyküden kanıt topla, kelimenin anlamını bul.']}
const studyRoutes={
 mat:['Sayıyı yuvarla, farkı düzelt','Bir kutuda 198, diğerinde 47 boncuk var. Toplam kaç boncuk var?','198’i 200’e tamamla. Eklediğin iki boncuğu sonunda geri al.','200 + 47 = 247. Gerçekte iki eksik olduğu için 247 − 2 = 245 boncuk.'],
 fen:['Ölçekte aralıkları say','Bir dinamometrede 0 ile 20 N arasında 10 eşit aralık var. İbre sıfırdan sonra 4. çizgide. Ölçüm kaç N?','Önce bir aralığın değerini bul. Sonra sıfırdan itibaren kaç aralık geçtiğine bak.','20 ÷ 10 = 2 N. Dört aralık, 4 × 2 = 8 N gösterir.'],
 tur:['Tahminini metinde dene','“Bahçeyi öyle özenle süpürdü ki yerde tek bir yaprak bile kalmadı.” Özenle ne demek?','Yerde yaprak kalmaması sana ne düşündürüyor? Aklına gelen sözü “özenle” yerine koyup cümleyi yeniden oku.','“Dikkatle” uygundur. Tek bir yaprak bile kalmaması bu yorumu destekler.'],
 sos:['Önce başlangıç noktasını bul','Kuzeyin üstte olduğu kareli bir krokide park okulun bir kare batısında, eczane parkın bir kare kuzeyinde. Eczane okulun hangi yönünde?','Okulu ortaya çiz. Önce sola, sonra yukarı birer ok çiz.','Krokide eczane okulun sol üstünde kalır. Kuzeyin üstte gösterildiği krokide bu yön kuzeybatıdır.'],
 eng:['Soru sözcüğünü izle','Mia plays chess in the library on Fridays. Where does Mia play chess?','“Where” yer sorar. Zamanı bildiren kelimeleri ayır.','Mia plays chess in the library. Yer ifadesi “in the library”, zaman ifadesi “on Fridays”tir.'],
 de:['Kişiyi değiştir, fiili kontrol et','Lina, “Ich wohne in Berlin.” diyor. Lina’nın nerede yaşadığını Almanca bir cümleyle anlat.','“Ich” yerine “Lina” yaz. “wohnen” fiilinin üçüncü tekil kişi biçimini düşün.','Lina wohnt in Berlin. Lina tek bir kişidir, bu yüzden “wohne” yerine “wohnt” kullanılır.'],
 din:['Davranıştan kavrama git','Selim namazdan önce saati kontrol ediyor. Ardından Kâbe yönüne dönüyor. Hangi iki hazırlık şartını gözetiyor?','Her hareketin amacını bir sözcükle yaz. İlk hareket zamanla, ikincisi yönle ilgilidir.','İlki vakit, ikincisi istikbâl-i kıbledir. Selim namaz vaktinin girdiğini kontrol edip kıbleye yönelir.'],
 pey:['Davranışı günlük hayata taşı','Bir çocuk konuşurken onu dikkatle dinlemek hangi değeri gösterir? Sınıfından bir örnek düşün.','Önce davranışın çocuğa ne hissettireceğini düşün. Sonra aynı değeri gösteren somut bir örnek ver.','Çocuk önemsendiğini hisseder. Bu bir saygı örneğidir. Sınıfta arkadaşımın sözünü kesmeden dinlerim.'],
 masal:['Kahramanın amacını sor','Bir anlatıda konuşan bir kuş, terziyi kayıp iğnesine götürüyor. Başka bir anlatıda da konuşan bir kuş bir milletin göç yolunu bulmasını sağlıyor. Hangisi destana daha yakın?','İki parçada da olağanüstülük var. Olayın kimlerin yaşamını değiştirdiğine bak.','İkinci parça bir milletin göçünü anlattığı için destana daha yakındır. İlkinde terzinin kişisel sorunu çözülür.']
}
function studyLinks(k){
 const action=k==='masal'?btn('work:masal','Masalı tamamla','pill'):k==='fen'?btn('lab',icon('explore')+'Fen laboratuvarı','pill'):gamesList[k]?btn('game:'+k,icon('explore')+gamesList[k][0],'pill'):''
 return action+(studyRoutes[k]?btn('method:'+k,'Çözüm ipucu','pill'):'')
}
function labFollowUp(lost){
 const links=discoveryLabs.map(([code,title],i)=>lost.some(x=>x.code===code)?btn('lab:'+i,icon('explore')+title,'btn'):'').join('')
 return links?'<h3>Bu konuları deneyerek çalış</h3><div class="row actions">'+links+'</div>':''
}
function methodView(k){
 const [title,task,hint,answer]=studyRoutes[k]
 popup.innerHTML=`<section class="routePopup"><div class="row spread">${tile(k)}${btn('close','Kapat','btn')}</div><h2 id="routeName">${title}</h2><p>${task}</p><details><summary>İpucu al</summary><p>${hint}</p></details><details><summary>Çözümü gör</summary><p>${answer}</p></details>${page==='learn'?btn('choose:'+k,shortName(k)+' yazılıları'+icon('arrow'),'primary'):''}</section>`
 popup.setAttribute('aria-labelledby','routeName')
 popup.addEventListener('close',()=>popup.removeAttribute('aria-labelledby'),{once:true})
 popup.showModal()
}
function learnView(){
 show('learn',`<div class="discover">
  <section class="skyPanel"><div><h1>Fen laboratuvarı</h1>
  <p>Hücrenin içine bak, Ay’ın değişimini izle veya kuvveti ölç.</p>
  <div>${[3,4,0,1,2].map(i=>btn('lab:'+i,discoveryLabs[i][1]+icon('arrow'),'skyLink')).join('')}</div></div>${discoverySky}</section>
 ${studyDoor()}<div class="pathExplore">${btn('tutor',clubPortrait('ideas')+'Özel öğretmenim','pathLink')}${btn('labPlus',clubPortrait('flask')+'Deneylerim','pathLink')}${btn('scienceBase',clubPortrait('flask')+'Bilim üssü','pathLink')}${btn('mathPort',clubPortrait('star')+'Matematik limanı','pathLink')}${btn('mathDesk',clubPortrait('write')+'Matematik masası','pathLink')}${btn('adventure',clubPortrait('star')+'Oyun dünyası','pathLink')}${btn('path',clubPortrait('compass')+'Öğrenme haritam','pathLink')}</div>
  ${clubShelf()}
  <h2 id="gamesHeading" tabindex="-1"><span class="activityArt" aria-hidden="true"></span>Oyunla öğren</h2><div class="gameShelf">${Object.entries(gamesList).map(([k,[title,desc]])=>btn('game:'+k,discoveryArt[k]+'<span><b>'+title+'</b><span>'+desc+'</span><strong>Oyna '+icon('arrow')+'</strong></span>','playRoute '+k)).join('')}</div>
  <h2>Çözüm ipuçları</h2><p>Bir ders seç. Önce kendin dene, sonra çözüm yoluna bak.</p>
  <div class="routeList">${Object.entries(studyRoutes).map(([k,[title]])=>btn('method:'+k,tile(k)+'<span><small>'+shortName(k)+'</small>'+title+'</span>'+icon('arrow'),'routePick')).join('')}</div></div>`)
}
function discoveryStats(){
 const rows=studioProgress()+Object.entries(gamesList).map(([k,[title]])=>{
  const s=ui.gameLog?.[k]
  if(!s)return ''
  return btn('game:'+k,'<span>'+title+'<small>'+Number(s.trip)+'. tur · '+Number(s.done)+' / 5 durak</small></span>'+icon('arrow'),'topic row spread single')
 }).join('')+discoveryLabs.map(([,title],i)=>{
  const n=Number(ui.labLog?.[i]||0)
  const progress=ui.applyLog?.[i]
  if(!n&&!progress?.solved)return ''
  const note=progress?.solved?(i<3?' · Yeni sorularda yardımsız ':' · Yardımsız ')+Number(progress.solo)+' / '+Number(progress.solved):''
  return btn('lab:'+i,'<span>'+title+'<small>'+n+' / '+labLevels[i].length+' görev tamamlandı'+note+'</small></span>'+icon('arrow'),'topic row spread single')
 }).join('')
 return rows?'<section class="panel"><h2>Keşfet</h2><p>Kaldığın yerden devam etmek veya tekrar denemek için bir çalışma seç.</p>'+rows+'</section>':''
}
