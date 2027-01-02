// Exercise the scheduled notification against in-memory storage; never send a push.
const fs=require('node:fs'),assert=require('node:assert/strict')
const code=fs.readFileSync('family-api/api/report.js','utf8').replace(/^import .*$/gm,'').replace('export default async function','async function')
const example={endpoint:'https://fcm.googleapis.com/mock',keys:{auth:'a'.repeat(22),p256dh:'p'.repeat(87)}}
const db={phones:[{...example,weekly:true},{...example,endpoint:'https://fcm.googleapis.com/other'}]}
const sent=[]
const mock={
 process:{env:{CRON_SECRET:'mock'}},
 list:async()=>({blobs:[{pathname:'feedback/test.json'}]}),
 get:async()=>({stream:JSON.stringify(db),blob:{etag:'v1'}}),
 put:async(k,doc)=>Object.assign(db,JSON.parse(doc)),
 sendNotification:async(p,v)=>sent.push({endpoint:p.endpoint,data:JSON.parse(v)})
}
const handler=Function(...Object.keys(mock),code+'\nreturn report')(...Object.values(mock))
async function job(token){
 let status
 const res={setHeader(){},status(n){status=n;return this},json(){},end(){}}
 await handler({method:'GET',headers:{authorization:'Bearer '+token}},res)
 return status
}
;(async()=>{
 assert.equal(await job('bad'),401)
 assert.equal(sent.length,0)
 assert.equal(await job('mock'),200)
 assert.equal(await job('mock'),200)
 assert.deepEqual(sent,[{endpoint:example.endpoint,data:{test:false,kind:'weekly'}}])
 console.log('PASS · weekly schedule requires authorization, opt-in and once per day')
})()
