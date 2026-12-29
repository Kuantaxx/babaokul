# Yazılı Kulübü

5. sınıf birinci dönem ikinci yazılılarına hazırlık için çevrimdışı Türkçe çalışma uygulaması.

## Başlangıç

1. [Yazılı Kulübü’nü açın](https://kuantaxx.github.io/babaokul/). Çevrimdışı çalışmak için [index.html](index.html) dosyasını indirip tarayıcınızda açabilirsiniz. Veli bağlantısı çevrimiçi sürümde çalışır.
2. **Derslerim** bölümünde ders ve senaryo seçin. Öğretmeninizin bildirdiği sınav tarihlerini kontrol edin.
3. **Keşfet** bölümünde beş fen deneyini, altı atölyeyi, iki oyunu ve çözüm ipuçlarını deneyin.
4. **Çalışma planım** bölümünde haftanın uygun günlerini ve sürelerini seçin. **Gelişimim** bölümünden haftalık veli özetini açın.

[Özellikler ve kullanım](Gelisim-Plani.md) · [Sınav kapsamı ve kaynaklar](Kontrol-ve-Kaynaklar.md) · [İlk yazılı incelemesi](Ilk-Yazili-Analizi.md)

![Keşfet ekranı](Kesfet.png)

## Veli paneli

Aileye özel kurulum gerektirir. Paylaşım başlangıçta kapalıdır. Öğrencinin daha önce kullandığı tarayıcı ve profili kullanın. Dosyadan çevrimiçi sürüme geçerken gerekirse öğrenci yedeğini önce yeni sürüme aktarın.

1. Bilgisayardaki özel kurulum dosyasının QR kodunu öğrenci tabletiyle okutun. Profil adını kontrol edin ve **Bu profil için paylaşımı aç** seçeneğine dokunun.
2. Tabletteki **Veli telefonunu bağla** bölümünde gösterilen ikinci QR kodunu veli telefonuyla okutun. Sonraki ziyaretlerde aynı tarayıcıyı kullanın.
3. Telefonda ders seçin. **Yanıtlar ve çözümler** bölümünden yazılı yanıtları, çizimleri ve örnek çözümü inceleyin. Puanlamayı tablette tamamlayın. Telefon sonuçları yalnızca okur. Panel açıkken 90 saniyede bir güncelleme aranır. **Yenile** ile hemen kontrol edebilirsiniz.

Özel bağlantılara erişen biri ilgili yetkiyi kullanabilir. Kodları ve cihazları koruyun. Tabletteki **Paylaşımı kapat ve uzaktaki raporu sil** güncel raporu siler. Telefonun bağlantıyı unutması yalnızca o tarayıcının erişim bilgisini kaldırır. Tablet kayıtlarını temizlemeden önce paylaşımı kapatın ve öğrenci yedeğini indirin.

Biten sınavlar, puanlama durumu, ekran yanıtları ve haftalık sayaçlar tarayıcıda AES-GCM ile şifrelenir. Her profil için son rapor özel Vercel Blob alanında tutulur. Eşleştirme bilgileri tarayıcıda kalır ve yedeğe eklenmez. Devam eden denemeler ile plan notları aktarılmaz. Tablet çevrimdışıysa siteyi internet bağlantısıyla yeniden açın. Rapor aktarım sınırı kodlanmış biçimde 4 MB'tır. Tam yedek için öğrenci profilini kullanın.

## Matematik ve çözümler

Matematikteki beş senaryonun her birinde G, H, I ve J kitapçıkları da var. Bu 20 denemedeki 140 sorunun her biri için işlem adımları hazırlandı. Tüm derslerde sınav sonunda **Tüm çözümleri aç** seçeneğiyle açıklamaları ve örnek yanıtları inceleyebilirsiniz.

## Tabletle yazılı çözme

Ders ve kitapçık seçince **Kalemle başla** düğmesine dokunun. Açık bir sınavda **Kalemle çöz** ile geçiş yapabilirsiniz. Şeklin üzerine çizim yapın veya yanıtınızı çizgili, kareli ya da düz alana yazın. **Klavye** ile metin girişine dönebilirsiniz. Kalem ve klavye yanıtları ayrı saklanır ve birlikte puanlanır.

![Tablet kalemi ve cetvelle örnek çözüm](Tablet-Kalem.png)

- **Renk paleti** altı renk ve üç kalınlık sunar. **Cetvel** başlangıç ve bitiş noktalarını düz çizgiyle birleştirir. **Silgi** dokunduğunuz çizgiyi kaldırır.
- **Kaydır** aracıyla sayfayı hareket ettirin. Ekranın altından yakınlaştırın veya **+ Yazma alanı** ile sayfayı uzatın. Sesli sorularda kaydı dinlemek için Kaydır açık olmalıdır.
- Tablet, dijital kalemi parmak temasından ayırabiliyorsa sayfa ayarlarından **Yalnızca kalem** seçeneğini açın. Parmakla kaydırabilir, kalemle yazabilirsiniz. Pasif uçlu kalemler parmak gibi algılanabilir.
- Çizimler her kalem kaldırıldığında tarayıcıya kaydedilir. Geri alma ve yineleme geçmişi sayfa yenilenene kadar korunur. Tarayıcı kayıt alanı sınırlıdır. Aralıklı olarak yedek alın.
- Yalnızca fosforlu işaret bulunan soru boş kabul edilir. Kalem veya cetvel izi varsa bitirme uyarısında soru yanıtlanmış sayılır. Uygulama el yazısının doğruluğunu değerlendirmez. Her alt yanıtı puanlama sırasında karşılaştırın.

## Kayıtlar

İlerleme tarayıcıda tutulur. Aynı dosya konumunu ve tarayıcıyı kullanın. Dosyayı taşımadan veya tarayıcı verilerini temizlemeden önce öğrenci profilindeki **Profiller ve yedekler** bölümünden yedek indirin. Yedeğinizi başka bir cihazda önizleyip ayrı bir profil olarak açabilirsiniz. Profil seçimi parola gerektirmez. Öğrenci yanıtlarını içeren yedekleri paylaşmayın.

3B hücreler için WebGL 2 gerekir. Bu destek yoksa seçilebilir sabit kesitler kullanılır. Materyaller hazırlık amaçlıdır. Serbest yanıtları örnek çözümler ve öğretmen yönlendirmesiyle değerlendirin.

## Geliştirme

Kaynak kod ve görsel malzemeler `src/` içindedir. Python 3 ile `python3 build.py` komutu tek dosyalı uygulamayı yeniden oluşturur. Testler için Node.js, Chrome ve Playwright gerekir.

```sh
npm install --no-save --no-package-lock playwright
python3 build.py
for suite in test.cjs *-test.cjs; do node "$suite" || exit 1; done
```

Hücre modelinin görünüşünü değiştirdiğinizde ilk derlemenin ardından `node cell-previews.cjs` çalıştırıp uygulamayı yeniden derleyin. Veli hizmetinin kodu `family-api/` dizinindedir. Ayrı bir Vercel projesi, özel Blob alanı, `BLOB_READ_WRITE_TOKEN` ve `TABLET_HASH` ortam değişkenleri kullanılır. Kurulum bilgileri depoya eklenmez. Veli testi yerel örnek veri ve taklit sunucu kullanır. Three.js, qrcode-generator ve Nunito lisansları kaynak dizininde yer alır. Resmî materyallerin ve görsellerin kaynakları [kontrol belgesinde](Kontrol-ve-Kaynaklar.md) ve ilgili etkinliklerde verilmiştir.
