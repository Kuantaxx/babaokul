self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('push',event=>{
 let payload={}
 try{payload=event.data.json()||{}}catch{}
 const ticket=typeof payload.ticket==='string'&&/^[a-f0-9]{64}$/.test(payload.ticket)?payload.ticket:''
 const [title,body,route]=payload.test===true?['Deneme bildirimi','Yazılı Kulübü bildirimleri açık.','']:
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
