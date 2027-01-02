// Local maths studio. Each trial is a working model, not a graded exam.
function mathDesk(topic='kesir'){
 const tabs={kesir:'Kesirler',aci:'Açıölçer',bahce:'Alan ve çevre',sayi:'Basamaklar',market:'Market',islem:'İşlem kontrolü',defter:'Defterim'}
 const first=Object.hasOwn(tabs,topic)?topic:'kesir'
 show('workshop',`<section class="mathDesk">
 <div class="row spread">${btn('learn',icon('back')+'Keşfet','link')}${btn('atolye:geo','Çemberle üçgen kur','btn')}</div>
 <div class="mdIntro">${clubPortrait('ideas')}<div><h1>Matematik masam</h1><p>Parçaları değiştir, sonucunu tahmin et ve kontrol et.</p></div></div>
 ${btn('mathPort','1. dönem 2. yazılı oyunları','primary')}
 ${btn('studioMath','Adım adım matematik tahtası')}
 <nav aria-label="Matematik araçları">${Object.entries(tabs).map(([k,name])=>`<button data-math="${k}" aria-pressed="false">${name}</button>`).join('')}</nav>
 <section class="mdPage panel"></section></section>`)
 const root=main.querySelector('.mathDesk'),pageBox=root.querySelector('.mdPage')
 const get=sel=>pageBox.querySelector(sel)
 const format=n=>n.toLocaleString('tr-TR')
 const number=(id,label,max=999999)=>`<label>${label}<input id="md${id}" inputmode="numeric" pattern="[0-9]+" maxlength="${String(max).length}" autocomplete="off"></label>`
 const read=id=>/^\d+$/.test(get('#md'+id).value)?Number(get('#md'+id).value):NaN
 const newButton='<button type="button" class="btn mdNext">Yeni görev</button>'
 const nl='<br>'
 let mode=first,round=0
 function submit(label='Kontrol et'){
  return `<div class="row mdSubmit"><button type="submit" class="primary">${label}</button>${newButton}</div><p class="mdFeedback" role="status"></p>`
 }
 function message(ok,text){
  const result=get('.mdFeedback')
  result.classList.toggle('mdOk',!!ok)
  result.textContent=text
  if(ok){
   const data=ui.mathTrials??={}
   data[mode]=today()
   persist()
  }
 }
 function setup(title,prompt,controls,tip,draw,check){
  pageBox.innerHTML=`<div class="mdStage"></div><form novalidate><h2>${title}</h2><p>${prompt}</p>${controls}${submit()}<details><summary>Bir ipucu al</summary><p>${tip}</p></details></form>`
  const canvas=get('.mdStage'),form=get('form')
  const paint=()=>{
   get('.mdFeedback').textContent=''
   canvas.innerHTML=draw()
  }
  form.oninput=paint
  form.onsubmit=e=>{e.preventDefault();check()}
  get('.mdNext').onclick=next
  paint()
  return paint
 }
 const range=(k,name,min,max,n)=>`<label>${name}<input type="range" min="${min}" max="${max}" value="${n}" id="md${k}"></label>`
 const art=(body,desc)=>svg('400 284',body,'mdArt',desc)
 const banner=(text,hint='')=>`<div class="mdValue">${text}</div>${hint?'<small>'+hint+'</small>':''}`
 function fractions(){
  const [goal,total]=[[3,8],[2,5],[5,6],[1,4],[7,10],[2,3]][round%6]
  let n=4,p=0
  const paint=setup('Dilim ustası',`Bir bütünün ${total} eş parçasından ${goal} tanesini boya.`,range('total','Dilim sayısı',2,12,n)+range('part','Boyalı dilimler',0,n,p),
   'Payda eş parçaların sayısını, pay seçtiğin parçaların sayısını gösterir.',()=>{
   n=read('total')
   get('#mdpart').max=n
   p=read('part')
   const point=i=>[200+117*Math.sin(i*2*Math.PI/n),140-117*Math.cos(i*2*Math.PI/n)].join(' ')
   const slices=drawSeries(n,i=>`<path data-slice="${i}" d="M200 140L${point(i)}A117 117 0 0 1 ${point(i+1)}Z" fill="${i<p?'#16b79e':'#fff'}" stroke="#193f61"/>`)
   return art('<circle cx="200" cy="140" r="125" stroke="#ffc649" stroke-width="8"/>'+slices,p+' boyalı, '+n+' eş dilim')+banner(p+' / '+n,'Bir dilime dokunursan ilk dilimden o dilime kadar boyanır.')
  },()=>message(n===total&&p===goal,n!==total?'Önce bütünü kaç parçaya bölmen gerektiğine bak.':p===goal?'Evet! '+p+' parça boyalı, '+(n-p)+' parça boş.':'Dilim sayın doğru. Boyalı parçaları yeniden say.'))
  get('.mdStage').onclick=e=>{if(e.target.dataset.slice!=null){get('#mdpart').value=+e.target.dataset.slice+1;paint()}}
 }
 function angle(){
  const target=[65,105,30,150,90,120,45,170,10,180][round%10]
  const at=(a,r)=>[200+r*Math.cos(a*Math.PI/180),233-r*Math.sin(a*Math.PI/180)]
  let a=42
  const paint=setup('Kolu döndür',`Sağdan başlayarak ${target}° büyüklüğünde bir açı oluştur.`,range('angle','Açı kolu',0,180,a),
   'Hareketli kolu sağdaki sıfırdan yukarıya doğru çevir. Ardışık iki çizgi arasındaki açı bir derecedir.',()=>{
   a=read('angle')
   const scale=drawSeries(181,i=>`<path d="M${at(i,184)}L${at(i,i%10===0?165:i%5===0?170:177)}" stroke-width="${i%5?1:2}"/>`)
   const tags=drawSeries(7,i=>{const [x,y]=at(30*i,144);return words(x,y+5,i*30+'°',16)})
   const fill=`<path d="M200 233H317A117 117 0 0 0 ${at(a,117)}Z" fill="#a2e9da" stroke="none"/>`
   const arm=`<path d="M384 233H200L${at(a,188)}" stroke="#cc421e" stroke-width="4"/><circle cx="${at(a,117)[0]}" cy="${at(a,117)[1]}" r="9" fill="#ffd55a"/>`
   return art('<path d="M16 233A184 184 0 0 1 384 233Z" fill="white"/>'+fill+scale+arm+tags+peg(200,233),a+' derecelik açı')+banner(a+'°','Ölçekte bir noktaya dokun veya kaydırıcıyı kullan.')
  },()=>message(a===target,a===target?'Tam isabet! '+(a===180?'Bu bir doğru açı.':a===90?'Bu bir dik açı.':a<90?'Bu bir dar açı.':'Bu bir geniş açı.'):a>target?'Açıyı biraz küçült.':'Açıyı biraz büyüt.'))
  get('.mdStage').onclick=e=>{
   const board=e.target.closest('svg')
   if(!board)return
   const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(board.getScreenCTM().inverse())
   if(y>246||Math.hypot(x-200,y-233)<10)return
   get('#mdangle').value=Math.round(Math.atan2(Math.max(0,233-y),x-200)*180/Math.PI)
   paint()
  }
 }
 function garden(){
  const [area,perimeter]=[[24,20],[24,22],[16,16],[30,22],[21,20],[32,24]][round%6]
  let w,h
  setup('Bahçenin planı',`Bahçenin alanı ${area} m², çevresi ${perimeter} m olacak. Kenarları ayarla.`,
   range('w','Yatay kenar',1,9,5)+range('h','Dikey kenar',1,7,3),
   'Alan için satır sayısını sütun sayısıyla çarp. Çevre için dört kenarın uzunluklarını topla.',()=>{
   w=read('w');h=read('h')
   const ox=200-16*w,oy=152-16*h
   const squares=drawSeries(w*h,i=>`<rect x="${ox+32*(i%w)}" y="${oy+32*Math.floor(i/w)}" width="32" height="32" stroke="#367456" stroke-width="1.5" fill="#bbeb98"/>`)
   return art(squares+words(200,oy-12,w+' m',17)+words(ox-8,157,h+' m',16,'end')+planTree(ox+14,oy+14,10),'Bahçe '+w+' metreye '+h+' metre')+banner(w*h+' m² alan · '+2*(w+h)+' m çevre','Her kare 1 m².')
  },()=>message(w*h===area&&2*(w+h)===perimeter,w*h!==area?'Önce kare sayısını hedef alana eşitle.':2*(w+h)!==perimeter?'Alan tamam! Aynı alanı başka bir kenar çiftiyle dene.':'İkisi de doğru! '+w+' × '+h+' = '+area+' ve 2 × ('+w+' + '+h+') = '+perimeter+'.'))
 }
 function digits(){
  const max=9999999,n=1234567+round*37243%8000000
  let pos=round%7
  const names=['birler','onlar','yüzler','binler','on binler','yüz binler','milyonlar']
  const paint=setup('Basamak makinesi','Sayıdaki bir rakama dokun. Seçtiğin rakamın basamak değerini yalnızca rakamlarla yaz.',number('value','Basamak değeri',max),
   'Rakamı, bulunduğu basamağın birimiyle çarp. Örneğin onlar basamağındaki 8’in değeri 80’dir.',()=>{
    const tags=[...String(n)].map((c,i)=>`<button type="button" data-place="${6-i}" aria-label="${names[6-i]} basamağı ${c}" aria-pressed="${pos===6-i}">${c}</button>`).join('')
    return '<div class="mdDigits">'+tags+'</div>'+banner(names[pos]+' basamağı','Basamak birimi '+format(10**pos))
   },()=>{
    const digit=Math.floor(n/10**pos)%10,valid=read('value')===digit*10**pos
    message(valid,valid?'Doğru! '+digit+' × '+format(10**pos)+' = '+format(digit*10**pos):'Seçtiğin rakam ile basamağın birimini çarpmayı dene.')
   })
  get('.mdStage').onclick=e=>{
   if(e.target.dataset.place==null)return
   pos=+e.target.dataset.place
   get('#mdvalue').value=''
   paint()
   get('[data-place="'+pos+'"]').focus({preventScroll:true})
  }
 }
 function market(){
  const prices=[9+round%6,13+round%5,7+round%8]
  let total=0
  const items=['Kalem','Defter','Silgi']
  setup('Okul marketi','Bir sepet hazırla. Kasaya 200 TL verdiğinde alacağın para üstünü hesapla.',
   items.map((n,i)=>range('p'+i,n+' sayısı',0,4,[2,1,1][i])).join('')+number('change','Para üstü (TL)',200),
   'Her ürünün fiyatını adediyle çarp. Toplam harcamanı 200’den çıkar.',()=>{
    total=0
    const icons=['<path d="M-10 33V-25H10V33L0 48Z" fill="#fc5"/><path d="M-10-25V-36H10V-25Z" fill="#fe8873"/>','<rect x="-31" y="-37" width="62" height="78" rx="6" fill="#6dcfc1"/><path d="M-20-37V41M-10-20H20M-10-10H20"/>','<rect x="-23" y="-23" width="46" height="60" fill="#ff91a0" rx="5"/><path d="M-24-4H24V23H-24Z" fill="#fff"/>']
    const goods=items.map((name,i)=>{
     const count=read('p'+i)
     total+=count*prices[i]
     return figGroup(72+i*128,102,'<g transform="rotate(13)">'+icons[i]+'</g>'+words(0,76,name,18)+words(0,108,count+' × '+prices[i]+' TL',18))
    }).join('')
    return art('<rect x="10" y="14" width="380" height="242" rx="24" fill="#ffefcf" stroke="#eed097"/>'+goods,items.map((n,i)=>read('p'+i)+' '+n+', tanesi '+prices[i]+' TL').join('. '))+banner('Bütçe 200 TL')
   },()=>{
    const ok=total>0&&read('change')===200-total
    message(ok,!total?'Önce sepetine bir ürün ekle.':ok?'Doğru! Toplam '+total+' TL. Para üstü '+(200-total)+' TL.':'Her ürünün adet ve fiyatını kontrol et. Harcamanla para üstünün toplamı 200 TL olmalı.')
   })
 }
 function operations(){
  pageBox.innerHTML=`<div class="mdStage"></div><form novalidate><h2>Nerede hata yaptım?</h2><p>İşlemini yaz veya defterinden aktar. Her satırda bir eşitlik olsun. İlk hatalı adımı birlikte bulalım.</p>
  <label>İşlem adımların<textarea rows="5" maxlength="500" autocomplete="off" spellcheck="false" placeholder="24 × 5 = 120&#10;120 − 8 = 112"></textarea></label>
  <div class="row"><button class="primary" type="submit">Adımlarımı kontrol et</button><button type="button" class="btn mdNext">Örnek yükle</button></div>
  <p class="mdFeedback" role="status"></p><small>Her satırın hesabı ayrı kontrol edilir. İşleme giren sayılar 0 ile 9999 arasında olsun. Sonuç en çok sekiz basamaklı olabilir. Bölmede sonuç tam sayı olmalı.</small></form>`
  const demo=[['24 × 5','Önce 10 ile çarp, sonra ikiye böl.','24 × 10 = 240','240 ÷ 2 = 120'],['38 × 9','38’in 10 katından 38 çıkar.','38 × 10 = 380','380 − 38 = 342'],['89 + 46','İlk sayıyı 90’a tamamla.','89 + 1 = 90','46 − 1 = 45','90 + 45 = 135']]
  function load(){
   const [name,tip,...parts]=demo[round%demo.length]
   get('.mdStage').innerHTML='<strong>Kolay yol</strong>'+banner(name,tip)+'<div class="mdSteps">'+parts.join(nl)+'</div>'
   return parts
  }
  load()
  // Only confirmed text is checked.
  get('.mdStage').insertAdjacentHTML('afterend','<details class="mdReference"><summary>Matematik defterimi aç</summary><p>Rakamları ve işaretleri aralıklı yaz. Okunan metni kontrol edip işleme ekle.</p><div class="mdNotes"></div></details>')
  get('.mdReference').ontoggle=e=>{
   if(!e.target.open||get('.mdNotes').childElementCount)return
   const books=ui.studyPads??={}
   inkNotebook(get('.mdNotes'),books.mat??=[],persist,false,input)
  }
  const input=get('textarea')
  input.oninput=()=>get('.mdFeedback').textContent=''
  get('.mdNext').onclick=()=>{
   if(input.value&&input.value!==input.defaultValue&&!confirm('Yazdığın işlemlerin yerine örnek yüklensin mi?'))return
   const parts=load()
   input.value=input.defaultValue=parts.join('\n')
   round++
   input.oninput()
  }
  get('form').onsubmit=e=>{
   e.preventDefault()
   const lines=input.value.trim().split('\n')
   for(const [i,line] of lines.entries()){
    const match=line.trim().match(/^(\d{1,4})\s*([+\-−×*xX÷/:])\s*(\d{1,4})\s*=\s*(\d{1,8})$/)
    const key=(i+1)+'. satırda '
    if(!match)return message(false,key+'“24 × 5 = 120” gibi tek bir işlem yaz.')
    const a=+match[1],op=match[2],b=+match[3],c=+match[4]
    const answer=op==='+'?a+b:'−-'.includes(op)?a-b:'×*xX'.includes(op)?a*b:a/b
    if(!Number.isInteger(answer)||answer<0)return message(false,key+(!b&&'÷/:'.includes(op)?'sıfıra bölme yapılamaz.':'sonuç doğal sayı değil. Sayıları kontrol et.'))
    if(answer!==c)return message(false,key+'hesap hatası var. '+a+' '+op+' '+b+' = '+answer+'. Sen '+c+' yazdın.')
   }
   message(true,'Tüm eşitlikler doğru. Problemde isteneni bulduğunu da kontrol et.')
  }
 }
 function notes(){
  pageBox.innerHTML=`<div class="mdStage"><h2>Kendi el yazınla</h2><p>Dersini seç. Çizimini kaydetmek için sayfaya yazman yeterli.</p><label>Ders<select>${keys.map(k=>`<option value="${k}">${courseName(k)}</option>`).join('')}</select></label><small>Defterindeki notlar sınav sırasında açılmaz.</small></div><div class="mdNotes"></div>`
  const select=get('.mdStage select')
  const books=ui.studyPads??={}
  select.onchange=()=>inkNotebook(get('.mdNotes'),books[select.value]??=[],persist)
  select.value='mat'
  select.onchange()
 }
 function next(){round++;open(mode)}
 function open(k){
  mode=k
  root.querySelectorAll('[data-math]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.math===mode))
  const pages={kesir:fractions,aci:angle,bahce:garden,sayi:digits,market,islem:operations,defter:notes}
  pages[k]()
 }
 root.querySelector('nav').onclick=e=>{
  const b=e.target.closest('[data-math]')
  if(!b||mode===b.dataset.math)return
  round=0
  open(b.dataset.math)
 }
 open(first)
}
