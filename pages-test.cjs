const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=process.env.LIVE?'https://kuantaxx.github.io/babaokul/?check='+Date.now():require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:768,height:1024},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
  p.setDefaultTimeout(6500)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(url,{timeout:60000})
  await p.evaluate(()=>document.fonts.ready)
  const tap=k=>p.locator('[data-act="'+k+'"]:visible').first().tap()
  await tap('testList')
  await p.fill('#findTest','ingilizce')
  assert.equal(await p.locator('.mcList button:visible').count(),1)
  await p.fill('#findTest','xyzxyz')
  assert.ok(await p.isVisible('#noTest'))
  await p.fill('#findTest','siyer')
  await tap('testHub:pey')
  assert.match(await p.innerText('.mcHub h1'),/Siyer/)
  await tap('guide')
  await p.locator('.guideBook>details').filter({hasText:'Tablet kalemiyle çözme'}).locator('summary').first().tap()
  assert.ok(await p.locator('.guideBook>details[open]').count()>=2)
  assert.equal(await p.evaluate(async()=>{
   const image=new Image()
   image.src=getComputedStyle(document.querySelector('.clubPortrait')).backgroundImage.split('"')[1]
   await image.decode()
   return image.naturalWidth===image.naturalHeight
  }),true)
  for(const mode of ['light','dark']){
   await p.emulateMedia({colorScheme:mode})
   await p.waitForFunction(v=>document.documentElement.dataset.mode===v,mode)
   for(const width of [320,375,430,600,601,768,820,1024,1440]){
    await p.setViewportSize({width,height:900})
    const issues=await p.evaluate(()=>{
     const out=[]
     const check=(draw,tag)=>{
      draw()
      const name=tag||page
      if(document.documentElement.scrollWidth>innerWidth+1)out.push(name+' overflow')
      if(/\b(?:750|330|420|788|790)\s*(?:soru|test|özgün|açık|\/)|33 ders|\d+ senaryo · \d+ deneme/i.test(main.innerText))out.push(name+' catalog totals')
      for(const head of main.querySelectorAll('.clubHead')){
       const art=head.querySelector('.clubPortrait').getBoundingClientRect()
       const frame=head.getBoundingClientRect()
       if(art.width<50||art.top<frame.top-1||art.bottom>frame.bottom+1)out.push(name+' clipped')
       for(const node of head.querySelectorAll('h1,p,button')){
        const rect=node.getBoundingClientRect()
        if(rect.right>art.left+1&&rect.bottom>art.top+1&&rect.top<art.bottom-1)out.push(name+' overlap '+node.tagName)
       }
      }
     }
     for(const view of [home,catalog,planner,stats,mistakes,coachView,guide,weekView,familyView,learnView,journalView])check(view)
     check(()=>choiceCatalog(),'tests')
     check(()=>choiceHub('mat'),'hub')
     check(()=>practiceBuilder(),'builder')
     check(()=>inspectionView(),'inspection')
     check(()=>listenView('eng'),'listen')
     check(()=>storyView('tale'),'story')
     check(()=>study('bil'),'study')
     check(()=>workView('bil'),'work')
     return out
    })
    assert.deepEqual(issues,[],mode+' '+width+' '+issues.join(', '))
   }
  }
  assert.deepEqual(errors,[])
  console.log('PASS · responsive headings, themes, work areas, copy, test search, guide and offline sprites')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
