const pushPublic='BA4sHP76LKShAERQD_vBVIWj_nbFHMtPTiwWDlVKM-a6RXdstZd8GsmabhH-_i7sl5TnPK1TsgvjKzLAxZXAM-A'
function examEnded(t){
 const d=familyDevice
 if(!d?.writer||t.retry||t.personal||t.extra)return
 if(d.event)(d.waiting??=[]).push(familyRandom())
 else d.event=familyRandom()
 try{familyRemember(d)}catch{warn()}
 sendReport(true)
}
function parentNotifications(){
 const d=familyDevice
 if(!d.grader)return '<div class="notifyBox"><b>Telefonu güncelleyin</b><p>Puanlama ve bildirimler için tablette Veli paneli → Veli telefonunu bağla bölümündeki yeni QR kodunu okutun. Eski bağlantı yalnızca okuma yetkisi verir.</p><button class="btn" id="upgradePhone">Yeni bağlantıyı yapıştır</button></div>'
 return `<section class="notifyBox">
 <h2>Sınav bildirimleri</h2>
 <p>Yeni bir tam sınav bittiğinde, puanlama öncesinde haber alın. Bildirimde isim, puan ve yanıt gösterilmez.</p>
 <p id="notifyStatus" role="status">Bildirim desteği kontrol ediliyor…</p>
 <div class="jbActions"><button id="notifyToggle" class="primary" disabled>Bildirimleri aç</button><button class="btn" id="notifyTest" hidden>Deneme bildirimi gönder</button></div>
 <details><summary>iPhone’da nasıl açarım?</summary>
 <p>iOS 16.4 veya üzeri için Safari’de Paylaş → Ana Ekrana Ekle yolunu izleyin. Aşağıdan özel bağlantıyı kopyalayın. Ana ekrandaki simgeyi açın. Gerekirse Veli paneli → QR yerine özel bağlantıyı kullan bölümüne yapıştırın. Bildirimleri buradan açın.</p>
 <button class="btn" id="copyPhone">Özel bağlantıyı kopyala</button><p id="phoneCopyState" role="status"></p></details>
 </section>`
}
async function bindNotifications(d){
 if(!d.grader){
  $('#upgradePhone').onclick=()=>{
   popup.innerHTML='<h2>Yeni veli bağlantısı</h2><input aria-label="Yeni bağlantı" type="password" id="newLink" autocomplete="off"><button id="upgradeOK" class="primary">Bağlan</button>'+btn('close','Kapat')
   popup.showModal()
   $('#upgradeOK').onclick=()=>{
    const s=$('#newLink').value.trim()
    if(s.startsWith(familyUrl+'#veli=')&&s.split('#')[1].split('.').length===3&&familyAccept(s.split('#')[1]))popup.close()
    else $('#newLink').setCustomValidity('Bağlantıyı kontrol edin.'),$('#newLink').reportValidity()
   }
  }
  return
 }
 const status=$('#notifyStatus'),toggle=$('#notifyToggle'),test=$('#notifyTest')
 $('#copyPhone').onclick=async()=>{
  try{await navigator.clipboard.writeText(graderURL(d));$('#phoneCopyState').textContent='Kopyalandı. Bağlantıyı başkalarıyla paylaşmayın.'}
  catch{$('#phoneCopyState').textContent='Tabletteki özel bağlantıyı kullanın.'}
 }
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 if(ios&&!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches){
  status.textContent='Bildirim için uygulamayı ana ekrana ekleyip oradan açın.'
  $('.notifyBox details').open=true
  return
 }
 if(!window.isSecureContext||!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window)){
  status.textContent='Bu tarayıcı web bildirimlerini desteklemiyor. Güncel bir tarayıcı kullanın.'
  return
 }
 let registration,sub,enabled=false
 function update(value){
  enabled=value
  toggle.disabled=false
  toggle.textContent=value?'Bildirimleri kapat':'Bildirimleri aç'
  test.hidden=!value
  status.textContent=value?'Bu telefonda bildirimler açık.':Notification.permission==='denied'?'Bildirim izni kapalı. Telefonun site ayarlarından izin verin.':'Bu telefonda bildirimler kapalı.'
 }
 try{
  await navigator.serviceWorker.register('./veli-sw.js',{scope:'./'})
  registration=await navigator.serviceWorker.ready
  sub=await registration.pushManager.getSubscription()
  if(!status.isConnected)return
  const active=!!sub&&(await familyCall('prefs',d,{sub})).active
  update(active&&Notification.permission==='granted')
 }catch{
  status.textContent='Bildirim hizmetine bağlanılamadı. Sayfayı yenileyin.'
  return
 }
 toggle.onclick=async()=>{
  toggle.disabled=true
  try{
   if(enabled){
    await familyCall('unsubscribe',d,{sub})
    await sub.unsubscribe().catch(()=>{})
    sub=null
    update(false)
   }else{
    const permission=await Notification.requestPermission()
    if(permission!=='granted'){update(false);return}
    const applicationServerKey=Uint8Array.from(atob(pushPublic.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
    sub=await registration.pushManager.getSubscription()||await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey})
    await familyCall('subscribe',d,{sub})
    update(true)
   }
  }catch(e){
   status.textContent=e.message==='403'?'Bağlantı geçersiz. Tabletten yeniden eşleştirin.':'Ayar kaydedilemedi. İzinleri ve interneti kontrol edip tekrar deneyin.'
  }finally{toggle.disabled=false}
 }
 test.onclick=async()=>{
  test.disabled=true
  status.textContent='Deneme bildirimi gönderiliyor…'
  try{
   const r=await familyCall('test',d,{sub})
   status.textContent=r.result==='sent'?'Gönderildi. Telefonun bildirim merkezini kontrol edin.':'Gönderilemedi. Bildirimleri kapatıp yeniden açın.'
  }catch(e){status.textContent=e.message==='429'?'Yeni deneme için 15 saniye bekleyin.':'Gönderilemedi. Lütfen yeniden deneyin.'}
  finally{test.disabled=false}
 }
}
async function disconnectPhone(d){
 if(!d?.grader||!navigator.serviceWorker)return
 const registration=await navigator.serviceWorker.getRegistration('./')
 const sub=await registration?.pushManager?.getSubscription()
 if(sub){
  await sub.unsubscribe().catch(()=>{})
  await familyCall('unsubscribe',d,{sub}).catch(()=>{})
 }
}
