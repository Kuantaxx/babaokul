# Yazılı Kulübü eğitim ve dil incelemesi

[Uygulamadaki soruları aç](https://kuantaxx.github.io/babaokul/?sayfa=inceleme) · [Konu haritasına git](https://kuantaxx.github.io/babaokul/?sayfa=harita)

Bu incelemede öğretmen, eğitimci ve yazar bakış açılarıyla üç soru üzerinde durdum. Öğrenci verilen bilgilerle yanıtı bulabilir mi? Çizim ve açıklama aynı şeyi mi anlatıyor? Geri bildirim, öğrencinin bir sonraki adımını seçmesine yardım ediyor mu?

## Düzeltilen örnekler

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

## Kontrol kapsamı

- [Soru taraması](question-audit.cjs) 790 açık uçlu soru, 750 dört seçenekli soru ve 82 kısa tekrar maddesini yapısal olarak denetler. 320, 375 ve 768 piksel ekranlarda seçenek taşmasını, dokunma yüksekliğini ve görsel yüklenmesini kontrol eder.
- [Eğitim kontrolleri](education-test.cjs) her dört seçenekli soruda 24 farklı sıralamanın anahtarını kayıtlı doğru seçenekle karşılaştırır. Eski kayıtlarda 13 sorunun özgün seçenek metinlerini korur. 332 yazılı ile bir ek çalışma için tam puanın 100 olmasını denetler. Testler örnek yanıtlarla çalışır.
- Aynı kontrol, konu eşlemesini, tekrar sonrası sonuçları, birimleri, denk kesirleri, sıfıra bölmeyi, paraşüt hareketini, suyun hâllerini ve fide deneyindeki başlangıç koşullarını da sınar.
- Anlam ve bilimsel doğruluk için özellikle matematik ve fen açıklamaları, yanlış seçeneklere verilen geri bildirimler, dil soruları, deneyler ve çalışma önerileri örnekler üzerinden okundu. Otomatik denetim bir cevabın kayıtlı anahtarla eşleştiğini gösterebilir. Cevabın bilimsel doğruluğunu tek başına kanıtlayamaz.

Bu çalışma yapay zekâ ile yapılmıştır. Her soruyu bağımsız bir alan öğretmeninin çözdüğü bir değerlendirme veya MEB onayı içermez. Değişiklikler dijital uygulamaya aittir. Daha önce indirilmiş PDF’ler ve çevrimdışı kopyalar kendiliğinden güncellenmez.
