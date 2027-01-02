// Offline nearest-neighbour retrieval. Use the vetted explanation attached to each question.
// Neither prompts nor feedback leave this tab. Rebuild the index only when first needed.
const tutorIndex=new Map()
function tutorTerms(text){
 const words=courseSearchText(text).match(/[\p{L}\d]+/gu)||[]
 return words.filter(w=>w.length>2).flatMap(w=>[w,...(w.length>4?[w.slice(0,4)+'*']:[])])
}
function tutorFind(k,query,excluded=-1){
 if(!tutorIndex.has(k)){
  const items=choiceBank[k].map(q=>tutorTerms(q.name+' '+q.name+' '+q.prompt+' '+q.why))
  const count=new Map()
  for(const words of items)for(const w of new Set(words))count.set(w,(count.get(w)||0)+1)
  const encode=terms=>{
   const v=new Map()
   for(const w of terms)if(count.has(w))v.set(w,(v.get(w)||0)+1)
   let norm=0
   for(const [w,n] of v){
    const a=(1+Math.log(n))*Math.log(1+items.length/count.get(w))
    v.set(w,a);norm+=a*a
   }
   for(const [w,value] of v)v.set(w,value/Math.sqrt(norm))
   return v
  }
  tutorIndex.set(k,{encode,items:items.map(encode)})
 }
 const {encode,items}=tutorIndex.get(k),q=encode(tutorTerms(query))
 const ranked=items.map((v,idx)=>({idx,score:[...q].reduce((s,[w,a])=>s+a*(v.get(w)||0),0)}))
 return ranked.filter(x=>x.idx!==excluded&&x.score>.025).sort((a,b)=>b.score-a.score).slice(0,3)
}
function tutorHints(k,q){
 const group=q.code.startsWith('TEST.')?pathGroup(k,q.idx):null
 const first=group?.hint||(!group?coachHint(q.code):'Önce sorunun son cümlesini oku. Senden isteneni kendi sözlerinle anlat.')
 const special={
 mat:{5:'Kutulardaki kalem sayısını bul. Ayrılanları çıkar, sonra sınıflara paylaştır.',6:'Son grup dolmak zorunda mı? Bölümden kalan kişileri de düşün.',7:'Çevrenin yarısı komşu iki kenarın toplamıdır.',8:'Toplam kare sayısını bul. Rengi değişen kareleri çıkar.',10:'İlk kolun gösterdiği sıfırdan başlayıp aynı renkli ölçeği izle.',18:'Duvar olan kenarı sayma. Kapının olduğu yerde çit var mı?',20:'Çıta sıfırdan başlamıyor. Önce iki ucun gösterdiği değerlerin farkını bul.',21:'İki dönüşün toplamı bir dik açı oluşturmalı.',27:'Önce karenin çevresini bul. Kalan teli üç eşit parçaya ayır.',28:'Bahçenin ve havuzun alanlarını ayrı ayrı hesapla.'},
 fen:{1:'Ay’ın dört ana evresini sırayla hatırla. Bir hafta sonra sırada hangi ana evre olur?',4:'En yüksek değeri aralık sayısına böl. İbreye kadar olan aralıkları kullan.',5:'Önce ölçüm sınırı yetmeyen aracı ele. Diğerlerinin aralık değerlerini karşılaştır.',6:'Kilogramla ölçülen büyüklüğü ve newtonla ölçülen büyüklüğü ayrı düşün.',8:'İki çizimde de gördüğün yapılar tek başına ayırt etmeye yeter mi?',15:'Yüklü boydan yüksüz boyu çıkar. Bir santimetrelik artışın kaç newton olduğunu bul.',24:'K’deki kuvveti bulduktan sonra L’nin bir aralığına böl.'}}
 return [first,(group&&special[k]?.[q.idx])||('“'+q.name+'” konusuyla ilgili ipucunu bul. Hangi sözcük veya sayı fikrini destekliyor?'),group?'Her seçeneği sorudaki koşullarla karşılaştır. Bir tek koşula bile uymayanları ele.':'Cevabının her bölümünü bir gerekçeyle destekle. Sonra verilen birimleri ve yazımını kontrol et.']
}
function tutorHelp(t,i){
 const q=getQ(t.q[i]),hints=tutorHints(questionCourse(t,i),q)
 return `<details class="pathNote tutorHints"><summary>Kademeli ipucu</summary>${hints.map((v,j)=>`<p ${j?'hidden':''}>${j+1}. ${v}</p>`).join('')}<button type="button" class="btn" data-next-hint>Bir ipucu daha</button></details>`
}
main.addEventListener('click',e=>{
 const b=e.target.closest('[data-next-hint]')
 if(!b)return
 const el=b.closest('details')
 el.querySelector('p[hidden]').hidden=false
 b.hidden=!el.querySelector('p[hidden]')
})
function tutorVariant(k,idx,turn){
 const seed=2+turn%9,a=seed+6,b=seed+2
 if(k==='fen'&&[4,5,15,24].includes(idx)){
  const unit=seed%4+2,step=2+seed%6
  return ['Bilim kulübünde 0 ile '+unit*10+' N arasını 10 eşit aralığa ayırdın. İbre sıfırdan '+step+' aralık ilerledi. Kaç N okursun?',unit*step,unit*10+' ÷ 10 = '+unit+' N. Sonra '+step+' × '+unit+' = '+step*unit+' N.',scaleDiagram(unit*10,10,step)]
 }
 if(k==='fen'&&[6,27].includes(idx))return ['Dünya’da ağırlığı '+6*a+' N olan aletin Ay’daki ağırlığı kaç N olur? Çekimi Dünya’dakinin altıda biri kabul et.',a,(6*a)+' ÷ 6 = '+a+' N. Kütlesi değişmez.','']
 if(k!=='mat')return null
 if([7,8,9,18,19,20,27,28,29].includes(idx)){
  const area=turn%2
  return ['Bir sergi panosu '+a+' cm uzunluğunda ve '+b+' cm genişliğinde. '+(area?'Kapladığı alan kaç cm²?':'Etrafına kaç cm şerit gerekir?'),area?a*b:2*(a+b),area?a+' × '+b+' = '+a*b+' cm²':'2 × ('+a+' + '+b+') = '+2*(a+b)+' cm',svg('260 152',draftingPad(260,152)+`<rect x="42" y="28" width="${a*10}" height="${b*10}" fill="#84e0ce"/>`+words(42+a*5,20,a+' cm')+words(20,34+b*5,b+' cm',12),'diagram wide','Dikdörtgen pano, '+a+' cm ve '+b+' cm.')]
 }
 if([10,21].includes(idx))return ['Bir robot dik açı kadar dönecek. Önce '+a*4+'° döndü. Aynı yönde kaç derece daha dönmeli?',90-a*4,'90 − '+a*4+' = '+(90-a*4)+'°','']
 if([5,6,16,17,25,26].includes(idx))return ['Okul şenliğinde '+a+' kutunun her birine '+b+' çıkartma kondu. '+b+' tanesi dağıtıldı. Kaç çıkartma kaldı?',(a-1)*b,a+' × '+b+' − '+b+' = '+(a-1)*b,'']
 return null
}
function tutorView(index,selected='mat'){
 const t=page==='result'&&current?.status==='done'&&current.q[index]?current:null
 const k=t?questionCourse(t,index):selected
 const q=t?getQ(t.q[index]):null
 show('tutor',`<div class="narrow pathHub">${t?btn('open:0',icon('back')+'Sonuca dön','link','data-id="'+t.id+'"'):btn('path',icon('back')+'Öğrenme haritam','link')}
 ${pageHeading('ideas','Özel öğretmenim','Bir konu seç, sorunu yaz ya da kalemle anlat.')}
 ${t?`<section class="panel"><h2>${q.name}</h2>${writtenAnswer(t,index,q,'Yanıt boş bırakıldı.')}
 ${tutorHelp(t,index)}
 <details><summary>Nerede takıldım?</summary><p>${pathAdvice(t.reflections?.[index])}</p>${isChoice(t)?choiceSolution(q):solution(q,t.q.length,index)}</details></section>`:''}
 <section class="panel"><div class="teacherHead"><label>Ders <select id="tutorCourse">${keys.map(c=>`<option value="${c}" ${c===k?'selected':''}>${shortName(c)}</option>`).join('')}</select></label><button type="button" id="teacherClear" class="link">Sohbeti temizle</button></div><div id="teacher"></div></section>
 <section class="panel"><h2>Örnek soru ara</h2><form class="pathForm" id="tutorQuery"><label>Ne öğrenmek istiyorsun?<input type="search" id="tutorWords" maxlength="160" placeholder="Örneğin çevre nasıl bulunur?"></label><button class="primary">Örnek bul</button></form>
 <small>Yazdıkların bu cihazda kalır. Konuna yakın soruları sözcük benzerliğine göre seçiyorum. Eşleşme yanlışsa daha belirgin bir sözcük dene.</small>
 <div id="tutorPanel" aria-live="polite"></div></section></div>`)
 fitSheets()
 const panel=$('#tutorPanel'),field=$('#tutorWords'),select=$('#tutorCourse')
 function lookup(){
  const c=select.value,query=field.value.trim()
  const skip=t&&isChoice(t)&&c===k?q.idx:-1
  const refs=query?tutorFind(c,query,skip):choiceMix(choiceBank[c].map((_,idx)=>({idx}))).slice(0,3)
  const example=studyRoutes[c]
  let turn=Number(ui.tutorTurn)||0
  function variant(){
   const sample=tutorVariant(c,skip>=0&&query===q.name?skip:refs[0]?.idx,turn)
   const box=$('#tutorVariant')
   if(!sample){box.innerHTML='';return}
   const [prompt,answer,why,image]=sample
   box.innerHTML=`<h3>Benzer bir soru dene</h3><p>${prompt}</p><div class="stim">${image}</div><form class="pathForm"><label>Sayısal yanıtın<input type="number" required></label><button class="primary">Kontrol et</button></form><p role="status"></p><button class="btn" type="button">Sayıları değiştir</button>`
   box.querySelector('form').onsubmit=e=>{
    e.preventDefault()
    const ok=Number(box.querySelector('input').value)===answer
    box.querySelector('[role=status]').textContent=ok?'Doğru! '+why:'Tekrar kontrol et. '+why
   }
   box.querySelector('button.btn').onclick=()=>{ui.tutorTurn=++turn;persist();variant()}
  }
  panel.innerHTML=`${tutorLesson(c,query)}<div id="tutorVariant"></div>${refs.length?'<h3>Bir örnek seç</h3>':'<p>Uygun örnek bulamadım. Başka bir konu yaz.</p>'}
  ${refs.map(({idx})=>{
   const ref=orderedChoices([{k:c,idx}])[0],ex=getQ(ref)
   return `<details class="pathTopic"><summary>${ex.name}</summary>${stimulus(ex.fig)}${ex.text}${tutorHelp({q:[ref],k:c,f:choiceForm},0)}<details><summary>Çözümü açıkla</summary>${choiceSolution(ex)}</details></details>`
  }).join('')}
  ${example?`<details><summary>Günlük hayattan örnek · ${example[0]}</summary><p>${example[1]}</p><p>${example[2]}</p><details><summary>Çözüm</summary>${example[3]}</details></details>`:''}
  <div class="row">${c==='mat'?btn('mathDesk:islem','İşlemimi kontrol et'):c==='fen'?btn('labPlus','Deneyle öğren'):''}${btn('path:'+c,'Konu seç')}</div>`
  variant()
 }
 if(q)field.value=q.name
 $('#tutorQuery').onsubmit=e=>{e.preventDefault();lookup()}
 const resetTeacher=mountTeacher(select,t,index)
 select.onchange=()=>{field.value='';lookup();resetTeacher()}
 lookup()
}


// On-device text classifier. Training phrases stay with a reviewed, fixed explanation.
// Use a confidence margin: ambiguous input should show examples instead of inventing an answer.
const tutorCards=[
 ['mat','çevre dikdörtgen çevresi karenin kenar uzunluk çevreyi çit şerit dış sınır','Çevreyi bul','Bir bahçenin çevresinde yürüdüğünü düşün. Tüm kenarları bir kez topla. Dikdörtgende karşılıklı kenarlar aynı uzunluktadır.','5 ve 3 metrelik bir bahçede 5 + 3 + 5 + 3 = 16 m yürürsün.',()=>grid(5,3),'mathDesk:bahce'],
 ['mat','alan dikdörtgen alanı karenin alanını yüzey kaplama birimkare kareler çim','Alanı bul','Bir yüzeyi boşluksuz kaplayan birim kareleri say. Dikdörtgende bir sıradaki kare sayısını sıra sayısıyla çarp.','5 sütun ve 3 sıradan oluşan bir panoda 15 birim kare vardır.',()=>grid(5,3),'mathDesk:bahce'],
 ['mat','kesir kesirler pay payda kesri kesirleri yarım çeyrek kesirlerde','Bir bütünü paylaş','Payda, bütünün kaç eş parçaya ayrıldığını gösterir. Pay, bu parçalardan kaçını seçtiğini söyler.','Sekiz eş dilimli bir pizzadan 3 dilim alırsan pizzanın 3/8’ini alırsın.',null,'mathDesk:kesir'],
 ['mat','açı açıyı ölçmek dik açı açıölçer derece açılar ölçme','Açıyı ölç','Açıölçerin merkezini köşeye getir. Bir kolu 0° çizgisine hizala. O sıfırdan başlayan sayıları izle.','Makasın kollarını açarken açı büyür.',()=>examAngle(true),'mathDesk:aci'],
 ['mat','bölme kalanı bölünür paylaştırma kalanlı bölüm kalan','Paylaş ve kontrol et','Eşit grupların sayısıyla her gruptaki sayıyı çarp. Kalanı eklediğinde baştaki sayıya dönersin.','17 kalemi dört kişiye eşit dağıtırsan kişi başına 4 kalem düşer, 1 kalem artar.',null,'mathDesk:islem'],
 ['mat','basamak basamağı basamaklar sayı sayıları okuma milyon binler bölük','Sayıyı oku','Sağdan sola üçlü gruplar kur. Birler, binler, milyonlar ve milyarlar bölüklerini sırayla bul. En soldaki gruptan okumaya başla.','3 012 006 sayısı üç milyon on iki bin altı diye okunur.',null,'mathDesk:sayi'],
 ['fen','kütle ağırlık ağırlığı ağırlıkla kütlenin farkı ağırlığın kilogram kütlesi','Kütle ve ağırlığı ayır','Aynı cismi başka bir gök cismine götürürsen kütlesi değişmez. Ağırlığı o gök cisminin çekimine bağlıdır.','Çantana Dünya’da da Ay’da da aynı kitapları koyarsın. Ay’da çantanın ağırlığı daha az olur.',()=>cargoComparison(),'labPlus:gravity'],
 ['fen','sürtünme sürtünmenin sürtünmeyi sürtünmesi hava direnci kızak sürtünmesinin','Hareketi karşılaştır','Kayan cisme yüzeyin uyguladığı sürtünme, kayma yönüne karşıdır. İki yüzeyi karşılaştırırken aynı cismi ve başlangıç hızını kullan.','Aynı oyuncak araba halıda ve düz parkede farklı mesafelerde durur.',()=>pullExperiment(),'labPlus:track'],
 ['fen','hücre hücreleri hücresinin hücresi kloroplast çekirdek organel duvarı zarı hücreler','Hücreyi incele','Hücre zarı hem bitki hem hayvan hücresinde vardır. Bitki hücresinde duvar zarın dışındadır. Her bitki hücresinde kloroplast bulunmaz.','Yeşil yaprak hücresindeki yeşil ovalleri bul. Yanak hücresinde bunlar yoktur.',()=>cellPair(),'labPlus:build'],
 ['fen','dinamometre dinamometrede dinamometrenin yay yaylar kuvveti ölçer ölçek uzama ölçümü','Ölçeği oku','Eşit aralıklı ölçekte iki işaretli değerin farkını bul. Bu iki çizgi arasındaki aralıkları say. Farkı aralık sayısına böl.','0 ile 20 N arasında 10 eşit aralık varsa bir aralık 2 N olur. Ok 3 aralık ilerlerse 6 N gösterir.',()=>scaleDiagram(20,10,3),'labPlus:spring'],
 ['fen','ayın evreleri evrelerini evre dördün dolunay yeniay evreler ayda','Ay neden farklı görünüyor?','Ay’ın Güneş’ten ışık alan kısmının farklı bölümlerini görürüz. Ana evreler arasında yaklaşık bir hafta vardır.','Kuzey yukarıdayken ilk dördünde sağ yarı, son dördünde sol yarı aydınlık görünür.',()=>phaseStrip('KLM',[1,0,-1]),'lab:4'],
 ['fen','gölge gölgesi gölgenin ışık ışığın ışığı büyümesi gölgeler','Gölgeyi değiştir','Opak bir cisim, ışığın perdeye gitmesini engeller. Kaynak ve perde sabitken cismi noktasal ışık kaynağına yaklaştırırsan gölge büyür.','Kuklanı perdeye yaklaştırınca gölgesinin nasıl değiştiğini dene.',null,'labPlus:shadow'],
 ['fen','devre devreler devresi elektrik elektrikli ampul pil anahtar parlaklık','Devreyi tamamla','Pil, ampul ve bağlantı kabloları ile kapalı bir yol oluştur. Anahtar açıkken yol kesilir.','El fenerinin anahtarını kapatınca sağlam ve uygun bir devrede ampul ışık verir.',null,'labPlus:circuit']
]
const tutorModels=new Map()
function tutorClassify(k,query){
 if(!tutorModels.has(k)){
  const cards=tutorCards.filter(c=>c[0]===k)
  const vocab=new Set()
  const data=cards.map(card=>{
   const terms=tutorTerms(card[1]),counts=new Map()
   for(const w of terms){counts.set(w,(counts.get(w)||0)+1);vocab.add(w)}
   return {card,counts,n:terms.length}
  })
  tutorModels.set(k,{vocab,data})
 }
 const {vocab,data}=tutorModels.get(k),tokens=tutorTerms(query).filter(w=>vocab.has(w))
 if(!tokens.length)return null
 const [best,next]=data.map(t=>({card:t.card,score:tokens.reduce((s,w)=>s+Math.log(((t.counts.get(w)||0)+.3)/(t.n+.3*vocab.size)),0)})).sort((a,b)=>b.score-a.score)
 return best.score-next.score>.9?best.card:null
}
function tutorLesson(k,query){
 const match=tutorClassify(k,query)
 if(!match)return ''
 const [,,title,rule,sample,figure,act]=match
 return `<article class="pathNote"><h3>${title}</h3><p>${rule}</p><details><summary>Günlük örnekle anlat</summary><p>${sample}</p></details>
 ${figure?'<details><summary>Görselle anlat</summary><div class="stim">'+figure()+'</div></details>':''}
 ${btn(act,'Uygulayarak öğren')}</article>`
}
