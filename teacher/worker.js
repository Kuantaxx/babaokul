// Only static model assets are fetched. Student input is never used to construct a URL.
import {env,pipeline} from './transformers.min.js'
env.allowLocalModels=false
env.backends.onnx.wasm.wasmPaths=new URL('./',self.location.href).href
env.backends.onnx.wasm.numThreads=1
let model
self.onmessage=async({data})=>{
 try{
  if(data.type==='load'){
   let last=-1
   model=await pipeline('text-generation','onnx-community/Qwen3-0.6B-ONNX',{
    revision:'79346d370dfae34801d26993fda9ae2372900fd0',device:'wasm',dtype:'q8',
    progress_callback(p){
     if(p.status==='progress'&&p.file.endsWith('.onnx')){
      const mb=Math.round(p.loaded/1e6)
      if(mb!==last)self.postMessage({mb:last=mb})
     }
    }
   })
   self.postMessage({ready:true})
   return
  }
  if(!model||data.type!=='ask')return
  const safe=s=>s.replace(/[<>|]/g,' ').slice(0,600)
  // Constrain generation to teaching decisions. No generated prose or arithmetic
  // reaches the learner. A malformed response is discarded by both ends.
  const messages=[
   {role:'system',content:'Choose the next teaching step for a Turkish grade 5 learner. Output only ONE letter. A = explain by example (definition, why or confusion). B = ask a practice question (test me). C = hint or show a diagram (visual help).'},
   {role:'user',content:'Lesson: '+safe(data.note)+'\nConversation: '+data.history.slice(-4).map(m=>safe(m.content)).join(' / ')+'\nStudent: '+safe(data.question)+'\nA, B or C? /no_think'}
  ]
  const prompt=model.tokenizer.apply_chat_template(messages,{tokenize:false,add_generation_prompt:true,enable_thinking:false})
  const [out]=await model(prompt,{max_new_tokens:6,do_sample:false,return_full_text:false})
  const action=out.generated_text.trim().match(/^[ABC]\b/)?.[0]
  self.postMessage(action?{action}:{skip:true})
 }catch{self.postMessage({error:true})}
}
