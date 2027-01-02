// Cutaway models use the same local coordinate system. +Z is the open side.
const cellParts={
 nucleus:['Çekirdek','#9760d6','Kalıtsal bilgiyi taşır ve hücrenin faaliyetlerini yönetir.','Mor alanın tamamı çekirdektir. İçindeki koyu mor bölüm çekirdekçiktir.'],
 membrane:['Hücre zarı','#148ba8','Madde geçişini düzenleyen seçici geçirgen sınırdır.','Yaprak hücresinde duvarın hemen içinde de bir zar var.'],
 cytoplasm:['Sitoplazma','#83cbd0','Hücre zarı içindeki, çekirdeğin dışında kalan bölümdür. Pek çok yaşamsal olay burada gerçekleşir.','Organellerin çevresindeki açık renkli alanı incele.'],
 wall:['Hücre duvarı','#52983e','Hücre zarının dışında bulunur. Hücreye destek verir ve şeklinin korunmasına yardım eder.','Kalın dış tabaka ile ince zarı karşılaştır.'],
 chloro:['Kloroplast','#48ac48','Işık enerjisini kullanarak fotosentezle besin üretir.','Bu yeşil yapılar yaprak hücresinde var. Her bitki hücresinde bulunmaz.'],
 vacuole:['Koful','#28a9df','Su ve başka maddeleri depolayabilir.','Yaprak hücresindeki büyük merkezî koful ile hayvan hücresindeki küçük kofulları karşılaştır.'],
 mito:['Mitokondri','#f27441','Besinlerden hücrenin kullanabileceği enerjinin elde edilmesinde görev alır.','Bitki hücresinde hem mitokondri hem kloroplast bulunabilir.'],
 er:['Endoplazmik retikulum','#6466d9','Hücre içinde madde üretimi ve taşınmasında görev alan zar ağıdır.','Çekirdek çevresindeki kıvrımları incele. Bazı bölümlerinde ribozomlar bulunur.'],
 golgi:['Golgi aygıtı','#f4a72c','Bazı maddeleri düzenler, paketler ve gönderilmelerine yardım eder.','Üst üste dizilmiş yassı keseleri ve yakınlarındaki küçük paketleri bul.'],
 ribo:['Ribozom','#b53e74','Protein üretir.','Küçük pembe tanecikler sitoplazmada serbest veya zar ağı üzerinde olabilir.'],
 lyso:['Lizozom','#e24887','Hücre içindeki bazı maddeleri parçalar.','Bitkilerde benzer parçalama görevlerini kofullar üstlenebilir.'],
 centro:['Sentrozom','#ce7937','Hayvan hücresinde hücre bölünmesine yardımcı olur.','Birbirine dik iki küçük silindirle temsil edilen yapıyı bul.']
}
function cellModel(plant){
 const T=Cell3,group=new T.Group(),markers={},mats={},geos={},TAU=Math.PI*2
 const V=(x,y,z)=>new T.Vector3(x,y,z)
 let seed=plant?45:98
 const rand=()=>((seed=1664525*seed+1013904223>>>0)/4294967296)
 const mat=(color,roughness=.38)=>mats[color]??=new T.MeshStandardMaterial({color,roughness,metalness:.025,side:T.DoubleSide})
 function add(parent,mesh,id,x=0,y=0,z=0){
  mesh.position.set(x,y,z)
  mesh.userData.part=id
  mesh.castShadow=mesh.receiveShadow=true
  parent.add(mesh)
  return mesh
 }
 function part(parent,id,x,y,z,angle=0){
  const p=add(parent,new T.Group(),id,x,y,z)
  p.rotation.z=angle
  return p
 }
 function ball(p,id,col,x,y,z,w,h=w,d=h,rot=0){
  const q=w<.085?12:w<.33?26:48
  const o=add(p,new T.Mesh(geos[q]??=new T.SphereGeometry(1,q,q/2),mat(col)),id,x,y,z)
  o.scale.set(w,h,d)
  o.rotation.z=rot
  if(q===12)o.castShadow=false
  return o
 }
 function strand(p,id,col,r,pts,closed=false){
  const curve=new T.CatmullRomCurve3(pts.map(a=>V(...a)),closed)
  return add(p,new T.Mesh(new T.TubeGeometry(curve,Math.max(28,pts.length*3),r,r>.05?12:8,closed),mat(col)),id)
 }
 function anchor(id,point,parent=group){
  if(!markers[id])markers[id]={point:V(...point),parent}
 }
 const signed=(a,p)=>Math.sign(a)*Math.abs(a)**p
 const edge=t=>{
  const a=Math.cos(t),b=Math.sin(t)
  return plant?[2.96*signed(a,.38),2.35*signed(b,.38)]:[3.04*a*(1+.045*Math.cos(3*t)+.015*Math.cos(7*t)),2.52*b*(1+.04*Math.sin(4*t))]
 }
 function shell(id,col,profile){
  const verts=[],ids=[],res=160,geom=new T.BufferGeometry()
  for(const [j,[r,z]] of profile.entries())for(let i=0;i<res;i++){
   const [x,y]=edge(TAU*i/res)
   verts.push(x*r,y*r,z)
   if(j){
    const a=(j-1)*res+i,b=(j-1)*res+(i+1)%res
    ids.push(a,b,b+res,a,b+res,a+res)
   }
  }
  geom.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  geom.setIndex(ids);geom.computeVertexNormals()
  add(group,new T.Mesh(geom,mat(col)),id)
 }
 const rim=(id,col,r,z,w)=>strand(group,id,col,w,Array.from({length:96},(_,i)=>[...edge(i*TAU/96).map(a=>a*r),z]),true)
 if(plant){
  shell('wall',0x66b544,[[0,-1.25],[.95,-1.25],[.993,-1.16],[1,-1.08],[1,.28],[.985,.35],[.934,.35],[.928,.27],[.928,-.66]])
  rim('wall',0xa7dd56,.986,.32,.042)
  rim('wall',0x91da50,.996,-.94,.03)
  rim('wall',0x83ce44,.996,-.81,.018)
  anchor('wall',[1.3,-2.34,-.34])
 }
 const b=plant?.929:1
 shell('membrane',plant?0x078e85:0x288cc0,plant?[[b,-1.08],[b,.23],[b-.018,.28],[b-.049,.28],[b-.06,.2],[b-.06,-.6]]:
  [[0,-1.8],[.22,-1.77],[.45,-1.65],[.63,-1.43],[.79,-1.13],[.91,-.74],[.98,-.26],[1,.20],[.994,.265],[.941,.265],[.935,.20],[.924,-.26]])
 rim('membrane',plant?0x4cd5b4:0x6ae0ef,b-.026,.246,.064)
 rim('membrane',0xd1ffff,b-.036,.30,.017)
 anchor('membrane',[-.2,(plant?2.35:2.52)*(b-.03),.29])
 shell('cytoplasm',plant?0xc8edaa:0x9ae4e4,[[b-.055,-.12],[b-.055,.06],[b-.066,.105],[0,.105]])
 anchor('cytoplasm',plant?[.65,1.64,.12]:[-.38,1.72,.12])
 // Minute particles give the translucent-looking cut surface a sense of scale.
 const dots=new T.InstancedMesh(new T.SphereGeometry(1,7,5),mat(plant?0x9bd477:0x66c7cc),410)
 const tmp=new T.Object3D()
 for(let i=0;i<dots.count;i++){
  const [x,y]=edge(TAU*rand()),r=Math.sqrt(rand())*(b-.085)
  tmp.position.set(x*r,y*r,.108)
  tmp.scale.setScalar(.009+.024*rand());tmp.updateMatrix();dots.setMatrixAt(i,tmp.matrix)
 }
 add(group,dots,'cytoplasm');dots.castShadow=false
 function nucleus(x,y,size){
  const p=part(group,'nucleus',x,y,.29)
  p.scale.setScalar(size)
  ball(p,'nucleus',0x7252af,0,0,0,.826,.79,.66)
  ball(p,'nucleus',0xad79e4,.01,.02,.10,.78,.745,.63)
  ball(p,'nucleus',0xd196ed,.015,0,.27,.66,.63,.525)
  ball(p,'nucleus',0x8630a8,.09,-.06,.60,.30,.29,.256)
  for(let i=0;i<20;i++){
   const a=TAU*i/20
   ball(p,'nucleus',0xf3c8ff,.695*Math.cos(a),.669*Math.sin(a),.38,.031)
  }
  anchor('nucleus',[-.31,.18,.71],p)
  for(let j=0;j<4;j++){
   const r=.94+j*.15
   const pts=Array.from({length:18},(_,i)=>{
    const a=(plant?1.66:1.4)+j*.12+(plant?2.33:2.79)*i/17
    return [r*Math.cos(a),r*Math.sin(a)*.87,.15+.062*Math.sin(4*a+j*.7)]
   })
   strand(p,'er',[0x5654bb,0x7271e4,0x6662ca,0x8789ed][j],.074,pts)
   for(const pt of [pts[0],pts.at(-1)])ball(p,'er',0x7375dc,...pt,.073)
   if(j===2)anchor('er',pts[7],p)
   if(j%2===0)pts.forEach(([a,b,c],i)=>{if(i%2===0)ball(p,'ribo',0xab326d,a,b,c+.08,.034)})
  }
 }
 function mit(x,y,rz,s=1){
  const p=part(group,'mito',x,y,.27,rz)
  p.scale.setScalar(s)
  ball(p,'mito',0xde4b27,0,0,0,.57,.289,.231)
  ball(p,'mito',0xff984c,0,0,.067,.54,.268,.214)
  ball(p,'mito',0xd74c30,0,0,.161,.451,.18,.134)
  const pts=Array.from({length:32},(_,i)=>{
   const x=(i/31-.5)*.785,y=.113*Math.sin(i/31*9*Math.PI)
   return [x,y,.174+.134*Math.sqrt(Math.max(0,1-(x/.46)**2-(y/.19)**2))]
  })
  strand(p,'mito',0xffcd72,.028,pts)
  anchor('mito',[0,0,.3],p)
 }
 function chlor(x,y,angle){
  const p=part(group,'chloro',x,y,.24,angle)
  ball(p,'chloro',0x18753f,0,0,0,.53,.297,.232)
  ball(p,'chloro',0x53cc53,0,0,.068,.515,.276,.213)
  ball(p,'chloro',0xb4e94b,0,0,.136,.45,.212,.182)
  for(const i of [-1,0,1])for(let j=0;j<3;j++){
   ball(p,'chloro',j===2?0x5dbd40:0x238e4c,i*.246,0,.255+j*.044,.104,.118,.037)
  }
  anchor('chloro',[0,0,.38],p)
 }
 function golgi(x,y,a,s){
  const p=part(group,'golgi',x,y,.30,a);p.scale.setScalar(s)
  for(let j=0;j<5;j++){
   const r=.60-Math.abs(j-2)*.05,h=(j-2)*.139
   strand(p,'golgi',[0xec751c,0xffad32,0xf99312,0xffbd3d,0xff942e][j],.072,
    [[-r,h+.19,0],[-r*.67,h+.035,.013],[0,h-.065,.048],[r*.7,h+.02,.02],[r,h+.14,0]])
  }
  for(const [a,b,c] of [[-.68,.4,.08],[.64,.28,.07],[.6,-.28,.09],[-.61,-.27,.055],[.75,.03,.048]])
   ball(p,'golgi',0xf79917,a,b,.02,c)
  anchor('golgi',[0,-.04,.09],p)
 }
 function ribos(x,y){
  for(let j=0;j<11;j++)ball(group,'ribo',0xb72960,x+(rand()-.5)*.45,y+(rand()-.5)*.38,.16,.042+rand()*.015)
  anchor('ribo',[x,y,.21])
 }
 function bubble(id,x,y,w,h,d){
  const blue=id==='vacuole'
  ball(group,id,blue?0x169dcc:0xba2272,x,y,.178,w,h,d)
  ball(group,id,blue?0x73dffa:0xf472b0,x-.012,y+.015,.21,w*.954,h*.952,d)
  if(w>.8){
   strand(group,id,0xc1f3ff,.023,[[x-.92,y+.43,.47],[x-.78,y+.77,.441],[x-.52,y+1.05,.406]])
   ball(group,id,0xc1f3ff,x-.38,y+1.12,.398,.064,.041,.045,.5)
  }
  anchor(id,[x,y,.21+d])
 }
 if(plant){
  nucleus(-1.31,.08,.768)
  bubble('vacuole',.816,.06,1.213,1.47,.39)
  chlor(1.72,1.56,-.24);chlor(-1.76,1.53,.24);chlor(1.54,-1.55,.21);chlor(-1.84,-1.46,-.46)
  chlor(2.22,.73,-1.29);chlor(2.24,-.69,1.29)
  mit(-.48,1.62,-.24,.98);mit(.13,-1.677,.15,.91)
  golgi(-.943,-1.285,-.31,.72)
  ribos(-.53,-.59);ribos(-2.23,.89);ribos(.54,-1.69)
 }else{
  nucleus(-.59,.136,1.015)
  mit(1.43,-.66,.51,1.2);mit(-.58,1.59,-.27,.89);mit(-1.52,-1.22,-.42,1.02)
  golgi(1.05,.625,-.36,1.11)
  bubble('vacuole',-2.166,.75,.343,.32,.26);bubble('vacuole',.08,-1.715,.284,.24,.182)
  bubble('vacuole',1.923,.035,.21,.2,.182)
  bubble('lyso',.35,1.53,.27,.255,.21);bubble('lyso',-2.245,-.50,.194,.19,.16)
  const p=part(group,'centro',.692,-1.4,.29,.35)
  for(let i=0;i<2;i++){
   const g=part(p,'centro',i*.338-.14,i*.22,0,i*Math.PI/2)
   for(let j=0;j<8;j++){
    const y=.112*Math.sin(TAU*j/8),z=.112*Math.cos(TAU*j/8)
    strand(g,'centro',j%2?0xff9f52:0xcc6434,.04,[[-.193,y,z],[0,y,z],[.193,y,z]])
   }
  }
  anchor('centro',[.13,.08,.12],p)
  ribos(.286,-.73);ribos(-1.16,-1.82);ribos(1.914,.95)
 }
 return {group,markers}
}
// Percentage coordinates on the two static illustrations, shared with the cell game.
// They do not depend on the camera position in the live 3D model.
const cellMap={
 leaf:{nucleus:[31,37],membrane:[16,48],cytoplasm:[40,30],wall:[13,54],chloro:[31,20],vacuole:[60,40],mito:[49,63],er:[23,37],golgi:[37,57],ribo:[42,50]},
 animal:{nucleus:[40,38],membrane:[89,46],cytoplasm:[59,45],vacuole:[48,65],mito:[29,55],er:[28,37],golgi:[65,36],ribo:[53,53],lyso:[57,23],centro:[56,60]}
}
function mountCell(host){
 const T=Cell3
 const tool=(d)=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
 host.innerHTML=`<div class="cellLab">
 <section class="cellVisual"><div class="cellFrame">
 <canvas id="cutaway" aria-label="Hücre kesiti. Ok tuşlarıyla döndür, artı ve eksiyle yakınlaştır." tabindex="0"></canvas>
 <span class="scopeTag">3B kesit</span><span class="cellPointer"><b></b></span>
 <div class="scopeTools">
 ${[['left',tool('M7 3L3 7l4 4M4 7h9a7 7 0 0 1 0 14h-2'),'Sola döndür'],['right',tool('M17 3l4 4-4 4M20 7h-9a7 7 0 0 0 0 14h2'),'Sağa döndür'],['tilt',tool('M2 15l9-8 11 3-9 8zM2 10l9-7 11 3M2 19l11 3 9-8'),'Bakış açısını değiştir'],['out',tool('M5 12h14'),'Uzaklaştır'],['in',tool('M5 12h14M12 5v14'),'Yakınlaştır'],['home',tool('M3 4v6h6M3 10a9 9 0 1 1 2 8'),'Görünümü sıfırla']].map(([k,s,t])=>'<button data-scope="'+k+'" aria-label="'+t+'" title="'+t+'">'+s+'</button>').join('')}
 </div></div><p class="scopeHelp">Sürükleyerek döndür. Bir yapıya dokun, sonra + ile yaklaştır.</p>
 <select class="partSelect" aria-label="Hücredeki yapıyı seç"></select><div class="partNote" role="status"></div></section>
 <section class="cellPanel"><h2>Hücrenin içinde</h2>
 <div class="specimens"><button data-plant="0">Hayvan</button><button data-plant="1">Bitki · Yaprak</button></div>
 <div class="partMenu" role="group" aria-label="Yapı seç"></div>
 <details><summary>İki hücreyi karşılaştır</summary>
 <p><b>İkisinde de</b> zar, sitoplazma ve çekirdek bulunur. Mitokondri, ribozom, endoplazmik retikulum ve Golgi aygıtı ortaktır.</p>
 <p><b>Yaprak modelinde</b> hücre duvarı, kloroplastlar ve büyük bir merkezî koful görürsün. <b>Hayvan modelinde</b> hücre duvarı ve kloroplast yoktur. Küçük kofullar, lizozom ve sentrozom gösterilmiştir.</p></details>
 <small>Temsilî kesitlerdir. Renkler, sayılar ve boyutlar yapıları ayırt etmek için düzenlendi.</small>
 </section></div>`
 const find=sel=>host.querySelector(sel)
 const frame=find('.cellFrame'),canvas=find('canvas'),pointer=find('.cellPointer')
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,3,-3,.1,60)
 const ray=new T.Raycaster(),models=[]
 let renderer,model,plant=false,selected='nucleus',spin=-.13,tilt=.51,zoom=1,drag,request,closed=false
 try{
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true})
  if(context)renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 }catch{}
 if(renderer){
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  camera.position.z=14
  const sun=new T.DirectionalLight(0xfff2dd,2.08)
  sun.position.set(-3.8,5.2,10)
  sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
  Object.assign(sun.shadow.camera,{left:-4.4,right:4.4,bottom:-4.4,top:4.4,near:.3,far:22})
  sun.shadow.bias=-.00045;sun.shadow.normalBias=.012;sun.shadow.radius=3
  const rim=new T.DirectionalLight(0x9adfff,1.76)
  rim.position.set(1,3,-2)
  const fill=new T.DirectionalLight(0xffdfec,.76)
  fill.position.set(4,-2,2)
  scene.add(new T.HemisphereLight(0xfffaff,0x96b0e7,1.68),sun,rim,fill)
 }else{
  find('.scopeTag').textContent='Kesit'
  find('.scopeHelp').textContent='3B desteği kapalı. Sabit kesitte incelemek için yapı adlarını seç.'
  find('.scopeTools').hidden=true
  canvas.tabIndex=-1;frame.classList.add('fixedCell');canvas.setAttribute('aria-label','Hücre kesiti. Yapıları listeden seçebilirsin.')
 }
 const selMarker=()=>{const m=model.markers[selected];return m.parent.localToWorld(m.point.clone())}
 function coords(m){
  const v=m.parent.localToWorld(m.point.clone()).project(camera)
  return [(1+v.x)/2,(1-v.y)/2]
 }
 function render(){
  if(closed||!frame.isConnected||!model)return
  const w=frame.clientWidth,h=frame.clientHeight
  if(!w||!h)return
  const ratio=w/h
  model.group.rotation.set(-tilt,0,spin,'XYZ')
  model.group.updateMatrixWorld(true)
  const turn=Math.abs(Math.sin(spin))
  const width=Math.max(7.78,(plant?6.78+1.08*turn:6.38+.90*turn)*ratio)/zoom
  const center=selMarker().multiplyScalar(Math.min(1,(zoom-1)*.94))
  camera.position.set(center.x,center.y-.05-width/ratio*.050,14)
  camera.left=-width/2;camera.right=width/2
  camera.bottom=-width/ratio/2;camera.top=-camera.bottom
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  if(renderer){
   const dpr=Math.min(devicePixelRatio||1,2)
   const pw=Math.round(w*dpr),ph=Math.round(h*dpr)
   if(canvas.width!==pw||canvas.height!==ph)renderer.setSize(pw,ph,false)
   renderer.render(scene,camera)
  }
  const [x,y]=renderer?coords(model.markers[selected]):cellMap[plant?'leaf':'animal'][selected].map(n=>n/100)
  pointer.style.left=(x*100)+'%';pointer.style.top=(y*100)+'%'
  pointer.classList.toggle('below',y<.22)
  const pad=Math.min(pointer.querySelector('b').offsetWidth/2+5,w/2)
  pointer.style.setProperty('--shift',Math.max(pad-w*x,Math.min(0,w*(1-x)-pad))+'px')
 }
 function queue(){
  if(request)return
  request=requestAnimationFrame(()=>{request=0;render()})
 }
 function select(id,move=false){
  if(!model.markers[id])return
  selected=id
  const [title,color,desc,tip]=cellParts[id]
  find('.partSelect').value=id
  pointer.querySelector('b').textContent=title
  find('.partNote').style.setProperty('--part',color)
  find('.partNote').innerHTML='<h3>'+title+'</h3><p>'+desc+'</p><small>'+tip+'</small>'
  host.querySelectorAll('[data-part-id]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.partId===id))
  if(move&&tilt>.89)tilt=.50
  render()
 }
 function specimen(isPlant){
  if(model)scene.remove(model.group)
  plant=isPlant
  model=models[+plant]??=cellModel(plant)
  scene.add(model.group)
  host.querySelectorAll('[data-plant]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.plant)===+plant))
  find('.partMenu').innerHTML=Object.entries(cellParts).filter(([id])=>model.markers[id]).map(([id,[name,color]])=>'<button data-part-id="'+id+'" style="--part:'+color+'"><i></i>'+name+'</button>').join('')
  find('.partSelect').innerHTML=Object.entries(cellParts).filter(([id])=>model.markers[id]).map(([id,[name]])=>'<option value="'+id+'">'+name+'</option>').join('')
  if(!renderer){
   const key=plant?'leaf':'animal'
   canvas.style.backgroundImage='url("'+labTextures[key]+'")'
  }
  select(model.markers[selected]?selected:plant?'chloro':'nucleus')
 }
 function view(act){
  if(!renderer)return
  if(act==='home'){spin=-.13;tilt=.51;zoom=1}
  if(act==='in'||act==='out')zoom=Math.max(.8,Math.min(2.6,zoom+(act==='in'?.3:-.3)))
  if(act==='left'||act==='right')spin+=act==='left'?.32:-.32
  if(act==='tilt')tilt=tilt<.22?.59:tilt<.80?1.06:.04
  render()
 }
 host.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.dataset.plant!==undefined)specimen(!!+b.dataset.plant)
  if(b.dataset.partId)select(b.dataset.partId,true)
  if(b.dataset.scope)view(b.dataset.scope)
 }
 function pick(e){
  const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
  if(!renderer){
   let closest=null,limit=Math.max(17,Math.min(r.width,r.height)*.075)
   for(const [id,[a,b]] of Object.entries(cellMap[plant?'leaf':'animal'])){
    const delta=Math.hypot((x-a/100)*r.width,(y-b/100)*r.height)
    if(delta<limit){closest=id;limit=delta}
   }
   if(closest)select(closest)
   return
  }
  ray.setFromCamera(new T.Vector2(2*x-1,1-2*y),camera)
  const mesh=ray.intersectObjects(model.group.children,true)[0]?.object
  if(mesh) select(mesh.userData.part)
 }
 canvas.onpointerdown=e=>{
  if(!e.isPrimary)return
  drag={x:e.clientX,y:e.clientY,spin,tilt,moved:false}
  canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
  if(!drag||!renderer||!e.isPrimary)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.moved&&Math.hypot(dx,dy)<5)return
  drag.moved=true;spin=drag.spin-dx*.011;tilt=Math.max(.01,Math.min(1.17,drag.tilt-dy*.008))
  queue()
 }
 canvas.onpointerup=e=>{if(!e.isPrimary)return;if(drag&&!drag.moved)pick(e);drag=null}
 canvas.onpointercancel=()=>drag=null
 canvas.onkeydown=e=>{
  const key={ArrowLeft:'left',ArrowRight:'right',Home:'home','+':'in','=':'in','-':'out',ArrowDown:'tilt',ArrowUp:'tilt'}[e.key]
  if(key){e.preventDefault();view(key)}
 }
 find('.partSelect').onchange=e=>select(e.target.value,true)
 specimen(false)
 const obs=new ResizeObserver(queue)
 obs.observe(frame)
 return ()=>{
  closed=true;obs.disconnect();cancelAnimationFrame(request);host.onclick=null
  const removed=new Set()
  for(const m of models)if(m)m.group.traverse(o=>{
   for(const obj of [o.geometry,o.material,o.isInstancedMesh?o:null])if(obj&&!removed.has(obj)){obj.dispose();removed.add(obj)}
  })
  scene.traverse(o=>o.shadow?.dispose())
  if(renderer){renderer.dispose();renderer.forceContextLoss()}
 }
}
