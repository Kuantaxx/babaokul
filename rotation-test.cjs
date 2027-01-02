const {chromium}=require('playwright')
const {readFileSync}=require('node:fs')
const assert=require('node:assert/strict')
const url=process.env.LIVE?'https://kuantaxx.github.io/babaokul/':require('node:url').pathToFileURL(__dirname+'/index.html').href
const legacy={}
for(const name of ['alan','dil','olcme']){
 let k
 for(const line of readFileSync(__dirname+'/src/test-'+name+'.txt','utf8').trim().split('\n')){
  if(line.startsWith('# ')){k=line.slice(2).trim();legacy[k]=[]}
  else if(line.trim())legacy[k].push(line.split('|').map(v=>v.trim()))
 }
}
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:768,height:1024}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(7500)
  await p.goto(url+'?sayfa=testler&ders=mat&check='+Date.now(),{timeout:60000})
  const totals=await p.evaluate(old=>{
   const check=(ok,...args)=>{if(!ok)throw Error(args.join(' '))}
   const sets=[]
   const record=(q,id,status='done')=>({q,id,status,k:q[0].code.slice(5),s:0,f:choiceForm,answers:q.map(()=>''),flags:q.map(()=>false),marks:q.map(()=>[false])})
   for(const k of keys){
    const size=choiceBank[k].length
    check([20,30].includes(size),k,size)
    sets.push(size)
    const first=old[k].map((fields,idx)=>{
     const {prompt,options,name,why}=reviewedChoices.get(k+'_'+idx)||choiceBank[k][idx]
     check(JSON.stringify([name,prompt,...options,why])===JSON.stringify(fields),k,idx,'legacy')
     return {code:'TEST.'+k,idx,order:'2301'}
    })
    historyList=[record(first,100)]
    for(let id=200;historyList.length*10<size;id+=100){
     const next=choiceRefs(k,0)
     check(next.length===10,k,'full length')
     historyList.push(record(next,id))
    }
    check(new Set(historyList.flatMap(t=>t.q.map(tagOf))).size===size,k,'early repeat')
    check(choiceRefs(k,0).every(x=>x.idx<10),k,'oldest first')
    historyList=[record(first.slice(0,3),100)]
    const reserved=choiceRefs(k,1)
    historyList.push(record(reserved,200,'exam'))
    const h=practiceHistory(historyList)
    check(choiceProgress(k,h).fresh===size-8,k,'remaining')
    for(const daily of [false,true]){
     const next=pickPractice(practicePool([k],'all',h),size,daily)
     check(next.length===size-5&&!next.some(x=>h.busy.has(tagOf(x))),k,'reserved')
     check(next.slice(0,size-8).every(x=>x.idx>=3),k,'fresh first')
    }
   }
   historyList=[]
   choiceHub('mat')
   return sets
  },legacy)
  assert.equal(totals.filter(n=>n===30).length,9)
  assert.equal(totals.filter(n=>n===20).length,24)
  await p.tap('[data-act="prFresh:mat"]')
  assert.equal(await p.getAttribute('[data-pref="new"]','aria-pressed'),'true')
  await p.tap('[data-pref="20"]')
  await p.tap('#prStart')
  assert.equal(await p.evaluate(()=>current.q.length),20)
  await p.evaluate(()=>{choiceHub('mat');startChoice(1)})
  assert.equal(await p.evaluate(()=>new Set(historyList.flatMap(t=>t.q.map(tagOf))).size),25)
  await p.reload()
  await p.tap('[data-act="testStart:0"]')
  assert.equal(await p.locator('dialog[open]').count(),1)
  assert.equal(await p.evaluate(()=>historyList.length),2)
  await p.tap('dialog [data-act="close"]')
  await p.tap('[data-act="prFresh:mat"]')
  await p.tap('#prStart')
  assert.equal(await p.evaluate(()=>new Set(historyList.flatMap(t=>t.q.map(tagOf))).size),30)
  assert.deepEqual(errors,[])
  console.log('PASS 330 original items preserved, 33 courses · no early repeats, reserved items, oldest first, new-only filter, reload')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
