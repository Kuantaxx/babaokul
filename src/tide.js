// A second independent set of challenges. Route and review use the same outcome IDs.
const tideGames=[
 ['Bayrak atölyesi','Çokgen kur ve köşegen çiz'],
 ['Flama tamircisi','Yanlış açıları onar'],
 ['Dürbün adası','Çemberlerin ortak noktaları'],
 ['Altın kasası','Koşullu sayı oluştur'],
 ['Vapur kaptanı','Kalanlı bölme ve seferler'],
 ['İskele mimarı','Aynı çevre, farklı kenarlar'],
 ['Seramik ustası','Parçalı alan ve maliyet']
].map((x,i)=>[portGames[i][0],...x])
function tideRound(id,seed){
 let state=(seed+41)*7307+id*569
 const rnd=n=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return Math.floor(n*state/4294967296)}
 const mix=items=>{
  const list=items.slice()
  for(let i=list.length-1;i>0;i--){const j=rnd(i+1);[list[j],list[i]]=[list[i],list[j]]}
  return list
 }
 const round=(ask,ans,hint,why,data)=>({id,ask,answer:ans.map(String),hint,why,...data})
 if(id===7){
  const count=4+seed%5,corner=String.fromCharCode(65+rnd(count))
  return round(`${count} kenarlı bir bayrak oluştur. Ardından ${corner} köşesinden çizilebilen tüm köşegenleri ekle.`,
   [count,count-3],'Köşegen, komşu olmayan iki köşeyi birleştirir. Seçilen köşe ile iki komşusunu sayma.',
   `${count} köşeden üçü elenir. ${corner} köşesinden ${count} − 3 = ${count-3} köşegen çizilir.`,{count,corner})
 }
 if(id===8){
  const w=25+rnd(24),b=35+rnd(31),c=180-w-b
  const clean=[w,b,c],broken=seed%3,labels=['A','B','C']
  const list=clean.slice()
  list[broken]+=5*(1+rnd(4))
  const max=Math.max(...clean),kind=max>90?'Geniş açılı':max===90?'Dik açılı':'Dar açılı'
  const why=`180° − (${clean[(broken+1)%3]}° + ${clean[(broken+2)%3]}°) = ${clean[broken]}°. ${labels[broken]} açısını bu değere getir.`
  return round(`Üçgen flamanın ${labels[broken]} açısı ${list[broken]}° olarak yanlış kaydedilmiş. Değeri düzelt. Sonra gerçek üçgeni açılarına göre sınıflandır.`,
   [clean[broken],kind],
   'İşaretli etiketi kapat. Diğer iki değerin toplamını 180° değerinden çıkar. En büyük açıya bak.',why+' En büyük açı '+max+'°. '+kind+' üçgen.',{list,broken,clean,labels})
 }
 if(id===9){
  const r=5+seed%4,s=r-1,d=[r+s-3,r+s,r+s+2][seed%3],cross=[2,1,0][seed%3]
  return round(`Aralarında ${d} km bulunan iki deniz fenerinin aydınlattığı bölgelerin sınırlarını ${r} ve ${s} km yarıçaplı iki çemberle gösterdik. Çemberlerin kaç ortak noktası var? İki merkez ve bir ortak nokta kullanarak üçgen oluşturmak mümkün mü?`,
   [cross,cross===2?'Evet':'Hayır'],'Sadece çemberlerin üzerini izle. Tek temas varsa o nokta ile merkezlerin aynı doğru üzerinde olup olmadığına bak.',
   `Merkezler arası uzaklık ${d} km. Yarıçapların toplamı ${r+s} km. ${cross===2?'Çemberler iki noktada kesişiyor. Her biri merkezlerle bir üçgen kurar.':cross?'Çemberler dıştan tek noktada buluşuyor. Üç nokta aynı doğru üzerinde, üçgen oluşmaz.':'Çemberler arasında boşluk var. Ortak nokta bulunmuyor.'}`,{r,s,d,cross})
 }
 if(id===10){
  const low=seed%2===0,parts=mix([1,2,3,4,5,6,7,8,9]).slice(0,6)
  parts.push(0)
  const target=parts.slice().sort((a,b)=>low?a-b:b-a)
  if(low)[target[0],target[1]]=[target[1],target[0]]
  const n=+target.join('')
  return round(`Kasanın kilidini açmak için her rakamı bir kez kullan. Yedi basamaklı en ${low?'küçük':'büyük'} sayıyı kur.`,target,
   low?'İlk basamak 0 olamaz. Önce sıfır dışındaki en küçük rakamı seç.':'Büyük rakamları soldaki basamaklara yerleştir.',
   n.toLocaleString('tr-TR')+' · '+mathReading(n)+'.',{blocks:mix(parts).map(String)})
 }
 if(id===11){
  const cap=12+seed%19,full=3+rnd(9),left=1+rnd(cap-1),pass=full*cap+left
  return round(`${pass} yolcu adaya gidecek. Vapur her seferde en fazla ${cap} yolcu taşıyor. Son seferden önceki tüm seferlerde vapur tam dolu kalkıyor. En az kaç sefer yapmalı? Son seferde kaç boş yer kalır?`,
   [full+1,cap-left],'Bölüm tam dolu sefer sayısıdır. Kalan yolcular için bir sefer daha gerekiyor.',
   `${pass} = ${full} × ${cap} + ${left}. Toplam ${full+1} sefer. Son seferde ${cap} − ${left} = ${cap-left} boş yer.`,{cap,pass,full,left})
 }
 if(id===12){
  const half=9+seed%7
  const yes=mix(Array.from({length:Math.floor((half-1)/2)},(_,j)=>[j+1,half-j-1])).slice(0,2)
  const options=mix([...yes,[2,half-1],[1,half-3]])
  const pairs=options.map(([a,b],i)=>a+b===half?i:-1).filter(n=>n>=0)
  return round(`Her birinin dört kenarını çevirmek için tam ${half*2} m korkuluk gereken iki dikdörtgen iskeleyi seç.`,
   pairs,'Uzun ve kısa kenarı topla. Bu toplamın iki katı çevreye eşit olmalı.',
   `Çevrenin yarısı ${half} m. ${yes.map(([a,b])=>a+' + '+b).join(' ve ')} toplamları bu değeri verir.`,{options})
 }
 const w=7+seed%5,h=4+rnd(4),a=2+rnd(w-3),b=1+rnd(h-2),cost=3+rnd(8),area=w*h-a*b
 return round(`Terasın planında her kare 1 m² alanı temsil ediyor. Mavi karelerin her birine bir seramik döşe. Beyaz bölüm boş kalacak. Bir seramiğin fiyatı ${cost} TL. Kaç seramik gerekir? Toplam kaç TL ödersin?`,
  [area,area*cost],'Büyük dikdörtgenden beyaz bölümün alanını çıkar. Sonra seramik sayısını fiyatla çarp.',
  `${w} × ${h} − ${a} × ${b} = ${area} m². ${area} seramik için ${area} × ${cost} = ${area*cost} TL.`,{w,h,a,b,cost})
}
function tideFields(q,v,{step,num,chips}){
 switch(q.id){
  case 7:return step(0,'Kenar sayısı')+step(1,'Köşegen')
  case 8:return num(0,'Doğru açı (°)',3)+chips(1,['Dar açılı','Dik açılı','Geniş açılı'],'Açı türü')
  case 9:return chips(0,['0','1','2'],'Kesişim sayısı')+chips(1,['Evet','Hayır'],'Üçgen oluşur mu?')
  case 10:return `<div class="portSlots tideSlots">${Array.from({length:7},()=>'<span><b>—</b></span>').join('')}</div>
  <div class="portChips">${q.blocks.map(s=>`<button type="button" data-block="${s}">${s}</button>`).join('')}<button type="button" class="btn" data-undo>Geri al</button></div>`
  case 11:return '<div class="portPair">'+num(0,'Sefer sayısı')+num(1,'Boş yer')+'</div>'
  case 12:return `<div class="tidePairs">${q.options.map(([a,b],i)=>`<button type="button" data-shape="${i}" aria-pressed="false"><svg viewBox="0 0 145 80" aria-hidden="true"><rect x="${72-5*b}" y="${40-5*a}" rx="2" width="${10*b}" height="${10*a}" fill="#76dbd3" stroke="#185486" stroke-width="3"/></svg>${a} m × ${b} m</button>`).join('')}</div>`
  case 13:return '<div class="portPair">'+num(0,'Seramik sayısı')+num(1,'Toplam (TL)')+'</div>'
 }
}
function tideDrawing(q,v){
 const scene=(body,desc)=>baseCanvas(body,desc,236)
 if(q.id===7){
  const n=+v[0],count=+v[1],start=q.corner.charCodeAt(0)-65
  const pt=(j,r=86)=>[220+r*Math.sin(2*Math.PI*j/n),117-r*Math.cos(2*Math.PI*j/n)]
  const corners=Array.from({length:n},(_,j)=>pt(j))
  return scene(`<polygon points="${corners.join(' ')}" fill="#287c98" stroke="#6debe9" stroke-width="4"/>
   ${start<n?Array.from({length:Math.min(n-3,count)},(_,j)=>`<path d="M${pt(start)}L${pt(start+j+2)}" stroke="#ffd65a" stroke-width="3"/>`).join(''):''}
   ${corners.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" fill="${i===start?'#ffb349':'white'}"/>`+baseText(...pt(i,106).map((val,j)=>val+j*6),String.fromCharCode(65+i),18,i===start?'#ffdc83':'white')).join('')}`,'Düzgün çokgen çizimi. '+n+' köşe, '+count+' köşegen.')
 }
 if(q.id===8){
  const [a,b]=q.clean.map(x=>Math.tan(x*Math.PI/180))
  const length=Math.min(292,141*(1/a+1/b)),left=220-length/2,h=length/(1/a+1/b)
  const x=left+h/a
  return scene(`<path d="M${left} 187L${x} ${187-h}L${left+length} 187Z" fill="#dc6556" stroke="#ffe4a6" stroke-width="4"/>${[[left-21,208],[left+length+21,208],[x,173-h]].map(([px,py],j)=>baseText(px,py,q.labels[j]+' '+(j===q.broken&&v[0]?v[0]:q.list[j])+'°',20,j===q.broken?'#ffdf78':'white')).join('')}`,q.labels.map((name,j)=>name+' açısı '+(j===q.broken&&v[0]?v[0]:q.list[j])+' derece').join('. '))
 }
 if(q.id===9){
  const radius=Math.min(400/(q.r+q.s+q.d),110/q.r),a=220-q.d*radius/2,b=a+q.d*radius
  return scene([q.r,q.s].map((r,j)=>`<circle cx="${j?b:a}" cy="118" r="${r*radius}" stroke="${j?'#ffde72':'#72f7ef'}" stroke-width="3" fill="${j?'#ffde7226':'#72f7ef29'}"/><circle cx="${j?b:a}" cy="118" r="6" fill="#fff"/>`+baseText(j?b:a,149,r+' km')).join(''),'Merkezler '+q.d+' km uzakta. Çemberlerin yarıçapları '+q.r+' ve '+q.s+' km.')
 }
 if(q.id===13){
  const {w,h,a,b}=q,d=Math.min(31,204/h)
  return scene(Array.from({length:w*h},(_,j)=>{
   const x=j%w,y=Math.floor(j/w),lost=x>=w-a&&y<b
   return `<rect x="${220+d*(x-w/2)}" y="${118+d*(y-h/2)}" width="${d-1}" height="${d-1}" rx="3" fill="${lost?'white':'url(#bgTube)'}"/>`
  }).join(''),`${w} sütun, ${h} satır. Sağ üstte ${a} sütun ve ${b} satır beyaz.`)
 }
 return ''
}
