// The only network requests needed by the reader fetch static, same-origin code and weights.
function bindStudyReader(host,file,action){
 if(location.protocol==='file:'){
  host.insertAdjacentHTML('beforeend','<p>Otomatik metin okuma çevrimiçi sürümde açılır. Burada elle kart ekleyebilirsin.</p>')
  return
 }
 const pdf=file.type==='application/pdf'
 const el=document.createElement('section')
 host.append(el)
 el.innerHTML=`<div class="pathForm">${pdf?'<label>PDF sayfası <input type="number" min="1" value="1" style="width:88px"></label>':''}<button class="btn">Metni cihazımda oku</button>
 <p role="status">Yalnız seçili sayfa okunur. Taramalar ve fotoğraflar için Türkçe okuma modeli indirilir.</p>
 <div hidden><label>Metni kontrol et<textarea rows="6"></textarea></label>
 <button type="button" class="btn">Boşluk doldurma kartı hazırla</button><small>Bir kelime seç veya öneriyi kullan. Kaydetmeden önce yanıtı kontrol et.</small></div></div>`
 const [read,make]=el.querySelectorAll('button'),note=el.querySelector('[role=status]'),text=el.querySelector('textarea')
 if(action){
  make.textContent=action.caption
  el.querySelector('small').textContent='Aktarmadan önce okunan metni düzelt.'
 }
 const root=new URL('./reader/',location.href)
 let worker,job,cancelled=false
 const cleanup=()=>{worker?.terminate();worker=null;job?.destroy();job=null}
 async function ocr(source){
  note.textContent='Türkçe metin okunuyor…'
  const {default:engine}=await import(new URL('tesseract.esm.min.js',root))
  if(cancelled)return ''
  worker=await engine.createWorker('tur',1,{
   langPath:root.href.slice(0,-1),gzip:false,workerBlobURL:false,
   workerPath:new URL('worker.min.js',root).href,corePath:new URL('tesseract-core-lstm.wasm.js',root).href,
   errorHandler:()=>{note.textContent='Metin tanınamadı. Daha net bir görsel dene.'}
  })
  if(cancelled)return ''
  return (await worker.recognize(source)).data.text
 }
 async function extract(){
  if(file.size>25*1024*1024)throw Error('Bu dosya çok büyük. Tek sayfalık bir kesit dene.')
  if(!pdf){
   const image=host.querySelector('img')
   await image.decode()
   const canvas=document.createElement('canvas')
   const scale=Math.min(1,2200/Math.max(image.naturalWidth,image.naturalHeight))
   canvas.width=image.naturalWidth*scale;canvas.height=image.naturalHeight*scale
   const ctx=canvas.getContext('2d')
   ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)
   ctx.drawImage(image,0,0,canvas.width,canvas.height)
   return ocr(canvas)
  }
  const lib=await import(new URL('pdf.js',root))
  if(cancelled)return ''
  lib.GlobalWorkerOptions.workerSrc=new URL('pdf-worker.js',root).href
  job=lib.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,enableXfa:false,maxImageSize:16000000})
  const doc=await job.promise
  const input=el.querySelector('input'),n=Number(input.value)
  input.max=doc.numPages
  if(!Number.isInteger(n)||n<1||n>doc.numPages)throw Error('Sayfa sayısı '+doc.numPages+'. Bu aralıkta bir sayı seç.')
  const page=await doc.getPage(n)
  const value=(await page.getTextContent()).items.map(i=>(i.str||'')+(i.hasEOL?'\n':' ')).join('').trim()
  if(value.length>=12)return value
  const bounds=page.getViewport({scale:1})
  const viewport=page.getViewport({scale:2000/Math.max(bounds.width,bounds.height)})
  const canvas=document.createElement('canvas')
  canvas.width=viewport.width;canvas.height=viewport.height
  await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise
  return ocr(canvas)
 }
 read.onclick=async()=>{
  read.disabled=true;note.textContent='Dosyayı okuyorum…'
  try{
   const value=await extract()
   text.value=value.trim().slice(0,18000)
   text.parentElement.parentElement.hidden=!text.value
   note.textContent=action?(text.value?'Okunan metni kontrol et.':'Metin bulunamadı. Elle yazabilirsin.'):text.value?'Hatalı okunan kelimeler olabilir. Kart yapacağın cümleyi bırak, diğerlerini sil.':'Metin bulunamadı. Kartını elle oluşturabilirsin.'
  }catch(e){
   note.textContent=/^(Sayfa sayısı|Bu dosya)/.test(e.message)?e.message:'Sayfa okunamadı. Bağlantıyı kontrol et veya kartı elle oluştur.'
  }finally{cleanup();read.disabled=false}
 }
 make.onclick=()=>{
  if(action){if(text.value.trim())action.accept(text.value.trim());return}
  const value=text.value,chosen=value.slice(text.selectionStart,text.selectionEnd).trim()
  const token=chosen||value.match(/[\p{L}]{5,}/u)?.[0]
  if(!token||token.length>160){note.textContent='Cevap için kısa bir sözcük veya ifade seç.';return}
  const sentence=value.split(/[\n.!?]+/).find(s=>s.includes(token))||value
  const question=sentence.trim().replaceAll(token,'________')
  if(question.length>400||question.length<10){note.textContent='Tek bir kısa cümle bırakıp tekrar dene.';return}
  const card=$('#yearCard')
  card.elements.namedItem('title').value=question
  card.elements.namedItem('text').value=token
  card.scrollIntoView({block:'center'})
 }
 return ()=>{cancelled=true;cleanup()}
}
