const pushPublic='BA4sHP76LKShAERQD_vBVIWj_nbFHMtPTiwWDlVKM-a6RXdstZd8GsmabhH-_i7sl5TnPK1TsgvjKzLAxZXAM-A'
function examEnded(t){
 const d=familyDevice
 if(!d?.writer||(!t.homework&&(t.retry||t.personal||t.extra)))return
 const event=familyRandom()
 if(t.homework)(d.returns??={})[event]=t.homework.ticket
 if(d.event)(d.waiting??=[]).push(event)
 else d.event=event
 try{familyRemember(d)}catch{warn()}
 sendReport(true)
}
function parentNotifications(){
 const d=familyDevice
 if(!d.grader)return '<div class="notifyBox"><b>Telefonu güncelleyin</b><p>Puanlama ve bildirimler için tablette Veli paneli → Veli telefonunu bağla bölümündeki yeni QR kodunu okutun. Eski bağlantı yalnızca okuma yetkisi verir.</p><button class="btn" id="upgradePhone">Yeni bağlantıyı yapıştır</button></div>'
 return `<section class="notifyBox">
 <h2>Sınav bildirimleri</h2><label id="weeklyRow" hidden><input type="checkbox" id="weeklyPush"> Pazar günleri haftalık raporu hatırlat</label>
 <p>Yeni bir tam sınav bittiğinde veya ödev teslim edildiğinde haber alın. Bildirimde isim, puan ve yanıt gösterilmez.</p>
 <p id="notifyStatus" role="status">Bildirim desteği kontrol ediliyor…</p>
 <div class="jbActions"><button id="notifyToggle" class="primary" disabled>Bildirimleri aç</button><button class="btn" id="notifyTest" hidden>Deneme bildirimi gönder</button></div>
 <details><summary>iPhone’da nasıl açarım?</summary>
 <p>iOS 16.4 veya üzeri için Safari’de Paylaş → Ana Ekrana Ekle yolunu izleyin. Aşağıdan özel bağlantıyı kopyalayın. Ana ekrandaki simgeyi açın. Gerekirse Veli paneli → QR yerine özel bağlantıyı kullan bölümüne yapıştırın. Bildirimleri buradan açın.</p>
 <button class="btn" id="copyPhone">Özel bağlantıyı kopyala</button><p id="phoneCopyState" role="status"></p></details>
 </section>`
}
function tabletNotifications(){
 return `<section class="notifyBox">
 <h2>Sonuç bildirimleri</h2>
 <p>Velin ödev gönderdiğinde veya puanlamayı bitirdiğinde bu tablete haber gelsin. Puanın ve yorumlar kilit ekranında görünmez.</p>
 <p id="notifyStatus" role="status">Bildirim desteği kontrol ediliyor…</p>
 <div class="jbActions"><button id="notifyToggle" class="primary" disabled>Bildirimleri aç</button><button class="btn" id="notifyTest" hidden>Deneme bildirimi gönder</button></div>
 <details><summary>iPad’de nasıl açarım?</summary>
 <p>Önce Profiller ve yedekler’den yedek alın. iPadOS 16.4 veya üzerinde Safari’de Paylaş → Ana Ekrana Ekle’yi seçin. Uygulamayı ana ekrandan açın. Kayıtlar görünmüyorsa yedeği içe aktarın. Gerekirse bu profilde aile kurulum bağlantısıyla yeniden eşleştirin. Bildirimleri ana ekran uygulamasında açın ve sınavları orada çözün.</p></details>
 </section>`
}
async function bindNotifications(d){
 const student=!!d.writer
 const call=(op,data)=>familyCall((student?'tablet-':'')+op,d,data)

 if(!student&&!d.grader){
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
 if(!student)$('#copyPhone').onclick=async()=>{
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
  if(!student&&$('#weeklyRow'))$('#weeklyRow').hidden=!value
  const device=student?'Bu tablette':'Bu telefonda'
  status.textContent=value?device+' bildirimler açık.':Notification.permission==='denied'?'Bildirim izni kapalı. Site ayarlarından izin verin.':device+' bildirimler kapalı.'
 }
 try{
  await navigator.serviceWorker.register('./veli-sw.js',{scope:'./'})
  registration=await navigator.serviceWorker.ready
  sub=await registration.pushManager.getSubscription()
  if(!status.isConnected)return
  const prefs=sub?await call('prefs',{sub}):{}
  const active=!!prefs.active
  const weekly=$('#weeklyPush')
  if(weekly&&!student){
   weekly.checked=!!prefs.weekly
   weekly.onchange=async()=>{
    weekly.disabled=true
    try{
     const response=await call('weekly',{sub,weekly:weekly.checked})
     weekly.checked=!!response.weekly
     status.textContent=weekly.checked?'Pazar bildirimi açık.':'Pazar bildirimi kapalı.'
    }catch{weekly.checked=!weekly.checked;status.textContent='Ayar kaydedilemedi.'}
    finally{weekly.disabled=false}
   }
  }
  update(active&&Notification.permission==='granted')
 }catch{
  status.textContent='Bildirim hizmetine bağlanılamadı. Sayfayı yenileyin.'
  return
 }
 toggle.onclick=async()=>{
  toggle.disabled=true
  try{
   if(enabled){
    await call('unsubscribe',{sub})
    // The browser subscription may also serve another student profile.
    if(!student)await sub.unsubscribe().catch(()=>{})
    sub=null
    update(false)
   }else{
    const permission=await Notification.requestPermission()
    if(permission!=='granted'){update(false);return}
    const applicationServerKey=Uint8Array.from(atob(pushPublic.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
    sub=await registration.pushManager.getSubscription()||await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey})
    await call('subscribe',{sub})
    update(true)
   }
  }catch(e){
   status.textContent=e.message==='403'?'Bağlantı geçersiz. Yeniden eşleştirin.':'Ayar kaydedilemedi. İzinleri ve interneti kontrol edip tekrar deneyin.'
  }finally{toggle.disabled=false}
 }
 test.onclick=async()=>{
  test.disabled=true
  status.textContent='Deneme bildirimi gönderiliyor…'
  try{
   const r=await call('test',{sub})
   status.textContent=r.result==='sent'?'Gönderildi. Bildirim merkezini kontrol edin.':'Gönderilemedi. Bildirimleri kapatıp yeniden açın.'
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
