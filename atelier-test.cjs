const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({offline:true,viewport:{width:390,height:920}})
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  p.setDefaultTimeout(5000)
  const click=k=>p.locator('[data-act="'+k+'"]:visible').first().click()
  await p.goto(url)
  for(const k of ['geo','map']){
   await click('learn')
   await click('atolye:'+k)
   for(const width of [320,390,630,780,900,1010,1440]){
    await p.setViewportSize({width,height:920})
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),k+' '+width)
   }
   for(let i=0;i<6;i++){
    if(!i)await p.click('.atControls summary')
    if(k==='geo'){
     const pair=[[6,6],[5,5],[5,4],[3,3],[2,2],[8,1]][i]
     await p.locator('.atRadius input').evaluateAll((els,values)=>els.forEach((el,j)=>{el.value=values[j];el.dispatchEvent(new Event('input'))}),pair)
     if(i===0)await p.click('.atFlip')
    }else{
     const path=['00','223','10','323','110','202'][i]
     for(const dir of path)await p.click('[data-step="'+dir+'"]')
    }
    await p.click('.atCheck')
    assert.equal(await p.evaluate(k=>ui.atolye[k].done,k),i+1)
    if(i<5)await p.click('.atCheck')
   }
  }
  await p.reload()
  await click('stats')
  assert.equal(await p.locator('main [data-act^="atolye:"]').count(),2)
  assert.equal(await p.evaluate(()=>ui.activity.length),12)
  assert.deepEqual(errors,[])
  console.log('PASS · 6 geometri · 6 harita · 7 genişlik')
 }finally{await browser.close()}
})()
