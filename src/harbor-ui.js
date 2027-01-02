// All artwork is inline so the same games work with the offline bundle.
function portBanner(){
 return `<svg class="portSky" viewBox="0 0 800 206" aria-hidden="true" preserveAspectRatio="xMaxYMax slice">
 <defs><linearGradient id="portSea" x2="0" y2="1"><stop stop-color="#72ebed"/><stop offset="1" stop-color="#54b3ee"/></linearGradient>
 <linearGradient id="portSurf" x2=".15" y2="1"><stop stop-color="#0997b2"/><stop offset="1" stop-color="#074681"/></linearGradient></defs>
 <path fill="url(#portSea)" d="M0 0H800V206H0z"/><circle cx="606" cy="64" r="39" fill="#fff3a4" stroke="#fffac2" stroke-opacity=".5" stroke-width="12"/>
 <path fill="#fff" opacity=".88" d="M425 64q3-15 24-12q10-35 39-9q23-7 27 21zM602 82q4-9 17-9q17-31 40-4q32-1 32 13z"/>
 <path fill="#3ca4bb" d="M317 136Q420 28 470 136Q503 87 536 117Q572 80 623 135Q751 44 800 96V172H0Z"/>
 <path fill="url(#portSurf)" d="M0 133H800V206H0z"/>
 <path stroke="#aaf9fa" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7" d="M422 144h70m-41 39h36m122-13h27m-67 20h31m-90-3h19m207 0h37m-23-14h15m-211-35h86"/>
 <path d="M641 156Q657 107 699 125Q720 85 748 123Q791 93 811 136V167H626Z" fill="#186659"/>
 <path d="M624 162Q665 124 716 140Q743 109 800 143V167H624Z" fill="#8ee061"/><path d="M615 167Q705 148 802 157V170H616Z" fill="#ffda8b"/>
 <g stroke="#124065" stroke-width="3" stroke-linejoin="round"><path d="M673 147L685 51H710L724 147Z" fill="#fff8df"/><path fill="#fc7259" stroke="none" d="M684 65L712 58L715 79L681 86ZM679 105L718 96L721 118L676 126Z"/>
 <path d="M680 52V30H715V52M697 31V12" fill="#ffe589"/><path d="M673 31L697 16L721 31Z" fill="#f65d50"/><path d="M675 52H720M677 57H718" stroke-width="5"/><path d="M689 146V133a8 8 0 0 1 16 0V146Z" fill="#195880"/></g>
 <g class="portBoat" stroke="#183e63" stroke-width="3" stroke-linejoin="round"><path d="M517 151V71l24 6-24 7" fill="#ff7047"/><path d="M513 87L466 143H513Z" fill="#fff8e0"/><path d="M524 91Q563 114 565 143H524Z" fill="#ffc041"/><path d="M454 150H575L556 169H472Z" fill="#ff7650"/><path d="M458 155H569" stroke="#ffeeca" stroke-width="4"/><path d="M468 170h97" stroke="#cafaf7" stroke-width="4" stroke-linecap="round"/></g>
 <path d="M520 36q7-3 14 5q4-9 12-9m8 22q5-2 10 4q3-7 11-7m176 19q7-2 14 6q5-9 13-9" fill="none" stroke="#12557d" stroke-width="3" stroke-linecap="round"/>
 </svg>`
}
function portBadge(i){
 const art=[
  '<path d="M19 54L25 23H39L45 54Z" fill="#fff4d4"/><path d="M24 31H40L42 40H22Z" fill="#fa6852"/><path d="M23 23V13H41V23Z" fill="#ffda56"/><path d="M18 14L32 5L46 14Z" fill="#fa6852"/><path d="M15 54H50"/>',
  '<path d="M33 8V47M29 12V40H8Z" fill="#fff7dc"/><path d="M37 15Q51 21 53 40H37Z" fill="#ffbe35"/><path d="M5 46H59L49 56H15Z" fill="#f5795c"/>',
  '<circle cx="32" cy="32" r="24" fill="#ffbe43"/><circle cx="32" cy="32" r="19" fill="#fffde4"/><path d="M45 18L26 27L19 46L38 37Z" fill="#f46d53"/><circle cx="32" cy="32" r="3" fill="white"/>',
  '<path d="M8 29Q8 12 19 12H45Q56 12 56 29V51H8Z" fill="#cb7443"/><path d="M8 28H56V33H8ZM15 13H21V51H15ZM43 13H49V51H43Z" fill="#ffd55a"/><path d="M26 27H38V40H26Z" fill="#fff4b5"/><path d="M32 32v4"/>',
  '<path d="M9 19L32 8L55 19V45L32 57L9 45Z" fill="#ffbf59"/><path d="M9 19L32 31L55 19L32 8Z" fill="#fff1b6"/><path d="M32 31V57M20 14L43 25V36"/>',
  '<path fill="#ffda8f" d="M6 24H58V31H6ZM6 39H58V46H6Z"/>'+[11,27,43].map(x=>`<path transform="translate(${x})" fill="#fff6d9" d="M0 54V16L5 9L10 16V54Z"/>`).join(''),
  '<path d="M8 8H56V56H8Z" fill="#fff3c9"/><path d="M8 32H56M32 8V56"/><path d="M8 32L32 8L56 32L32 56Z" fill="#37c9c6"/><path d="M21 32L32 21L43 32L32 43Z" fill="#ffda51"/>'
 ]
 return `<svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true" stroke="#163955" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${art[i]}</svg>`
}
function portDrawing(q,values){
 const wrap=(body,alt,h=178)=>`<svg class="portPlot" viewBox="0 0 360 ${h}" role="img" aria-label="${alt}">${body}</svg>`
 const label=(x,y,text)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#123554" font-size="15" font-weight="900" stroke="#edfcff" paint-order="stroke" stroke-width="4">${text}</text>`
 if(q.id===1){
  const ta=Math.tan(q.a*Math.PI/180),tb=Math.tan(q.b*Math.PI/180)
  const scale=Math.min(234,111*(1/ta+1/tb)),left=180-scale/2
  const dy=scale/(1/ta+1/tb),x=left+dy/ta,y=136-dy
  return wrap(`<path d="M0 155Q15 147 30 155T60 155T90 155T120 155T150 155T180 155T210 155T240 155T270 155T300 155T330 155T360 155V178H0" fill="#50d4e0"/><path d="M${left-12} 140h${scale+24}l-16 15H${left+4}Z" fill="#195676"/>
  <path d="M${left} 136L${x} ${y}L${left+scale} 136Z" fill="#ffce66" stroke="#8d410c" stroke-width="2.5"/>
  ${label(left-16,131,q.a+'°')}${label(left+scale+16,131,q.b+'°')}${label(x,y-7,(values[0]||'?')+'°')}`,`Üçgen yelkenin alt açıları ${q.a} ve ${q.b} derece. Tepe açısı aranıyor.`)
 }
 if(q.id===2){
  const scale=104/q.d,X=x=>128+x*scale,Y=y=>161-y*scale
  const j=q.names.indexOf(values[0]),point=q.points[j]
  return wrap(`<circle cx="128" cy="161" r="${scale*q.r}" fill="#36c9c41c" stroke="#047d83" stroke-width="2"/>
  <circle cx="232" cy="161" r="${scale*q.s}" fill="#9261e91c" stroke="#7547cd" stroke-width="2"/>
  <path d="M128 161H232${point?'L'+X(point[0])+' '+Y(point[1])+'Z':''}" stroke="#193f69" stroke-width="3" fill="#ffbe4466"/>
  ${[[0,0],[q.d,0],...q.points].map(([x,y],i)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${i===j+2&&j!==-1?'#e14d20':'#103859'}"/>${label(X(x),Y(y)+(i<2?24:-12),['A','B',...q.names][i])}`).join('')}`,`Çemberlerin üst kısmı. A ve B merkez. ${q.points.map(([x],i)=>q.names[i]+(x===0?' yalnız A merkezli çemberde':x===q.d?' yalnız B merkezli çemberde':' iki çemberin üzerinde')).join('. ')}.`,201)
 }
 if(q.id===5||q.id===6){
  const fence=q.id===5,w=fence?+values[0]:q.w,h=fence?+values[1]:q.h
  const scale=Math.min(29,284/w,158/h)
  const cells=Array.from({length:w*h},(_,i)=>{
   const x=i%w,y=Math.floor(i/w),lost=!fence&&x>=w-q.lostW&&y>=h-q.lostH
   if(lost&&values[2]!=='built')return ''
   const color=fence?['#a6e587','#87ce74']:lost?['#ffae5a','#ffcd67']:['#55d2da','#27aebf']
   return `<rect x="${x}" y="${y}" width="1" height="1" fill="${color[(x+y)%2]}" stroke="${fence?'#40836a':'#fff'}" stroke-width=".05"/>`
  }).join('')
  return wrap(`<g transform="translate(${180-w*scale/2} ${97-h*scale/2}) scale(${scale})"><rect width="${w}" height="${h}" fill="#ffedcd"/>${cells}<rect width="${w}" height="${h}" fill="none" stroke="${fence?'#ac5434':'#176079'}" stroke-width="${3/scale}"/></g>${fence?label(180,194,'Çevre '+2*(w+h)+' m · Fark '+Math.abs(w-h)+' m'):''}`,fence?`${w} metreye ${h} metre dikdörtgen`:`${w} sütun ve ${h} sıradan oluşan pano. Sağ altta ${q.lostW} sütun ve ${q.lostH} sıra eksik.`,201)
 }
 return ''
}
function portShape(n,spin){
 const outline=['M16 72L60 13L102 72Z','M16 69L27 17L94 20L103 66Z','M20 40L60 10L99 40L82 77H38Z','M16 45L38 13H82L104 45L82 77H38Z','M19 14L60 36L101 14L89 75H31Z','M19 40L60 13L99 40L83 74H38','M22 69L29 18H90Q60 44 98 69Z','M21 18L99 72H21L99 18Z','M21 65A39 39 0 0 1 99 65Z']
 const alt=['Üç düz çizgi uç uca kapalı','Dört düz çizgi uç uca kapalı','Beş düz çizgi uç uca kapalı','Altı düz çizgi uç uca kapalı','İçe girintili, beş düz çizgi uç uca kapalı','Uçları birleşmeyen dört çizgi','Bir kenarı eğri kapalı şekil','Karşı kenarları ortada kesişen kapalı şekil','Bir yay ve bir doğru parçası']
 return `<svg viewBox="0 0 120 90" role="img" aria-label="${alt[n]}"><path d="${outline[n]}" transform="rotate(${spin} 60 45)" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
}
function portFields(q,v){
 const num=(index,name,size=4)=>`<label>${name}<input data-number="${index}" type="text" inputmode="numeric" maxlength="${size}" autocomplete="off" value="${v[index]||''}"></label>`
 const chips=(index,options,title)=>`<div class="portChips" role="group" aria-label="${title}">${options.map(item=>`<button type="button" data-index="${index}" data-pick="${item}" aria-pressed="${item===v[index]}">${item}</button>`).join('')}</div>`
 const step=(i,name)=>`<div class="portStep"><b>${name}</b><button type="button" data-step="${i}" data-change="-1" aria-label="${name} azalt">−</button><output>${v[i]} m</output><button type="button" data-step="${i}" data-change="1" aria-label="${name} artır">+</button></div>`
 const ops=['+','−','×','÷']
 switch(q.id){
 case 0:return ['Kayalıkları aydınlatmak için çokgen olan bütün şekilleri seç.',`<div class="portShapes">${q.shapes.map((n,i)=>`<button type="button" data-shape="${i}" aria-pressed="${v.includes(String(i))}"><span>${String.fromCharCode(65+i)}</span>${portShape(n,q.spin)}</button>`).join('')}</div>`]
 case 1:return ['Yelkenin eksik açısını bul. Üçgeni açılarına göre sınıflandır.',num(0,'Tepe açısı (°)',3)+chips(1,q.types,'Üçgen türü')]
 case 2:return [`AB = ${q.d} cm. A merkezli çemberin yarıçapı ${q.r} cm, B merkezlinin ${q.s} cm. İki çemberin ortak noktasını seç. Oluşan üçgenin kenarlarını karşılaştır.`,chips(0,q.names,'Üçüncü köşe')+chips(1,q.types,'Kenarlarına göre üçgen')]
 case 3:return ['Sandığı açmak için söylenen sayıyı kur. Kartlara soldan sağa sırayla dokun.',`<blockquote>${q.words}</blockquote><div class="portSlots">${['Milyar','Milyon','Bin','Birler'].map((name,i)=>`<span>${name}<b>${v[i]||'—'}</b></span>`).join('')}</div>
 <div class="portChips">${q.blocks.map(s=>`<button type="button" data-block="${s}" ${v.includes(s)||v.length===4?'disabled':''}>${s}</button>`).join('')}<button type="button" data-undo ${v.length?'':'disabled'}>Geri al</button></div>`]
 case 4:return [q.ask,`<p>İki adım için işlem işaretlerini seç.</p><div class="portOperation">${q.l} ${chips(0,ops,'İlk işlem')} ${q.h}</div><div class="portOperation">İlk sonuç ${chips(1,ops,'İkinci işlem')} ${q.j}</div>${num(2,'Sonucum')}`]
 case 5:return [`Kıyıdaki dikdörtgen bahçenin çevresine ${q.perimeter} m çit döşe. Uzun kenar, kısa kenardan ${q.diff} m daha uzun olmalı. İki kenarı ayarla.`,step(0,'Uzun kenar')+step(1,'Kısa kenar')]
 case 6:return ['Her taş 1 dm² yer kaplıyor. Panonun tamamının alanını bul. Sağ alttaki boşluğu doldurmak için kaç taş gerek?',`<div class="portPair">${num(0,'Tüm alan (dm²)')}${num(1,'Eksik taş sayısı')}</div>`]
 }
}
function portValid(s){
 return s&&Number.isSafeInteger(s.next)&&s.next>=0&&s.next<1e9&&Array.isArray(s.trips)&&s.trips.length<=portRoutes.length&&s.trips.every((t,i)=>!t||Number.isSafeInteger(t.seed)&&t.seed>=0&&t.seed<s.next&&typeof t.help==='boolean'&&typeof t.solved==='boolean'&&Array.isArray(t.results)&&t.results.every(x=>typeof x==='boolean')&&t.results.length<=portRoutes[i].length&&(!t.solved||t.results.length))
}
function mathPort(route){
 if(!portValid(ui.port))ui.port={next:0,trips:[]}
 const book=ui.port
 let selected=Number.isInteger(route)&&route>=0&&route<=tables.mat.length?route:book.last
 if(!Number.isInteger(selected)||selected<0||selected>tables.mat.length)selected=0
 const title=i=>i===0?'Tüm konular':i<=tables.mat.length?'Senaryo '+i:portGames[i-1-tables.mat.length][1]
 const solo=i=>i>tables.mat.length
 const done=i=>book.trips[i]?.results.length===portRoutes[i].length
 const backBtn=btn('mathDesk',icon('back')+'Matematik masası','link')
 const stage=html=>show('workshop',`<section class="port">${html}</section>`)
 function launch(i,restart=false){
  if(!solo(i))book.last=selected=i
  if(!book.trips[i]||restart){
   book.trips[i]={seed:book.next++,results:[],help:false,solved:false}
   persist()
  }
  if(done(i)&&!book.trips[i].solved)return finishTrip(i)
  play(i)
 }
 function menu(){
  const trip=book.trips[selected],ids=portRoutes[selected]
  const counts=portWeek(ui.activity,today())
  const missed=studyEvidence(historyList,'mat').missed.map(v=>v.t.q[v.i].code)
  const suggested=ids.find(id=>missed.includes(portGames[id][0]))??ids.find(id=>counts[id][0]>counts[id][1])
  const label=done(selected)?'Sonucu gör':trip?'Kaldığım yerden':'Yola çık'
  stage(`<div class="row spread">${backBtn}${btn('studioPlay','Oyunlar','link')}</div>
  <div class="portHero">${portBanner()}<div><b>5. sınıf · 1. dönem 2. yazılı</b><h1>Matematik limanı</h1><p>Rotanı seç, her durakta bir inci topla.</p></div></div>
  <section class="panel portMap"><h2>Yazılı rotam</h2>
   <div class="portTabs" role="group" aria-label="Yazılı senaryosu">${portRoutes.slice(0,tables.mat.length+1).map((_,i)=>`<button data-route="${i}" aria-pressed="${selected===i}" aria-label="${title(i)}">${i||'Tümü'}${done(i)?' ✓':''}</button>`).join('')}</div>
   <div class="row spread"><b>${title(selected)} · ${trip?.results.length||0} / ${ids.length} durak</b><button id="portGo" class="primary">${label} ${icon('arrow')}</button></div>
   <div class="portTrail" aria-label="Duraklar">${ids.map((id,j)=>`<span aria-label="${j+1}. durak · ${portGames[id][1]}" class="${trip?.results.length>j?'lit':''}">${portBadge(id)}</span>`).join('')}</div>
  </section>
  <h2>Tek oyun seç</h2><p>Her oyunda üç görev var. Süre sınırı yok.</p>
  <div class="portCards">${[...new Set(ids)].map(id=>{
   const key=id+1+tables.mat.length,t=book.trips[key]
   const [,name,topic]=portGames[id]
   return `<button data-sail="${key}"><span class="portSeal">${portBadge(id)}</span><span>${name}<small>${topic}</small><small>${done(key)?'✓ Tamamlandı · Tekrar oyna':t?t.results.length+' / 3 · Devam et':suggested===id?'Biraz daha çalışalım':'Oyna →'}</small></span></button>`
  }).join('')}</div>${portReport(counts)}<p class="small">Oyunlar yazılı puanını değiştirmez. Okulunun duyurduğu senaryoyu kontrol et.</p>`)
  main.querySelectorAll('[data-route]').forEach(el=>el.onclick=()=>{
   book.last=selected=+el.dataset.route;persist();menu()
   main.querySelector('[data-route="'+selected+'"]').focus({preventScroll:true})
  })
  $('#portGo').onclick=()=>launch(selected)
  main.querySelectorAll('[data-sail]').forEach(el=>el.onclick=()=>launch(+el.dataset.sail,done(+el.dataset.sail)))
 }
 function finishTrip(i){
  const t=book.trips[i],ids=portRoutes[i],again=[...new Set(ids.filter((_,j)=>!t.results[j]))]
  stage(`<div class="row spread"><button class="link" id="portBack">${icon('back')} Limana dön</button>${backBtn}</div>
  <div class="portHero">${portBanner()}<div><b>${title(i)}</b><h1>Hazine senin!</h1><p>${ids.length} inci topladın.</p></div></div>
  <section class="panel"><h2>Yolculuğum</h2><div class="portChest" aria-hidden="true">${ids.map((_,j)=>`<i class="portGem" style="animation-delay:${j*75}ms"></i>`).join('')}</div><p>${t.results.filter(Boolean).length} görevi ilk denemede ipucusuz çözdün.</p>
  ${again.length?'<h3>Biraz daha alıştırma</h3>'+again.map(id=>`<button class="btn" data-again="${id+1+tables.mat.length}">${portGames[id][1]}</button>`).join(''):'<p>Tüm durakları kendi başına geçtin!</p>'}
  <div class="row"><button class="primary" id="portRestart">Yeni görevlerle oyna</button><button class="btn" id="portExam">${i>0&&!solo(i)?title(i)+' · Yazılıya geç':'Matematik yazılıları'}</button></div></section>`)
  $('#portBack').onclick=menu
  $('#portRestart').onclick=()=>launch(i,true)
  $('#portExam').onclick=()=>{course='mat';scenario=i>0&&!solo(i)?i-1:0;duration=40;form=firstForm(course);detail()}
  main.querySelectorAll('[data-again]').forEach(b=>b.onclick=()=>launch(+b.dataset.again,done(+b.dataset.again)))
 }

 function play(i){
  const t=book.trips[i],route=portRoutes[i],step=t.results.length-Number(t.solved)
  const id=route[step],q=portRound(id,t.seed),[code,name,topic]=portGames[id]
  let v=t.solved?q.answer.slice():id===5?['3','2']:[]
  if(!t.solved&&Array.isArray(t.draft)){
   const draft=t.draft
   const allowed=x=>typeof x==='string'&&(/^[0-9]{0,4}$/.test(x)||q.types?.includes(x)||q.names?.includes(x)||['+','−','×','÷'].includes(x))
   if(draft.length<=6&&draft.every(x=>x==null||allowed(x))&&(id!==5||draft.length===2&&draft.every(x=>Number.isInteger(+x)&&+x>=1&&+x<=12)))v=draft.slice()
  }
  function remember(){t.draft=v.slice();persist()}
  const [ask,fields]=portFields(q,v)
  stage(`<div class="row spread"><button class="link" id="portBack">${icon('back')} Limana dön</button><b>${title(i)} · ${step+1} / ${route.length}</b></div>
   <div class="portLine" aria-hidden="true">${route.map((_,j)=>`<span class="${j<t.results.length?'lit':j===step?'here':''}"></span>`).join('')}</div>
   <section class="panel portTask"><div class="portTitle"><span class="portSeal">${portBadge(id)}</span><div><h1>${name}</h1><small>${topic} · ${code}</small></div></div>
   <p class="portAsk">${ask}</p><div id="portPicture"></div>
   <form id="portSolve"><fieldset id="portTools">${fields}</fieldset>
    <p id="portTip" hidden></p><div id="portNote" role="status"></div>
    <div class="row" id="portActions"><button type="submit" class="primary">Kontrol et</button><button type="button" id="portHint" class="btn">İpucu</button><button type="button" id="portSee" hidden class="link">Çözümü incele</button></div>
   </form></section>`)
  $('#portBack').onclick=menu
  const tools=$('#portTools'),note=$('#portNote'),tip=$('#portTip')
  function update(){
   $('#portPicture').innerHTML=portDrawing(q,t.solved?[...v,'built']:v)
   tools.querySelectorAll('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',v[b.dataset.index]===b.dataset.pick))
   tools.querySelectorAll('[data-shape]').forEach(b=>b.setAttribute('aria-pressed',v.includes(b.dataset.shape)))
   if(id===3){
    tools.querySelectorAll('.portSlots b').forEach((b,k)=>b.textContent=v[k]||'—')
    tools.querySelectorAll('[data-block]').forEach(b=>b.disabled=v.includes(b.dataset.block)||v.length===4)
    tools.querySelector('[data-undo]').disabled=!v.length
   }
   if(id===5){
    tools.querySelectorAll('output').forEach((b,k)=>b.textContent=v[k]+' m')
    tools.querySelectorAll('[data-step]').forEach(b=>{
     const n=+v[b.dataset.step]+Number(b.dataset.change)
     b.disabled=n<1||n>12
    })
   }
  }
  function support(){
   t.help=true;persist()
   tip.hidden=false;tip.textContent=q.hint
   $('#portSee').hidden=false
  }
  function solved(){
   update()
   tools.disabled=true;tip.hidden=true
   $('.portLine span:nth-child('+(step+1)+')').className='lit'
   note.className='portWon'
   note.innerHTML='<i class="portGem" aria-hidden="true"></i><strong>Bir inci kazandın!</strong> '+q.why
   $('#portActions').innerHTML=`<button type="button" id="portNext" class="primary">${done(i)?'Hazineyi aç':'Sonraki durak'} ${icon('arrow')}</button>`
   $('#portNext').onclick=()=>{
    t.solved=false;t.help=false
    if(!done(i))t.seed=book.next++
    persist()
    if(done(i))finishTrip(i)
    else play(i)
   }
   $('#portNext').focus({preventScroll:true})
   $('#portActions').scrollIntoView({block:'nearest'})
  }
  tools.oninput=e=>{
   if(e.target.dataset.number==null)return
   v[e.target.dataset.number]=e.target.value=e.target.value.replace(/\D/g,'')
   note.textContent=''
   remember();if(id===1)update()
  }
  tools.onclick=e=>{
   const b=e.target.closest('button')
   if(!b||t.solved)return
   const d=b.dataset
   if(d.shape!=null)v=v.includes(d.shape)?v.filter(x=>x!==d.shape):[...v,d.shape].sort()
   if(d.pick!=null)v[d.index]=d.pick
   if(d.block!=null&&v.length<4&&!v.includes(d.block))v.push(d.block)
   if(d.undo!=null)v.pop()
   if(d.step!=null)v[d.step]=String(+v[d.step]+Number(d.change))
   note.textContent='';remember();update()
  }
  $('#portHint').onclick=support
  $('#portSee').onclick=()=>{
   support()
   tip.textContent=q.why+' Şimdi sen dene.'
   if(id===0)tip.textContent='Fenerler '+q.answer.map(j=>String.fromCharCode(65+Number(j))).join(', ')+'. '+tip.textContent
   tip.scrollIntoView({block:'nearest'})
  }
  $('#portSolve').onsubmit=e=>{
   e.preventDefault()
   if(t.solved)return
   const missing=id===0?!v.length:q.answer.some((_,j)=>!v[j])
   if(missing){note.textContent='Önce bütün seçimlerini tamamla.';return}
   const clean=v.map(x=>id!==3&&/^\d+$/.test(x)?String(+x):x)
   const bad=q.answer.findIndex((x,j)=>x!==clean[j])
   if(bad>=0||clean.length!==q.answer.length){
    support()
    note.textContent=id===0?'Seçtiğin şekillerden biri uygun değil ya da bir şekil eksik.':id===5?'Çevreyi, kenar farkını ve uzun kenarın yerini kontrol et.':id===3?['Milyar','Milyon','Bin','Birler'][bad]+' bölüğünü kontrol et.':id===4?['İlk işlem işaretine tekrar bak.','İkinci işlem işaretine tekrar bak.','İşaretler doğru. Sonucu yeniden hesapla.'][bad]:bad===0?'İlk yanıtına yeniden bak.':'İlk yanıtın doğru. İkinciyi yeniden dene.'
    note.scrollIntoView({block:'nearest'})
    return
   }
   delete t.draft
   t.results.push(!t.help)
   t.solved=true
   recordActivity('Matematik limanı · '+name,!t.help)
   solved()
  }
  if(t.solved)solved()
  else{update();if(t.help)support()}
 }
 menu()
}
