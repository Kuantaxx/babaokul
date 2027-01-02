const lessons={
 mat:['Matematik',4,'Pazartesi','#e4eeff','#3466ae'],
 din:['Din Kültürü ve Ahlak Bilgisi',6,'Çarşamba','#f0eaff','#7555aa'],
 fen:['Fen Bilimleri',7,'Perşembe','#dff6e9','#217655'],
 tur:['Türkçe',8,'Cuma','#ffebe6','#b8453b'],
 eng:['İngilizce',11,'Pazartesi','#fff0cc','#90530d'],
 sos:['Sosyal Bilgiler',12,'Salı','#def4f8','#206e86']
}
const bank={}
let group
for(const line of source.trim().split('\n')){
 if(!line.trim()) continue
 if(line.startsWith('# ')){
  const [,code,...name]=line.split(' ')
  group=bank[code]={name:name.join(' '),items:[]}
 }else{
  const [s,a,b]=line.split('|'), tag=s.match(/^@(\w+) /)
  group.items.push({text:s.replace(/^@\w+ /,''),fig:tag?.[1],a,b})
 }
}

function questions(k,s,f){
 if(k==='mat'&&f>=7)return extraMath[f][s].map(x=>({...x}))
 if(k==='masal')return tables[k][s].map(code=>({code,idx:f>=5?f-1:f}))
 if(f===6){
  const reps={}
  return questions(k,s,5).map(x=>{
   const code=x.code,n=reps[code]||0
   reps[code]=n+1
   const idx=mathOrders[code]?mathPool[code][mathOrders[code][s][n]]:fPositions.get(tagOf(x))
   if(idx==null)throw Error('F soru eşlemesi '+code)
   return {code,idx}
  })
 }
 if(localSlots[k])return localSlots[k][s].map((j,i)=>{
  const {code,base,e}=localRows[k][j]
  if(f===5)return {code,idx:eOverrides[k+'_'+(s+1)+'_'+i]??e}
  return {code,idx:base+f}
 })
 const used={}
 return tables[k][s].map(code=>{
  const idx=f>=2 ? bank[code].offset[f]+(used[code]||0) : 2*(used[code]||0)+f
  used[code]=(used[code]||0)+1
  return {code,idx}
 })
}
// Never change the serialized references. The family grading signature includes them.
const originalWritten=new Map(),archivedRefs=new WeakSet()
function identifyArchivedSheets(exams){
 for(const t of exams)if((t.revision||0)<5)for(const ref of t.q){
  if(originalWritten.has(tagOf(ref)))archivedRefs.add(ref)
 }
}
function getQ(ref){
 const {code,idx,legacy,previous,order,edition}=ref
 if(code.startsWith('TEST.'))return choiceQuestion({code,idx,order,edition})
 const g=code===bonusCode?supplemental:bank[code]
 const item=previous?previousItems.get(tagOf({code,idx})):legacy?oldItems.get(tagOf({code,idx})):archivedRefs.has(ref)?originalWritten.get(tagOf(ref)):g.items[idx]
 return {...item,name:g.name,code,idx}
}
function points(n,i){return Math.floor(100/n)+(i<100%n?1:0)}
function splitPts(n,i,m=2){
 const p=points(n,i)
 return Array.from({length:m},(_,j)=>Math.floor(p/m)+(j>=m-p%m?1:0))
}
function grade(t){return t.q.map((_,i)=>splitPts(t.q.length,i,t.marks[i].length).reduce((a,p,j)=>a+(t.marks[i][j]?p:0),0))}
const sum=values=>values.reduce((a,b)=>a+b,0)
const figs={
 t1:'Yağmurlu bir pazartesi sabahı Ada ve Mert okul bahçesinde ince bir miyavlama duydu. Saçağın altında ıslak bir yavru kedi vardı. Öyle ürkekti ki en küçük seste bile kutunun arkasına saklanıyordu. Çocuklar kutunun içine eski bir havlu serdiler. Sonra yardım için nöbetçi öğretmeni çağırdılar. Bahçeye döndüklerinde iki küçük kulağın havlunun arasından çıktığını gördüler.',
 t2:'Cuma günü öğle arasında Duru ile Efe okul kütüphanesinde kitaplığın alt rafında eski bir defter buldular. Yıllar önce öğrenciler bu deftere en sevdikleri kitapları yazmıştı. Duru yırtık sayfaların kenarlarını tek tek hizalayıp özenle bantladı. Efe yeni bir kapak hazırladı. Defteri okuma köşesindeki masaya koydular. Son sayfasına da bir not düştüler. “Şimdi sıra sende!”',
 p1:'Bir serçe kondu dalıma bugün\nGagasında küçücük bir tohum\nGöz kırptı gökyüzü bana bugün\nBaharla uyandı okulum',
 p2:'Tepelerde son ışık\nDerelerin sesi kısık\nEve döner ince yol\n\nSabah gökler uyanır\nÇiğ damlası parıldar\nOkula uzanır yol',
 c1:circlePair(5,5,6,'C'),c2:circlePair(3,4,5,'D'),g1:grid(6,4,'block'),g2:grid(8,3),
 b1:bars('Ödünç alınan kitap sayısı',[['Bilim',9],['Öykü',12],['Şiir',6]]),b2:bars('Kulüplere katılan öğrenci sayısı',[['Müzik',15],['Resim',12],['Satranç',8]]),
 d1:scaleDiagram(30,6,4)
}
function stimulus(id){return id?`<div class="stim">${figs[id]}</div>`:''}
