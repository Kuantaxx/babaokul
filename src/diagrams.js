// Each figure is self contained so the same geometry survives zoom, pen mode and print.
function words(x,y,text,sz=16,anchor='middle',color=ink){
 return `<text x="${x}" y="${y}" font-size="${sz}" font-weight="800" text-anchor="${anchor}" stroke="none" fill="${color}">${text}</text>`
}
// A handwritten answer stores absolute coordinates on a fixed page.
// Preserve the previous space reserved above it when a figure changes proportions.
function sheetFigure(figure,ratio){
 return figure.replace('<svg ',`<svg style="--sheet-ratio:${ratio}" `)
}
function drawSeries(n,draw){return Array.from({length:n},(_,i)=>draw(i)).join('')}
function figGroup(x,y,body){return `<g transform="translate(${x} ${y})">${body}</g>`}
function figPanel(w,h,bg='#edf7ff'){
 return `<path fill="${bg}" stroke="none" d="M16 0H${w-16}q16 0 16 16V${h-16}q0 16-16 16H16Q0 ${h} 0 ${h-16}V16Q0 0 16 0Z"/>`
}
function draftingPad(w,h){
 const dots=drawSeries(Math.floor((h-12)/14),i=>`M12 ${12+i*14}`+'h.01m14 0'.repeat(Math.floor((w-12)/14)))
 return '<g data-paper-dots="" aria-hidden="true">'+figPanel(w,h)+`<path d="${dots}" stroke="#bcd7ed" stroke-width="1.8"/></g>`
}
function peg(x,y,name=''){
 return `<circle data-point="${name}" cx="${x}" cy="${y}" r="4.4" fill="#ffbd37" stroke="#123b60" stroke-width="2"/>`
}
function circlePair(r,s,d,side='both',unit='',factor=14,bare=false,names='ABCD'){
 if(!(Math.abs(r-s)<d&&d<r+s))throw new Error('İki ayrı kesişim olmalı')
 const a=r*factor+13,b=a+d*factor,x=a+factor*(d*d+r*r-s*s)/(2*d)
 const h=Math.sqrt((factor*r)**2-(x-a)**2)
 const y=Math.max(r*factor+6,s*factor+6,h+32),w=b+s*factor+13
 const points=[[a,y,-Math.max(16,(s-d)*factor+13),5],[b,y,Math.max(16,(r-d)*factor+13),5],[x,y-h,0,-13],[x,y+h,0,26]].slice(0,side==='onlyC'?3:4)
 const rings=[[a,r,'#3365ce','#8ac5ff'],[b,s,'#008578','#52e4c0']].map(([cx,rad,color,tint])=>`<circle cx="${cx}" cy="${y}" r="${rad*factor}" fill="${tint}" fill-opacity=".37" stroke="${color}" stroke-width="2.7"/>`).join('')
 const lines=bare?'':`<g stroke="#18385a" stroke-width="2.3"><path d="M${a} ${y}H${b}"/>`+points.slice(2).map(([u,v],i)=>`<path d="M${a} ${y}L${u} ${v}L${b} ${y}" ${side!=='both'&&!side.endsWith('CD'[i])?'stroke-dasharray="4 4"':''}/>`).join('')+'</g>'
 const tags=points.map(([u,v,dx,dy],i)=>peg(u,v,names[i])+words(u+dx,v+dy,names[i],17,'middle','#123659')).join('')
 const label=unit?figGroup((a+b)/2,y+16,'<rect x="-21" y="-10" width="42" height="20" rx="6" fill="white" stroke="none"/>'+words(0,5,d+' '+unit,14)):''
 return svg(w+' '+(2*y),draftingPad(w,2*y)+rings+lines+tags+label,'diagram pair'+(bare?' construction':''),`${names[0]} ve ${names[1]} merkezli çemberler iki noktada kesişir. Üst kesişim ${names[2]}. ${side==='onlyC'?'':'Alt kesişim D.'} ${unit?names.slice(0,2)+' uzunluğu '+d+' '+unit+'.':''}`)
}
function grid(w,h,pattern=''){
 const filled=(x,y)=>pattern==='block'?x<3&&y<2:pattern==='mosaic'?x<4&&y<3:pattern==='tiles'?x<2&&y<2||x>=w-2&&y>=h-2:false
 const body=drawSeries(w*h,i=>{
  const x=i%w,y=Math.floor(i/w),on=filled(x,y)
  return `<rect x="${2+x*25}" y="${2+y*25}" width="25" height="25" stroke="#245073" stroke-width="1.4" fill="${on?'#00855e':'white'}"/>`+(on?`<path stroke="#bcffe2" stroke-width="2.3" d="M${x*25+7} ${y*25+22}l15-15m-15 6l6-6m3 15l6-6"/>`:'')
 })
 const alt={block:'İlk iki sıranın ilk üçer karesi boyalı.',mosaic:'İlk üç sıranın ilk dörder karesi boyalı.',tiles:'Sol üst ve sağ alt köşelerde ikişer satır ve ikişer sütunluk koyu bloklar var.'}
 return svg(w*25+4+' '+(h*25+4),body+`<path d="M2 2h${w*25}v${h*25}H2Z" stroke="#143d5f"/>`,'diagram gridpic',w+' sütun, '+h+' sıra. '+(alt[pattern]||''))
}
function forceGauge(max,n,pos){
 const x=i=>24+i*256/n
 const marks=drawSeries(n+1,i=>`<line data-tick="${i}" x1="${x(i)}" x2="${x(i)}" y1="38" y2="59" stroke="#14385b" stroke-width="2.2"/>`)
 const pointer=pos==null?'':`<g data-pointer="${x(pos)}" transform="translate(${x(pos)} 0)" stroke="#a82818"><path d="M-4 4H4V19H10L0 35L-10 19H-4Z" fill="#ff6441" stroke-width="1.7"/><path d="M-1 8V20" stroke="white" stroke-width="2"/></g>`
 return `<rect x="3" y="28" width="298" height="46" rx="11" fill="#1a526d" stroke="#153654" stroke-width="2"/><rect x="4" y="26" width="296" height="43" rx="10" fill="#54d6cb" stroke="#153654" stroke-width="2"/><rect x="14" y="32" width="276" height="31" rx="6" fill="#fff" stroke="#1e7a88" stroke-width="1.5"/><path d="M24 59H280" stroke="#14385b"/>${marks}${pointer}${words(24,20,'0 N')}${max==null?'':words(280,20,max+' N')}`
}
function scaleDiagram(max,n,pos){
 return svg('304 78',forceGauge(max,n,pos),'diagram scale',`0 ile ${max} N arasında ${n} eşit aralık bulunuyor. Ok sıfırdan ${pos} aralık ileride.`)
}
function bars(title,items){
 const max=Math.max(...items.map(t=>t[1]))
 const step=Math.ceil(max/4),u=210/(step*4),end=items.length*31+8
 const axis=drawSeries(5,i=>{
  const x=106+i*step*u
  return `<path d="M${x} 6V${end}" stroke="${i?'#a7c4dd':'#204465'}" stroke-width="${i?1.4:2}" ${i?'stroke-dasharray="3 4"':''}/>${words(x,end+17,i*step,14)}`
 })
 const rows=items.map(([name,n],i)=>`${words(96,28+i*31,name,15,'end')}<rect x="106" y="${13+i*31}" width="${n*u}" height="18" rx="3" stroke="none" fill="${['#008676','#4165cf','#bf5328'][i%3]}"/>${words(112+n*u,28+i*31,n,15,'start')}<path d="M110 ${17+i*31}h${Math.max(0,n*u-8)}" stroke="white" stroke-opacity=".32" stroke-width="2"/>`).join('')
 return '<section class="graph"><b>'+title+'</b>'+sheetFigure(svg('362 '+(end+24),figPanel(362,end+24,'#f3f9ff')+axis+rows,'diagram chart',title+'. '+items.map(a=>a.join(' ')).join(', ')),'354/110')+'</section>'
}
function pins(points,closed,alt=''){
 const pts=points.map(([x,y])=>x+','+y).join(' ')
 const line=`<${closed?'polygon':'polyline'} points="${pts}" fill="${closed?'#abece2':'none'}" stroke="#116882" stroke-width="3.5"/>`
 const names=points.map(([x,y,dx,dy],i)=>peg(x,y)+words(x+dx,y+dy,'ABCDEFGH'[i],17)).join('')
 return svg('290 166',draftingPad(290,166)+figGroup(0,6,line+names),'diagram pins',alt||(closed?'Düzgün sekizgenin köşeleri sırayla A, B, C, D, E, F, G, H.':'A sol altta, B sol üstte, C en tepede, D sağ üstte, E sağ altta. A ile E arası açık.'))
}
const octagon=Array.from({length:8},(_,i)=>{
 const t=(i-2.5)*Math.PI/4
 return [145+57*Math.cos(t),77+57*Math.sin(t),17*Math.cos(t),17*Math.sin(t)+5]
})


// North up. 1 = right lit, -1 = left lit, 0 = full, 2 = no illuminated area visible.
function phaseStrip(letters,phases){
 const w=Math.max(300,letters.length*104),gap=w/letters.length
 const dark='#223151'
 const stars=drawSeries(64,i=>`<circle cx="${5+i*147%(w-10)}" cy="${4+i*i*13%88}" r="${i%5?0.8:1.4}" fill="#c3eaff" stroke="none"/>`)
 const cards=phases.map((phase,i)=>{
  const relief=phase===2?'':[[13,10,9],[-13,-14,11],[17,-13,5],[-9,20,5],[3,-5,4],[-23,5,4],[22,0,2],[0,14,2],[-10,6,2]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#d4e2f4" stroke="#e5effb" stroke-width="1.6"/>`).join('')
  const shade=Math.abs(phase)===1?`<path data-shadow="" d="M0 -35A35 35 0 0 ${phase===1?0:1} 0 35Z" fill="${dark}" stroke="none"/>`:''
  return figGroup(gap*(i+.5),46,`<circle r="40" fill="#36527b" stroke="none"/><circle data-disc="" r="35" fill="${phase===2?dark:'#fff'}" stroke="none"/>${relief}${shade}<circle r="35" stroke="#a9dcff" stroke-width="1.5"/>`+words(0,62,letters[i],19,'middle','#fff'))
 }).join('')
 const which={2:'karanlık',1:'sağ yarısı beyaz',0:'tamamı beyaz','-1':'sol yarısı beyaz'}
 const ratio={2:'330/118',3:'340/127',4:'400/110'}[letters.length]
 return sheetFigure(svg(w+' 139',figPanel(w,139,'#101f41')+stars+cards+words(w/2,130,'Kuzey yukarıda • Şematik görünüm',14,'middle','#bee6ff'),letters.length===3?'diagram wide':'diagram teachFig','Kuzey yukarıda. '+phases.map((n,i)=>letters[i]+', '+which[n]).join('. ')+'.'),ratio)
}
function modelOrbs(hanging){
 const radii=hanging?[24,43,11]:[43,11,24]
 const orbs=radii.map((r,i)=>{
  const x=60+120*i,y=hanging?62:100-r
  const shade=['#2473aa','#723fae','#087762'][i],tint=['#5cc5ff','#ad87ff','#47d7b5'][i]
  const base=hanging?`<path d="M${x} 5V${y-r}" stroke="#416183" stroke-width="2"/>`:`<ellipse cx="${x}" cy="101" rx="${r}" ry="4" fill="#9ec1d6" stroke="none"/>`
  return base+figGroup(x,y,`<circle data-orb="" r="${r}" fill="${shade}" stroke="#193751" stroke-width="1.7"/><g transform="scale(${r/40})" stroke="none"><circle cx="-4" cy="-5" r="33" fill="${tint}"/><circle cx="-10" cy="-10" r="24" fill="white" opacity=".15"/><path d="M-24-13Q-20-23-9-25" stroke="#fff" stroke-width="5"/></g>`)+words(x,126,'KLM'[i],18)
 }).join('')
 return sheetFigure(svg('360 153',figPanel(360,153)+(hanging?'<path d="M32 6H328" stroke="#234762" stroke-width="6"/>':'<path d="M12 100H348" stroke="#779bb7" stroke-width="4"/>')+orbs+words(180,146,'Ölçekli değildir.',14),hanging?'diagram teachFig':'diagram wide',(hanging?'K orta, L en büyük, M en küçük küre.':'K en büyük, L en küçük, M orta boy küre.')+' Ölçekli değildir.'),hanging?'380/132':'332/130')
}
function cellPair(labels='XY',blue=false){
 const chloro=(x,y,t)=>`<g transform="translate(${x} ${y}) rotate(${t})"><ellipse rx="15" ry="7.4" fill="#73d947" stroke="#19733e"/><path d="M-8-3v6M-3-4v8M2-4v8M7-3v6" stroke="#177541" stroke-width="2.7"/></g>`
 const nucleus=(x,y)=>figGroup(x,y,`<circle data-nucleus="" r="16" fill="${blue?'#58abff':'#b98df4'}" stroke="${blue?'#174b96':'#673398'}" stroke-width="2.2"/><circle cx="3" cy="2" r="6" fill="${blue?'#205dba':'#7339ae'}" stroke="none"/><path d="M-11-4Q-9-10-3-11" stroke="#fff" stroke-width="3"/>`)
 const mito=(x,y,t)=>`<g transform="translate(${x} ${y}) rotate(${t})"><path d="M-10-4C-4-8 1-2 7-4C16-6 15 5 6 6S-17 4-10-4Z" fill="#ffb95c" stroke="#ba4f23" stroke-width="1.5"/><path d="M-7 2l3-4 3 5 4-4 3 4" stroke="#b45620" stroke-width="1.5"/></g>`
 const dots=[[38,54],[68,34],[86,125],[157,97],[47,107],[166,44],[257,41],[295,99],[322,84],[247,94],[287,35],[222,77],[314,53],[275,117],[243,70],[328,71],[346,93]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.7" fill="#284768" opacity=".47" stroke="none"/>`).join('')
 const leaf=`<g data-cell="leaf"><rect x="11" y="9" width="174" height="133" rx="21" stroke-width="7" stroke="#267f67" fill="#aae9ac"/>
 <rect x="18" y="16" width="160" height="119" rx="14" stroke="#184965" stroke-width="2" fill="#f0fbca"/>
 <path d="M66 55Q66 40 85 40H134Q153 40 153 56V91Q153 111 135 111H77Q57 111 63 95Q69 79 66 55Z" fill="#94e1f8" stroke="#218aba"/>
 <path d="M74 60Q71 48 85 48H119M128 48H134" stroke="#eaffff" stroke-width="4"/>
 ${nucleus(43,76)}${chloro(45,34,-17)}${chloro(115,28,0)}${chloro(163,69,87)}${chloro(66,121,12)}${mito(79,27,-10)}${mito(135,123,-12)}</g>`
 const cheek=`<g data-cell="cheek"><path d="M234 24Q275-1 319 17Q362 26 370 63Q387 99 344 121Q295 148 248 134Q202 129 205 84Q200 45 234 24Z" fill="#ffcfb6" stroke="#913d4d" stroke-width="2.4"/>
 <path d="M218 68Q226 38 260 27M272 24L281 23" stroke="#fff4de" stroke-width="6"/>
 <path d="M274 128Q314 132 353 104" stroke="#f5ad96" stroke-width="7"/>
 ${nucleus(282,70)}${mito(245,57,-27)}${mito(323,105,-29)}${mito(255,112,17)}${mito(340,57,50)}</g>`
 return sheetFigure(svg('386 171',figPanel(386,171,'#f2f8ff')+'<g stroke-width="1.8">'+leaf+cheek+dots+'</g>'+words(98,163,labels[0],19)+words(289,163,labels[1],19),blue?'diagram teachFig':'diagram wide',labels[0]+' modelinde kalın dış sınır, ince iç sınır, büyük açık mavi bölge ve yeşil taralı ovaller var. '+labels[1]+' modelinde tek ince sınır var. İki modelde de '+(blue?'mavi':'mor')+' daire çekirdeği gösteriyor.'),blue?'390/168':'348/145')
}
function springSet(lengths,loads){
 const max=Math.max(...lengths),dy=112/max
 const panels=lengths.map((cm,i)=>{
  const bottom=32+cm*dy,turn=cm*dy/8
  // The same eight turns stretch from the zero tick to the reading.
  const coils=drawSeries(8,j=>figGroup(40,32+j*turn,`<path d="M0 0Q-17 0 -11 ${turn*.25}L11 ${turn*.75}Q17 ${turn} 0 ${turn}" stroke="#1d4666" stroke-width="2.8"/><path d="M-11 ${turn*.25}L11 ${turn*.75}" stroke="#82d9ff" stroke-width="1.2"/>`))
  const ruler=drawSeries(max+1,j=>`<path d="M70 ${32+j*dy}h${j%2?6:11}" stroke-width="1.5"/>`+(j%2?'':words(94,36+j*dy,j,13)))
  const mass=i?`<path d="M40 ${bottom}v7" stroke="#1d4666"/><rect x="14" y="${bottom+7}" width="52" height="25" rx="7" fill="#ffbf4f" stroke="#794821" stroke-width="2"/>${words(40,bottom+25,loads[i],16)}`:words(37,174,'Yüksüz',14)
  return figGroup(i*120,0,figPanel(116,183)+words(57,19,['I','II','III','IV'][i],17)+'<path d="M11 32H70" stroke="#144364" stroke-width="4"/><rect x="70" y="23" width="40" height="131" rx="4" fill="#fff" stroke="#8eafc9" stroke-width="1.5"/><path d="M70 32V144" stroke-width="1.5"/>'+ruler+words(92,174,'cm',13)+coils+mass+`<line data-length="${cm}" x1="40" x2="70" y1="${bottom}" y2="${bottom}" stroke="#c03127" stroke-width="2" stroke-dasharray="4 3"/>`)
 }).join('')
 return sheetFigure(svg((lengths.length*120-4)+' 183',panels,'diagram teachFig',lengths.map((n,i)=>['I','II','III','IV'][i]+' '+(loads[i]||'yüksüz')+', toplam boy '+n+' cm').join('. ')),'484/169')
}
