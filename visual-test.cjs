const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(require('node:url').pathToFileURL(__dirname+'/index.html').href)
 await p.evaluate(()=>document.fonts.ready)
 const report=await p.evaluate(async()=>{
  const check=(ok,msg)=>{if(!ok)throw Error(msg)}
  const close=(a,b)=>Math.abs(a-b)<1e-6
  const root=document.createElement('div')
  document.body.append(root)
  const all={...Object.fromEntries(Object.entries(figs).filter(([k])=>!k.startsWith('context'))),...visuals}
  const roots={}
  for(const [id,html] of Object.entries(all)){
    if(!html.includes('<svg'))continue
    const v=document.createElement('div')
    v.innerHTML=html
    root.append(v)
    roots[id]=v.querySelector('svg')
  }
  await document.fonts.ready
  for(const [id,v] of Object.entries(roots)){
    const vb=v.viewBox.baseVal
    check(v.getAttribute('aria-label'),id+' alt')
    for(const el of v.querySelectorAll('text')){
     const bb=el.getBBox(),vtx=v.getScreenCTM().inverse().multiply(el.getScreenCTM()),b={x:bb.x+vtx.e,y:bb.y+vtx.f,width:bb.width,height:bb.height}
     check(b.x>=-1&&b.y>=-2&&b.x+b.width<=vb.width+1&&b.y+b.height<=vb.height+2,id+' '+el.textContent+' bounds '+JSON.stringify(b))
    }
  }
  const num=(e,a)=>Number(e.getAttribute(a))
  const dist=(a,b)=>Math.hypot(num(a,'cx')-num(b,'cx'),num(a,'cy')-num(b,'cy'))
  for(const [id,[r,s,d]] of Object.entries({fEqual:[6,6,6],fUnequal:[3,5,5],newPair1:[5,5,8],newPair2:[4,6,7],tentE:[6,6,6],c1:[5,5,6],c2:[3,4,5],sprinkler:[4,4,6],stage:[5,3,4]})){
   const [a,b]=roots[id].querySelectorAll('circle:not([data-point])')
   const scale=dist(a,b)/d
   check(close(num(a,'r')/scale,r)&&close(num(b,'r')/scale,s),id+' scale')
   const dots=[...roots[id].querySelectorAll('[data-point]')]
   check(dots.length===(['sprinkler','tentE'].includes(id)?3:4)&&!dist(a,dots[0])&&!dist(b,dots[1]),id+' centers')
   for(const x of dots.slice(2))check(close(dist(a,x)/scale,r)&&close(dist(b,x)/scale,s),id+' intersection')
  }
  for(const [id,[n,col]] of Object.entries({tileThree:[18,18],stampE:[45,6],g1:[24,6],g2:[24,0],mosaic:[35,12],tiles:[32,8]})){
   const rects=[...roots[id].querySelectorAll('rect')]
   check(rects.length===n&&rects.filter(x=>x.getAttribute('fill')!=='white').length===col&&rects.every(x=>num(x,'width')===num(x,'height')),id+' cells')
  }
  for(const [id,[max,steps,answer]] of Object.entries({forceE:[32,8,12],d1:[30,6,20],scaleD:[24,8,21]})){
   const ticks=[...roots[id].querySelectorAll('line[data-tick]')].map(x=>num(x,'x1'))
   const arrow=roots[id].querySelector('[data-pointer]').transform.baseVal[0].matrix.e
   check(ticks.length===steps+1&&ticks.every((x,i)=>close(x,ticks[0]+i*(ticks[1]-ticks[0])))&&close((arrow-ticks[0])/(ticks.at(-1)-ticks[0])*max,answer),id+' force')
  }
  for(const [id,values] of Object.entries({libraryE:[16,10,20],b1:[9,12,6],b2:[15,12,8],reading:[10,8,12],clubsD:[18,14,10]})){
    const bars=[...roots[id].querySelectorAll('rect')]
    const axis=[...roots[id].querySelectorAll('text')].slice(0,5)
    const unit=(num(axis[1],'x')-num(axis[0],'x'))/Number(axis[1].textContent)
    check(bars.length===values.length&&bars.every((r,i)=>close(num(r,'width'),values[i]*unit)&&num(r,'x')===num(axis[0],'x')&&Number(r.nextElementSibling.textContent)===values[i]),id+' bars')
  }
  const [first,last]=roots.moonRow.querySelectorAll('[data-shadow]')
  const dark=(a,x)=>a.isPointInFill(new DOMPoint(x,0))
  check(dark(first,-16)&&!dark(first,16)&&!dark(last,-16)&&dark(last,16),'Moon')
  check(roots.thread.querySelector('polyline').points.length===5,'open shape')
  check(roots.octagon.querySelector('polygon').points.length===8,'polygon')
  check(roots.cells.querySelectorAll('ellipse').length===4,'chloroplasts')
  const [sun,moon,earth]=roots.globes.querySelectorAll('[data-orb]')
  check(num(sun,'r')>num(earth,'r')&&num(earth,'r')>num(moon,'r'),'solar system')
  const parts=roots.fMissing.querySelectorAll('rect')
  check(parts.length===35&&[...parts].filter(el=>num(el,'x')>=190).length===11,'eksik kareler')
  const scales=roots.fScales.querySelectorAll('[data-pointer]')
  check(scales.length===2&&[20,40].every((n,i)=>close((num(scales[i],'data-pointer')-24)/256*n,12)),'12 N')
  for(const id of ['fMoon','quarterPair']){
    const phases=roots[id].querySelectorAll('[data-shadow]')
    check(phases.length===2&&dark(phases[0],-16)&&!dark(phases[0],16)&&!dark(phases[1],-16)&&dark(phases[1],16),id+' evreler')
  }
  const coords=Array.from(roots.mapTR.querySelectorAll('text'))
  check(num(coords[1],'x')<num(coords[3],'x')&&num(coords[3],'x')<num(coords[2],'x')&&num(coords[0],'y')<num(coords[3],'y')&&num(coords[3],'y')<num(coords[4],'y'),'map')
  root.innerHTML=Object.values(figs).filter(x=>x.includes('<table>')).join('')
  for(const table of root.querySelectorAll('table'))check([...table.rows].every(r=>r.cells.length===table.rows[0].cells.length&&[...r.cells].every(c=>c.textContent.trim())),'table columns')
  const dataTables=root.querySelectorAll('table').length
  root.remove()
  let mixes=0
  for(const [k,ss] of Object.entries(tables))for(const [s,codes] of ss.entries()){
    const c=questions(k,s,2),d=questions(k,s,3)
    course=k;scenario=s;form=4;historyList=[];mix=null
    const first=selectedQuestions(k,s,4)
    check(first.every((q,i)=>q.code===codes[i]&&[c[i].idx,d[i].idx].includes(q.idx)),k+' slots')
    check(first.some((q,i)=>q.idx===c[i].idx)&&first.some((q,i)=>q.idx===d[i].idx),k+' diversity')
    detail();document.querySelector('[data-act="shuffle"]').click()
    const next=selectedQuestions(k,s,4)
    check(next.some((q,i)=>q.idx!==first[i].idx),k+' shuffle')
    const paperQ=paper(k,s,4,false),paperA=paper(k,s,4,true)
    check(next.every(q=>(getQ(q).parts||[getQ(q).text]).every(part=>paperQ.includes(part))&&paperA.includes(getQ(q).a)),k+' paper')
    historyList=[{k,s,f:2,status:'done',q:c}];mix=null
    check(JSON.stringify(selectedQuestions(k,s,4))===JSON.stringify(d),k+' unseen')
    historyList=[{k,s,f:4,status:'done',q:next}]
    for(const f of [2,3])check(contextProgress(k,f).fresh.every(x=>!next.some(y=>x.code===y.code&&x.idx===y.idx)),k+' extra')
    mixes++
  }
  historyList=[];mix=null;home()
  const audio=[]
  for(const data of voices){
   const ctx=new OfflineAudioContext(1,16000,16000)
   const buf=await ctx.decodeAudioData(Uint8Array.from(atob(data),ch=>ch.charCodeAt(0)).buffer)
   check(buf.duration>4&&buf.getChannelData(0).some(x=>Math.abs(x)>.05),'German audio')
   audio.push(buf.duration.toFixed(1))
  }
  return {figures:Object.keys(roots).length,dataTables,mixes,audio}
 })
 console.log(report)
 const click=a=>p.locator('[data-act="'+a+'"]').first().click({timeout:1800})
 await click('choose:din')
 assert.equal(await p.evaluate(()=>form),5)
 await p.screenshot({path:'/tmp/dkchoose.png',fullPage:true})
 await click('home');await click('choose:de');await click('scenario:5')
 await click('form:4');await click('shuffle')
 const expected=await p.evaluate(()=>selectedQuestions('de',5,4))
 await click('begin');await p.fill('#answer','Probe')
 await p.locator('audio').evaluate(el=>{el.muted=true;return el.play()})
 await p.reload();await click('open:0')
 assert.deepEqual(await p.evaluate(()=>current.q),expected)
 assert.equal(await p.inputValue('#answer'),'Probe')
 await click('home');await click('choose:pey');await click('scenario:4')
 await click('form:3');await click('begin');await click('go:9')
 assert.equal(await p.evaluate(()=>current.q.length),10)
 await p.reload()
 await p.emulateMedia({media:'print'})
 await p.evaluate(()=>{document.querySelector('#paper').style.width='180mm';document.querySelector('#paper').innerHTML=paper('mat',0,2,false)})
 await p.evaluate(()=>document.fonts.ready)
 const overflow=await p.evaluate(()=>{
 const d=document.querySelector('#paper')
 const issues=[]
 for(const [k,ss] of Object.entries(tables))for(const s of ss.keys())for(const keyOnly of [true,false]){
 d.innerHTML=[2,3].map(f=>paper(k,s,f,keyOnly)).join('')
 const [a,x]=d.children
 for(const q of d.querySelectorAll('.sheet'))q.style.minHeight='0'
 const sizes=node=>Array.from(node.querySelectorAll('.printQ'),el=>el.getBoundingClientRect().height)
 const sizesA=sizes(a),sizesB=sizes(x)
 mix={k,s,q:questions(k,s,2).map((q,i)=>sizesB[i]>sizesA[i]?questions(k,s,3)[i]:q)}
 d.innerHTML=paper(k,s,4,keyOnly)
 const nodes=k==='masal'?[...d.querySelectorAll('.printQ')]:keyOnly?[d.firstChild]:[...d.querySelectorAll('.sheet')]
 const box=d.getBoundingClientRect()
 nodes.forEach((el,i)=>{const h=el.getBoundingClientRect();const size=i?h.height:h.bottom-box.top;if(size>1015)issues.push([k,s+1,keyOnly,i+1,size])})

 }

 return issues
 })
 assert.deepEqual(overflow,[])
 assert.deepEqual(errors,[])
 console.log('PASS')
}finally{await browser.close()}
})()
