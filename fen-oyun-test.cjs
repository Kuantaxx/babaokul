// Numerical and diagram checks complement the interactive route and laboratory tests.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({offline:true,reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',err=>errors.push(err.message))
  await p.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(kind,...args){
    return kind==='webgl2'?null:get.call(this,kind,...args)
   }
  })
  await p.goto(pathToFileURL(__dirname+'/index.html').href)
  await p.evaluate(async()=>{
   const check=(ok,id)=>{if(!ok)throw Error(id)}
   const ranges=new Set(),phases=new Set(),weights=new Set(),cells=new Set()
   for(let i=0;i<3000;i++){
    const seed=i<1500?i:999999999-(i-1500)
    const [spin,phase,orbit,spring,load,track,cell,chain]=baseGames.map((_,j)=>baseRound(j,seed))
    check(+spin.answer[0]===spin.turn&&spin.answer[1]==='Eşit','spin '+seed)
    phases.add(phase.from+' '+phase.delay)
    check(phase.answer[0]===lunarNames[phase.from]&&+phase.answer[1]===(phase.from+2*phase.delay)%8,'phase '+seed)
    check(new Set(phase.cards).size===4&&phase.cards.includes(phase.to)&&new Set(phase.names).size===4&&phase.names.includes(phase.answer[0]),'phase labels '+seed)
    check(orbit.answer.slice(0,3).join('')===(orbit.large?'201':'102')&&orbit.motion.includes(orbit.answer[3]),'orbits '+seed)
    const chosen=spring.gauges['AB'.indexOf(spring.answer[2])]
    ranges.add(chosen.div+' '+Math.min(...spring.gauges.map(g=>g.step)))
    check(spring.target>0&&spring.target%chosen.step===0&&spring.target<=chosen.div*chosen.step,'unreadable target '+seed)
    spring.gauges.forEach((g,j)=>{
     check(g.step*g.pos===+spring.answer[j]&&g.pos>0&&g.pos<g.div,'scale '+seed)
     check(g.step>=chosen.step||g.step*g.div<spring.target,'resolution '+seed)
    })
    weights.add(load.mass+' '+load.dest)
    check(+load.answer[0]===load.mass&&+load.answer[1]===load.mass*10/(load.dest?6:1),'load '+seed)
    const values=track.answer.slice(0,3).map(c=>track.values['ABC'.indexOf(c)])
    check(values.slice(1).every((v,j)=>track.kind?v>values[j]:v<values[j]),'resistance '+seed)
    check(track.answer[3]===['Pist kaplaması','Paraşüt alanı','Sıvının türü'][track.kind],'variable '+seed)
    cells.add(cell.leaf+' '+cell.key)
    check(cell.answer[0]===cell.key&&cell.parts.includes(cell.key)&&cell.answer[1]===(cell.leaf?'Yeşil yaprak':'Yanak içi'),'cell '+seed)
    check(new Set(chain.items).size===5&&chain.answer.join('')==='01234'&&baseChains[chain.chain].length===5,'levels '+seed)
   }
   check([ranges.size,phases.size,weights.size,cells.size].join()==='10,24,30,6','coverage')
   const canvas=document.createElement('canvas')
   canvas.width=500;canvas.height=425
   const ctx=canvas.getContext('2d')
   const colors={mito:(r,g,b)=>r>g&&g>b,nucleus:(r,g,b)=>b>g&&r>g,chloro:(r,g,b)=>g>r&&g>b,vacuole:(r,g,b)=>b>r&&g>r}
   for(const [i,key] of ['leaf','animal'].entries()){
    const img=new Image()
    img.src=labTextures[key];await img.decode()
    ctx.clearRect(0,0,500,425);ctx.drawImage(img,0,0,500,425)
    const q=baseRound(6,i),el=document.createElement('div')
    el.innerHTML=baseFields(q)
    el.querySelectorAll('.baseCell circle').forEach((circle,j)=>{
     const x=Number(circle.getAttribute('cx'))*5,y=Number(circle.getAttribute('cy'))*4.25
     const pixel=ctx.getImageData(x,y,1,1).data
     check(pixel[3]===255&&colors[q.parts[j]](...pixel),key+' '+q.parts[j]+' pointer '+pixel)
    })
   }
   studioLab(0)
   for(const day of [0,1,365,3650]){
    $('#orbitDay').value=day;$('#newControls').oninput()
    const planets=[...document.querySelectorAll('#newStage svg circle')].slice(1)
    check(planets.length===8,'planet count')
    planets.forEach((el,i)=>{
     const [x,y]=orbitPosition(i,day)
     check(Math.abs(x-Number(el.getAttribute('cx')))<.001&&Math.abs(y*Math.cos(32*Math.PI/180)+Number(el.getAttribute('cy')))<.001,'hemisphere '+day)
    })
   }
   labPlus('circuit')
   const pick=(key,i)=>document.querySelector('[data-option="'+key+'"][data-index="'+i+'"]').click()
   for(let cells=0;cells<=2;cells++)for(let bulbs=1;bulbs<=2;bulbs++)for(let wire=0;wire<=1;wire++)for(let closed=0;closed<=1;closed++){
    pick('cells',cells);pick('bulbs',bulbs-1);pick('wire',wire);pick('closed',closed)
    const glow=cells&&closed&&!wire
    const level=glow?(cells===bulbs?'orta':cells>bulbs?'yüksek':'düşük'):'Işık yok'
    check($('.benchReading').textContent.includes(level),'circuit '+[cells,bulbs,wire,closed])
    const halos=document.querySelectorAll('.benchScene circle[fill="#ffda5729"]')
    check(halos.length===(glow?bulbs:0),'glow')
    if(glow)check(+halos[0].getAttribute('r')===({orta:58,'yüksek':72,'düşük':44})[level],'visual brightness')
   }
  })
  assert.deepEqual(errors,[])
  console.log('PASS · 24 000 fen görevi · 6 hücre işareti · 24 devre · 8 gezegen')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
