const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const http=require('node:http')
const fs=require('node:fs')
const path=require('node:path')
;(async()=>{
 const server=http.createServer((req,res)=>{
  const {pathname}=new URL(req.url,'http://localhost')
  const file=pathname==='/'?'index.html':pathname.slice(1)
  if(file!=='index.html'&&!/^(teacher|handwriting)\/[a-z0-9.-]+$/.test(file)||!fs.existsSync(file))return res.writeHead(404).end()
  const type={'.html':'text/html','.mjs':'application/javascript','.js':'application/javascript','.wasm':'application/wasm'}
  res.setHeader('Content-Type',type[path.extname(file)]||'application/octet-stream')
  fs.createReadStream(file).pipe(res)
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const base=process.env.LIVE?'https://kuantaxx.github.io/babaokul/':'http://127.0.0.1:'+server.address().port+'/'
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:768,height:1024},hasTouch:true,isMobile:true})
  const errors=[],requests=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>requests.push([r.method(),r.url()]))
  await p.goto(base+'?sayfa=arkadas&v='+Date.now(),{timeout:100000})
  await p.click('#mentorPen')
  const select='.handMode',out='.handReader textarea'
  await p.selectOption(select,'script')
  assert.ok(!requests.some(([,url])=>url.includes('/handwriting/')))
  // Independent examples, written as continuous pen curves with detached marks.
  const fixture=await p.evaluate(()=>{
   let paths=[
   'M5 52 Q31 39 20 34 C8 30 5 63 29 50 Q54 5 42 6 Q33 7 32 43 C33 69 52 36 52 33 L51 54 Q65 13 65 53 Q80 15 80 49 Q81 59 90 48 C93 31 104 31 104 37 C91 25 81 65 99 50 L105 34 Q101 66 118 47',
   'M29 29 C18 10 2 50 16 49 Q23 49 30 23 Q24 63 42 23 L41 47 C61 -2 51 47 59 47 Q65 43 71 23 L70 47 C88 -2 82 47 90 46 Q112 26 104 24 C94 21 85 61 119 42',
   'M2 44 Q15 34 19 20 C34 39 20 52 13 41 Q33 51 44 22 C31 61 52 44 58 22 Q53 61 75 34',
   'M12 10 L11 51 L12 41 L31 28 M13 40 Q27 55 34 46 C35 17 56 24 53 32 C42 16 25 59 46 48 L54 27 Q53 71 70 20 C78 -4 60 14 64 41 Q69 57 90 30 C92 18 70 31 79 47 Q87 57 101 29 L101 50 Q116 3 114 50 Q130 7 130 45 Q133 55 142 44'
   ]

   paths.push('M22 30 C11 21 0 58 25 46 M14 48 L14 55 L10 57 M36 29 L36 50 M36 18 l1 0 M68 30 C50 20 43 57 69 46 M58 50 L58 55 L54 58 M82 39 Q109 40 97 30 C78 16 74 60 101 47 M114 5 L114 51 M130 26 L115 38 L130 50')
   const stroke=(d,x=0,y=0)=>{
    const path=document.createElementNS('http://www.w3.org/2000/svg','path')
    path.setAttribute('d',d)
    const points=[]
    for(let i=0;i<=path.getTotalLength();i+=1.5){
     const pt=path.getPointAtLength(i)
     points.push([x+pt.x,y+pt.y])
    }
    return ['pen',0,3.5,inkPack(points)]
   }
   const asInk=(d,x,y)=>d.split('M').slice(1).map(v=>stroke('M'+v,x,y))
   const single=['M40 45 L40 90','M40 45 L40 90 M40 22 l.1 0','M60 32 C25 7 14 82 59 62 M39 65 L40 72 L35 76','M15 21 C12 91 59 87 57 21 L57 71 M18 9 l1 0 M52 9 l1 0','M56 16 C16 0 10 57 58 44 L57 20 L55 60 Q51 79 21 71 M23 2 Q39 12 50 1','M57 19 C32 -1 -4 30 45 39 C79 49 37 80 16 60 M38 66 L36 74 L31 77','M36 20 C6 20 5 78 36 78 C68 78 69 20 36 20 M23 9 l1 0 M48 9 l1 0']
   return {single:single.map(d=>asInk(d,10,5).map(line=>inkUnpack(line[3]))),points:paths.map(d=>asInk(d,10,5).map(line=>inkUnpack(line[3])))}
  })
  const el=p.locator('.inkNotePage')
  await el.evaluate(e=>e.scrollIntoView({block:'center'}))
  const area=await el.boundingBox()
  const stroke=fixture.points[0][0]
  for(let i=0;i<stroke.length;i+=2){
   const [x,y]=stroke[i]
   await p.mouse.move(area.x+x*area.width/600,area.y+y*area.width/600)
   if(!i)await p.mouse.down()
  }
  await p.mouse.up()
  const read=async value=>p.waitForFunction(v=>document.querySelector('.handReader textarea').value===v,value,{timeout:process.env.LIVE?110000:14000}).catch(async()=>assert.equal(await p.inputValue(out),value,await p.innerText('.handReader')))
  await read('elma')
  await p.screenshot({path:'/tmp/baba-script-ui.png'})
  await p.click('.handApply')
  assert.equal(await p.inputValue('#mentorAsk textarea'),'elma')
  const results=await p.evaluate(async({points,single})=>{
   const pen=(path,x=0,y=0)=>['pen',0,3.5,inkPack(path.map(([a,b])=>[x+a,y+b]))]
   const words=[]
   for(const group of points)words.push((await readScript(group.map(v=>pen(v)),false))[0][0])
   const letters=[]
   for(const group of single)letters.push((await readScript(group.map(v=>pen(v)),true))[0][0])
   const multi=await readScript([pen(points[0][0]),pen(points[1][0],145),pen(points[2][0],0,90)],false)
   return {words,letters,multi:multi.map(row=>row[0])}
  },fixture)
  console.log(results)
  assert.deepEqual(results.words,['elma','anne','su','kalem','çiçek'])
  assert.deepEqual(results.letters,[...'ıiçüğşö'])
  assert.deepEqual(results.multi,['elma anne','su'])
  await p.evaluate(points=>{
   course='mat';form=5;scenario=0;begin()
   current.ink={0:{lines:points.map(v=>['pen',0,3.5,inkPack(v)]),paper:1,extra:0}}
   current.handMode=true;exam()
  },fixture.points[4])
  await p.click('[data-ink=kit]')
  await p.click('[data-ink=read]')
  await p.selectOption(select,'lower')
  await read('çiçek')
  await p.evaluate(()=>{
   document.querySelector('.handRefresh').click()
   const out=document.querySelector('.handReader textarea')
   out.value='cicek'
   out.dispatchEvent(new Event('input'))
  })
  await p.waitForTimeout(600)
  assert.equal(await p.inputValue(out),'cicek')
  for(const index of [0,2]){
   await p.locator(out).evaluate((el,j)=>el.setSelectionRange(j,j+1),index)
   await p.locator('.handChars button').first().tap()
  }
  assert.equal(await p.inputValue(out),'çiçek')
  for(const width of [375,768]){
   await p.setViewportSize({width,height:960})
   assert.ok(await p.evaluate(()=>document.querySelector('.inkOptions').scrollWidth<=innerWidth+1))
  }
  await p.click('.handApply')
  assert.equal(await p.inputValue('#answer'),'çiçek')
  assert.equal(await p.evaluate(()=>current.ink[0].lines.length),fixture.points[4].length)
  assert.deepEqual(errors,[])
  assert.ok(requests.every(([method,url])=>method==='GET'&&url.startsWith(base)))
  console.log('PASS · connected words, multi-line, Turkish letters, edit lock, answer transfer, same-origin GET only')
 }finally{await b.close();server.close()}
})()
