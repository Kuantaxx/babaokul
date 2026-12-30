// A fixed logical page keeps ink aligned with the question after rotating the screen.
// Each point occupies four ASCII characters (half-pixel x, half-pixel y up to 8191).
const inkColors=['#164fa7','#172539','#b5334b','#087755','#7741be','#ffcf28']
const inkABC='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
const inkIcons={
 pen:'M4 16 16 4l4 4L8 20l-5 1zM13 7l4 4M16 4l1-1q1-1 2 0l2 2q1 1 0 2l-1 1',
 marker:'M5 14 16 3l5 5-11 11zM6 15l-4 4h6l1-1M3 22h17',
 erase:'M3 13 14 2l8 8-11 11H9zM7 9l8 8M10 21h12',
 line:'M3 16 16 3l5 5L8 21zM7 12l2 2M11 8l2 2M15 4l2 2',
 hand:'M7 13V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-7a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v8q0 7-6 7h-1q-3 0-5-3l-4-6q-1-3 2-2l2 2',
 undo:'M9 5 3 11l6 6M4 11h10q7 0 7 8',
 redo:'M15 5l6 6-6 6M20 11H10q-7 0-7 8',
 clear:'M3 6h18M6 6l1 15h10l1-15M10 3h4M10 10v7M14 10v7',
 keys:'M2 5h20v14H2zM6 9h.1m4 0h.1m4 0h.1m4 0h.1M6 12h.1m4 0h.1m4 0h.1m4 0h.1M8 16h8',
 settings:'M4 5h6m4 0h6M4 12h10m4 0h2M4 19h2m4 0h10M10 3h4v4h-4zM14 10h4v4h-4zM6 17h4v4H6z',
 color:'M12 2a10 10 0 1 0 0 20q3 0 2-3t3-3q6 0 5-5T12 2M7 9h.1m4-3h.1m5 2h.1M6 14h.1'
}
const inkIcon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+inkIcons[k]+'"/></svg>'
const hasInk=(t,i)=>!!t.ink?.[i]?.lines.length
const hasWrittenInk=(t,i)=>!!t.ink?.[i]?.lines.some(v=>v[0]!=='marker')
// Keep undo data in memory only, independent for each page.
const inkHistories=new WeakMap()
function checkInk(t){
 if(t.ink==null)return true
 return Object.entries(t.ink).every(([j,s])=>/^\d+$/.test(j)&&t.q[j]&&s&&[0,1,2].includes(s.paper)&&Number.isInteger(s.extra)&&s.extra>=0&&s.extra<=6&&Array.isArray(s.lines)&&s.lines.every(v=>Array.isArray(v)&&v.length===4&&['pen','marker','line'].includes(v[0])&&Number.isInteger(v[1])&&inkColors[v[1]]&&[2,3.5,6,14,22,32].includes(v[2])&&typeof v[3]==='string'&&v[3].length>=4&&v[3].length%4===0&&/^[A-Za-z0-9_-]+$/.test(v[3])))
}
function inkPack(points){
 let data=''
 for(const [x,y] of points){
  const a=Math.round(x*2),b=Math.round(y*2)
  data+=inkABC[a>>5]+inkABC[(a%32)*2+(b>>12)]+inkABC[(b>>6)&63]+inkABC[b&63]
 }
 return data
}
function inkUnpack(data){
 const points=[]
 for(let j=0;j<data.length;j+=4){
  const b=inkABC.indexOf(data[j+1])
  points.push([(inkABC.indexOf(data[j])*32+(b>>1))/2,((b&1)*4096+inkABC.indexOf(data[j+2])*64+inkABC.indexOf(data[j+3]))/2])
 }
 return points
}
function inkPath(points){
 let d='M'+points[0].join(' ')
 if(points.length===1)return d+'l.01 0'
 for(let j=1;j<points.length-1;j++){
  const [x,y]=points[j],[a,b]=points[j+1]
  d+='Q'+x+' '+y+' '+(a+x)/2+' '+(b+y)/2
 }
 return d+'L'+points.at(-1).join(' ')
}
function inkStroke([kind,color,width,data]){
 return '<path fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="'+inkColors[color]+'" opacity="'+(kind==='marker'?.42:1)+'" stroke-width="'+width+'" d="'+(data?inkPath(inkUnpack(data)):'')+'"/>'
}
function inkSheet(t,i,editable=false){
 const k=questionCourse(t,i),q=getQ(t.q[i]),s=t.ink[i],pts=splitPts(t.q.length,i,q.parts?.length||2)
 const tasks=q.parts?q.parts.map((_,j)=>partMarkup(null,i,q,j,pts[j])).join(''):'<div class="prompt">'+q.text+'</div><div class="writing essay"></div>'
 return `<div class="inkWindow ${editable?'inkEdit':'inkRead'}"><div class="inkSize"><article class="inkPaper" data-paper="${s.paper}" lang="${k==='eng'?'en':k==='de'?'de':'tr'}">
 <div class="inkCaption"><b>${shortName(k)} · Soru ${i+1}</b><span>${points(t.q.length,i)} puan</span></div>
 ${stimulus(q.fig)}${tasks}<div class="inkExtra writing" style="height:${s.extra*288}px" ${s.extra?'':'hidden'}></div>
 <svg class="inkLayer" aria-label="El yazısı" role="img">${s.lines.map(inkStroke).join('')}</svg>
 </article></div></div>`
}
function writtenAnswer(t,i,q,absent){
 const handwriting=hasInk(t,i)
 return (handwriting?inkSheet(t,i):stimulus(q.fig)+'<p>'+q.text+'</p>')+
 (t.answers[i]||!handwriting?'<small>Cevabın</small><div class="answer">'+(escapeHtml(t.answers[i])||absent)+'</div>':'')
}
let inkDispose
function stopInk(){
 inkDispose?.()
 inkDispose=null
 document.body.classList.remove('usingInk')
}
function fitSheets(){
 const sheets=[...main.querySelectorAll('.inkWindow')]
 if(!sheets.length)return
 const obs=new ResizeObserver(sync)
 function sync(){
  for(const win of sheets){
   const paper=win.querySelector('.inkPaper'),size=paper.parentElement
   if(!win.clientWidth||!paper.offsetHeight)continue
   const z=Number(win.dataset.zoom)||1
   const scale=Math.min(1.35,(win.clientWidth-(win.classList.contains('inkEdit')?20:0))/720)*z
   paper.style.transform='scale('+scale+')'
   size.style.width=(720*scale)+'px';size.style.height=Math.ceil(paper.offsetHeight*scale)+'px'
  }
 }
 for(const win of sheets){obs.observe(win);obs.observe(win.querySelector('.inkPaper'))}
 sync()
 inkDispose=()=>obs.disconnect()
 return sync
}
const inkPrefs={tool:'pen',color:0,marker:5,size:1,stylus:ui.penOnly===true}
function inkExam(t,i){
 const prefs=inkPrefs
 const s=(t.ink??={})[i]??={paper:questionCourse(t,i)==='mat'?1:0,extra:0,lines:[]}
 const tools=[['pen','Kalem'],['marker','Fosforlu'],['line','Cetvel'],['erase','Silgi'],['hand','Kaydır']]
 const control=(k,label,show=false)=>'<button type="button" data-ink="'+k+'" title="'+label+'" aria-label="'+label+'">'+inkIcon(k)+(show?'<span>'+label+'</span>':'')+'</button>'
 const last=i===t.q.length-1
 show('exam',`<section class="inkDesk" aria-label="Kalemle çöz">
 <div class="inkTop">
 ${btn('typeMode',inkIcon('keys')+'<span>'+(isChoice(t)?'Şıklar':'Klavye')+'</span>','inkKeys',isChoice(t)?'aria-label="Şıklara dön"':'aria-label="Klavyeye dön"')}
 <div class="inkPager">${btn('go:'+(i-1),icon('back'),'inkPrev','aria-label="Önceki soru" '+(!i?'disabled':''))}
 <select aria-label="Soru seç">${t.q.map((_,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>Soru '+(j+1)+' / '+t.q.length+(t.flags[j]?' ⚑':'')+((!isChoice(t)&&hasWrittenInk(t,j))||t.answers[j].trim()?' ✓':'')+'</option>').join('')}</select>
 ${btn(last?'finish':'go:'+(i+1),last?(t.homework?'Teslim et':'Bitir'):icon('arrow'),'inkNext','aria-label="'+(last?(t.homework?'Ödevi teslim et':isChoice(t)?'Testi bitir':'Sınavı bitir'):'Sonraki soru')+'"')}</div>
 <div class="inkClock"><span id="inkSaved" role="status"></span><b id="timer">${stamp(t.left)}</b></div>
 ${btn('home',icon('pause')+'<span>Kaydet ve çık</span>','inkLeave','aria-label="Kaydet ve çık"')}</div>
 <div class="inkTools" role="group" aria-label="Çizim araçları">
 ${tools.map(([k,v])=>control(k,v,true)).join('')}
 <i></i>${control('color','Renk ve kalınlık')}${control('undo','Geri al')}${control('redo','Yinele')}${control('settings','Sayfa ayarları')}
 </div>
 <div class="inkOptions" hidden></div>
 ${inkSheet(t,i,true)}
 ${isChoice(t)?choiceButtons(t,i,getQ(t.q[i]),true):''}
 <div class="inkFoot"><span class="inkInfo"></span><button data-ink="extend">+ Yazma alanı</button>
 <button data-ink="focus" aria-label="Odak modu" aria-pressed="false" title="Odak modu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></svg></button><button data-ink="minus" aria-label="Uzaklaştır">−</button><button data-ink="fit" aria-label="Sayfayı sığdır">%100</button><button data-ink="plus" aria-label="Yakınlaştır">+</button></div>
 </section>`)
 document.body.classList.add('usingInk')
 const desk=$('.inkDesk'),win=$('.inkEdit'),paper=win.querySelector('.inkPaper'),layer=paper.querySelector('.inkLayer')
 const find=k=>desk.querySelector('[data-ink="'+k+'"]'),opts=desk.querySelector('.inkOptions')
 const pager=desk.querySelector('select'),status=$('#inkSaved')
 if(paper.querySelector('audio'))prefs.tool='hand'
 pager.onchange=()=>{t.i=+pager.value;save();exam()}
 drawSegments(paper,t.edges?.[i]||[])
 const fit=fitSheets(),disconnect=inkDispose
 if(!inkHistories.has(s))inkHistories.set(s,{undo:[],redo:[]})
 const {undo,redo}=inkHistories.get(s),cached=new WeakMap()
 let active,preview,points,previous,zoom=1,tool,option='',before,lastPen=0
 const color=()=>prefs.tool==='marker'?prefs.marker:prefs.color
 function states(){
  for(const [k] of tools)find(k).setAttribute('aria-pressed',prefs.tool===k)
  find('color').style.color=inkColors[color()]
  find('undo').disabled=!undo.length;find('redo').disabled=!redo.length
  find('minus').disabled=zoom<=.65;find('plus').disabled=zoom>=3.5
  find('fit').textContent='%'+Math.round(zoom*100)
  find('extend').disabled=s.extra>=6
  const pan=prefs.tool==='hand'
  win.classList.toggle('inkPan',pan)
  win.classList.toggle('onlyPen',prefs.stylus)
  layer.style.cursor=prefs.tool==='erase'?'cell':'crosshair'
  desk.querySelector('.inkInfo').textContent=pan?'Bir parmakla kaydır, iki parmakla yakınlaştır.':prefs.stylus?'Kalemle yaz. İki parmakla yakınlaştır.':prefs.tool==='erase'?'Silmek için çizginin üzerine dokun.':'İki parmakla büyüt, küçült veya kaydır.'
  for(const k of ['color','settings'])find(k).setAttribute('aria-expanded',option===k)
 }
 function commit(){
  status.textContent=save()?'Kaydedildi':'Kayıt alanı dolu'
  pager.options[i].textContent='Soru '+(i+1)+' / '+t.q.length+(t.flags[i]?' ⚑':'')+((!isChoice(t)&&hasWrittenInk(t,i))||t.answers[i].trim()?' ✓':'')
  states()
 }
 function history(old){
  undo.push(old)
  if(undo.length>60)undo.shift()
  redo.length=0
  commit()
 }
 function redraw(){layer.innerHTML=s.lines.map(inkStroke).join('')}
 function options(k){
  option=k
  opts.hidden=!k
  opts.innerHTML=k==='color'?`<div class="inkChips">${inkColors.map((c,j)=>'<button data-swatch="'+j+'" style="--c:'+c+'" aria-pressed="'+(color()===j)+'" aria-label="'+['Mavi','Siyah','Kırmızı','Yeşil','Mor','Sarı'][j]+'"></button>').join('')}</div>
  ${['İnce','Orta','Kalın'].map((v,j)=>'<button data-width="'+j+'" aria-pressed="'+(prefs.size===j)+'">'+v+'</button>').join('')}`:k==='settings'?`<select aria-label="Kâğıt türü" class="inkRule">${['Çizgili','Kareli','Düz'].map((v,j)=>'<option value="'+j+'" '+(s.paper===j?'selected':'')+'>'+v+'</option>').join('')}</select>
  <button data-ink="stylus" aria-pressed="${prefs.stylus}">Yalnızca kalem ${prefs.stylus?'✓':''}</button>
  ${control('clear','Temizle',true)}
  ${btn('flag',t.flags[i]?'İşareti kaldır':'İşaretle','link')}${btn('finish',t.homework?'Ödevi teslim et':isChoice(t)?'Testi bitir':'Sınavı bitir','link')}`:''
  if(k==='settings')opts.querySelector('select').onchange=e=>{s.paper=+e.target.value;paper.dataset.paper=s.paper;commit()}
  states()
 }
 function command(k){
  if(active!=null)return
  if(k==='color'||k==='settings')return options(option===k?'':k)
  if(k==='stylus'){prefs.stylus=!prefs.stylus;ui.penOnly=prefs.stylus;persist();return options('settings')}
  options('')
  if(tools.some(([id])=>id===k)){prefs.tool=k;states();return}
  if(k==='focus')find(k).setAttribute('aria-pressed',desk.classList.toggle('inkFocus'))
  if(k==='undo'||k==='redo'){
   const src=k==='undo'?undo:redo,dest=k==='undo'?redo:undo
   if(!src.length)return
   dest.push(s.lines);s.lines=src.pop();redraw();commit()
  }
  if(k==='clear'&&s.lines.length){
   popup.innerHTML='<h2>Bu sorunun çizimleri silinsin mi?</h2><p>Klavyeyle yazdığın cevaplar korunur.</p><div class="row actions">'+btn('close','Vazgeç')+'<button class="primary" id="eraseSheet">Çizimleri sil</button></div>'
   $('#eraseSheet').onclick=()=>{const old=s.lines;s.lines=[];redraw();history(old);popup.close()}
   popup.showModal()
  }
  if(k==='extend'&&s.extra<6){
   const extra=paper.querySelector('.inkExtra')
   extra.hidden=false;extra.style.height=(++s.extra*288)+'px'
   fit();win.scrollTop=win.scrollHeight;commit()
  }
  if(['minus','plus','fit'].includes(k)){
   const r=win.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2
   place(anchor(x,y),x,y,k==='fit'?1:zoom+(k==='plus'?.25:-.25))
   states()
  }
 }
 desk.onclick=e=>{
  const b=e.target.closest('button')
  if(!b||active!=null)return
  if(b.dataset.ink)command(b.dataset.ink)
  if(b.dataset.swatch!=null||b.dataset.width!=null){
   if(!['marker','pen','line'].includes(prefs.tool))prefs.tool='pen'
   if(b.dataset.swatch!=null)prefs[prefs.tool==='marker'?'marker':'color']=+b.dataset.swatch
   if(b.dataset.width!=null)prefs.size=+b.dataset.width
   options('color')
  }
 }
 function key(e){
  if(popup.open)return
  if(e.key==='Escape'){if(desk.classList.contains('inkFocus'))command('focus');else if(option)options('');else desk.querySelector('.inkKeys').click()}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();command(e.shiftKey?'redo':'undo')}
 }
 document.addEventListener('keydown',key)
 states()
 // Hit test the segments, including long ruler lines. One eraser gesture is one undo step.
 function erase([x,y]){
  for(let j=s.lines.length-1;j>=0;j--){
   const v=s.lines[j],radius=9+v[2]/2
   if(!cached.has(v)){
    const path=inkUnpack(v[3])
    let l=720,r=0,t=4096,b=0
    for(const [a,c] of path){l=Math.min(l,a);r=Math.max(r,a);t=Math.min(t,c);b=Math.max(b,c)}
    cached.set(v,{path,l,r,t,b})
   }
   const {path,l,r,t,b}=cached.get(v)
   if(x<l-radius||x>r+radius||y<t-radius||y>b+radius)continue
   for(let a=0;a<path.length;a++){
    const [u,w]=path[a],[r,h]=path[a+1]||path[a],dx=r-u,dy=h-w
    const f=Math.min(1,Math.max(0,((x-u)*dx+(y-w)*dy)/(dx*dx+dy*dy||1)))
    if((x-u-dx*f)**2+(y-w-dy*f)**2<=radius**2){
     layer.children[j].remove()
     s.lines.splice(j,1);break
    }
   }
  }
 }
 function draw(e){
  if(e.pointerId!==active)return
  if(tool==='pan'){
   win.scrollBy(previous[0]-e.clientX,previous[1]-e.clientY)
   previous=[e.clientX,e.clientY];return
  }
  const box=layer.getBoundingClientRect(),ratio=720/box.width
  const samples=e.getCoalescedEvents?.()||[]
  for(const ev of samples.length?samples:[e]){
   const x=Math.min(720,Math.max(0,(ev.clientX-box.left)*ratio)),y=Math.min(8191/2,box.height*ratio,Math.max(0,(ev.clientY-box.top)*ratio))
   const last=points.at(-1),dist=last?Math.hypot(x-last[0],y-last[1]):0
   if(last&&dist<.8)continue
   if(tool==='erase'){
    if(last)for(let m=7;m<dist;m+=7)erase([last[0]+(x-last[0])*m/dist,last[1]+(y-last[1])*m/dist])
    erase([x,y])
   }
   if(tool==='line'&&points.length===2)points.pop()
   points.push([x,y])
  }
  if(preview&&points.length)preview.setAttribute('d',inkPath(points))
 }
 function end(e){
  if(active==null||e&&e.pointerId!==active)return
  if(e?.type==='pointerup')draw(e)
  if(e?.pointerType==='pen')lastPen=Date.now()
  active=null
  if(tool==='pan')return
  if(tool==='erase'){
   if(s.lines.length!==before.length)history(before)
  }else if(points.length){
   const v=[tool,color(),(tool==='marker'?[14,22,32]:[2,3.5,6])[prefs.size],inkPack(points)]
   preview.setAttribute('d',inkPath(inkUnpack(v[3])))
   s.lines=[...before,v];history(before)
  }
  preview=null
 }
 // Keep the point beneath the fingers fixed in the paper's logical coordinates.
 const fingers=new Map()
 let gesture,dragging=false
 function anchor(x,y){
  const r=paper.getBoundingClientRect()
  return {u:(x-r.left)/r.width,v:(y-r.top)/r.width,zoom}
 }
 function place(a,x,y,z){
  zoom=Math.min(3.5,Math.max(.65,z))
  win.dataset.zoom=zoom;fit()
  const r=paper.getBoundingClientRect()
  win.scrollLeft+=r.left+a.u*r.width-x
  win.scrollTop+=r.top+a.v*r.width-y
  find('fit').textContent='%'+Math.round(zoom*100)
  find('minus').disabled=zoom<=.65;find('plus').disabled=zoom>=3.5
 }
 function pair(){
  const [a,b]=fingers.values()
  return [(a.x+b.x)/2,(a.y+b.y)/2,Math.max(8,Math.hypot(a.x-b.x,a.y-b.y))]
 }
 function resetPair(){
  if(fingers.size<2){gesture=null;return}
  const [x,y,d]=pair()
  gesture={...anchor(x,y),d}
 }
 function cancelTouch(){
  if(active==null||!fingers.has(active))return
  active=null
  preview?.remove();preview=null
  if(tool==='erase'){s.lines=before;redraw()}
 }
 win.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||e.target.closest('audio,button,input,select,a'))return
  if((active!=null&&!fingers.has(active))||Date.now()-lastPen<450)return
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(fingers.size>1){
   cancelTouch()
   dragging=true;resetPair()
   for(const id of fingers.keys())win.setPointerCapture(id)
  }else if(prefs.tool==='hand'||!layer.contains(e.target)){
   dragging=true;win.setPointerCapture(e.pointerId)
  }
  if(dragging)e.stopPropagation()
 },true)
 win.addEventListener('pointermove',e=>{
  const point=fingers.get(e.pointerId)
  if(!point)return
  const x=point.x,y=point.y
  point.x=e.clientX;point.y=e.clientY
  if(!dragging)return
  e.stopPropagation()
  if(gesture){
   const [cx,cy,d]=pair()
   place(gesture,cx,cy,gesture.zoom*d/gesture.d)
  }else win.scrollBy(x-point.x,y-point.y)
 },true)
 function lift(e){
  if(!fingers.delete(e.pointerId))return
  if(dragging)e.stopPropagation()
  if(fingers.size===0)dragging=false
  resetPair()
 }
 win.addEventListener('pointerup',lift,true)
 win.addEventListener('pointercancel',lift,true)
 win.addEventListener('lostpointercapture',e=>{if(e.target===win)lift(e)})
 win.addEventListener('wheel',e=>{
  if(!(e.ctrlKey||e.metaKey)||active!=null)return
  e.preventDefault()
  place(anchor(e.clientX,e.clientY),e.clientX,e.clientY,zoom*Math.exp(-e.deltaY*.008))
 },{passive:false})

 layer.onpointerdown=e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return
  if(e.pointerType==='pen'){
   cancelTouch();fingers.clear();dragging=false;gesture=null
   lastPen=Date.now()
   if(active!=null&&tool==='pan')end()
  }
  if(active!=null||e.pointerType==='touch'&&Date.now()-lastPen<450)return
  active=e.pointerId;layer.setPointerCapture(active)
  if(prefs.stylus&&e.pointerType==='touch'){tool='pan';previous=[e.clientX,e.clientY];return}
  tool=e.button===5?'erase':prefs.tool
  before=s.lines;points=[]
  if(tool==='erase')s.lines=before.slice()
  else{
   layer.insertAdjacentHTML('beforeend',inkStroke([tool,color(),(tool==='marker'?[14,22,32]:[2,3.5,6])[prefs.size]]))
   preview=layer.lastElementChild
  }
  draw(e)
 }
 layer.onpointermove=draw
 layer.onpointerup=layer.onpointercancel=layer.onlostpointercapture=end
 layer.oncontextmenu=e=>e.preventDefault()
 const flush=()=>end()
 window.addEventListener('pagehide',flush)
 inkDispose=()=>{
  flush();disconnect();document.removeEventListener('keydown',key);window.removeEventListener('pagehide',flush)
  desk.querySelectorAll('audio').forEach(a=>a.pause())
 }
}
