// Profile-specific ink exemplars. Store a small occupancy grid, never a copy of the page.
function inkSignature(lines){
 const paths=lines.filter(v=>v[0]==='pen').map(v=>inkUnpack(v[3]))
 if(!paths.length||paths.length>18)return null
 const bounds=handBounds(paths)
 if(!bounds.h||bounds.w>bounds.h*10)return null
 const pixels=handShape(bounds).cells
 const seen=new Set()
 for(const [x,y] of pixels)for(const dx of [-1,0,1])for(const dy of [-1,0,1])seen.add((x+dx+1)*20+y+dy+1)
 return {ratio:bounds.w/bounds.h,bits:[...seen]}
}
function inkPersonal(lines,mode,examMode){
 if(!Array.isArray(ui.glyphs)||!ui.glyphs.length)return ''
 const stamp=inkSignature(lines)
 if(!stamp)return ''
 const cells=new Set(stamp.bits)
 let best=.86,value=''
 for(const x of ui.glyphs){
  if(x.mode!==mode||!Array.isArray(x.bits)||!validGlyph(x.value)||examMode&&x.value.length>1)continue
  const score=2*x.bits.filter(v=>cells.has(v)).length/(x.bits.length+cells.size)-.12*Math.abs(stamp.ratio-x.ratio)
  if(score>best){best=score;value=x.value}
 }
 return value
}
const validGlyph=v=>typeof v==='string'&&/^[\p{L}0-9+×÷=−-]{1,18}$/u.test(v)
function trainInk(sheet,pick,out,hint,examMode){
 const value=out.value.trim(),s=inkSignature(sheet.lines)
 if(!validGlyph(value)||!s||examMode&&value.length>1){hint.textContent=examMode?'Tek bir harf veya rakam yaz.':'Sayfaya tek bir harf ya da kısa bir sözcük yaz. Önce okunan metni düzelt.';return}
 ui.glyphs=[{...s,value,mode:pick.value},...(ui.glyphs||[]).filter(x=>x.value!==value||x.mode!==pick.value)].slice(0,60)
 hint.textContent=persist()===false?'Yeterli alan yok.':'Bu örneği öğrendim. Benzer yazılarda seçmen için önereceğim.'
}
function cleanShape(line){
 const p=inkUnpack(line[3]),b=handBounds([p])
 if(!b.h&&!b.w)return
 const [x,y]=p[0],[a,c]=p.at(-1)
 const closed=Math.hypot(x-a,y-c)<Math.max(b.h,b.w)*.33
 if(!closed||Math.min(b.h,b.w)<6){
  const d=Math.abs(x-a),e=Math.abs(y-c)
  return [[x,y],[d<e*.2?x:a,e<d*.2?y:c]]
 }
 const corner=p.filter(([u,v])=>Math.min(u-b.l,b.r-u)/b.w<.08||Math.min(v-b.t,b.b-v)/b.h<.08).length/p.length
 return corner>.83?inkGeometry('rectangle',[b.l,b.t],[b.r,b.b]):Array.from({length:97},(_,i)=>[b.l+b.w*(1+Math.cos(i*Math.PI/48))/2,b.t+b.h*(1+Math.sin(i*Math.PI/48))/2])
}
function alignInk(text){
 const rows=text.trim().split('\n').map(s=>s.trim().match(/^(\d+)\s*([+\-−×*xX÷/:])\s*(\d+)\s*=\s*(\d+)$/))
 if(!rows.every(Boolean))return ''
 return rows.map(row=>row.slice(1).map((s,j)=>s.padStart(Math.max(...rows.map(v=>v[j+1].length)))).join(' ')).join('\n')
}
