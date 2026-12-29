const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce',offline:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  p.setDefaultTimeout(4000)
  const click=act=>p.locator('[data-act="'+act+'"]:visible').first().click()
  const day=async iso=>p.clock.setFixedTime(new Date(iso+'T09:00:00Z'))
  const report=async()=>p.evaluate(()=>[...coachPlan().topics.values()].map(x=>[x.code,x.stage,x.due]))
  const complete=async(full=true)=>{
   await click('finish');await click('review')
   if(full)await p.locator('.review input[type=checkbox]').evaluateAll(inputs=>inputs.forEach(el=>el.click()))
   await click('complete')
   if(!full)await click('done')
  }
  await day('2026-12-29')
  await p.goto(url)
  await click('coach')
  await click('coachGoal')
  await p.selectOption('[name=goal]','2')
  await p.click('#editor [type=submit]')
  await click('quick:fen')
  for(const answer of [1,0,0]){await click('answer:'+answer);await click('quizNext')}
  await click('coach')
  assert.deepEqual(await report(),[['FB.5.2.1',0,'2026-12-30']])
  await click('coachInfo:FB.5.2.1')
  await p.click('.coachReview summary')
  await click('coachLab:FB.5.2.1')
  assert.equal(await p.getAttribute('[data-lab="0"]','aria-pressed'),'true')
  await click('coach')
  assert.equal(await p.locator('[data-act^="coachCheck:"]').count(),0)
  await day('2026-12-30')
  await p.evaluate(()=>refreshCoachDay())
  await click('coachCheck:FB.5.2.1')
  const first=await p.evaluate(()=>tagOf(current.q[0]))
  await p.locator('#answer').fill('Ölçekte boşlukları saydım.')
  await p.reload()
  await click('plan')
  assert.equal(await p.locator('.coachAgenda [data-act="coachCheck:FB.5.2.1"]').count(),1)
  assert.equal(await p.evaluate(()=>ui.plan.length),0)
  await click('coach')
  assert.equal(await p.evaluate(()=>coachGoal()),2)
  await click('coachCheck:FB.5.2.1')
  assert.match(await p.inputValue('#answer'),/boşlukları/)
  assert.equal(await p.evaluate(()=>current.left),null)
  assert.equal(await p.evaluate(()=>historyList.length),1)
  await complete()
  assert.deepEqual(await report(),[['FB.5.2.1',1,'2027-01-02']])
  await day('2027-01-02');await click('coach')
  await click('coachCheck:FB.5.2.1')
  assert.notEqual(await p.evaluate(()=>tagOf(current.q[0])),first)
  await complete(false)
  assert.deepEqual(await report(),[['FB.5.2.1',0,'2027-01-03']])
  await day('2027-01-03')
  await click('retry')
  await complete()
  assert.deepEqual(await report(),[['FB.5.2.1',0,'2027-01-03']])
  const checks=[['2027-01-03','2027-01-06'],['2027-01-06','2027-01-13'],['2027-01-13',null]]
  for(const [i,[now,next]] of checks.entries()){
   await day(now);await click('home');await click('coach')
   await click('coachCheck:FB.5.2.1')
   await complete()
   assert.deepEqual(await report(),[['FB.5.2.1',i+1,next]])
  }
  assert.equal(await p.evaluate(()=>coachPlan().done.length),1)
  assert.equal(await p.evaluate(()=>new Set(historyList.filter(t=>t.personal).map(t=>tagOf(t.q[0]))).size),5)
  assert.equal(await p.evaluate(()=>completed('fen').length),0)
  await click('stats');await click('remove:0');await click('delete:0')
  assert.deepEqual(await report(),[['FB.5.2.1',2,'2027-01-13']])
  await click('home');await click('choose:mat');await click('begin')
  await complete(false)
  await click('coach')
  await click('coachGame:MAT.5.1.2')
  assert.equal(await p.locator('.gmBoard').count(),1)
  await click('coach')
  await p.reload()
  const result=await p.evaluate(()=>{
   const check=(ok,info)=>{if(!ok)throw Error(info)}
   let topics=0,minimum=Infinity
   for(const [k,ss] of Object.entries(tables)){
    for(const code of new Set(ss.flat())){
     const options=coachOptions(k,code)
     check(!coachHint(code).startsWith('Soru kökünü'),code)
     check(options.every(({x})=>getQ(x).code===code),code)
     check(options.length>=6,code)
     minimum=Math.min(minimum,options.length)
     topics++
    }
    check(courses[k].quiz.length===coachQuizCodes[k].length,k)
    check(coachQuizCodes[k].every(c=>ss.flat().includes(c)),k)
   }
   const code='MAT.5.1.2'
   const plan=coachPlan()
   const item=plan.topics.get(code)
   check(item.source.miss.length===2,code)
   check(coachDay(Date.parse('2026-12-31T21:01:00Z'))==='2027-01-01','İstanbul')
   check(coachPlus('2028-02-28',1)==='2028-02-29','artık yıl')
   check(coachPlus('2026-12-31',1)==='2027-01-01','yıl geçişi')
   const options=coachOptions('mat',code)
   const time=Date.parse('2026-12-15T18:00:00Z')
   historyList=options.map(({x,s,f},i)=>({k:'mat',q:[x],id:time+i*86400000,status:'done',marks:[[false,true]],s,f}))
   const ended=coachPlan('2027-02-20').topics.get(code)
   check(ended.seen&&ended.next&&ended.next.x.idx!==options.at(-1).x.idx,'havuz')
   historyList=[{k:'din',q:bonusList,id:time,status:'done',marks:[[false,true],[true,false]],s:-1,f:5}]
   check(coachPlan().topics.get(bonusCode).next,'ek konu')
   historyList[0].marks=[[true,true],[true,true]]
   check(!coachPlan().topics.has(bonusCode),'düzeltilen puan')
   ui.applyLog={0:{supportAt:time}}
   check(coachPlan().topics.get('FB.5.2.1').source.quiz===0,'Daha yeni kısa tekrar önceliği')
   ui.applyLog[0].supportAt=Date.now()
   check(coachPlan().topics.get('FB.5.2.1').source.lab===0,'deneyden yönlendir')
   ui.applyLog={}
   ui.quiz.robot={0:1}
   coachQuizMark('robot',0,1)
   check(coachPlan().quick.length===1,'kısa tekrar')
   ui.quiz.robot[0]=0
   check(!coachPlan().quick.length,'kısa tekrar tamamlandı')
   historyList=[]
   ui.quizWrongAt={}
   ui.quiz={}
   for(const [k,ss] of Object.entries(tables)){
    const q=[...new Set(ss.flat())].map(c=>coachOptions(k,c)[0].x)
    historyList.push({k,q,id:time,status:'done',marks:q.map(()=>[false,true]),s:0,f:5,answers:q.map(()=>'')})
   }
   return {topics,minimum}
  })
  for(const width of [320,390,600,820,1060,1350]){
   await p.setViewportSize({width,height:850})
   const display=await p.evaluate(()=>{
    planner()
    if(document.documentElement.scrollWidth>innerWidth+1)throw Error('planner width '+innerWidth)
    coachView()
    main.querySelectorAll('details').forEach(el=>el.open=true)
    const overflow=document.documentElement.scrollWidth-innerWidth
    if(/undefined|NaN/.test(main.innerText))throw Error('invalid text')
    for(const c of ['FB.5.2.1','DE.5.3.H1.2','MAT.5.3.7','MD.1.1.10']){
     coachInfo(c)
     main.querySelector('details').open=true
     if(document.documentElement.scrollWidth>innerWidth+1)throw Error('width '+c)
    }
    return overflow
   })
   assert.ok(display<2,String(width)+' '+display)
  }
  assert.deepEqual(errors,[])
  console.log('PASS · Kişisel çalışma',result)
 }finally{await browser.close()}
})()
