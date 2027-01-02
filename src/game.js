// Two short expeditions. Only numeric progress and a shuffle seed are persisted.
const gameView=(()=>{
 const memory={}
 const rounds=5
 const texts=[
  ['tenha','Yağmur dindiğinde park çok <b>tenhaydı</b>.','Parktaki bütün salıncaklar yağmurdan ıslanmıştı.','Koca parkta bir tek ben vardım.','Bulutların arasından güneş görünüyordu.','Kalabalık olmayan','Çamurlu','Aydınlık','Koca bir yerde tek insanın bulunması, oranın ne kadar boş olduğunu gösterir.'],
  ['özenli','Suna kartpostalı <b>özenli</b> bir şekilde hazırladı.','Öğleden sonra odasına geçip çalışma masasına oturdu.','Yazdığı harflerin boyunu tek tek ölçtü.','Kartı kuzenine yolladı.','Dikkatli ve titiz','Hızlı ve aceleci','İstekli ve heyecanlı','Harflerin boyunu tek tek ölçmesi, işine gösterdiği dikkati anlatır.'],
  ['soluk','Sandıktan çıkan fotoğraftaki renkler <b>soluktu</b>.','Fotoğrafta denizde ilerleyen büyük bir yelkenli vardı.','Kırmızı bayrak bile neredeyse beyaza dönmüştü.','Sandığın kapağında gemi resmi vardı.','Canlılığını yitirmiş','İç içe geçmiş','Koyu ve parlak','Kırmızının neredeyse beyaz görünmesi rengin canlılığını kaybettiğini gösterir.'],
  ['onarım','Bisikletim <b>onarım</b> gerektiriyordu.','Sahildeki bisiklet yarışına üç gün kalmıştı.','Kırılan pedalını tamir ettirmem gerekiyordu.','Bisikletimin rengi maviydi.','Tamir','Temizlik','Yarış hazırlığı','Seçtiğin cümledeki tamir sözü aynı işlemi başka bir sözcükle anlatır.'],
  ['telaş','Emir birden <b>telaşa</b> kapıldı.','Öğretmen yoklama defterini masanın çekmecesine koydu.','Servise geç kalma korkusuyla apar topar koştu.','Çantasının yanında mavi bir kalem vardı.','Kaygıyla karışık acele','Büyük bir sevinç','Dinlenme isteği','Servisi kaçırma korkusu ve aceleyle koşması, Emir’in duygusunu birlikte gösterir.'],
  ['bocalamak','Ada, sunumun başında biraz <b>bocaladı</b>.','Konuşmasını yirmi iki sınıf arkadaşı dinliyordu.','Söze neyle başlayacağını bir türlü bilemedi.','Sunumda büyük gezegenlerin özelliklerini anlatacaktı.','Ne yapacağını şaşırmak','Sözünü tamamlamak','Dinleyeni güldürmek','Söze nasıl başlayacağına karar verememesi, şaşırıp kaldığını anlatır.'],
  ['durulmak','Fırtınadan sonra deniz <b>duruldu</b>.','Biz iskelede bekliyorduk.','Az önce kabaran dalgalar yatıştı, su ayna gibi oldu.','İki martı teknelerin üzerinde daireler çiziyordu.','Sakinleşmek','Isınmak','Derinleşmek','Dalgaların yatışması, denizin sakinleştiğini gösteriyor.'],
  ['cılız','Tünelin ucundan <b>cılız</b> bir ses geldi.','Tünelin duvarları farklı boylardaki taşlarla örülüydü.','Kulak kabarttığımız hâlde sesi güçlükle duyduk.','Saat henüz öğlen olmamıştı.','Zayıf ve az duyulan','Yankılı ve gür','Anlaşılır ve net','Dinlemek için çaba göstermelerine rağmen sesi zor duymaları sesin zayıflığını anlatır.'],
  ['özlem','Deniz, uzak köydeki dedesine <b>özlem</b> duyuyordu.','Dedesi bahçesinde domates yetiştiriyordu.','Her sabah ona yeniden sarılacağı günü hayal ediyordu.','Babası da o köyün taş evlerinden birinde büyümüştü.','Yeniden kavuşma isteği','Başarısından dolayı övünme','Başına bir iş geleceği korkusu','Her sabah yeniden sarılmayı düşlemesi, kavuşmayı ne kadar istediğini anlatır.'],
  ['bereketli','Bu yıl elma hasadı çok <b>bereketli</b> geçti.','Bahçedeki yaşlı ağaçların bir kısmını dedem dikmişti.','Elmalar o kadar çoktu ki kasalar yetmedi.','Bahçede bir de taş kuyu vardı.','Bol ürün veren','Az ürün veren','Uzun zaman alan','Kasaların bile yetmemesi ürünün ne kadar çok olduğunu gösterir.'],
  ['yadırgamak','Mert, farklı renkteki ayakkabılarımı <b>yadırgadı</b>.','Okula kadar yolun büyük kısmını birlikte yürüdük.','Bir ayağımda sarı, ötekinde mavi ayakkabı olmasını alışılmadık bulduğunu söyledi.','Kaldırımda yapraklar vardı.','Tuhaf bulmak','Çok beğenmek','Taklit etmek','Alışılmadık bulmak, sözcüğün anlamını doğrudan açıklar.'],
  ['aksamak','Atölyedeki işler biraz <b>aksadı</b>.','Atölyemiz müzenin yanındaydı.','Plana uyamadık, teslim günü ertelendi.','Hazırladığımız kutuların hepsine adımızı yazmıştık.','Düzenli ilerleyememek','Daha hızlı bitmek','Daha güzel olmak','Planda gecikme ve erteleme olması işin düzenli ilerlemediğini gösterir.'],
  ['sezinlemek','Ela, arkadaşlarının ona bir sürpriz hazırladığını <b>sezinledi</b>.','Masada, Ela’nın geçen hafta getirdiği üç kitap duruyordu.','Kimse ona bir şey söylemedi ama arkadaşlarının fısıldaşmaları Ela’ya bir ipucu verdi.','Pencerenin önünde bir saksı vardı.','İpuçlarından yola çıkarak hissetmek','Kesin olarak bilmek','Herkese duyurmak','Ela’ya kimse söylememiş. Fısıldaşmaları duyunca bir sonuca varmış ama henüz emin değil.'],
  ['yalın','Öğretmenimiz gezimizi <b>yalın</b> bir dille anlattı.','Gezi cuma günü yapılmıştı.','Süslü sözlerden uzak, sade cümleler kurdu.','Sınıfımızda gezdiğimiz yerleri gösteren bir harita asılıydı.','Sade, gösterişsiz','Ayrıntılarla süslenmiş','Güç anlaşılır','Sade sözcüğü, anlatımın süsten uzak olduğunu açıklıyor.'],
  ['özgün','Zeynep’in tasarımı çok <b>özgündü</b>.','Tasarımını yaparken renkli kâğıtlar ve kumaş parçaları kullandı.','Benzerini görmemiştik, fikir tamamen ona aitti.','Çizimini panoya astı.','Kendine özgü','Aynısı yapılmış','Henüz bitmemiş','Fikrin Zeynep’e ait olması ve başka örneğe benzememesi belirleyici ipuçlarıdır.']
 ]
 // x is an even number or a multiple of four where the strategy requires it.
 function arithmetic(type,draw){
  let x=draw(24,86), d=draw(1,3), y=100-d
  const cases=[
   ()=>[x+' + '+y,x+y,[x+' + 100 − '+d,x+' + 100 + '+d,x+' + 90 − '+d],
   y+' sayısını 100’e tamamla. Kaç fazla ekledin?',
   'Önce '+(x+100)+' bulursun. Fazladan eklediğin '+d+' sayısını geri çıkar.',
   'Toplamı dengele',x+' + 100 = '+(x+100)+' olduğuna göre '+(x+100)+' − '+d+' = '+(x+y)+'.'],
   ()=>{
    x+=100
    return [x+' − '+y,x-y,[x+' − 100 + '+d,x+' − 100 − '+d,x+' − 90 + '+d],
    y+' yerine 100 çıkarırsan küçük bir miktarı fazla çıkarmış olursun.',
    'Önce '+(x-100)+' bulursun. Fazladan çıkardığın '+d+' sayısını geri ekle.',
    'Fazla çıkanı geri ekle',x+' − 100 = '+(x-100)+' olduğuna göre '+(x-100)+' + '+d+' = '+(x-y)+'.']
   },
   ()=>{
    x=draw(7,39)*2
    return [x+' × 5',x*5,[x+' × 10 ÷ 2',x+' × 10 − 5',x+' × 2 + 5'],
    '5 sayısı 10’un yarısıdır. Çarpımı da yarıya indirebilirsin.',
    x+' × 10 = '+(x*10)+'. Bu sayıyı iki eşit parçaya böl.',
    'On katının yarısı',x+' × 5 = '+(x*10)+' ÷ 2 = '+(x*5)+'. Önce '+x+' sayısını ikiye bölüp sonra 10 ile de çarpabilirsin.']
   },
   ()=>{
    x=draw(12,47)
    return [x+' × 9',x*9,[x+' × 10 − '+x,x+' × 10 − 1',x+' × 10 + '+x],
    '9 grup için 10 grup düşün. Bir grubu çıkar.',
    '10 grup '+(x*10)+' eder. Bir grupta '+x+' tane var.',
    'Bir grup eksilt',x+' × 9 = '+(x*10)+' − '+x+' = '+(x*9)+'. Bir grubu çıkarmak için grup büyüklüğünü çıkarırsın.']
   },
   ()=>{
    x=draw(3,12)*4
    return [x+' × 25',x*25,[x+' ÷ 4 × 100',x+' × 100 ÷ 2',x+' ÷ 4 × 10'],
    '4 tane 25, bir yüzlük oluşturur. Kaç tane dörtlü grup var?',
    x+' ÷ 4 = '+(x/4)+'. Her grup 100 eder.',
    'Dörtlü gruplar kur',x+' × 25 = '+(x/4)+' × 100 = '+(x*25)+'. Önce 100 ile çarpıp sonra 4’e de bölebilirsin.']
   }
  ]
  const [task,answer,paths,h1,h2,strategy,reason]=cases[type]()
  return {task,answer,paths,h1,h2,strategy,reason}
 }

 function journey(mat,seed,trip){
  // Keep the same puzzle after reload. Each Turkish term appears once per three trips.
  let state=seed
  const draw=(a,b)=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return a+Math.floor((b-a+1)*state/4294967296)}
  function mix(arr){
   for(let j=arr.length-1;j>0;j--){
    const pos=draw(0,j)
    ;[arr[j],arr[pos]]=[arr[pos],arr[j]]
   }
   return arr
  }
  const deck=mat?[0,1,2,3,4]:mix(texts.map((x,i)=>i)).slice((trip%3)*rounds,(trip%3+1)*rounds)
  return deck.map(i=>{
   const [word,sentence,other,proof,extra,sense,wrong,wrong2,why]=texts[i]
   const q=mat?arithmetic(i,draw):{
    task:sentence,paths:[proof,other,extra],answers:[sense,wrong,wrong2],
    h1:'Kalın yazılan sözcüğü geçici olarak kapat. Hangi cümle onun anlamını açıklıyor?',
    h2:'“'+word+'” yerine seçeneklerdeki anlamları düşün. Seçtiğin kanıtla hangisi uyuşuyor?',
    reason:why,strategy:word[0].toLocaleUpperCase('tr')+word.slice(1)
   }
   return {...q,order:mix([0,1,2]),options:mix([0,1,2])}
  })
 }
 function scenery(mat){
  const tree=(x,y,r,color)=>'<g transform="translate('+x+' '+y+') scale('+r+')"><path fill="#504448" d="M-3 4v-32h6V4z"/><path fill="'+color+'" d="M0-97l-18 40h6l-14 24h11L-33-6Q0 1 33-6L15-33h11L12-57h6Z"/></g>'
  const cloud='<path d="M0 0q5-19 26-14c4-28 47-29 51 0q22-6 30 14Z"/>'
  const hut='<path fill="#fff2c6" d="M0 0h47v35H0Z"/><path fill="#ce6660" d="M-5 5l29-25L53 5Z"/><path fill="#79454c" d="M5 35V14h12v21M25 14h15v12H25Z"/>'
  const hills='<path fill="#6db9b2" d="M0 174L133 70l91 79 110-86 156 123 212-89 119 57 76-92L1000 148V200H0Z"/><path fill="#fff" d="M85 108l48-38 40 35-25-6-12 12-18-12zM296 93l38-30 48 38-38-10-13 10-9-15ZM866 100l31-38 58 48-44-19-15 18-11-17Z"/>'
  const route=mat?hills:Array.from({length:35},(_,i)=>tree(i*30,180,[.8,1.15,1,.55][i%4],i%2?'#6caaa1':'#4e9a90')).join('')
  return '<svg class="gmScenery" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><g fill="#fff" opacity=".8"><g transform="translate(122 52)">'+cloud+'</g><g transform="translate(378 39) scale(.68)">'+cloud+'</g><g transform="translate(752 62) scale(1.4)">'+cloud+'</g></g><circle cx="682" cy="59" r="42" fill="#fff7cd"/><path fill="#9fd2c5" d="M0 83Q125 55 300 133T657 104T1000 112V200H0Z"/>'+route+'<path fill="#398978" d="M0 120Q146 91 370 155T748 145Q907 91 1000 124V200H0Z"/><g transform="translate(180 136)">'+hut+'</g><g transform="translate(804 156) scale(.75)">'+hut+'</g><path fill="#23695e" d="M0 160Q190 132 377 170T729 171T1000 151V200H0Z"/>'+[10,38,81,161,250,280,477,724,750,865,952,994].map((x,i)=>tree(x,211,[1.6,.92,1.25,.7,.5,.89][i%6],i%2?'#205a51':'#234c48')).join('')+'</svg>'
 }
 function mascot(mat){
  return svg('100 120',mat?
   '<path d="M34 74l5 21h22l5-21" stroke-width="3"/><path fill="#fb7353" d="M34 75C-4 48 11 4 50 4s54 44 16 71Z"/><path fill="#fff7cd" d="M50 4C21 6 16 42 41 75h18C84 42 79 6 50 4Z"/><path fill="#ffc052" d="M50 4Q34 16 46 75h8Q66 16 50 4Z"/><path d="M15 46Q50 63 85 46Q81 60 66 75H34Q19 59 15 46Z" fill="#eb5847"/><path fill="#fff4cd" d="M37 97V77l8 6h10l8-6v20Z"/><path stroke-width="4" d="M45 89h.1M55 89h.1"/><path d="M32 94H68L64 113H36Z" fill="#e49245"/><rect x="31" y="93" width="38" height="6" rx="3" fill="#ffcb76"/>':
   '<path fill="#ab704b" d="M22 45L15 18l23 11q12-5 24 0l23-11-7 27Q98 110 50 110T22 45Z"/><ellipse cx="50" cy="79" rx="21" ry="26" fill="#fce4b2"/><path fill="#92563a" d="M24 59Q1 65 6 99Q29 93 30 70M76 59Q99 65 94 99Q71 93 70 70"/><path fill="#f5ab41" d="M39 104q-11-3-9 8h14v-6M61 104q11-3 9 8H56v-6"/><path d="M27 68Q50 81 73 68L71 78Q50 91 29 78Z" fill="#e66844"/><circle cx="34" cy="52" r="18" fill="#fff"/><circle cx="66" cy="52" r="18" fill="#fff"/><path stroke-width="10" d="M36 52h.1M64 52h.1"/><path fill="#ffb64e" d="M43 63l7 8 7-8-7-6Z"/>','gmMascot')
 }


 return function gameView(mode,fromCoach=false){
  const mat=mode==='mat'
  const key='yk-gezi-v1-'+(mat?'mat':'tur')+profileSuffix
  const seed=()=>Math.floor(Math.random()*4294967296)
  const fresh=(trip=0,fromSeed=seed())=>({trip,seed:fromSeed,i:0,stage:0,help:[],hint:false,summary:false})
  let s=memory[key]
  if(!s)try{s=JSON.parse(localStorage.getItem(key))}catch{}
  if(!s||![s.seed,s.trip,s.i,s.stage].every(n=>Number.isSafeInteger(n)&&n>=0)||s.i>=rounds||s.stage>2||!Array.isArray(s.help))s=fresh()
  const deck=journey(mat,s.seed,s.trip)
  const title=mat?'Sayı Balonu':'İpucu Ormanı'
  show('game','<div class="gmBoard '+(mat?'gmMath':'gmWord')+'"><div class="row spread">'+btn(fromCoach?'coach':'learn',icon('back')+(fromCoach?'Kişisel çalışmam':'Keşfet'),'link')+'<b>'+(s.trip+1)+'. tur</b></div><div class="gmMap">'+scenery(mat)+'<div class="gmTrack"></div><div class="gmFly">'+mascot(mat)+'</div></div><section class="gmPanel"></section></div>')
  const root=main.querySelector('.gmBoard'),box=root.querySelector('.gmPanel')
  const saveGame=()=>{
   memory[key]=s
   const log=ui.gameLog??={}
   const done=s.i+Number(s.stage===2)
   if(log[mode]?.done!==done||log[mode]?.trip!==s.trip+1){
    log[mode]={trip:s.trip+1,done}
    persist()
   }
   try{localStorage.setItem(key,JSON.stringify(s))}catch{warn()}}
  const render=(focus=true)=>{
   saveGame()
   const done=s.i+(s.stage===2?1:0)
   root.querySelector('.gmTrack').innerHTML=Array.from({length:rounds+1},(_,i)=>'<span class="'+(i<=done?'gmDone':'')+'" aria-hidden="true">'+(i===0?icon('flag'):i<=done?icon('check'):i)+'</span>').join('')
   root.querySelector('.gmFly').style.left=(9+done*82/rounds)+'%'
   const q=deck[s.i]
   const finish=s.i===rounds-1
   const question=s.stage?(mat?'Sonuç kaç?':'“'+q.strategy+'” burada hangi anlama geliyor?'):mat?'Hangi yol aynı sonucu verir?':'Kalın sözcüğün anlamını en iyi açıklayan cümleyi seç.'
   const hint=s.stage?q.h2:q.h1
   const controls=s.stage&&mat?'<form class="gmInput"><input type="text" inputmode="numeric" maxlength="5" autocomplete="off" aria-label="İşlemin sonucu" placeholder="Sonuç" required><button class="primary">Kontrol et</button></form>':
    '<div class="gmChoices">'+(s.stage?q.options:q.order).map(i=>'<button type="button" data-pick="'+i+'">'+(s.stage?q.answers:q.paths)[i]+'</button>').join('')+'</div>'

   const head='<div class="gmHeading"><h1>'+title+'</h1><b>'+done+' / 5 durak</b></div>'
   if(s.summary){
    box.innerHTML=head+clubPortrait('star')+'<h2 tabindex="-1">Yolculuk tamamlandı!</h2><p>5 durağın '+(rounds-s.help.filter(Boolean).length)+' tanesini ilk denemede yardımsız geçtin. '+(s.help.some(Boolean)?'Yıldızlı durakları bir kez daha inceleyebilirsin.':'Tüm durakları kendi başına tamamladın!')+'</p><div class="gmEnd">'+deck.map((r,i)=>'<details><summary>'+(s.help[i]?'★ ':'')+(mat?r.task+' = '+r.answer:r.strategy)+' · '+(mat?r.strategy:r.answers[0])+'</summary>'+(mat?'':r.task+' '+r.paths[0]+'<br>')+r.reason+'</details>').join('')+'</div><button class="primary" data-new>'+icon('repeat')+' Yeni tur</button>'
   }else{
    box.innerHTML=head+'<div class="gmTask">'+q.task+'</div>'+
      (s.stage?'<div class="gmChosen">'+icon('check')+q.paths[0]+'</div>':'')+
      (s.stage===2?'<div class="gmReward"><h2 tabindex="-1">'+q.strategy+(mat?'':' · '+q.answers[0])+'</h2>'+q.reason+'</div><button class="primary" data-next>'+(finish?'Turu tamamla':'Sonraki durak')+icon('arrow')+'</button>':
      '<h2 tabindex="-1"><small>ADIM '+(s.stage+1)+' / 2</small>'+question+'</h2>'+controls+
      '<div class="gmResponse" aria-live="polite"></div><button class="link" data-hint aria-expanded="'+!!s.hint+'">'+icon('help')+'<span>'+(s.hint?'İpucunu kapat':'İpucu al')+'</span></button><div class="gmHint" '+(s.hint?'':'hidden')+'>'+hint+'</div>')
   }
   if(focus){
    const current=box.querySelector('h2')
    current.focus({preventScroll:true})
    if(current.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'})
   }
  }
  const submit=(correct,bad)=>{
   if(correct){
    s.stage++;s.hint=false
    if(s.stage===2)recordActivity(title+' · '+(s.i+1)+'. durak',!s.help[s.i])
    render()
   }else{
    s.help[s.i]=true
    saveGame()
    if(bad)bad.classList.add('gmTry')
    const feedback=box.querySelector('.gmResponse')
    feedback.textContent=mat?(s.stage?'İşlemi bir kez daha kontrol et. '+deck[s.i].h2:'Bu yol sonucu değiştiriyor. '+deck[s.i].h1):(s.stage?'Bu anlam kanıtla uyuşmuyor. Cümleyi bir kez daha oku.':'Bu cümle başka bir ayrıntı veriyor. Sözcüğün anlamına odaklan.')
   }
  }
  box.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return
   if(b.hasAttribute('data-pick'))submit(b.dataset.pick==='0',b)
   if(b.hasAttribute('data-hint')){
    s.hint=!s.hint
    if(s.hint)s.help[s.i]=true
    box.querySelector('.gmHint').hidden=!s.hint
    b.setAttribute('aria-expanded',s.hint)
    b.querySelector('span').textContent=s.hint?'İpucunu kapat':'İpucu al'
    saveGame()
   }
   if(b.hasAttribute('data-next')){
    if(s.i+1===rounds)s.summary=true
    else{s.i++;s.stage=0}
    render()
   }
   if(b.hasAttribute('data-new')){
    memory[key]=fresh(s.trip+1,mat||s.trip%3===2?seed():s.seed)
    gameView(mode,fromCoach)
    main.querySelector('.gmPanel h2').focus({preventScroll:true})
   }
  })
  box.addEventListener('submit',e=>{
   e.preventDefault()
   const input=e.target.querySelector('input'),v=input.value.trim()
   if(!/^\d+$/.test(v)){
    box.querySelector('.gmResponse').textContent='Sadece rakamları kullanarak yaz.'
    input.select()
    return
   }
   const ok=Number(v)===deck[s.i].answer
   submit(ok)
   if(!ok){input.focus();input.select()}
  })
  render(false)
 }
})()

