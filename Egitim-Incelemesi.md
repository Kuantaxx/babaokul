# Yazılı Kulübü eğitim ve dil incelemesi

## Soru bazında inceleme

[Uygulamadan incele](https://kuantaxx.github.io/babaokul/?sayfa=inceleme) · [Tüm soru notlarını tabloda aç](Soru-Denetimi.tsv)

Uygulamada dersi seçip **Soru bazında inceleme notları** bölümünü açın. **Yalnızca düzenlenenleri göster** seçeneğiyle değişen soruları görebilirsiniz. Notlarda örnek yanıtlar bulunduğu için bu bölümü sınavdan sonra kullanmanızı öneririz. İnceleme ekranında sınav kaydı oluşturulmaz.

| Soru türü | İncelenen | Düzenlenen | Korunan |
| --- | ---: | ---: | ---: |
| Açık uçlu yazılı ve ek çalışma | 790 | 278 | 512 |
| Dört seçenekli test | 750 | 127 | 623 |
| Kısa tekrar | 82 | 21 | 61 |
| **Toplam** | **1.622** | **426** | **1.196** |

33 dersin dijital soru havuzundaki her soru kimliği bir kez sayıldı. Aynı sorunun farklı kitapçıklarda kullanılması veya seçenek sırasının değişmesi sayıyı artırmadı. Düzenleme sayısı, önceki sürümle (5b12c45) karşılaştırıldığında en az bir alanı değişen soruları gösterir. Dil, açıklama ve görsel iyileştirmeleri de bu sayıya dâhildir.

Yapay zekâ ajanları soruları konu bilgisi, dil, yaş düzeyi, verilen bilgilerle yanıtlanabilirlik ve cevap anahtarı açısından okudu. Görsel kontrolde 162 çizim ve 13 fotoğraf içeren 7 soru ele alındı. Çemberli 37 çizimde sayısal ilişkiler ayrıca kontrol edildi. Tabloda her soru için kısa bir inceleme notu bulunur. “Korundu” ifadesi, bu turda ilgili maddede değişiklik yapılmadığını gösterir. İnceleme bağımsız insan uzman değerlendirmesi veya MEB onayı içermez.

### Örnek düzeltmeler

| Ders ve soru | Öğrenci açısından değişiklik |
| --- | --- |
| Matematik · MAT.5.3.7_8 | İki uzunluğun eşitliği pergel açıklığıyla ilişkilendirildi. Öğrenciden üçgenin türünü gerekçelendirmesi istendi. |
| Fen Bilimleri · FB.5.1.3_11 | Ay’ın evrelerini modelleyen öğrenciye başının gölgesini topun üzerine düşürmemesi söylendi. Böylece gölge ile evreler birbirine karışmıyor. |
| Sosyal Bilgiler · SB.5.2.2_5 | Yağış ve tekne sayısı verilerinden tekne kullanım amacı ya da azalmanın kesin nedeni çıkarılamayacağı belirtildi. |
| Sosyal Bilgiler · SB.5.2.4_8 | Gürcistan bayrağındaki çizginin kenarlardan taşması giderildi. |
| Din Kültürü · DKAB.5.2.2_13 | Karttaki ayakta duruşun başlangıç tekbirinden sonraki duruş olduğu belirtildi. Son oturuşun adı düzeltildi. |
| Siyer · PH.5.2.3_8 | İkinci yönergede ilk sorunun yanıtı kaldırıldı. Çocuğun güvenliğini ilgilendiren durumlarda yardım istemenin önemi açıklandı. |
| Masal ve Destanlarımız · MD.1.1.10_5 | Örnek planda serçenin amacı öyküyle eşleştirildi. Serçe yere düşen yıldızı göğe taşıyor. |
| Rehberlik · TEST.reh_0 | Açıklama seçeneklerin sırasına bağlı kalmadan hedefin süresini ve ölçülebilir yanını gösteriyor. |
| Afet Bilinci · TEST.afet_13 | Öğrenci bir etiketi okuyup dört farklı tarih arasından son tüketim tarihini seçiyor. |

### Kaynak kontrolleri

- Ülke, başkent, para birimi ve sınır kapısı bilgileri için [Dışişleri Bakanlığı Gürcistan künyesi](https://www.mfa.gov.tr/gurcistan-kunyesi.tr.mfa) ve [Gürbulak Gümrük Müdürlüğü](https://gurbulak.ticaret.gov.tr/kurumsal/baglanti-mudurluklerimiz/gurbulak-gumruk-mudurlugu) incelendi.
- Afet hazırlığı ve paket üzerindeki tarihlerin anlamı için [AFAD deprem önlemleri](https://afad.gov.tr/deprem-oncesi-ani-ve-sonrasi-onlemini-al-guvende-kal) ve [Tarım ve Orman Bakanlığının gıda etiketi açıklaması](https://ardahan.tarimorman.gov.tr/Haber/1296/Gida-Etiket-Bilgilerini-Yanlis-Anlamanin-Israfa-Yol-Acabilecegini-Biliyor-Muydunuz) kullanıldı.
- Din öğretimi için [MEB öğretim programı](https://tymm.meb.gov.tr/din-kulturu-ve-ahlak-bilgisi-dersi-temel-egitim/unite/59), [Diyanet Elif Ba](https://egitimhizmetleri.diyanet.gov.tr/Documents/ElifBa%20Kuran%20%C3%96%C4%9Freniyorum.pdf) ve TDV İslâm Ansiklopedisi’nin [Namaz](https://islamansiklopedisi.org.tr/namaz), [Ka‘de](https://islamansiklopedisi.org.tr/kade) ve [Ebvâ](https://islamansiklopedisi.org.tr/ebva) maddelerine başvuruldu.

### Doğrulama ve sınırlar

- [Eğitim testleri](education-test.cjs) notların soru kimlikleriyle eşleşmesini, dört seçeneğin tüm 24 sıralamasını, geçmiş sürümlerin açılmasını ve 332 yazılı ile bir ek çalışmanın her birinin 100 puan etmesini denetler. [İnceleme ekranı testi](inspection-test.cjs) ders aramayı, notları ve değişiklik filtresini sınar.
- [Soru taraması](question-audit.cjs) 320, 375 ve 768 piksel genişliklerde yerleşim ve görsel yükleme kontrolleri yapar. Bu kontroller konu doğruluğunu tek başına kanıtlayamaz.
- Dönem çalışmaları, laboratuvarlar ve oyunlardaki ek düzenlemeler tablodaki sayılara dâhil edilmedi. Rastgele üretilen oyunların her olası birleşimi tek tek oynanmadı. Değişiklikler dijital uygulama ve uygulamanın yazdırma görünümü için geçerlidir. Sonraki çalışmada [PDF kitapçıkları yeniden üretildi ve oyun soruları ayrıca incelendi](PDF-ve-Oyun-Incelemesi.md).

## Önceki örneklem incelemesi


[Uygulamadaki soruları aç](https://kuantaxx.github.io/babaokul/?sayfa=inceleme) · [Konu haritasına git](https://kuantaxx.github.io/babaokul/?sayfa=harita)

Bu incelemede öğretmen, eğitimci ve yazar bakış açılarıyla üç soru üzerinde durdum. Öğrenci verilen bilgilerle yanıtı bulabilir mi? Çizim ve açıklama aynı şeyi mi anlatıyor? Geri bildirim, öğrencinin bir sonraki adımını seçmesine yardım ediyor mu?

### Düzeltilen örnekler

| Alan | Sorun | Yeni uygulama |
|---|---|---|
| Matematik | Kesişen iki çember sorusunda 14 cm için verilen açıklama, iki farklı yarıçapın toplamını yanlış yorumluyordu. | 14 cm yalnızca 7 cm’nin iki katıdır. Üçgenin iki kenarı 4 ve 7 cm uzunluğundaki yarıçaplardır. Merkezler arası uzaklık 6 cm olduğundan çevre 17 cm’dir. [MEB Geometrik Şekiller](https://tymm.meb.gov.tr/7/unite/448?kod=MAB3) |
| Kesirler | Şeritlerin uzunluğundan tüketilen boya miktarı ve boyalı alan çıkarılıyordu. Genişlik ve boya kalınlığı verilmemişti. | Öğrenci eş uzunluktaki şeritlerin boyalı kısımlarının uzunluklarını karşılaştırıyor. 3/4 ile 5/8 arasındaki fark bir şeridin uzunluğunun 1/8’i. |
| Fen bilimleri | Dönme ve dolanma ile evre döngüsü kolayca karışabiliyordu. | Ay pilotunda 27,3 günlük tur ve yaklaşık 29,5 günlük evre döngüsü ayrı anlatılıyor. Yeni ay sorusu yörünge eğikliğini de açıklıyor. [NASA Ay soruları](https://science.nasa.gov/moon/top-moon-questions/) |
| Kuvvet | Ölçek okuma ipucu sıfırdan başlayan ölçeklere özgüydü. Paraşütlerin hareketi başlangıçta farklı yer çekimi ivmeleri gösteriyordu. | İki çizginin değer farkı aralık sayısına bölünüyor. Paraşütlerde yükseklik ve başlangıç ivmesi ortak. Hareket hızlandırılmış, çizim temsilî. Süreler tablodan okunuyor. [MEB Kuvveti Tanıyalım](https://tymm.meb.gov.tr/fen-bilimleri-dersi/unite/368) |
| Madde | Hâl değişimi sırasında iki hâlin birlikte bulunabileceği söylenirken görsel yalnızca sıvı gösteriyordu. | Normal atmosfer basıncında saf su için 0 °C’de buz ve sıvı su, 100 °C’de sıvı su ve su buharı birlikte örnekleniyor. Molekül sayısı korunuyor. Gösterilen yarı yarıya dağılım örnek olarak seçildi. [MEB Maddenin Doğası](https://tymm.meb.gov.tr/fen-bilimleri-dersi/unite/404) |
| Deney tasarımı | Bir fidenin rengi deney başlamadan farklılaşabiliyordu. | Fideler aynı görünümle başlıyor. Su ve ışık birlikte değişirse öğrenciye tek değişkenle karşılaştırma öneriliyor. Model gerçek büyüme miktarını tahmin etmiyor. |
| İngilizce | Kütüphane kurallarının üçünü de soran maddede doğru seçenekte yiyeceğin nerede bırakıldığı belirtilmemişti. | Dört seçenekte de yiyecek, okuma biçimi ve kitabın bırakıldığı yer belirtiliyor. |
| Dil ve ölçme | Seçenekler karışınca “ilk soru” ve “ilk ifade” yönlendirmeleri geçersiz kalabiliyordu. Bazı sorularda doğru yanıt uzunluğuyla dikkat çekiyordu. | Gerekçe doğrudan ilgili söze gönderme yapıyor. Aile, rehberlik, yazarlık, afet, masal ve İngilizce derslerinden 13 maddede seçenekler yeniden yazıldı. Almanca doğrudan aktarımların noktalaması, Türkçede kişi takibi ve müzikte vuruş yönergesi düzeltildi. |
| Özel öğretmen | Fotoğraf metnindeki ilk işlem tek başına aktarılınca sorunun koşulları kaybolabiliyordu. | Metin giriş sınırına kadar korunuyor. Metin sığmazsa öğrenci uyarılıyor. Küçük sayılarda işlem adımları sadeleştirildi. |
| Değerlendirme | Tek bir hata tüm dersle ilişkilendirilebiliyor, çalışma planı başka bir dersteki soruyu açabiliyordu. | Dört seçenekli sorular 33 derste 87 çalışma konusuna ayrıldı. Bunlar uygulama içi gruplardır. Planın ilk tekrarı seçilen derse bağlı. Kısmi puan, boş test sorusu ve tekrar çözülüp düzeltilen soru ayrı gösteriliyor. |

### Kontrol kapsamı

- [Soru taraması](question-audit.cjs) 790 açık uçlu soru, 750 dört seçenekli soru ve 82 kısa tekrar maddesini yapısal olarak denetler. 320, 375 ve 768 piksel ekranlarda seçenek taşmasını, dokunma yüksekliğini ve görsel yüklenmesini kontrol eder.
- [Eğitim kontrolleri](education-test.cjs) her dört seçenekli soruda 24 farklı sıralamanın anahtarını kayıtlı doğru seçenekle karşılaştırır. Eski kayıtlarda 13 sorunun özgün seçenek metinlerini korur. 332 yazılı ile bir ek çalışma için tam puanın 100 olmasını denetler. Testler örnek yanıtlarla çalışır.
- Aynı kontrol, konu eşlemesini, tekrar sonrası sonuçları, birimleri, denk kesirleri, sıfıra bölmeyi, paraşüt hareketini, suyun hâllerini ve fide deneyindeki başlangıç koşullarını da sınar.
- Anlam ve bilimsel doğruluk için özellikle matematik ve fen açıklamaları, yanlış seçeneklere verilen geri bildirimler, dil soruları, deneyler ve çalışma önerileri örnekler üzerinden okundu. Otomatik denetim bir cevabın kayıtlı anahtarla eşleştiğini gösterebilir. Cevabın bilimsel doğruluğunu tek başına kanıtlayamaz.

Bu çalışma yapay zekâ ile yapılmıştır. Her soruyu bağımsız bir alan öğretmeninin çözdüğü bir değerlendirme veya MEB onayı içermez. Değişiklikler dijital uygulamaya aittir. Daha önce indirilmiş PDF’ler ve çevrimdışı kopyalar kendiliğinden güncellenmez.
