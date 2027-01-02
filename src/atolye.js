// Two construction puzzles. The saved route uses row-major indices on a 3×3 street grid.
function atolyeView(kind){
 const geo=kind==='geo', title=geo?'Geometri atölyesi':'Harita görevleri'
 const places=['Park','Okul','Müze','Fırın','Meydan','Kitaplık','Ev','Market','İskele']
 const directions=[['Kuzey',-3,'↑'],['Batı',-1,'←'],['Doğu',1,'→'],['Güney',3,'↓']]
 const geometry=[
  ['Üç kenarı da eşit uzunlukta bir üçgen oluştur.','Merkezler arasındaki uzaklık 6 birim. Diğer iki kenar çemberlerin yarıçaplarıdır.',(a,b)=>a===6&&b===6],
  ['Yalnızca iki kenarı eşit bir üçgen oluştur.','İki yarıçapı da 5 birim yapmayı dene. Üçüncü kenar 6 birim olarak kalır.',(a,b,valid)=>valid&&new Set([a,b,6]).size===2],
  ['Üç kenarı da farklı uzunlukta bir üçgen oluştur.','Farklı iki yarıçap seç. İkisi de 6’dan farklı olsun ve toplamları 6’yı geçsin.',(a,b,valid)=>valid&&new Set([a,b,6]).size===3],
  ['Çemberlerin dıştan tek noktada buluşmasını sağla.','İki yarıçapın toplamını merkezler arasındaki uzaklığa eşitle.',(a,b)=>a+b===6],
  ['Çemberler ayrı dursun. Biri diğerini çevrelemesin.','İki yarıçapın toplamı 6 birimden küçük olmalı.',(a,b)=>a+b<6],
  ['Çemberlerden biri diğerinin içinde kalsın. İki çember birbirine değmesin.','Büyük yarıçap, küçük yarıçap ile 6’nın toplamından büyük olmalı.',(a,b)=>Math.abs(a-b)>6]
 ]
 // [start, end, checkpoint, task, hint, optional exact path]
 const routes=[
  [6,0,null,'Evden iki sokak kuzeye git. Hangi yere ulaştın?','Kuzey yukarıda. Fırına vardıktan sonra aynı yönde bir adım daha git.',[6,3,0]],
  [0,5,null,'Parktan önce iki sokak doğuya, sonra bir sokak güneye git.','Önce okulun önünden geç ve müzeye git. Sonra aşağı doğru bir adım at.',[0,1,2,5]],
  [5,1,null,'Kitaplıktan bir sokak batıya, sonra bir sokak kuzeye git.','Batı solda. Önce meydana git. Sonra yukarı çık.',[5,4,1]],
  [1,8,4,'Okuldan iskeleye en kısa yoldan git. Meydana uğra.','Meydana git. Oradan bir adım doğuya ve bir adım güneye gitmelisin. Sırasını sen seç.'],
  [8,3,6,'İskeleden fırına en kısa yoldan git. Evin önünden geç.','İskeleden batıya doğru iki adım atınca eve ulaşırsın. Fırın evin kuzeyinde.'],
  [3,2,4,'Fırından müzeye en kısa yoldan git. Meydana uğra.','Müze, meydanın kuzeydoğusunda. Meydana varınca kalan iki yönü belirle.']
 ]
 const tasks=geo?geometry:routes
 const fresh=n=>({n,aided:false,checked:false,...(geo?{a:n===2?5:4,b:5,flip:false}:{route:[routes[n][0]]})})
 const all=ui.atolye??={}
 const state=all[kind]??={done:0,solo:0,...fresh(0)}
 show('workshop',`<div class="atHolder"><section class="atelier ${geo?'compasses':'town'}">
 <div class="row spread">${btn('learn',icon('back')+'Keşfet','link')}<small>${geo?'Matematik':'Sosyal Bilgiler'}</small></div>
 <div class="atHead"><h1>${clubPortrait(geo?'ideas':'compass')}${title}</h1><div class="atScore"></div></div>
 <div class="atGrid panel">
 <div class="atBoard"><div class="atScene"></div><div class="atReading" aria-live="polite"></div></div>
 <div class="atTask"></div>
 </div></section></div>`)
 const root=main.querySelector('.atelier'), get=s=>root.querySelector(s)
 const board=get('.atScene'),read=get('.atReading'),task=get('.atTask')
 const at=(i)=>places[i]
 const xy=i=>[78+i%3*150,106+Math.floor(i/3)*140]
 const steps=(a,b)=>Math.abs(a%3-b%3)+Math.abs(Math.floor(a/3)-Math.floor(b/3))
 const direction=(a,b)=>directions.find(d=>d[1]===b-a)
 const routeText=arr=>arr.slice(1).map((i,j)=>direction(arr[j],i)[0]).join(' → ')
 function progress(){
  get('.atScore').innerHTML='<b>'+state.done+' / 6 tamamlandı</b> · '+state.solo+' ilk turda yardımsız'
 }
 function begin(focus=false){
  const item=tasks[state.n]
  progress()
  const sliders=['A','B'].map((label,i)=>{
   const k=i?'b':'a'
   return `<div class="atRadius"><label for="at${k}">${label} merkezli çember <output>${state[k]} birim</output></label>
   <div><button data-radius="${k}" data-inc="-1" aria-label="${label} yarıçapını azalt">−</button>
   <input id="at${k}" aria-label="${label} merkezli çemberin yarıçapı" type="range" min="1" max="8" value="${state[k]}">
   <button data-radius="${k}" data-inc="1" aria-label="${label} yarıçapını artır">+</button></div></div>`
  }).join('')
  task.innerHTML=`<small>Görev ${state.n+1} / 6</small><h2 tabindex="-1">${item[geo?0:3]}</h2>
  <div class="atControls">${geo?sliders+'<button class="btn atFlip">Diğer kesişimi seç</button>':
   '<div class="atSteps" role="group" aria-label="Bir sokak ilerle. Yön düğmelerindeyken klavyenin oklarını kullanabilirsin.">'+directions.map(([name,,arrow],i)=>'<button data-step="'+i+'">'+arrow+' '+name+'</button>').join('')+'</div><div class="atEdit"><button class="link atUndo">Geri al</button><button class="link atClear">Başa dön</button></div>'}
  <details><summary>İpucu</summary>${item[geo?1:4]}</details></div>
  <div class="atResponse" role="status"></div><button class="primary atCheck">${geo?'Çizimi kontrol et':'Rotayı kontrol et'}</button>`
  if(geo){
   for(const k of ['a','b'])get('#at'+k).oninput=e=>{state[k]=+e.target.value;update()}
   task.querySelectorAll('[data-radius]').forEach(b=>b.onclick=()=>{
    state[b.dataset.radius]+=+b.dataset.inc
    update()
   })
   get('.atFlip').onclick=()=>{state.flip=!state.flip;update()}
  }else{
   task.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>move(+b.dataset.step))
   const goBack=n=>{state.route.length=n;update()}
   get('.atUndo').onclick=()=>goBack(state.route.length-1)
   get('.atClear').onclick=()=>goBack(1)
   get('.atSteps').onkeydown=e=>{
    const n=['ArrowUp','ArrowLeft','ArrowRight','ArrowDown'].indexOf(e.key)
    if(n>=0){e.preventDefault();move(n)}
   }
  }
  get('details').ontoggle=e=>{if(e.target.open&&e.target.isConnected&&!state.checked){state.aided=true;persist()}}
  get('.atCheck').onclick=check
  update()
  if(state.checked)feedback()
  if(focus){get('h2').focus({preventScroll:true});root.scrollIntoView({block:'start'})}
 }
 function move(n){
  const from=state.route.at(-1),to=from+directions[n][1]
  if(to<0||to>8||steps(from,to)!==1||state.checked||state.route.length>=10)return
  const pressed=document.activeElement
  state.route.push(to);update()
  if(pressed.matches('[data-step]:disabled'))(get('[data-step]:enabled')||get('.atUndo')).focus({preventScroll:true})
 }
 function update(){
  get('.atResponse').textContent=''
  if(geo){
   const {a,b,flip}=state
   for(const k of ['a','b']){
    const bar=get('#at'+k)
    bar.value=state[k]
    bar.setAttribute('aria-valuetext',state[k]+' birim')
    bar.closest('.atRadius').querySelector('output').textContent=state[k]+' birim'
    for(const b of bar.parentNode.querySelectorAll('button'))b.disabled=(+b.dataset.inc===1?state[k]===8:state[k]===1)
   }
   const {svg,description,valid}=atConstruction(a,b,flip)
   get('.atFlip').disabled=!valid
   board.innerHTML=svg
   read.innerHTML=description
  }else{
   const arr=state.route,pos=arr.at(-1)
   board.innerHTML=atSceneMap(arr,places,xy)
   read.innerHTML='<b>Bulunduğun yer · '+at(pos)+' · '+(arr.length-1)+' adım</b><br>'+(arr.length>1?routeText(arr):'Her ok seni bir sokak ilerletir.')+
    (arr.length===10?'<br>Dokuz adım attın. Geri alabilir veya başa dönebilirsin.':'')
   get('.atClear').disabled=get('.atUndo').disabled=arr.length===1
   task.querySelectorAll('[data-step]').forEach(b=>{
    const next=pos+directions[+b.dataset.step][1]
    b.disabled=next<0||next>8||steps(pos,next)!==1||arr.length>=10
   })
  }
  persist()
 }
 function check(){
  if(state.checked){
   Object.assign(state,fresh((state.n+1)%tasks.length))
   return begin(true)
  }
  const {a,b,n,route}=state
  let problem=''
  if(geo){
   const valid=a+b>6&&Math.abs(a-b)<6
   if(!geometry[n][2](a,b,valid))problem=n<3&&!valid?'Önce iki farklı kesişim noktası bul. Yarıçapları değiştir.':
    n<3?'Kenar uzunlukları '+a+', '+b+' ve 6 birim. Kaç tanesi aynı?':n===3?'İki yarıçapı topla. 6 elde ettin mi?':n===4?'Yarıçapların toplamını küçültmeyi dene.':'Bir yarıçapı büyütürken diğerini küçültmeyi dene.'
  }else{
   const [start,end,via,,,exact]=routes[n]
   if(exact){
    const mismatch=route.findIndex((p,i)=>exact[i]!==p)
    if(mismatch!==-1)problem=mismatch>=exact.length?'Hedefi geçtin. Son adımlarını geri al.':mismatch+'. adımı yeniden incele. '+at(route[mismatch-1])+' noktasından hangi yöne gitmeliydin?'
    else if(route.length<exact.length)problem='Rotan doğru başladı. Kalan adımları tamamla.'
   }else if(route.at(-1)!==end)problem='Şu anda '+at(route.at(-1))+' noktasındasın. Varış noktanı tekrar kontrol et.'
   else if(!route.includes(via))problem='Son noktayı buldun! Yol üzerinde '+at(via)+' noktasına da uğra.'
   else if(steps(start,via)+steps(via,end)<route.length-1)problem='İki noktayı da buldun. Aynı yere daha az adımla ulaşmayı dene.'
  }
  const status=get('.atResponse')
  if(problem){
   state.aided=true
   status.textContent=problem
   persist()
   return
  }
  state.checked=true
  state.aided=state.aided||get('details').open
  if(n===state.done){state.done++;if(!state.aided)state.solo++}
  recordActivity(title,!state.aided)
  persist()
  progress()
  feedback()
 }
 function feedback(){
  const message=geo?['Üç kenarın her biri 6 birim. Bu bir eşkenar üçgen.','İki kenarı eşit olan bu üçgen ikizkenardır.','Üç kenarın da uzunluğu farklı. Bu bir çeşitkenar üçgen.','Tek kesişim noktası iki merkez arasındadır. A, B ve C aynı doğru üzerinde olduğu için üçgen oluşmaz.','Yarıçapların toplamı 6’dan küçük olduğu için çemberler birbirine ulaşamaz.','Büyük yarıçaptan küçük yarıçapı çıkarınca 6’dan büyük bir sayı elde edersin. Küçük çember tamamen içeride kalır.'][state.n]:
   'Ulaştığın yer '+at(state.route.at(-1))+'. '+state.route.slice().reverse().map(at).join(' → ')+' yoluyla geri dönebilirsin.'
  get('.atControls').hidden=true
  get('.atResponse').innerHTML='<strong>Başardın!</strong> '+message
  get('.atCheck').textContent=state.n===tasks.length-1?'Yeniden oyna':'Sonraki görev →'
 }
 begin()
}
function atConstruction(a,b,flip){
 const d=6, valid=a+b>d&&Math.abs(a-b)<d,touch=a+b===d||Math.abs(a-b)===d
 const x=(a*a-b*b+d*d)/(2*d),y=Math.sqrt(Math.max(0,a*a-x*x))
 const u=20, cx=180+x*u,cy=204+(flip?1:-1)*y*u,other=408-cy
 const line=valid?`<path d="M180 204L${cx} ${cy}L300 204Z" stroke="#ffe286" stroke-width="4" fill="#ffe28644"/>
 <circle cx="${cx}" cy="${other}" r="6" fill="#183951" stroke="#fff" stroke-width="2" stroke-dasharray="3 2"/>`:'<path d="M180 204H300" stroke="#ffe286" stroke-width="4"/>'
 const points=[[180,204,'A'],[300,204,'B']]
 if(valid||touch)points.push([cx,cy,'C'])
 const desc=valid?'İki kesişim noktası var. '+(flip?'Alttaki':'Üstteki')+' noktadan üçgen kurdun.':
  touch?'Tek noktada '+(a+b===d?'dıştan':'içten')+' değiyorlar. Üçgen oluşmaz.':a+b<d?'Çemberler birbirine ulaşmıyor. Üçgen oluşmaz.':'Çemberlerden biri diğerinin içinde. Kesişim yok.'
 const description='<b>AB = 6 birim'+(valid?' · AC = '+a+' birim · BC = '+b+' birim':'')+'</b><br>'+desc
 const svg=`<svg viewBox="0 0 480 408" role="img" aria-label="A merkezli yarıçap ${a} birim, B merkezli yarıçap ${b} birim. ${desc}">
 <defs><pattern id="geoLines" width="20" height="20" y="4" patternUnits="userSpaceOnUse"><path d="M0 20V0H20" stroke="#bbf4ff" opacity=".21" fill="none"/><circle r="2" fill="#b4dff7" opacity=".6"/></pattern></defs>
 <rect width="480" height="408" fill="url(#geoLines)"/>
 <circle cx="180" cy="204" r="${a*u}" stroke="#4ff0d5" fill="#4ff0d516" stroke-width="3.5"/>
 <circle cx="300" cy="204" r="${b*u}" stroke="#ffacbf" fill="#ffacbf16" stroke-width="3.5" stroke-dasharray="10 4"/>
 ${line}
 ${points.map(([x,y,t],i)=>`<circle cx="${x}" cy="${y}" r="6" stroke="#11334e" stroke-width="2" fill="${['#4ff0d5','#ffacbf','#ffe286'][i]}"/><text text-anchor="middle" x="${x}" y="${y+(t==='C'?(valid&&flip?29:-12):(flip?-12:29))}" font-size="21" fill="white" stroke="#153852" stroke-width="5" paint-order="stroke" font-weight="950">${t}</text>`).join('')}
 <g transform="translate(18 375)" fill="white"><path d="M0 0v9M0 5h20M20 0v9" stroke="white" stroke-width="2"/><text x="29" y="10" font-size="17" font-weight="800">1 birim</text></g></svg>`
 return {svg,description,valid}
}
function atSceneMap(arr,places,xy){
 const pos=arr.at(-1)
 const tree='<path d="M0 0v-15" stroke="#855330" stroke-width="5"/><path d="M-13-9L0-38 13-9Z" fill="#168467"/><path d="M-9-22L0-41 9-22Z" fill="#2baf77"/>'
 const sites=[
  '<g transform="translate(-17)">'+tree+'</g><g transform="translate(7 -4) scale(.8)">'+tree+'</g><path d="M0-4h23M3-9h18M2-4v4m17-4v4" stroke="#964e32" stroke-width="4"/>',
  '<path d="M0-32v-18h16l-5 5 5 4H0" fill="#ee6153"/><circle cy="-24" r="7" fill="white"/><path d="M0-29v5l3 2"/>',
  '<path d="M-24-3H24M-18-5v-16m12 16v-16M6-5v-16m12 16v-16" stroke="#fff8ed" stroke-width="6"/><path d="M-25-23H25M-26 0H26"/>',
  '<g transform="rotate(-25)"><rect x="-17" y="-23" width="29" height="10" rx="5" fill="#f7b33c"/><path d="M-10-23l1 4m6-4 1 4m6-4 1 4"/></g>',
  '<ellipse rx="25" ry="8" cy="-4" fill="#9ad3ff"/><path d="M-4-4h8V-21h-8Z" fill="#f9f5e7"/><path d="M-14-20Q0-5 14-20Z" fill="#bdecff"/><path d="M-14-12Q-9-41 0-26Q10-41 14-12M0-16V-40" fill="none" stroke="#28a9ea" stroke-width="4"/>',
  '<path d="M0-8l-13-4v-13l13 4 13-4v13ZM0-8v-13" fill="#fff8db"/>',
  '<path d="M-7 0v-16H7V0" fill="#855330"/><path d="M8-30v-12h8v17" fill="#ed877b"/>',
  '<path d="M-23-24H23l5 14H-28Z" fill="#fff9df"/><path d="M-16-23l-2 12M0-23v12M16-23l2 12" stroke="#f2634c" stroke-width="8"/>',
  '<path d="M-24 0H42M-19-8H41M-18-12V3M32-12V3" stroke="#b37849" stroke-width="6"/><path d="M-9-15H20L15-9H-4Z" fill="#fff"/><path d="M4-17v-24l15 24Z" fill="#ff8554"/>'
 ]
 const roofs=['','#c85842','#5c88bd','#e6ad58','','#876acd','#ed6351','#a56141']
 const roads='M0 106H405M0 246H405M0 386H405M78 0V438M228 0V438M378 0V438'
 return `<svg viewBox="0 0 480 438" role="img" aria-label="Kuzey yukarıda. Batıdan doğuya üst sıra park, okul, müze. Orta sıra fırın, meydan, kitaplık. Alt sıra ev, market, iskele. Bulunduğun yer ${places[pos]}.">
 <defs><pattern id="atWater" width="41" height="29" patternUnits="userSpaceOnUse"><path d="M2 12q7 5 14 0t14 0" stroke="#a6edff" stroke-width="2.5" fill="none"/></pattern></defs>
 <rect width="480" height="438" fill="#bae7b2"/>
 <path d="M431 0q-23 50-4 90t-5 108t8 106t-37 134H480V0" fill="#f7dd9f"/>
 <path d="M442 0q-23 50-4 90t-5 108t8 106t-37 134H480V0" fill="#5ccbea"/>
 <path d="M442 0q-23 50-4 90t-5 108t8 106t-37 134H480V0" fill="url(#atWater)"/>
 ${[[22,80],[141,54],[163,93],[311,91],[16,207],[139,176],[311,209],[290,190],[145,350],[175,365],[304,304],[282,360],[18,380]].map(([x,y],i)=>'<g transform="translate('+x+' '+y+') scale('+(i%2?.72:.94)+')">'+tree+'</g>').join('')}
 <g fill="none" stroke-linecap="round">
 <path d="${roads}" stroke="#fff5cf" stroke-width="30"/><path d="${roads}" stroke="#e0cbab" stroke-width="2.5" stroke-dasharray="8 8"/>
 <path d="M${arr.map(xy).join('L')}" stroke="#234f82" stroke-width="12" stroke-linejoin="round"/>
 <path d="M${arr.map(xy).join('L')}" stroke="#77e6ff" stroke-width="5" stroke-linejoin="round"/>
 </g>
 ${places.map((name,i)=>`<g transform="translate(${xy(i)})" stroke="#354e56" stroke-linejoin="round" stroke-width="2.25">
 <ellipse rx="33" ry="7" cy="-13" fill="#384f5a36" stroke="none"/>
 <g transform="translate(0 -17)">
 ${roofs[i]?`<rect x="-22" y="-25" width="44" height="25" rx="2" fill="#fff2c6"/><path d="M-27-24L0-39 27-24Z" fill="${roofs[i]}"/>`:''}
 ${sites[i]}</g>
 <circle r="${i===pos?14:7}" fill="${i===pos?'#ffe565':arr.includes(i)?'#77e6ff':'white'}" stroke-width="3"/>
 ${i===pos?'<circle cy="-4" r="4" fill="#213f63"/><path d="M-7 7q7-11 14 0" fill="#213f63"/>':''}
 <rect x="-48" y="16" width="96" height="27" rx="10" stroke="none" fill="${i===pos?'#183f66':'#fffff7'}"/>
 <text text-anchor="middle" font-size="20" font-weight="900" stroke="none" y="36" fill="${i===pos?'#fff':'#183d45'}">${name}</text></g>`).join('')}
 <g transform="translate(442 36)"><circle r="30" fill="#fffdf5" stroke="#1e4864" stroke-width="2"/>
 <path d="M0-14L10 15 0 10-10 15Z" fill="#ce4938"/><text font-weight="950" font-size="15" y="-15" text-anchor="middle" fill="#203544">K</text></g></svg>`
}
