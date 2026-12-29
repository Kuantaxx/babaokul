const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({viewport:{width:768,height:1024},hasTouch:true})
  await p.goto(pathToFileURL(__dirname+'/index.html').href)
  const data=await p.evaluate(()=>{
   const items=new Set()
   let figures=0
   for(const f of [7,8,9,10])for(let s=0;s<5;s++){
    course='mat';scenario=s;form=f;detail()
    if(!main.querySelector('[data-act="form:'+f+'"][aria-pressed="true"]'))throw Error('Edition')
    begin()
    if(main.querySelector('.worked'))throw Error('Visible during exam')
    finish()
    main.querySelector('[data-act="solutions"]').click()
    if(main.querySelectorAll('.worked[open]').length!==current.q.length)throw Error('Missing solution')
    for(const ref of current.q){
     const q=getQ(ref)
     if(q.steps.length!==3||q.keys.length!==2||/undefined|NaN/.test(workedSolution(q)))throw Error(q.fig)
     items.add(figs[q.fig]+q.text)
     const div=document.createElement('div')
     div.innerHTML=figs[q.fig]
     if(div.querySelector('svg'))figures++
     if(q.code==='MAT.5.3.7'){
      const circles=div.querySelectorAll('circle[r]:not([data-point])')
      for(const el of circles)for(const id of ['C','D']){
       const point=div.querySelector('[data-point="'+id+'"]')
       const dist=Math.hypot(point.cx.baseVal.value-el.cx.baseVal.value,point.cy.baseVal.value-el.cy.baseVal.value)
       if(Math.abs(dist-el.r.baseVal.value)>.001)throw Error('Intersection')
      }
     }
     if(q.code==='MAT.5.4.2'){
      const tiles=[...div.querySelectorAll('rect')]
      const blank=tiles.filter(r=>r.getAttribute('fill')==='white').length
      if(!q.b.includes('= '+blank+' seramik'))throw Error('Area')
     }
    }
    if(document.documentElement.scrollWidth>innerWidth)throw Error('Layout '+f+'/'+s)
    historyList=[]
   }
   return {unique:items.size,figures}
  })
  assert.equal(data.unique,140)
  assert.equal(data.figures,52)
  console.log(data)
 }finally{await browser.close()}
})()
