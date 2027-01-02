const baseBanner=()=>`<img class="portSky" src="${labTextures.station}" alt="">`
function baseBadge(i){
 return `<i class="seaArt" aria-hidden="true" style="background-position:${(i%4)*100/3}% ${Math.floor(i/4)*100}%"></i>`
}
function baseCanvas(body,desc,h=224){
 return `<svg class="baseGraph" viewBox="0 0 440 ${h}" role="img" aria-label="${desc}"><defs>
 <linearGradient id="bgMetal"><stop stop-color="#889fc4"/><stop offset=".37" stop-color="#f4ffff"/><stop offset="1" stop-color="#7183ac"/></linearGradient>
 <linearGradient id="bgTube" x2=".7" y2="1"><stop stop-color="#55eadd"/><stop offset="1" stop-color="#22579b"/></linearGradient>
 <radialGradient id="bgSun" cx=".4" cy=".35"><stop stop-color="#fffcd5"/><stop offset=".65" stop-color="#ffcd45"/><stop offset="1" stop-color="#ff8620"/></radialGradient>
 </defs>${body}</svg>`
}
const baseText=(x,y,str,size=17,color='white')=>`<text x="${x}" y="${y}" text-anchor="middle" font-weight="900" font-size="${size}" fill="${color}">${str}</text>`
const baseOrb=(x,y,r,key='moon')=>`<image data-sphere="${key}" x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}"/>`
async function baseTextures(host){
 const images=host.querySelectorAll('[data-sphere]')
 if(!images.length)return
 const keys=[...new Set([...images].map(x=>x.dataset.sphere==='earth'?'earth':'moon'))]
 await Promise.all(keys.map(k=>loadLunarTexture(k).catch(()=>{})))
 if(!host.isConnected)return
 for(const img of images){
  const type=img.dataset.sphere,preview=type==='earth'||type==='moon'
  const radians=preview?Math.PI:Math.PI*Number(type)/4
  const globe=projectedGlobe(type==='earth'?'earth':'moon',img.tagName==='CANVAS'?210:256)
  const canvas=globe(Math.sin(radians),-Math.cos(radians))
  if(img.tagName==='CANVAS')img.getContext('2d').drawImage(canvas,0,0)
  else img.setAttribute('href',canvas.toDataURL())
 }
}
function baseOrbit(q){
 const angle=-(q.start+q.turn)*90
 return baseCanvas(`<circle cx="220" cy="125" r="91" fill="none" stroke="#a5d7ff" stroke-dasharray="5 6"/>
 ${baseOrb(220,125,37,'earth')}
 <g transform="rotate(${-90*q.start} 220 125)"><circle cx="311" cy="125" r="24" fill="#9bc5ee26" stroke="#bbc6ee" stroke-dasharray="3 3"/><circle cx="295" cy="125" r="6" fill="#ff873f"/></g>
 <g transform="rotate(${angle} 220 125)"><g transform="translate(311 125)"><g id="basePilot" transform="rotate(${90*q.turn})">${baseOrb(0,0,25)}<circle cx="-17" r="6.5" fill="#ff7524" stroke="#4b2304" stroke-width="2"/></g></g></g>
 ${baseText(68,25,'Başlangıç',15)}<circle cx="68" cy="47" r="8" fill="none" stroke="white" stroke-dasharray="3 2"/>${baseText(367,232,'Üstten görünüm',14)}`,
 'Kesikli çember Ay’ın ilk konumunu gösteriyor. Başlangıçta turuncu nokta Dünya’ya dönük. Temsili model.',250)
}
function baseGauges(q){
 const art=q.gauges.map(({pos,div,step},i)=>{
  const y=65+pos/div*145
  const ticks=Array.from({length:div+1},(_,k)=>`<path d="M18 ${65+k/div*145}h${k%2?16:25}" stroke="#1a2c4f" stroke-width="2.6"/>`).join('')
  const spring=Array.from({length:12},(_,k)=>`L${k%2?-13:-36} ${45+(k+1)*(y-47)/13}`).join('')
  return `<g transform="translate(${i?320:120} 0)">
   <rect x="-61" y="17" width="122" height="214" rx="21" fill="url(#bgMetal)"/>
   <rect x="-54" y="25" width="108" height="199" rx="15" fill="#112244"/>
   <rect x="10" y="48" width="40" height="171" rx="8" fill="#d8f4ff"/>
   ${ticks}<path d="M-24 42${spring}L-24 ${y}V246" stroke="url(#bgMetal)" fill="none" stroke-width="4" stroke-linejoin="round"/>
   <path d="M-45 ${y}H9" stroke="#ff9942" stroke-width="5"/><path d="M-3 ${y-8}L16 ${y}L-3 ${y+8}Z" fill="#ff9942"/>
   <rect x="-49" y="243" width="50" height="26" rx="6" fill="url(#bgTube)" stroke="#9ae7fe"/>
   ${baseText(0,42,i?'B':'A',19)}${baseText(81,71,'0',18)}${baseText(87,215,div*step+' N',18)}
  </g>`
 }).join('')
 return baseCanvas(art,q.gauges.map((g,i)=>`${i?'B':'A'} sıfırdan ${g.div*g.step} N'a kadar ${g.div} eşit aralık. İbre sıfırdan ${g.pos} aralık aşağıda.`).join(' '),286)
}
function baseRace(q){
 const {values,kind}=q,colors=['#ffc251','#60f5db','#ff91ab']
 const rows=values.map((v,i)=>{
  const color=colors[i]
  const tag=baseText(0,6,'ABC'[i],18,color)
  if(kind===1){
   const r=12+v*1.9
   return `<g transform="translate(${80+140*i} 0)">${baseText(0,24,'ABC'[i],18,color)}
    <g data-run="${v}"><path d="M${-r} 64A${r} ${r} 0 0 1 ${r} 64Z" fill="${color}"/><path d="M${-r} 64L0 91L${r} 64M0 64V91" fill="none" stroke="#dcf8ff" stroke-width="1.6"/>
    <rect x="-9" y="89" width="18" height="14" rx="4" fill="#fff"/><path d="M-8 97H9" stroke="${color}" stroke-width="4"/></g></g>`
  }
  return `<g transform="translate(24 ${40+69*i})">${tag}
  <rect x="20" y="-27" width="382" height="54" rx="12" fill="${kind?['#0e73b5','#3868af','#41528c'][i]:'#ffffff14'}"/>
  ${kind===0?`<path d="M30 16H390" stroke="#b0dce4" stroke-width="3" stroke-dasharray="${v} 3"/>`:'<path d="M31 15q10-6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="#95dbff" fill="none"/>'}
  <g data-run="${v}" fill="${color}">
  ${kind===0?'<rect x="40" y="-15" width="36" height="20" rx="6"/><path d="M37 10H77Q88 10 88 0M46 5V10M68 5V10" fill="none" stroke="#e7faff" stroke-width="4"/>':'<path d="M40 -11H67L80 0L67 11H40ZM80 -1H105V1H80Z"/>'}
  </g></g>`
 }).join('')
 return baseCanvas(rows+(kind===1?'<path d="M10 210H430" stroke="#c2ffe8" stroke-width="4"/>':''),'A, B ve C deneylerinin temsili canlandırması. Sonuçlar deneyden sonra tabloya yazılır.')
}
function baseFlight(q){
 const name=i=>baseFaces[i],here=1-q.dest
 return baseCanvas(`${baseOrb(76,82,48,here?'moon':'earth')}${baseOrb(364,82,48,q.dest?'moon':'earth')}
 <path d="M137 82H298l-12-10m12 10l-12 10" stroke="#7ceaf8" stroke-width="3" fill="none" stroke-dasharray="6 3"/>
 <g class="basePackage"><rect x="199" y="59" width="42" height="41" rx="7" fill="url(#bgSun)"/><path d="M218 59V78M206 91H220" stroke="#87375a" stroke-width="5"/></g>
 ${baseText(76,156,name(here))}${baseText(364,156,name(q.dest))}${baseText(76,185,q.mass+' kg',18,'#8efde1')}${baseText(76,208,q.weight[here]+' N',18,'#8efde1')}${baseText(364,194,'? kg · ? N',18,'#ffda7b')}`,name(here)+' gezisinde kasa '+q.mass+' kg, ağırlığı '+q.weight[here]+' N.')
}
