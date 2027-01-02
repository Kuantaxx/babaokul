// Supplementary open-ended practice. No official scenario numbers or exam averages.
const yearUnits={
 mat:[
 ['Kesirler ve ölçme','Aynı büyüklükteki bütünleri karşılaştırırken paydaları eşitle. Birim kesir, eş parçalardan yalnız biridir.',
 ['Eş uzunlukta iki şeritten birinin 3/4’ü, diğerinin 5/8’i boyalı. Hangi şeritte boyalı kısım daha uzun? Açıkla.','3/4 = 6/8. İlk şeritte boyalı kısım, bir şeridin uzunluğunun 1/8’i kadar daha uzundur.'],
 ['Bir yürüyüş yolunun 2/5’i ağaçlık. Yol 30 eş parçaya ayrılırsa kaç parça ağaçlıktır?','30 ÷ 5 = 6, 6 × 2 = 12 parça.'],
 ['Sena 1/2 litre, Can 0,45 litre su içti. Kim daha çok içti?','1/2 litre = 0,50 litre. Sena 0,05 litre fazla içti.']],
 ['Veri ve olasılık','Bir olayın olabilirliğini değerlendirirken eş olasılıklı sonuçları belirle. Veriden çıkarabildiğin sonuçla tahmini ayır.',
 ['Bir torbada aynı boyda 6 mavi ve 2 sarı bilye var. Bakmadan bir bilye çekilecek. Hangi renk daha olası? Neden?','Mavi. 8 eş olasılıklı seçimin 6’sı mavi, 2’si sarı.'],
 ['Bir ankette tiyatroyu 12, müziği 9, sporu 15 kişi seçti. Her öğrenci tek seçim yaptı. Kaç kişi katıldı?','12 + 9 + 15 = 36 kişi.'],
 ['Okulda beş şube var. Yalnız bir şubeye en sevdikleri etkinlik sorulmuş. Sonuçtan tüm okulun en sevdiği etkinliği kesin olarak çıkarabilir miyiz? Gerekçeni yaz.','Hayır. Bir sınıfın seçimleri diğer sınıfların tercihlerini temsil etmeyebilir.']]],
 fen:[
 ['Işığın yayılması ve madde','Işık, her yerinde aynı özellikleri taşıyan saydam bir ortamda doğrusal yayılır. Opak cisim ışığın geçişini engeller. Isı, sıcaklık farkı nedeniyle aktarılır.',
 ['Noktasal ışık kaynağı ve perde sabit. Aralarındaki kuklayı ışık kaynağına yaklaştırırsan perdedeki gölgenin büyüklüğü nasıl değişir?','Kuklanın gölgesi büyür. Kenarlarından geçen ışınlar perdede daha geniş yer kaplar.'],
 ['Eşit miktarda 20 °C ve 40 °C su karıştırılıyor. Çevreye ısı kaybı yok. Isı hangi yönde aktarılır?','Sıcak sudan soğuk suya. Sıcaklıklar eşitlenene kadar aktarım sürer.'],
 ['Pencere için buzlu cam seçildi. Gün ışığı girse de içerisi neden net görünmez?','Buzlu cam yarı saydamdır. Işığı geçirirken dağıtır.']],
 ['Devreler ve kaynaklar','Ampul için uygun pil ve kesintisiz iletken yol gerekir. Bir deneyde bir değişkeni değiştirip diğerlerini sabit tut.',
 ['Basit bir devrede pil, bağlantı kabloları ve ampul sağlam. Devrede yalnızca bir anahtar var. Anahtar açıkken ampul neden yanmaz?','İletken yol kesiktir. Devreden akım geçmez.'],
 ['Pil sayısının etkisini araştıran grup hem ampul hem pil sayısını artırıyor. Deneyi nasıl düzeltirsin?','Aynı tür pilleri aynı yönde art arda bağlar, yalnızca pil sayısını değiştiririm. Ampullerin türünü, sayısını ve bağlantı biçimini aynı tutarım.'],
 ['Sınıf aydınlıkken lambaların açık kalmasını önleyecek bir öneri ve etkisini yaz.','Gün ışığı yeterliyken gereksiz lambaları kapatabiliriz. Böylece elektrik tüketimi azalır.']]],
 tur:[
 ['İletişim ve anlam','Bir metinde açıkça söyleneni, ipuçlarından çıkardığın düşünceden ayır. Sonucunu metinden kanıtla.',
 ['“Kütüphanenin kapısında durdu. Elindeki kitabı göğsüne bastırıp derin bir nefes aldı.” Kahramanın duygusu hakkında bir tahmin yap, kanıt göster.','Heyecanlı olabilir. Kitabını sıkıca tutması ve derin nefes alması bunu düşündürüyor.'],
 ['“Çantanı oradan çek!” sözünü bir arkadaşına nazikçe söyle.','Çantanı biraz yana alabilir misin?'],
 ['“Şemsiyemi açtım çünkü yağmur başladı.” cümlesindeki sebep ve sonucu ayır.','Sebep yağmurun başlaması, sonuç şemsiyeyi açmamdır.']],
 ['Metin kurma','Bir paragrafta ana düşünceyi örneklerle destekle. Bağlama göre uygun geçiş ifadeleri kullan.',
 ['Bir okul bahçesinde kuşlar için su kapları bırakılıyor. Bu habere bir başlık yaz.','Okul Bahçesinde Kuşlara Su Molası'],
 ['“Önce tohumları ektik. … onları suladık.” Boşluğa zaman sırası bildiren bir ifade getir.','Sonra veya ardından.'],
 ['“Düzenli okuma sözcük bilgimizi artırır.” düşüncesini bir örnekle destekle.','Bir öyküde karşılaştığım “patika” sözcüğünü öğrendim ve kendi yazımda kullandım.']]],
 sos:[
 ['Demokratik yaşam','Ortak kararlarda farklı görüşleri dinlemek ve herkesin söz hakkını korumak önemlidir.',
 ['Sınıfınız bir kulüp temsilcisi seçecek. Her adaya konuşmak için eşit süre verilmesi neden önemlidir?','Adaylara eşit fırsat tanır ve sınıfın bilinçli seçim yapmasını sağlar.'],
 ['Bir öğrenci teneffüste kitaplık kurmayı önerdi. Karara katılmak için ne yapabilirsin?','Görüşümü paylaşır, arkadaşlarımı dinler, ortak oylamaya katılırım.'],
 ['Söz alan arkadaşını sürekli bölen bir öğrenci hangi hakkı zedeler?','Arkadaşının düşüncesini ifade etme hakkını.']],
 ['Ekonomi ve teknoloji','Sınırlı kaynakları kullanırken ihtiyaç ve istekleri ayır. Üretimden tüketime uzanan adımları izle.',
 ['Okul için kalem ve süslü bir anahtarlık istiyorsun. Paran yalnız birine yetiyor ve kalemin kalmadı. Hangisine öncelik verirsin?','Ders için gerekli olan kaleme. Anahtarlık ertelenebilecek bir istektir.'],
 ['Bir çiftçinin domatesi yetiştirip kamyonla pazara göndermesi hangi iki aşamaya örnektir?','Yetiştirmek üretim, taşımak dağıtımdır.'],
 ['Görüntülü görüşmenin uzaktaki akrabalar için bir yararını yaz.','Farklı yerlerdeki kişiler birbirlerini görerek anında konuşabilir.']]],
 eng:[
 ['Daily life','Use the simple present for routines. For he or she, add the correct verb ending.',
 ['Mira walks to school at eight. How does she go to school?','She walks to school.'],
 ['Ben has lunch at twelve. Ask about the time of his lunch.','What time does Ben have lunch?'],
 ['Write a sentence about your morning routine.','I brush my teeth in the morning.']],
 ['My neighbourhood','Use next to, opposite and between to describe places.',
 ['The park is between the school and the bank. Which place is in the middle?','The park is in the middle.'],
 ['There is a shop next to my house. Where is the shop?','It is next to my house.'],
 ['Write a question to ask for the location of a museum.','Where is the museum?']]],
 de:[
 ['Meine Familie','Aile üyelerini tanıtırken isme uygun sözcüğü seç. Örneğin “mein Bruder” ve “meine Mutter” deriz.',
 ['Ich bin Ada. Tom ist mein Bruder. Wer ist Tom für Ada?','Tom ist ihr Bruder.'],
 ['“Bu benim annem.” cümlesini Almanca yaz.','Das ist meine Mutter.'],
 ['Wie heißt du? Kendi adınla yanıtla.','Ich heiße Ada.']],
 ['Mein Tag','Saat söylerken tam saatlerde Uhr kullanabilirsin.',
 ['Der Unterricht beginnt um acht Uhr. Wann beginnt der Unterricht?','Um acht Uhr.'],
 ['“Ben futbol oynuyorum.” cümlesini Almanca yaz.','Ich spiele Fußball.'],
 ['Was machst du gern? Almanca bir örnek ver.','Ich lese gern.']]],
 din:[
 ['Peygamber kıssaları','Kıssaları okurken olay, davranış ve çıkarılabilecek ders arasındaki ilişkiyi düşün.',
 ['Hz. Yusuf’un kardeşlerini affetmesinden hangi değeri çıkarırsın?','Bağışlayıcı olma.'],
 ['Uzun bir çalışmada zorluk yaşayan biri sabrını nasıl gösterebilir?','Çalışmasını küçük adımlara ayırıp zaman tanıyabilir. Zorlandığı yerde yardım isteyebilir.'],
 ['Bir kıssadan öğrendiğin değeri sınıfta nasıl uygulayabileceğini yaz.','Özür dileyen arkadaşımı bağışlayabilirim.']],
 ['Mimarimizde dinî motifler','Cami bölümlerini görevleriyle, bezeme sanatlarını kullandıkları malzemelerle ilişkilendir.',
 ['Cami gezisinde kıble yönünü gösteren bölüm soruluyor. Adını ve görevini yaz.','Mihrap, kıble yönünü gösterir.'],
 ['Cuma hutbesinin okunduğu basamaklı bölümün adı nedir?','Minber.'],
 ['Duvarlarda renkli, sırlı seramiklerle desenler gördün. Hangi sanata örnektir?','Çini sanatı.']]],
 pey:[
 ['Güvenilirlik','Bir olayda verilen sözleri ve davranışların başkalarına etkisini belirle.',
 ['Bir öğrenci ödünç aldığı kitabı zamanında geri getiriyor. Hangi değere örnektir?','Emanete özen gösterme ve güvenilirlik.'],
 ['Hz. Muhammed’e el-Emin denmesi hangi özelliğine işaret eder?','Güvenilir olmasına.'],
 ['Emanet edilen eşya zarar gördüğünde dürüst biri ne yapar?','Durumu açıkça söyler ve zararı gidermeye çalışır.']],
 ['Birlikte karar verme','İstişare, karar verirken başkalarının görüşünü almaktır.',
 ['Bir sınıf gezisi için herkese fikrini sormak hangi davranışa örnektir?','İstişareye.'],
 ['Görüşü kabul edilmeyen arkadaşınla nasıl konuşursun?','Fikrini paylaştığı için ona teşekkür eder ve kararın gerekçesini açıklarım.'],
 ['Farklı görüşler ortak karara nasıl yardım edebilir?','Daha önce düşünülmeyen çözüm yolları ortaya çıkabilir.']]],
 masal:[
 ['Masal dünyası','Olağanüstü varlıklar ve olaylar masal dünyasını kurabilir.',
 ['“Yaşlı ağaç çocuğa dönüp ‘Dereyi izle, eve varırsın.’ demiş.” Burada ağaca hangi insana özgü özellik verilmiş?','Ağaç, bir insan gibi konuşup çocuğa yol gösteriyor.'],
 ['Bir masala uygun başlangıç yaz.','Bir varmış bir yokmuş, uzak bir köyde bir değirmenci yaşarmış.'],
 ['Kahramanın iyiliğini gösteren bir olay uydur.','Kahraman son ekmeğini aç bir kuşla paylaşmış.']],
 ['Destan ve ortak bellek','Destanlarda bir toplumu etkileyen olaylar kahramanlık ve olağanüstü unsurlarla anlatılabilir.',
 ['Bütün bir halkın göçünü anlatan bir destanda hangi ortak duygu işlenebilir?','Yurt sevgisi ve dayanışma.'],
 ['Bir kahramanın dağı tek hamlede aşması nasıl bir anlatım örneğidir?','Abartılı, olağanüstü bir anlatım.'],
 ['Masal ile destanın bir farkını açıkla.','Destanlarda bir toplumun ortak geçmişi öne çıkabilir. Masallarda yer ve zaman çoğu kez belirsizdir.']]]
}
function yearMath(g,term,n,turn){
 const a=turn%8+3,b=a+2
 const lessons={
  6:[
   ['Çarpanlar','Bir sayıyı kalansız bölen pozitif tam sayıları çarpan çiftleriyle bulabilirsin.',['Bir etkinliğe '+a*b+' öğrenci katılıyor. '+a+' kişilik eş gruplar kurulursa kaç grup oluşur?',a*b+' ÷ '+a+' = '+b],['24 kartı eşit sayıda kart içeren kutulara ayır. Olası kutu sayılarını yaz.','1, 2, 3, 4, 6, 8, 12, 24.']],
   ['Kesirler','Bir çokluğun kesrini bulmak için önce eş parçayı bul.',[a*8+' sayfalık kitabın 3/8’i okundu. Kaç sayfa kaldı?',5*a+' sayfa.'],['Bir ipin yarısı mı yoksa 3/5’i mi daha uzundur?','3/5 daha uzun çünkü 6/10 > 5/10.']]],
  7:[
   ['Tam sayılar','Sıcaklığı sayı doğrusu üzerinde düşün. Artış sağa, azalış sola doğru bir harekettir.',['Sıcaklık −'+a+' °C iken '+b+' °C artıyor. Son sıcaklık nedir?','2 °C.'],['Deniz yüzeyinin 8 m altındaki dalgıç 3 m yükseliyor. Konumunu tam sayıyla göster.','−5 m.']],
   ['Yüzdeler','Yüzde, bir bütünü yüz eş parçaya göre ifade eder.',[a*100+' TL tutarındaki kitaba %20 indirim var. Fiyatı kaç TL olur?',a*80+' TL.'],['40 kişilik grubun dörtte biri yüzde kaçtır?','%25.']]],
  8:[
   ['Üslü ifadeler','Bir sayı kendisiyle çarpıldığında ikinci kuvvetini bulursun.',['Bir kare bahçenin bir kenarı '+b+' m. Alanını üslü biçimde ve sayı olarak yaz.',b+'² = '+b*b+' m².'],['Her saat ikiye katlanan bir sayı 1’den başlarsa 5 saatte ne olur?','2⁵ = 32.']],
   ['Doğrusal ilişkiler','Sabit bir ücret ile birim başına değişen ücreti ayır.',['Bisiklet kiralamanın başlangıç ücreti '+b+' TL, saat ücreti '+a+' TL. 4 saatin ücretini hesapla.',b+' + 4 × '+a+' = '+(b+4*a)+' TL.'],['y = 2x + 3 ilişkisinde x değeri 1 artınca y ne kadar artar?','2 artar.']]]
 }
 const [title,note,...problems]=lessons[g][term-1]
 return [title,note,...(n===2?problems.reverse():problems)]
}


function yearStudy(selected,level){
 const opts=ui.yearPrefs||{}
 let g=[5,6,7,8].includes(opts.g)?opts.g:5,k=Object.hasOwn(yearUnits,opts.k)?opts.k:'mat',term=opts.term===1?1:2,n=opts.n===2?2:1
 if(Object.hasOwn(yearUnits,selected))k=selected
 if([5,6,7,8].includes(level))g=level
 const option=(val,title,current)=>`<option value="${val}" ${current===val?'selected':''}>${title}</option>`
 function draw(){
  if(g!==5)k='mat'
  const token=[g,k,term,n].join('-')
  const log=(ui.yearLog??={})[token]??={answers:[],turn:0}
  const first=g===5&&term===1
  const base=first?choiceBank[k].slice(n===1?0:5,n===1?3:8):null
  if(first&&!log.orders)log.orders=base.map(()=>choiceMix([0,1,2,3]))
  const [title,note,...items]=g!==5?yearMath(g,term,n,log.turn):first?
    [base.map(q=>q.name).join(' · '),'Bu alıştırmada seçeneklere bakmadan çözümünü gerekçelendir. Sonra çözümünü örnekle karşılaştır.',...base.map((q,i)=>[q.prompt+' '+log.orders[i].map((j,r)=>choiceLetters[r]+') '+q.options[j]).join('   '),q.options[0]+'. '+q.why])]:yearUnits[k][n-1]
  const logs=Object.entries(ui.yearLog).filter(([id,l])=>id.startsWith(g+'-')&&l.finished)
  if(first)persist()
  show('year',`<div class="narrow pathHub">${btn('path',icon('back')+'Öğrenme haritam','link')}
   ${pageHeading('calendar','Yıl boyunca','Kısa bir konu tekrarı yap. Sonra kendi cümlelerinle yanıtla.')}
   <section class="panel"><div class="row pathForm">
   <select id="schoolLevel" aria-label="Sınıf">${[5,6,7,8].map(i=>option(i,i+'. sınıf',g)).join('')}</select>
   <select id="schoolCourse" aria-label="Ders">${(g===5?Object.keys(yearUnits):['mat']).map(c=>option(c,shortName(c),k)).join('')}</select>
   <select id="schoolTerm" aria-label="Dönem">${[1,2].map(i=>option(i,i+'. dönem',term)).join('')}</select>
   <select id="schoolSet" aria-label="Çalışma">${[1,2].map(i=>option(i,i+'. çalışma',n)).join('')}</select></div>
   <small>${g===5?'Bu kısa çalışmalar yazılı ortalamana katılmaz. Okulunun konu sırası değişebilir.':'Bu sınıfta yalnız örnek matematik çalışmaları var. Dönemler çalışma sırasını gösterir.'}</small>
   <h2>${title}</h2><details><summary>Konu özeti</summary><p>${note}</p>${first?base.map(q=>'<p>'+escapeHtml(q.why)+'</p>').join(''):''}</details>
   ${g===5&&term===1?btn('choose:'+k,'1. dönem 2. yazılı kitapçıklarım','link'):''}
   ${g===5&&term===2&&k==='fen'?btn('labPlus:'+(n===1?'shadow':'circuit'),'Deneyi aç','link'):k==='mat'?btn('mathDesk','Matematik masası','link'):''}
   <form id="yearAnswers">${items.map(([prompt,answer],i)=>`<article class="pathTopic"><label><b>${i+1}. ${escapeHtml(prompt)}</b>${first?stimulus(choiceVisual(k,choiceBank[k].indexOf(base[i]),base[i].prompt)):''}<textarea aria-label="${i+1}. yanıt" rows="3" maxlength="1500" data-year="${i}" ${log.finished?'readonly':''}>${escapeHtml(log.answers[i]||'')}</textarea></label>
   ${log.finished?`<div class="pathNote"><b>Örnek yanıt</b><p>${escapeHtml(answer)}</p><label><input type="checkbox" data-self="${i}" ${log.self?.[i]?'checked':''}> Bu bölümü açıklayabiliyorum.</label></div>`:''}</article>`).join('')}
   <button class="primary">${log.finished?'Yeniden çalış':'Bitir ve yanıtları karşılaştır'}</button></form>
   <p id="yearStatus" role="status"></p>
   <details><summary>Çalışma geçmişim</summary>${logs.map(([id,l])=>{const [grade,c,t,r]=id.split('-');return '<p>'+shortName(c)+' · '+Number(t)+'. dönem · '+Number(r)+'. çalışma · '+dateText(l.finished)+' · '+l.self.filter(Boolean).length+' yanıtı açıklayabiliyorum.</p>'}).join('')||'Henüz tamamlanan çalışma yok.'}</details>
   </section>${yearBreak()}${yearFilePanel()}${yearSpeech(k)}</div>`)
  const update=()=>{ui.yearPrefs={g,k,term,n};persist();draw()}
  $('#schoolLevel').onchange=e=>{g=Number(e.target.value);update()}
  $('#schoolCourse').onchange=e=>{k=e.target.value;update()}
  $('#schoolTerm').onchange=e=>{term=Number(e.target.value);update()}
  $('#schoolSet').onchange=e=>{n=Number(e.target.value);update()}
  const form=$('#yearAnswers')
  form.oninput=e=>{
   if(e.target.hasAttribute('data-year'))log.answers[Number(e.target.dataset.year)]=e.target.value
   if(e.target.hasAttribute('data-self'))log.self[Number(e.target.dataset.self)]=e.target.checked
   persist()
  }
  form.onsubmit=e=>{
   e.preventDefault()
   if(log.finished){
    log.turn++;delete log.orders;log.answers=[];delete log.self;delete log.finished
   }else{
    if(!log.answers.some(v=>v?.trim())){$('#yearStatus').textContent='Önce bir yanıt yaz.';return}
    log.finished=today();log.self=items.map(()=>false)
   }
   update()
   $('#yearAnswers').scrollIntoView({block:'start'})
  }
  bindYearTools(k,g)
 }
 draw()
}
function yearBreak(){
 return `<section class="panel"><h2>Tatil programım</h2><form id="holiday" class="pathForm">
 <label>Başlangıç <input type="date" value="${today()}" required min="${today()}"></label>
 <p>Bir hafta boyunca gün aşırı dört kısa çalışma. Boş bırakılan günlerde dinlen.</p>
 <button class="btn">Planıma ekle</button><p role="status"></p></form>${btn('plan','Takvimi gör','link')}</section>`
}
function yearSpeech(k){
 const prompt=k==='de'?'Stell dich vor. Wie heißt du? Was machst du gern?':k==='eng'?'Describe your school day. What time do you get up?':'Yeni öğrendiğin bir konuyu arkadaşına anlat. Bir örnek ver ve en önemli fikri tekrarla.'
 return `<section class="panel"><h2>Dinle ve anlat</h2><div class="row">${btn('listen:eng','İngilizce dinleme')}${btn('listen:de','Almanca dinleme')}</div>
 <p>${prompt}</p><button class="btn" id="yearSpeak">Konuşmamı kaydet</button>
 <audio id="yearPlay" hidden controls style="max-width:100%"></audio><p role="status" id="yearMic">En fazla 45 saniye. Kaydı yalnız sen dinlersin. Sayfadan ayrılınca silinir.</p>
 ${['Ana fikri anlattım.','Anlaşılır konuştum.','Bir örnek verdim.'].map(v=>'<label class="selectRow"><input type="checkbox"> '+v+'</label>').join('')}</section>`
}
function yearFilePanel(){
 return `<section class="panel"><h2>Öğretmenimin dosyası</h2>
 <p>PDF veya fotoğrafı bu cihazda aç. Metni oku ve boşluk doldurma kartı hazırla veya kendin bir soru yaz. Dosya kaydedilmez. Yalnızca eklediğin kartlar profilde kalır.</p>
 <input type="file" id="yearSource" accept="application/pdf,image/jpeg,image/png,image/webp"><div id="yearPreview"></div>
 <form id="yearCard"><label>Sorum<textarea required name="title" maxlength="400"></textarea></label><label>Yanıtım<textarea name="text" required maxlength="950"></textarea></label><button class="btn">Kartı ekle</button></form><div id="myDeck"></div></section>`
}
let yearCleanup=null
function bindYearTools(k,g){
 const deck=ui.fileDeck??=[]
 const showDeck=()=>{
  $('#myDeck').innerHTML=deck.map((v,i)=>v.k===k&&v.g===g?`<details><summary>${escapeHtml(v.title)}</summary><p>${escapeHtml(v.text)}</p><button class="link" data-card-remove="${i}">Kartı kaldır</button></details>`:'').join('')
 }
 showDeck()
 $('#yearCard').onsubmit=e=>{
  e.preventDefault()
  const {title,text}=Object.fromEntries(new FormData(e.target))
  if(!title.trim()||!text.trim())return
  deck.unshift({g,k,title,text});persist();e.target.reset();showDeck()
 }
 $('#myDeck').onclick=e=>{
  if(e.target.hasAttribute('data-card-remove')&&confirm('Bu kartı kaldırmak istiyor musun?')){deck.splice(Number(e.target.dataset.cardRemove),1);persist();showDeck()}
 }
 $('#holiday').onsubmit=e=>{
  e.preventDefault()
  const day=e.target.querySelector('input').value
  let added=0
  for(const offset of [0,2,4,6]){
   const date=coachPlus(day,offset),note=g+'. sınıf · '+shortName(k)+' tatil tekrarı'
   if(!ui.plan.some(t=>t.date===date&&t.note===note)){
    ui.plan.push({date,k,note,kind:'holiday',level:g,done:false,minutes:15,id:Date.now()+offset});added++
   }
  }
  persist();e.target.querySelector('[role=status]').textContent=added?added+' çalışma eklendi.':'Bu program zaten takviminde.'
 }
 let fileURL,recordURL,rec,stream,timer,releaseReader
 const stop=()=>{clearTimeout(timer);if(rec?.state==='recording')rec.stop();stream?.getTracks().forEach(t=>t.stop())}
 const b=$('#yearSpeak'),status=$('#yearMic'),play=$('#yearPlay')
 const hide=()=>{if(document.hidden)stop()}
 document.addEventListener('visibilitychange',hide)
 yearCleanup=()=>{
  document.removeEventListener('visibilitychange',hide);stop()
  releaseReader?.()
  if(fileURL)URL.revokeObjectURL(fileURL)
  if(recordURL)URL.revokeObjectURL(recordURL)
 }
 $('#yearSource').onchange=e=>{
  const f=e.target.files[0],view=$('#yearPreview')
  releaseReader?.()
  if(fileURL)URL.revokeObjectURL(fileURL)
  view.replaceChildren()
  if(!f||!['application/pdf','image/png','image/webp','image/jpeg'].includes(f.type))return
  fileURL=URL.createObjectURL(f)
  const pdf=f.type==='application/pdf',v=document.createElement(pdf?'iframe':'img')
  v.src=fileURL;v.title='Çalışma dosyası';v.style.cssText='width:100%;height:'+(pdf?'54vh':'auto')
  view.append(v)
  if(pdf){
   const link=document.createElement('a')
   link.href=fileURL;link.target='_blank';link.rel='noopener';link.textContent='PDF’yi ayrı aç'
   view.append(link)
  }
  releaseReader=bindStudyReader(view,f)
 }
 b.onclick=async()=>{
  if(rec?.state==='recording')return stop()
  b.disabled=true
  try{
   stream=await navigator.mediaDevices.getUserMedia({audio:true})
   if(!b.isConnected||document.hidden)return stop()
   rec=new MediaRecorder(stream)
   const chunks=[]
   rec.ondataavailable=e=>chunks.push(e.data)
   rec.onstop=()=>{
    if(!b.isConnected)return
    if(recordURL)URL.revokeObjectURL(recordURL)
    recordURL=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}))
    play.src=recordURL;play.hidden=false;b.textContent='Tekrar kaydet';status.textContent='Kendini dinle. Aşağıdaki ölçütleri kontrol et.'
   }
   rec.start();b.textContent='Bitir';status.textContent='Kayıt sürüyor.';timer=setTimeout(stop,45000)
  }catch{stop();status.textContent='Mikrofon izni veya kayıt desteği yok. Sesli olarak prova yapabilirsin.'}
  finally{b.disabled=false}
 }
}
