# Cihazda dosya okuma

Tarayıcı, öğrenci dosyayı seçip metin okumayı başlatınca bu dizindeki kitaplıkları yükler. İşleme tarayıcıda yapılır. Kaynak dosya, resim ve okuma sonucu sunucuya gönderilmez. Kullanıcı kartını kaydettiğinde yalnızca seçtiği metinler yerel profilinde saklanır.

## Dağıtım dosyaları

- [PDF.js](https://github.com/mozilla/pdf.js) · pdfjs-dist 5.4.624 · Apache 2.0. build/pdf.min.mjs ve build/pdf.worker.min.mjs içerikleri aynı sırayla pdf.js ve pdf-worker.js dosyalarındadır.
- [Tesseract.js](https://github.com/naptha/tesseract.js) · 6.0.1 · Apache 2.0. dist dizininden tesseract.esm.min.js, worker.min.js ve beraberindeki lisans notları alınmıştır. ESM dosyasında boş satırdaki sekme kaldırılmıştır.
- [Tesseract.js-core](https://github.com/naptha/tesseract.js-core) · 6.1.2 · Apache 2.0. Kullanılan dosya tesseract-core-lstm.wasm.js.
- [Türkçe model](https://github.com/naptha/tessdata) · @tesseract.js-data/tur 1.0.0 · 4.0.0_best_int/tur.traineddata.gz açılarak dağıtılır. [Tesseract dil verisi](https://github.com/tesseract-ocr/tessdata_fast) Apache 2.0 lisanslıdır.

[Apache 2.0](Apache-2.0.txt) · [Tesseract bağımlılıkları](tesseract.min.js.LICENSE.txt) · [Worker bağımlılıkları](worker.min.js.LICENSE.txt)
