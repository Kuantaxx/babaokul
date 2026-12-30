# 5. sınıf soru incelemesi

Bu rapor Yazılı Kulübü’nün birinci dönem ikinci yazılı hazırlığı için kullanılan dijital soru havuzunu kapsar. İlk 330 test sorusu için beş farklı inceleme rolü kullanıldı. Eklenen 420 soruda yapay zekâ ajanları içerik, dil, ölçme ve yaş düzeyini gözden geçirdi. Tüm havuz ayrıca otomatik olarak tarandı. İnsan uzman kurulu onayı, MEB onayı veya her sorunun tek tek bağımsız kaynaklarla doğrulandığı anlamına gelmez.

[Uygulamada ders ders inceleyin](https://kuantaxx.github.io/babaokul/?sayfa=inceleme) · [Testlere gidin](https://kuantaxx.github.io/babaokul/?sayfa=testler)

Raporu **Veli paneli → Testler ve soru inceleme raporu** yolundan da açabilirsiniz. Ders adına dokunduğunuzda sorular, seçenekler ve her sorunun altında açılabilen açıklamalı cevap görünür. Önizleme bir sınav kaydı oluşturmaz. Test sırasında seçeneklerin sırası değişebileceğinden cevap metnini esas alın.

## Kapsam

| İçerik | Adet | Denetim |
|---|---:|---|
| Açık uçlu yazılı ve ek çalışma | 790 | 332 denemedeki tekrarlar tekilleştirildi. 788 soru ile iki ek çalışma sorusunun metin ve cevap alanları tarandı. |
| Dört seçenekli alıştırma | 750 | Dokuz derste 30, diğer 24 derste 20 ayrı soru, dört farklı seçenek, bir anahtar ve açıklama kontrol edildi. |
| Kısa tekrar | 82 | Mevcut üç seçenekli hızlı tekrarlar ayrı tutuldu. Seçenekler ve açıklama alanları tarandı. |
| Görsel | 148 SVG ve 13 resim | Tarayıcıda yükleme ve SVG açıklamaları kontrol edildi. 27 test sorusunda çizim veya çizelge kullanıldı. Bazı çizimler birden fazla soruda kullanılıyor. |

Açık uçlu yazılılar ve testler ayrı çalışmalardır. Dört seçenekli sorular evde pratik içindir. Tam testler 10, mini testler 5 soru seçer. Önce aynı profildeki tamamlanan testlerde görülmeyenler, sonra en uzun süredir çözülmeyenler gelir. Öğrenci isterse yalnızca yeni soruları seçebilir. Yarım kalan denemelerde sıra korunur. Seçmeli yabancı dil ve yaşayan diller derslerinde belirli bir dil bilgisi verilmediği için genel iletişim becerileri kullanılmıştır.

## Yeni soruların kontrolü

Derleme her soru için yedi dolu alan, dört farklı seçenek ve benzersiz soru metni arar. Tarayıcıda seçeneklerin karıştırıldıktan sonra doğru cevapla eşleşmesi denetlenir. Benzer kazanımlar farklı bağlamlarda yeniden ele alınabilir. Örneğin hücre zarının işlevini yeniden soran bir madde, iki mikroskop gözleminden ayırt edici bulguyu seçme sorusuna dönüştürüldü.

Seçili içerikler için [TDV’nin siyer maddesi](https://islamansiklopedisi.org.tr/muhammed), [Diyanet’in İhlâs suresi açıklaması](https://kuran.diyanet.gov.tr/tefsir/sure/112/ayet/1?kaynak=1), [Diyanet Namaz İlmihali](https://namaz.diyanet.gov.tr/namaz/html/kutuphane/HTML/NamazIlmihali/assets/common/downloads/publication.pdf) ve [AFAD’ın afet çantası rehberi](https://www.afad.gov.tr/afet-ve-acil-durum-cantasi-nasil-hazirlanmali) kullanıldı.

## Beş inceleme rolünden örnekler

| Rol | Tespit ve düzenleme |
|---|---|
| Alan bilgisi | Kök hücresi ifadesi bitkinin toprak altındaki kökünden alınan hücre olarak açıklandı. Bitki hücresi duvarı, verilen hayvan hücresiyle karşılaştırıldı. Matematikte işlem eşitlikleri tarandı. |
| Ölçme ve değerlendirme | Üç ses gözlemi isteyen etkinlikte örnek yanıt üç kaynağı kapsayacak şekilde düzenlendi. Seçenek sırasına bağlı açıklamalar yenilendi. Dört seçenekli testlerde doğru yanıt konumları tam testte harf başına iki veya üç kez kullanılıyor. |
| Görsel tasarım | Çember merkezleri ve kesişim harfleri için boşluk açıldı. Saatte yelkovanın rakamı örtmesi, haritada Konya ile ölçek açıklamasının yakınlığı ve ölçekte birim yerleşimi düzeltildi. Kareli alan sorusunda renge ek olarak tarama kullanıldı. |
| Dil | İngilizce etkinliklerinde altı fiilin her birini kullanıp birini dışarıda bırakma çelişkisi giderildi. Türkçe anlatım ve Arapça harf kartlarının sıralaması gözden geçirildi. |
| Öğretmen bakışı | Leo’nun hangi gün tenis oynadığıyla ilgili öncül ve cevap uyumlu hâle getirildi. Çokgende iki komşunun başlangıç köşesiyle ilişkisi açıklandı. Kütle ve ağırlık örneğinde kilogram ve newton ayrıldı. |

Dijital yazılıların yanı sıra A ve B, C, D, E, F, Din Kültürü–Almanca–Siyer ve Matematik–Almanca–Siyer E paketleri ile cevap anahtarları yeniden üretildi. PDF üretiminde soru adedi, puan toplamı ve yer imleri denetlendi. Her baskı sayfası gözle incelenmedi.

## Yeniden kontrol

- `node question-audit.cjs` etkin havuzu 320, 375 ve 768 pikselde yükler. Şıkların taşmasını ve gömülü resimlerin açılmasını sınar.
- `node inspection-test.cjs` görünür düğmelerden 33 ayrı tam testi açar. Önizleme, veli bağlantısı, çözüm sayısı ve ders aramasını sınar.
- `node rotation-test.cjs` ilk 330 sorunun eski kayıtlarla uyumunu, 33 dersin tamamında tekrar sırasını, yalnızca yeni sorular filtresini ve yarım testler için ayrılan soruları sınar.
- `node choice-test.cjs` 33 dersin tam ve mini testlerini, süreyi, doğru ve yanlış yanıtları, boşları, kayıt ve tekrar akışını sınar.
- `node tablet-test.cjs` iki parmakla ölçeklemeyi, silgi hareketinin iptalini, odak modunu, tema ve yazı ayarlarını sınar.
- `node homework-test.cjs --choice` ayrı öğrenci ve veli oturumlarında testten ödev oluşturma, yeniden teslim, puanın korunması ve geri bildirimi yerel servis benzetimiyle sınar.

Bu kontroller gerçek bir iPad ve telefon üzerindeki bildirim teslimini, öğrenci başarısına göre madde güçlüğünü veya çeldiricilerin gerçek ayırt ediciliğini ölçmez. Deneylerin ve oyunların rastgele üretilen adımları soru sayılarına dahil değildir.

[Kaynaklar ve senaryolar](Kontrol-ve-Kaynaklar.md) · [Kullanım kılavuzu](README.md)
