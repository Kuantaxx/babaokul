// Independent checks of the generated maths tasks and their on-screen diagrams.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const file=require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage({offline:true,viewport:{width:320,height:800}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(file+'?sayfa=liman')
  const totals=await page.evaluate(()=>{
   const check=(v,id)=>{if(!v)throw Error(id)}
   const samples=[0,1,2,3,999999997,999999998,999999999]
   // Sample across the complete seed range, reproducibly.
   let state=11003
   while(samples.length<1000){
    state=(state*48271)%2147483647
    samples.push(state%1e9)
   }
   const circleTypes=new Set(),angles=new Set(),shapes=new Set()
   for(const s of samples){
    const trip=portGames.map((_,i)=>portRound(i,s))
    const [lamp,sail,ring,cards,cargo,fence,mosaic]=trip
    const n=lamp.shapes.includes(0)?0:lamp.shapes.find(i=>i<5)
    const p=ring.points[ring.names.indexOf(ring.answer[0])]
    const base=Number(cards.n.toString().slice(-9,-6)[0])
    const pearls=[
     [3,4,5,6,5][n],sail.a+sail.b,
     Math.round(ring.d+Math.hypot(...p)+Math.hypot(p[0]-ring.d,p[1])),
     base?base*100:Math.floor(cards.n/1e9)%10,
     cargo.answer[0]==='×'?cargo.l*cargo.h:cargo.answer[0]==='+'?cargo.l+cargo.h:cargo.l/cargo.h,
     ((fence.perimeter/2)**2-fence.diff**2)/4,
     (mosaic.h-mosaic.lostH)*mosaic.w+(mosaic.w-mosaic.lostW)*mosaic.lostH]
    trip.forEach((q,i)=>check(pearlQuestion(q)[1]===pearls[i],'bonus '+s+' '+i))
    const svg=document.createElement('div')
    svg.innerHTML=portDrawing(ring,ring.answer)
    const box=svg.querySelector('svg').viewBox.baseVal
    for(const circle of svg.querySelectorAll('circle')){
     const r=circle.r.baseVal.value,x=circle.cx.baseVal.value,y=circle.cy.baseVal.value
     check(x-r>=0&&x+r<=box.width&&y-r>=0&&y+r<=box.height,'circle bounds '+s)
    }
    const [poly,flag,light,code,boat,piers,terrace]=tideGames.map((_,i)=>tideRound(i+7,s))
    check(+poly.answer[1]===Array.from({length:poly.count},(_,i)=>i).filter(i=>i>1&&i<poly.count-1).length,'diagonals '+s)
    const max=Math.max(...flag.clean)
    check(flag.answer[1]===(max===90?'Dik açılı':max<90?'Dar açılı':'Geniş açılı')&&flag.why.includes(flag.answer[1]),'flag '+s)
    const y2=light.r**2-((light.d**2+light.r**2-light.s**2)/(2*light.d))**2
    check(+light.answer[0]===Math.sign(y2)+1&&light.answer[1]===(y2>0?'Evet':'Hayır'),'intersection '+s)
    const digits=code.blocks.slice().sort()
    const small=digits[1]+'0'+digits.slice(2).join('')
    check(code.answer.join('')===(s%2?digits.reverse().join(''):small),'digits '+s)
    const [runs,empty]=boat.answer.map(Number)
    check(boat.pass===boat.cap*runs-empty&&empty>0&&empty<boat.cap,'ferry '+s)
    const exact=piers.options.flatMap(([a,b],i)=>2*(a+b)===Number(piers.ask.match(/(\d+) m/)[1])?[i]:[])
    check(exact.length===2&&exact.join()===piers.answer.join(),'piers '+s)
    const units=terrace.h*(terrace.w-terrace.a)+terrace.a*(terrace.h-terrace.b)
    check(+terrace.answer[0]===units&&+terrace.answer[1]===units*terrace.cost,'terrace '+s)
    circleTypes.add(light.answer[0]);angles.add(flag.answer[1])
    lamp.shapes.forEach(i=>shapes.add(i))
   }
   check(circleTypes.size===3&&angles.size===3&&shapes.size===9,'variation')
   const pizzas=new Set(),plans=new Set()
   for(let r=0;r<156;r++){
    for(let m=0;m<5;m++){
     const q=boardExercise(m,r)
     check(boardFeedback(q,String(q.value)).startsWith('Doğru!'),'board '+m+' '+r)
     if(m===1){
      const slices=q.scene.match(/<path /g).length,left=q.scene.match(/#ffeaaf/g).length
      check(q.value===left+'/'+slices&&left>0&&left<slices,'pizza '+r)
      pizzas.add(q.value)
     }
     if(m===2){
      const rects=[...q.scene.matchAll(/<rect x="(\d+)" y="(\d+)"/g)]
      const w=new Set(rects.map(t=>t[1])).size,h=new Set(rects.map(t=>t[2])).size
      check(q.value===(q.unit==='m²'?w*h:2*(w+h)),'plan '+r)
      plans.add([w,h,q.unit].join())
     }
     if(m===3)check(q.value>=0&&q.value<200,'budget '+r)
     if(m===4)check(boardFeedback(q,q.value+'. satır').startsWith('Doğru!'),'line '+r)
    }
   }
   check(pizzas.size===33&&plans.size===24,'board variants')
   check(boardFeedback(boardExercise(1,0),'0/0').includes('sıfır'),'zero denominator')
   return {seeds:samples.length,bonus:samples.length*7,board:156*5}
  })
  await page.click('[data-sail="9"]')
  assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.portSlots span')].every(el=>el.scrollWidth<=el.clientWidth+1)))
  await page.click('#portBack')
  await page.click('[data-sail="7"]')
  await page.fill('[data-number="0"]','-65')
  await page.click('#portSolve [type=submit]')
  assert.match(await page.innerText('#portNote'),/rakam/)
  assert.deepEqual(errors,[])
  console.log('PASS',totals)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
