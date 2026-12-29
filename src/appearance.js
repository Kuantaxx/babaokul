// Device preferences are local and independent of the child's school records.
const deviceStyle=matchMedia('(prefers-color-scheme: dark)')
let readingMode='auto',readingSize=100
try{
 const stored=JSON.parse(localStorage.getItem('yk-view-v1'))
 if(['auto','dark','light'].includes(stored?.mode))readingMode=stored.mode
 if([100,115,130].includes(stored?.size))readingSize=stored.size
}catch{}
function applyAppearance(){
 const dark=readingMode==='auto'?deviceStyle.matches:readingMode==='dark'
 const root=document.documentElement
 root.dataset.mode=dark?'dark':'light'
 root.dataset.type=readingSize
 document.querySelector('meta[name=theme-color]').content=dark?'#0f1c25':'#134d43'
}
deviceStyle.addEventListener?.('change',applyAppearance)
applyAppearance()
function appearanceMenu(){
 popup.innerHTML=`<div class="readPrefs"><h2>Görünüm</h2>
 <h3>Tema</h3><div class="viewGroup">${[['auto','Cihaz'],['light','Açık'],['dark','Karanlık']].map(([v,title])=>'<button class="tab" data-mode-pref="'+v+'" aria-pressed="'+(v===readingMode)+'">'+title+'</button>').join('')}</div>
 <h3>Soru yazısı</h3><div class="viewGroup">${[100,115,130].map(n=>'<button class="tab" data-type-pref="'+n+'" aria-pressed="'+(n===readingSize)+'">%'+n+'</button>').join('')}</div>
 <p class="readingPreview">Her soruyu kendi hızında çözebilirsin.</p><small>Görseller ve el yazısı sayfaları renklerini korur. Ayarlar bu cihazda saklanır.</small>
 ${btn('close','Tamam','primary')}</div>`
 const box=popup.querySelector('.readPrefs')
 box.onclick=e=>{
  const key=e.target.dataset
  if(!key.modePref&&!key.typePref)return
  if(key.modePref)readingMode=key.modePref
  else readingSize=+key.typePref
  applyAppearance()
  box.querySelectorAll('[data-mode-pref]').forEach(n=>n.setAttribute('aria-pressed',n.dataset.modePref===readingMode))
  box.querySelectorAll('[data-type-pref]').forEach(n=>n.setAttribute('aria-pressed',+n.dataset.typePref===readingSize))
  try{localStorage.setItem('yk-view-v1',JSON.stringify({mode:readingMode,size:readingSize}))}catch{warn()}
 }
 popup.showModal()
}
function inspectDiagram(node){
 const scene=node.closest('.stim')
 if(!scene||scene.closest('.inkPaper')||node.closest('button,a,audio,input,select,textarea'))return
 const art=node.closest('svg.diagram,.mcPicture svg, img')
 if(!art)return
 const copy=art.cloneNode(true)
 copy.removeAttribute('id')
 copy.removeAttribute('tabindex')
 popup.innerHTML='<section class="zoomArt"><div class="row spread"><b>Görseli incele</b>'+btn('close',icon('close')+'Kapat','btn')+'</div><div class="artScroll"><div></div></div><div class="viewGroup">'+[100,150,200,300].map(n=>'<button class="tab" data-scale="'+n+'" aria-pressed="'+(n===100)+'">%'+n+'</button>').join('')+'</div></section>'
 const holder=popup.querySelector('.artScroll>div')
 holder.append(copy)
 popup.querySelector('.viewGroup').onclick=e=>{
  if(!e.target.dataset.scale)return
  holder.style.width=e.target.dataset.scale+'%'
  popup.querySelectorAll('[data-scale]').forEach(b=>b.setAttribute('aria-pressed',b===e.target))
 }
 popup.showModal()
}
main.addEventListener('click',e=>inspectDiagram(e.target))
main.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.matches('.stim svg.diagram,.stim img'))inspectDiagram(e.target)
})
