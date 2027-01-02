// All artwork is inline so the same games work with the offline bundle.
function portBanner(){return `<img class="portSky" src="${labTextures.harbour}" alt="">`}
function seaBadge(i){
 return `<i class="seaArt" aria-hidden="true" style="background-position:${(i%4)*100/3}% ${Math.floor(i/4)*100/3}%"></i>`
}
function portBadge(i){return seaBadge(i)}
function tideBadge(i){return seaBadge(i+8)}
function portDrawing(q,values){
 if(q.id>=7)return tideDrawing(q,values)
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
  const scale=88/q.d,X=x=>136+x*scale,Y=y=>120-y*scale
  const j=q.names.indexOf(values[0]),point=q.points[j]
  return wrap(`<circle cx="136" cy="120" r="${scale*q.r}" fill="#36c9c41c" stroke="#047d83" stroke-width="2"/>
  <circle cx="224" cy="120" r="${scale*q.s}" fill="#9261e91c" stroke="#7547cd" stroke-width="2"/>
  <path d="M136 120H224${point?'L'+X(point[0])+' '+Y(point[1])+'Z':''}" stroke="#193f69" stroke-width="3" fill="#ffbe4466"/>
  ${[[0,0],[q.d,0],...q.points].map(([x,y],i)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${i===j+2&&j!==-1?'#e14d20':'#103859'}"/>${label(X(x),Y(y)+(i<2?24:-12),['A','B',...q.names][i])}`).join('')}`,`A ve B merkezli iki çember. Üstte işaretlenen adaylar. ${q.points.map(([x],i)=>q.names[i]+(x===0?' yalnız A merkezli çemberde':x===q.d?' yalnız B merkezli çemberde':' iki çemberin üzerinde')).join('. ')}.`,224)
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
 const step=(i,name)=>`<div class="portStep"><b>${name}</b><button type="button" data-step="${i}" data-change="-1" aria-label="${name} azalt">−</button><output>${v[i]}${q.id===5?' m':''}</output><button type="button" data-step="${i}" data-change="1" aria-label="${name} artır">+</button></div>`
 if(q.id>=7)return [q.ask,tideFields(q,v,{step,num,chips})]
 const ops=['+','−','×','÷']
 switch(q.id){
 case 0:return ['Kayalıkları aydınlatmak için çokgen olan bütün şekilleri seç.',`<div class="portShapes">${q.shapes.map((n,i)=>`<button type="button" data-shape="${i}" aria-pressed="${v.includes(String(i))}"><span>${String.fromCharCode(65+i)}</span>${portShape(n,q.spin)}</button>`).join('')}</div>`]
 case 1:return ['Yelkenin eksik açısını bul. Üçgeni açılarına göre sınıflandır.',num(0,'Tepe açısı (°)',3)+chips(1,q.types,'Üçgen türü')]
 case 2:return [`A ve B merkezleri arasındaki uzaklık ${q.d} cm. A merkezli çemberin yarıçapı ${q.r} cm, B merkezli çemberin yarıçapı ${q.s} cm. K, L ve M arasından iki çemberin de üzerinde olan noktayı seç. Bu noktayla A ve B’nin oluşturduğu üçgenin kenarlarını karşılaştır.`,chips(0,q.names,'Üçüncü köşe')+chips(1,q.types,'Kenarlarına göre üçgen')]
 case 3:return ['Sandığı açmak için okunuşu verilen sayıyı oluştur. Kartlara soldan sağa sırayla dokun.',`<blockquote>${q.words}</blockquote><div class="portSlots">${['Milyar','Milyon','Bin','Birler'].map((name,i)=>`<span>${name}<b>${v[i]||'—'}</b></span>`).join('')}</div>
 <div class="portChips">${q.blocks.map(s=>`<button type="button" data-block="${s}" ${v.includes(s)||v.length===q.answer.length?'disabled':''}>${s}</button>`).join('')}<button type="button" data-undo ${v.length?'':'disabled'}>Geri al</button></div>`]
 case 4:return [q.ask,`<p>İki adım için işlem işaretlerini seç.</p><div class="portOperation">${q.l} ${chips(0,ops,'İlk işlem')} ${q.h}</div><div class="portOperation">İlk sonuç ${chips(1,ops,'İkinci işlem')} ${q.j}</div>${num(2,'Sonucum')}`]
 case 5:return [`Kıyıdaki dikdörtgen bahçenin çevresi ${q.perimeter} m olmalı. Uzun kenar, kısa kenardan ${q.diff} m daha uzun olmalı. İki kenarı ayarla.`,step(0,'Uzun kenar')+step(1,'Kısa kenar')]
 case 6:return ['Pano dikdörtgen biçiminde. Her kare taş 1 dm² yer kaplıyor. Boşluk dâhil tüm panonun alanını bul. Sağ alttaki boşluğu doldurmak için kaç taş gerek?',`<div class="portPair">${num(0,'Tüm alan (dm²)')}${num(1,'Eksik taş sayısı')}</div>`]
 }
}
function portValid(s,routes=portRoutes){
 return s&&Number.isSafeInteger(s.next)&&s.next>=0&&s.next<1e9&&Array.isArray(s.trips)&&s.trips.length<=routes.length&&s.trips.every((t,i)=>!t||Number.isSafeInteger(t.seed)&&t.seed>=0&&t.seed<s.next&&typeof t.help==='boolean'&&typeof t.solved==='boolean'&&Array.isArray(t.results)&&t.results.every(x=>typeof x==='boolean')&&t.results.length<=routes[i].length&&(!t.solved||t.results.length))
}
function mathPort(route){gameHub(route,false)}
function scienceBase(route){gameHub(route,true)}
function gameHub(route,fen,deep=false){
 const [subject,key,hub,games,routes,badge,banner,returnText]=fen?
  ['fen','baseTrips','Bilim üssü',baseGames,baseRoutes,baseBadge,baseBanner,'Üsse dön']:deep?
  ['mat','tide','Hazine rotası',tideGames,portRoutes,tideBadge,portBanner,'Limana dön']:
  ['mat','port','Matematik limanı',portGames,portRoutes,portBadge,portBanner,'Limana dön']
 if(!portValid(ui[key],routes))ui[key]={next:0,trips:[]}
 const book=ui[key]
 let selected=Number.isInteger(route)&&route>=0&&route<=tables[subject].length?route:book.last
 if(!Number.isInteger(selected)||selected<0||selected>tables[subject].length)selected=0
 const title=i=>i===0?'Tüm konular':i<=tables[subject].length?'Senaryo '+i:games[i-1-tables[subject].length][1]
 const solo=i=>i>tables[subject].length
 const done=i=>book.trips[i]?.results.length===routes[i].length
 const backBtn=fen?btn('labPlus',icon('back')+'Deneyler'):btn('mathDesk',icon('back')+'Matematik masası','link')
 const stage=html=>{
  show('workshop',`<section class="port${fen?' station':' seaQuest'}">${html}</section>`)
  main.querySelector('.port').style.setProperty('--treasures','url("'+(fen?labTextures.badges:labTextures.treasure)+'")')
 }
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
  const trip=book.trips[selected],ids=routes[selected]
  const counts=portWeek(ui.activity,today(),games,hub)
  const missed=studyEvidence(historyList,subject).missed.map(v=>v.t.q[v.i].code)
  const suggested=ids.find(id=>missed.includes(games[id][0]))??ids.find(id=>counts[id][0]>counts[id][1])
  const label=done(selected)?'Sonucu gör':trip?'Kaldığım yerden':fen?'Göreve başla':'Yola çık'
  stage(`<div class="row spread">${backBtn}${btn('studioPlay','Oyunlar','link')}</div>
  <div class="portHero">${banner()}<div><b>5. sınıf · 1. dönem 2. yazılı</b><h1>${hub}</h1><p>${fen?'Deneyleri tamamla, yıldızları topla.':'Rotanı seç, her durakta bir inci topla.'}</p></div></div>
  ${fen?'':`<div class="seaTabs"><button class="btn" aria-pressed="${!deep}" data-act="mathPort:${selected}">Liman oyunları</button><button class="btn" aria-pressed="${deep}" data-act="tide:${selected}">Hazine rotası</button></div>`}
  <section class="panel portMap"><h2>Yazılı rotam</h2>
   <div class="portTabs" role="group" aria-label="Yazılı senaryosu">${routes.slice(0,tables[subject].length+1).map((_,i)=>`<button data-route="${i}" aria-pressed="${selected===i}" aria-label="${title(i)}">${i||'Tümü'}${done(i)?' ✓':''}</button>`).join('')}</div>
   <div class="row spread"><b>${title(selected)} · ${trip?.results.length||0} / ${ids.length} durak</b><button id="portGo" class="primary">${label} ${icon('arrow')}</button></div>
   <div class="portTrail" aria-label="Duraklar">${ids.map((id,j)=>`<span aria-label="${j+1}. durak · ${games[id][1]}" class="${trip?.results.length>j?'lit':''}">${badge(id)}</span>`).join('')}</div>
  </section>
  <h2>Tek oyun seç</h2><p>Her oyunda üç görev var. Süre sınırı yok.</p>
  <div class="portCards">${[...new Set(ids)].map(id=>{
   const key=id+1+tables[subject].length,t=book.trips[key]
   const [,name,topic]=games[id]
   return `<button data-sail="${key}"><span class="portSeal">${badge(id)}</span><span>${name}<small>${topic}</small><small>${done(key)?'✓ Tamamlandı · Tekrar oyna':t?t.results.length+' / 3 · Devam et':suggested===id?'Biraz daha çalışalım':'Oyna →'}</small></span></button>`
  }).join('')}</div>${portReport(counts,games,hub)}<p class="small">Oyunlar yazılı puanını değiştirmez. Okulunun duyurduğu senaryoyu kontrol et.</p>`)
  main.querySelectorAll('[data-route]').forEach(el=>el.onclick=()=>{
   book.last=selected=+el.dataset.route;persist();menu()
   main.querySelector('[data-route="'+selected+'"]').focus({preventScroll:true})
  })
  $('#portGo').onclick=()=>launch(selected)
  main.querySelectorAll('[data-sail]').forEach(el=>el.onclick=()=>launch(+el.dataset.sail,done(+el.dataset.sail)))
 }
 function finishTrip(i){
  const t=book.trips[i],ids=routes[i],again=[...new Set(ids.filter((_,j)=>!t.results[j]))]
  stage(`<div class="row spread"><button class="link" id="portBack">${icon('back')} ${returnText}</button>${backBtn}</div>
  <div class="portHero">${banner()}<div><b>${title(i)}</b><h1>${fen?'Görev tamam!':'Hazine senin!'}</h1><p>${ids.length} ${fen?'yıldız':'inci'} topladın.</p></div></div>
  <section class="panel"><h2>Yolculuğum</h2><div class="portChest" aria-hidden="true">${ids.map((_,j)=>`<i class="portGem" style="animation-delay:${j*75}ms"></i>`).join('')}</div><p>${t.results.filter(Boolean).length} görevi ilk denemede ipucusuz çözdün.</p>
  ${again.length?'<h3>Biraz daha alıştırma</h3>'+again.map(id=>`<button class="btn" data-again="${id+1+tables[subject].length}">${games[id][1]}</button>`).join(''):'<p>Tüm durakları kendi başına geçtin!</p>'}
  <div class="row"><button class="primary" id="portRestart">Yeni görevlerle oyna</button><button class="btn" id="portExam">${i>0&&!solo(i)?title(i)+' · Yazılıya geç':shortName(subject)+' yazılıları'}</button></div></section>`)
  $('#portBack').onclick=menu
  $('#portRestart').onclick=()=>launch(i,true)
  $('#portExam').onclick=()=>{course=subject;scenario=i>0&&!solo(i)?i-1:0;duration=40;form=firstForm(course);detail()}
  main.querySelectorAll('[data-again]').forEach(b=>b.onclick=()=>launch(+b.dataset.again,done(+b.dataset.again)))
 }

 function play(i){
  const t=book.trips[i],route=routes[i],step=t.results.length-Number(t.solved)
  const game=route[step],id=deep?game+7:game,[code,name,topic]=games[game]
  function next(){
   t.solved=false;t.help=false
   if(!done(i))t.seed=book.next++
   persist()
   if(done(i))finishTrip(i)
   else play(i)
  }
  if(fen)return basePlay({t,id,menu,stage,next,step,route,title:title(i),hub})
  const q=deep?tideRound(id,t.seed):portRound(id,t.seed)
  if(id===8)q.types=['Dar açılı','Dik açılı','Geniş açılı']
  if(id===9)q.types=['Evet','Hayır']
  let v=t.solved?q.answer.slice():id===5?['3','2']:id===7?['3','0']:[]
  if(!t.solved&&Array.isArray(t.draft)){
   const draft=t.draft
   const allowed=x=>typeof x==='string'&&(/^[0-9]{0,4}$/.test(x)||q.types?.includes(x)||q.names?.includes(x)||['+','−','×','÷'].includes(x))
   const stepValid=id===7?draft.length===2&&+draft[0]>=3&&+draft[0]<=8&&+draft[1]>=0&&+draft[1]<=+draft[0]-3:id!==5||draft.length===2&&draft.every(x=>Number.isInteger(+x)&&+x>=1&&+x<=12)
   if(draft.length<=7&&draft.every(x=>x==null||allowed(x))&&stepValid)v=draft.slice()
  }
  function remember(){t.draft=v.slice();persist()}
  const [ask,fields]=portFields(q,v)
  stage(`<div class="row spread"><button class="link" id="portBack">${icon('back')} Limana dön</button><b>${title(i)} · ${step+1} / ${route.length}</b></div>
   <div class="portLine" aria-hidden="true">${route.map((_,j)=>`<span class="${j<t.results.length?'lit':j===step?'here':''}"></span>`).join('')}</div>
   <section class="panel portTask"><div class="portTitle"><span class="portSeal">${badge(game)}</span><div><h1>${name}</h1><small>${topic} · ${code}</small></div></div>
   <p class="portAsk">${ask}</p><div id="portPicture" class="seaDiagram"></div>
   ${[3,4,10,11].includes(id)?`<div class="seaStage">${badge(game)}<div>${id===11?'Vapur kapasitesi · '+q.cap+' kişi':id===4?'İskele kayıtları':'Şifreyi oluştur'}<small>${id===11?q.pass+' yolcu bekliyor':id===4?'İki işlemi sırayla seç.':'Kartlara sırayla dokun.'}</small></div></div>`:''}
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
   if(id===3||id===10){
    tools.querySelectorAll('.portSlots b').forEach((b,k)=>b.textContent=v[k]||'—')
    tools.querySelectorAll('[data-block]').forEach(b=>b.disabled=v.includes(b.dataset.block)||v.length===q.answer.length)
    tools.querySelector('[data-undo]').disabled=!v.length
   }
   if(id===5||id===7){
    tools.querySelectorAll('output').forEach((b,k)=>b.textContent=v[k]+(id===5?' m':''))
    tools.querySelectorAll('[data-step]').forEach(b=>{
     const n=+v[b.dataset.step]+Number(b.dataset.change)
     b.disabled=id===7?(b.dataset.step==='0'?n<3||n>8:n<0||n>+v[0]-3||q.corner.charCodeAt(0)-65>=+v[0]):n<1||n>12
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
   if(!deep)extraPearl(q)
   $('#portNext').onclick=next
   $('#portNext').focus({preventScroll:true})
   $('#portActions').scrollIntoView({block:'nearest'})
  }
  tools.oninput=e=>{
   if(e.target.dataset.number==null)return
   const input=e.target.value.trim(),valid=/^\d*$/.test(input)
   v[e.target.dataset.number]=valid?input:''
   note.textContent=valid?'':'Yalnızca rakam kullan. İşaret veya birim ekleme.'
   remember();if(id===1||id===8)update()
  }
  tools.onclick=e=>{
   const b=e.target.closest('button')
   if(!b||t.solved)return
   const d=b.dataset
   if(d.shape!=null)v=v.includes(d.shape)?v.filter(x=>x!==d.shape):[...v,d.shape].sort()
   if(d.pick!=null)v[d.index]=d.pick
   if(d.block!=null&&v.length<q.answer.length&&!v.includes(d.block))v.push(d.block)
   if(d.undo!=null)v.pop()
   if(d.step!=null)v[d.step]=String(+v[d.step]+Number(d.change))
   if(id===7&&(Number(v[1])>Number(v[0])-3||q.corner.charCodeAt(0)-65>=+v[0]))v[1]='0'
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
   if([...tools.querySelectorAll('[data-number]')].some(input=>!/^[0-9]*$/.test(input.value.trim()))){note.textContent='Yalnızca rakam kullan. İşaret veya birim ekleme.';return}
   const missing=id===0||id===12?!v.length:q.answer.some((_,j)=>!v[j])
   if(missing){note.textContent='Önce bütün seçimlerini tamamla.';return}
   const clean=v.map(x=>id!==3&&/^\d+$/.test(x)?String(+x):x)
   const bad=q.answer.findIndex((x,j)=>x!==clean[j])
   if(bad>=0||clean.length!==q.answer.length){
    support()
    note.textContent=id===12?'İki iskelede de çevreyi kontrol et.':id===10?'İlk rakama ve sıralamaya tekrar bak.':id===0?'Seçtiğin şekillerden biri uygun değil ya da bir şekil eksik.':id===5?'Çevreyi, kenar farkını ve uzun kenarın yerini kontrol et.':id===3?['Milyarlar','Milyonlar','Binler','Birler'][bad]+' bölüğünü kontrol et.':id===4?['İlk işlem işaretine tekrar bak.','İkinci işlem işaretine tekrar bak.','İşaretler doğru. Sonucu yeniden hesapla.'][bad]:bad===0?'İlk yanıtına yeniden bak.':'İlk yanıtın doğru. İkinciyi yeniden dene.'
    note.scrollIntoView({block:'nearest'})
    return
   }
   delete t.draft
   t.results.push(!t.help)
   t.solved=true
   recordActivity(hub+' · '+name,!t.help)
   solved()
  }
  if(t.solved)solved()
  else{update();if(t.help)support()}
 }
 menu()
}
