const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:320,height:800},offline:true})
  p.setDefaultTimeout(3500)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
  const open=name=>p.evaluate(name=>storyView(name),name)
  const width=()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
  await open('tale')
  await p.click('#drawTale')
  assert.equal(await width(),0)
  await p.fill('#talePart','Önce <bir> varmış.')
  await p.reload()
  await open('tale')
  assert.equal(await p.inputValue('#talePart'),'Önce <bir> varmış.')
  for(let i=1;i<5;i++){
   await p.click('#taleNext')
   await p.fill('#talePart','Yaşarmış.')
  }
  await p.fill('#taleWhy','Yıldız.')
  await p.fill('#taleTitle','Yıldız')
  await p.click('#taleRead')
  assert((await p.innerText('article')).includes('<bir>'))
  await p.click('#taleReturn')
  await p.click('#taleNext')
  assert.equal(await p.locator('#taleShelf summary').count(),1)
  await open('cases')
  assert.equal(await width(),0)
  await p.click('#valueTip')
  for(const [v,e] of [[1,0],[2,1],[0,2],[2,0],[0,1],[1,2]]){
   await p.click('[data-value="'+v+'"]')
   await p.click('[data-value="'+e+'"]')
   assert.equal(await width(),0)
   await p.click('#nextValue')
  }
  assert.deepEqual(await p.evaluate(()=>ui.activity.map(x=>x.solo)),[null,false,true,true,true,true,true])
  assert.deepEqual(errors,[])
  console.log('PASS · Masal taslağı, kitaplık, altı olay kartı ve etkinlik kaydı')
 }finally{await b.close()}
})()
