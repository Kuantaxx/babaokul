const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const http=require('node:http')
const fs=require('node:fs')
const path=require('node:path')
;(async()=>{
 const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost')
  const file=url.pathname==='/'?'index.html':'reader/'+path.basename(url.pathname)
  const type=file.endsWith('.js')?'application/javascript':file==='index.html'?'text/html':'application/octet-stream'
  if(!fs.existsSync(path.join(__dirname,file))){res.writeHead(404);res.end();return}
  res.writeHead(200,{'Content-Type':type});fs.createReadStream(path.join(__dirname,file)).pipe(res)
 })
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage(),sample=await b.newPage()
  await sample.setContent('<p style="font:42px Arial;padding:50px">Bahçede yedi çiçek var.</p>')
  const png=await sample.locator('p').screenshot(),pdf=await sample.pdf()
  const base=process.env.LIVE?'https://kuantaxx.github.io/babaokul/':'http://127.0.0.1:'+server.address().port+'/'
  const transmitted=[]
  p.on('request',r=>{if(r.method()!=='GET'||(r.url().startsWith('http')&&!r.url().startsWith(base)))transmitted.push(r.url().slice(0,90))})
  p.on('pageerror',e=>console.error(e.message))
  await p.goto(base+'?sayfa=yil&v='+Date.now(),{timeout:60000})
  for(const [name,mimeType,buffer] of [['text.pdf','application/pdf',pdf],['photo.png','image/png',png]]){
   await p.setInputFiles('#yearSource',{name,mimeType,buffer})
   await p.locator('#yearPreview button').first().click()
   await p.waitForSelector('#yearPreview button:enabled',{timeout:60000})
   const value=await p.locator('#yearPreview textarea').inputValue()
   assert.match(value,/yedi/i,await p.innerText('#yearPreview'))
   await p.locator('#yearPreview button').last().click()
   assert.match(await p.inputValue('#yearCard [name=title]'),/____/)
  }
  assert.deepEqual(transmitted,[])
  console.log('PASS · PDF text, image OCR, editable flashcard, same-origin GET only')
 }finally{await b.close();server.close()}
})()
