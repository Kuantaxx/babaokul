const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=process.env.LIVE?'https://kuantaxx.github.io/babaokul/?check='+Date.now():require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({viewport:{width:768,height:1024},hasTouch:true,isMobile:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const tap=act=>p.locator('[data-act="'+act+'"]:visible').first().tap()
  p.setDefaultTimeout(5500)
  await p.goto(url,{timeout:60000})
  await p.evaluate(()=>document.fonts.ready)
  const assets=await p.evaluate(async()=>{
   const size=async css=>{
    const image=new Image()
    image.src=css.backgroundImage.split('"')[1]
    await image.decode()
    return image.naturalWidth
   }
   return Promise.all([size(getComputedStyle(document.querySelector('.flight'),'::before')),size(getComputedStyle(document.querySelector('.activityArt')))])
  })
  assert.ok(assets[0]>=1400&&assets[1]>=500)
  assert.equal(await p.locator('.homeActivities button').count(),4)
  for(const mode of ['light','dark']){
   await p.emulateMedia({colorScheme:mode,reducedMotion:'reduce'})
   await p.waitForFunction(v=>document.documentElement.dataset.mode===v,mode)
   for(const w of [320,375,430,600,650,768,820,941,1024,1060,1194,1440]){
    await p.setViewportSize({width:w,height:w===768?1024:844})
    const result=await p.evaluate(()=>{
     const list=[...document.querySelectorAll('.flight button,.homeActivity,.homeTools button,.side .familyEntry')]
     return [document.body.scrollWidth<=innerWidth+1, list.length, list.every(el=>el.clientHeight>=44&&el.scrollWidth<=el.clientWidth+1),list.at(-1).getBoundingClientRect().top<innerHeight]
    })
    assert.deepEqual(result,[true,8,true,true],mode+' '+w+' '+result)
    if(process.env.PREVIEW&&[768,375].includes(w))await p.screenshot({path:'/tmp/yk-new-'+mode+w+'.png'})
   }
  }
  await p.setViewportSize({width:768,height:1024})
  await tap('learn:games')
  assert.ok(await p.evaluate(()=>document.activeElement.id==='gamesHeading'&&document.querySelector('.gameShelf').getBoundingClientRect().top<innerHeight))
  await tap('home')
  await tap('testList')
  assert.equal(await p.locator('.mcList button').count(),33)
  await tap('home')
  await tap('dailyFive')
  const snapshot=()=>p.evaluate(()=>[current.id,current.q,current.answers])
  await tap('pick:1')
  const saved=await snapshot()
  await tap('home')
  assert.match(await p.innerText('.dailyStar'),/1 \/ 5/)
  await p.reload()
  await p.tap('.flight button')
  assert.deepEqual(await snapshot(),saved)
  await p.evaluate(()=>{
   ui.nick='Deneme Öğrencisi'
   historyList=[]
   ui.dates=Object.fromEntries(keys.map(k=>[k,'']))
   home()
  })
  assert.match(await p.innerText('.flight h1'),/Deneme Öğrencisi/)
  await p.tap('.flight button')
  assert.equal(await p.evaluate(()=>page),'catalog')
  assert.deepEqual(errors,[])
  console.log('PASS · home art, 12 widths in both themes, games, tests, daily resume, no upcoming exams')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
