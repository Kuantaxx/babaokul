# PDF kitapçıkları ve oyun soruları

[PDF kitapçıklarını ve anahtarları aç](https://kuantaxx.github.io/babaokul/?sayfa=inceleme#kitapciklar) · [Sayfa dizini](PDF-Soru-Dizini.tsv) · [Soru bazındaki inceleme notları](Soru-Denetimi.tsv)

## PDF denetimi

Dijital havuzdaki 790 yazılı sorusunun her birine ait inceleme kaydı, güncellenen PDF’lerdeki soru ve örnek yanıtlarla eşleştirildi. Aynı soruyu birden fazla kitapçıkta görebilirsiniz. Dizin, bir soru kimliği arandığında sorunun geçtiği bütün sayfaları ve karşılık gelen cevap sayfalarını gösterir.

| Kitapçıklar | Soru sayfaları | Cevap sayfaları |
| --- | ---: | ---: |
| A ve B | [196](Denemeler.pdf) | [98](Cevap-Anahtarlari.pdf) |
| C | [98](Baglam-Denemeler.pdf) | [49](Baglam-Cevap-Anahtarlari.pdf) |
| D | [98](Alternatif-Denemeler.pdf) | [49](Alternatif-Cevap-Anahtarlari.pdf) |
| E ve ek çalışma | [159](E-Kitapcigi-Denemeler.pdf) | [50](E-Kitapcigi-Cevap-Anahtarlari.pdf) |
| F | [148](F-Kitapcigi-Denemeler.pdf) | [49](F-Kitapcigi-Cevap-Anahtarlari.pdf) |
| Matematik G, H, I ve J | [60](Matematik-G-H-I-J-Denemeler.pdf) | [20](Matematik-G-H-I-J-Cevap-Anahtarlari.pdf) |
| Masal ve Destanlarımız A–F | [54](Masal-ve-Destanlarimiz-Denemeler.pdf) | [18](Masal-ve-Destanlarimiz-Cevap-Anahtarlari.pdf) |
| Din Kültürü, Almanca ve Siyer seçkisi | [155](Din-Almanca-Siyer-Denemeler.pdf) | [75](Din-Almanca-Siyer-Cevap-Anahtarlari.pdf) |
| Matematik, Almanca ve Siyer E seçkisi | [54](Matematik-Almanca-Siyer-E-Denemeler.pdf) | [20](Matematik-Almanca-Siyer-E-Cevap-Anahtarlari.pdf) |

İlk beş satır Matematik, Fen Bilimleri, Türkçe, Sosyal Bilgiler, İngilizce, Din Kültürü ve Ahlak Bilgisi, Almanca ve Siyer derslerini kapsar. Son iki satır aynı denemelerin derslere göre seçkisidir. Her seçkide aynı soru kimlikleri ve puanlar kullanılır.

- **Kapsam.** 332 yazılı ve bir ek çalışma bulunuyor. İki seçkideki tekrarlarla birlikte 428 kitapçık kaydı, 2.583 soru kullanımı ve 5.246 puanlama ölçütü kontrol edildi.
- **İçerik.** [Otomatik karşılaştırma](pdf-audit.py) PDF’den çıkarılan metni uygulamadaki soru kökleri, kaynak metinleri, örnek yanıtlar, dinleme dökümleri ve alt madde puanlarıyla karşılaştırır. Kitapçık ve anahtarın sırası, yer imleri, soru numaraları, sayfa sınırları ve 100 puan toplamı da denetlenir. Her görselin anlamını bu kontrol tek başına doğrulayamaz.
- **Baskı.** Cevap çizgileri arka plan basılmadığında da görünecek biçimde değiştirildi. Başlıklardaki harflerin önceki sayfaya taşması ve alt madde puanlarının iki satıra bölünmesi giderildi. Örnek sayfalar görüntülenerek kontrol edildi.
- **Matematik.** Uygulamadaki dört ilave kitapçığın beşer senaryosu ilk kez PDF setine eklendi. İki çember eşit yarıçaplıysa ölçü bir kez belirtiliyor. Eşit olmayan yarıçaplar kendi merkezleriyle veriliyor.

## Oyun ve etkinlik denetimi

İncelemeyi yapay zekâ ajanları yaptı. Oyunların sabit soruları ve soru üreten kuralları okundu. Değişen sayılar, seçenekler ve görseller için aşağıdaki örnekler ve sınır durumları sınandı. Üretim sayıları benzersiz soru sayısı anlamına gelmez. Rastgele oluşabilecek her birleşim denenmedi. Bu çalışma insan uzman veya MEB onayı içermez.


### Matematik oyunları

İncelenen içerik [Matematik limanı](src/harbor.js), [oyun çizimleri ve yanıt alanları](src/harbor-ui.js), [Hazine rotası](src/tide.js), [matematik tahtası](src/studio-math.js) ve [matematik masası](src/math-desk.js) dosyalarındadır. Aşağıdaki kontroller üretilen soruların şablonlarına ve örneklerine uygulanmıştır.

| Bölüm | İncelenen sorular | Bulgular ve düzeltmeler |
| --- | --- | --- |
| Matematik limanı | Çokgenler, üçgenin açıları, çemberlerle üçgen kurma, sayı bölükleri, iki işlemli problemler, çevre, mozaik alanı. Her oyunun bir bonus sorusu var. | Çemberlerin alt kısımları görünmüyordu. İki çember de tümüyle görünür hâle getirildi. İki kesişim noktasından hangisinin sorulduğunu açıklamak için aday noktaların adları yönergeye eklendi. Alan ve çevre açıklamalarında kenar ile uzunluk ayrımı netleştirildi. |
| Hazine rotası | Köşegenler, hatalı açı, çemberlerin kesişimi, koşullu sayı, vapur seferleri, eşit çevre, seramik maliyeti. | İki iskeleye verilen korkuluğun her biri için ayrı hesaplanacağı belirtildi. Vapurdaki son boş yer sayısının tek çözümü olması için son seferden önceki tüm seferlerin dolu olduğu yazıldı. Açı çözümüne üçgenin türü eklendi. |
| Matematik tahtası | Kütüphane problemi, kesir, bahçe, alışveriş ve hatalı işlem satırını bulma. | Yanıt kutusu “2. satır” gibi doğru sıra sayılarını da kabul ediyor. Paydası sıfır olan kesirlerde özel açıklama gösteriliyor. Pizza çizimlerinde dilim ve pay seçenekleri, bahçelerde ölçüler çeşitlendirildi. |
| Matematik masası | Kesir boyama, açıölçer, alan ve çevre, basamak değeri, market, işlem kontrolü. | Kesir etkinliği artık boyanmamış bir bütünle başlıyor. Açıölçerde bir derecenin ardışık çizgiler arasındaki açı olduğu belirtildi. 38 × 9 için “bir tane çıkar” yerine 38’in 10 katından 38 çıkarılması açıklandı. |

[Ek matematik kontrolü](mat-oyun-test.cjs) küçük ve büyük sınır değerleri dâhil 1.000 başlangıç değerinde oyunlar üretti. Yedi bonusun yanıtları bağımsız hesapla karşılaştırıldı. Çemberlerin resim sınırları içinde kalması, üç açı türü, üç kesişim durumu ve dokuz şekil denetlendi. Beş tahta etkinliğinde toplam 780 deneme yapıldı. Bunlarda 33 pizza kesri ve 24 bahçe boyutu ile görev türü birleşimi görüldü. Yanıt alanlarında eksi veya virgülü silerek girdiyi farklı bir sayıya dönüştürme sorunu giderildi. 320 piksel genişlikte basamak kartları ve geçersiz giriş uyarısı sınandı.

### Fen oyunları ve deneyler

Bilim üssünün sekiz görev türünde yönergeyi, modelin sunduğu bilgiyi, cevap anahtarını ve açıklamayı birlikte inceledik. Üç deneyde 11 temel görev ve 9 uygulama, hücre ve Ay laboratuvarlarında 10 soru, deney istasyonlarında 10 düzenek, deney bahçesinde 6 açık uçlu gözlem yer alıyor.

| Konu | Kontrol ve düzeltme |
| --- | --- |
| Ay pilotu ve Evre kamerası | Dönme ile dolanma süresini, sekiz evreyi ve bir, iki, üç hafta sonraki model görüntüsünü karşılaştırdık. Kuzey yönünü belirttik. Yeni ayı ayırt etmek için karanlık kısmın çizimde hafifçe aydınlatıldığını ekledik. |
| Yörünge ustası ve Güneş sistemi | Çap sıralamasını ve hareket yönünü kontrol ettik. Üç boyut desteği kapalıyken gezegenlerin yörünge yönü ters görünüyordu. İki görünümü aynı yöne getirdik. Üç boyutlu modelde ışık kaynağını Güneş’e taşıdık. |
| Yay laboratuvarı | Bazı hedefler seçilecek aracın iki çizgisi arasında kalıyordu. Artık seçilen aracın ölçeğinde hedefin tam karşılığı var. Aralık sayısını ve kapasite sınırını ayrı ayrı kontrol ettik. |
| Uzay kargosu | Otuz kütle ve varış yeri eşleşmesinde kütle korunuyor. Ağırlık, sorudaki yaklaşık değerlere göre değişiyor. Birimleri yönergede belirginleştirdik. |
| Deney parkuru | Kızakların ilk hız ve kaplama koşullarını, paraşütlerin yükle birlikte toplam kütlesini ve çekilen cisimlerin sıvıya tamamen batmış olmasını açıkça belirttik. Üç deneyde de sıralamayı ölçüm verileriyle karşılaştırdık. |
| Hücre avı ve hücre kesiti | Yanak örneğinde koful çizgisinin ucu mor zar ağına geliyordu. Açık mavi kofula taşıdık. İki sabit resimdeki konumları oyunda ve üç boyut desteği olmayan cihazlarda ortak kullandık. Kök hücresi ifadesini bitkinin toprak altındaki köklerine özgü hâle getirdik. |
| Yaşam kulesi | Kalp, mide ve yaprak örneklerinde hücre, doku, organ, sistem ve organizma sıralamasını kontrol ettik. |
| Deney istasyonları ve deney bahçesi | Isı alışverişi sorusuna başlangıç sıcaklıkları ve kütleler eklendi. Gölge sorusunda opak cisim ve perde belirtildi. Devrede ampulün ışık halkası artık gösterilen parlaklık düzeyiyle birlikte değişiyor. Fide kayıtlarına süre, su ve ışık koşulları eklendi. |

[Fen oyun testinde](fen-oyun-test.cjs) her görev türü için 3.000 başlangıç değeri kullanıldı. Aynı soru farklı değerlerde tekrarlanabilir. Kontrol 24.000 üretimi, altı görsel işaretin hedefteki renklerini, devrenin 24 ayarını ve sekiz gezegenin dört ayrı gündeki iki boyutlu konumlarını kapsıyor. Olası tüm başlangıç değerleri tek tek denenmedi. Model çıktıları öğretim amaçlıdır.

Dolanma süresi ve evre karşılaştırmasında [NASA Ay evreleri](https://science.nasa.gov/moon/moon-phases/), gezegenlerle ilgili verilerde [NASA JPL](https://ssd.jpl.nasa.gov/planets/phys_par.html) ve kuvvet etkinliklerinde [MEB Kuvveti Tanıyalım](https://tymm.meb.gov.tr/fen-bilimleri-dersi/unite/368) kaynakları kullanıldı.

### Karma oyunlar ve atölyeler

| Bölüm | Kontrol ve düzeltme |
| --- | --- |
| Sayı Balonu ve İpucu Ormanı | Beş işlem yönteminde 457 farklı sorunun tamamında sonucun ve yalnız bir işlem yolunun doğru olduğu sınandı. 15 sözcüğün bağlamı ve kanıt cümleleri incelendi. “Telaş” sözcüğünde ikinci bir neden gibi yorumlanabilecek çanta ayrıntısı değiştirildi. |
| Oyun dünyası | 12 oyunun açıklaması ve çözümü okundu. 11 soru üreticisinde sabit başlangıç değeriyle 300’er görev denendi. Haritanın sekiz yön rotası ve hücre numaralarının 24 sıralaması görüldü. Kaçış odası ayrıca uygulamada oynandı. Bu örneklem, rastgele oluşabilecek tüm oyun dizilerini kapsamaz. |
| Hücre Dedektifi ve Uzay Görevi | Hücredeki numaralar organelleri kapatıyordu. Dışarı alınan numaralar ilgili yapıya çizgiyle bağlandı. 375 piksel genişlikte görünüm kontrol edildi. Yeni ay için “hangi ana evreyi görebilirsin” yerine bir sonraki evre soruldu. Koyu dairenin şema olduğu açıklandı. [NASA Ay evreleri](https://science.nasa.gov/moon/moon-phases/) |
| Masal ve sıralama oyunları | Kelebek öyküsündeki deniz kabuğu görseli kelebekle değiştirildi. Masal atölyesindeki deniz kabuğu korundu. Harfler, tarihler ve olaylar başlangıçta doğru sırada gösterilmiyor. |
| Bilgi adaları ve aile turu | Önceden gönderilmiş aile sorularında açıklama, sorunun gönderildiği sürümden alınıyor. Adaların açılma kuralı ve en yüksek puanın saklandığı belirtildi. |
| Geometri ve harita | Altışar görev incelendi. Yarıçapların 64 olası eşleşmesi üst ve alt kesişim seçimiyle sınandı. Kesişim noktalarının merkezlere uzaklıkları çizimin ölçeğiyle doğrulandı. Yön ve çember yönergeleri sadeleştirildi. |
| Olay kartları ve tarihî mekânlar | Altı olay kartı ve üç siyer durağı incelendi. Enes’in hatırasındaki özne belirsizliği giderildi. Çocuk ağlamasıyla ilgili anlatıda annenin durumunun gözetildiği açıklamaya ve kanıta eklendi. [Diyanet Örnek Vaazlar, s. 325](https://webdosyasp.diyanet.gov.tr/muftuluk/UserFiles/izmir/Ilceler/kiraz/UserFiles/Files/%C3%96rnek%20Vaazlar%20II%20-%20L%C3%BCtfi%20%C5%9Eent%C3%BCrk_8f2e94a6-2f7d-4ecc-ab8a-4900a7451be7.pdf#page=325), [TDV Enes b. Mâlik](https://islamansiklopedisi.org.tr/enes-b-malik), [TDV Ebvâ](https://islamansiklopedisi.org.tr/ebva) |
| Dinleme ve çözüm ipuçları | Sekiz duyurunun yazılı dökümündeki gün, derslik ve saat bilgileri anahtarla karşılaştırıldı. Ses dosyalarının yüklenmesi sınandı. Telaffuz değerlendirmesi yapılmadı. Dinleme hızını düşürmek tek başına yardım sayılmıyor. Dokuz çözüm ipucunda metindeki sözcüğün yeri ve krokide yön bulma gibi ayrıntılar düzeltildi. |

[Üretici kontrolleri](karma-oyun-test.cjs) ve altı tarayıcı testi, oyun içeriği için birlikte kullanıldı.

## Kontrolleri yineleme

Derleme için Python 3, pypdf, Node.js, Playwright ve Chrome kullanıldı. PDF karşılaştırması ayrıca PyMuPDF gerektirir. Çıktıları aynı konuma yazdıkları için kitapçık üretim komutlarını sırayla çalıştırın.

```sh
python3 build.py
node pdf.cjs
for set_name in context alternative e f focus three masal math-extra
do
  node pdf.cjs "--$set_name" || exit 1
done
python3 pdf-audit.py --index
node fen-oyun-test.cjs
node mat-oyun-test.cjs
node karma-oyun-test.cjs
```
