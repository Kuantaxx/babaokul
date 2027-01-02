const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const http=require('node:http')
const fs=require('node:fs')
const path=require('node:path')
;(async()=>{
 const files=process.env.LOCAL_MODEL
 const requests=[]
 const server=http.createServer((req,res)=>{
  const {pathname}=new URL(req.url,'http://localhost')
  const name=path.basename(pathname)
  let file=pathname==='/'?'index.html':'teacher/'+name
  if(files&&pathname.startsWith('/onnx-community/'))file=path.join(files,name==='model_quantized.onnx'?'model.onnx':name)
  if(!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end()
  res.setHeader('Content-Type',file.endsWith('.wasm')?'application/wasm':/\.m?js$/.test(file)?'text/javascript':file.endsWith('.html')?'text/html':'application/octet-stream')
  if(files&&name==='worker.js')return res.end(fs.readFileSync(file,'utf8').replace('env.allowLocalModels=false','env.remoteHost=self.location.origin+"/";env.allowLocalModels=false').replace('catch{','catch(e){console.error(e);'))
  res.setHeader('Content-Length',fs.statSync(file).size)
  fs.createReadStream(file).pipe(res)
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:768,height:1024},hasTouch:true,isMobile:true})
  const base=process.env.LIVE?'https://kuantaxx.github.io/babaokul/':'http://127.0.0.1:'+server.address().port+'/'
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(files&&m.type()==='error')console.log(m.text().slice(0,250))})
  p.on('request',r=>requests.push([r.method(),r.url()]))
  p.setDefaultTimeout(7000)
  await p.goto(base+'?sayfa=arkadas&v='+Date.now(),{timeout:60000})
  const ask=async text=>{
   await p.fill('#mentorAsk textarea',text)
   await p.click('#mentorAsk .primary')
  }
  assert.ok(!requests.some(([,u])=>u.includes('/teacher/')||u.includes('huggingface')))
  if(files){
   await p.click('#mentorAI summary')
   await p.click('#mentorLoad')
   await p.waitForFunction(()=>/açık ·|açılamadı/.test(document.querySelector('#mentorState').textContent),null,{timeout:120000})
   assert.match(await p.innerText('#mentorState'),/açık ·/)
  }
  await ask('Kesirlerde payda nedir?')
  assert.match(await p.innerText('#mentorLog'),/eş parça/)
  if(files){
   await p.waitForFunction(()=>!document.querySelector('#mentorAsk .primary').disabled,null,{timeout:130000})
   console.log(await p.innerText('#mentorLog'))
   assert.match(await p.innerText('#mentorLog'),/Yapay zekâ ·/)
   assert.doesNotMatch(await p.innerText('#mentorLog'),/\(30\)/)
   await p.click('#mentorLoad')
  }else{
   await p.route('**/teacher/worker.js',r=>r.abort())
   await p.click('#mentorAI summary')
   await p.click('#mentorLoad')
   await p.waitForFunction(()=>document.querySelector('#mentorState').textContent.includes('açılamadı'))
  }
  await ask('Daha kolay anlat')
  assert.match(await p.innerText('#mentorLog'),/pizza/)
  await p.getByText('Bana soru sor',{exact:true}).click()
  assert.equal(await p.locator('#mentorLog button').count(),4)
  for(const btn of await p.locator('#mentorLog button').all())if(await btn.isEnabled())await btn.click()
  assert.match(await p.innerText('#mentorLog'),/Doğru!/)
  await p.selectOption('#tutorCourse','fen')
  assert.equal(await p.innerText('#mentorLog'),'')
  await ask('Hücre zarı')
  assert.match(await p.innerText('#mentorLog'),/bitki/)
  await p.click('#mentorPen')
  const draw=async(paths,selector='.inkNotePage')=>{
   const el=p.locator(selector)
   if(selector==='.inkNotePage')await el.evaluate(el=>el.scrollIntoView({block:'center'}))
   const box=await el.boundingBox()
   for(const points of paths){
    let j=0
    for(const [x,y] of points){
     await p.mouse.move(box.x+x,box.y+y,{steps:j?4:1})
     if(!j++)await p.mouse.down()
    }
    await p.mouse.up()
   }
  }
  await draw([[[40,95],[55,45],[71,94]],[[48,76],[65,76]],[[86,45],[102,70],[120,45]],[[102,70],[101,95]]])
  const read=async expected=>p.waitForFunction(s=>document.querySelector('.handReader textarea')?.value===s,expected,{timeout:2500}).catch(async()=>assert.equal(await p.inputValue('.handReader textarea'),expected))
  await read('AY')
  await p.click('.handApply')
  assert.equal(await p.inputValue('#mentorAsk textarea'),'AY')
  await p.click('#mentorAsk .primary')
  assert.match(await p.innerText('#mentorLog'),/Güneş/)
  await p.click('#teacherClear')
  await p.selectOption('#tutorCourse','mat')
  await p.screenshot({path:'/tmp/yk-mentor.png'})
  for(const width of [320,375,768]){
   await p.setViewportSize({width,height:1024})
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  }
  await ask('48÷0')
  assert.match(await p.innerText('#mentorLog'),/sıfıra/)
  await ask('13×7=90')
  assert.match(await p.innerText('#mentorLog'),/= 91/)
  const sum=[[[45,42],[44,98]],[[70,69],[105,69]],[[88,49],[88,91]],[[135,44],[134,97]],[[159,58],[197,58]],[[160,79],[198,79]],[[225,51],[236,42],[252,44],[258,53],[255,62],[223,97],[260,97]]]
  await p.evaluate(()=>mathDesk('islem'))
  await p.click('.mdReference summary')
  await draw(sum)
  await read('1+1=2')
  await p.click('.handApply')
  await p.click('.mdPage form .primary')
  assert.match(await p.innerText('.mdFeedback'),/doğru/)
  await p.evaluate(()=>{course='mat';form=5;scenario=0;begin();document.querySelector('#answer').value='Önceki';document.querySelector('#answer').dispatchEvent(new Event('input'))})
  await p.click('[data-act=handMode]')
  const tool=k=>p.click('[data-ink='+k+']')
  await tool('kit');await tool('read')
  assert.equal(await p.locator('#teacher').count(),0)
  await draw(sum,'.inkLayer')
  await read('1+1=2')
  await p.fill('.handReader textarea','Yeni')
  await p.screenshot({path:'/tmp/yk-read.png'})
  await p.click('.handApply')
  assert.equal(await p.inputValue('#answer'),'Önceki\nYeni')
  assert.equal(await p.evaluate(()=>current.ink[0].lines.length),sum.length)
  assert.deepEqual(errors,[])
  assert.ok(requests.every(([method,url])=>method==='GET'&&url.startsWith(base)),JSON.stringify(requests.slice(-4)))
  console.log('PASS · teacher, practice, local handwriting, maths, confirmed answer, preserved ink')
 }finally{await b.close();server.close()}
})()
