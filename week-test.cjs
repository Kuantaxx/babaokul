const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.argv[2]||__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({offline:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  p.setDefaultTimeout(4500)
  await p.goto(url)
  const widths=async()=>{
   for(const width of [320,390,700,820,980,1120,1280,1440]){
    await p.setViewportSize({width,height:890})
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'width '+width)
   }
  }
  await p.evaluate(()=>{
   ui.dates=Object.fromEntries(mine().map(k=>[k,'']))
   ui.dates.mat=coachPlus(today(),4)
   ui.activity=[{day:today(),title:'Model',solo:true},{day:today(),title:'Hücre',solo:false},{day:coachPlus(today(),-8),title:'Eski kayıt',solo:false}]
   ui.plan=[{date:today(),id:1,k:'tur',kind:'quick',minutes:'10',note:'Kısa tekrar yap',done:true}]
   ui.applyLog={3:{solved:1,solo:0,supportAt:Date.now()-86400000}}
   persist()
   familyView()
  })
  assert.deepEqual(await p.locator('.wkMetrics b').allInnerTexts(),['0 / 0','0 / 0','1 / 2','1 / 1'])
  await widths()
  await p.locator('.wkFocus').first().selectOption('0')
  await p.locator('.wkFocus').last().selectOption('1')
  await p.locator('.wkNotes textarea').first().fill('Bir örnek <3')
  await p.click('#wkPrev')
  assert.equal(await p.locator('.wkNotes textarea').first().inputValue(),'')
  await p.click('#wkNext')
  await p.evaluate(()=>{window.print=()=>{}})
  await p.click('#wkPrint')
  assert.match(await p.textContent('#paper'),/Bir örnek <3/)
  await p.reload()
  await p.evaluate(()=>weekView())
  await widths()
  assert.equal(await p.evaluate(()=>weekDraft().days[0].reserved),15)
  assert.equal(await p.evaluate(()=>weekSuggest().filter(t=>t.kind==='family').length),2)
  await p.selectOption('#wk0','0')
  assert.match(await p.textContent('#wkWarning'),/15 dk fazla/)
  await p.selectOption('#wk2','10')
  assert.ok(await p.evaluate(()=>weekDraft().days.every(d=>d.used<=Math.max(d.limit,d.reserved))))
  const selected=await p.evaluate(()=>weekSuggest().length)
  await p.click('#wkAdd')
  await p.reload()
  assert.equal(await p.evaluate(()=>ui.plan.length),selected+1)
  assert.equal(await p.evaluate(()=>weekSuggest().length),0)
  assert.equal(await p.evaluate(()=>weekDraft().days[0].limit),0)
  assert.equal(await p.evaluate(()=>weekDraft(today(),Array(7).fill(0)).proposed.length),0)
  assert.deepEqual(errors,[])
  console.log('PASS · 8 genişlik · veli notları · yazdırma · günlük limit · aile ve kontrol görevleri')
 }finally{await browser.close()}
})()
