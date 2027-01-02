// Keep each printable task, answer box and marking key in sync.
{
 function reviseMath(id,{p1,p2,p3,a,b,c,source,...patch}){
  const [code,idx]=id.split('_')
  const q=bank[code].items[idx]
  if(p1||p2||p3)patch.parts=q.parts.map((p,i)=>[p1,p2,p3][i]??p)
  if(q.keys){
   if(a||b||c)patch.keys=q.keys.map((v,i)=>[a,b,c][i]??v)
  }else{
   if(a)patch.a=a
   if(b)patch.b=b
  }
  if(q.caption?.startsWith('Kaşifler'))patch.caption=q.caption.replace('Kaşifler','Kâşifler')
  if(source||patch.caption){
   patch.fig=q.fig+'_review'
   const fig=source?figs[q.fig].replace(...source):figs[q.fig]
   figs[patch.fig]=patch.caption?fig.replace(q.caption,patch.caption):fig
  }
  reviewWritten(id,patch)
 }
 reviseMath('MAT.5.3.7_8',{
  p2:'Üçgeni kenar uzunluklarına göre sınıflandır. Hangi iki kenarın eşit olduğunu ölçüm yapmadan nasıl anlarsın?',
  b:'AC ve BC, pergel açıklığı değiştirilmeden çizilen iki çemberin yarıçaplarıdır. AC = BC = 5 cm ve AB = 8 cm olduğundan ABC ikizkenardır.'
 })
 reviseMath('MAT.5.3.7_9',{
  p2:'D yerine C’yi seçersen üçgenin türü değişir mi? Eşit kalan uzunlukları çemberlerin özelliklerinden yararlanarak açıkla.',
  b:'Değişmez. A merkezli çemberde AC = AD = 4 cm, B merkezli çemberde BC = BD = 6 cm’dir. AB ortak kenardır ve 7 cm’dir. İki üçgen de çeşitkenardır.'
 })
 reviseMath('MAT.5.1.1_8',{
  source:['iki şerit ikişer basamaklı parçalara ayrılıyor.', 'iki şerit parçalara ayrılıyor. Her parçada iki rakam yazıyor.'],
  a:'Parçaları 90, 61, 52, 43, 27, 08 sırasıyla dizerim. Sonuç 906 152 432 708 olur. Dokuz yüz altı milyar yüz elli iki milyon dört yüz otuz iki bin yedi yüz sekiz.',
  b:'08 başa gelemez. Bu yüzden ilk parça olarak 27’yi seçerim. Kalan parçaları küçükten büyüğe dizerim. 270 843 526 190 sayısında milyonlar bölüğü 843, binler bölüğü 526’dır.'
 })
 reviseMath('MAT.5.1.1_9',{
  p2:'Deniz’in yazdığı sayının okunuşunu yaz. Milyonlar bölüğündeki hata sayının değerini nasıl değiştirmiştir?',
  b:'Sekiz milyar dört yüz yirmi milyon beş bin yetmiş. Deniz 042 yerine 420 yazmış. Diğer bölükler aynı kaldığı için artış (420 − 42) × 1 000 000 = 378 000 000 olmuş.'
 })
 reviseMath('MAT.5.1.2_8',{
  p1:'Üç atölyenin malzemeleri bir araya getiriliyor. Her kutuya otuzar malzeme konursa kaç kutu tamamen dolar, kaç malzeme artar? İşlemini göster.',
  c:'Robot atölyesinin alanı 260 − 240 = 20 m² daha büyüktür. Doğa atölyesinde 96 − 84 = 12 koltuk daha fazladır.'
 })
 reviseMath('MAT.5.1.2_9',{
  p1:'Bir fırçanın ve bir boya kutusunun paket içindeki birim fiyatını ve tek başına satış fiyatını hesapla.',
  p2:'Fazladan ürün almadan en az kaç lira ödenir? Her ürün için kaç paket ve kaç tek ürün alınacağını yaz. Seçimini açıkla.'
 })
 reviseMath('MAT.5.4.1_4',{
  p2:'Bir arkadaşın “Çevreleri eşit olan dikdörtgenlerin kenar uzunlukları da aynı olur.” diyor. Kenar uzunlukları santimetre cinsinden doğal sayı olan farklı bir örnekle bu görüşü değerlendir.'
 })
 reviseMath('MAT.5.3.6_4',{
  p2:'Altıgende toplam kaç farklı kısayol açılır? Aynı yöntemi bir beşgene de uygula. Her kısayolu yalnız bir kez saydığını açıkla.'
 })
 reviseMath('MAT.5.3.5_4',{
  a:'K kapalıdır ve sınırı birbirini kesmeden uç uca birleşen doğru parçalarından oluşur. Bu nedenle çokgendir. L açık olduğu, M ise sınırında eğri bulunduğu için çokgen değildir.'
 })
 reviseMath('MAT.5.3.7_10',{
  b:'Her merkez diğer çemberin üzerinde olduğundan AB her iki çemberin de yarıçapıdır. AC = AB ve BC = AB olduğundan üçgen eşkenardır.'
 })
 reviseMath('MAT.5.3.7_11',{
  source:['B merkezlininki','B merkezli çemberin yarıçapı'],
  p1:'A, B ve D noktalarını birleştirerek bir üçgen çiz. AD ve BD uzunluklarını yaz.',
  b:'Öykü yanılıyor. AB = BD = 5 cm ve AD = 3 cm olduğundan üçgen ikizkenardır.'
 })
 reviseMath('MAT.5.1.2_10',{
  p1:'Herkesin aynı anda yola çıkabilmesi için en az kaç araç gerekir? Boş kalacak koltuk sayısını da bul.',
  a:'146 + 8 = 154 kişi var. 4 araçta 128, 5 araçta 160 koltuk bulunur. En az 5 araç gerekir ve 160 − 154 = 6 koltuk boş kalır.'
 })
 reviseMath('MAT.5.1.2_11',{
  p2:'Dağıtıma hazır fidanlar türlerine bakılmadan 9 okula eşit sayıda dağıtılıyor. Bir okul aldığı fidanların 27’sini dikerse o okulda dikilmeyi bekleyen kaç fidan kalır?'
 })
 reviseMath('MAT.5.3.6_5',{
  p1:'K motifini çizmek mümkün mü? Eşkenar üçgenin iç açılarını hesaplayarak açıkla.',
  p2:'L ve M motiflerinin her biri için çizimin mümkün olup olmadığını belirle. Mümkünse diğer iki açının ölçülerini bul, değilse nedenini yaz.',
  b:'İkisi de çizilebilir. 90° veya 110° olan açı iki kez alınırsa üçüncü açıya yer kalmaz. Bu yüzden diğer iki açı eşittir. L’de her biri (180° − 90°) ÷ 2 = 45°, M’de her biri (180° − 110°) ÷ 2 = 35° olur.'
 })
 reviseMath('MAT.5.1.1_12',{
  b:'Yedi milyar elli üç milyon sekiz bin on dört. 008’deki ilk sıfır yüz binler, ikincisi on binler basamağını tutar. Böylece 8, binler basamağında kalır.'
 })
 reviseMath('MAT.5.1.1_13',{
  source:['rakamlarının her biri birer kez kullanılarak','rakamları birer kez kullanılarak']
 })
 reviseMath('MAT.5.3.5_5',{
  p2:'Kalan tasarım neden çokgen oluşturmaz? Tek bir düz tel ekleyerek onu nasıl kapatırsın? Oluşan çokgeni kenar sayısına göre adlandır.',
  b:'L açıktır. Serbest uçlar birleştirildiğinde dört kenarlı bir çokgen oluşur. Bu dörtgen bir dikdörtgendir.'
 })
 reviseMath('MAT.5.1.1_14',{
  p1:'Koşullara uyan en küçük doğal sayıyı yaz. Hangi bölüğü neden 000 olarak yazdığını ve daha küçük bir sayının neden mümkün olmadığını açıkla.',
  a:'“Milyon” söylenmediği için milyonlar bölüğü 000 olur. Milyarlar ve binler bölüklerinin her birine en küçük uygun değeri, yani 1’i veririm. Kalan 5’i birler basamağına yazarım. Sonuç 1 000 001 005 olur.'
 })
 reviseMath('MAT.5.1.1_15',{
  source:['Bir bütçe ekranında tutarın sıfırdan farklı basamakları karışık yazılmış.','Ekranda bütçenin TL cinsinden değeri çözümlenmiş. Sıfırdan farklı rakamların basamak değerleri karışık sırada verilmiş.']
 })
 reviseMath('MAT.5.4.1_7',{
  p1:'Tüm farklı kenar çiftlerini metre cinsinden yaz. Kâğıtta çalışıyorsan dikdörtgenleri kareli zeminde de göster. Çizimler üst üste gelebilir.',
  b:'Komşu kenarların toplamı 18 ÷ 2 = 9 m’dir. Kısa kenar 1 m’den başlar. 5 m seçilirse diğer kenar 4 m olur ve aynı çift tekrarlanır.'
 })
 reviseMath('MAT.5.3.7_4',{
  text:'Plandaki çemberler, A ve B’deki fıskiyelerin su ulaştırabildiği bölgelerin sınırlarıdır. Her çemberin yarıçapı 4 m’dir. AB, BC ve CA boyunca birer düz hortum döşenecek. Bahçıvanın elindeki 12 m hortum yeter mi? Üç uzunluğu ve işlemini yaz.'
 })
 reviseMath('MAT.5.3.7_5',{
  source:['R merkezlinin 3 cm.', 'R merkezli çemberin yarıçapı 3 cm’dir.'],
  text:'Tasarımcı, merkezlerin yerini değiştirmeden çemberlerden birini yeniden çizerek eşkenar üçgen elde etmek istiyor. Hangi çember için pergel açıklığını nasıl değiştirmeli? Yeni kesişim noktasıyla oluşan üçgenin kenarlarını PRK üçgenininkilerle karşılaştır.'
 })
 reviseMath('MAT.5.1.1_5',{
  text:'Kartta amaçlanan sayıyı rakamlarla yaz ve okunuşunu belirt. Baskıda 3’ün basamak değeri nasıl değişmiş?',
  b:'3’ün basamak değeri 30 000 000’dan 300 000’e düşmüştür. En soldaki bölükten sonraki her bölük üç rakamla yazılmalıdır.'
 })
 reviseMath('MAT.5.1.2_5',{
  text:'Görevli “Bir minibüs yeter.” diyor. Herkesin aynı anda gidebilmesi için en az kaç minibüs gerekir? Ek ücreti ve toplam boş koltuk sayısını da hesapla.',
  b:'Ek ücret 2 × 750 = 1 500 TL’dir. Toplam 184 + 24 = 208 koltuk olduğundan 208 − 200 = 8 koltuk boş kalır.'
 })
 reviseMath('MAT.5.4.1_2',{b:'Kısa kenar 6 m’den küçük olamaz. 8 m olursa diğer kenar da 8 m olur. 8 m’yi aşarsa diğer kenardan uzun olur. Bu nedenle başka çift yoktur.'})
 reviseMath('MAT.5.4.2_2',{text:'Koyu karelere taşlar döşendi. Kalan her kareye bir taş konacak. Her birinde 6 taş bulunan 4 paket yeter mi? Hesabında satır veya sütun sayısını nasıl kullandığını göster.'})
 reviseMath('MAT.5.3.6_2',{a:'B ve F, A’nın komşularıdır. Bu nedenle AB ve AF birer kenardır. A’dan çizilen köşegenler AC, AD ve AE’dir.'})
 reviseMath('MAT.5.3.7_6',{text:'Şekilde iki ışık lekesinin sınırları gösteriliyor. A merkezli çemberin yarıçapı 5 m, B merkezli çemberin yarıçapı 3 m’dir. AB = 4 m’dir. Çemberler C ve D’de kesişiyor. A–B–C–A ve A–B–D–A yollarından biri daha kısa mı? İşlemle açıkla.'})
 reviseMath('MAT.5.1.1_6',{b:'3, doğru sayıda binler basamağında ve değeri 3 000’dir. Yanlış sayıda on binler basamağındadır ve değeri 30 000’dir.'})
 reviseMath('MAT.5.3.6_3',{a:'B ve H, A’nın komşularıdır. AB ve AH kenarlar boyunca uzanır.'})
 reviseMath('MAT.5.1.1_0',{text:'Bir müzenin ziyaretçi sayacında 304 027 051 yazıyor. Sayının okunuşunu yaz ve 2’nin basamak değerini bul.'})
 reviseMath('MAT.5.1.1_2',{text:'Bir kartta soldan sağa “18 / 005 / 090 / 407” bölükleri yer alıyor. Sayının okunuşunu ve 5’in basamak değerini yaz.'})
 reviseMath('MAT.5.1.2_0',{text:'Okul şenliğinde 24 masanın her birine 18 bardak limonata verilecek. Şimdiden 156 bardak limonata hazırlandı. Bir sürahi limonata 12 bardağı doldurduğuna göre kaç sürahi daha gerekir? İşlemlerini göster.'})
 reviseMath('MAT.5.1.2_2',{text:'Bir geziye 167 öğrenci ve 12 öğretmen katılıyor. Her minibüste sürücü dışında 32 yolcu için yer var. Herkesin aynı anda gidebilmesi için en az kaç minibüs gerekir? Diğer minibüsler tam dolarsa son minibüste kaç boş yer kalır?'})
 reviseMath('MAT.5.4.1_0',{text:'Dikdörtgen bir bahçenin çevresi 28 m, bir kenarı 5 m’dir. Bu kenara komşu kenarın uzunluğunu bul. Aynı çevreye sahip, kenar uzunlukları metre cinsinden doğal sayı olan farklı bir dikdörtgen örneği ver.'})
 reviseMath('MAT.5.4.1_1',{text:'Çevresi 18 cm olan bir dikdörtgenin kısa kenarı en az 2 cm’dir. Kenar uzunlukları santimetre cinsinden doğal sayı olduğuna göre tüm kenar çiftlerini bul ve neden başka çift olmadığını açıkla.'})
 reviseMath('MAT.5.3.5_1',{
  text:'Ece, bir dikdörtgenin bir kenarını silip yerine aynı uçları birleştiren, dışa doğru kıvrılan bir yay çiziyor. Oluşan kapalı şekil dörtgen midir? Nedenini açıkla ve şekli yeniden dörtgene dönüştür.',
  a:'Hayır. Sınırın bir bölümü eğridir. Dörtgenin sınırı dört doğru parçasından oluşmalıdır.',
  b:'Yayı silip uçlarını bir doğru parçasıyla birleştiririm. Böylece ilk dikdörtgeni elde ederim.'
 })
 // Extend the same correction across the four generated mathematics booklets.
 for(const scenarios of Object.values(extraMath))for(const refs of scenarios)for(const {code,idx} of refs){
  const q=bank[code].items[idx],id=code+'_'+idx
  if(code==='MAT.5.3.7'){
   if(q.caption.endsWith('iskeleti')){
    const [,x,y]=q.a.match(/AD = (\d+) cm, BC = BD = (\d+) cm/)
    reviseMath(id,{b:'AB içte kalır. Dış sınır 2 × ('+x+' + '+y+') = '+(2*(+x + +y))+' cm’dir. '+q.b})
   }else{
    reviseMath(id,{
     source:['B merkezlinin','B merkezli çemberin yarıçapı'],
     p1:q.parts[0].replace(/^Yarıçapları (\d+) cm ve \1 cm olan çemberlerde/, 'Her iki çemberin yarıçapı $1 cm’dir.').replace('gerekçeleriyle yaz.', 'bul. Çemberlerin hangi özelliğinden yararlandığını açıkla.'),
     a:q.a.replace('üzerindedir.','üzerindedir. Bu nedenle AC ve BC ilgili çemberlerin yarıçaplarıdır.')
    })
   }
  }else if(code==='MAT.5.3.6'){
   const v=q.parts[0][0]
   const [edges]=q.a.split(' kenardır.')
   const [diagonals,formula]=q.b.split(' köşegendir. ')
   const [n]=formula.split(' ')
   const p1=q.fig.includes('_3_')&&+n>5
    ?'Bir öğrenci '+v+' köşesinden çıkan her kablonun sahnenin içinden geçeceğini söylüyor. Kenar üzerindeki kabloları adlandırarak görüşünü değerlendir.'
    :q.parts[0]
   reviseMath(id,{
    p1,
    a:(p1===q.parts[0]?'':'Öğrenci yanılıyor. ')+edges+' birer kenardır.',
    b:diagonals+' birer köşegendir. '+n+' köşeden '+v+' ve iki komşusu çıkarılır. Bu yüzden '+v+' köşesinden '+formula.replace('köşegen vardır.','köşegen çizilir.')
   })
  }else if(code==='MAT.5.3.5'){
   const last=q.a.split(' ')[1]
   const link=last+' ile A'
   const closed=q.a.includes('eğridir')
   reviseMath(id,{
    p1:q.parts[0].replace('Şekilden kanıt göster.', 'Şeklin sınırını inceleyerek açıkla.'),
    p2:'İşaretli noktaları taşımadan tek bir değişiklikle tasarımı kesime uygun hâle getir. Oluşan çokgeni kenar sayısına göre adlandır.',
    b:(closed?link+' arasındaki eğrinin yerine bir doğru parçası çizerim. ':link+' noktalarını bir doğru parçasıyla birleştiririm. ')+'Böylece '+q.b.split('çizince ')[1]
   })
  }else if(code==='MAT.5.4.2'){
   reviseMath(id,{p1:q.parts[0].replace('Bir satırı','Her satırında').replace('kare olan','kare bulunan')})
  }else if(code==='MAT.5.4.1'){
   if(q.caption.endsWith('Çit planı'))reviseMath(id,{
    a:'Karşılıklı kenarlar eşit olduğu için çevrenin yarısı bir uzun ve bir kısa kenarın toplamıdır. Kısa kenarı çıkarırım. '+q.a
   })
   else reviseMath(id,{
    source:['Aynı uzunluktaki çitle ikinci bir dikdörtgen oluşturulacak.', 'Aynı çitin tamamı kullanılarak alan yeniden düzenlenecek.'],
    p1:q.parts[0].replace('İlk alanın','Çevresi').replace('metrelik çevresinden uzun kenarı hesapla.','m olan ilk dikdörtgenin uzun kenarını hesapla.')
   })
  }else if(code==='MAT.5.1.1'){
   const capitalize=s=>s[0].toLocaleUpperCase('tr-TR')+s.slice(1)
   if(q.caption.endsWith('Dijital arşiv'))reviseMath(id,{p1:q.parts[0].replace('numarasını yazıyla yaz.', 'sayısının okunuşunu yaz.'),a:capitalize(q.a)})
   else if(q.caption.endsWith('Kayıt denetimi'))reviseMath(id,{p1:'Deniz hangi bölüğü yanlış yazmış? Okunan kayıt kodunu rakamlarla yaz.'})
   else if(q.caption.endsWith('Silinen sayaç'))reviseMath(id,{
    p1:'Bölükleri üçer rakamla göstererek sayaçtaki sayıyı yaz.',
    p2:'Sayının okunuşunu yaz. Binler ve birler bölüklerinin başına eklediğin sıfırların basamaklarını belirt.',
    b:capitalize(q.b).replace('Yüz binler ve yüzler basamakları sıfırdır.','Eklenen sıfırlar yüz binler ve yüzler basamaklarındadır.')
   })
   else if(q.caption.endsWith('Veri sayacı'))reviseMath(id,{
    source:['Sistemdeki toplam veri sayısı','Sistemdeki kayıt sayısı'],
    p1:q.parts[0].replace('rakamla','rakamlarla'),
    b:q.b.replace(/bölüğü (\d) yerine (\d)/,'bölüğü 00$1 yerine 00$2')
   })
  }else if(code==='MAT.5.1.2'){
   const caption=q.caption
   if(caption.endsWith('Stok listesi')){
    const item=q.parts[0].split('kaç ')[1].split(' ')[0]
    reviseMath(id,{
     p1:'Kolilerdeki ve ayrı gelen '+(item==='kitap'?'kitapların':'madalyaların')+' toplam sayısını bul.',
     p2:'Dağıtımdan sonra kaç '+item+' kaldı? Sonucunu ters işlemle kontrol et.'
    })
   }else if(caption.endsWith('Paketleme')){
    const item=q.parts[0].split(' ')[1]
    reviseMath(id,{
     p1:q.parts[0].replace('ile kaç','ile en çok kaç').replace('Kaç tane ürün artar?', 'Bu durumda kaç '+item+' artar?'),
     p2:'Hepsini paketlemek için gereken en az kutu sayısını bul. Kutularda toplam kaç boş yer kalır?',
     b:q.b.replace('Son kutuda','Kutularda toplam')
    })
   }else if(caption.endsWith('Kayıp koli etiketi')){
    const fmt=s=>s.replace(/\b1(\d{3})\b/g,'1 $1')
    const item=q.parts[0].split('kaç ')[1].split(' ')[0]
    reviseMath(id,{
     p1:q.parts[0].replace('kolideki toplamı bul.', 'kolide toplam kaç '+item+' vardı?'),
     p2:'Bir kolide kaç '+item+' olduğunu bul. Sonucunu verilen bilgilerle kontrol et.',
     a:fmt(q.a),b:fmt(q.b),steps:q.steps.map(fmt)
    })
   }
  }
 }
 reviewChoice('mat',0,{why:'Beşgenin sınırı, uç uca birleşen beş doğru parçasından oluşan, kendini kesmeyen kapalı bir çizgidir.'})
 reviewChoice('mat',6,{prompt:'Bir müze turunda her grupta en fazla 18 kişi olabilir. Tura katılacak 127 kişi için en az kaç grup gerekir?'})
 reviewChoice('mat',8,{prompt:'Dikdörtgen bir pano, 6 satır ve 9 sütun oluşturacak biçimde birim karelerle kaplandı. Karelerden 8’i yeşile, kalanı maviye boyandı. Mavi bölgenin alanı kaç birimkaredir?'})
 reviewChoice('mat',17,{prompt:'Bir çiçekçi 157 karanfilin 7’sini ayırdı. Kalanları 10 demete eşit olarak paylaştırdı. Ertesi gün her birinde aynı sayıda karanfil bulunan 4 demet için kaç karanfil gerekir?'})
 reviewChoice('mat',22,{
  prompt:'Bir müzedeki daire biçimli zeminin merkezinden geçen düz bir şeridin iki ucu da dairenin sınırı üzerindedir. Şeridin uzunluğu 14 m ise zeminin merkezinden sınırına kadar olan uzaklık kaç metredir?',
  why:'Şerit merkezden geçtiği ve uçları çember üzerinde olduğu için çapı gösterir. Yarıçap 14 ÷ 2 = 7 m’dir.'
 })
 reviewChoice('mat',24,{prompt:'Bir kasanın şifresi yedi basamaklı bir sayıdır. Şifrenin milyonlar bölüğünde 2, binler bölüğünde 9, birler bölüğünde 61 sayısı yer alır. Hangi şifre kasayı açar?'})
 reviewChoice('mat',27,{
  prompt:'120 cm uzunluğundaki bir telden önce bir kenarı 18 cm olan bir kare yapılıyor. Kalan telin tamamıyla bir eşkenar üçgen oluşturuluyor. Üçgenin bir kenarı kaç santimetredir?',
  why:'Kareye 4 × 18 = 72 cm tel gider. Kalan 120 − 72 = 48 cm tel üç eşit kenar oluşturur. Bir kenar 48 ÷ 3 = 16 cm’dir.'
 })
 reviewChoice('mat',28,{prompt:'12 m uzunluğunda ve 8 m genişliğinde dikdörtgen bir bahçede bir kenarı 3 m olan kare biçimli bir havuz var. Havuzun dışında kalan kısmın tamamına çim ekiliyor. Çim ekilen alan kaç metrekaredir?'})
 reviewQuiz('mat',0,{
  prompt:'Yarıçapları eşit iki çemberin merkezleri A ve B, kesişim noktalarından biri C’dir. AC = 5 cm ve AB = 7 cm ise ABC üçgeninin çevresi kaç santimetredir?',
  explain:'C iki çemberin de üzerindedir. Yarıçaplar eşit olduğundan AC = BC = 5 cm’dir. Çevre 5 + 5 + 7 = 17 cm’dir.'
 })
}
