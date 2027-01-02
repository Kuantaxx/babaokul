// Backups stay local. Never include the pairing credentials or push subscription.
let archiveTimer,archiveDB
const archiveKey='yk-snapshots'+profileSuffix
function openArchive(){
 return archiveDB??=new Promise((resolve,reject)=>{
  const request=indexedDB.open('yk-student-copies',1)
  request.onupgradeneeded=()=>request.result.createObjectStore('profiles')
  request.onerror=()=>reject(request.error)
  request.onsuccess=()=>resolve(request.result)
 })
}
async function archive(action){
 const db=await openArchive()
 const key=archiveKey
 const snapshot=action==='keep'?validateBackup(JSON.parse(JSON.stringify({format:'yk-profile-1',date:today(),panel:ui,exams:historyList,games:profileKeys.slice(2).map(k=>JSON.parse(localStorage.getItem(k+profileSuffix)||'null'))}))):null
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('profiles','readwrite'),store=tx.objectStore('profiles')
  const read=store.get(key)
  let rows
  read.onsuccess=()=>{
   rows=read.result||[]
   if(snapshot){
    rows=[{at:Date.now(),snapshot},...rows.filter(r=>r.snapshot.date!==snapshot.date)].slice(0,7)
    store.put(rows,key)
   }else if(action==='clear'){store.delete(key);rows=[]}
  }
  tx.oncomplete=()=>resolve(rows)
  tx.onabort=()=>reject(tx.error)
 })
}
function queueArchive(){
 if(ui.autoArchive!==true||!window.indexedDB)return
 clearTimeout(archiveTimer)
 archiveTimer=setTimeout(()=>archive('keep').catch(()=>{$('#warning').textContent='Otomatik yedek oluşturulamadı. Profiller menüsünden dosya indir.'}),1800)
}
function studioSafe(){
 studioShell('Çevrimdışı ve yedekler','Tableti değiştirirken dosya indirip yeni cihazda ayrı bir profile aktarabilirsin.',`<section class="panel"><h2>İnternetsiz çalış</h2>
 <p>Sınavları, oyunları, öğretmen kartlarını ve deneyleri cihaza indir. İstersen yazı tanıma ile PDF okuyucuyu da ekle. Veli eşitlemesi ve bildirimler bağlantı gerektirir. Büyük sohbet modeli bu pakete girmez.</p>
 <label><input id="packExtras" type="checkbox"> El yazısı ve belge okuma da olsun</label><div class="row"><button class="primary" id="packStart">İndir veya güncelle</button><button class="link" id="packClear">Paketi kaldır</button></div><p role="status" id="packState"></p></section>
 <section class="panel"><h2>Günlük yedekler</h2><p>Bu profildeki değişiklikler için son yedi çalışma gününü aynı tarayıcıda saklar. Tarayıcı verileri silinirse bu kopyalar da silinebilir. Cihaz değişikliği için ayrıca dosyanı indir.</p>
 <label><input type="checkbox" id="autoArchive" ${ui.autoArchive?'checked':''}> Otomatik yerel yedekle</label>
 <div class="row"><button class="btn" id="archiveNow">Şimdi yedekle</button><button class="btn" id="archiveExport">Dosya indir veya yükle</button></div>
 <p role="status" id="archiveState"></p><div id="archiveList"></div><button class="link" id="archiveClear">Yerel yedekleri sil</button></section>
 <section class="panel"><h2>El yazım</h2><p>${ui.glyphs?.length||0} kişisel örnek. Bir harf yazıp okunan metni düzelt ve “Yazımı öğret” düğmesine dokun.</p><button class="btn" id="forgetInk">Örnekleri unut</button></section>`,'studioSafe')
 const note=$('#archiveState'),list=$('#archiveList'),status=$('#packState')
 async function listCopies(action){
  try{
   const rows=await archive(action)
   note.textContent=rows.length?'Geri yüklemek ayrı bir profil oluşturur.':'Henüz yedek yok.'
   list.replaceChildren()
   for(const r of rows){
    const b=document.createElement('button')
    b.textContent=familyTime(r.at)+' · '+r.snapshot.exams.length+' kayıt · Geri yükle'
    b.className='btn'
    b.onclick=()=>{
     profileManager()
     const transfer=new DataTransfer()
     transfer.items.add(new File([JSON.stringify(r.snapshot)],'kopya.json',{type:'application/json'}))
     const picker=$('#readPerson')
     picker.files=transfer.files
     picker.dispatchEvent(new Event('change'))
    }
    list.append(b)
   }
  }catch{note.textContent='Yerel yedek açılamadı. Dosya indir seçeneğini kullanabilirsin.'}
 }
 $('#archiveExport').onclick=profileManager
 $('#autoArchive').onchange=e=>{clearTimeout(archiveTimer);ui.autoArchive=e.target.checked;persist();if(ui.autoArchive)listCopies('keep')}
 $('#archiveNow').onclick=()=>listCopies('keep')
 $('#archiveClear').onclick=()=>{if(confirm('Bu profilin yerel yedekleri silinsin mi? Güncel kayıtların korunur.')){clearTimeout(archiveTimer);listCopies('clear')}}
 $('#forgetInk').onclick=()=>{if(confirm('Öğrettiğin el yazısı örnekleri silinsin mi?')){delete ui.glyphs;persist();studioSafe()}}
 listCopies()
 const start=$('#packStart'),clear=$('#packClear')
 if(!navigator.serviceWorker||!window.caches||location.protocol==='file:'){
  status.textContent='Paket için site bağlantısından aç.';start.disabled=clear.disabled=true;return
 }
 const cacheName='yk-offline-v1'
 caches.match(new URL("./",location.href).href,{cacheName}).then(v=>status.textContent=v?'Bu cihazda bir paket var.':'Henüz indirilmedi.')
 clear.onclick=async()=>{await caches.delete(cacheName);status.textContent='Çevrimdışı paket kaldırıldı.'}
 start.onclick=async()=>{
  const extras=$('#packExtras').checked
  start.disabled=clear.disabled=true
  status.textContent='İndiriliyor…'
  try{
   await navigator.serviceWorker.register('./veli-sw.js',{scope:'./'})
   await navigator.serviceWorker.ready
   const files=['./','./club-192.png','./club-512.png','./manifest.webmanifest']
   if(extras)files.push(...['handwriting/read.js','handwriting/ort.min.mjs','handwriting/rec.onnx','handwriting/dict.txt','teacher/ort-wasm-simd-threaded.jsep.mjs','teacher/ort-wasm-simd-threaded.jsep.wasm','reader/pdf.js','reader/pdf-worker.js','reader/tesseract.esm.min.js','reader/tesseract-core-lstm.wasm.js','reader/worker.min.js','reader/tur.traineddata'].map(x=>'./'+x))
   const pack=await caches.open(cacheName)
   await pack.addAll(files.map(f=>new Request(new URL(f,location.href),{cache:'reload'})))
   status.textContent='Paket hazır. Bağlantı olmadan da çalışabilirsin.'
  }catch{status.textContent='Paket tamamlanamadı. İnterneti ve cihaz alanını kontrol et.'}
  finally{start.disabled=clear.disabled=false}
 }
}
