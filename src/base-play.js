// Same 15 m drop and g = 10 m/s² for all three loads. Infer terminal speed
// from the card's arrival time under quadratic drag, starting from rest.
function baseDrop(seconds){
 const height=15,g=10
 const distance=(t,v)=>v*v/g*Math.log(Math.cosh(g*t/v))
 let lo=1,hi=40
 for(let i=0;i<36;i++){
  const v=(lo+hi)/2
  if(distance(seconds,v)<height)lo=v
  else hi=v
 }
 return f=>distance(seconds*f,hi)/height
}
function baseFields(q){
 const choices=(j,caption,items)=>`<div class="baseGroup"><strong>${caption}</strong><div class="portChips">${items.map(x=>`<button type="button" data-slot="${j}" data-item="${x}" aria-pressed="false">${x}</button>`).join('')}</div></div>`
 const numeric=(j,title)=>`<label>${title}<input type="text" maxlength="4" inputmode="numeric" autocomplete="off" data-val="${j}"></label>`
 const photo=n=>`<canvas width="210" height="210" aria-label="${n==='earth'?'Dünya':n==='moon'?'Ay':['Karanlık disk','Sağda ince hilal','Sağ yarısı aydınlık','Sağda yarıdan fazlası aydınlık','Tümü aydınlık','Solda yarıdan fazlası aydınlık','Sol yarısı aydınlık','Solda ince hilal'][n]}" data-sphere="${n}"></canvas>`
 const scene=(body,foot='Boyutlar ve uzaklıklar temsilidir.')=>`<div class="baseScene">${body}<small>${foot}</small></div>`
 const order=(labels,illustration)=>`<div class="baseOrder">${q.items.map(j=>`<button type="button" data-order="${j}" aria-pressed="false">${illustration(j)}<span>${labels[j]}</span><b>+</b></button>`).join('')}</div>
 <div class="baseQueue" aria-live="polite"></div><button type="button" class="btn baseUndo">Son seçimi geri al</button>`
 switch(q.id){
 case 0:return scene(baseOrbit(q),'Kesikli çizgi başlangıç konumudur. Modelde evreler gösterilmez.')+
  choices(0,'Kaç çeyrek tur döndürürsün?',['0','1','2','3'])+choices(1,'Dönme ve dolanma süreleri nasıl?',['Dönme daha kısa','Eşit','Dönme daha uzun'])
 case 1:return scene(`<div class="baseLens">${photo(q.from)}</div>`,'Dünya’dan görünüm · Kuzey yukarıda')+
  choices(0,'Bugün hangi evre?',q.names)+`<div class="baseGroup"><strong>Yaklaşık ${q.delay} hafta sonra</strong><div class="basePhotos">${q.cards.map(n=>`<button type="button" data-slot="1" data-item="${n}" aria-pressed="false">${photo(n)}</button>`).join('')}</div></div>`
 case 2:return order(baseFaces,j=>j===2?'<i class="baseSun"></i>':photo(j?'moon':'earth'))+
  choices(3,baseFaces[q.body]+(q.body===2?' nasıl döner?':q.body===1?' hangi gezegenin çevresinde dolanır?':' hangi yıldızın çevresinde dolanır?'),q.motion)+'<small>Resimler aynı boyutta gösterilir. Sıralamayı gerçek çaplara göre yap.</small>'
 case 3:return scene(baseGauges(q),'Her aracın kendi ölçeğinde aralıklar eşittir.')+
  `<div class="portPair">${numeric(0,'A (N)')}${numeric(1,'B (N)')}</div>`+choices(2,q.target+' N için hangi araç?',['A','B'])
 case 4:return scene(baseFlight(q))+'<div class="portPair">'+numeric(0,'Kütle (kg)')+numeric(1,'Ağırlık (N)')+'</div>'
 case 5:return scene(baseRace(q),'Temsili hareket · Ölçüm sonuçları deney sonunda görünür.')+
  '<button type="button" class="primary" id="baseRun">Deneyi başlat</button><div class="baseData" role="status"></div><strong>En az dirençten en çoğa doğru seç.</strong>'+
  order({A:'A',B:'B',C:'C'},()=>'')+choices(3,'Deneyde neyi değiştirdin?',q.controls)
 case 6:{
  const loc=q.leaf?{nucleus:[9,47],chloro:[9,16],mito:[91,77]}:{nucleus:[91,29],mito:[9,69],vacuole:[9,20]}
  const coords=q.leaf?{nucleus:[35,38],chloro:[31,20],mito:[49,61]}:{nucleus:[43,39],mito:[32,55],vacuole:[28,33]}
  const colors={nucleus:'Mor küre',chloro:'Yeşil oval',mito:'Turuncu kıvrımlı yapı',vacuole:'Açık mavi kese'}
  return scene(`<div class="baseCell"><img src="${labTextures[q.leaf?'leaf':'animal']}" alt="Hücre kesiti"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${q.parts.map((x,i)=>{
   const [a,b]=coords[x],[bx,by]=loc[x]
   return `<path d="M${bx} ${by}L${a} ${b}" stroke="#101731" stroke-width="1.5"/><path d="M${bx} ${by}L${a} ${b}" stroke="white" stroke-width=".7"/><circle cx="${a}" cy="${b}" r="1.4" fill="#ffdc4e" stroke="#192047" stroke-width=".6"/>`
  }).join('')}</svg>${q.parts.map((x,i)=>`<button type="button" data-slot="0" data-item="${x}" style="left:${loc[x][0]}%;top:${loc[x][1]}%" aria-pressed="false" aria-label="${'ABC'[i]} · ${colors[x]}">${'ABC'[i]}</button>`).join('')}</div>`,'Renkler temsili. Çizgilerin ucundaki sarı noktalara bak.')+
   choices(1,'Örnek nereden alındı?',['Yanak içi','Yeşil yaprak'])
 }
 case 7:return '<div class="baseTower" aria-live="polite"></div>'+order(baseChains[q.chain],()=>'<i></i>')
 }
}
function basePlay({t,id,menu,stage,next,step,route,title,hub}){
 const q=baseRound(id,t.seed),[code,name,topic]=baseGames[id],sorting=[2,5,7].includes(id)
 const size=sorting?q.items.length:0
 const labels=id===2?baseFaces:id===7?baseChains[q.chain]:{A:'A',B:'B',C:'C'}
 stage(`<div class="row spread"><button class="link" id="portBack">${icon('back')} Üsse dön</button><b>${title} · ${step+1} / ${route.length}</b></div>
 <div class="portLine" aria-hidden="true">${route.map((_,j)=>`<span class="${j<t.results.length?'lit':j===step?'here':''}"></span>`).join('')}</div>
 <section class="panel portTask"><div class="portTitle"><span class="portSeal">${baseBadge(id)}</span><div><h1>${name}</h1><small>${topic} · ${code}</small></div></div>
 <p class="portAsk">${q.ask}</p>
 <form id="baseSolve" class="baseTask${id}"><fieldset id="baseTools">${baseFields(q)}</fieldset>
 <p id="portTip" hidden></p><div id="portNote" role="status"></div>
 <div class="row" id="portActions"><button type="submit" class="primary">Kontrol et</button><button type="button" id="portHint" class="btn">İpucu</button><button type="button" id="portSee" hidden class="link">Çözümü incele</button></div>
 </form></section>`)
 const tools=$('#baseTools'),note=$('#portNote'),tip=$('#portTip'),run=$('#baseRun')
 $('#portBack').onclick=menu
 baseTextures(tools)
 const draft=t.solved?q.answer:Array.isArray(t.draft)?t.draft:[]
 const picks=Array.from(tools.querySelectorAll('[data-item]'))
 const v=q.answer.map((_,i)=>{
  const x=draft[i]
  if(typeof x!=='string')return ''
  if(i<size)return q.items.some(j=>String(j)===x)?x:''
  if(tools.querySelector('[data-val="'+i+'"]'))return /^\d{1,4}$/.test(x)?x:''
  return picks.some(b=>+b.dataset.slot===i&&b.dataset.item===x)?x:''
 })
 const order=()=>v.slice(0,size).filter(Boolean)
 let running=false
 function draw(){
  for(const b of picks)b.setAttribute('aria-pressed',v[b.dataset.slot]===b.dataset.item)
  for(const el of tools.querySelectorAll('[data-val]'))el.value=v[el.dataset.val]
  if(id===0)$('#basePilot').setAttribute('transform','rotate('+90*(q.turn-Number(v[0]))+')')
  if(sorting){
   const list=order()
   for(const b of tools.querySelectorAll('[data-order]')){
    const index=list.indexOf(b.dataset.order)
    b.setAttribute('aria-pressed',index>=0)
    b.querySelector('b').textContent=index<0?'+':index+1
   }
   $('.baseUndo').disabled=!list.length
   $('.baseQueue').textContent=id===7?'':list.map(x=>labels[x]).join(' → ')||'İlk kartı seç.'
   if(id===7)$('.baseTower').innerHTML=baseLevels.map((level,i)=>`<div class="${v[i]?'ready':''}"><b>${i+1}. ${level}</b><span>${v[i]?labels[v[i]]:'…'}</span></div>`).reverse().join('')
  }
 }
 function saveDraft(){note.textContent='';t.draft=v.slice();persist()}
 function race(replay=false){
  if(running)return
  const table=$('.baseData')
  const show=()=>{
   if(!tools.isConnected)return
   table.innerHTML=q.values.map((x,i)=>`<span>${'ABC'[i]} · ${x} ${['m','s','N'][q.kind]}</span>`).join('')
   t.ran=true;persist()
   running=false;run.disabled=false;run.textContent='Yeniden çalıştır'
  }
  running=true;run.disabled=true;table.textContent='Deney sürüyor…'
  const moves=[]
  for(const g of tools.querySelectorAll('[data-run]')){
   const x=+g.dataset.run,length=[32*x,105,264][q.kind]
   const move=n=>q.kind===1?`translateY(${n}px)`:`translateX(${n}px)`
   if(replay||matchMedia('(prefers-reduced-motion:reduce)').matches){g.style.transform=move(length);continue}
   const drop=q.kind===1?baseDrop(x):null
   const frames=Array.from({length:41},(_,j)=>{
    const f=j/40
    // Constant deceleration on the track, accelerating then approaching terminal speed in air.
    const factor=q.kind===0?2*f-f*f:q.kind===1?drop(f):f
    return {transform:move(length*factor)}
   })
   const anim=g.animate(frames,{duration:q.kind===2?1700:260*x,fill:'forwards'})
   moves.push(anim.finished.catch(()=>{}))
  }
  Promise.all(moves).then(show)
 }
 function hint(){
  t.help=true;persist();tip.hidden=false;tip.textContent=q.hint;$('#portSee').hidden=false
 }
 function success(){
  tools.disabled=true;tip.hidden=true
  $('.portLine span:nth-child('+(step+1)+')').className='lit'
  note.className='portWon';note.innerHTML='<strong>★ Bir yıldız kazandın!</strong> '+q.why
  $('#portActions').innerHTML=`<button type="button" class="primary" id="portNext">${step+1===route.length?'Görev raporum':'Sonraki görev'} ${icon('arrow')}</button>`
  $('#portNext').onclick=()=>{delete t.ran;next()}
  $('#portNext').focus({preventScroll:true})
  $('#portActions').scrollIntoView({block:'nearest'})
 }
 tools.onclick=e=>{
  const b=e.target.closest('button')
  if(!b||t.solved)return
  if(b===run){race();return}
  const d=b.dataset
  if(d.slot!=null)v[d.slot]=d.item
  if(d.order!=null||b.classList.contains('baseUndo')){
   const list=order()
   if(d.order==null)list.pop()
   else if(list.includes(d.order))list.splice(list.indexOf(d.order),1)
   else if(list.length<size)list.push(d.order)
   for(let i=0;i<size;i++)v[i]=list[i]||''
  }
  saveDraft();draw()
 }
 tools.oninput=e=>{
  if(e.target.dataset.val==null||t.solved)return
  v[e.target.dataset.val]=e.target.value=e.target.value.replace(/\D/g,'')
  saveDraft()
 }
 $('#portHint').onclick=hint
 $('#portSee').onclick=()=>{tip.textContent=q.why+' Şimdi sen dene.';tip.scrollIntoView({block:'nearest'})}
 $('#baseSolve').onsubmit=e=>{
  e.preventDefault()
  if(t.solved)return
  if(run&&(running||!t.ran)){note.textContent=running?'Deneyin bitmesini bekle.':'Önce deneyi başlat.';return}
  if(v.some(x=>!x)){note.textContent='Önce bütün seçimlerini tamamla.';return}
  const bad=q.answer.findIndex((x,j)=>x!==v[j]&&!(tools.querySelector('[data-val="'+j+'"]')&&+x===+v[j]))
  if(bad>=0){
   hint()
   note.textContent=bad<size?(bad+1)+'. sıradaki kartı yeniden düşün.':id===3&&bad<2?'Ölçekte '+(bad?'B':'A')+' göstergesini kontrol et.':bad===0?'İlk yanıtını gözden geçir.':'Son yanıtını yeniden düşün.'
   note.scrollIntoView({block:'nearest'})
   return
  }
  t.solved=true;t.results.push(!t.help);delete t.draft
  recordActivity(hub+' · '+name,!t.help);success()
 }
 draw()
 if(run&&t.ran)race(true)
 if(t.solved)success()
 else if(t.help)hint()
}
