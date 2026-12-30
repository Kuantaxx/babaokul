// Recompute measurements from the rendered SVG, independently of the answer key.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base=process.env.LIVE?'https://kuantaxx.github.io/babaokul/':require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:768,height:1024}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(9000)
  for(const k of ['mat','fen']){
   await p.goto(base+'?sayfa=inceleme&ders='+k+'&v='+Date.now(),{timeout:60000})
   const sample=p.locator('.reviewCourse[open] .sampleQuestion')
   await sample.first().waitFor()
   const target=sample.nth(k==='mat'?10:8).locator('svg.diagram')
   await target.tap()
   const enlarged=p.locator('.artScroll svg')
   const width=await enlarged.evaluate(el=>el.getBoundingClientRect().width)
   await p.locator('[data-scale="300"]').tap()
   assert.ok(await enlarged.evaluate(el=>el.getBoundingClientRect().width)>width*2.95)
   assert.equal(await enlarged.getAttribute('viewBox'),await target.getAttribute('viewBox'))
   await p.keyboard.press('Escape')
   assert.equal(await p.evaluate(()=>historyList.length),0)
  }
  const summary=await p.evaluate(async()=>{
   const root=document.createElement('section')
   main.replaceChildren(root)
   const check=(v,title)=>{if(!v)throw Error(title)}
   const near=(n,m)=>Math.abs(n-m)<1e-4
   const num=(el,key)=>Number(el.getAttribute(key))
   const figsByKey={}
   for(const k of ['mat','fen']){
    const add=(key,x)=>{
     const q=getQ(x)
     if(!q.fig||!figs[q.fig].includes('<svg')||figsByKey[key])return
     const section=document.createElement('section')
     section.innerHTML=stimulus(q.fig)
     root.append(section)
     figsByKey[key]=section.querySelector('svg')
    }
    for(let idx=0;idx<choiceBank[k].length;idx++)add(k+idx,{code:'TEST.'+k,idx,order:'0123'})
    for(const f of editions(k))for(const s of tables[k].keys())for(const q of questions(k,s,f))add(tagOf(q),q)
   }
   await document.fonts.ready
   for(const [key,el] of Object.entries(figsByKey)){
    const bounds=el.viewBox.baseVal
    check(el.getAttribute('aria-label')&&!/NaN|undefined|Infinity/.test(el.outerHTML),key+' description or coordinates')
    for(const tag of el.querySelectorAll('text')){
     const m=el.getScreenCTM().inverse().multiply(tag.getScreenCTM())
     const b=tag.getBBox()
     check(b.x+m.e>=-1&&b.y+m.f>=-2&&b.x+m.e+b.width<=bounds.width+1&&b.y+m.f+b.height<=bounds.height+2,key+' text overflow '+tag.textContent)
    }
   }
   const find=(key,selector)=>[...figsByKey[key].querySelectorAll(selector)]
   for(const [id,angles] of [['mat10',[0,65]],['mat21',[0,90,37]]]){
    const rays=find(id,'[data-ray]')
    check(rays.length===angles.length&&rays.every((el,i)=>near(Math.atan2(-num(el,'y2'),num(el,'x2'))*180/Math.PI,angles[i])),id+' angle')
   }
   const ticks=find('mat10','[data-degree]')
   check(ticks.length===181&&ticks.every((el,i)=>{
    const {x,y}=el.getPointAtLength(0)
    return near(x,151*Math.cos(i*Math.PI/180))&&near(y,-151*Math.sin(i*Math.PI/180))
   }),'protractor graduations')
   const board=find('mat20','[data-strip]')[0],cm=find('mat20','[data-cm]')
   const start=num(board,'x'),finish=start+num(board,'width')
   check(cm[8].getPointAtLength(0).x===start&&cm[35].getPointAtLength(0).x===finish,'ruler alignment')
   const [garden]=find('mat28','[data-garden]'),[pool]=find('mat28','[data-pool]')
   const unit=num(garden,'width')/12
   check(num(garden,'height')===unit*8&&['width','height'].every(k=>num(pool,k)===unit*3),'pool scale')
   check(near(find('mat18','[data-fence]')[0].getTotalLength()/num(find('mat18','[data-garden]')[0],'width')*9,25),'fence length')
   const [square,triangle]=find('mat27','[data-wire]')
   check(near((square.getTotalLength()+triangle.getTotalLength())*18/num(square,'width'),120),'wire length')
   for(const [id,lengths] of [['fen15',[10,14]],['FB.5.2.1_4',[4,6,8,10]]]){
    const springs=find(id,'[data-length]')
    check(springs.length===lengths.length&&springs.every((el,i)=>{
     const labels=[...el.parentNode.querySelectorAll('text')].filter(t=>/^\d+$/.test(t.textContent))
     const origin=num(labels[0],'y')-4,step=(num(labels[1],'y')-4-origin)/2
     return near((num(el,'y1')-origin)/step,lengths[i])
    }),'spring '+id)
   }
   for(const [id,tick] of [['fen4',6],['fen24',10]]){
    const arrows=find(id,'[data-pointer]')
    check(arrows.length===1&&near(arrows[0].transform.baseVal[0].matrix.e,num(find(id,'[data-tick]')[tick],'x1')),'needle '+id)
   }
   for(const [id,color] of [['fen8','#b98df4'],['FB.5.3.1_10','#58abff']]){
    check(find(id,'[data-cell="leaf"] ellipse').length===4&&find(id,'[data-cell="cheek"] ellipse').length===0,id+' chloroplast')
    check(find(id,'[data-nucleus]').length===2&&find(id,'[data-nucleus]').every(n=>n.getAttribute('fill')===color),id+' nucleus')
   }
   const [k,l,m]=find('FB.5.1.4_5','[data-orb]').map(c=>num(c,'r'))
   check(l>k&&k>m,'sphere order')
   const discs=find('FB.5.1.3_10','[data-disc]')
   check(discs.length===4&&discs[0].getAttribute('fill')!=='#fff'&&discs[3].getAttribute('fill')==='#fff','new and full')
   check(find('fen10','[data-spot]').every((el,i)=>num(el,'cx')===(i-1)*25&&num(el,'cy')===-7),'sunspots')
   return Object.keys(figsByKey).length
  })
  assert.deepEqual(errors,[])
  console.log('PASS ·',summary,'SVG questions · geometry, gauges, springs, cells, phases, sunspots, touch zoom')
 }finally{await browser.close()}
})()
