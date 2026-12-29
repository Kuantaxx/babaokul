const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce',offline:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,130))})
  p.setDefaultTimeout(4000)
  const click=act=>p.locator('[data-act="'+act+'"]:visible').first().click()
  const slider=n=>p.locator('#labRange').evaluate((el,n)=>{el.value=n;el.dispatchEvent(new Event('input'))},n)
  await p.goto(url)
  await click('choose:masal')
  assert.equal(await p.locator('[data-act^="scenario:"]').count(),3)
  await click('work:masal')
  await p.fill('#workNote','Bir varmış bir yokmuş.')
  await click('choose:masal')
  await click('begin')
  await click('go:1')
  await click('zoom')
  assert.equal(await p.locator('dialog[open] svg.taleArt').count(),1)
  await p.keyboard.press('Escape')
  await p.fill('#part1','Yıldızlar dağları aydınlatmış.')
  await p.reload()
  await click('choose:masal')
  await click('open:0')
  assert.match(await p.inputValue('#part1'),/Yıldızlar/)
  await click('home')
  await click('lab')
  await p.click('#labCheck')
  assert.equal(await p.locator('#labNext').count(),0)
  for(const [cap,force] of [[20,14],[40,12],[20,18],[40,32]]){
   await p.click('[data-cap="'+cap+'"]')
   await slider(force)
   await p.click('#labCheck')
   await p.click('#labNext')
  }
  await p.click('[data-lab="1"]')
  for(const n of [18,24,6,36]){
   await slider(n)
   await p.click('#labCheck')
   await p.click('#labNext')
  }
  await p.click('#labRun')
  await p.waitForSelector('#labRun:enabled')
  assert.match(await p.innerText('#labResult'),/2,45/)
  await p.click('[data-lab="2"]')
  for(const n of [0,2,1]){
   await p.click('[data-guess="'+n+'"]')
   await p.click('#labNext')
  }
  await slider(4)
  await p.click('#labRun')
  await p.waitForSelector('#labRun:enabled')
  assert.match(await p.innerText('#labResult'),/8 m.*4 m.*2 m/)
  const answers=[[[3,21],[4,16],[5,25]],[[9,15],[15,25],[21,35]],[['C','B'],['B','A'],['B','C']]]
  for(const [i,rows] of answers.entries()){
   await p.click('[data-lab="'+i+'"]')
   await p.click('#labApply')
   for(const [j,values] of rows.entries()){
    if(j===1)await p.click('#applyForm summary')
    for(const [n,v] of values.entries()){
     const field=p.locator('.applyFields input,.applyFields select').nth(n)
     if(i===2)await field.selectOption(v)
     else await field.fill(String(v))
    }
    if(j===2){
     const field=p.locator('.applyFields input,.applyFields select').first()
     if(i===2)await field.selectOption('A')
     else await field.fill('0')
     await p.click('#applyForm button')
     assert.match(await p.innerText('#applyForm [role=status]'),/yeniden kontrol/)
     if(i===2)await field.selectOption(values[0])
     else await field.fill(String(values[0]))
    }
    await p.click('#applyForm button')
    assert.match(await p.innerText('#applyForm'),/İkisi de doğru/)
    if(j<2)await p.click('#applyForm button')
   }
   await p.keyboard.press('Escape')
  }
  await p.reload()
  await click('stats')
  assert.deepEqual(await p.evaluate(()=>Object.values(ui.applyLog).map(x=>[x.solved,x.solo])),[[3,1],[3,1],[3,1]])
  assert.deepEqual(await p.evaluate(()=>Object.values(ui.labLog)),[4,4,3])
  await click('learn')
  for(const k of await p.evaluate(()=>Object.keys(studyRoutes))){
   await click('method:'+k)
   assert.equal(await p.locator('dialog[open] details').count(),2)
   await p.keyboard.press('Escape')
  }
  for(const mode of ['mat','tur']){
   await click('game:'+mode)
   await p.click('[data-hint]')
   await p.click('[data-pick="0"]')
   if(mode==='tur')await p.click('[data-pick="0"]')
   else{
    const [x,y]=(await p.innerText('.gmTask')).match(/\d+/g).map(Number)
    await p.fill('.gmInput input',String(x+y))
    await p.click('.gmInput button')
   }
   await p.click('[data-next]')
   await p.reload()
   await click('stats')
   await click('game:'+mode)
   assert.match(await p.innerText('.gmHeading'),/1 \/ 5/)
   await click('learn')
  }
  await click('home');await click('choose:fen')
  await click('begin')
  await click('finish')
  await click('review')
  await click('complete')
  await click('done')
  await click('lab:1')
  assert.equal(await p.getAttribute('[data-lab="1"]','aria-pressed'),'true')
  for(const width of [320,350,390,600,601,750,820,940,1010,1280,1440]){
   await p.setViewportSize({width,height:820})
   const overflow=await p.evaluate(()=>{
    const issues=[]
    function check(){
     if(document.documentElement.scrollWidth>innerWidth+1||/undefined|NaN/.test(main.innerText))issues.push(page)
    }
    learnView();check()
    for(let i=0;i<3;i++){labView(i);check()}
    for(const m of ['mat','tur']){gameView(m);check()}
    stats();check()
    return issues
   })
   assert.deepEqual(overflow,[],String(width)+' '+overflow)
  }
  assert.deepEqual(errors,[])
  console.log('PASS · Çevrimdışı · 11 görev · 2 oyun · 9 ipucu · Masal · 11 genişlik')
 }finally{await browser.close()}
})()
