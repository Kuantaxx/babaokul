const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({viewport:{width:390,height:844}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
  const result=await p.evaluate(async()=>{
    const check=(t,m)=>{if(!t)throw Error(m)}
    const seen=new Set()
    let exams=0,gridsUsed=0
    for(const f of [5,6])for(const k of [...tegmCourses,...newCourses,'masal']){
     course=k;form=f;duration=0
     for(scenario=0;scenario<tables[k].length;scenario++){
      const list=questions(k,scenario,f)
      exams++
      for(const x of list){
       if(seen.has(tagOf(x)))continue
       seen.add(tagOf(x))
       const q=getQ(x)
       check(q.parts?.length>=2&&q.keys.length===q.parts.length,x.code)
       begin([x],true)
       const fields=[...main.querySelectorAll('[data-part]')]
       check(fields.length>=q.parts.length,x.code)
       gridsUsed+=main.querySelectorAll('.answerGrid').length
       await Promise.all([...main.querySelectorAll('img')].map(im=>im.decode()))
       check(document.documentElement.scrollWidth<=innerWidth+1,'width '+q.caption)
       fields.forEach((el,j)=>{el.value='örnek '+j;el.dispatchEvent(new Event('input'))})
       exam()
       check([...main.querySelectorAll('[data-part]')].every((f,j)=>f.value==='örnek '+j),'save '+q.caption)
       finish()
       const checks=[...main.querySelectorAll('input[type=checkbox]')]
       check(checks.length===q.parts.length,q.caption)
       checks.forEach(el=>el.click())
       check(sum(grade(current))===100,'puan '+x.code)
       historyList=[]
      }
     }
    }
    check(seen.size===228&&exams===104,'count')
    check(previousItems.size===22,'revizyon '+previousItems.size)
    check(tables.pey.map(s=>s.length).join(',')==='5,5,5,6,10','Siyer')
    check(new Set(tables.mat.flatMap((_,s)=>questions('mat',s,6).map(tagOf))).size===20,'Matematik')
    save();home()
    return {exams,items:seen.size,gridsUsed}
  })
  console.log(result)
  const click=a=>p.locator('[data-act="'+a+'"]').first().click({timeout:2500})
  await click('choose:fen');await click('begin');await click('go:1')
  await click('zoom')
  assert.equal(await p.locator('dialog[open] .largePicture svg').count(),1)
  await p.locator('dialog [data-act="close"]').click()
  await p.locator('#answer').fill('Uzama miktarı')
  await p.locator('[data-cell="0"]').first().fill('0 cm')
  await p.screenshot({path:'/tmp/new-fen-mobile.png',fullPage:true})
  await p.reload();await click('open:0')
  assert.equal(await p.inputValue('#answer'),'Uzama miktarı')
  assert.equal(await p.locator('[data-cell="0"]').first().inputValue(),'0 cm')
  await click('home');await click('choose:din');await click('supplement')
  assert.equal(await p.evaluate(()=>current.q.length),2)
  await click('finish');await click('review');await click('complete');await click('done')
  await click('retry')
  assert.equal(await p.evaluate(()=>current.q.length),2)
  await p.evaluate(()=>{
    const q=questions('tur',0,5)
    localStorage.setItem(key,JSON.stringify([{k:'tur',s:0,f:5,id:1,i:0,left:null,status:'exam',q,marks:q.map(()=>[false,false]),answers:q.map(()=>'Önceki yanıt'),flags:q.map(()=>false)}]))
  })
  await p.reload();await click('open:0')
  assert.equal(await p.inputValue('#answer'),'Önceki yanıt')
  assert.equal(await p.evaluate(()=>getQ(current.q[0]).caption),'Atölye notu')
  await click('home');await click('choose:tur');await click('begin')
  assert.equal(await p.evaluate(()=>getQ(current.q[0]).caption),'Bir duyguyu tanıyalım')
  await p.evaluate(()=>{
    const entries=newCourses.map((k,i)=>{
      const q=questions(k,0,5)
      return {k,s:0,f:5,revision:2,id:i+10,i:0,left:null,status:'exam',q,marks:q.map(()=>[false,false]),answers:q.map(()=>'Eski yanıt'),flags:q.map(()=>false)}
    })
    localStorage.setItem(key,JSON.stringify(entries))
  })
  await p.reload()
  for(const [i,title] of ['Çadırın iskeleti','Schülerausweis','Müzenin bilgi kartı'].entries()){
   await click('stats');await click('open:'+i)
   assert.equal(await p.inputValue('#answer'),'Eski yanıt')
   assert.equal(await p.evaluate(()=>getQ(current.q[0]).caption),title)
   await click('home')
  }
  await click('choose:de');await click('scenario:5');await click('begin')
  await p.locator('audio').evaluate(el=>{el.muted=true;return el.play()})
  assert.equal(await p.locator('.answerGrid').count(),2)
  assert.equal(await p.evaluate(()=>paper('de',5,5,true).includes('Meine Mutter ist Pilotin.')),true)
  assert.equal(await p.evaluate(()=>paper('de',5,5,false).includes('Meine Mutter ist Pilotin.')),false)
  assert.deepEqual(errors,[])
  console.log('PASS')
 }finally{await browser.close()}
})()
