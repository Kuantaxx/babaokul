const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base='https://kuantaxx.github.io/babaokul/'
const api='https://babaokul-veli.vercel.app/api/report'
async function run({activation,live=false}={}){
 const browser=await chromium.launch({channel:'chrome'})
 const p=await browser.newPage({viewport:{width:820,height:1100},hasTouch:true})
 const v=await browser.newPage({viewport:{width:375,height:812},hasTouch:true})
 let record,requests=0,errors=[],feedback={},alerts=0,subscribed=false
 try{
  for(const tab of [p,v]){
   tab.setDefaultTimeout(20000)
   tab.on('pageerror',e=>errors.push(e.message))
   tab.on('response',r=>{if(r.url()===api)console.log('API',r.status())})
   if(!live)await tab.route(base,r=>r.fulfill({path:__dirname+'/index.html',contentType:'text/html'}))
   if(!live)await tab.route(base+'veli-sw.js',r=>r.fulfill({path:__dirname+'/veli-sw.js',contentType:'application/javascript'}))
   if(!activation&&tab===v)await tab.addInitScript(()=>{
    let sub=null
    const reg={pushManager:{getSubscription:async()=>sub,subscribe:async opts=>{
     if(opts.applicationServerKey.length!==65||!opts.userVisibleOnly)throw Error('Bad subscription')
     return sub={endpoint:'https://example.invalid/test',unsubscribe:async()=>{sub=null}}
    }}}
    Object.defineProperty(navigator,'serviceWorker',{value:{addEventListener:()=>{},register:async()=>reg,getRegistration:async()=>reg,ready:Promise.resolve(reg)}})
    Object.defineProperty(window,'Notification',{value:{permission:'default',requestPermission:async()=>Notification.permission='granted'}})
   })
   if(!activation)await tab.route(api,async r=>{
    const {op,box,version,previous,event}=r.request().postDataJSON()
    if(op==='grade'&&previous===(feedback.revision||''))feedback={grades:box,revision:version}
    if(op==='subscribe'||op==='unsubscribe')subscribed=op==='subscribe'
    if(op==='save'&&event&&subscribed)alerts++
    requests++
    if(op==='save')record={box,version}
    if(op==='remove')record=null
    const status=op==='read'&&!record?404:200
    await r.fulfill({status,json:op==='read'?{...feedback,...(record?.version===version?{same:true}:record||{})}:op==='feedback'?feedback:op==='test'?{result:'sent'}:{ok:true,active:subscribed},headers:{'Access-Control-Allow-Origin':new URL(base).origin}})
   })
   await tab.goto(base)
  }
  await p.evaluate(()=>{
   course='mat';form=7;scenario=0;detail();begin()
   if(document.querySelector('.worked'))throw Error('Early answer')
   current.answers[0]='Örnek <çözüm>'
   current.ink={0:{paper:1,extra:0,lines:[['pen',0,2,inkPack([[100,100],[125,110]])]]}}
   finish();home()
   course='fen';form=5;begin()
   current.answers[0]='Devam ediyor'
   save();home()
  })
  assert.equal(requests,0)
  await p.evaluate(hash=>{location.hash=hash},'tablet='+(activation||'b'.repeat(64)))
  await p.locator('#familyEnable').click()
  await p.waitForSelector('#familyPair[open] svg')
  assert.equal(await p.evaluate(()=>location.hash),'')
  assert.ok(await p.evaluate(()=>!!familyDevice.sent))
  if(!activation)assert.ok(record.box&&!record.box.includes('Örnek'))
  const link=await p.evaluate(()=>'veli='+familyDevice.reader+'.'+familyDevice.secret)
  await v.evaluate(hash=>{location.hash=hash},link)
  await v.waitForSelector('[data-report]')
  assert.equal(await v.locator('[data-report]').count(),1)
  assert.equal(await v.locator('.familyItem strong').first().textContent(),'Puanlama bekliyor')
  assert.ok(await v.evaluate(()=>historyList.length===0&&!familyDevice.writer&&!location.hash))
  await v.locator('[data-report]').click()
  await v.locator('.familyQuestion .inkLayer path').first().waitFor()
  assert.equal(await v.locator('.familyQuestion .answer').first().textContent(),'Örnek <çözüm>')
  assert.equal(await v.locator('.worked').count(),8)
  await v.getByText('El yazısını büyüt',{exact:true}).click()
  assert.ok(await v.locator('.inkRead').evaluate(el=>el.scrollWidth>el.clientWidth))
  await v.getByText('Sayfaya sığdır',{exact:true}).click()
  await v.locator('.worked summary').first().click()
  assert.ok(await v.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await p.evaluate(()=>{
   current=historyList[1];review()
   current.marks.forEach(m=>m.fill(true));current.marks[0][0]=false;gradeComplete()
  })
  await p.locator('[data-act="solutions"]').click()
  assert.equal(await p.locator('.worked[open]').count(),8)
  await p.waitForFunction(()=>!familyBusy&&familyDevice.signature&&familyDevice.sent>current.gradedAt)
  await v.locator('#familyReload').click()
  await v.waitForSelector('.familyTrend')
  assert.equal(await v.locator('.familyCounts b').nth(1).textContent(),'94')
  await v.reload()
  await v.waitForSelector('.familyTrend')
  assert.equal(await v.locator('.familyCounts b').nth(1).textContent(),'94')
  if(!activation)await v.screenshot({path:'/tmp/guardian-check.png'})
  assert.equal(await v.locator('#startGrade').count(),0)
  assert.equal(await v.locator('#upgradePhone').count(),1)
  const upgraded=await p.evaluate(()=>graderURL(familyDevice).split('#')[1])
  await v.evaluate(hash=>{location.hash=hash},upgraded)
  await v.waitForSelector('#notifyStatus')
  if(!activation){
   await v.locator('#notifyToggle').click()
   await v.locator('#notifyTest').click()
   await v.waitForFunction(()=>document.querySelector('#notifyStatus').textContent.includes('Gönderildi'))
   assert.equal(subscribed,true)
  }
  await v.locator('[data-report]').click()
  await v.locator('#startGrade').click()
  const note='Çok iyi! <3 & "devam"\nİkinci adımı yeniden kontrol et.'
  assert.equal(await v.locator('[data-comment]').count(),8)
  await v.locator('[data-comment="0"]').fill(note)
  await v.locator('[data-comment="6"]').fill('Bu soruda birimleri doğru yazdın.')
  await v.locator('[data-mark="0,0"]').check()
  assert.equal(await v.locator('#gradeTotal').textContent(),'100 / 100')
  await v.locator('#familyReload').click()
  assert.equal(await v.locator('#gradeTotal').textContent(),'100 / 100')
  if(!activation){
   await v.locator('.gradeParts').first().scrollIntoViewIfNeeded()
   await v.screenshot({path:'/tmp/grading.png'})
  }
  await v.locator('#submitGrade').click()
  await v.locator('#confirmGrade').click()
  await v.waitForSelector('#startGrade')
  assert.equal(await v.locator('.familyCounts b').nth(1).textContent(),'100')
  assert.equal(await v.locator('.familyQuestion').count(),8)
  assert.ok(await v.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  assert.equal(await v.locator('.parentNote p').first().textContent(),note)
  const ticket=await v.evaluate(()=>remoteReport.exams[0].parentTicket)
  assert.match(ticket,/^[a-f0-9]{64}$/)
  await p.evaluate(ticket=>{location.hash='sonuc='+ticket},ticket)
  await p.waitForFunction(()=>historyList[1].parentAt&&page==='result')
  assert.equal(await p.locator('.commentJump').count(),2)
  assert.equal(await p.locator('.commentJump span').first().textContent(),note)
  if(!activation)await p.screenshot({path:'/tmp/yk-student-comments.png'})
  await p.locator('.commentJump').nth(1).click()
  assert.equal(await p.locator('[data-result-question="6"][open] .parentNote p').textContent(),'Bu soruda birimleri doğru yazdın.')
  await v.locator('#startGrade').click()
  assert.equal(await v.locator('[data-comment="0"]').inputValue(),note)
  await v.locator('#cancelGrade').click()
  assert.ok(await p.evaluate(()=>!location.hash&&!!validateBackup({format:'yk-profile-1',panel:{nick:'',chosen:[],dates:{},plan:[],quiz:{},work:{}},games:[null,null],exams:historyList})))
  assert.deepEqual(await p.evaluate(()=>[sum(grade(historyList[1])),sum(grade({...historyList[1],marks:historyList[1].selfMarks}))]),[100,94])
  await p.waitForFunction(()=>!familyBusy)
  await p.evaluate(()=>{current=historyList[0];finish()})
  await p.waitForFunction(()=>!familyBusy&&!familyDevice.event)
  if(!activation)assert.equal(alerts,1)
  await v.locator('#familyReload').click()
  await v.waitForFunction(()=>document.querySelectorAll('[data-report]').length===2)
  await v.locator('[data-report]').first().click()
  await v.locator('#startGrade').click()
  await v.locator('[data-mark="0,0"]').check()
  await v.locator('[data-comment="0"]').fill('Deneydeki değişkenlere tekrar bakalım.')
  const total=await v.locator('#gradeTotal').textContent()
  await v.locator('#submitGrade').click()
  await v.locator('#confirmGrade').click()
  await v.waitForSelector('#startGrade')
  await p.evaluate(()=>pullParentGrades())
  await p.waitForFunction(()=>current.parentAt&&page==='result')
  assert.equal(await p.evaluate(()=>sum(grade(current))+' / 100'),total)
  if(!activation){
   await v.locator('#notifyToggle').click()
   await v.waitForFunction(()=>document.querySelector('#notifyStatus').textContent.includes('kapalı'))
   assert.equal(subscribed,false)
  }
  await p.reload()
  await p.waitForFunction(()=>historyList.every(t=>t.parentAt))
  await p.locator('.latestGrade').click()
  assert.equal(await p.locator('.commentJump span').textContent(),'Deneydeki değişkenlere tekrar bakalım.')
  assert.equal(await p.evaluate(()=>historyList[1].parentComments[0]),note)
  await p.waitForFunction(()=>!familyBusy)
  await p.evaluate(()=>guardianView())
  await p.locator('#familyRevoke').click()
  await p.locator('#confirmRevoke').click()
  await p.waitForFunction(()=>familyDevice===null)
  await v.locator('#familyReload').click()
  await v.waitForSelector('[data-report]',{state:'detached'})
  assert.ok(await p.evaluate(()=>historyList.length===2))
  assert.equal(errors.length,0)
  console.log('OK: consent, pending, pen, solutions, grade, reload, revocation')
 }finally{
  if(errors.length)console.log('page errors',errors.map(x=>x.replace(/[a-f0-9]{32,}/g,'[redacted]').slice(0,95)))
  for(const tab of [p,v])console.log(await tab.locator('.familyStatus').first().textContent({timeout:500}).catch(()=>''))
  try{if(activation)await p.evaluate(async()=>{
   clearTimeout(familyTimer)
   const d=familyDevice
   if(!d?.writer)return
   familyDevice=null
   await familyCall('remove',d)
  })}finally{await browser.close()}
 }
}
module.exports=run
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1})
