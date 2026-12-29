// Distances in each geometric diagram use the same scale on both axes.
function words(x,y,text,sz=16,anchor='middle',color=ink){
 return `<text x="${x}" y="${y}" font-size="${sz}" font-weight="800" text-anchor="${anchor}" stroke="none" fill="${color}">${text}</text>`
}
function circlePair(r,s,d,side='both',unit='',factor=14){
 if(!(Math.abs(r-s)<d&&d<r+s))throw new Error('İki ayrı kesişim olmalı')
 const a=r*factor+13,b=a+d*factor,x=a+factor*(d*d+r*r-s*s)/(2*d)
 const h=Math.sqrt((factor*r)**2-(x-a)**2)
 const y=Math.max(r*factor+6,s*factor+6,h+32),w=b+s*factor+13
 const points=[[a,y,'A',-Math.max(14,(s-d)*factor+11),5],[b,y,'B',Math.max(14,(r-d)*factor+11),5],[x,y-h,'C',0,-13],[x,y+h,'D',0,26]]
 const base=`M${a} ${y}H${b}`
 const paths=points.slice(2).map(([u,v,id])=>id==='D'&&side==='onlyC'?'':`<path d="M${a} ${y}L${u} ${v}L${b} ${y}" stroke-width="2" ${side!=='both'&&!side.endsWith(id)?'stroke-dasharray="4 4"':''}/>`).join('')
 const tags=points.slice(0,side==='onlyC'?3:4).map(([u,v,id,dx,dy])=>`<circle data-point="${id}" cx="${u}" cy="${v}" r="3" fill="${ink}" stroke="none"/>${words(u+dx,v+dy,id)}`).join('')
 return svg(w+' '+(2*y),`<circle cx="${a}" cy="${y}" r="${r*factor}" fill="#73bff7" fill-opacity=".14" stroke="#22699a" stroke-width="2.3"/><circle cx="${b}" cy="${y}" r="${s*factor}" fill="#3fd2a4" fill-opacity=".12" stroke="#167455" stroke-width="2.3"/><path d="${base}" stroke-width="2"/>${paths}${tags}${unit?words((a+b)/2,y+18,d+' '+unit,unit==='m'?14:16):''}`,'diagram pair',`A ve B merkezli çemberler iki noktada kesişir. Üst kesişim C. ${side==='onlyC'?'':'Alt kesişim D.'} ${unit?'AB uzunluğu '+d+' '+unit+'.':''}`)
}
function grid(w,h,pattern=''){
 const filled=(x,y)=>pattern==='block'?x<3&&y<2:pattern==='mosaic'?x<4&&y<3:pattern==='tiles'?x<2&&y<2||x>=w-2&&y>=h-2:false
 const body=Array.from({length:w*h},(_,i)=>{
  const x=i%w,y=Math.floor(i/w),on=filled(x,y)
  return `<rect x="${2+x*25}" y="${2+y*25}" width="25" height="25" stroke-width="1.4" fill="${on?'#437c6b':'white'}"/>${on?`<path stroke="white" stroke-width="1.4" d="M${x*25+7} ${y*25+22}l15-15"/>`:''}`
 }).join('')
 const alt={block:'İlk iki sıranın ilk üçer karesi boyalı.',mosaic:'İlk üç sıranın ilk dörder karesi boyalı.',tiles:'Sol üst ve sağ alt köşelerde ikişer satır ve ikişer sütunluk koyu bloklar var.'}
 return svg(w*25+4+' '+(h*25+4),body,'diagram gridpic',w+' sütun, '+h+' sıra. '+(alt[pattern]||''))
}
function scaleDiagram(max,n,pos){
 const x=i=>24+i*256/n
 const marks=Array.from({length:n+1},(_,i)=>`<line data-tick="${i}" x1="${x(i)}" x2="${x(i)}" y1="38" y2="60"/>`).join('')
 return svg('304 78',`<rect x="6" y="29" width="292" height="44" rx="9" fill="#deefef" stroke="#335a53" stroke-width="1.6"/><rect x="11" y="34" width="282" height="34" rx="6" fill="white" stroke="none"/><path d="M24 60H280"/>${marks}
 <g data-pointer="${x(pos)}" transform="translate(${x(pos)} 0)" stroke="#a63721"><path d="M0 5V25" stroke-width="4"/><path d="M-6 21H6L0 33Z" fill="#a63721"/></g>${words(24,21,'0 N')}${words(280,21,max+' N')}`,'diagram scale',`0 ile ${max} N arasında ${n} eşit aralık bulunuyor. Ok sıfırdan ${pos} aralık ileride.`)
}
function bars(title,items){
 const max=Math.max(...items.map(t=>t[1]))
 const step=Math.ceil(max/4),u=210/(step*4)
 const axis=Array.from({length:5},(_,i)=>{
 const x=106+i*step*u
 return `<path d="M${x} 6V88" stroke="${i?'#abbeb8':'#20332f'}" stroke-width="${i?1:2}"/>${words(x,105,i*step,14)}`
 }).join('')
 const rows=items.map(([name,n],i)=>`${words(96,24+i*27,name,15,'end')}<rect x="106" y="${11+i*27}" width="${n*u}" height="15" rx="3" stroke="none" fill="${['#1d7767','#335a91','#a15529'][i%3]}"/>${words(112+n*u,24+i*27,n,15,'start')}`).join('')
 return '<section class="graph"><b>'+title+'</b>'+svg('354 110',axis+rows,'diagram chart',title+'. '+items.map(a=>a.join(' ')).join(', '))+'</section>'
}
function pins(points,closed){
 const pts=points.map(([x,y])=>x+','+y).join(' ')
 const line=`<${closed?'polygon':'polyline'} points="${pts}" fill="${closed?'#e1f2f0':'none'}" stroke="#1e6455" stroke-width="3"/>`
 const names=points.map(([x,y,dx,dy],i)=>`<circle cx="${x}" cy="${y}" r="4" fill="${ink}"/>${words(x+dx,y+dy,'ABCDEFGH'[i],17)}`).join('')
 return svg('290 166','<g transform="translate(0 6)">'+line+names+'</g>','diagram pins',closed?'Düzgün sekizgenin köşeleri sırayla A, B, C, D, E, F, G, H.':'A sol altta, B sol üstte, C en tepede, D sağ üstte, E sağ altta. A ile E arası açık.')
}
const octagon=Array.from({length:8},(_,i)=>{
 const t=(i-2.5)*Math.PI/4
 return [145+57*Math.cos(t),77+57*Math.sin(t),15*Math.cos(t),15*Math.sin(t)+5]
})
function moonChart(){
 const phases=[['K',54,1],['L',170,0],['M',286,-1]]
 return svg('340 127','<rect width="340" height="127" rx="14" stroke="none" fill="#132946"/>'+Array.from({length:72},(_,i)=>'<circle r=".8" stroke="none" fill="#bad6ee" cx="'+(i*137%336+2)+'" cy="'+(i*i*29%95+2)+'"/>').join('')+phases.map(([letter,x,dir])=>`<g transform="translate(${x} 43)">
 <circle r="35" fill="white" stroke="#a2bcdf" stroke-width="1.5"/><g fill="#dfe6f0" stroke="none"><circle cx="-12" cy="-16" r="8"/><circle cx="14" cy="6" r="10"/><circle cx="-13" cy="14" r="5"/><circle cx="15" cy="-15" r="3"/></g>${dir?`<path d="M0 -35A35 35 0 0 ${dir===1?0:1} 0 35Z" fill="#223343" stroke="none"/>`:''}${words(0,99-43,letter,17,'middle','#ffffff')}</g>`).join('')+words(170,120,'Kuzey yukarıda • Şematik görünüm',14,'middle','#d2e4f9'),'diagram wide','Kuzey yukarıda. K diskinin sağ yarısı, L’nin tamamı ve M’nin sol yarısı beyazdır.')
}
function cellPair(){
 const chloro=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse rx="13" ry="6" fill="#80cc66" stroke="#186743"/><path d="M-6-3v6M0-4v8M6-3v6" stroke="#186743" stroke-width="2.5"/></g>`
 const nucleus=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="#b396e4" stroke="#63378e"/><circle cx="${x-2}" cy="${y-2}" r="4" fill="#4b3c66" stroke="none"/>`
 return svg('348 145',`<g stroke-width="1.8">
 <rect x="17" y="10" width="143" height="106" rx="11" stroke-width="6" stroke="#235c48" fill="#f1f7df"/>
 <rect x="23" y="16" width="131" height="94" rx="7"/>
 <rect x="62" y="39" width="81" height="48" rx="13" fill="#bdeaf9" stroke="#53748d"/><path d="M70 52Q70 46 78 46H115" stroke="#fff" stroke-width="4"/>
 ${nucleus(42,64)}${chloro(52,29)}${chloro(95,29)}${chloro(129,97)}${chloro(63,97)}
 <path d="M207 29Q230 5 264 13L304 25Q335 41 320 80Q304 111 276 106Q250 120 217 104Q189 86 195 56Z" fill="#ffe0d0" stroke="#bc605a"/><path d="M208 49Q224 14 257 22M298 94Q321 69 312 46" stroke="#fff3e9" stroke-width="5"/>${nucleus(260,65)}</g>
 ${words(87,138,'X',18)}${words(259,138,'Y',18)}`,'diagram wide','X’te kalın bir dış sınır, ince bir iç sınır, taralı ovaller ve mor yuvarlak var. Y’de ince sınır ve mor yuvarlak var. Mor yuvarlak çekirdek.')
}
