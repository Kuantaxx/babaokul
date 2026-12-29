const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base='https://kuantaxx.github.io/babaokul/'
const api='https://babaokul-veli.vercel.app/api/report'
async function run({activation,live=false,push=false}={}){
 const launch=()=>chromium.launchPersistentContext('',{channel:'chrome',permissions:push?['notifications']:[],ignoreDefaultArgs:push?['--disable-background-networking','--disable-component-update','--disable-default-apps','--disable-sync']:[]})
 const [student,phone]=await Promise.all([launch(),launch()])
 const p=await student.newPage(),v=await phone.newPage()
 let d,report={},feedback={},sentTicket,returnedTicket,errors=[]
 async function notice(page,title){
  await page.waitForFunction(async text=>(await (await navigator.serviceWorker.ready).getNotifications()).some(n=>n.title===text),title,{timeout:30000})
  const route=await page.evaluate(async text=>(await (await navigator.serviceWorker.ready).getNotifications()).find(n=>n.title===text).data.route,title)
  console.log('Received',title)
  return route
 }
 try{
  for(const page of [p,v]){
   await page.setViewportSize(page===p?{width:800,height:1080}:{width:375,height:812})
   page.setDefaultTimeout(push?65000:15000)
   page.on('pageerror',e=>errors.push(e.message))
   if(!live)await page.route(base,r=>r.fulfill({path:__dirname+'/index.html',contentType:'text/html'}))
   if(!activation)await page.route(api,async r=>{
    const {op,box,version,ticket,returned}=r.request().postDataJSON()
    if(op==='save')report={box,version}
    if(op==='grade')Object.assign(feedback,{grades:box,revision:version})
    if(op==='assign')Object.assign(feedback,{tasks:box,taskRevision:version})
    let json=op==='read'?{...report,...feedback}:op==='feedback'?feedback:{saved:true}
    await r.fulfill({status:200,json,headers:{'Access-Control-Allow-Origin':new URL(base).origin}})
   })
   page.on('request',r=>{
    if(r.url()!==api||r.method()!=='POST')return
    const data=r.postDataJSON()
    if(data.op==='assign')sentTicket=data.ticket
    if(data.returned)returnedTicket=data.returned
   })
   await page.goto(base)
  }
  d=await p.evaluate(async token=>{
   course='mat';scenario=0;form=7;begin()
   current.answers[0]='İlk deneme'
   current.ink={0:{paper:1,extra:0,lines:[['pen',0,2,inkPack([[100,100],[125,110]])]]}}
   finish();current.marks.forEach(m=>m.fill(true))
   current.marks[0][0]=false;current.marks[3].fill(false);gradeComplete()
   const device={reader:familyRandom(),secret:familyRandom(),grader:familyRandom(),writer:token}
   familyRemember(device);await sendReport(true);guardianView();return device
  },activation||'b'.repeat(64))
  assert.ok(d.sent)
  const original=await p.evaluate(()=>sum(grade(current)))
  await v.evaluate(hash=>{location.hash=hash},await p.evaluate(()=>graderURL(familyDevice).split('#')[1]))
  await v.waitForSelector('[data-assign]')
  if(push){
   await Promise.all([p,v].map(async page=>{
    await page.click('#notifyToggle:enabled')
    await page.waitForSelector('#notifyTest:visible')
   }))
   console.log('Tablet and parent subscribed')
  }
  await p.evaluate(()=>home())
  await v.click('[data-assign]')
  assert.equal(await v.locator('[data-task-choice]:checked').count(),2)
  await v.uncheck('[data-task-choice="3"]')
  if(!activation)await v.screenshot({path:'/tmp/yk-assignment.png'})
  await v.click('#taskSend')
  await v.waitForSelector('#taskInbox')
  assert.ok(sentTicket)
  assert.equal(await v.locator('#taskInbox button').count(),1)
  assert.ok(await v.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await v.click('[data-assign]')
  assert.equal(await v.locator('[data-task-choice="0"]').count(),0)
  await v.click('#taskCancel')
  const route=push?await notice(p,'Yeni bir ödevin var'):'odev='+sentTicket
  assert.ok(route==='odev='+sentTicket)
  await p.evaluate(hash=>{location.hash=hash},route)
  await p.waitForSelector('#myTasks')
  if(!activation)await p.screenshot({path:'/tmp/yk-tasks-home.png'})
  await p.click('#myTasks button')
  assert.ok(await p.evaluate(()=>current.q.length===1&&current.answers[0]===''&&!current.ink&&current.left===null&&current.retry&&tagOf(current.q[0])===tagOf(historyList[1].q[0])))
  await p.fill('#answer','Yeni çözüm')
  await p.fill('#part1','İşlem kontrolü')
  await p.evaluate(()=>home())
  await p.reload()
  await p.click('#myTasks button')
  assert.equal(await p.inputValue('#answer'),'Yeni çözüm')
  await p.click('[data-act="finish"]')
  await p.click('[data-act="review"]')
  await p.waitForFunction(()=>!familyBusy&&!familyDevice.event)
  assert.ok(returnedTicket===sentTicket)
  assert.equal(await p.locator('[data-act="complete"]').count(),0)
  const review=push?await notice(v,'Ödev teslim edildi'):'kontrol='+sentTicket
  assert.ok(review==='kontrol='+sentTicket)
  await v.evaluate(hash=>{location.hash=hash},review)
  await v.waitForSelector('.priorWork')
  await v.click('.priorWork summary')
  assert.ok((await v.locator('.priorWork').innerText()).includes('İlk deneme'))
  await v.waitForSelector('.priorWork .inkLayer path')
  assert.ok((await v.locator('.currentWork').innerText()).includes('Yeni çözüm'))
  assert.equal(await v.locator('.familyCounts b').nth(1).textContent(),String(original))
  await v.click('#startGrade')
  await v.check('[data-mark="0,0"]')
  await v.check('[data-mark="0,1"]')
  await v.fill('[data-comment="0"]','Bu kez doğru!')
  await v.click('#submitGrade')
  await v.click('#confirmGrade')
  await v.waitForSelector('.gradeReceipt')
  await p.evaluate(()=>pullParentGrades())
  await p.waitForSelector('.commentJump')
  assert.equal(await p.locator('.commentJump span').innerText(),'Bu kez doğru!')
  assert.deepEqual(await p.evaluate(()=>historyList.map(t=>sum(grade(t)))),[100,original])
  await p.evaluate(()=>home())
  assert.equal(await p.locator('#myTasks').count(),0)
  assert.equal(await v.locator('.familyCounts b').first().textContent(),'1')
  assert.ok((await v.locator('#taskInbox').innerText()).includes('Kontrol edildi'))
  assert.equal(errors.length,0)
  console.log('OK: partial and wrong, selected subset, deduplication, draft, submission, original ink, second grade, averages')
 }finally{
  if(errors.length)console.log('Page error count',errors.length)
  try{
   if(activation&&d)await p.evaluate(async device=>{
    clearTimeout(familyTimer);familyDevice=null
    await familyCall('remove',device)
   },d)
  }finally{await Promise.all([student.close(),phone.close()])}
 }
}
module.exports=run
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1})
