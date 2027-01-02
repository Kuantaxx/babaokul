const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:768,height:1024}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(5000)
  await page.goto(pathToFileURL(process.env.GAME_BUILD||__dirname+'/index.html').href)
  await page.evaluate(()=>adventure())
  const button=key=>page.locator('[data-adv="'+key+'"]')
  const tap=key=>button(key).tap()
  const fit=async()=>{
   const bad=await page.evaluate(()=>[...document.querySelectorAll('.adv,.adv button,.advStage,.advRoom,.advBanner')].filter(el=>el.scrollWidth>el.clientWidth+2||el.matches('button')&&el.offsetHeight<44).map(el=>[el.className,el.dataset.adv,el.scrollWidth,el.clientWidth,el.offsetHeight]))
   assert.deepEqual(bad,[])
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true)
  }
  for(const mode of ['light','dark']){
   await page.emulateMedia({colorScheme:mode,reducedMotion:'reduce'})
   await page.waitForFunction(mode=>document.documentElement.dataset.mode===mode,mode)
   for(const width of [320,375,620,768,1024,1366]){
    await page.setViewportSize({width,height:920})
    await fit()
    if(process.env.PREVIEW&&width===768)await page.screenshot({path:'/tmp/yk-adv-'+mode+'.png',fullPage:true})
   }
  }
  assert.equal(await page.locator('.advShelf [data-adv]').count(),12)
  await page.setViewportSize({width:320,height:842})
  await tap('edit')
  await page.locator('#advName').fill('Mavi & Yıldız')
  await page.locator('.adv form button').tap()
  assert.equal(await page.evaluate(()=>catName()),'Mavi & Yıldız')
  assert.ok(await button('decor-0-1').isDisabled())
  await fit()
  await tap('home')
  for(let i=0;i<12;i++){
   await tap('game-'+i)
   await fit()
   await tap('hint')
   assert.ok((await page.locator('.advReply [role=status]').innerText()).length>8)
   const result=await page.evaluate(()=>{
    const sizes=[]
    let retries=0
    for(let n=0;n<110;n++){
     if(document.querySelector('.advPrize'))return {sizes,retries}
     const next=document.querySelector('[data-adv=next]')
     if(next){next.click();continue}
     const available=[...document.querySelectorAll('.advGrid button:enabled')]
     if(!available.length)throw Error('No moves left')
     const used=document.querySelectorAll('.advGrid button:disabled').length
     for(const b of available){
      const el=document.querySelector('[data-adv="'+b.dataset.adv+'"]')
      el.click()
      if(document.querySelector('[data-adv=next]')||document.querySelectorAll('.advGrid button:disabled').length>used)break
      retries++
      if(!document.querySelector('.advReply').textContent.includes('Tekrar dene'))throw Error('No retry')
     }
     if(document.documentElement.scrollWidth>innerWidth+1)sizes.push(document.querySelector('.advPrompt').textContent)
    }
    throw Error('Round failed')
   })
   assert.deepEqual(result.sizes,[])
   assert.equal(await page.evaluate(i=>ui.adventure.wins[i],i),1)
   await fit()
   await tap('home')
  }
  assert.equal(await page.evaluate(()=>historyList.length),0)
  await tap('edit')
  for(const key of ['decor-0-2','decor-1-2','decor-2-2'])await tap(key)
  await page.reload()
  await page.evaluate(()=>adventure())
  assert.deepEqual(await page.evaluate(()=>ui.adventure.decor),[2,2,2])
  assert.equal(await page.evaluate(()=>catName()),'Mavi & Yıldız')
  assert.equal(await page.locator('.advWon').count(),12)
  assert.deepEqual(errors,[])
  console.log('PASS · 12 oyun, yeniden deneme, oda düzeni, kalıcı ödüller ve iki tema')
 }finally{await browser.close()}
})()
