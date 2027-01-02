// Every stop follows the order and multiplicity in the written exam table.
const portGames=[
 ['MAT.5.3.5','Fener avı','Çokgenleri bul'],
 ['MAT.5.3.6','Yelken yarışı','Açılara göre üçgenler'],
 ['MAT.5.3.7','Pusula koyu','Çemberlerle üçgen kur'],
 ['MAT.5.1.1','Şifreli sandık','Büyük sayıları oku'],
 ['MAT.5.1.2','Kargo iskelesi','İşlem sırasını kur'],
 ['MAT.5.4.1','Çit ustası','Dikdörtgenin çevresi'],
 ['MAT.5.4.2','Mozaik atölyesi','Birim karelerle alan']
]
const portRoutes=[portGames.map((_,i)=>i),...tables.mat.map(t=>t.map(c=>portGames.findIndex(([code])=>code===c))),...portGames.map((_,i)=>[i,i,i])]
function portRound(id,seed){
 let state=(seed+11)*17389+id*997
 const rnd=n=>{
  state=(Math.imul(1664525,state)+1013904223)>>>0
  return Math.floor(state*n/4294967296)
 }
 function mix(items){
  const list=items.slice()
  for(let i=list.length-1;i>0;i--){
   const j=rnd(i+1)
   ;[list[i],list[j]]=[list[j],list[i]]
  }
  return list
 }
 const choose=items=>items[rnd(items.length)]
 const result=(answer,hint,why,data)=>({id,answer:answer.map(String),hint,why,...data})
 if(id===0){
  const names=['Üçgen','Dörtgen','Beşgen','Altıgen','İçbükey çokgen','Açık çizgi','Eğri kenar','Kesişen kenarlar','Yarım daire']
  const count=2+seed%3
  const shapes=mix([...mix([0,1,2,3,4]).slice(0,count),...mix([5,6,7,8]).slice(0,6-count)])
  const answer=shapes.flatMap((n,i)=>n<5?[i]:[])
  const labels=shapes.map((n,i)=>String.fromCharCode(65+i)+' · '+names[n])
  return result(answer,'Uçlar birleşmeli. Kenarlar düz olmalı ve yalnız komşu kenarlar ortak uçlarında buluşmalı.',labels.join(' / ')+'. İçeri doğru girinti olması tek başına engel değildir.',{shapes,spin:rnd(35)-17,labels})
 }
 if(id===1){
  const kind=seed%3
  const c=kind===0?55+rnd(30):kind===1?90:95+rnd(26)
  const a=Math.floor((180-c)/2)-10+rnd(21),b=180-c-a
  const types=['Dar açılı','Dik açılı','Geniş açılı']
  return result([c,types[kind]],'Üç iç açının toplamı 180° olur. En büyük açıyı 90° ile karşılaştır.',`180° − (${a}° + ${b}°) = ${c}°. En büyük açı ${Math.max(a,b,c)}°. ${types[kind]} üçgen.`,{a,b,types})
 }
 if(id===2){
  // A=(0,0), B=(d,0). Upper circle intersection calculated from radii.
  const d=6+2*rnd(4),m=seed%4
  const r=m===1?d-2:m===3?d-1:d,s=m===0?d:d-2
  const x=(r*r-s*s+d*d)/(2*d),y=Math.sqrt(r*r-x*x)
  const points=mix([[x,y],[0,r],[d,s]])
  const ix=points.findIndex(p=>p[0]===x)
  const types=['Eşkenar','Yalnız iki kenarı eşit','Çeşitkenar']
  const type=new Set([r,s,d]).size-1
  const names=['K','L','M']
  return result([names[ix],types[type]],'İki çemberin de üzerinden geçen bir nokta bul. Noktadan merkezlere olan uzaklıklar yarıçaplardır.',`${names[ix]} iki çemberin ortak noktası. Merkezleri birleştiren AB = ${d} cm. A ve B’ye uzaklıkları ${r} cm ve ${s} cm. ${type===0?'Üç kenar eşit, üçgen eşkenardır.':type===1?'İki kenar eşit, üçgen ikizkenardır.':'Üç kenar da farklıdır.'}`,{r,s,d,points,names,types})
 }
 if(id===3){
  const parts=[1+rnd(98),100+rnd(850),10+rnd(80),1+rnd(9)]
  if(seed%3!==0)parts[seed%3]=0
  const n=parts.reduce((a,b)=>1000*a+b,0)
  const blocks=parts.map((v,i)=>String(v).padStart(i?3:1,'0'))
  const extras=mix(['000','080','800','008','100','010','001','050','500']).filter(v=>!blocks.includes(v)).slice(0,2)
  return result(blocks,'Soldan sağa milyar, milyon, bin ve birler bölüğünü doldur. Okunmayan bölük için 000 kullan.',blocks.join(' ')+' = '+mathReading(n)+'. İlk bölükten sonraki her bölük üç basamaklıdır.',{blocks:mix([...blocks,...extras]),words:mathReading(n),n})
 }
 if(id===4){
  const a=12+rnd(15),b=6+rnd(14),c=1+rnd(45),d=3+rnd(6),k=seed%3
  const cargo=[
   [`Her birinde ${b} kitap bulunan ${a} koli geldi. Adadaki okula ${c} kitap verdin. Kaç kitap kaldı?`,a,b,c,'×','−',a*b,a*b-c],
   [`İskeleye ${a*b-c} şişe su geldi. Depodan ${c} şişe daha ekledin. Hepsini ${b} tekneye eşit paylaştır. Bir tekneye kaç şişe düşer?`,a*b-c,c,b,'+','÷',a*b,a],
   [`${a*b} mandalinayı ${b} sandığa eşit koydun. Her sandığa ${d} tane daha ekledin. Bir sandıkta kaç mandalina oldu?`,a*b,b,d,'÷','+',a,a+d]
  ][k]
  const [ask,l,h,j,op1,op2,mid,end]=cargo
  return result([op1,op2,end],['Önce bütün kolilerdeki kitapları bul.','Önce iki gruptaki şişeleri bir araya getir.','Önce her sandığa eşit sayıda mandalina koy.'][k],`${l} ${op1} ${h} = ${mid}. Sonra ${mid} ${op2} ${j} = ${end}.`,{ask,l,h,j})
 }
 if(id===5){
  const h=2+seed%5,w=h+1+rnd(11-h)
  const perimeter=2*(w+h)
  return result([w,h],'Çevrenin yarısı, uzun ve kısa kenarın toplamıdır. Bu toplamdan farkı çıkarıp ikiye böl.',`${perimeter} ÷ 2 = ${w+h} m. Kısa kenar (${w+h} − ${w-h}) ÷ 2 = ${h} m. Uzun kenar ${h} + ${w-h} = ${w} m.`,{perimeter,diff:w-h})
 }
 const w=6+seed%6,h=4+rnd(4),lostW=2+rnd(w-2),lostH=1+rnd(h-1)
 return result([w*h,lostW*lostH],'Üst sıradaki kare sayısıyla sol sütundaki kare sayısını çarp. Sonra eksik parçayı ayrı bir dikdörtgen gibi düşün.',`Tüm pano ${w} × ${h} = ${w*h} dm². Boş kısım ${lostW} × ${lostH} = ${lostW*lostH} dm². ${lostW*lostH} taş gerekir.`,{w,h,lostW,lostH})
}
function portWeek(log,day){
 const start=coachPlus(day,-6)
 return portGames.map(([,name])=>{
  const rows=(log||[]).filter(x=>x.day>=start&&x.day<=day&&x.title==='Matematik limanı · '+name)
  return [rows.length,rows.filter(x=>x.solo===true).length]
 })
}
function portReport(rows){
 if(!Array.isArray(rows)||rows.length!==portGames.length||rows.some(r=>!Array.isArray(r)||r.length!==2||r.some(n=>!Number.isSafeInteger(n)||n<0)||r[1]>r[0])||!rows.some(r=>r[0]))return ''
 return `<details class="portReport"><summary>Matematik limanı · Son 7 gün</summary><p>İlk denemede ipucusuz çözülen görevler / tamamlanan görevler</p>${rows.map(([n,solo],i)=>n?`<p>${portGames[i][2]} <b>${solo} / ${n}</b></p>`:'').join('')}</details>`
}
