// Sakarya 2026–27, 1. dönem 2. yazılı. Keep separate rows for the two S4.4 tasks.
const localSlots={
 de:[[15,19,20,21,22,23],[15,17,19,21],[16,18,20,22],[15,22,23],[16,17,20,21],[18,19],[15,16,17,20,21,22,23],[18,22],[15,17,19,21],[16,20]].map(row=>row.map(n=>n-15)),
 pey:['11111','12011','01220','10122','22222'].map(counts=>[...counts].flatMap((n,i)=>Array.from({length:+n},(_,j)=>i*2+j)))
}
const listeningPlayer=i=>'<audio preload="none" controls aria-label="Almanca dinleme metni" src="data:audio/mpeg;base64,'+voices[i]+'"></audio><span class="printListen">Dinleme metnini bir büyüğün cevap anahtarından iki kez okumasını iste.</span>'
const localRows={de:[],pey:[]}
const editions=k=>k==='mat'?[5,6,7,8,9,10,2,3,0,1]:[5,6,2,3,0,1]
const booklet=f=>['A','B','C','D','Karma','E','F','G','H','I','J'][f]
const firstForm=k=>editions(k)[0]
const isContext=(k,f)=>f>=2||!!localSlots[k]||k==='masal'
{
 let code,courseId,slot,itemNumber
 for(const line of extraItems.split('\n')){
  if(line.startsWith('# ')){
   const [,key,...name]=line.split(' ')
   code=key
   courseId=code.startsWith('PH.')?'pey':code.startsWith('DE.')?'de':'din'
   itemNumber=0
   if(courseId==='din'){
    bank[code].offset[5]??=bank[code].items.length
   }else{
    bank[code]??={name:name.join(' '),items:[]}
    slot={code,base:bank[code].items.length}
    localRows[courseId].push(slot)
   }
   continue
  }
  const [caption,body,text,a,b]=line.split('|')
  if(!caption||!body||!text||!a||!b)throw Error('Eksik soru '+line)
  const g=bank[code],fig=code+'_'+g.items.length
  const listening=body.startsWith('!')?body.slice(1):''
  const content=listening?listeningPlayer(itemNumber):body
  figs[fig]='<div class="case" lang="'+(courseId==='de'?'de':'tr')+'"><strong>'+caption+'</strong><div>'+content+'</div></div>'
  g.items.push({caption,fig,text,a,b,listening})
  itemNumber++
 }
 for(const [k,rows] of Object.entries(localSlots)){
  tables[k]=rows.map(r=>r.map(j=>localRows[k][j].code))
 }
}
// Append only, so all earlier saved question indices (including repeated local codes) stay valid.
const eOverrides={}, ePositions={}
{
 const used={}
 for(const [i,line] of eSource.split('\n').entries()){
  const [raw,caption,data,text,a,b]=line.split('|')
  const [code,scenario]=raw.split('@')
  const group=bank[code],idx=group.items.length,fig='context5_'+i
  ;(ePositions[raw]??=[]).push(idx)
  const lang=code.startsWith('DE.')?'de':code.startsWith('ENG.')?'en':'tr'
  const k=lang==='de'?'de':code.startsWith('PH.')?'pey':null
  if(scenario){
   const j=tables[k][Number(scenario)-1].indexOf(code)
   if(j<0||tables[k][Number(scenario)-1].lastIndexOf(code)!==j)throw Error(raw)
   eOverrides[k+'_'+scenario+'_'+j]=idx
  }else if(k){
   const row=localRows[k].filter(slot=>slot.code===code)[used[code]||0]
   row.e=idx
   used[code]=(used[code]||0)+1
  }else group.offset[5]??=idx
  const listening=data.startsWith('!')?data.slice(1):''
  const content=listening?listeningPlayer(4):caseContent(data,code)
  if(!caption||!content||!text||!a||!b)throw Error('E kitapçığı eksik soru '+code)
  figs[fig]='<div class="case" lang="'+lang+'"><strong>'+caption+'</strong>'+content+'</div>'
  group.items.push({caption,fig,text,a,b,listening})
 }
}

