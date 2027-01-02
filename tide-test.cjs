const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({viewport:{width:768,height:1024},hasTouch:true,isMobile:true})
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
  const base=process.env.LIVE?'https://kuantaxx.github.io/babaokul/':pathToFileURL(__dirname+'/index.html').href
  p.setDefaultTimeout(4000)
  await p.goto(base+'?sayfa=liman&v='+Date.now(),{timeout:90000})
  await p.waitForSelector('#portGo')
  const tap=s=>p.tap(s)
  await tap('[data-act="tide:0"]')
  await p.evaluate(()=>{
   const check=(v,x)=>{if(!v)throw Error(x)}
   for(let seed=0;seed<500;seed++){
    const [poly,flag,ring,coins,boat,piers,area]=tideGames.map((_,i)=>tideRound(i+7,seed))
    check(+poly.answer[1]===poly.count-3&&poly.count>poly.corner.charCodeAt(0)-65,'diagonal')
    check(flag.clean.reduce((x,y)=>x+y,0)===180&&flag.clean[flag.broken]===+flag.answer[0],'angle')
    check(+ring.answer[0]===(ring.d>ring.r+ring.s?0:ring.d===ring.r+ring.s?1:2)&&ring.d>Math.abs(ring.r-ring.s),'circles')
    check(coins.answer[0]!=='0'&&coins.blocks.slice().sort().join()===coins.answer.slice().sort().join()&&new Set(coins.blocks).size===7,'digits')
    check(+boat.answer[0]===Math.ceil(boat.pass/boat.cap)&&+boat.answer[1]===boat.cap-boat.pass%boat.cap,'capacity')
    const perimeter=piers.options.map(([a,b])=>2*(a+b))
    check(piers.answer.length===2&&perimeter[piers.answer[0]]===perimeter[piers.answer[1]]&&new Set(perimeter).size===3,'pier')
    check(+area.answer[1]===(area.w*area.h-area.a*area.b)*area.cost,'cost')
   }
  })
  await p.screenshot({path:'/tmp/tide-main.png',fullPage:true})
  await tap('#portGo')
  for(let i=7;i<=13;i++){
   const ans=await p.evaluate(i=>tideRound(i,ui.tide.trips[0].seed).answer,i)
   for(const [j,val] of ans.entries()){
    if(i===7){
     for(let s=j===0?3:0;s<+val;s++)await tap('[data-step="'+j+'"][data-change="1"]')
    }else if(i===10)await tap('[data-block="'+val+'"]')
    else if(i===12)await tap('[data-shape="'+val+'"]')
    else if(await p.locator('[data-number="'+j+'"]').count())await p.fill('[data-number="'+j+'"]',val)
    else await tap('[data-index="'+j+'"][data-pick="'+val+'"]')
   }
   if(i===10){await tap('#portBack');await tap('#portGo')}
   await p.screenshot({path:'/tmp/tide-'+i+'.png',fullPage:true})
   await tap('#portSolve [type=submit]')
   await tap('#portNext')
  }
  assert.match(await p.innerText('main'),/7 görevi ilk denemede/)
  assert.equal(await p.evaluate(()=>familyReport().week.tide.reduce((n,row)=>n+row[0],0)),7)
  await tap('#portBack')
  await p.setViewportSize({width:360,height:820})
  await p.evaluate(()=>{readingMode='dark';readingSize=130;applyAppearance()})
  for(let i=6;i<13;i++){
   await tap('[data-sail="'+i+'"]')
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),i)
   await tap('#portBack')
  }
  assert.deepEqual(errors,[])
  console.log('PASS · treasure games, tablet and phone, 3500 generated tasks')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
