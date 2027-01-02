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
  p.setDefaultTimeout(4500)
  await p.goto(base+'?sayfa=liman&senaryo=1&v='+Date.now(),{timeout:90000})
  await p.waitForSelector('#portGo')
  const check=await p.evaluate(()=>{
   const fail=(ok,msg)=>{if(!ok)throw Error(msg)}
   const valid=(u,v)=>Math.abs(u-v)<1e-7
   const apply=(a,op,b)=>({'+':a+b,'−':a-b,'×':a*b,'÷':a/b})[op]
   tables.mat.forEach((x,i)=>fail(x.join()===portRoutes[i+1].map(j=>portGames[j][0]).join(),'route '+i))
   fail(new Set(tables.mat.flat()).size===portGames.length,'coverage')
   for(let seed=0;seed<1000;seed++){
    const games=portGames.map((_,i)=>portRound(i,seed))
    const [lamp,sail,compass,safe,freight,fence,tile]=games
    fail(lamp.shapes.every((n,i)=>lamp.answer.includes(String(i))===(n<5)),'polygon')
    const [c,type]=sail.answer
    fail(sail.a>0&&sail.b>0&&+c>0&&sail.a+sail.b+Number(c)===180,'sum')
    const max=Math.max(sail.a,sail.b,+c)
    fail(type===sail.types[max<90?0:max>90?2:1],'angle')
    const {points,r,s,d,answer,names,types}=compass
    const crossings=points.filter(([x,y])=>valid(Math.hypot(x,y),r)&&valid(Math.hypot(x-d,y),s))
    fail(crossings.length===1&&crossings[0]===points[names.indexOf(answer[0])]&&answer[1]===types[new Set([r,s,d]).size-1],'intersection')
    fail(new Set(safe.blocks).size===6&&safe.answer.every(x=>safe.blocks.includes(x))&&+safe.answer.join('')===safe.n,'groups')
    const {l,h,j,answer:[u,v,w]}=freight
    fail(apply(apply(l,u,h),v,j)===+w&&Number.isInteger(+w)&&w>0,'cargo')
    const [a,b]=fence.answer.map(Number)
    fail(a<=12&&a>b&&b>0&&(a+b)*2===fence.perimeter&&a-b===fence.diff,'perimeter')
    const cells=Array.from({length:tile.w*tile.h},(_,i)=>i).filter(i=>i%tile.w>=tile.w-tile.lostW&&Math.floor(i/tile.w)>=tile.h-tile.lostH)
    fail(cells.length===+tile.answer[1]&&tile.w*tile.h===+tile.answer[0]&&cells.length>0&&cells.length<tile.w*tile.h,'tile')
    fail(games.every(q=>Number.isInteger(pearlQuestion(q)[1])&&pearlQuestion(q)[1]>=0),'bonus')
    fail(games.every((g,i)=>JSON.stringify(g)!==JSON.stringify(portRound(i,seed+1))),'repeated '+seed)
   }
   fail(mathReading(1001000001)==='bir milyar bir milyon bir','zero')
   fail(mathReading(1090100145)==='bir milyar doksan milyon yüz bin yüz kırk beş','reading')
   return portRoutes
  })
  for(let s=1;s<=5;s++){
   await p.click('[data-route="'+s+'"]')
   assert.equal(await p.locator('.portCards button').count(),new Set(check[s]).size)
  }
  await p.click('[data-route="0"]')
  await p.screenshot({path:'/tmp/port-main.png',fullPage:true})
  await p.click('#portGo')
  const tap=sel=>p.tap(sel)
  for(let id=0;id<7;id++){
   if(id===1){
    await p.reload({timeout:90000})
    await p.click('[data-route="0"]')
    await tap('#portGo')
   }
   const answer=await p.evaluate(id=>portRound(id,ui.port.trips[0].seed).answer,id)
   if(id===0){
    await tap('[data-shape="0"]')
    await tap('#portSolve [type=submit]')
    assert.ok(await p.isVisible('#portTip'))
    await tap('#portBack')
    await tap('#portGo')
    assert.equal(await p.getAttribute('[data-shape="0"]','aria-pressed'),'true')
    await tap('[data-shape="0"]')
    for(const a of answer)await tap('[data-shape="'+a+'"]')
   }
   if(id===3){
    await tap('[data-block]')
    await tap('[data-undo]')
    for(const a of answer)await tap('[data-block="'+a+'"]')
   }
   if(id===5){
    for(let j=0;j<2;j++){
     const diff=+answer[j]-(3-j)
     for(let i=0;i<Math.abs(diff);i++)await tap('[data-step="'+j+'"][data-change="'+Math.sign(diff)+'"]')
    }
   }
   if(![0,3,5].includes(id))for(const [j,val] of answer.entries()){
    const input=p.locator('[data-number="'+j+'"]')
    if(await input.count())await input.fill(val)
    else await tap('[data-index="'+j+'"][data-pick="'+val+'"]')
   }
   await p.screenshot({path:'/tmp/port-'+id+'.png',fullPage:true})
   await tap('#portSolve [type=submit]')
   await p.waitForSelector('#portNext')
   const bonus=await p.evaluate(id=>pearlQuestion(portRound(id,ui.port.trips[0].seed))[1],id)
   await p.fill('.pearlBox input',String(bonus))
   await tap('.pearlBox button')
   assert.ok(await p.isVisible('.pearlBox.complete'))
   if(id===2){
    await tap('#portBack')
    await tap('#portGo')
   }
   await tap('#portNext')
  }
  assert.match(await p.innerText('main'),/6 görevi ilk denemede/)
  assert.deepEqual(await p.evaluate(()=>familyReport().week.port),[[1,0],...Array(6).fill([1,1])])
  assert.equal(await p.evaluate(()=>historyList.length),0)
  await p.evaluate(()=>validateBackup(JSON.parse(JSON.stringify({format:'yk-profile-1',panel:ui,games:[null,null],exams:historyList}))))
  await tap('#portRestart')
  assert.equal(await p.evaluate(()=>ui.port.trips[0].results.length),0)
  await tap('#portBack')
  await tap('[data-sail="8"]')
  await tap('#portHint')
  await tap('#portSee')
  assert.match(await p.innerText('#portTip'),/Şimdi sen/)
  for(const width of [360,768]){
   await p.setViewportSize({width,height:840})
   await p.evaluate(()=>{readingMode='dark';readingSize=130;applyAppearance();mathPort()})
   await p.screenshot({path:'/tmp/port-dark-'+width+'.png',fullPage:true})
   for(let i=6;i<13;i++){
    await tap('[data-sail="'+i+'"]')
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+' / '+i)
    await tap('#portBack')
   }
  }
  assert.deepEqual(errors,[])
  console.log('PASS · 5 scenarios, 7000 tasks, 7 touch games, resume, parent summary, backup and dark mode')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
