self.addEventListener('push',event=>{
 let test=false
 try{test=event.data.json().test===true}catch{}
 event.waitUntil(self.registration.showNotification(test?'Deneme bildirimi':'Sınav tamamlandı',{
  body:test?'Yazılı Kulübü bildirimleri açık.':'Yanıtları incelemek ve puanlamak için Veli panelini açın.',
  icon:new URL('club-192.png',self.registration.scope).href
 }))
})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil((async()=>{
  const scope=self.registration.scope
  const list=await self.clients.matchAll({type:'window',includeUncontrolled:true})
  for(const client of list)if(client.url.startsWith(scope)){
   client.postMessage('veli-panel')
   await client.focus()
   return
  }
  await self.clients.openWindow(scope)
 })())
})
