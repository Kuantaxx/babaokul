// Parallel sunlight, a circular synodic orbit and a north-up orthographic view.
// The near-side albedo is fixed because the Moon rotates synchronously.
const moonCycle=29.53
const lunarNames=['Yeni ay','Büyüyen hilal','İlk dördün','Büyüyen şişkin ay','Dolunay','Küçülen şişkin ay','Son dördün','Küçülen hilal']
const lunarLight=f=>(1-Math.cos(2*Math.PI*f))/2
function lunarIndex(f){
 const tick=f*8
 return Math.abs(tick-Math.round(tick))<.00001?Math.round(tick)%8:(Math.floor(tick/2)*2+1)%8
}
const lunarImageCache={}
function projectedGlobe(key,d,polar=false){
 const image=lunarImageCache[key]
 const map=image?.data,canvas=document.createElement('canvas')
 canvas.width=canvas.height=d
 const ctx=canvas.getContext('2d'),dst=ctx.createImageData(d,d)
 const count=d*d,base=new Uint8Array(3*count),xs=new Float32Array(count),zs=new Float32Array(count)
 for(let i=0;i<count;i++){
  const x=2*(i%d+.5)/d-1,y=1-2*(Math.floor(i/d)+.5)/d,z2=1-x*x-y*y
  if(z2<=0)continue
  const z=Math.sqrt(z2)
  xs[i]=x;zs[i]=z
  dst.data[i*4+3]=Math.min(255,z2*d*90)
  if(!map){base.set(key==='earth'?[60,138,189]:[184,181,178],3*i);continue}
  const lon=polar?Math.atan2(x,-y):Math.atan2(x,z),lat=Math.asin(polar?z:y)
  const u=(.5+lon/(Math.PI*2))*image.width-.5,v=(.5-lat/Math.PI)*image.height-.5
  const a=Math.floor(u),b=Math.max(0,Math.floor(v)),r=u-a,s=Math.max(0,v-b)
  const l=(b*image.width+(a+image.width)%image.width)*4,h=(b*image.width+(a+1)%image.width)*4,stride=image.width*4
  for(let c=0;c<3;c++){
   const col=(1-s)*((1-r)*map[l+c]+r*map[h+c])+s*((1-r)*map[l+stride+c]+r*map[h+stride+c])
   base[i*3+c]=Math.min(255,Math.max(0,key==='moon'?(col-158)*1.27+177:col*1.33))
  }
 }
 return function illuminate(side,front,up=0){
  const p=dst.data,earth=key==='earth'
  for(let i=0;i<count;i++){
   const z=zs[i]
   if(!z)continue
   const dot=xs[i]*side+z*front+(up?up*(1-2*(Math.floor(i/d)+.5)/d):0)
   const lit=dot<=0?0:Math.sqrt(Math.sqrt(dot))*(earth?1.00:1.015)
   const edge=(1-z)**3
   const day=lit+.043,glow=earth?edge*(.33+lit):edge*.18
   p[4*i]=base[i*3]*day+6+glow*53
   p[4*i+1]=base[i*3+1]*day+12+glow*146
   p[4*i+2]=base[i*3+2]*day+23+glow*202
  }
  ctx.putImageData(dst,0,0)
  return canvas
 }
}
function lunarBackdrop(orbit){
 const c=document.createElement('canvas')
 c.width=960;c.height=704
 const g=c.getContext('2d')
 g.scale(2,2)
 g.fillStyle='#071329';g.fillRect(0,0,480,352)
 function shine(x,y,r,tone,end='#07132900'){
  const glow=g.createRadialGradient(x,y,0,x,y,r)
  glow.addColorStop(0,tone);glow.addColorStop(1,end)
  g.fillStyle=glow;g.fillRect(0,0,480,352)
 }
 let seed=orbit?129:508
 const rand=()=>((seed=1664525*seed+1013904223>>>0)/4294967296)
 shine(80,322,320,'#103f66')
 shine(428,45,315,'#392b68')
 for(let i=0;i<525;i++){
  const x=480*rand(),y=352*rand(),r=rand()
  g.fillStyle='rgba(204,229,253,'+(.19+rand()*.62)+')'
  g.beginPath();g.arc(x,y,.26+r*r*1.07,0,7);g.fill()
  if(i%43===0){
   g.fillRect(x-3,y,6,.6);g.fillRect(x,y-3,.6,6)
  }
 }
 if(orbit){
  shine(-12,176,174,'#ffa642ad')
  shine(-35,176,127,'#ffae1f')
  g.save()
  g.shadowColor='#ffb43f';g.shadowBlur=25
  const sun=g.createRadialGradient(-50,176,15,-50,176,102)
  sun.addColorStop(0,'#fffcea');sun.addColorStop(.6,'#fff299');sun.addColorStop(.97,'#ffad3a');sun.addColorStop(1,'#fff8ac')
  g.fillStyle=sun;g.beginPath();g.arc(-50,176,102,0,7);g.fill()
  g.restore()
  for(let i=0;i<850;i++){
   const t=rand()*2.2-1.1,r=72+rand()*29
   g.fillStyle='rgba(255,249,197,'+(.12+.44*rand())+')'
   g.beginPath();g.arc(-50+r*Math.cos(t),176+r*Math.sin(t),.6+rand(),0,7);g.fill()
  }
  g.strokeStyle='#ffe2a7';g.lineWidth=1.65
  for(const y of [105,142,179,216,253]){
   const x=y===105||y===253?35:61
   g.beginPath();g.moveTo(x,y);g.lineTo(113,y);g.moveTo(105,y-5);g.lineTo(113,y);g.lineTo(105,y+5);g.stroke()
  }
  g.font='800 17px Nunito, sans-serif';g.fillStyle='#ffda82';g.fillText('Güneş ışığı',15,78)
  g.strokeStyle='#a3c9e388';g.lineWidth=1.6
  g.beginPath();g.arc(275,176,121,0,Math.PI*2);g.stroke()
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4
   g.fillStyle='#c1dff0';g.beginPath();g.arc(275-121*Math.cos(a),176+121*Math.sin(a),3.6,0,7);g.fill()
   if(i%2===1)continue
   const v=a+.37
   g.save();g.translate(275-121*Math.cos(v),176+121*Math.sin(v));g.rotate(Math.PI/2-v)
   g.beginPath();g.moveTo(-5,-4);g.lineTo(6,0);g.lineTo(-5,4);g.fill();g.restore()
  }
  shine(275,176,88,'#1d91fa')
  g.save()
  g.shadowColor='#28aafe';g.shadowBlur=16
  g.drawImage(projectedGlobe('earth',208,true)(-1,0),228,129,94,94);g.restore()
  g.strokeStyle='#87d3fd';g.lineWidth=1;g.beginPath();g.arc(275,176,47,0,7);g.stroke()
  g.fillStyle='#fff';g.textAlign='center';g.fillText('Dünya',275,247)
 }else shine(240,176,218,'#5779ad')
 return c
}
async function loadLunarTexture(name){
  if(lunarImageCache[name])return
  const img=new Image()
  img.src=labTextures[name]
  await img.decode()
  const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight
  const g=c.getContext('2d');g.drawImage(img,0,0)
  lunarImageCache[name]=g.getImageData(0,0,c.width,c.height)
 }
function mountMoon(host){
 const TAU=2*Math.PI,number=x=>x.toLocaleString('tr-TR',{maximumFractionDigits:1})
 host.innerHTML=`<section class="moonLab">
 <div class="moonBox">
 <div class="skyWindows">
 <div><h3>Uzaydan görünüm</h3>
 <canvas id="orbitMap" width="960" height="704" role="img" aria-label="Güneş solda. Ay, Dünya’nın çevresinde saat yönünün tersine dolanıyor."></canvas>
 <small>Ay’ı sürükle veya bir noktaya dokun.</small></div>
 <div><h3>Dünya’dan görünüm</h3>
 <canvas id="nearSide" width="960" height="704" role="img"></canvas>
 <div class="moonRead"><b></b><span></span></div></div>
 </div>
 <div class="moonBar"><button class="moonPlay" aria-pressed="false">▶ Oynat</button>
 <label class="moonScrub">Yeni aydan sonra <output id="moonDay"></output><input id="moonTime" type="range" aria-label="Evre döngüsünde zaman" min="0" max="800" step="1"></label>
 <button class="moonReset">Başa dön</button></div>
 </div>
 <div class="phaseStrip" role="group" aria-label="Evre seç">${lunarNames.map((v,i)=>'<button data-phase="'+i+'"><canvas width="100" height="100" aria-hidden="true"></canvas><span>'+v+'</span></button>').join('')}</div>
 <div class="lunarStory"><div><h2>Ay neden değişiyor?</h2><p id="moonExplain"></p></div>
 <details><summary>Modeli nasıl okuyayım?</summary><p>Güneş solda. Yörüngeye kuzey tarafından bakıyoruz. Turkuaz nokta Ay’ın hep aynı yüzünün Dünya’ya dönük kaldığını gösterir. Ay, Güneş’e göre bir evre döngüsünü ortalama 29,53 günde tamamlar. Yıldızlara göre bir turu yaklaşık 27,3 gündür.</p>
 <p>Dünya’dan görünümde kuzey yukarıdadır. Gökyüzünde Ay’ın duruşu saate ve bulunduğun yere göre eğik görünebilir. Karanlık bölüm, şekli seçebilmen için hafifçe aydınlatıldı.</p>
 <p>Boyutlar ve uzaklıklar ölçekli değildir. Yörüngenin eğimi, hız değişimi ve tutulmalar gösterilmez. Bu modelde günler yeni aydan itibaren sayılır. Bugünün evresi gösterilmez.</p></details></div></section>`
 const get=s=>host.querySelector(s),orbit=get('#orbitMap'),disc=get('#nearSide'),slider=get('#moonTime'),play=get('.moonPlay')
 const buttons=[...host.querySelectorAll('[data-phase]')]
 const explanations=[
 'Yeni ayda Ay, Dünya ile Güneş arasındaki yöndedir. Aydınlık yüzü bizden uzağa bakar. Ay’ı genellikle göremeyiz.',
 'Ay’ın aydınlık yüzünden giderek daha fazlasını görürüz. Bu görünümde sağ tarafta ince bir hilal belirir.',
 'Yeni aydan yaklaşık bir hafta sonra, Ay diskinin sağ yarısını aydınlık görürüz. Ay, evre döngüsünün dörtte birini tamamladı.',
 'İlk dördün ile dolunay arasında, gördüğümüz diskin yarısından fazlası aydınlıktır. Aydınlık bölüm büyür.',
 'Güneş’e göre Dünya’nın öbür tarafındaki Ay’ın bize dönük yüzü aydınlanır. Ay’ın yörüngesi eğik olduğu için her dolunayda tutulma olmaz.',
 'Dolunaydan sonra aydınlık görünen bölüm küçülür. Henüz diskin yarısından fazlasını aydınlık görürüz.',
 'Dolunaydan yaklaşık bir hafta sonra sol yarı aydınlık görünür. İlk dördünle aydınlık oranı aynı, aydınlık taraf farklıdır.',
 'Yeni aya yaklaştıkça sol taraftaki hilal incelir. Ay’ın şekli değişmez. Güneş’in aydınlattığı yüzün daha azını görürüz.'
 ]
 let phase=.375,playing=false,animation,closed=false,base,night,near,satellite,drag=false,last,previous=-1
 const load=loadLunarTexture
 function prepare(){
  if(closed)return
  base=lunarBackdrop(true);night=lunarBackdrop(false)
  near=projectedGlobe('moon',532)
  satellite=projectedGlobe('moon',90,true)
  const thumb=projectedGlobe('moon',100)
  buttons.forEach((b,i)=>b.querySelector('canvas').getContext('2d').drawImage(thumb(Math.sin(TAU*i/8),-Math.cos(TAU*i/8)),0,0))
  render()
 }
 function render(){
  if(closed||!near)return
  const a=phase*TAU,s=Math.sin(a),c=Math.cos(a),i=lunarIndex(phase),x=275-121*c,y=176+121*s
  const f=lunarLight(phase)
  const g=orbit.getContext('2d')
  g.drawImage(base,0,0)
  g.save();g.scale(2,2)
  g.strokeStyle='#cce7f299';g.lineWidth=1.3;g.setLineDash([4,5])
  g.beginPath();g.moveTo(275-49*c,176+49*s);g.lineTo(x,y);g.stroke()
  g.setLineDash([])
  g.strokeStyle='#ffdb71';g.lineWidth=2.3
  g.beginPath();g.arc(x,y,24,0,TAU);g.stroke()
  // Keep the prime meridian facing Earth and the illuminated half facing the Sun.
  g.save();g.translate(x,y);g.rotate(-Math.PI/2-a)
  g.drawImage(satellite(s,0,c),-20,-20,40,40)
  g.fillStyle='#57ffdc';g.strokeStyle='#032e49';g.lineWidth=1.25
  g.beginPath();g.arc(0,15,3.3,0,TAU);g.fill();g.stroke();g.restore()
  g.fillStyle='#ffe492';g.font='900 17px Nunito,sans-serif'
  g.textAlign='left'
  g.fillText('Ay',x+29,y+6)
  g.restore()
  const d=disc.getContext('2d')
  d.drawImage(night,0,0)
  d.save();d.shadowColor='rgba(165,209,255,'+(.14+f*.58)+')';d.shadowBlur=38
  d.drawImage(near(s,-c),214,86);d.restore()
  d.strokeStyle='#bfddff4d';d.lineWidth=1.6;d.beginPath();d.arc(480,352,266,0,TAU);d.stroke()
  const percent=f>0&&f<.0005?'<0,1':f<1&&f>.9995?'>99,9':number(f*100),time=number(phase*moonCycle)+' gün'
  get('.moonRead span').textContent=(percent==='<0,1'?'%0,1’den az':percent==='>99,9'?'%99,9’dan fazla':'%'+percent)+' aydınlık'
  get('#moonDay').textContent=time
  slider.value=Math.round(phase*800)
  slider.setAttribute('aria-valuetext',time+' · '+lunarNames[i])
  disc.setAttribute('aria-label',lunarNames[i]+' · Görünen diskin yüzde '+percent+' kadarı aydınlık.')
  if(i!==previous){
   get('.moonRead b').textContent=lunarNames[i]
   get('#moonExplain').textContent=explanations[i]
   get('.lunarStory h2').textContent=(i%2?'Ara evre · ':'Ana evre · ')+lunarNames[i]
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
   previous=i
  }
 }
 function pause(){
  playing=false;cancelAnimationFrame(animation)
  play.setAttribute('aria-pressed',false);play.textContent='▶ Oynat'
 }
 function set(v){pause();phase=Math.min(1,Math.max(0,v));render()}
 function step(t){
  if(closed||!playing)return
  if(t-last>=32){
   const before=phase
   phase+=Math.min(t-last,100)/29530
   last=t
   if(phase>=1){set(1);return}
   if(Math.floor(before*4)!==Math.floor(phase*4)){phase=Math.floor(phase*4)/4;last+=1400}
   render()
  }
  animation=requestAnimationFrame(step)
 }
 play.onclick=()=>{
  if(playing)return pause()
  if(phase>=1)phase=0
  playing=true;last=performance.now()
  play.setAttribute('aria-pressed',true);play.textContent='Ⅱ Duraklat'
  animation=requestAnimationFrame(step)
 }
 slider.oninput=()=>set(slider.value/800)
 buttons.forEach((b,i)=>b.onclick=()=>set(i/8))
 get('.moonReset').onclick=()=>set(0)
 function pointer(e,snap){
  const r=orbit.getBoundingClientRect(),dx=(e.clientX-r.left)*480/r.width-275,dy=(e.clientY-r.top)*352/r.height-176
  if(Math.hypot(dx,dy)<52)return
  const f=(Math.atan2(dy,-dx)/TAU+1)%1
  set(snap&&Math.abs(f*8-Math.round(f*8))<.22?(Math.round(f*8)%8)/8:f)
 }
 orbit.onpointerdown=e=>{drag=true;orbit.setPointerCapture(e.pointerId);pointer(e,true)}
 orbit.onpointermove=e=>{if(drag)pointer(e,false)}
 orbit.onpointerup=e=>{if(drag)pointer(e,true);drag=false}
 orbit.onpointercancel=()=>drag=false
 Promise.all([load('earth'),load('moon'),document.fonts.ready]).then(prepare,prepare)
 return ()=>{closed=true;cancelAnimationFrame(animation)}
}
