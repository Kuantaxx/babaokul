// Local line recognition. The worker only downloads fixed assets from this site.
import * as ort from './ort.min.mjs'
ort.env.wasm.numThreads=1
ort.env.wasm.wasmPaths=new URL('../teacher/',import.meta.url).href
async function loadInk(){
 const response=await fetch(new URL('./dict.txt',import.meta.url))
 if(!response.ok)throw Error('dictionary')
 const symbols=['',...(await response.text()).trimEnd().split(/\r?\n/),' ']
 const session=await ort.InferenceSession.create(new URL('./rec.onnx',import.meta.url).href,{executionProviders:['wasm']})
 return {symbols,session}
}
let assets
async function recognize({width,pixels}){
 const {session,symbols}=await(assets??=loadInk())
 const plane=48*width,tensor=new Float32Array(plane*3)
 for(let i=0;i<plane;i++)tensor[i]=pixels[i]/127.5-1
 tensor.copyWithin(plane,0,plane)
 tensor.copyWithin(plane*2,0,plane)
 const outputs=await session.run({[session.inputNames[0]]:new ort.Tensor('float32',tensor,[1,3,48,width])})
 const {dims,data}=outputs[session.outputNames[0]]
 if(dims[2]!==symbols.length)throw Error('dictionary mismatch')
 // Collapse equal neighbours before removing CTC blanks so doubled letters survive.
 const centers=[]
 let text='',last=-1,score=0,count=0
 for(let offset=0;offset<data.length;offset+=symbols.length){
  let best=0
  for(let j=1;j<symbols.length;j++)if(data[offset+j]>data[offset+best])best=j
  if(best&&best!==last){
   centers.push((offset/symbols.length+.5)/dims[1])
   text+=symbols[best]
   score+=data[offset+best]
   count++
  }
  last=best
 }
 return {text:text.trim().normalize('NFC'),centers:centers.slice(text.length-text.trimStart().length),score:score/Math.max(count,1)}
}
let latest
self.onmessage=async({data})=>{
 latest=data.id
 try{
  await(assets??=loadInk())
  const lines=[]
  for(const row of data.rows){
   const guesses=[]
   for(const image of row){
    if(latest!==data.id)return
    guesses.push(await recognize(image))
   }
   lines.push(guesses)
  }
  self.postMessage({id:data.id,lines})
 }catch{self.postMessage({id:data.id,error:true})}
}
