const {chromium}=require('playwright')
const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const assert=require('node:assert/strict')
;(async()=>{
 const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost')
  const name=url.pathname.slice(1)||'index.html'
  if(!/^(?:(?:reader|teacher|handwriting)\/)?[\w.-]+$/.test(name)||!fs.existsSync(name)||!fs.statSync(name).isFile())return res.writeHead(404).end()
  const type={'.html':'text/html','.js':'application/javascript','.mjs':'application/javascript','.wasm':'application/wasm','.webmanifest':'application/manifest+json'}
  res.setHeader('Content-Type',type[path.extname(name)]||'application/octet-stream')
  fs.createReadStream(name).pipe(res)
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const base=process.env.LIVE?'https://kuantaxx.github.io/babaokul/':'http://127.0.0.1:'+server.address().port+'/'
 const b=await chromium.launch({channel:'chrome',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']})
 const errors=[]
 try{
  const p=await b.newPage({viewport:{width:768,height:1024},isMobile:true,hasTouch:true})
  p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
  p.setDefaultTimeout(7000)
  await p.goto(base+'?sayfa=bugun&v='+Date.now(),{timeout:90000})
  const act=a=>p.locator('main [data-act="'+a+'"]').first().click()
  await p.waitForSelector('#studio')
  await p.screenshot({path:'/tmp/yk-day.png'})
  await p.selectOption('#studyLength','15')
  await p.check('[data-daily="1"]')
  assert.equal(await p.locator('[data-daily]').count(),3)
  await act('studioMath')
  for(let i=0;i<5;i++){
   await p.click('[data-board="'+i+'"]')
   await p.click('#boardStep')
   await p.click('#boardOther')
   await p.fill('#boardTask input','0')
   await p.click('#boardTask form button')
   assert.ok((await p.innerText('#boardTask [role=status]')).length)
   await p.click('#boardNew')
  }
  if(!process.env.LIVE)assert.deepEqual(await p.evaluate(()=>{
   const missed=[]
   for(const k of keys.filter(k=>tables[k]?.length)){
    studioQuiz(k)
    const codes=[...new Set(tables[k].flat())]
    document.querySelector('#topicText').value=codes.join(' ')
    document.querySelector('#topicFind').click()
    const counts=[...document.querySelectorAll('#topicMatches input[type=number]')]
    if(counts.length!==codes.length||counts.some(n=>!+n.max))missed.push([k,counts.length,codes.length])
   }
   return missed
  }),[])
  await p.evaluate(()=>studioQuiz('mat'))
  await p.fill('#topicText','çevre')
  await p.click('#topicFind')
  assert.ok(await p.locator('#topicMatches input').count())
  await p.fill('#topicText','MAT.5.3.7 ve MAT.5.1.1')
  await p.click('#topicFind')
  assert.equal(await p.locator('#topicMatches input[type=number]').count(),2)
  await p.click('#topicMatches section button')
  assert.match(await p.innerText('main'),/Konu dağılımı provası/)
  assert.deepEqual(await p.evaluate(()=>current.q.map(x=>x.code)),['MAT.5.3.7','MAT.5.1.1'])
  await p.evaluate(()=>studioQuiz('mat'))
  await p.click('#beginAdaptive')
  await p.evaluate(()=>{pickChoice(getQ(current.q[0]).correct)})
  await act('go:1')
  assert.ok(await p.evaluate(()=>current.adaptive.level===2&&new Set(current.q.map(tagOf)).size===current.q.length))
  await p.evaluate(()=>{finish();current.reflections={1:2};save();studyDay()})
  assert.match(await p.innerText('.studySummary'),/İşlemde takıldım/)
  await act('studioLab')
  await p.screenshot({path:'/tmp/yk-orbits.png'})
  for(let i=0;i<6;i++){
   await p.click('[data-bench="'+i+'"]')
   const control=p.locator('#newControls input').first()
   await control.evaluate(el=>{if(el.type==='range')el.value=el.max;else el.checked=!el.checked;el.dispatchEvent(new Event('input',{bubbles:true}))})
   await p.fill('#labBefore','Tahmin')
   await p.fill('#labAfter','Notum')
   await p.click('#labKeep')
   assert.match(await p.innerText('#newRecord'),/Notum/)
  }
  await p.evaluate(()=>studioPlay())
  await p.click('[data-island="mat"]')
  for(let i=0;i<3;i++){await p.locator('[data-island-answer]').first().click();await p.click('#islandPlay .primary')}
  assert.ok(await p.isEnabled('[data-island="tur"]'))
  await p.evaluate(()=>tutorView(null,'mat'))
  await p.fill('#mentorAsk textarea','Kesirler')
  await p.click('#mentorAsk .primary')
  await p.getByText('Sana anlatayım',{exact:true}).click()
  await p.fill('#mentorLog textarea','Payda eş parçaların sayısıdır.')
  await p.click('#mentorLog form button')
  assert.match(await p.innerText('#mentorLog'),/karşılaştır/)
  await p.click('#mentorPen')
  await p.click('[data-more-paper]')
  assert.equal(await p.locator('[aria-label="Defter sayfası"]').inputValue(),'4')
  if(!process.env.LIVE){
   const sample=await b.newPage()
   await sample.setContent('<p style="font:44px Arial;padding:20px">Kesirlerde payda nedir?</p>')
   await p.setInputFiles('#askPicture',{name:'test.png',mimeType:'image/png',buffer:await sample.locator('p').screenshot()})
   await p.locator('#askPicture').evaluate(el=>el.closest('details').open=true)
   await p.locator('#askPreview button').first().click()
   await p.locator('#askPreview button').last().click({timeout:42000})
   assert.match(await p.inputValue('#mentorAsk textarea'),/payda/i)
   await sample.close()
  }
  for(const width of [360,768]){
   await p.setViewportSize({width,height:950})
   for(const open of ['studyDay()','studioMath()','studioQuiz()','studioLab()','studioPlay()','studioSafe()']){
    await p.evaluate(open)
    const w=await p.evaluate(()=>document.documentElement.scrollWidth)
    assert.ok(w<=width+1,open+' '+w+' > '+width)
   }
  }
  await p.check('#autoArchive')
  await p.waitForSelector('#archiveList button')
  await p.click('#archiveList button')
  await p.waitForSelector('#importPerson:visible')
  await p.keyboard.press('Escape')
  if(!process.env.LIVE){
   await p.click('#studioSafe summary')
   await p.click('#deviceMic')
   await p.waitForFunction(()=>document.querySelector('#deviceSound').textContent.includes('ses geldi'),null,{timeout:14000})
   assert.equal(await p.innerText('#deviceMic'),'Mikrofonu dene')
   await p.uncheck('#autoArchive')
   await p.check('#packExtras')
   await p.click('#prepareDevice')
   await p.waitForFunction(()=>document.querySelector('#packState').textContent.includes('hazır'),null,{timeout:25000})
   assert.match(await p.innerText('#deviceMessage'),/Otomatik yedekleme açık/)
   assert.ok(await p.isChecked('#autoArchive'))
   await p.context().setOffline(true)
   await p.goto(base+'?sayfa=bugun&offline=1')
   await p.waitForSelector('#studio')
   assert.equal(await p.locator('[data-daily]').count(),3)
   await p.goto(base+'?sayfa=liman&senaryo=5')
   await p.click('#portGo')
   assert.match(await p.innerText('.portTitle'),/Fener avı/)
   await p.goto(base+'?sayfa=us&senaryo=2')
   await p.click('#portGo')
   await p.waitForFunction(()=>document.querySelector('.baseLens canvas')?.getContext('2d').getImageData(100,100,1,1).data[3]===255)
   await p.goto(base+'?sayfa=hazine&senaryo=5')
   await p.click('#portGo')
   assert.match(await p.innerText('.portTitle'),/Bayrak atölyesi/)
  }
  assert.deepEqual(errors,[])
  console.log('PASS · studio, lesson, board, adaptive, labs, games, OCR, profile and backup')
 }finally{await b.close();server.close()}
})()
