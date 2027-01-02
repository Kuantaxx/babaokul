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
 lower:{
  a:'9335051739799399|12306384990717795705',b:'0009073484973907',c:'91401005294998',
  ç:'91401005284787 474958',d:'90794807144584',e:'0594835011062998',
  f:'900409 0575|911309 0575',g:'703012245676719719',ğ:'733414265677729719 204170',
  h:'000906438599',ı:'5059|505869',i:'5359 50|535869 50',j:'73774928 70',
  k:'0009 832699',l:'5059|4815600949',m:'000903418497 849919|090007204849458399',
  n:'000905419299|09000821619399',o:'4071939779491906032140',ö:'52839588792907144252 20 70',
  p:'0009024082726505',q:'7130110375767199',r:'0009054192',s:'913001135587794909',
  ş:'9232011355864807 485949',t:'404869 0484',u:'00072979979099',ü:'02072979979299 20 70',
  v:'005990',w:'0029547990',x:'0099 9009',y:'00265590973919|00559009',z:'00900999'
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
 if(mode==='lower'&&box.h>box.w*3&&box.paths.length===2){
  const dot=box.paths.map(path=>handBounds([path])).find(s=>s.h<box.h*.18&&s.y<box.y)
  if(dot)return 'i'
 }
 const models=handModels[mode]??=Object.entries(handSamples[mode]).flatMap(([c,s])=>s.split('|').map(v=>{
  const strokes=v.split(' ').map(path=>path.match(/../g).map(pair=>[+pair[0],+pair[1]]))
  return [c,handShape(handBounds(strokes))]
 }))
 if(box.h>box.w*5&&box.paths.length===1)return mode==='math'?'1':mode==='lower'?'ı':'I'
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
 box.innerHTML=`<div class="row"><label>El yazımı oku <select class="handMode"><option value="math">İşlem</option><option value="letters">Büyük harf</option><option value="lower">Küçük harf</option><option value="script">Bitişik yazı</option></select></label>
 <button type="button" class="btn handRefresh">Yeniden oku</button>
 ${examMode?'<button type="button" class="btn" data-ink="read">Kapat</button>':''}</div>
 <textarea aria-label="Okunan yazıyı düzelt" rows="2" placeholder="Harfler ve rakamlar arasında boşluk bırak." spellcheck="false"></textarea>
 <div class="row handPersonal"><button class="link" type="button" data-learn-ink>Yazımı öğret</button><button type="button" class="btn" data-personal-ink hidden></button><button class="link" type="button" data-align-ink>Hizala</button></div>
 <div class="handChoices"  hidden></div>
 <div class="handChars" hidden>${[...'çğıiöşü'].map(c=>'<button type="button">'+c+'</button>').join('')}</div>
 <div class="row"><small role="status"></small><button type="button" class="btn handApply">${examMode?'Cevaba ekle':asking?'Soruma ekle':target?'İşleme ekle':'Metni kaydet'}</button></div>`
 host.append(box)
 const pick=box.querySelector('select'),out=box.querySelector('textarea'),hint=box.querySelector('small'),apply=box.querySelector('.handApply')
 const chars=box.querySelector('.handChars'),choices=box.querySelector('.handChoices')
 const isText=()=>pick.value==='script'||pick.value==='lower'
 let dirty=false,timer,dest,revision=0
 const suggestion=box.querySelector('[data-personal-ink]')
 box.querySelector('[data-learn-ink]').onclick=()=>trainInk(sheet,pick,out,hint,examMode)
 box.querySelector('[data-align-ink]').onclick=()=>{
  const value=alignInk(out.value)
  if(!value){hint.textContent='Her satıra 24 × 5 = 120 gibi bir işlem yaz.';return}
  out.value=value
  out.style.fontFamily='monospace'
  out.dispatchEvent(new Event('input'))
 }
 function modeUI(){
  chars.hidden=!isText()
  box.querySelector('[data-align-ink]').hidden=pick.value!=='math'
  const value=inkPersonal(sheet.lines,pick.value,examMode)
  suggestion.hidden=!value
  suggestion.textContent='Kendi yazım · '+value
  suggestion.onclick=()=>{out.value=value;out.dispatchEvent(new Event('input'))}
  out.placeholder=isText()?'Kelimeler ve satırlar arasında boşluk bırak.':'Harfler ve rakamlar arasında boşluk bırak.'
 }
 chars.onpointerdown=e=>e.preventDefault()
 chars.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  out.setRangeText(b.textContent,out.selectionStart,out.selectionEnd,'end')
  out.dispatchEvent(new Event('input'))
  out.focus()
 }
 function alternatives(rows){
  choices.replaceChildren()
  rows.forEach((row,i)=>{
   if(row.length<2)return
   const line=document.createElement('div')
   line.append(rows.length>1?(i+1)+'. satır':'Diğer okumalar')
   for(const text of row){
    const b=document.createElement('button')
    b.type='button'
    b.textContent=text
    b.setAttribute('aria-pressed',text===row[0])
    b.onclick=()=>{
     const values=out.value.split('\n')
     values[i]=text
     out.value=values.join('\n')
     dirty=true
     apply.disabled=false
     for(const el of line.querySelectorAll('button'))el.setAttribute('aria-pressed',el===b)
     hint.textContent='Seçimin korunuyor. Otomatik okumaya dönmek için “Yeniden oku”ya dokun.'
    }
    line.append(b)
   }
   choices.append(line)
  })
  choices.hidden=!choices.childElementCount
 }
 pick.value=mode
 modeUI()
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
 async function read(){
  clearTimeout(timer)
  if(!box.isConnected)return
  const request=++revision
  const stale=()=>request!==revision||!box.isConnected
  const text=isText()
  modeUI()
  choices.hidden=true
  choices.replaceChildren()
  out.value=''
  dirty=false
  apply.disabled=true
  let value
  if(text){
   hint.textContent='Yazını bu cihazda okuyorum… İlk açılışta model yüklenir.'
   const lower=pick.value==='lower'
   try{
    const rows=await readScript(sheet.lines,lower)
    if(stale())return
    if(rows===null)value=null
    else{
     value=rows.map(row=>row[0]||'?').join('\n')
     alternatives(rows)
    }
   }catch{
    if(stale())return
    const fallback=lower?readDigitalInk(sheet.lines,'lower'):null
    out.value=fallback||''
    apply.disabled=!out.value.trim()
    hint.textContent=(location.protocol==='file:'?'Bitişik yazı için uygulamayı site bağlantısından aç.':'Okuma modeli yüklenemedi. Bağlantını kontrol edip yeniden dene.')+(fallback?' Ayrı harfleri tahmin ettim.':' Yazını elle de girebilirsin.')
    return
   }
  }else value=readDigitalInk(sheet.lines,pick.value)
  out.value=value||''
  apply.disabled=!out.value.trim()
  hint.textContent=value===null?'Sayfa çok dolu veya satır çok uzun. Daha kısa yazmayı dene.':
   value?value.includes('?')?'Okuyamadığım yerleri kontrol et. Metni düzeltebilirsin.':'Tahminimi kontrol et. Hatalı yerleri düzeltebilirsin.':
   text?'Kelimeler arasında boşluk bırak. Yazın cihazında okunur. İlk kullanımda yaklaşık 30 MB indirilir.':'Küçük harf veya bitişik yazı için üstteki menüden seçim yap.'
 }
 function confirmRead(){
  if(dirty&&!confirm('Düzelttiğin metnin yerine yeni okuma gelsin mi?')){pick.value=mode;return}
  mode=pick.value
  read()
 }
 pick.onchange=box.querySelector('.handRefresh').onclick=confirmRead
 out.oninput=()=>{
  clearTimeout(timer)
  revision++
  choices.hidden=true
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
  modeUI()
  dirty=true
  hint.textContent='Kayıtlı metin. Yeni çizimler için “Yeniden oku”ya dokun.'
 }else read()
 return ()=>{
  clearTimeout(timer)
  if(dirty){hint.textContent='Metnin korunuyor. Yeni çizimler için “Yeniden oku”ya dokun.';return}
  apply.disabled=true
  revision++
  suggestion.hidden=true
  choices.hidden=true
  timer=setTimeout(read,isText()?700:450)
 }
}
