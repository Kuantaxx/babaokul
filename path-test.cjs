const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base='https://kuantaxx.github.io/babaokul/'
const api='https://babaokul-veli.vercel.app/api/report'
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']})
 try{
 const errors=[],state={}
 const p=await b.newPage({viewport:{width:768,height:1024},isMobile:true,hasTouch:true})
 const v=await b.newPage({viewport:{width:375,height:820},isMobile:true,hasTouch:true})
 for(const w of [p,v]){
  w.on('pageerror',e=>errors.push(e.message))
  w.setDefaultTimeout(6500)
  if(!process.env.LIVE)await w.route(base+'**',r=>r.request().isNavigationRequest()?r.fulfill({path:__dirname+'/index.html',contentType:'text/html'}):r.abort())
  await w.route(api,async r=>{
   const {op,box,version}=r.request().postDataJSON()
   if(op==='save')Object.assign(state,{box,version})
   if(op==='assign')Object.assign(state,{tasks:box,taskRevision:version})
   if(op==='grade')Object.assign(state,{grades:box,revision:version})
   await r.fulfill({json:op==='read'||op==='feedback'?state:{saved:true},headers:{'Access-Control-Allow-Origin':new URL(base).origin}})
  })
  await w.goto(base+'?sayfa=harita&v='+Date.now(),{timeout:60000})
 }
 const act=a=>p.locator('main [data-act="'+a+'"]').first().click()
 await p.waitForSelector('#pathCourse')
 await p.screenshot({path:'/tmp/yk-path.png'})
 const checks=await p.evaluate(()=>{
  const day=Date.now()-2*86400000
  const fake=(idx,ok,when)=>({k:'mat',s:4,f:choiceForm,status:'done',marks:[[ok]],answers:[''],q:orderedChoices([{k:'mat',idx}]),id:when})
  const wrong=fake(7,false,day)
  const state=list=>learningPath(list).topics.find(t=>t.k==='mat'&&t.indices.includes(7)).stage
  return [state([wrong]),state([wrong,fake(8,true,Date.now())]),state([wrong,fake(7,true,Date.now())])]
 })
 assert.deepEqual(checks,[0,1,0])
 await act('pathStart:mat-3')
 await p.click('.tutorHints summary')
 await p.click('[data-next-hint]')
 assert.equal(await p.locator('.tutorHints p:visible').count(),2)
 await p.evaluate(()=>{pathClock.at-=3000;finish()})
 await p.click('[data-result-question="0"] summary')
 await p.selectOption('[data-reason="0"]','2')
 assert.ok(await p.evaluate(()=>current.activeMs[0]>=2900&&current.reflections[0]===2))
 await act('tutor:0')
 assert.deepEqual(await p.evaluate(()=>['çevre nasıl hesaplanır','dikdörtgenin alanı','hücre zarı','ayın evreleri','dinamometre'].map((s,i)=>tutorClassify(i<2?'mat':'fen',s)?.[2])),['Çevreyi bul','Alanı bul','Hücreyi incele','Ay neden farklı görünüyor?','Ölçeği oku'])
 await p.fill('#tutorWords','çevre')
 await p.click('#tutorQuery button')
 assert.ok(await p.locator('#tutorPanel .pathTopic').count())
 await p.evaluate(()=>pathHub())
 await act('year')
 await p.fill('[data-year="0"]','Deneme')
 await p.click('#yearAnswers button')
 await p.check('[data-self="0"]')
 await p.fill('#yearCard [name=title]','5 < 6 mı?')
 await p.fill('#yearCard [name=text]','Evet')
 await p.click('#yearCard button')
 assert.equal(await p.locator('#myDeck summary').innerText(),'5 < 6 mı?')
 await p.click('#holiday button')
 await p.click('#holiday button')
 assert.equal(await p.evaluate(()=>ui.plan.filter(x=>x.kind==='holiday').length),4)
 await p.click('#yearSpeak')
 await p.waitForFunction(()=>document.querySelector('#yearSpeak').textContent==='Bitir')
 await p.waitForTimeout(350)
 await p.click('#yearSpeak')
 await p.waitForSelector('#yearPlay:visible')
 for(const g of [6,7,8,5])await p.selectOption('#schoolLevel',String(g))
 for(const k of await p.evaluate(()=>Object.keys(yearUnits))){
  await p.selectOption('#schoolCourse',k)
  for(const t of ['1','2'])for(const n of ['1','2']){
   await p.selectOption('#schoolTerm',t)
   await p.selectOption('#schoolSet',n)
   assert.equal(await p.locator('[data-year]').count(),3)
  }
 }
 const hash=await p.evaluate(async()=>{
  const device={reader:familyRandom(),secret:familyRandom(),grader:familyRandom(),writer:familyRandom()}
  familyRemember(device);await sendReport(true);home()
  return graderURL(device).split('#')[1]
 })
 await v.evaluate(h=>location.hash=h,hash)
 await v.click('.pathData summary')
 await v.waitForSelector('.pathSummary')
 await v.click('#pathAssign')
 await v.check('#taskSelect input[data-index="0"]')
 await v.selectOption('#taskCourse','fen')
 await v.check('#taskSelect input[data-index="1"]')
 await v.fill('#taskDue',await v.evaluate(()=>coachPlus(today(),1)))
 await v.fill('#taskText','Birlikte bakalım')
 await v.click('#taskRecord')
 await v.waitForFunction(()=>document.querySelector('#taskRecord').textContent==='Kaydı bitir')
 await v.waitForTimeout(450)
 await v.click('#taskRecord')
 await v.waitForSelector('#taskListen:visible')
 await v.click('#taskSend')
 await v.waitForSelector('#taskInbox')
 await p.evaluate(async()=>{await pullParentGrades();home()})
 await p.waitForSelector('#myTasks audio')
 assert.match(await p.innerText('#myTasks'),/Birlikte bakalım/)
 await p.click('#myTasks button')
 assert.deepEqual(await p.evaluate(()=>recordCourses(current)),['mat','fen'])
 assert.equal(await p.locator('.tutorHints').count(),0)
 await p.evaluate(()=>finish())
 await p.waitForFunction(()=>!familyBusy&&!familyDevice.event)
 await v.click('#familyReload')
 await v.waitForSelector('#taskInbox .needsGrade')
 await p.evaluate(()=>validateBackup({format:'yk-profile-1',panel:ui,games:[null,null],exams:historyList}))
 for(const width of [320,390,768]){
  await p.setViewportSize({width,height:900})
  for(const view of ['path','tutor','year']){
   const n=await p.evaluate(view=>{
    if(view==='path')pathHub()
    if(view==='tutor')tutorView()
    if(view==='year')yearStudy()
    return document.documentElement.scrollWidth-innerWidth
   },view)
   assert.ok(n<=1,view+' '+width+' overflow '+n)
  }
 }
 assert.deepEqual(errors,[])
 console.log('PASS · path, reflection, hints, tutor, year, speaking, family assignment with voice, controls')
 }finally{await b.close()}
})()
