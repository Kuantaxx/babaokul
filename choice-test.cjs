const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=process.env.LIVE?'https://kuantaxx.github.io/babaokul/?check='+Date.now():require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:820,height:1100},hasTouch:true})
  const errors=[]
  p.setDefaultTimeout(6500)
  p.on('pageerror',e=>{console.error(e.message);errors.push(e)})
  const click=a=>p.locator('[data-act="'+a+'"]').first().click()
  await p.goto(url,{timeout:60000})
  await p.evaluate(()=>catalog())
  await click('testList')
  assert.equal(await p.locator('.mcList button').count(),33)
  await click('testHub:mat')
  await click('testStart:0')
  const pos=()=>p.evaluate(()=>getQ(current.q[current.i]).correct)
  await click('pick:0')
  await click('unpick')
  assert.equal(await p.locator('#mcProgress').innerText(),'0 / 10 yanıt')
  await click('pick:'+await pos())
  await click('go:1')
  await click('handMode')
  await click('pick:'+(await pos()+1)%4)
  await click('typeMode')
  const snapshot=()=>p.evaluate(()=>[current.q,current.answers,current.i])
  const before=await snapshot()
  await p.reload()
  await p.evaluate(()=>choiceHub('mat'))
  await click('testStart:0')
  assert.deepEqual(await snapshot(),before)
  await click('finish')
  await p.locator('dialog [data-act="go:2"]').click()
  assert.equal(await p.evaluate(()=>current.i),2)
  await click('finish')
  await click('review')
  assert.deepEqual(await p.locator('.mcCounts b').allTextContents(),['1 doğru','1 yanlış','8 boş'])
  assert.equal(await p.locator('.mcSolution').count(),10)
  assert.equal(await p.evaluate(()=>sum(grade(current))),10)
  await click('retry')
  assert.equal(await p.evaluate(()=>current.q.length),9)
  await p.setViewportSize({width:375,height:812})
  const checked=await p.evaluate(()=>{
   const check=(ok,...info)=>{if(!ok)throw Error(info.join(' '))}
   const width=msg=>check(document.documentElement.scrollWidth<=innerWidth+1,msg,document.documentElement.scrollWidth)
   const prompts=new Set(),figures=[]
   choiceCatalog();width('catalog')
   for(const k of keys){
    historyList=[];duration=0
    choiceHub(k);width(k+' hub')
    const ids=new Set()
    for(const s of (choiceBank[k].length===30?[0,1,2,0]:[0,1,2])){
     startChoice(s)
     const t=current,counts=[0,0,0,0]
     check(t.q.length===(s?5:10),k,s)
     t.q.forEach((x,i)=>{
      const q=getQ(x)
      check(validChoiceRef(x,k)&&q.why&&q.choices.length===4&&new Set(q.choices.map(v=>v.slice(3).toLowerCase())).size===4,k,i)
      check(q.choices[q.correct].slice(3)===choiceBank[k][x.idx].options[0],k,'key',i)
      counts[q.correct]++
      ids.add(x.idx)
      {
       check(!prompts.has(q.prompt),k,q.prompt)
       prompts.add(q.prompt)
       t.i=i;exam();width(k+' '+i)
       if(q.fig)figures.push(q.fig)
      }
      t.answers[i]=q.choices[q.correct]
     })
     check(Math.max(...counts)-Math.min(...counts)===1,k,counts)
     finish()
     check(sum(grade(t))===100&&!weak(t).length&&t.status==='done',k,s)
     width(k+' results')
    }
    check(ids.size===choiceBank[k].length,k,'coverage')
    validateBackup({format:'yk-profile-1',panel:ui,exams:historyList,games:[null,null]})
    stats();width(k+' stats')
   }
   return {lessons:keys.length,items:prompts.size,figures}
  })
  assert.equal(checked.items,750)
  await p.evaluate(()=>{historyList=[];home();choiceHub('fen')})
  await click('testTime:10')
  await click('testStart:1')
  assert.ok(await p.evaluate(()=>current.left>590&&current.left<=600))
  await p.evaluate(()=>{deadline=Date.now()-1000})
  await p.waitForSelector('.mcCounts')
  assert.equal(await p.evaluate(()=>sum(grade(current))),0)
  assert.equal(errors.length,0)
  console.log('PASS',checked)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
