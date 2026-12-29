const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await browser.newPage({viewport:{width:1430,height:1000},offline:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('request',r=>{if(r.url().startsWith('http'))errors.push(r.url())})
  p.setDefaultTimeout(6500)
  const click=s=>p.locator(s+':visible').first().click()
  const run=async i=>{
   const keys=i===3?[1,0,2,1,0]:[2,1,0,1,2]
   for(const [n,key] of keys.entries()){
    if(!n){
     if(i===3)await click('[data-choice="0"]')
     else await click('.sciTask summary')
    }
    await click('[data-choice="'+key+'"]')
    await click('#labShow')
    if(i===3)assert.equal(await p.inputValue('.partSelect'),['membrane','chloro','mito','vacuole','wall'][n])
    else assert.equal(await p.inputValue('#moonTime'),String([200,400,600,300,800][n]))
    if(n!==4)await click('#labNext')
   }
   assert.deepEqual(await p.evaluate(i=>[ui.labLog[i],ui.applyLog[i].solved,ui.applyLog[i].solo],i),[5,5,4])
  }
  const sizes=async()=>{
   for(const width of [320,360,390,540,720,800,900,1024,1180,1430]){
    await p.setViewportSize({width,height:1000})
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+width)
    const bounds=await p.evaluate(()=>Array.from(document.querySelectorAll('.labTabs button,.cellPointer b,.phaseStrip button,.moonRead')).every(el=>{
     const r=el.getBoundingClientRect()
     return r.x>=0&&r.right<=innerWidth+1&&el.scrollWidth<=el.clientWidth+1
    }))
    assert.ok(bounds,'control overflow '+width)
   }
  }
  await p.goto(url)
  await click('[data-act="learn"]')
  await click('[data-act="lab:3"]')
  assert.equal(await p.locator('.fixedCell').count(),0)
  await sizes()
  const pos=()=>p.locator('.cellPointer').evaluate(el=>el.style.left)
  const original=await pos()
  const frame=await p.locator('#cutaway').boundingBox()
  await p.mouse.move(frame.x+200,frame.y+200)
  await p.mouse.down()
  await p.mouse.move(frame.x+280,frame.y+180,{steps:5})
  await p.mouse.up()
  await p.waitForFunction(old=>document.querySelector('.cellPointer').style.left!==old,original)
  await click('[data-scope="home"]')
  assert.equal(await pos(),original)
  await click('[data-scope="in"]')
  assert.notEqual(await pos(),original)
  await click('[data-scope="home"]')
  for(const id of [0,1]){
   await click('[data-plant="'+id+'"]')
   const parts=await p.locator('[data-part-id]').all()
   assert.equal(parts.length,10)
   for(const part of parts){
    await part.click()
    assert.equal(await part.innerText(),await p.innerText('.partNote h3'))
   }
  }
  await click('[data-part-id="vacuole"]')
  const target=await p.locator('.cellPointer').boundingBox()
  await click('[data-part-id="nucleus"]')
  await p.mouse.click(target.x+target.width/2,target.y+target.height/2)
  assert.equal(await p.inputValue('.partSelect'),'vacuole')
  await run(3)
  await click('[data-lab="4"]')
  await p.waitForFunction(()=>document.querySelector('#moonDay').textContent)
  await sizes()
  for(let i=0;i<8;i++){
   await click('[data-phase="'+i+'"]')
   const check=await p.evaluate(i=>{
    const lit=(c,x,y)=>document.querySelector(c).getContext('2d').getImageData(x,y,1,1).data[1]>80
    const a=Math.PI*i/4,x=550-242*Math.cos(a),y=352+242*Math.sin(a)
    return [Number(document.querySelector('#moonTime').value),lit('#nearSide',330,352),lit('#nearSide',630,352),lit('#orbitMap',x-17,y),lit('#orbitMap',x+17,y),document.querySelector('.moonRead span').innerText]
   },i)
   const percent=['0','14,6','50','85,4','100','85,4','50','14,6'][i]
   assert.deepEqual(check,[i*100,i>=3&&i<=6,i>=2&&i<=5,true,false,'%'+percent+' aydınlık'],'phase '+i+' '+check)
  }
  await click('.moonReset')
  await click('.moonPlay')
  await p.waitForFunction(()=>+document.querySelector('#moonTime').value>2)
  await click('.moonPlay')
  const at=await p.inputValue('#moonTime')
  await p.waitForTimeout(150)
  assert.equal(await p.inputValue('#moonTime'),at)
  const r=await p.locator('#orbitMap').boundingBox()
  await p.mouse.move(r.x+154*r.width/480,r.y+r.height/2)
  await p.mouse.down()
  await p.mouse.move(r.x+275*r.width/480,r.y+297*r.height/352,{steps:8})
  await p.mouse.up()
  assert.equal(await p.inputValue('#moonTime'),'200')
  await run(4)
  await click('.moonPlay')
  await click('[data-lab="0"]')
  assert.equal(await p.evaluate(()=>releaseScience),null)
  await p.reload()
  assert.deepEqual(await p.evaluate(()=>coachPlan(coachPlus(today(),1)).due.filter(t=>t.next).map(t=>t.code).sort()),['FB.5.1.3','FB.5.3.1'])
  await p.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl2'?null:get.call(this,type,...args)}
  })
  await p.reload()
  await p.setViewportSize({width:360,height:780})
  await p.evaluate(()=>labView(3))
  await p.waitForSelector('.fixedCell')
  for(const id of [0,1]){
   await click('[data-plant="'+id+'"]')
   assert.ok(await p.locator('#cutaway').evaluate(async el=>{
    const img=new Image()
    img.src=el.style.backgroundImage.split('"')[1]
    await img.decode()
    return img.naturalWidth>900
   }))
   await p.selectOption('.partSelect','membrane')
   assert.equal(await p.innerText('.partNote h3'),'Hücre zarı')
  }
  assert.deepEqual(errors,[])
  console.log('PASS · 2 hücre · 8 evre · 10 görev · 10 genişlik · çevrimdışı · kişisel plan · WebGL kapalı')
 }finally{await browser.close()}
})()
