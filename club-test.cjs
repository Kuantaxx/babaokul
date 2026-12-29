const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const url=require('url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:390,height:910},offline:true,reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('request',r=>{if(r.url().startsWith('http'))errors.push(r.url())})
  const click=act=>p.locator('[data-act="'+act+'"]:visible').first().click()
  const sizes=async()=>{
   for(const width of [320,390,600,920,1260,1430]){
    await p.setViewportSize({width,height:910})
    const result=await p.evaluate(()=>[page,document.documentElement.scrollWidth-innerWidth])
    assert.ok(result[1]<=1,'width '+width+' '+result)
   }
  }
  p.setDefaultTimeout(5000)
  await p.goto(url)
  await click('learn')
  await sizes()
  for(const lang of ['eng','de']){
   await click('listen:'+lang)
   await sizes()
   for(let j=0;j<4;j++){
    const i=j+(lang==='de'?4:0)
    const correct=await p.evaluate(i=>clubTracks[i].slice(3),i)
    await p.waitForFunction(()=>document.querySelector('audio')?.duration>3)
    if(!j){
     await p.click('#slow')
     assert.equal(await p.evaluate(()=>main.querySelector('audio').playbackRate),.75)
     await p.click('.listenDesk summary')
    }
    for(let m=0;m<3;m++)await p.locator('.listenFields select').nth(m).selectOption({label:correct[m]})
    await p.click('.listenDesk .primary')
    assert.match(await p.innerText('.listenDesk [role=status]'),/Üçü de doğru/)
    if(j<3)await p.click('#advance')
   }
   await click('learn')
  }
  assert.equal(await p.evaluate(()=>ui.activity.filter(x=>x.solo).length),6)
  await click('journal')
  for(let i=0;i<5;i++){
   await click('observe:'+i)
   const inputs=p.locator('.jb textarea')
   await inputs.first().fill('Tahmin <deney> & not')
   if(i===4)await p.click('[data-phase="2"]')
   for(let j=0;j<2;j++){
    if(j)await p.click(['[data-cap="40"]','#labInc','#labDec','[data-plant="1"]','[data-phase="6"]'][i])
    if(i===1||i===2){await p.click('#labRun');await p.waitForSelector('#labRun:enabled')}
    await p.click('.jb [data-add]')
    if(!j&&i===0){
     await p.click('.jb [data-add]')
     assert.match(await p.innerText('.jb [role=status]'),/değiştir/)
     await p.reload();await click('learn');await click('journal');await click('observe:0')
     assert.equal(await inputs.first().inputValue(),'Tahmin <deney> & not')
    }
   }
   await inputs.last().fill('İki farklı ölçüm yaptım.')
   await p.click('.jb [data-save]')
   assert.equal(await p.locator('.journalSheet').count(),i+1)
  }
  await sizes()
  await p.evaluate(()=>window.print=()=>{})
  await p.click('#jbPrint')
  assert.equal(await p.locator('#paper article').count(),5)
  await p.click('[data-act="observe:0"]')
  await p.click('#labWhy')
  await p.fill('.jbWhy input','30')
  await p.selectOption('.jbWhy select','kg')
  await p.fill('.jbWhy textarea','Önce aralık değerini 50 / 10 ile buldum.')
  await p.click('.jbWhy button.primary')
  assert.match(await p.innerText('.jbWhy [role=status]'),/Birimi/)
  await p.selectOption('.jbWhy select','N')
  await p.click('.jbWhy button.primary')
  await p.click('.jbWhy button.primary')
  assert.deepEqual(await p.evaluate(()=>ui.reasons[0].first),[true,false])
  await click('home');await click('choose:fen');await click('begin');await p.locator('main textarea').first().fill('5 < 9 & 9 > 2');await click('home')
  await click('profile');await click('profiles')
  assert.equal(await p.locator('#importPerson').isVisible(),false)
  const [download]=await Promise.all([p.waitForEvent('download'),p.click('#savePerson')])
  const buffer=fs.readFileSync(await download.path())
  await p.fill('#createPerson input','Ada')
  await Promise.all([p.waitForEvent('load'),p.click('#createPerson button')])
  assert.deepEqual(await p.evaluate(()=>[ui.nick,historyList.length,ui.journal?.length||0]),['Ada',0,0])
  await click('profile');await click('profiles')
  const load=buffer=>p.setInputFiles('#readPerson',{name:'test.json',mimeType:'application/json',buffer})
  await load(Buffer.from('{}'))
  await p.waitForFunction(()=>document.querySelector('#personHint').textContent.includes('geçerli'))
  assert.equal(await p.locator('#importPerson').isVisible(),false)
  await load(buffer)
  await p.waitForSelector('#importPerson:visible')
  await Promise.all([p.waitForEvent('load'),p.click('#importPerson')])
  assert.deepEqual(await p.evaluate(()=>[historyList.length,ui.journal.length,ui.activity.length]),[1,5,14])
  await click('profile');await click('profiles')
  assert.equal(await p.locator('.profileList button').count(),3)
  await Promise.all([p.waitForEvent('load'),p.locator('.profileList button').first().click()])
  assert.deepEqual(await p.evaluate(()=>[profileSuffix,historyList.length,ui.journal.length]),['',1,5])
  assert.ok(await p.evaluate(()=>historyList[0].answers[0].includes('5 < 9 & 9 > 2')))
  assert.deepEqual(errors,[])
  console.log('PASS · 5 deney defteri · 8 ses · birim ve açıklama · profil geçişi · yedek ve geri yükleme')
 }finally{await b.close()}
})()
