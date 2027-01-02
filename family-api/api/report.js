import {createHash,timingSafeEqual} from 'node:crypto'
import {put,get,head,del,list,BlobPreconditionFailedError} from '@vercel/blob'
import {sendNotification} from 'web-push'
const valid=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s)
const equal=(s,t)=>valid(s)&&valid(t)&&timingSafeEqual(Buffer.from(s),Buffer.from(t))
const digest=s=>createHash('sha256').update(s).digest('hex')
const ciphertext=(s,n)=>typeof s==='string'&&s.length<=n&&/^[A-Za-z0-9+/]+=*$/.test(s)
const publicKey='BA4sHP76LKShAERQD_vBVIWj_nbFHMtPTiwWDlVKM-a6RXdstZd8GsmabhH-_i7sl5TnPK1TsgvjKzLAxZXAM-A'
const opts={access:'private',addRandomSuffix:false,contentType:'application/json'}
async function load(path){
 const file=await get(path,{access:'private',useCache:false})
 if(!file)return null
 return {value:await new Response(file.stream).json(),etag:file.blob.etag}
}
// Compressed GETs can carry a weak ETag. Confirm the stored object's
// version before a conditional write and keep the concurrency guard.
async function saveSettings(path,value,snapshot){
 let etag=snapshot?.etag
 if(etag?.startsWith('W/')){
  const stored=await head(path)
  if(stored.etag!==etag.slice(2))throw new BlobPreconditionFailedError()
  etag=stored.etag
 }
 return put(path,JSON.stringify(value),{...opts,...(etag?{ifMatch:etag,allowOverwrite:true}:{allowOverwrite:false})})
}
function subscription(s){
 if(typeof s?.endpoint!=='string'||s.endpoint.length>2048)return
 let url
 try{url=new URL(s.endpoint)}catch{return}
 if(url.protocol!=='https:'||url.username||url.password||url.port||url.hash)return
 if(!['fcm.googleapis.com','updates.push.services.mozilla.com','web.push.apple.com','push.apple.com'].includes(url.hostname)&&
    !/^[a-z0-9-]+\.(?:notify\.windows\.com|push\.apple\.com)$/.test(url.hostname))return
 const {auth,p256dh}=s.keys||{}
 if(typeof auth!=='string'||typeof p256dh!=='string'||!/^[\w-]{22}={0,2}$/.test(auth)||!/^[\w-]{87}=?$/.test(p256dh))return
 return {endpoint:url.href,keys:{auth,p256dh}}
}
async function notify(sub,test=false,ticket,kind){
 try{
  await sendNotification(sub,JSON.stringify({test,ticket,kind}),{TTL:test?300:86400,urgency:'high',timeout:6000,
   vapidDetails:{subject:'https://kuantaxx.github.io/babaokul/',publicKey,privateKey:process.env.PUSH_PRIVATE}})
  return 'sent'
 }catch(e){return [404,410].includes(e.statusCode)?'expired':'failed'}
}
// Opt-in weekly push. No answers, grade data or names appear in the message.
async function weekly(req,res){
 res.setHeader('Cache-Control','no-store')
 if(!process.env.CRON_SECRET||req.headers.authorization!=='Bearer '+process.env.CRON_SECRET)return res.status(401).end()
 const date=new Date().toISOString().slice(0,10)
 let cursor,sent=0
 do{
  const page=await list({prefix:'feedback/',cursor,limit:100})
  for(const item of page.blobs){
   const file=await load(item.pathname)
   if(!file||file.value.weeklySent===date)continue
   const targets=file.value.phones.filter(p=>p.weekly===true).map(subscription).filter(Boolean)
   if(!targets.length)continue
   try{
    await saveSettings(item.pathname,{...file.value,weeklySent:date},file)
   }catch(e){if(e instanceof BlobPreconditionFailedError)continue;throw e}
   const results=await Promise.all(targets.map(p=>notify(p,false,undefined,'weekly')))
   sent+=results.filter(r=>r==='sent').length
  }
  cursor=page.hasMore?page.cursor:null
 }while(cursor)
 return res.status(200).json({sent})
}
export default async function report(req,res){
 if(req.method==='GET')return weekly(req,res)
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
 const {id,op,box,grant,version,grader,previous,event,sub,ticket,returned}=req.body||{}
 if(!valid(id)||!token)return res.status(401).end()
 const path='reports/'+id+'.json',settings='feedback/'+id+'.json',delivery='delivery/'+id+'.json'
 const deny=()=>res.status(403).end(),bad=()=>res.status(400).end(),missing=()=>res.status(404).end()
 const ok=data=>res.status(200).json(data)
 try{
  if(op==='read'){
   if(!equal(digest(token),id))return deny()
   const [file,meta]=await Promise.all([load(path),load(settings)])
   if(!file)return missing()
   const data=file.value
   if(!equal(data.grant,id))return deny()
   const {grades=null,revision='',tasks=null,taskRevision=''}=meta?.value||{}
   return ok({...(version===data.version?{same:true}:data),grades,revision,tasks,taskRevision})
  }
  const parent=['assign','grade','subscribe','unsubscribe','test','prefs','weekly'].includes(op)
  if(!parent&&!equal(digest(token),process.env.TABLET_HASH))return deny()
  if(op==='check')return ok({ready:true})
  if(op==='remove'){
   await del([path,settings,delivery])
   return ok({removed:true})
  }
  const meta=await load(settings)
  const state=meta?.value||{phones:[],revision:'',grades:null}
  const store=()=>saveSettings(settings,state,meta)
  if(op==='feedback')return ok({grades:state.grades,revision:state.revision,tasks:state.tasks,taskRevision:state.taskRevision})
  const tablet=['tablet-prefs','tablet-test','tablet-subscribe','tablet-unsubscribe'].includes(op)
  if(parent||tablet){
   if(!meta)return missing()
   if(parent&&!equal(digest(token),state.grader))return deny()
   if(op==='assign'){
    if(!ciphertext(box,500000)||!valid(version)||!valid(ticket))return bad()
    if(previous!==(state.taskRevision||'')||req.body.gradeRevision!==state.revision)return res.status(409).end()
    state.tasks=box
    state.taskRevision=version
    await store()
    const alert=state.tablet?await notify(state.tablet,false,ticket,'assignment'):'off'
    return ok({saved:true,alert})
   }
   if(op==='grade'){
    if(!ciphertext(box,2000000)||!valid(version)||(ticket!==undefined&&!valid(ticket)))return bad()
    if(previous!==state.revision)return res.status(409).end()
    state.grades=box
    state.revision=version
    await store()
    // A saved assessment remains available even when delivery to the tablet fails.
    const alert=state.tablet&&ticket?await notify(state.tablet,false,ticket):'off'
    return ok({saved:true,alert})
   }
   const target=subscription(sub)
   if(!target)return bad()
   const action=tablet?op.slice(7):op
   const others=state.phones.filter(p=>p.endpoint!==target.endpoint)
   const active=tablet?state.tablet?.endpoint===target.endpoint:others.length!==state.phones.length
   const phone=state.phones.find(p=>p.endpoint===target.endpoint)
   if(action==='prefs')return ok({active,weekly:phone?.weekly===true})
   if(action==='weekly'){
    if(!phone||typeof req.body.weekly!=='boolean')return bad()
    phone.weekly=req.body.weekly
    await store()
    return ok({weekly:phone.weekly})
   }
   if(action==='test'){
    if(!active)return deny()
    const now=Date.now()
    const timer=tablet?'tabletTest':'lastTest'
    if(now-(state[timer]||0)<15000)return res.status(429).end()
    state[timer]=now
    await store()
    return ok({result:await notify(target,true)})
   }
   if(tablet){
    if(action==='subscribe')state.tablet=target
    else if(active)delete state.tablet
    await store()
    return ok({active:action==='subscribe'})
   }
   if(op==='subscribe'&&others.length>=4)return res.status(409).end()
   state.phones=op==='subscribe'?[...others,target]:others
   await store()
   return ok({active:op==='subscribe'})
  }
  if(op!=='save'||!equal(grant,id)||!ciphertext(box,4000000)||!valid(version)||(returned!==undefined&&(!valid(returned)||!valid(event)))||(event&&!valid(event))||(grader&&!valid(grader)))return bad()
  await put(path,JSON.stringify({box,grant,version}),{...opts,allowOverwrite:true})
  if(grader&&!state.grader){
   state.grader=grader
   await store()
  }
  if(!event)return ok({saved:true})
  // Only the tablet writes this receipt. Never modify the shared assessment
  // document to acknowledge a hand-in or hold it up on a concurrent edit.
  const previousDelivery=await load(delivery)
  if((previousDelivery?.value.event||state.event)===event)return ok({saved:true})
  if(state.phones.length){
   const results=await Promise.all(state.phones.map(p=>notify(p,false,returned,returned?'submitted':undefined)))
   if(results.includes('expired')){
    // Do not overwrite a newer grade or a recently added phone.
    const latest=await load(settings)
    if(latest?.value.revision===state.revision&&latest?.etag===meta?.etag){
     const expired=new Set(meta.value.phones.filter((_,i)=>results[i]==='expired').map(p=>p.endpoint))
     latest.value.phones=latest.value.phones.filter(p=>!expired.has(p.endpoint))
     await saveSettings(settings,latest.value,latest).catch(()=>{})
    }
   }
   const sent=results.includes('sent')
   if(!sent&&results.includes('failed'))return res.status(503).end()
   await put(delivery,JSON.stringify({event}),{...opts,allowOverwrite:true})
   return ok({saved:true,alert:sent?'sent':'failed'})
  }
  await put(delivery,JSON.stringify({event}),{...opts,allowOverwrite:true})
  return ok({saved:true})
 }catch(e){
  if(e instanceof BlobPreconditionFailedError)return res.status(409).end()
  return res.status(503).json({error:'storage'})
 }
}
