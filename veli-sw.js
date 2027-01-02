self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('push',event=>{
 let payload={}
 try{payload=event.data.json()||{}}catch{}
 const ticket=typeof payload.ticket==='string'&&/^[a-f0-9]{64}$/.test(payload.ticket)?payload.ticket:''
 const [title,body,route]=payload.test===true?['Deneme bildirimi','Yazılı Kulübü bildirimleri açık.','']:
  payload.kind==='weekly'?['Haftalık rapor','Son yedi günü ve çalışma önerilerini veli panelinde inceleyin.','veli-panel']:
  !ticket?['Sınav tamamlandı','Yanıtları incelemek ve puanlamak için Veli panelini açın.','veli-panel']:
  payload.kind==='assignment'?['Yeni bir ödevin var','Soruları tekrar çözmek için dokun.','odev='+ticket]:
  payload.kind==='submitted'?['Ödev teslim edildi','Yeni çözümü incelemek ve puanlamak için dokunun.','kontrol='+ticket]:
  ['Sınavın değerlendirildi','Puanını ve veli yorumlarını görmek için dokun.','sonuc='+ticket]
 event.waitUntil(self.registration.showNotification(title,{
  body,icon:new URL('club-192.png',self.registration.scope).href,
  data:{route,ticket},...(ticket?{tag:route}:{})
 }))
})
self.addEventListener('notificationclick',event=>{
 const {ticket,test,route}=event.notification.data||{}
 const target=route??(test?'':ticket?'sonuc='+ticket:'veli-panel')
 event.notification.close()
 event.waitUntil((async()=>{
  const scope=self.registration.scope
  const list=await self.clients.matchAll({type:'window',includeUncontrolled:true})
  for(const client of list)if(client.url.startsWith(scope)){
   if(target)client.postMessage(target)
   await client.focus()
   return
  }
  await self.clients.openWindow(scope+(target&&target!=='veli-panel'?'#'+target:''))
 })())
})

// Network first. Only serve previously downloaded, same-origin static content.
// Never intercept family requests, POST bodies or API data.
self.addEventListener('fetch',event=>{
 const req=event.request,scope=self.registration.scope
 if(req.method!=='GET'||!req.url.startsWith(scope)||req.cache==='reload')return
 const path=new URL(req.url).pathname.slice(new URL(scope).pathname.length)
 if(!/^(?:index\.html|manifest\.webmanifest|club-(192|512)\.png|(?:handwriting|teacher|reader)\/[a-z0-9.-]+)?$/.test(path))return
 event.respondWith(fetch(req).catch(async()=>{
  const res=await caches.match(!path||path==='index.html'?scope:req.url,{cacheName:'yk-offline-v1',ignoreSearch:true})
  return res||Response.error()
 }))
})
