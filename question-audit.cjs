// Read only the embedded teaching material. No saved profiles or network access.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({offline:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(url)
  for(const width of [320,375,768]){
   await p.setViewportSize({width,height:940})
   const info=await p.evaluate(async()=>{
    const seen=new Set(),figures=new Set(),rows=[],tests=[],quizzes=[]
    const check=(cond,id)=>{if(!cond)throw Error(id)}
    const validate=(k,x)=>{
     const id=tagOf(x)
     if(seen.has(id))return
     seen.add(id)
     const q=getQ(x)
     const keys=q.keys||[q.a,q.b]
     check(q.text&&keys.every(a=>a?.trim())&&(!q.parts||keys.length===q.parts.length),id)
     if(x.order){
      tests.push(id)
      check(q.choices.length===4&&q.keys[0]&&q.why,id)
      rows.push('<article class="mcExam"><div class="panel"><p class="mcPrompt">'+q.prompt+'</p>'+stimulus(q.fig)+choiceButtons({answers:['']},0,q)+'</div></article>')
     }else if(q.fig&&!figures.has(q.fig)){
      figures.add(q.fig)
      check(figs[q.fig],id)
      rows.push('<article class="panel">'+stimulus(q.fig)+'</article>')
     }
    }
    for(const k in tables)for(const f of editions(k))for(const s of tables[k].keys())questions(k,s,f).forEach(x=>validate(k,x))
    bonusList.forEach(x=>validate('din',x))
    for(const k of keys){
     orderedChoices(choiceBank[k].map((_,idx)=>({k,idx}))).forEach(x=>validate(k,x))
     for(const q of courses[k].quiz){
      check(q.explain&&q.choices.length===3&&new Set(q.choices).size===3&&q.choices.every(s=>s.trim()),k+' '+q.title)
      quizzes.push(q.title)
     }
    }
    main.innerHTML=rows.join('')
    await document.fonts.ready
    const pictures=[...main.querySelectorAll('img')]
    await Promise.all(pictures.map(im=>im.decode()))
    const svg=[...main.querySelectorAll('.stim svg.diagram')]
    for(const el of svg)check(el.getAttribute('aria-label')&&el.viewBox.baseVal.width>0,el.outerHTML.slice(0,115))
    const options=[...main.querySelectorAll('.mcOption')]
    for(const el of options)check(el.scrollWidth<=el.clientWidth+1&&el.clientHeight>=44,el.textContent)
    return {written:seen.size-tests.length,tests:tests.length,quizzes:quizzes.length,options:options.length,diagrams:svg.length,pictures:pictures.length}
   })
   console.log(width,info)
   assert.equal(info.written,790)
   assert.equal(info.tests,750)
   assert.equal(info.options,3000)
   assert.equal(info.quizzes,82)
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
