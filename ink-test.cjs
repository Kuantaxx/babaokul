const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage({viewport:{width:820,height:1120},isMobile:true,hasTouch:true,offline:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(4200)
 const act=k=>p.locator('[data-act="'+k+'"]:visible').first().click()
 const tool=k=>p.click('[data-ink="'+k+'"]')
 const count=()=>p.locator('.inkLayer path').count()
 const cdp=await p.context().newCDPSession(p)
 async function stroke(points,type='pen'){
  const box=await p.locator('.inkLayer').boundingBox(),scale=box.width/720
  const coords=points.map(([x,y])=>({x:box.x+x*scale,y:box.y+y*scale}))
  for(const [i,pos] of [...coords,coords.at(-1)].entries()){
   const up=i===points.length
   const event=i===0?'mousePressed':up?'mouseReleased':'mouseMoved'
   await cdp.send('Input.dispatchMouseEvent',{type:event,...pos,pointerType:type,button:'left',buttons:up?0:1,clickCount:1})
  }
 }
 await p.goto(url)
 await act('choose:mat');await act('penBegin');await act('typeMode')
 await p.locator('main textarea').first().fill('İkizkenar üçgen')
 await act('handMode')
 await p.evaluate(()=>document.fonts.ready)
 await tool('marker')
 await stroke([[123,164],[185,164],[248,164]])
 assert.equal(await p.evaluate(()=>hasWrittenInk(current,0)),false)
 await tool('line')
 const [a,b,c]=await p.evaluate(()=>{
  const el=document.querySelector('.inkLayer').getBoundingClientRect()
  return ['A','B','C'].map(k=>{
   const r=document.querySelector('[data-point="'+k+'"]').getBoundingClientRect()
   return [(r.x+r.width/2-el.x)*720/el.width,(r.y+r.height/2-el.y)*720/el.width]
  })
 })
 for(const edge of [[a,b],[b,c],[c,a]])await stroke(edge)
 assert.equal(await count(),4)
 await tool('pen')
 await tool('color')
 await p.click('[data-swatch="3"]')
 await p.click('[data-width="0"]')
 await tool('color')
 const y=await p.evaluate(()=>{
  const r=document.querySelector('.inkLayer').getBoundingClientRect()
  return (document.querySelector('.writing').getBoundingClientRect().top-r.y)*720/r.width+24
 })
 for(const shape of [[[0,24],[8,0],[16,24]],[[4,15],[13,15]],[[24,0],[24,24],[40,24],[40,13],[24,13],[38,13],[38,0],[24,0]],[[52,9],[68,9]],[[52,16],[68,16]],[[85,12],[79,9],[79,1],[87,0],[91,4],[91,10],[78,16],[80,24],[88,25],[93,19],[84,11]],[[125,12],[119,10],[114,15],[115,22],[124,22]],[[129,22],[130,11],[130,22],[133,10],[137,10],[137,22],[141,11],[146,9],[147,22]]]){
  await stroke(shape.map(([x,v])=>[65+x,y+v]))
 }
 assert.equal(await count(),12)
 if(process.env.PREVIEW)await p.screenshot({path:__dirname+'/Tablet-Kalem.png'})
 await tool('erase')
 await stroke([[147,y+6]])
 assert.equal(await count(),11)
 await tool('undo');assert.equal(await count(),12)
 await tool('redo');assert.equal(await count(),11)
 await tool('undo')
 await tool('settings')
 await p.selectOption('.inkRule','0')
 await tool('clear')
 await act('close')
 assert.equal(await count(),12)
 await tool('settings');await tool('clear');await p.click('#eraseSheet')
 assert.equal(await count(),0)
 await tool('undo')
 assert.equal(await count(),12)
 await tool('pen')
 await p.waitForTimeout(510) // Ignore incidental palm contact immediately after a pen lift.
 await p.touchscreen.tap(100,260)
 assert.equal(await count(),13)
 await tool('settings');await tool('stylus');await tool('settings')
 await p.touchscreen.tap(150,250)
 assert.equal(await count(),13)
 await stroke([[150,128],[160,132]])
 assert.equal(await count(),14)
 await tool('plus');await tool('plus')
 await tool('extend')
 await tool('fit')
 const first=await p.evaluate(()=>current.ink[0])
 assert.equal(first.extra,1);assert.equal(first.paper,0)
 assert.equal(first.lines[6][1],3)
 await p.click('.inkNext')
 assert.equal(await count(),0)
 await stroke([[88,100],[126,134]],'mouse')
 await p.click('.inkPrev')
 assert.equal(await count(),14)
 await tool('undo');assert.equal(await count(),13)
 await tool('redo');assert.equal(await count(),14)
 await act('typeMode')
 assert.equal(await p.locator('main textarea').first().inputValue(),'İkizkenar üçgen')
 await act('handMode')
 await p.reload();await act('open:0')
 assert.equal(await count(),14)
 assert.deepEqual(await p.evaluate(()=>current.ink[0]),first)
 for(const width of [320,390,430,600,719,720,768,795,820,960,1024,1194,1366]){
  await p.setViewportSize({width,height:860})
  const bad=await p.evaluate(()=>['.inkDesk','.inkTop','.inkTools','.inkFoot'].filter(k=>{const x=document.querySelector(k);return x.scrollWidth>x.clientWidth+1}))
  assert.deepEqual(bad,[],'overflow '+width+' '+bad)
 }
 await p.setViewportSize({width:820,height:1120})
 await tool('settings');await act('finish')
 assert.match(await p.innerText('dialog'),/6 soruda boş.*Kalemle veya cetvelle/)
 await act('review')
 assert.equal(await count(),15)
 assert.equal(await p.locator('.review').first().locator('.inkPaper').isVisible(),true)
 await act('complete');await act('done')
 await p.locator('details.panel summary').first().click()
 assert.equal(await count(),15)
 assert.ok(await p.evaluate(()=>{
  const data=JSON.parse(JSON.stringify({format:'yk-profile-1',panel:ui,exams:historyList,games:[null,null]}))
  validateBackup(data)
  data.exams[0].ink[0].lines[0][1]=500
  try{validateBackup(data);return false}catch{return true}
 }))
 assert.deepEqual(errors,[])
 console.log('PASS · tablet · kalem, dokunma, fare · 13 genişlik · el yazısı, klavye, yeniden açma, puanlama ve yedek')
 }finally{await browser.close()}
})()
