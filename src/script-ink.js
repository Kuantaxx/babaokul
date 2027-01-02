// Group the student's pen strokes into writing lines. Short marks (dots, cedillas,
// crossbars) belong to a nearby letter, even if the pen added them much later.
function scriptRows(lines){
 const strokes=lines.filter(v=>v[0]==='pen').map(v=>handBounds([inkUnpack(v[3])]))
 if(!strokes.length)return []
 strokes.sort((a,b)=>b.h-a.h)
 const size=Math.max(6,strokes[Math.floor(strokes.length*.25)].h)
 const rows=[]
 for(const stroke of strokes){
  let closest,dist=Infinity
  const mark=stroke.h<.38*size
  for(const row of rows){
   const dy=Math.abs(row.y-stroke.y)
   if(dy>Math.max(size,row.h)*(mark?1.06:.69))continue
   const dx=Math.max(0,stroke.l-row.r,row.l-stroke.r)
   const gap=dy+(mark?Math.min(dx,size)*.4:0)
   if(gap<dist){closest=row;dist=gap}
  }
  if(closest){
   closest.paths.push(...stroke.paths)
   closest.l=Math.min(closest.l,stroke.l)
   closest.r=Math.max(closest.r,stroke.r)
  }else rows.push(stroke)
 }
 return rows.sort((a,b)=>a.y-b.y).map(row=>handBounds(row.paths))
}
function scriptImage(row,padding,weight){
 const canvas=document.createElement('canvas')
 const scale=(48-2*padding)/Math.max(row.h,5)
 const width=Math.max(48,Math.ceil((row.w*scale+18)/4)*4)
 canvas.width=width;canvas.height=48
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 ctx.fillStyle='#fff'
 ctx.fillRect(0,0,width,48)
 ctx.lineJoin=ctx.lineCap='round'
 ctx.translate(width/2,24)
 ctx.scale(scale,scale)
 ctx.translate(-(row.l+row.r)/2,-row.y)
 ctx.lineWidth=weight/scale
 for(const path of row.paths)ctx.stroke(new Path2D(inkPath(path)))
 const data=ctx.getImageData(0,0,width,48).data
 const pixels=new Uint8Array(width*48)
 for(let i=0;i<pixels.length;i++)pixels[i]=data[i*4]
 return {width,pixels,scale}
}
// Only a static worker and model are loaded. No ink, canvas or text is uploaded.
let scriptWorker,scriptIdle,scriptJob,scriptCounter=0
function closeScriptWorker(){
 clearTimeout(scriptIdle)
 scriptWorker?.terminate()
 scriptWorker=null
 scriptJob?.reject()
 scriptJob=null
}
function runScriptWorker(rows){
 if(location.protocol==='file:')throw Error('offline')
 if(!scriptWorker){
  scriptWorker=new Worker('./handwriting/read.js',{type:'module'})
  scriptWorker.onerror=e=>{if(e.currentTarget===scriptWorker)closeScriptWorker()}
  scriptWorker.onmessage=({data})=>{
   if(!scriptJob||data.id!==scriptJob.id)return
   if(data.error)return closeScriptWorker()
   scriptJob.resolve(data.lines)
   scriptJob=null
   clearTimeout(scriptIdle)
   scriptIdle=setTimeout(closeScriptWorker,90000)
  }
 }
 clearTimeout(scriptIdle)
 scriptIdle=setTimeout(closeScriptWorker,90000)
 scriptJob?.reject()
 return new Promise((resolve,reject)=>{
  scriptJob={id:++scriptCounter,resolve,reject}
  scriptWorker.postMessage({id:scriptJob.id,rows},rows.flat().map(r=>r.pixels.buffer))
 })
}
// The Latin recognizer often drops tiny Turkish marks. Reattach them by
// comparing pen positions to the CTC character positions, without a word list.
function scriptAccents(row,text,centers,image){
 const chars=[...text]
 const positions=centers.map(x=>(row.l+row.r)/2+(x-.5)*image.width/image.scale)
 const strokes=row.paths.map(p=>handBounds([p]))
 const short=strokes.filter(s=>s.h<=row.h*.32&&s.w<row.h*.65)
 const base=strokes.filter(s=>!short.includes(s)).sort((a,b)=>a.l-b.l)
 if(!base.length||!short.length||positions.length<chars.length)return text
 const letters=chars.map((c,i)=>({c,i})).filter(v=>v.c!==' ')
 if(base.length===letters.length)letters.forEach(({i},j)=>positions[i]=(base[j].l+base[j].r)/2)
 const above=[],below=[]
 for(const mark of short){
  const x=(mark.l+mark.r)/2
  const nearest=letters.reduce((a,b)=>Math.abs(positions[b.i]-x)<Math.abs(positions[a.i]-x)?b:a)
  const index=nearest.i
  if(Math.abs(positions[index]-x)>.58*row.h)continue
  const stem=base.find(s=>x>=s.l-.1*row.h&&x<=s.r+.1*row.h)
  if(!stem)continue
  if(mark.y<stem.t+.08*stem.h)(above[index]??=[]).push(mark)
  if(mark.y>=stem.b-.08*stem.h&&mark.h>.04*row.h&&mark.w<row.h*.38)below[index]=true
 }
 return chars.map((c,i)=>{
  const top=above[i]||[]
  const dots=top.filter(s=>s.w<.22*row.h&&s.h<.2*row.h)
  if(below[i])return ({c:'ç',C:'Ç',s:'ş',S:'Ş'})[c]||c
  if(dots.length>=2)return ({u:'ü',U:'Ü',o:'ö',O:'Ö'})[c]||c
  if(dots.length===1&&/^[ıI]$/.test(c))return c==='ı'?'i':'İ'
  if(top.some(s=>s.w>=.2*row.h&&s.h>=.025*row.h))return ({g:'ğ',G:'Ğ','9':'ğ'})[c]||c
  return c
 }).join('')
}
async function readScript(lines,lower){
 const pens=lines.filter(v=>v[0]==='pen')
 if(!pens.length)return []
 if(pens.length>400||pens.reduce((sum,line)=>sum+line[3].length,0)>600000)return null
 const rows=scriptRows(pens)
 if(rows.length>18||rows.some(r=>r.w>32*Math.max(r.h,5)))return null
 const groups=rows.map(row=>[scriptImage(row,6,2.7),scriptImage(row,9,2),scriptImage(row,4,3.6)])
 const predictions=await runScriptWorker(groups)
 return predictions.map((guesses,index)=>{
  const options=new Map()
  const row=rows[index]
  for(const [j,guess] of guesses.entries()){
   const text=lower?guess.text.toLocaleLowerCase('tr'):guess.text
   if(!text||guess.score<.35)continue
   const corrected=scriptAccents(row,text,guess.centers,groups[index][j])
   if(corrected!==text&&!options.has(text))options.set(text,{text,score:guess.score*.83,n:0})
   const entry=options.get(corrected)||{text:corrected,score:0,n:0}
   entry.score=Math.max(entry.score,guess.score)
   entry.n++
   options.set(corrected,entry)
  }
  if(lower&&row.w<1.25*row.h&&row.paths.length<=4){
   const raw=handMatch(row,'lower')
   const c=scriptAccents(row,raw,[.5],groups[index][0])
   if(c!=='?'&&!options.has(c))options.set(c,{text:c,n:1,score:.68})
  }
  if(row.w<1.25*row.h&&row.paths.length===3){
   const [stem,a,b]=row.paths.map(p=>handBounds([p])).sort((a,b)=>b.h-a.h)
   if([a,b].every(d=>d.y<stem.t&&Math.max(d.h,d.w)<.2*row.h)){
    for(const {text} of options.values()){
     const c=({u:'ü',ü:'ü',o:'ö',ö:'ö',U:'Ü',O:'Ö'})[text[0]]
     if(c){options.set(c,{text:c,n:4,score:1});break}
    }
   }
  }
  return [...options.values()].map(item=>{
   const foreign=/[^a-zA-ZçÇğĞıİöÖşŞüÜâîû0-9.,!?()'’" /:…-]/.test(item.text)
   return {...item,rank:item.score+.1*item.n-(foreign?.35:0)}
  }).sort((a,b)=>b.rank-a.rank).map(v=>v.text)
 })
}
