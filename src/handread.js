// Translation/scale invariant matching of digital ink, independent of stroke order.
// Each pair is (x,y) on a ten by ten grid. Spaces lift the pen, | adds a writing style.
const handSamples={
 math:{
  '0':'4071939779491906032140|109099090010|50120307194979869050','1':'5059|045059|145059 1999|225059',
  '2':'0320608293640999|03117092850999|002080920999|0360920799','3':'0020709284458597793918|00904586974909|00909505959909|0090459909',
  '4':'600696 7179|000595 7079|000696 7079','5':'900004548596794909|90000474957909|900005959909',
  '6':'70110517699694734315|900609999505','7':'009029|009039 2575|009099',
  '8':'40110377979849080073927040|508191835547190706839697591700022050|5001948779090553928050|501204459779390745928150|0009999000 0595',
  '9':'999240021435659391|4010042685929079|9990000595|9030034684929839',
  '+':'0595 5059','−':'0595','×':'0099 9009','=':'0292 0797','÷':'0595 51 59','/':'9009'
 },
 letters:{
  A:'095099 2575',B:'0009 0050925585975909',C:'912004173998',D:'09006094977909',
  E:'90000999 0575',F:'090090 0575',G:'9111030729999555',H:'0009 9099 0595',
  I:'5059|5059 1090 1999',İ:'5359 50',J:'1090967907',K:'0009 900499',L:'000999',
  M:'0900559099',N:'09009990',O:'4071939779491906032140|109099090010|50120307194979869050',P:'090060928505',
  Q:'4071939779491906032140 5599',R:'090060928505 4599',S:'913001135587794909',
  T:'0090 5059',U:'000729799790',V:'005990',W:'0029547990',X:'0099 9009',
  Y:'005590 5559',Z:'00900999',Ç:'912004163798 475849',Ş:'9232011355864807 485949',
  Ö:'52839588792907144252 20 70',Ü:'020729799792 20 70',Ğ:'9313040729999656 204170'
 }
}
function handBounds(paths){
 let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
 for(const points of paths)for(const [x,y] of points){
  l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)
 }
 return {paths,l,r,t,b,h:b-t,w:r-l,y:(b+t)/2}
}
function handShape(box){
 // Rasterize each segment at a constant resolution to remove differences in writing speed.
 const {paths,w,h,l,t}=box,scale=Math.max(w,h,1)
 const cells=new Map()
 for(const path of paths)for(let j=0;j<path.length;j++){
  const [x,y]=path[j],[u,v]=path[j-1]||path[j]
  const n=Math.max(1,Math.ceil(Math.hypot(x-u,y-v)*18/scale))
  for(let i=0;i<=n;i++){
   const a=Math.round(16*(u-l+(x-u)*i/n)/Math.max(w,.32*scale))
   const b=Math.round(16*(v-t+(y-v)*i/n)/Math.max(h,.32*scale))
   cells.set(17*a+b,[a,b])
  }
 }
 return {cells:[...cells.values()],aspect:w/(w+h||1)}
}
const handModels={}
function handMatch(box,mode){
 const models=handModels[mode]??=Object.entries(handSamples[mode]).flatMap(([c,s])=>s.split('|').map(v=>{
  const strokes=v.split(' ').map(path=>path.match(/../g).map(pair=>[+pair[0],+pair[1]]))
  return [c,handShape(handBounds(strokes))]
 }))
 if(box.h>box.w*5&&box.paths.length===1)return mode==='math'?'1':'I'
 if(mode==='math'&&box.paths.length===1&&box.w>4*box.h)return '−'
 const shape=handShape(box)
 function distance(a,b){
  let sum=0
  for(const [x,y] of a){
   let min=100
   for(const [u,v] of b){
    min=Math.min(min,(x-u)**2+(y-v)**2)
    if(!min)break
   }
   sum+=min
  }
  return sum/a.length
 }
 let best=14,result='?'
 for(const [char,ref] of models){
  const score=distance(shape.cells,ref.cells)+distance(ref.cells,shape.cells)+10*(shape.aspect-ref.aspect)**2
  if(score<best){best=score;result=char}
 }
 return result
}
function readDigitalInk(lines,mode){
 const pens=lines.filter(v=>v[0]==='pen')
 if(!pens.length)return ''
 if(pens.length>400||pens.reduce((n,v)=>n+v[3].length,0)>600000)return null
 const strokes=pens.map(v=>handBounds([inkUnpack(v[3])])).sort((a,b)=>b.h-a.h)
 const height=Math.max(8,strokes[Math.floor(strokes.length*.25)].h,...strokes.map(s=>Math.min(s.w,1.3*strokes[0].h||s.w)))
 const rows=[]
 for(const s of strokes){
  const near=rows.filter(r=>Math.abs(r.y-s.y)<=Math.max(height,r.h,s.h)*(s.h<height*.25?1.12:.9)).sort((a,b)=>Math.abs(a.y-s.y)-Math.abs(b.y-s.y))[0]
  if(near)near.members.push(s)
  else rows.push({y:s.y,h:s.h,members:[s]})
 }
 return rows.sort((a,b)=>a.y-b.y).map(row=>{
  const groups=[]
  for(const s of row.members.sort((a,b)=>a.l-b.l)){
   const prev=groups.at(-1)
   if(prev&&s.l<=prev.r+height*.035)groups[groups.length-1]=handBounds(prev.paths.concat(s.paths))
   else groups.push(s)
  }
  return groups.map((g,j)=>{
   const space=j&&mode==='letters'&&g.l-groups[j-1].r>height*.65?' ':''
   if(Math.max(g.w,g.h)<height*.14)return space+'.'
   if(mode==='math'&&g.paths.length===2&&g.paths.every(p=>{
    const b=handBounds([p])
    return b.w>3*b.h
   }))return '='
   return space+handMatch(g,mode)
  }).join('')
 }).join('\n')
}

// One reader per sheet. A manual edit freezes live updates until the student asks for a fresh reading.
function bindHandReader(host,sheet,mode,target,record){
 const examMode=!!record,asking=target?.closest('#mentorAsk')
 const box=document.createElement('div')
 box.className='handReader'
 box.innerHTML=`<div class="row"><label>El yazımı oku <select class="handMode"><option value="math">İşlem</option><option value="letters">Büyük harf</option></select></label>
 <button type="button" class="btn handRefresh">Yeniden oku</button>
 ${examMode?'<button type="button" class="btn" data-ink="read">Kapat</button>':''}</div>
 <textarea aria-label="Okunan yazıyı düzelt" rows="2" placeholder="Harfler ve rakamlar arasında boşluk bırak." spellcheck="false"></textarea>
 <div class="row"><small role="status"></small><button type="button" class="btn handApply">${examMode?'Cevaba ekle':asking?'Soruma ekle':target?'İşleme ekle':'Metni kaydet'}</button></div>`
 host.append(box)
 const pick=box.querySelector('select'),out=box.querySelector('textarea'),hint=box.querySelector('small'),apply=box.querySelector('.handApply')
 let dirty=false,timer,dest
 pick.value=mode
 if(examMode){
  const {t,i}=record
  const copy=document.createElement('template')
  copy.innerHTML=answerBoxes(t,i,getQ(t.q[i]))
  dest=document.createElement('select')
  dest.setAttribute('aria-label','Cevap bölümü')
  for(const el of copy.content.querySelectorAll('textarea')){
   const label=el.getAttribute('aria-label')||letter(+el.dataset.part)+' bölümü'
   dest.add(new Option(label,el.id))
  }
  if(dest.options.length>1)apply.before(dest)
 }
 function read(){
  clearTimeout(timer)
  if(!box.isConnected)return
  const value=readDigitalInk(sheet.lines,pick.value)
  out.value=value||''
  dirty=false
  apply.disabled=!out.value
  hint.textContent=value===null?'Bu sayfa çok dolu. Daha kısa bir bölüm dene.':value?'Tahminimi kontrol et. Hatalı yerleri düzeltebilirsin.':'Kalemle yazınca burada göreceksin.'
 }
 function confirmRead(){
  if(dirty&&!confirm('Düzelttiğin metnin yerine yeni okuma gelsin mi?')){pick.value=mode;return}
  mode=pick.value
  read()
 }
 pick.onchange=box.querySelector('.handRefresh').onclick=confirmRead
 out.oninput=()=>{
  clearTimeout(timer)
  dirty=true
  apply.disabled=!out.value.trim()
  hint.textContent='Otomatik okuma durdu. Devam etmek için “Yeniden oku”ya dokun.'
 }
 apply.onclick=()=>{
  let input=target
  const value=out.value.trim()
  if(!value)return
  if(examMode){
   const {t,i}=record
   if(current!==t||t.status!=='exam'||t.i!==i||isChoice(t))return
   t.handMode=false
   save()
   exam()
   input=document.getElementById(dest.value)
  }
  if(input){
   const after=input.value+(input.value.trim()?'\n':'')+value
   if(input.maxLength>0&&after.length>input.maxLength){
    alert('Metin kutuya sığmadı. Kısaltıp tekrar dene. Çizimin duruyor.')
    return
   }
   input.value=after
   input.dispatchEvent(new Event('input',{bubbles:true}))
   input.focus()
   input.scrollIntoView({block:'center'})
   apply.disabled=true
   hint.textContent='Eklendi. Çizimin de duruyor.'
  }else{
   sheet.transcript=value
   sheet.transcriptMode=pick.value
   hint.textContent=persist()===false?'Kayıt alanı dolu.':'Metnin bu defter sayfasına kaydedildi.'
   dirty=true
  }
 }
 if(sheet.transcript&&!target&&!examMode){
  out.value=sheet.transcript
  pick.value=mode=sheet.transcriptMode||mode
  dirty=true
  hint.textContent='Kayıtlı metin. Yeni çizimler için “Yeniden oku”ya dokun.'
 }else read()
 return ()=>{
  clearTimeout(timer)
  if(dirty){hint.textContent='Metnin korunuyor. Yeni çizimler için “Yeniden oku”ya dokun.';return}
  apply.disabled=true
  timer=setTimeout(read,450)
 }
}
