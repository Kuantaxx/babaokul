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
  p.setDefaultTimeout(5000)
  await p.goto(base+'?sayfa=us&v='+Date.now(),{timeout:90000})
  const tap=s=>p.tap(s)
  await p.waitForSelector('#portGo')
  await p.evaluate(()=>{
   const ok=(v,n)=>{if(!v)throw Error(n)}
   tables.fen.forEach((x,i)=>ok(x.join()===baseRoutes[i+1].map(j=>baseGames[j][0]).join(),'route'))
   for(let i=0;i<500;i++){
    const [spin,phase,orbit,spring,mass,track,cell,life]=baseGames.map((_,j)=>baseRound(j,i))
    ok(+spin.answer[0]===spin.turn&&spin.answer[1]==='Eşit','spin')
    ok(phase.to===(phase.from+phase.delay*2)%8&&phase.names.includes(phase.answer[0])&&new Set(phase.cards).size===4&&phase.cards.includes(phase.to),'phase')
    ok(orbit.answer.slice(0,3).join('')===(orbit.large?'201':'102'),'order')
    const gauges=spring.gauges
    ok(gauges.every((g,j)=>g.div>g.pos&&g.pos>0&&+spring.answer[j]===g.step*g.pos),'meter')
    ok(gauges['AB'.indexOf(spring.answer[2])]===gauges.filter(g=>g.div*g.step>=spring.target).sort((a,b)=>a.step-b.step)[0],'range')
    ok(mass.weight[1]*6===mass.weight[0]&&+mass.answer[0]===mass.mass&&+mass.answer[1]===mass.weight[mass.dest],'weight')
    const values=track.answer.slice(0,3).map(j=>track.values['ABC'.indexOf(j)])
    ok(values.every((n,k)=>!k||(track.kind?n>values[k-1]:n<values[k-1])),'track')
    ok(cell.parts.includes(cell.key)&&(!cell.parts.includes('chloro')||cell.leaf),'cell')
    ok(new Set(life.items).size===5&&life.answer.join('')==='01234','tower')
   }
  })
  const snap=async name=>{await p.waitForTimeout(200);await p.screenshot({path:'/tmp/base-'+name+'.png',fullPage:true})}
  await snap('main')
  await tap('#portGo')
  for(let id=0;id<8;id++){
   const q=await p.evaluate(id=>baseRound(id,ui.baseTrips.trips[0].seed),id)
   if(id===0){await tap('#portHint');await tap('#portSee')}
   if(id===5){await tap('#baseRun');await p.waitForSelector('.baseData span')}
   for(const [j,val] of q.answer.entries()){
    if(([2,5].includes(id)&&j<3)||id===7)await tap('[data-order="'+val+'"]')
    else if(await p.locator('[data-val="'+j+'"]').count())await p.fill('[data-val="'+j+'"]',val)
    else await tap('[data-slot="'+j+'"][data-item="'+val+'"]')
   }
   if(id===2){await tap('#portBack');await tap('#portGo')}
   await snap(id)
   await tap('#baseSolve [type=submit]')
   await tap('#portNext')
  }
  assert.match(await p.innerText('main'),/7 görevi ilk denemede/)
  assert.equal(await p.evaluate(()=>familyReport().week.base.reduce((s,x)=>s+x[0],0)),8)
  await tap('#portBack')
  for(const width of [360,768]){
   await p.setViewportSize({width,height:844})
   await p.evaluate(()=>{readingMode='dark';readingSize=130;applyAppearance()})
   for(let i=6;i<14;i++){
    await tap('[data-sail="'+i+'"]')
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+' / '+i)
    if(width===360&&i===12)await snap('phone')
    await tap('#portBack')
   }
  }
  assert.deepEqual(errors,[])
  console.log('PASS · science routes, visual games, topics, parent summary, mobile')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
