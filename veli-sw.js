self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('push',event=>{
 let payload={}
 try{payload=event.data.json()||{}}catch{}
 const test=payload.test===true
 const ticket=typeof payload.ticket==='string'&&/^[a-f0-9]{64}$/.test(payload.ticket)?payload.ticket:''
 event.waitUntil(self.registration.showNotification(test?'Deneme bildirimi':ticket?'Sınavın değerlendirildi':'Sınav tamamlandı',{
  body:test?'Yazılı Kulübü bildirimleri açık.':ticket?'Puanını ve veli yorumlarını görmek için dokun.':'Yanıtları incelemek ve puanlamak için Veli panelini açın.',
  icon:new URL('club-192.png',self.registration.scope).href,
  data:{ticket,test},...(ticket?{tag:ticket}:{})
 }))
})
self.addEventListener('notificationclick',event=>{
 const {ticket,test}=event.notification.data||{}
 event.notification.close()
 event.waitUntil((async()=>{
  const scope=self.registration.scope
  const list=await self.clients.matchAll({type:'window',includeUncontrolled:true})
  const target=ticket?'sonuc='+ticket:''
  for(const client of list)if(client.url.startsWith(scope)){
   if(!test)client.postMessage(target||'veli-panel')
   await client.focus()
   return
  }
  await self.clients.openWindow(scope+(target?'#'+target:''))
 })())
})
