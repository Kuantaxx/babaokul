const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base='https://kuantaxx.github.io/babaokul/'
const api='https://babaokul-veli.vercel.app/api/report'
async function run({activation,live=false}={}){
 const browser=await chromium.launch({channel:'chrome'})
 const p=await browser.newPage({viewport:{width:820,height:1100},hasTouch:true})
 const v=await browser.newPage({viewport:{width:375,height:812},hasTouch:true})
 let record,requests=0,errors=[]
 try{
  for(const tab of [p,v]){
   tab.setDefaultTimeout(12000)
   tab.on('pageerror',e=>errors.push(e.message))
   tab.on('response',r=>{if(r.url()===api)console.log('API',r.status())})
   if(!live)await tab.route(base,r=>r.fulfill({path:__dirname+'/index.html',contentType:'text/html'}))
   if(!activation)await tab.route(api,async r=>{
    const {op,box,version}=r.request().postDataJSON()
    requests++
    if(op==='save')record={box,version}
    if(op==='remove')record=null
    const status=op==='read'&&!record?404:200
    await r.fulfill({status,json:op==='read'?(record?.version===version?{same:true}:record||{}):{ok:true},headers:{'Access-Control-Allow-Origin':new URL(base).origin}})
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
