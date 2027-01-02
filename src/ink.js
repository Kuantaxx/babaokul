// A fixed logical page keeps ink aligned with the question after rotating the screen.
// Each point occupies four ASCII characters (half-pixel x, half-pixel y up to 8191).
const inkColors=['#164fa7','#172539','#b5334b','#087755','#7741be','#ffcf28']
const inkABC='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
const inkIcons={
 kit:'M9 5a3 3 0 1 1 6 0 3 3 0 1 1-6 0ZM11 8 5 22m8-14 6 14M4 13q8 7 16 0',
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
 ${editable?"":feedbackLayer(t,i)}</article></div></div>${editable?"":inkPlayButton}`
}
function writtenAnswer(t,i,q,absent){
 const handwriting=hasInk(t,i)
 return (handwriting?inkSheet(t,i):stimulus(q.fig)+'<p>'+q.text+'</p>')+
 (t.answers[i]||!handwriting?'<small>Cevabın</small><div class="answer">'+(escapeHtml(t.answers[i])||absent)+'</div>':'')
}
let inkDispose
function stopInk(){
 closeScriptWorker()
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
 <i></i>${control('kit','Çizim seti',true)}${control('color','Renk ve kalınlık')}${control('undo','Geri al')}${control('redo','Yinele')}${control('settings','Sayfa ayarları')}
 </div>
 <div class="inkOptions" hidden></div>
 <div class="inkWorkspace">${inkSheet(t,i,true)}<aside class="inkScratch" hidden></aside></div>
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
 let active,preview,points,geometryStart,previous,zoom=1,tool,option='',before,lastPen=0
 const color=()=>prefs.tool==='marker'?prefs.marker:prefs.color

 const extras=['compass','triangle','rectangle']
 const ruler=document.createElement('div')
 ruler.className='inkRuler'
 ruler.hidden=true
 ruler.innerHTML=`<svg viewBox="0 0 380 54" role="img" aria-label="Bir kare aralıklı hareketli cetvel"><rect x="1" y="1" width="378" height="52" rx="6" fill="#ffdd73" stroke="#7c5420" stroke-width="2"/>${Array.from({length:15},(_,i)=>`<path d="M${22+i*24} 1v16${i<14?'m12-16v8':''}" stroke="#725120" stroke-width="2"/>${words(22+i*24,39,i,15)}`).join('')}</svg>`
 paper.append(ruler)
 let turn=0
 function locate(x,y){
  ruler.style.left=Math.max(0,Math.min(720,x))+'px'
  ruler.style.top=Math.max(0,Math.min(paper.clientHeight,y))+'px'
 }
 function rotate(angle){
  turn=angle
  ruler.style.transform='translate(-50%,-50%) rotate('+-turn+'deg)'
  const out=opts.querySelector('output')
  if(out)out.textContent=turn+'°'
 }
 ruler.onpointerdown=e=>{
  if(active!=null||e.button!==0)return
  ruler.setPointerCapture(e.pointerId)
  const scale=720/layer.getBoundingClientRect().width,x=ruler.offsetLeft,y=ruler.offsetTop
  ruler.onpointermove=ev=>{
   if(ruler.hasPointerCapture(ev.pointerId))locate(x+(ev.clientX-e.clientX)*scale,y+(ev.clientY-e.clientY)*scale)
  }
 }
 function extraTools(){
  return `<button data-ink="compass" aria-pressed="${prefs.tool==='compass'}">Pergel</button>
   <button data-ink="triangle" aria-pressed="${prefs.tool==='triangle'}">Dik üçgen</button>
   <button data-ink="rectangle" aria-pressed="${prefs.tool==='rectangle'}">Dikdörtgen</button>
   <button data-ink="measure" aria-pressed="${!ruler.hidden}">Hareketli cetvel</button>
   <button data-ink="pad" aria-pressed="${desk.classList.contains('inkSplit')}">Müsvedde</button>
   <button data-ink="tidy">Son çizgiyi düzelt</button>
   ${isChoice(t)?'':'<button data-ink="read">El yazımı oku</button>'}
   ${s.lines.length?inkPlayButton:''}
   ${ruler.hidden?'':`<label>Cetvel açısı <input type="range" min="-90" max="90" step="1" value="${turn}"><output>${turn}°</output></label><small>Ölçü birimi kareli kâğıttaki bir karedir. Cetveli sürükle.</small>`}`
 }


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
  if(extras.includes(prefs.tool))desk.querySelector('.inkInfo').textContent={compass:'Pergel • Merkezden dışarı sürükle.',triangle:'Dik üçgen • İki uç belirle.',rectangle:'Dikdörtgen • Karşı köşeye sürükle.'}[prefs.tool]
  find('kit').setAttribute('aria-pressed',extras.includes(prefs.tool))
  for(const k of ['color','settings','kit'])find(k).setAttribute('aria-expanded',option===k)
 }
 let readAgain
 function commit(){
  readAgain?.()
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
  readAgain=null
  option=k
  opts.hidden=!k
  opts.innerHTML=k==='kit'?extraTools():k==='color'?`<div class="inkChips">${inkColors.map((c,j)=>'<button data-swatch="'+j+'" style="--c:'+c+'" aria-pressed="'+(color()===j)+'" aria-label="'+['Mavi','Siyah','Kırmızı','Yeşil','Mor','Sarı'][j]+'"></button>').join('')}</div>
  ${['İnce','Orta','Kalın'].map((v,j)=>'<button data-width="'+j+'" aria-pressed="'+(prefs.size===j)+'">'+v+'</button>').join('')}`:k==='settings'?`<select aria-label="Kâğıt türü" class="inkRule">${['Çizgili','Kareli','Düz'].map((v,j)=>'<option value="'+j+'" '+(s.paper===j?'selected':'')+'>'+v+'</option>').join('')}</select>
  <button data-ink="stylus" aria-pressed="${prefs.stylus}">Yalnızca kalem ${prefs.stylus?'✓':''}</button>
  ${control('clear','Temizle',true)}
  ${btn('flag',t.flags[i]?'İşareti kaldır':'İşaretle','link')}${btn('finish',t.homework?'Ödevi teslim et':isChoice(t)?'Testi bitir':'Sınavı bitir','link')}`:''
  if(k==='kit'&&!ruler.hidden)opts.querySelector('input').oninput=e=>rotate(+e.target.value)
  if(k==='settings')opts.querySelector('select').onchange=e=>{s.paper=+e.target.value;paper.dataset.paper=s.paper;commit()}
  states()
 }
 function command(k){
  if(active!=null)return
  if(k==='tidy'){
   const last=s.lines.at(-1),path=last&&cleanShape(last)
   if(path){
    const old=s.lines
    s.lines=[...old.slice(0,-1),['line',last[1],last[2],inkPack(path)]]
    redraw();history(old)
   }
   return
  }
  if(k==='read'&&!isChoice(t)){
   options(option==='read'?'':'read')
   if(option)readAgain=bindHandReader(opts,s,questionCourse(t,i)==='mat'?'math':'letters',null,{t,i})
   return
  }
  if(k==='measure'){
   ruler.hidden=!ruler.hidden
   const box=layer.getBoundingClientRect(),area=win.getBoundingClientRect()
   locate((area.x+area.width/2-box.x)*720/box.width,(area.y+area.height/2-box.y)*720/box.width)
   rotate(turn)
   return options('kit')
  }
  if(k==='pad'){
   const side=desk.querySelector('.inkScratch')
   side.hidden=!desk.classList.toggle('inkSplit')
   if(!side.hidden)inkNotebook(side,(t.scratch??={})[i]??=[],save,true)
   options('')
   fit()
   return
  }
  if(extras.includes(k)){prefs.tool=k;options('');return}
  if(k==='color'||k==='settings'||k==='kit')return options(option===k?'':k)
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
   if(!['marker','pen','line',...extras].includes(prefs.tool))prefs.tool='pen'
   if(b.dataset.swatch!=null)prefs[prefs.tool==='marker'?'marker':'color']=+b.dataset.swatch
   if(b.dataset.width!=null)prefs.size=+b.dataset.width
   options('color')
  }
 }
 function key(e){
  if(popup.open||e.target.closest?.('.inkNotebook,.handReader'))return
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
   if(extras.includes(tool)){
    geometryStart??=[x,y]
    points=inkGeometry(tool,geometryStart,[x,y],Math.min(4095,box.height*ratio))
    continue
   }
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
   const v=[extras.includes(tool)?'line':tool,color(),(tool==='marker'?[14,22,32]:[2,3.5,6])[prefs.size],inkPack(points)]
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
  if(e.pointerType!=='touch'||e.target.closest('audio,button,input,select,a,.inkRuler'))return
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
  before=s.lines;points=[];geometryStart=null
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

// Recreate the order of the surviving strokes, without altering the saved answer.
// Durations depend on path length because the original format has no timestamps.
function inkPlayback(layer,button){
 const paths=Array.from(layer.children)
 if(!paths.length)return
 if(button.getAttribute('aria-pressed')==='true'){
  paths.forEach(path=>path.getAnimations().forEach(a=>a.cancel()))
  button.setAttribute('aria-pressed','false')
  return
 }
 const durations=paths.map(el=>Math.min(1000,180+el.getTotalLength()*1.2))
 const scale=Math.min(1,18000/durations.reduce((s,d)=>s+d,0))
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let delay=0,last
 button.setAttribute('aria-pressed','true')
 for(const [i,path] of paths.entries()){
  const length=Math.ceil(path.getTotalLength())+2,duration=durations[i]*scale
  last=path.animate(reduced?[{opacity:0},{opacity:path.getAttribute('opacity')}]:[{strokeDasharray:''+length,strokeDashoffset:''+length},{strokeDasharray:''+length,strokeDashoffset:'0'}],{duration,delay,fill:'backwards'})
  delay+=duration
 }
 last.onfinish=()=>button.setAttribute('aria-pressed','false')
}
function inkGeometry(kind,from,to,height){
 const [x,y]=from,[a,b]=to
 if(kind==='compass'){
  const r=Math.max(0,Math.min(x,720-x,y,height-y,Math.hypot(a-x,b-y)))
  return Array.from({length:97},(_,i)=>[x+r*Math.cos(i*Math.PI/48),y+r*Math.sin(i*Math.PI/48)])
 }
 const vertices=kind==='triangle'?[[x,y],[a,b],[x,b],[x,y]]:[[x,y],[a,y],[a,b],[x,b],[x,y]]
 // Repeating each corner preserves sharp vertices with the existing curve renderer.
 return vertices.flatMap(p=>[p,p])
}
const inkPlayButton='<button type="button" class="btn inkPlay" aria-pressed="false"><span>Çizimi oynat</span><span>Oynatmayı durdur</span></button>'
document.addEventListener('click',e=>{
 const b=e.target.closest('.inkPlay')
 if(!b)return
 const layer=b.closest('.inkNotebook,.inkDesk')?.querySelector('.inkNotePage,.inkLayer')||b.previousElementSibling?.querySelector('.inkLayer')
 if(layer)inkPlayback(layer,b)
})
// A private notebook uses the same compact path format. Its pages do not count
// as answers and do not travel in the parent report.
function inkNotebook(host,book,store,scratch=false,target=null){
 const asking=target?.closest('#mentorAsk')
 const title=scratch?'Müsveddem':asking?'Sorumu yazıyorum':'Konu defterim'
 let at=0,color=0,active=null,points,stroke
 const find=k=>host.querySelector(k)
 const lines=()=>book[at].lines
 const valid=()=>book[at]&&checkInk({q:[true],ink:[book[at]]})&&book[at]
 function render(){
  if(!valid())book[at]={lines:[],paper:1,extra:0,title:''}
  const sheet=book[at]
  host.innerHTML=`<section class="inkNotebook"><div class="row spread"><b>${title}</b><select aria-label="Defter sayfası">${Array.from({length:Math.max(4,book.length)},(_,i)=>'<option value="'+i+'" '+(i===at?'selected':'')+'>Sayfa '+(i+1)+'</option>').join('')}</select><button type="button" class="btn" data-more-paper>+ Sayfa</button>${scratch?'<button data-ink="pad" class="btn">Kapat</button>':''}</div>
  ${scratch||asking?'':`<label>Konu adı <input maxlength="60" value="${escapeHtml(sheet.title||'')}" placeholder="Örneğin kesirler"></label>`}
  <div class="inkNoteTools">${['Mavi','Siyah','Kırmızı','Yeşil'].map((n,i)=>`<button type="button" style="--c:${inkColors[i]}" aria-label="${n}" data-note-color="${i}" aria-pressed="${color===i}"></button>`).join('')}
  <button class="btn" data-note-mode="undo">Geri al</button>
  <button class="btn" data-note-mode="redo">Yinele</button>
  <button class="btn" data-note-mode="rule">${['Çizgili','Kareli','Düz'][sheet.paper]}</button>
  </div><div class="inkNoteFrame"><svg class="inkNotePage" data-paper="${sheet.paper}" viewBox="0 0 600 ${asking?210:720}" role="img" aria-label="${title}, sayfa ${at+1}">${sheet.lines.map(inkStroke).join('')}</svg></div>
  <div class="row">${inkPlayButton}<small role="status">${asking?'Bu alandaki yazı sohbetten çıkınca silinir.':scratch?'Yalnızca bu soruda açılır. Cevaba eklenmez.':'Notların bu profilde saklanır.'}</small></div></section>`
  const layer=find('svg'),play=find('.inkPlay')
  const readAgain=scratch?null:bindHandReader(find('.inkNotebook'),sheet,asking||(!target&&main.querySelector('.mdStage select')?.value!=='mat')?'letters':'math',target)
  if(!inkHistories.has(sheet))inkHistories.set(sheet,{redo:[]})
  const {redo}=inkHistories.get(sheet)
  const refresh=()=>{
   find('[data-note-mode=undo]').disabled=!sheet.lines.length
   find('[data-note-mode=redo]').disabled=!redo.length
   play.disabled=!sheet.lines.length
  }
  function commit(){
   refresh()
   readAgain?.()
   store()
  }
  refresh()
  find('[data-more-paper]').onclick=()=>{if(active==null){at=Math.max(4,book.length);render();store()}}
  find('select').onchange=e=>{if(active==null){at=+e.target.value;render()}else e.target.value=at}
  if(!scratch&&!asking)find('input').oninput=e=>{sheet.title=e.target.value;store()}
  find('.inkNoteTools').onclick=e=>{
   const b=e.target.closest('button')
   if(!b||active!=null)return
   const k=b.dataset.noteMode
   if(b.dataset.noteColor!=null){
    color=Number(b.dataset.noteColor)
    host.querySelectorAll('[data-note-color]').forEach(el=>el.setAttribute('aria-pressed',el===b))
    return
   }
   if(k==='undo'&&lines().length)redo.push(sheet.lines.pop())
   if(k==='redo'&&redo.length)sheet.lines.push(redo.pop())
   if(k==='rule'){
    sheet.paper=(sheet.paper+1)%3
    layer.dataset.paper=sheet.paper
    b.textContent=['Çizgili','Kareli','Düz'][sheet.paper]
   }
   play.setAttribute('aria-pressed','false')
   layer.innerHTML=lines().map(inkStroke).join('')
   commit()
  }
  function draw(e){
   if(active!==e.pointerId)return
   const box=layer.getBoundingClientRect()
   const x=Math.max(0,Math.min(600,600*(e.clientX-box.x)/box.width)),y=Math.max(0,Math.min(asking?210:720,(asking?210:720)*(e.clientY-box.y)/box.height))
   if(points.length&&Math.hypot(x-points.at(-1)[0],y-points.at(-1)[1])<1)return
   points.push([x,y])
   stroke.setAttribute('d',inkPath(points))
  }
  layer.onpointerdown=e=>{
   if(active!=null||e.button!==0||(inkPrefs.stylus&&e.pointerType==='touch'))return
   if(play.getAttribute('aria-pressed')==='true')inkPlayback(layer,play)
   active=e.pointerId;layer.setPointerCapture(active)
   points=[]
   layer.insertAdjacentHTML('beforeend',inkStroke(['pen',color,3.5]))
   stroke=layer.lastElementChild
   draw(e)
  }
  layer.onpointermove=draw
  layer.onpointerup=layer.onpointercancel=layer.onlostpointercapture=e=>{
   if(active!==e.pointerId)return
   if(e.type!=='pointerup'){active=null;stroke.remove();return}
   draw(e)
   active=null
   redo.length=0
   sheet.lines.push(['pen',color,3.5,inkPack(points)])
   commit()
  }
 }
 render()
}
