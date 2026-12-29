import {createHash,timingSafeEqual} from 'node:crypto'
import {put,get,del} from '@vercel/blob'
const valid=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s)
const equal=(s,t)=>valid(s)&&valid(t)&&timingSafeEqual(Buffer.from(s),Buffer.from(t))
const digest=s=>createHash('sha256').update(s).digest('hex')
export default async function report(req,res){
 const origin='https://kuantaxx.github.io'
 res.setHeader('Cache-Control','private, no-store, max-age=0')
 res.setHeader('Vary','Origin')
 res.setHeader('X-Content-Type-Options','nosniff')
 if(req.headers.origin&&req.headers.origin!==origin)return res.status(403).end()
 res.setHeader('Access-Control-Allow-Origin',origin)
 res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS')
 res.setHeader('Access-Control-Allow-Headers','Authorization, Content-Type')
 res.setHeader('Access-Control-Max-Age','3600')
 if(req.method==='OPTIONS')return res.status(204).end()
 if(req.method!=='POST')return res.status(405).end()
 const token=req.headers.authorization?.match(/^Bearer ([a-f0-9]{64})$/)?.[1]
 const {id,op,box,grant,version}=req.body||{}
 if(!valid(id)||!token)return res.status(401).end()
 const path='reports/'+id+'.json'
 try{
  if(op==='read'){
   // The random read capability also identifies the record, so a bad request costs no Blob read.
   if(!equal(digest(token),id))return res.status(403).end()
   const file=await get(path,{access:'private',useCache:false})
   if(!file)return res.status(404).end()
   const data=await new Response(file.stream).json()
   if(!equal(data.grant,id))return res.status(403).end()
   return res.status(200).json(version===data.version?{same:true}:data)
  }
  if(!equal(digest(token),process.env.TABLET_HASH))return res.status(403).end()
  if(op==='check')return res.status(200).json({ready:true})
  if(op==='remove'){
   await del(path)
   return res.status(200).json({removed:true})
  }
  if(op!=='save'||!equal(grant,id)||typeof box!=='string'||box.length>4000000||!/^[A-Za-z0-9+/]+=*$/.test(box)||!valid(version))return res.status(400).end()
  await put(path,JSON.stringify({box,grant,version}),{access:'private',allowOverwrite:true,addRandomSuffix:false,contentType:'application/json'})
  return res.status(200).json({saved:true})
 }catch{
  return res.status(503).json({error:'storage'})
 }
}
