# Cihazda çalışan öğretmen

`worker.js`, öğrenci **Modeli yükle ve aç** düğmesine dokunduğunda başlar. Sohbet içeriği yalnızca tarayıcıdaki iş parçacığına aktarılır. Modelin ürettiği serbest metin arayüze iletilmez. Uygulama yalnızca üç öğretim adımından birini seçer. Tarayıcı ve bellek kısıtları nedeniyle model başlatılamazsa kartlar çalışmaya devam eder.

- [Transformers.js 3.8.1](https://www.npmjs.com/package/@huggingface/transformers/v/3.8.1) paketinin `dist` klasöründen `transformers.min.js` ve iki ONNX Runtime Web dosyası alındı. Apache 2.0 ve MIT lisans metinleri bu klasördedir.
- [Qwen3-0.6B ONNX](https://huggingface.co/onnx-community/Qwen3-0.6B-ONNX/tree/79346d370dfae34801d26993fda9ae2372900fd0) için sabit sürüm ve q8 kullanılır. Ağırlıklar depoya eklenmez. Tarayıcı indirmeleri önbelleğe alabilir.
- `node teacher-test.cjs` varsayılan olarak bağlantı hatasını, çevrimdışı alıştırmaları, kalem izlerini ve cevap aktarımını sınar. Yerel model testi için aynı sürümün `config.json`, `generation_config.json`, `tokenizer.json`, `tokenizer_config.json` ve `onnx/model_quantized.onnx` dosyalarını bir test klasöründe toplayın. Son dosyanın adı `model.onnx` olmalıdır. `LOCAL_MODEL=/klasor node teacher-test.cjs` ile gerçek modeli bu klasörden sunabilirsiniz. SHA-256 değeri `ccf8734e59fdf7475b2dc0c117005e267a3a08342c1d951e0a79f0bce57bf62a`.
