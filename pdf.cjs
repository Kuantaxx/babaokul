const {chromium}=require('playwright')
const mathExtra=process.argv.includes('--math-extra')
const masal=process.argv.includes('--masal')
const three=process.argv.includes('--three')
const focus=process.argv.includes('--focus')
const contextOnly=process.argv.includes('--f')?6:three||process.argv.includes('--e')?5:process.argv.includes('--alternative')?3:process.argv.includes('--context')?2:0
const url=require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage()
 await p.goto(url)
 await p.emulateMedia({media:'print'})
 for(const answers of [true,false]){
 await p.evaluate(({answers,contextOnly,focus,three,masal,mathExtra})=>{
 document.title=answers?'Yazılı Kulübü · Cevap anahtarları':'Yazılı Kulübü · Denemeler'
 document.querySelector('#paper').innerHTML=(mathExtra?['mat']:masal?['masal']:three?['mat','de','pey']:focus?['din','de','pey']:Object.keys(tables).filter(k=>k!=='masal')).flatMap(k=>tables[k].flatMap((_,i)=>(mathExtra?[7,8,9,10]:masal?[5,6,0,1,2,3]:focus?(k==='din'?[5,2,3]:[2,3,0,1]):contextOnly?[contextOnly]:[0,1]).map(f=>paper(k,i,f,answers)))).join('')+(!three&&contextOnly===5?partSheet('din',-1,bonusList,answers):'')
 },{answers,contextOnly,focus,three,masal,mathExtra})
 await p.evaluate(()=>Promise.all([document.fonts.ready,...Array.from(document.querySelectorAll('#paper img'),im=>im.decode())]))
 await p.pdf({path:__dirname+'/.'+(answers?'keys':'questions')+'.pdf',printBackground:true,preferCSSPageSize:true,outline:true,displayHeaderFooter:true,headerTemplate:'<div></div>',footerTemplate:'<div style="text-align:center;font:10px Arial;color:#565656;width:100%">Yazılı Kulübü &nbsp; • &nbsp; 2026–2027 &nbsp; • &nbsp; 5. sınıf &nbsp; &nbsp; | &nbsp; &nbsp; <span class="pageNumber"></span> / <span class="totalPages"></span></div>'})
 }
}finally{await b.close()}
require('node:child_process').execFileSync('python3',[__dirname+(masal||mathExtra||contextOnly>=5||focus?'/e-pages.py':'/bookmarks.py'),...process.argv.slice(2)],{stdio:'inherit'})
})()
