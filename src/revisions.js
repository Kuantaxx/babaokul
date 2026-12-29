// Edits use the previous caption as the key. Prior attempts keep the text and criteria seen at the time.
const reviewEdits={
 'Kaybolan sıfırlar':[1,'Deniz’in yazdığı sayıyı sözcüklerle oku. Söylenen sayı ile arasındaki farkı milyonlar bölüğünden yararlanarak açıkla.','Sekiz milyar dört yüz yirmi milyon beş bin yetmiş. Deniz 042 yerine 420 yazmış. 42 milyon yerine 420 milyon olmuş.'],
 'Sayı şeridi':[1,'En küçük 12 basamaklı sayıyı oluştur. İlk parçayı seçme nedenini açıkla. Milyonlar ve binler bölüklerini ayrı ayrı yaz.','08 başa gelemez. 27 ile başlanır. 270 843 526 190. Milyonlar bölüğü 843, binler bölüğü 526.'],
 'Yelken kalıbı':[1,'C kullanıldığında üçgenin türü değişir mi? Ölçmeden, hangi kenarların eşit kaldığını çemberlerin özellikleriyle açıkla.','Değişmez. AC = AD = 4 cm ve BC = BD = 6 cm aynı çemberlerin yarıçaplarıdır. Ortak AB ise 7 cm olduğundan ikisi de çeşitkenardır.'],
 'İki pergel izi':[1,'Cetvel kullanmadan ve açı ölçmeden üçgenin türünü kenarlarına göre açıkla. Hangi iki uzunluk yarıçap oldukları için eşittir?','AC ve BC eşit yarıçaplar olduğundan 5 cm’dir. AB 8 cm’dir. Bu yüzden ABC ikizkenardır.'],
 'Robotun izleri':[0,'K, L ve M çizimlerinin her biri için çokgen olup olmadığını, sınırını oluşturan çizgileri ve kapalılığı dikkate alarak açıkla.','K kapalı ve yalnız doğru parçalarından oluştuğu için çokgendir. L açıktır. M kapalıdır ancak bir parçası eğridir.'],
 'Bilim merkezinde bir gün':[0,'Malzemeler birleştirilip 30’ar malzemelik kutulara dolduruluyor. Kaç kutu tamamen dolar, kaç malzeme artar? İşlemini göster.','450 + 380 + 325 = 1 155. 1 155 = 38 × 30 + 15. 38 tam kutu, 15 artan malzeme.'],
 'Gezi yolunun kısayolları':[1,'Bir ekip aynı hesabı bir beşgen için yapmak istiyor. Altıgendeki farklı kısayol sayısını bul, ardından yöntemi beşgene uygula.','Altıgende 6 × 3 ÷ 2 = 9, beşgende 5 × 2 ÷ 2 = 5. Bir yol iki ucundan sayıldığından toplam ikiye bölünür.'],
 'Panonun çerçevesi':[1,'Bir arkadaşın aynı çevreye sahip her dikdörtgenin kenarları da aynı olur diyor. Tam santimetre cinsinden farklı bir örnekle düşüncesini değerlendir.','Örneğin 10 cm ve 18 cm. 2 × (10 + 18) = 56 cm. Aynı çevre farklı kenar uzunluklarıyla elde edilebilir.'],
 'İki gözlem gecesi':[1,'P ile R arasına bir ana evre kartı ekleyerek modeli tamamla. Karttaki aydınlık bölümü tarif et. P’den R’ye yaklaşık kaç hafta geçer?','Araya dolunay gelir. Görünen diskin tamamı aydınlıktır. İlk dördünden dolunaya yaklaşık bir hafta, dolunaydan son dördüne de yaklaşık bir hafta geçer. Toplam süre yaklaşık iki haftadır.'],
 'İki farklı model':[1,'İpek’in modelini düzelt. Lambayı söndürmeden aydınlık görünen bölümün nasıl değişeceğini açıkla.','Topu başın çevresinde, başın gölgesine girmeyecek biçimde gezdiririz. Aydınlık yarının bize dönük kısmı değişir. Evrelerin nedeni Dünya’nın gölgesi değildir.'],
 'Bir otobüs yolculuğu':[1,'Merkezdeki ilin konumunu krokiye göre açıkla. Ardından kendi ilini bir komşu ile veya doğal unsurla ilişkilendirerek tanıt.','Ankara, Kırıkkale’nin batısında ve Konya’nın kuzeyindedir. İkinci cümle yerel bilgiyle uyumlu olmalıdır. Örneğin Antalya Akdeniz kıyısındadır.'],
 'Sınır gezisi':[1,'Ülkenin para birimini yaz. Bilgi kartını sergilemeden önce bu bilgiyi hangi kaynaktan, nasıl doğrularsın?','Gürcistan larisi. Örneğin ülkenin merkez bankasının güncel para birimi bilgisiyle karttaki bilgiyi karşılaştırırım.'],
 'Bir duyguyu tanıyalım':[0,'Metinde hangi duygu anlatılıyor? Bu duygunun ne zaman ortaya çıktığını ve ona eşlik edebilen iki duyguyu yalnız metinden yararlanarak yaz.','Hayal kırıklığı. Emek verilen bir işte beklenen sonuç gerçekleşmediğinde ortaya çıkabilir. Üzüntü ve kızgınlık eşlik edebilir.'],
 'Köyün hafızası':[1,'Seçtiğin üç anahtar ifadenin her birine metinden bir kanıt göster. İçlerinden hangisinin tüm metni en iyi yansıttığını gerekçelendir.','Oyunların kurallarını yazma, arşivde saklama ve küçük sınıflara öğretme birer kanıttır. Örneğin kuşaklar arası aktarım, hem kayıt tutma hem öğretme amacını kapsar.'],
 'Our school team':[1,'Write two sentences about the school team. Say where the school is and which club Mina’s friends are in.','The school is in Ankara. Mina’s friends are in the music club.'],
 'Club day':[0,'Noah can only come to school clubs on Tuesday. Which club can he join? Use a fact about each club in your answer.','He can join the photo club on Tuesday. The chess club meets on Friday, so he cannot join it.'],
 'Vakit çizelgesi':[1,'Beş vaktin adını oluş sırasıyla kullanarak takvimin ne işe yaradığını bir cümlede özetle.','Takvim sabah, öğle, ikindi, akşam ve yatsı namazlarının vakitlerini öğrenmemize yardımcı olur.'],
 'Mahallede cuma günü':[1,'Hasta komşunun ve yardım edenlerin bu buluşmadan nasıl etkilenebileceğini ayrı ayrı açıkla.','Hastanın ihtiyaçları karşılanabilir ve yalnızlığı azalabilir. Yardım edenler ortak sorumluluk alarak aralarındaki bağı güçlendirebilir.'],
 'Ein Brief aus Wien':[1,'Schreibe je einen Satz über deinen Wohnort und deine Sprachen. Stelle Felix eine Frage zu seinem Alter.','Ich wohne in Ankara. Ich spreche Türkisch und Deutsch. Wie alt bist du?'],
 'Das Familienheft':[1,'Notiere die drei Informationen über den Vater. Verwende dieselbe Reihenfolge wie bei der Mutter.','Name – Hasan. Alter – 39 Jahre. Beruf – Koch.'],
 'Dönüş yolculuğu':[0,'Kartları zaman sırasına koy. Annesinin vefatından sonra Ümmü Eymen’in ve dedesinin nasıl destek olduklarını açıkla.', 'L, M, K. Ümmü Eymen onu güvenle Mekke’ye ulaştırmış, ardından dedesi bakımını üstlenmiştir.'],
 'İsimsiz hatıra kartı':[1,'Hz. Peygamber’in bir çocuğa güvenip görev vermesi o çocuğu nasıl yetiştirir? Enes’in davranışını kanıt göstererek açıkla.','Güvenilen çocuk sorumluluk almayı ve emaneti korumayı öğrenir. Enes’in kendisine emanet edilen sırrı saklaması buna örnektir.']
}
const previousItems=new Map()
for(const [code,g] of Object.entries(bank)){
 for(const [idx,q] of g.items.entries()){
  const edit=reviewEdits[q.caption]
  if(!edit||!q.parts)continue
  const [j,task,answer]=edit,parts=q.parts.slice(),keys=q.keys.slice()
  previousItems.set(tagOf({code,idx}),q)
  parts[j]=task;keys[j]=answer
  g.items[idx]={...q,parts,keys,a:keys[0],b:keys[1],text:parts.map((s,i)=>letter(i)+' '+s).join('<br>')}
 }
}
Object.assign(grids,{
 'Sayaçtaki dört pencere':{1:['6 rakamı|Basamak değeri','Önce','Sonra']},
 'Üçgen tasarımı':{1:['Motif|İşlem ve açılar','L','M']},
 'Ölçüm şeridi':{0:['Ölçek|Bir aralık (N)','A','B']},
 'Ay istasyonunda sandık':{0:['Konum|Kütle|Ağırlık','Ay']},
 'Defter bütçesi':{0:['Dükkân|Paket sayısı|Ödeme','K','L']},
 'Bir yolculuktan notlar':{0:['Yolculuk|Not numaraları','Öncesi','Sırası','Sonrası']},
 'Çan sesi':{0:['Hikâye ögesi|Yanıt','Kişiler','Zaman','Yer']},
 'Sınıftan sahaya':{0:['No.|Grup|Rol','1','2','3']},
 'İki hava fotoğrafı':{0:['Yıl|Ağaçlık|Yapılaşmış','2005','2025']},
 'On my desk':{0:['Letter|Object','A','B','C']},
 'Tuesday at school':{0:['Nina|Details','Subject','Time','Object'],1:['Dan|Details','Subject','Time','Object']},
 'The twins':{0:['Gap|Verb','1','2','3'],1:['Gap|Verb','4','5','Extra']},
 'School noticeboard':{0:['No.|Club|Teacher','1','2']},
 'Mein Partnerkind':{0:['Ela|Steckbrief','Name','Alter','Land'],1:['Ela|Steckbrief','Wohnort','Sprachen']},
 'Die Familie im Radio':{0:['Frage|Antwort','Name','Beruf des Vaters','Beruf des Bruders']},
 'Notizen für zwei Karten':{0:['Oma|Angaben','Name','Alter','Wohnort'],1:['Opa|Angaben','Name','Alter','Wohnort']},
 'Die Sprachreise':{0:['Lea|Daten','Alter','Land','Wohnort'],1:['Nico|Daten','Alter','Land','Wohnort']},
 'Eksik üç satır':{0:['Vakit|Farz rekât sayısı','Öğle','Akşam','Yatsı']},
 'Bir günlük, üç not':{0:['Namaz|Hükmü','Sabahın farzı','Vitir','Teravih']},
 'Öğrenmenin iki yolu':{0:['Kişi|Öğrenme yolu','Hz. Ali','Hz. Enes']}
})

