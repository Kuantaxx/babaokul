const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:1280,height:920}})
 const errors=[]
 p.on('pageerror',e=>{console.error(e);errors.push(e)})
 await p.goto(url)
 await p.evaluate(()=>document.fonts.ready)
 const report=await p.evaluate(()=>{
 let total=0,uses=0
 const ids=new Set(),papers=new Set(),newIds=new Set()
 const check=(ok,...info)=>{if(!ok)throw Error(info.join(' '))}
 for(const [k,ss] of Object.entries(tables))for(const [s,codes] of ss.entries()){
 const stems=new Set()
 for(const f of editions(k)){
 if(f===6){const alt=questions(k,s,6);check(alt.every((x,i)=>getQ(x).parts.length>=2&&x.idx!==questions(k,s,5)[i].idx),'F',k,s)}
 const q=questions(k,s,f)
 if(f===5){
  check(!papers.has(JSON.stringify(q)),'Aynı E denemesi',k,s)
  papers.add(JSON.stringify(q))
  q.forEach(x=>newIds.add(x.code+'/'+x.idx))
 }
 q.forEach(x=>ids.add(x.code+'/'+x.idx))
 check(q.length===codes.length,k,s)
 check(sum(q.map((_,i)=>points(q.length,i)))===100,k,s)
 let t={q,marks:q.map(x=>Array(getQ(x).parts?.length||2).fill(true))}
 check(sum(grade(t))===100,k,s)
 for(const [i,x] of q.entries()){
 const item=getQ(x)
 check(item.a && item.b && item.text && item.code===codes[i] && (!item.fig||figs[item.fig]),k,s,i)
 if(isContext(k,f)) check(item.caption&&figs[item.fig].includes('case'),item.code)
 check(!stems.has(item.text),k,s,'repeat')
 stems.add(item.text);uses++
 }
 course=k;scenario=s;form=f;detail()
 check(!/undefined|NaN/.test(main.innerText),k,s)
 for(const a of [true,false])check(!/undefined|NaN/.test(paper(k,s,f,a).replace(/src="data:[^"]+"/g,'')),k,s)
 total++
 }}
 check(total===332&&count===788&&ids.size===788,'count')
 check(papers.size===52&&newIds.size===109,'E')
 for(const [k,ss] of Object.entries(tables)){
  const n=contextProgress(k,5).total
  for(const [s] of ss.entries()){
   const qs=questions(k,s,5)
   historyList=[{k,s,f:5,status:'done',q:qs}]
   const remaining=contextProgress(k,5).fresh
   check(remaining.length+qs.length===n&&remaining.every(x=>!qs.some(y=>x.code===y.code&&x.idx===y.idx)),'E tekrar',k,s)
  }
  historyList=[]
 }
 home()
 return {total,uses,ePapers:papers.size,eQuestions:newIds.size,topics:Object.keys(bank).length,count,covers:covers()}
 })
 console.log(report)
 const click=async a=>p.locator('[data-act="'+a+'"]').first().click({timeout:3000})
 await click('choose:mat')
 assert.equal(await p.evaluate(()=>form),5)
 await p.screenshot({path:'/tmp/choose.png',fullPage:true})
 await click('begin')
 await p.screenshot({path:'/tmp/exam.png'})
 assert.equal(await p.locator('.construction :is(path,line,polyline,polygon):not([data-paper-dots] *)').count(),0)
 for(const segment of ['AB','AC','BC'])await p.getByRole('button',{name:segment,exact:true}).click()
 assert.equal(await p.locator('.construction line').count(),3)
 await p.fill('#answer','5 cm <b>deneme</b>')
 await click('flag');await click('go:1')
 await p.reload();await click('open:0')
 assert.equal(await p.evaluate(()=>current.i),1)
 await click('go:0');assert.equal(await p.inputValue('#answer'),'5 cm <b>deneme</b>')
 await click('finish');await click('review')
 assert.equal(await p.locator('.answer').first().textContent(),'a) 5 cm <b>deneme</b>\nb) —')
 assert.equal(await p.locator('.review .construction line').count(),3)
 await p.locator('input').first().check()
 assert.equal(await p.innerText('#total'),'6 / 100')
 await click('complete');await click('done')
 await click('retry')
 assert.equal(await p.evaluate(()=>current.retry&&current.left===null&&current.q.length),8)
 await click('home');await click('choose:tur');await click('scenario:6');await click('form:1')
 await click('begin')
 await p.evaluate(()=>{deadline=Date.now()-1000;tick()})
 assert.equal(await p.evaluate(()=>page),'review')
 await p.locator('input').evaluateAll(els=>els.forEach(e=>e.click()))
 await click('complete')
 assert.equal(await p.evaluate(()=>sum(grade(current))),100)
 await click('stats');await click('remove:0');await click('delete:0')
 assert.equal(await p.evaluate(()=>historyList.length),2)
 await click('home');await click('choose:mat')
 await click('extra:mat:5')
 assert.deepEqual(await p.evaluate(()=>current.q.map(x=>x.code)),['MAT.5.3.6','MAT.5.3.5'])
 await p.fill('#answer','deneme')
 await p.reload();await click('open:0')
 assert.equal(await p.inputValue('#answer'),'deneme')
 await click('finish');await click('review')
 await p.locator('input').evaluateAll(els=>els.forEach(e=>e.click()))
 await click('complete')
 assert.equal(await p.evaluate(()=>contextProgress('mat',5).fresh.length),0)
 assert.equal(await p.evaluate(()=>sum(grade(current))),100)
 const full=await p.evaluate(()=>{
 const original=historyList
 let total=0
 for(const [k,ss] of Object.entries(tables)){
   historyList=[]
   const n=contextProgress(k).total
   total+=n
   for(let i=0;i<ss.length;i++){
    historyList=[{k,s:i,f:2,status:'done',q:questions(k,i,2)}]
    const all=[...historyList[0].q,...contextProgress(k).fresh]
    if(new Set(all.map(x=>x.code+'/'+x.idx)).size!==n||all.length!==n)throw Error('Duplicate in '+k+i)
   }
 }
 historyList=original
 return total
 })
 assert.equal(full,105)
 for(const width of [320,390,768,1024]){
 await p.setViewportSize({width,height:844})
 let overflow=await p.evaluate(()=>{
 const issues=[]
 const check=a=>{if(document.documentElement.scrollWidth>innerWidth)issues.push(a)}
 home();check('home');guide();check('guide');stats();check('stats')
 for(const k of Object.keys(tables)){
 course=k;scenario=0;form=0;detail();check(k)
 const q=bank
 const list=Object.keys(q).filter(c=>tables[k].flat().includes(c)).flatMap(code=>q[code].items.map((_,idx)=>({code,idx})))
 begin(list,true)
 for(let i=0;i<list.length;i++){current.i=i;exam();check(k+i)}
 finish();check(k+'review');result();check(k+'result')
 }
 return issues
 })
 assert.deepEqual(overflow,[])
 }
 assert.deepEqual(errors,[])
 console.log('PASS')
}finally{await b.close()}
})()
