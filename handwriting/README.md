# Küçük harf ve bitişik yazı

Küçük harf ve bitişik yazı modları, ilk kalem iziyle birlikte siteden statik model dosyalarını yükler. Yazı, öğrenci cihazında işlenir. Kâğıt, soru metni, fosforlu kalem ve cetvel izleri tanımaya katılmaz. Her satır üç farklı kalınlıkta okunur. Nokta, çengel ve diğer küçük işaretlerin konumları Türkçe harfleri ayırmaya yardımcı olur.

Okuyucu tahmin yapar. Çok sıkışık yazılar, birbirine değen satırlar, resimler, silik veya eksik işaretler yanlış okunabilir. Metni düzenlemek otomatik güncellemeyi durdurur. **Yeniden oku** ile devam edebilirsiniz. Sınav cevabına sadece onaylanan metin eklenir. Özgün çizimler korunur. Veli eşleştirmesi açıksa teslim edilen cevap ve çizimler mevcut sınav raporuna girer.

## Dağıtım

- [PaddleOCR latin_PP-OCRv5_mobile_rec](https://huggingface.co/PaddlePaddle/latin_PP-OCRv5_mobile_rec) modelinin [ONNX sürümü ve karakter dizini](https://huggingface.co/monkt/paddleocr-onnx/tree/7b02d0a30a07ba2b92ad1ff5a8941ae2c633de65/languages/latin) burada `rec.onnx` ve `dict.txt` olarak yer alır. PaddlePaddle yazarları, [Apache 2.0](../reader/Apache-2.0.txt).
- `ort.min.mjs`, [ONNX Runtime Web](https://www.npmjs.com/package/onnxruntime-web/v/1.22.0-dev.20250409-89f8206ba4) dağıtımından alınmıştır. Microsoft, [MIT](../teacher/ort-LICENSE.txt). WebAssembly dosyaları öğretmenle ortak kullanılır.
- `node handwriting-test.cjs` bağımsız kalem eğrileriyle gerçek modeli Chrome'da sınar. Bu örnekler gerçek öğrenci yazılarında ölçülmüş bir başarı oranı vermez.
