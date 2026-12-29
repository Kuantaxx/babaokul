// Run between two builds after changing the geometry, initial view or lighting.
const {chromium}=require('playwright')
const {writeFileSync}=require('node:fs')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({viewport:{width:1400,height:1000},deviceScaleFactor:1.6,offline:true})
  await p.goto(pathToFileURL(__dirname+'/index.html').href)
  await p.evaluate(()=>labView(3))
  await p.addStyleTag({content:'.cellFrame{width:708px!important;height:600px!important}'})
  for(const [i,id] of ['animal','leaf'].entries()){
   const url=await p.evaluate(i=>{
    document.querySelector('[data-plant="'+i+'"]').click()
    if(document.querySelector('.fixedCell'))throw Error('WebGL2 gerekli')
    return document.querySelector('#cutaway').toDataURL('image/webp',.96)
   },i)
   const data=Buffer.from(url.split(',')[1],'base64')
   if(data.length<10000||!url.startsWith('data:image/webp'))throw Error('Kesit alınamadı')
   writeFileSync(__dirname+'/src/space/'+id+'.webp',data)
  }
 }finally{await browser.close()}
})()
