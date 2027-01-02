// Local play never changes exam answers, grades or teacher comments.
function catName(){
 const n=ui.adventure?.nick
 return typeof n==='string'&&n.trim()?n.trim().slice(0,22):'Pati'
}
const adventure=(()=>{
 const shelves=[
  ['Gizemli Sayılar Adası','İşlemlerle köprü kur','mat'],
  ['Uzay Görevi','Ay gözlem defterini tamamla','fen'],
  ['Hücre Dedektifi','Bitki hücresinde iz sür','fen'],
  ['Kelime Avcıları','Harflerden sözcük kur','tur'],
  ['Yazım Hataları Dedektifi','Gazete metnini düzelt','tur'],
  ['Zaman Yolculuğu','Kasabanın tarihini sırala','sos'],
  ['Harita Kâşifi','Yönleri izle, hedefi bul','sos'],
  ['Londra Macerası','Alışveriş sepetini doldur','eng'],
  ['Berlin’de Bir Gün','Almanca sohbet et','de'],
  ['Masalını Oluştur','Masal kartlarını sırala','masal'],
  ['Tarihî Mekânları Keşfet','Siyer yolculuğuna çık','pey'],
  ['Bilgi Kaçış Odası','İpuçlarını topla ve kilidi aç','bil']
 ]
 const prizes=[
  ['Gökyüzü',['Gündüz',0],['Gün batımı',1],['Yıldızlı gece',4]],
  ['Kıyafet',['Yelek',0],['Papyon',2],['Kâşif şapkası',5]],
  ['Köşe',['Kitaplık',0],['Saksı',3],['Teleskop',6]]
 ]
 const getState=()=>{
  if(!ui.adventure||typeof ui.adventure!=='object'||Array.isArray(ui.adventure))ui.adventure={}
  const a=ui.adventure
  for(const prop of ['wins','decor'])if(!Array.isArray(a[prop]))a[prop]=[]
  return a
 }
 const wins=i=>{
  const n=getState().wins[i]
  return Number.isSafeInteger(n)&&n>0?n:0
 }
 const earned=()=>Math.max(Number(getState().earned)||0,historyList.filter(t=>t.status==='done').length+shelves.reduce((a,_,i)=>a+wins(i),0))
 function room(){
  const decor=getState().decor
  const [sky,coat,corner]=prizes.map((p,i)=>Number.isInteger(decor[i])&&decor[i]>=0&&p[decor[i]+1]?.[1]<=earned()?decor[i]:0)
  const [wall,clouds,mountain,shirt]=[['#a6dff9','#fff','#55b6ac','#189c9e'],['#ffb584','#ffdf9a','#8e75ac','#c44f49'],['#233771','#455990','#1e3361','#7661bb']][sky]
  const hat=['','<path d="M205 165Q186 156 187 181L205 175L225 181Q227 156 205 165" fill="#dd483d"/><circle cx="205" cy="170" r="5" fill="#ffc041"/>','<path d="M152 68Q157 14 204 14Q252 15 258 68" fill="#f6be59"/><path d="M155 50Q203 41 255 50V63H155Z" fill="#9c5836"/><ellipse cx="206" cy="66" rx="64" ry="10" fill="#ffd579"/>'][coat]
  const items=['<path d="M312 175v-50h13v50M325 175v-57h16v57M341 175v-41h14v41" fill="#fff5b0"/><path fill="#62c4ad" d="M326 118h15v57h-15ZM370 176l-12-47 14-4 12 47Z"/><path d="M315 135h8m6-6h9m6 10h8"/>',
  '<path d="M346 152Q288 125 312 112Q333 107 346 144Q326 90 355 89Q373 86 353 144Q375 102 389 121Q394 141 346 152Z" fill="#46b387"/><path d="M348 142L351 105M348 142L378 124M348 142L320 120"/><path d="M323 142H373L365 176H331Z" fill="#fa8456"/><path d="M327 154h41" stroke="#ffdeb3" stroke-width="6"/>',
  '<path d="M336 121L312 176M336 121L365 176M336 121V176" stroke-width="5"/><g transform="rotate(-29 337 112)"><rect x="291" y="104" width="37" height="16" rx="5" fill="white"/><path d="M310 100L381 94V130L310 124Z" fill="#ffce63"/><rect x="369" y="91" width="12" height="42" rx="4" fill="#59c8c3"/></g>'][corner]
  return svg('410 229',`<g stroke="none">
   <path fill="${wall}" d="M0 0H410V229H0Z"/>
   <circle fill="#fff0a1" cx="66" cy="54" r="26"/>
   <path fill="${clouds}" d="M0 71Q21 49 44 72Q72 59 80 81H0ZM268 66Q276 44 294 53Q305 18 340 41Q357 31 365 53L392 66Z"/>
   <path fill="${mountain}" d="M0 173V119L71 86L150 139L216 77L311 125L390 77L410 110V177Z"/>
   <path fill="#fff" opacity=".55" d="M108 0H118V183H108ZM285 0H295V183H285Z"/>
   <path fill="#fec889" d="M0 176H410V229H0Z"/><path fill="#fff3dc" d="M0 175H410V188H0Z"/>
   <ellipse cx="207" cy="202" rx="124" ry="14" fill="#c77b45" opacity=".54"/></g>
   ${[27,136,252,301,369].map((x,i)=>star(x,i%2?27:69,.56,'#ffe354')).join('')}
   <g stroke="#203651" stroke-width="3.4">${items}
   <path d="M250 188Q332 200 298 141" stroke-width="21"/><path d="M250 188Q332 200 298 141" stroke="#ffae54" stroke-width="14"/>
   <path d="M155 195Q150 128 204 130Q260 130 258 195Z" fill="${shirt}"/>
   <path d="M147 201Q149 167 179 183Q188 191 185 201ZM225 201Q224 175 250 182Q264 185 264 201Z" fill="#fff0c5"/>
   <g transform="translate(11 24) scale(.82)">${clubCatFace}</g>${hat}
   <path d="M32 200H114V216H32Q17 208 32 200Z" fill="#61c6d8"/><path d="M43 183H108V200H43Q31 192 43 183Z" fill="#f88371"/><path d="M38 208H100M51 191H97" stroke="white" stroke-width="5"/>
   </g>`,'advRoomArt',prizes.map((p,i)=>p[[sky,coat,corner][i]+1][0]).join(', '))
 }
 function gameArt(i,k){
  const symbols={
   1:'<circle cx="48" cy="48" r="42" fill="#153557"/><circle cx="48" cy="48" r="28" fill="#fff4ca"/><g stroke="none" fill="#ded2a6"><circle cx="37" cy="35" r="7"/><circle cx="59" cy="55" r="9"/><circle cx="38" cy="61" r="5"/></g>'+star(73,22,.72,'#ffda73')+star(15,56,.52,'#fff'),
   2:'<path d="M12 47Q8 21 34 17Q64 7 79 30Q98 61 64 76Q20 95 12 47Z" fill="#8cdec8"/><circle cx="41" cy="45" r="16" fill="#b092ea"/><circle cx="44" cy="43" r="5" fill="#71449f"/><path d="M60 32Q64 20 71 30L74 38Q71 50 64 41ZM41 71Q35 66 40 62L53 58Q61 64 56 68Z" fill="#ffc854"/>',
   4:'<path d="M15 15H74V80H15Z" fill="#fff"/><path d="M26 29H58M26 42H60M26 56H41M26 69H39" stroke-width="4"/><circle cx="58" cy="50" r="20" fill="#8ee4ff" fill-opacity=".5" stroke-width="5"/><path d="M74 65L86 79" stroke-width="9"/>',
   5:'<circle cx="48" cy="48" r="39" fill="#ffbe51"/><circle cx="48" cy="48" r="31" fill="white"/><path d="M48 21V26M48 70V75M21 48H26M70 48H75M48 33V48L63 57" stroke-width="4"/><circle cx="48" cy="48" r="4" fill="#f38d53"/>',
   7:'<path d="M13 38H83L73 79H23Z" fill="#ffac66"/><path d="M23 40L42 12M73 40L55 12" stroke-width="6"/><path d="M34 51L36 68M48 51V68M62 51L60 68" stroke="white" stroke-width="6"/>',
   11:'<rect x="23" y="11" width="50" height="64" rx="24" fill="#b0d4eb"/><rect x="34" y="22" width="28" height="42" rx="14" fill="white"/><rect x="13" y="39" width="70" height="46" rx="12" fill="#ffcb54"/><path d="M44 63a9 9 0 1 1 8 0l3 11H41Z" fill="#243957"/>'
  }
  return symbols[i]?'<span class="bubble" style="'+theme(k)+'">'+svg('96 96',symbols[i])+'</span>':tile(k)
 }
 const keyButton=(key,text,attrs='')=>`<button type="button" data-adv="${key}" ${attrs}>${text}</button>`
 function homeRoom(edit=false,notice=''){
  const a=getState(),score=earned()
  if(a.earned!==score){a.earned=score;persist()}
  const unlock=prizes.flatMap(p=>p.slice(1)).sort((a,b)=>a[1]-b[1]).find(([,n])=>n>score)
  const outfit=prizes.map(([name,...variants],i)=>`<fieldset><legend>${name}</legend>${variants.map(([item,n],j)=>keyButton('decor-'+i+'-'+j,item+(n>score?' · '+n+' yıldız':''),`aria-pressed="${j===(a.decor[i]||0)}" ${n>score?'disabled':''}`)).join('')}</fieldset>`).join('')
  const nameHTML=escapeHtml(catName())
  const banner=`<div class="advBanner">
   <div class="advRoom" style="--room-sky:${['#a6dff9','#ffb584','#233771'][Number.isInteger(a.decor[0])?a.decor[0]:0]||'#a6dff9'}">${room()}</div><div class="advSpeech">
   <h1>${edit?'Çalışma odam':'Oyun dünyası'}</h1>
   ${edit?`<form><label for="advName">Kedimin adı</label><div><input type="text" required maxlength="22" id="advName" value="${nameHTML}"><button type="submit">Kaydet</button></div></form>`:`<p>Ben ${nameHTML}! Hangi maceraya çıkalım? İstersen oyun sırasında benden ipucu alabilirsin.</p>`}
   <div class="advActions">${btn("studioPlay","Bilgi adaları")}${keyButton(edit?'home':'edit',edit?'Oyunlara dön':'Odamı düzenle')}<span>${starBadge()} ${score} yıldız</span></div>
   <p class="advNotice" role="status">${notice|| (unlock?'Bir sonraki ödülün '+unlock[0].toLocaleLowerCase('tr')+'. '+(unlock[1]-score)+' yıldız kaldı.':'Odanın tüm eşyalarını açtın!')}</p>
   </div></div>`
  const gallery=shelves.map(([title,sub,k],i)=>keyButton('game-'+i,`${gameArt(i,k)}<span><b>${title}</b><small>${sub}</small></span>${wins(i)?'<span class="advWon" aria-label="Tamamlandı">'+starBadge()+'</span>':''}`)).join('')
  show('adventure',`<div class="adv">${btn('learn',icon('back')+'Keşfet','link')}${banner}
   ${edit?`<section class="advEdit"><h2>Odanı renklendir</h2><p>Bitirdiğin her oyun turu ve tamamladığın her yazılı veya test bir yıldız kazandırır. Seçtiğin eşya odana hemen eklenir. Yıldızların hep sende kalır.</p>${outfit}</section>`:`<section class="advShelf"><h2>Bir oyun seç</h2><div>${gallery}</div></section>`}
   <div class="advRest" role="status"></div></div>`,!edit)
  const root=main.querySelector('.adv')
  if(edit)root.querySelector('form').onsubmit=e=>{
   e.preventDefault()
   const input=root.querySelector('input')
   if(!input.value.trim()){input.value='';input.reportValidity();return}
   a.nick=input.value.trim();persist();homeRoom(true,'Adımı kaydettim!')
   main.querySelector('#advName').focus({preventScroll:true})
  }
  root.onclick=e=>{
   const key=e.target.closest('[data-adv]')?.dataset.adv
   if(!key)return
   const [item,i,j]=key.split('-')
   if(item==='edit')return homeRoom(true)
   if(item==='home')return homeRoom()
   if(item==='decor'&&prizes[i][+j+1][1]<=score){
    a.decor[i]=+j;persist();homeRoom(true,'Odanı güncelledim.')
    main.querySelector('[data-adv="'+key+'"]').focus({preventScroll:true})
   }
   if(item==='game')play(+i)
  }
  remind()
 }
 function starBadge(){return svg('36 36',star(18,18,1.05,'#ffcc49'),'advStar')}
 // Only count visible play. No timers, sounds or overlays outside this page.
 let active=0,last=0
 function remind(){
  const area=main.querySelector('.advRest')
  if(!area||document.hidden){last=0;return}
  const now=performance.now()
  if(last)active+=Math.min(16000,now-last)
  last=now
  if(active>=20*60000&&!area.firstChild){
   area.innerHTML='Biraz dinlenmek ister misin? Oyunun burada seni bekliyor. '+keyButton('rest','Tamam')
   area.querySelector('button').onclick=()=>{active=0;area.replaceChildren()}
  }
 }
 setInterval(()=>{if(last)remind()},15000)
 const rand=n=>Math.floor(Math.random()*n)
 const pick=a=>a[rand(a.length)]
 const shuffle=items=>choiceMix(items.slice())
 function scramble(items){
  const mixed=shuffle(items)
  if(mixed.every((v,j)=>v===items[j]))mixed.push(mixed.shift())
  return mixed
 }
 const out=words=>`<div class="advTrail">${words.map(w=>'<span>'+w+'</span>').join('')}</div>`
 const isCorrect=(a,b)=>String(a)===String(b)
 // Each round can ask for a chain of taps, a changing set of prompts, or a single choice.
 function task(prompt,options,answer,hint,why,layout='',picture=''){
  return {prompt,options,answer,hint,why,layout,picture}
 }
 const single=(prompt,answer,others,...args)=>task(prompt,shuffle([answer,...others]),[answer],...args)
 function island(){
  const start=rand(12)+3,multiplier=rand(4)+2,added=rand(16)+3,product=start*multiplier,end=product+added
  const candidates=[start,product,end,product+1,end+1,start+multiplier]
  for(let i=1;new Set(candidates).size<6;i++)candidates.push(start+i)
  return task('Çarpma, sonra toplama yap. Köprüyü kurmak için iki sonucu sırayla seç.',shuffle([...new Set(candidates)]),[product,end],
   'İlk taşı bulmak için '+start+' sayısını '+multiplier+' ile çarp. Sonraki taşı bulurken '+added+' ekle.',
   start+' × '+multiplier+' = '+product+' ve '+product+' + '+added+' = '+end+'.','island',out([start,'× '+multiplier,'+ '+added]))
 }
 function moon(i){
  const phases=['Yeni ay','İlk dördün','Dolunay','Son dördün'],a=i%4,b=(a+1)%4
  return task('Şemadaki evreden yaklaşık bir hafta sonra Ay hangi ana evreye geçer?',shuffle(phases),[phases[b]],
   'Kuzey üstteyken ilk dördünde sağ yarı, son dördünde sol yarı aydınlık görünür. Evrelerin döngüsünü düşün.',
   'Şemada '+phases[a].toLocaleLowerCase('tr')+' gösteriliyor. Sıradaki ana evre '+phases[b].toLocaleLowerCase('tr')+'.'+(a===0||b===0?' Yeni ayda Ay’ın aydınlık yüzü Dünya’dan görünmez. Koyu daire bu durumu temsil eder.':''),'',phaseStrip('A',[[2,1,0,-1][a]]).replace(' style="--sheet-ratio:undefined"',''))
 }
 const cellData=[
  ['Besin üretmek için ışık enerjisini kullanan yapıyı bul.','Kloroplast','Yeşil renk maddesi taşıyan organelleri incele.','Yeşil, taralı ovaller kloroplasttır.'],
  ['Hücreyi yöneten yapıyı bul.','Çekirdek','Mor, yuvarlak yapıyı incele.','Çekirdek hücrenin yönetim merkezidir.'],
  ['Su ve bazı maddeleri depolayan büyük bölmeyi bul.','Koful','Yaprak hücresinin ortasındaki geniş bölmeye bak.','Büyük açık mavi bölge kofuldur.'],
  ['Besinlerden kullanılabilir enerji elde edilmesini sağlayan, iç zarı kıvrımlı yapıyı bul.','Mitokondri','Turuncu renkli yapıların içine bak.','Turuncu renkte gösterilen kıvrımlı yapılar mitokondridir.']
 ]
 function cells(i){
  const [prompt,answer,hint,why]=cellData[i%4]
  // Keep the numbers off the organelles. Lines end inside each target.
  const coords=[[16,34,81,34],[16,76,79,76],[252,90,176,90],[252,123,171,123]]
  const order=shuffle([0,1,2,3])
  const labels=order.map((v,j)=>{
   const [x,y,tx,ty]=coords[v]
   const line='<path d="M'+x+' '+y+'L'+tx+' '+ty+'"/>'
   return '<g stroke="white" stroke-width="4">'+line+'</g><g stroke="#102c45" stroke-width="1.6">'+line+'<circle cx="'+tx+'" cy="'+ty+'" r="2" fill="white"/><circle cx="'+x+'" cy="'+y+'" r="12" fill="white"/></g>'+words(x,y+5,j+1,16)
  }).join('')
  const drawing=cellPair().split('<g data-cell="leaf">')[1].split('<g data-cell="cheek">')[0]
  const alt=order.map((v,j)=>(j+1)+'. '+['Yeşil taralı oval','Mor daire','Geniş mavi bölme','Turuncu kıvrımlı şekil'][v]).join('. ')
  const fig=svg('268 152',figPanel(268,152)+'<g transform="translate(36 0)" stroke-width="1.8">'+drawing+labels,'diagram wide',alt)
  const n=order.indexOf(i%4)+1
  return task(prompt,[1,2,3,4],[n],hint,n+'. '+answer+'. '+why,'cell',fig)
 }
 const wordClues=[
  ['IRMAK','Karışık harflerle oluşturacağın sözcük büyük bir akarsudur.','İlk harf noktasız I.'],
  ['ORMAN','Birçok ağacın bir arada bulunduğu geniş alan.','İlk harf O.'],
  ['FENER','Karanlıkta yolu aydınlatan araç.','İlk harf F, son harf R.'],
  ['KİTAP','Sayfalarında maceralara dalabilirsin.','İlk harf K.'],
  ['KÖPRÜ','Akarsuyun bir kıyısından diğerine geçmeni sağlar.','İlk harf K.'],
  ['HARİTA','Ülkeleri ve şehirleri bulmak için açarsın.','İlk harf H.']
 ]
 function wordsGame(i){
  const [word,clue,hint]=wordClues[i%wordClues.length]
  return task(clue+' Harfleri sırayla seç.',scramble([...word]),[...word],hint,'Aradığımız kelime '+word+'.','letters')
 }
 const errors=[
  ['Sen de geliyormusun?','geliyormusun?','geliyor musun?','Soru eki, kendinden önceki kelimeden ayrı yazılır.'],
  ['Babam herşey için teşekkür etti.','herşey','her şey','“Her şey” ifadesinde “şey” ayrı yazılır.'],
  ['Şimdi bir kaç fidan dikelim.','bir kaç','birkaç','“Birkaç” belirsizlik bildirirken bitişik yazılır.'],
  ['Elifde bizimle parka geldi.','Elifde','Elif de','Buradaki “de” bağlaçtır ve ayrı yazılır.'],
  ['Pazartesi günü ankaraya gidiyoruz.','ankaraya','Ankara’ya','Şehir adı büyük harfle başlar. Gelen bu ek kesme işaretiyle ayrılır.'],
  ['Dün hiç bir soru sormadım.','hiç bir','hiçbir','“Hiçbir” bitişik yazılır.']
 ]
 function spelling(i){
  const [sentence,bad,good,why]=errors[i%errors.length]
  const pieces=sentence.split(bad)
  const options=[...pieces[0].trim().split(' '),bad,...pieces[1].trim().split(' ')].filter(Boolean)
  return task('Okul gazetesinde yanlış yazılmış ifadeyi seç.',options,[bad],why,sentence.replace(bad,good)+' '+why,'letters')
 }


 function timeTrip(){
  const names=shuffle(['Kule','Okul','Müze','Tiyatro','Köprü','Çeşme']).slice(0,4)
  const year=1880+rand(60)
  const dates=names.map((x,i)=>(year+i*20+rand(16))+' · '+x)
  return task('Hayalî kasabanın yapılarını yapım tarihlerine göre en eskiden en yeniye doğru sırala.',scramble(dates),dates,
   'İlk önce en küçük yılı bul. Sonra kalan yıllardan en küçük olanı seç.','Kasabanın zaman çizelgesi '+dates.map(x=>x.split(' · ')[0]).join(' → ')+'.')
 }
 function mapGame(){
  const names=shuffle(['Park','Köprü','Müze','Kafe','Kuyu','Okul','Fırın','Büfe','Han'])
  const a=pick([-1,1]),b=pick([-3,3])
  const route=shuffle([a,b])
  const dirs={'1':'doğuya','-1':'batıya','3':'güneye','-3':'kuzeye'}
  return task('Ortadaki '+names[4]+' noktasından başla. Bir kare '+dirs[route[0]]+', sonra bir kare '+dirs[route[1]]+' git. Uğradığın iki yeri sırayla seç.',names,[names[4+route[0]],names[4+a+b]],
   'Kuzey üstte, güney altta. Doğu sağda ve batı solda.',
   names[4]+' → '+names[4+route[0]]+' → '+names[4+a+b]+'.','map','<b>↑ Kuzey</b>')
 }
 function london(){
  const items=shuffle([['bread','ekmek'],['milk','süt'],['apples','elma'],['oranges','portakal'],['eggs','yumurta'],['cheese','peynir'],['rice','pirinç'],['bananas','muz']]).slice(0,6)
  return task('Alışveriş listesini İngilizce oku. Ürünlerin Türkçe karşılıklarını sırayla sepete koy.',shuffle(items.map(x=>x[1])),items.slice(0,3).map(x=>x[1]),
   'İlk ürün '+items[0][1]+'. '+items[1][0]+' ise '+items[1][1]+' demek.',
   items.slice(0,3).map(x=>x.join(' = ')).join(', ')+'.','market','<div lang="en">'+out(items.slice(0,3).map(x=>x[0]))+'</div>')
 }
 const dialogues=[
  ['Wie heißt du?','Ich heiße Elif.','Adını soruyor.'],
  ['Wie alt bist du?','Ich bin elf Jahre alt.','Yaşını soruyor.'],
  ['Wo wohnst du?','Ich wohne in Berlin.','Nerede oturduğunu soruyor.'],
  ['Wie geht es dir?','Mir geht es gut.','Nasıl olduğunu soruyor.'],
  ['Woher kommst du?','Ich komme aus der Türkei.','Nereden geldiğini soruyor.'],
  ['Was ist das?','Das ist ein Buch.','Bir nesnenin ne olduğunu soruyor.']
 ]
 function berlin(i){
  const [question,answer,hint]=dialogues[i%dialogues.length]
  return single('Yeni arkadaşına Almanca cevap ver.',answer,shuffle(dialogues.map(x=>x[1]).filter(x=>x!==answer)).slice(0,2),hint,question+' '+answer+' '+hint,'chat','<b lang="de">'+question+'</b>')
 }
 function tales(i){
  const hero=pick(['tilki','tavşan','baykuş'])
  const plots=[
   ['Minik '+hero+' ışığı sönmüş bir yıldız buldu.','Yıldızı ışık pınarına götürdü.','Pınarda parlayan yıldız gökyüzüne döndü.'],
   ['Minik '+hero+' bir anahtar buldu.','Anahtarla sandığı açtı.','Sandıktan çıkan kuş göğe uçtu.'],
   ['Minik '+hero+' kaybolmuş bir kelebek gördü.','Kelebeğe çiçekli bahçenin yolunu gösterdi.','Kelebek bahçede ailesine kavuştu.']
  ]
  const n=i%3
  return task('Masalın başlangıcını, gelişmesini ve sonunu sırayla seç.',scramble(plots[n]),plots[n],'Kahraman önce ne buluyor ya da görüyor? Sonra ne yapıyor? En son ne değişiyor?',plots[n].join(' '),'story',taleStage([['tilki','baykuş','tavşan'].indexOf(hero),rand(3),[0,1,3][n]],'adventure'))
 }
 const visits=[
  ['Fil Vakası’nda hedef alınan Kâbe’nin bulunduğu şehre git.','Mekke','Hac için gidilen şehri düşün.','Kâbe, Mekke’dedir.'],
  ['Âmine’nin Medine ziyaretinden dönüşte vefat ettiği yere git.','Ebvâ','Mekke ile Medine arasındaki durağı ara.','Hz. Muhammed’in annesi Âmine, Ebvâ’da vefat etmiştir.'],
  ['Ümmü Süleym’in on yaşındaki Enes’i Hz. Peygamber’in yanına getirdiği şehre git.','Medine','Hicret edilen şehri düşün.','Enes bin Mâlik, Medine’de Hz. Peygamber’in yanında bulunmuştur.']
 ]
 function journey(i){
  const [q,a,h,w]=visits[i%3]
  return task(q,['Medine','Ebvâ','Mekke'],[a],h,w,'travel','<b>Yol üzerindeki duraklar</b>')
 }
 function escapeRoom(){
  const h=practiceHistory(historyList)
  const available=practicePool(keys,'all',h)
  const a=getState(),recent=new Set((Array.isArray(a.recent)?a.recent:[]))
  const fresh=available.filter(x=>!recent.has(x.k+'-'+x.idx))
  const pool=fresh.length>=3?fresh:available
  if(pool.length<3)return []
  const chosen=pickPractice(pool,3)
  a.recent=[...recent,...chosen.map(x=>x.code.slice(5)+'-'+x.idx)].slice(-90)
  persist()
  const digits=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3)
  const cards=chosen.map((ref,j)=>{
   const q=choiceQuestion(ref)
   const subject=ref.code.slice(5)
   const tip=({mat:'Sayıları ve birimleri işaretle. Senden hangi sonucu bulman isteniyor?',fen:'Gözlemi ve gözlemden çıkarabileceğin sonucu ayır.',eng:'Who, where veya when gibi soru sözcüklerini ara.',de:'Özneye ve onunla uyumlu fiile bak.',tur:'Her seçeneği metindeki ipuçlarıyla karşılaştır.'})[subject]||'Sorunun son cümlesini tekrar oku. Hangi seçeneği eleyebilirsin?'
   const c=task(q.prompt,q.choices,[q.choices[q.correct]],tip,choiceBank[subject][ref.idx].why,'lock',stimulus(q.fig))
   c.digit=digits[j]
   return c
  })
  cards.push(task('Kilit açılmayı bekliyor. Bulduğun rakamları sırayla tuşla.',[1,2,3,4,5,6,7,8,9],digits,'Üstteki üç anahtarı soldan sağa oku.','Kilit açıldı!','code'))
  return cards
 }
 const makers=[island,moon,cells,wordsGame,spelling,timeTrip,mapGame,london,berlin,tales,journey]
 function play(index){
  const [title]=shelves[index]
  let cursor=0,used=[],solved=false,awarded=false,tip='',vault=[]
  const offset=wins(index)*3
  const cards=index===11?escapeRoom():[0,1,2].map(j=>makers[index](j+offset))
  const root=()=>main.querySelector('.adv')
  function render(start=false){
   const t=cards[cursor]
   const intro=`<div class="advTop">${keyButton('home',icon('back')+'Oyunlar')}<span>${cursor+1} / ${cards.length}</span></div>`
   if(!t){
    show('adventure','<div class="adv"><h1>'+title+'</h1><p>Önce yarım kalan testlerini tamamla. Kilit için üç boş soru gerekiyor.</p>'+btn('home','Ana sayfa')+'</div>')
    return
   }
   const tiles=t.options.map((x,i)=>keyButton('pick-'+i,escapeHtml(x),`data-choice="${i}" ${used.includes(i)?'aria-pressed="true"':''} ${solved||used.includes(i)?'disabled':''}`)).join('')
   const trail=t.answer.length>1?out(t.answer.map((_,j)=>used[j]!=null?escapeHtml(t.options[used[j]]):'…')):''
   const help=solved?t.why:tip
   const next=cursor===cards.length-1?'Ödülü al':'Sonraki görev'
   const feedback=`<div class="advReply ${solved?'advOK':''}">${clubPortrait(solved?'star':'ideas')}<div role="status">${solved?'<b>Başardın!</b> ':''}${escapeHtml(help)||'İstersen birlikte düşünelim.'}</div>${solved?keyButton('next',next):keyButton('hint',escapeHtml(catName())+' ipucu ver')}</div>`
   show('adventure',`<div class="adv">${intro}<div class="advStage">
    <h1>${title}</h1><div class="advSteps">${cards.map((_,j)=>'<i class="'+(j<cursor||j===cursor&&solved?'hit':j===cursor?'now':'')+'"></i>').join('')}</div>
    ${index===11?'<div class="advKeys">Kasa şifresi '+out([0,1,2].map(j=>vault[j]||'?'))+'</div>':''}
    <p class="advPrompt">${t.prompt}</p>${t.picture?'<div class="advPicture">'+t.picture+'</div>':''}
    <div class="advGrid adv-${t.layout}" ${t.layout==='chat'?'lang="de"':''}>${tiles}</div>
    ${trail}${feedback}<div class="advRest" role="status"></div></div></div>`,start)
   root().onclick=click
   remind()
   if(solved)root().querySelector('[data-adv=next]').focus()
   else if(!start&&used.length)root().querySelector('[data-choice]:not(:disabled)')?.focus({preventScroll:true})
  }
  function click(e){
   const button=e.target.closest('[data-adv]')
   if(!button||button.disabled)return
   const [key,n]=button.dataset.adv.split('-')
   const t=cards[cursor]
   if(key==='home')return homeRoom()
   if(key==='hint'&&!solved){
    tip=t.hint
    root().querySelector('.advReply [role=status]').textContent=tip
    return
   }
   if(key==='pick'&&!solved&&!used.includes(+n)){
    if(!isCorrect(t.options[+n],t.answer[used.length])){
     tip='Tekrar dene. '+(t.layout==='lock'&&tip.startsWith('Tekrar dene.')?t.why:t.hint)
     render()
     const wrong=root().querySelector('[data-choice="'+n+'"]')
     wrong.classList.add('advWrong')
     wrong.focus({preventScroll:true})
     root().querySelector('.advReply').scrollIntoView({block:'nearest'})
     return
    }
    used.push(+n)
    solved=used.length===t.answer.length
    tip='İyi gidiyorsun. Sıradakini seç.'
    if(solved&&t.digit)vault.push(t.digit)
    if(solved&&cursor===cards.length-1&&!awarded){
     awarded=true
     const a=getState()
     a.wins[index]=wins(index)+1
     a.earned=earned();persist()
    }
    render()
    return
   }
   if(key==='next'&&solved){
    if(cursor===cards.length-1){
     show('adventure',`<div class="adv"><section class="advStage advPrize">${clubPortrait('star')}<h1>Bir yıldız kazandın!</h1><p>${title} turunu tamamladın. Yıldızın odanda seni bekliyor.</p><div class="advActions">${keyButton('edit','Odama git')}${keyButton('again','Yeniden oyna')}${keyButton('home','Oyunlar')}${index===9?btn('story','Kendi masalımı yaz'):''}</div><div class="advRest" role="status"></div></section></div>`)
     root().onclick=e=>{
      const action=e.target.closest('[data-adv]')?.dataset.adv
      if(action==='again')play(index)
      if(action==='edit'||action==='home')homeRoom(action==='edit')
     }
     remind()
     return
    }
    cursor++;used=[];solved=false;tip='';render(true)
   }
  }
  render(true)
 }
 return ()=>homeRoom()
})()
