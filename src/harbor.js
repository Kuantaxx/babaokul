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
function gameRoutes(course,games){
 return [games.map((_,i)=>i),...tables[course].map(t=>t.map(c=>games.findIndex(([code])=>code===c))),...games.map((_,i)=>[i,i,i])]
}
const portRoutes=gameRoutes('mat',portGames)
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
  const names=['Üçgen','Dörtgen','Beşgen','Altıgen','İçe girintili beşgen','Açık çizgi','Eğri çizgi içeren şekil','Kesişen kenarlar','Yarım daire']
  const count=2+seed%3
  const shapes=mix([...mix([0,1,2,3,4]).slice(0,count),...mix([5,6,7,8]).slice(0,6-count)])
  const answer=shapes.flatMap((n,i)=>n<5?[i]:[])
  const labels=shapes.map((n,i)=>String.fromCharCode(65+i)+' · '+names[n])
  return result(answer,'Uçlar birleşmeli. Kenarlar doğru parçaları olmalı. Yalnızca komşu kenarlar ortak uçlarında buluşmalı.',labels.join(' / ')+'. İçeri doğru girinti olması tek başına engel değildir.',{shapes,spin:rnd(35)-17,labels})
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
  return result([names[ix],types[type]],'Her iki çemberin de üzerinde olan bir nokta bul. Bu noktanın her merkeze uzaklığı o çemberin yarıçapına eşittir.',`${names[ix]} iki çemberin ortak noktası. Merkezler arası uzaklık ${d} cm. ${names[ix]} noktasının A’ya uzaklığı ${r} cm, B’ye uzaklığı ${s} cm. ${type===0?'Üç kenar eşit, üçgen eşkenardır.':type===1?'İki kenar eşit, üçgen ikizkenardır.':'Üç kenar da farklıdır.'}`,{r,s,d,points,names,types})
 }
 if(id===3){
  const parts=[1+rnd(98),100+rnd(850),10+rnd(80),1+rnd(9)]
  if(seed%3!==0)parts[seed%3]=0
  const n=parts.reduce((a,b)=>1000*a+b,0)
  const blocks=parts.map((v,i)=>String(v).padStart(i?3:1,'0'))
  const extras=mix(['000','080','800','008','100','010','001','050','500']).filter(v=>!blocks.includes(v)).slice(0,2)
  return result(blocks,'Soldan sağa milyarlar, milyonlar, binler ve birler bölüklerini doldur. Okunmayan bölük için 000 kullan.',blocks.join(' ')+' = '+mathReading(n)+'. İlk bölükten sonraki her bölük üç basamaklıdır.',{blocks:mix([...blocks,...extras]),words:mathReading(n),n})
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
  return result([w,h],'Çevrenin yarısı, iki komşu kenarın uzunlukları toplamıdır. Bu toplamdan verilen farkı çıkar. Kalanı ikiye bölerek kısa kenarı bul.',`${perimeter} ÷ 2 = ${w+h} m. Kısa kenar (${w+h} − ${w-h}) ÷ 2 = ${h} m. Uzun kenar ${h} + ${w-h} = ${w} m.`,{perimeter,diff:w-h})
 }
 const w=6+seed%6,h=4+rnd(4),lostW=2+rnd(w-2),lostH=1+rnd(h-1)
 return result([w*h,lostW*lostH],'Üst sıradaki kare sayısıyla sol sütundaki kare sayısını çarp. Sonra eksik parçayı ayrı bir dikdörtgen gibi düşün.',`Tüm pano ${w} × ${h} = ${w*h} dm². Boş kısım ${lostW} × ${lostH} = ${lostW*lostH} dm². ${lostW*lostH} taş gerekir.`,{w,h,lostW,lostH})
}
function portWeek(log,day,games=portGames,label="Matematik limanı"){
 const start=coachPlus(day,-6)
 return games.map(([,name])=>{
  const rows=(log||[]).filter(x=>x.day>=start&&x.day<=day&&x.title===label+' · '+name)
  return [rows.length,rows.filter(x=>x.solo===true).length]
 })
}
function portReport(rows,games=portGames,label='Matematik limanı'){
 if(!Array.isArray(rows)||rows.length!==games.length||rows.some(r=>!Array.isArray(r)||r.length!==2||r.some(n=>!Number.isSafeInteger(n)||n<0)||r[1]>r[0])||!rows.some(r=>r[0]))return ''
 return `<details class="portReport"><summary>${label} · Son 7 gün</summary><p>İlk denemede ipucusuz çözülen görevler / tamamlanan görevler</p>${rows.map(([n,solo],i)=>n?`<p>${games[i][2]} <b>${solo} / ${n}</b></p>`:'').join('')}</details>`
}

// Optional reasoning round. Does not affect the written score or first-attempt counts.
function pearlQuestion(q){
 const [u,v]=q.answer
 switch(q.id){
 case 0:{
  const k=q.shapes.indexOf(0)>=0?0:q.shapes.find(n=>n<5)
  const n=[3,4,5,6,5][k]
  return ['Şimdi '+String.fromCharCode(65+q.shapes.indexOf(k))+' şeklinin köşelerine birer bayrak dik. Kaç bayrak gerekir?',n,'Çokgende kenar sayısı ile köşe sayısı aynıdır.']
 }
 case 1:return ['Yelkenin tepe açısı '+u+'°. Diğer iki açısının toplamı kaç derece?',180-u,'Üçgenin iç açıları toplamından tepe açısını çıkar.']
 case 2:return ['A, B ve seçtiğin noktanın oluşturduğu üçgenin çevresi kaç santimetredir?',q.r+q.s+q.d,'İki yarıçapı ve merkezler arası uzaklığı topla.']
 case 3:{
  const digit=+q.answer[1][0]||+q.answer[0].slice(-1),place=+q.answer[1][0]?100000000:1000000000
  return [place===100000000?'Yüz milyonlar basamağındaki rakamın basamak değeri kaç milyon?':'Milyarlar basamağındaki rakam kaçtır?',place===100000000?digit*100:digit,'Sağdan üçerli bölüklere ayır. Milyonlar bölüğü sağdan üçüncü, milyarlar bölüğü dördüncüdür.']
 }
 case 4:return ['İlk işlemin ara sonucu kaçtı?',u==='×'?q.l*q.h:u==='+'?q.l+q.h:q.l/q.h,'Sadece ilk iki sayıyı seçtiğin ilk işlemle birleştir.']
 case 5:return ['Aynı bahçenin tamamına çim serilirse kaç m² çim gerekir?',+u*v,'Alanı bulmak için iki komşu kenarın uzunluklarını çarp.']
 case 6:return ['Onarımdan önce yerinde duran kaç taş vardı?',u-v,'Her taş 1 dm² kaplar. Tam panodaki taş sayısından eksik taş sayısını çıkar.']
 }
}
function extraPearl(q){
 const [question,answer,why]=pearlQuestion(q)
 const area=document.createElement('section')
 area.className='pearlBox'
 area.innerHTML=`${seaBadge(15)}<div><strong>Bonus inci</strong><p>${question}</p><div class="row"><input inputmode="numeric" maxlength="6" aria-label="Bonus yanıtı"><button type="button" class="btn">Dene</button></div><p role="status"></p></div>`
 $('#portNote').after(area)
 const field=area.querySelector('input'),button=area.querySelector('button')
 field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();button.click()}}
 button.onclick=()=>{
  const good=/^\d+$/.test(field.value.trim())&&Number(field.value)===answer
  area.querySelector('[role=status]').textContent=good?'Doğru! '+why:'Yeniden dene. '+why
  if(good){field.disabled=button.disabled=true;button.textContent='İncini aldın ✓';area.classList.add('complete')}
 }
}
