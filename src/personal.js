// Build the schedule from completed assessments. Editing or deleting a grade
// changes the schedule without modifying the user's own planner entries.
const coachQuizCodes={
 mat:['MAT.5.3.7','MAT.5.1.1','MAT.5.4.1'],
 tur:['T.O.5.5','T.O.5.19','T.Y.5.15'],
 fen:['FB.5.2.1','FB.5.2.4','FB.5.3.1'],
 sos:['SB.5.2.1','SB.5.2.2','SB.5.3.1'],
 din:['DKAB.5.1.3','DKAB.5.2.2','DKAB.5.2.3'],
 eng:['ENG.5.1.R2','ENG.5.2.R3','ENG.5.3.G1'],
 de:['DE.5.2.S4.4','DE.5.3.W2.1','DE.5.3.W2.1'],
 pey:['PH.5.2.3'],masal:['MD.1.1.2','MD.1.1.2']
}
const coachIntervals=[1,3,7]
const coachDay=ms=>new Date(ms).toLocaleDateString('sv-SE',{timeZone:'Europe/Istanbul'})
const coachPlus=(day,n)=>new Date(Date.parse(day)+n*86400000).toISOString().slice(0,10)
const coachGoal=()=>[1,2,3,4,5].includes(ui.goal)?ui.goal:3
const coachTitle=code=>code===bonusCode?supplemental.name:bank[code].name
const coachQuizId=(k,i)=>k+'-'+i
function coachQuizMark(k,i,choice){
 ui.quizWrongAt??={}
 if(choice!==0)ui.quizWrongAt[coachQuizId(k,i)]=Date.now()
}
// Older quiz records have no timestamp. Give existing errors a single baseline date.
if(!ui.quizWrongAt){
 ui.quizWrongAt={}
 for(const k of keys)for(const [i,v] of Object.entries(ui.quiz[k]||{}))if(v!==0)coachQuizMark(k,i,v)
 persist()
}
const coachPool=new Map()
function coachOptions(k,code){
 if(!coachPool.has(code)){
  const list=new Map()
  if(code===bonusCode)bonusList.forEach(x=>list.set(tagOf(x),{x,s:-1,f:5}))
  else for(const f of editions(k))tables[k].forEach((row,s)=>{
   if(row.includes(code))for(const x of questions(k,s,f))if(x.code===code)list.set(tagOf(x),{x,s,f})
  })
  coachPool.set(code,[...list.values()])
 }
 return coachPool.get(code)
}
function coachPlan(day=today()){
 const topics=new Map(),events=[],used=new Map(),pending=new Map(),completedToday=new Set()
 const busy=new Set(),quick=[]
 for(const t of historyList){
  if(t.status!=='done'){
   t.q.forEach(x=>busy.add(tagOf(x)))
   if(t.personal&&!pending.has(t.personal))pending.set(t.personal,t)
   continue
  }
  const stamp=t.gradedAt||t.id
  if(!Number.isFinite(stamp))continue
  const byCode=new Map()
  t.q.forEach((x,i)=>{
   const code=x.code
   if(!bank[code]&&code!==bonusCode)return
   const e=byCode.get(code)||{stamp,code,k:t.k,t,ids:[],miss:[],parts:0,errors:0}
   const marks=t.marks[i]
   e.ids.push(tagOf(x))
   e.parts+=marks.length
   e.errors+=marks.filter(v=>!v).length
   if(!marks.every(Boolean))e.miss.push(i)
   byCode.set(code,e)
   used.set(tagOf(x),Math.max(stamp,used.get(tagOf(x))||0))
  })
  events.push(...byCode.values())
 }
 for(const k of keys)for(const [i,q] of courses[k].quiz.entries()){
  const stamp=ui.quizWrongAt[coachQuizId(k,i)]
  if(!stamp)continue
  const code=coachQuizCodes[k]?.[i]
  if(code&&bank[code])events.push({stamp,code,k,quiz:i,ids:[],errors:1,parts:1})
  else if(ui.quiz[k]?.[i]!==0)quick.push({k,quiz:i,title:q.title,due:coachPlus(coachDay(stamp),1)})
 }
 for(const [index,[code]] of discoveryLabs.entries()){
  const stamp=ui.applyLog?.[index]?.supportAt
  if(stamp)events.push({stamp,k:'fen',code,lab:index,ids:[],errors:1,parts:1})
 }
 for(const e of events.sort((a,b)=>a.stamp-b.stamp)){
  const date=coachDay(e.stamp),prev=topics.get(e.code)
  if(e.errors){
   const bad=e.t?e.miss.map(i=>tagOf(e.t.q[i])):[]
   // If every item was missed in the same batch, change the most recent item.
   if(bad.length>=coachOptions(e.k,e.code).length)bad.splice(0,bad.length-1)
   topics.set(e.code,{code:e.code,k:e.k,stage:0,misses:(prev?.misses||0)+1,source:e,last:bad,
    due:coachPlus(date,coachIntervals[0]),date,reviewed:[]})
  }else if(prev&&!e.t.retry&&prev.stage<3&&date>=prev.due&&e.ids.some(id=>!prev.last.includes(id))){
   prev.stage++
   prev.last=e.ids.length>=coachOptions(e.k,e.code).length?e.ids.slice(-1):e.ids
   prev.reviewed.push(date)
   prev.due=prev.stage===3?null:coachPlus(date,coachIntervals[prev.stage])
   if(date===day)completedToday.add(e.code)
  }
  if(e.t?.personal&&date===day)completedToday.add(e.code)
 }
 const ordered=[...topics.values()]
 const dates=Object.fromEntries(schedule().filter(x=>x.date>=day).map(x=>[x.k,x.date]))
 for(const item of ordered){
  item.pending=pending.get(item.code)
  item.title=coachTitle(item.code)
  item.exam=dates[item.k]
  if(item.due&&item.due<=day&&!item.pending){
   const choices=coachOptions(item.k,item.code).filter(c=>!busy.has(tagOf(c.x)))
   const fresh=choices.filter(c=>!used.has(tagOf(c.x)))
   const other=choices.filter(c=>!item.last.includes(tagOf(c.x)))
   item.next=fresh[0]||other.sort((a,b)=>used.get(tagOf(a.x))-used.get(tagOf(b.x)))[0]
   item.seen=!fresh.length
  }
 }
 const priority=(a,b)=>Number(!!b.pending)-Number(!!a.pending)||
   (a.exam||'z').localeCompare(b.exam||'z')||a.due.localeCompare(b.due)||
   b.misses-a.misses||b.source.errors/b.source.parts-a.source.errors/a.source.parts||
   a.title.localeCompare(b.title,'tr')
 const due=ordered.filter(v=>v.due&&v.due<=day).sort(priority)
 const later=ordered.filter(v=>v.due&&v.due>day).sort((a,b)=>a.due.localeCompare(b.due)||priority(a,b))
 const done=ordered.filter(v=>!v.due)
 const remaining=Math.max(0,coachGoal()-completedToday.size)
 return {due,later,done,quick,topics,completed:completedToday.size,remaining,day}
}
function coachCheck(code){
 const item=coachPlan().topics.get(code)
 if(!item)return coachView()
 if(item.pending){current=item.pending;return openCurrent()}
 if(!item.next)return coachView()
 const {x,f,s}=item.next
 course=item.k;scenario=s;form=f
 begin([x],false,true,code)
}
function gradeComplete(){
 current.gradedAt??=Date.now()
 current.status='done'
 save()
 result()
}
const coachHints={
 'MAT.5.3.5':'Şeklin sınırını parmağınla izle. Başladığın noktaya dönebiliyor musun? Bütün kenarlar doğru parçası mı?',
 'MAT.5.3.6':'Önce köşeleri sırayla adlandır. Her köşeden bir sonraki köşeye giden kenarı ve komşu olmayan köşeye giden köşegeni ayır.',
 'MAT.5.3.7':'Kesişim noktasını iki merkeze bağla. Her çizdiğin parçanın hangi çemberin yarıçapı olduğunu işaretle.',
 'MAT.5.1.1':'Sağdan başlayıp üçer basamağı bir bölük yap. Her bölüğü, ardından bölüğün adını oku. Tamamı sıfır olan bölüğü söyleme.',
 'MAT.5.1.2':'Sorunun son cümlesini oku. Aradığın büyüklüğü yaz. İşleme başlamadan yaklaşık sonucu tahmin et.',
 'MAT.5.4.1':'Çevreyi ikiye bölünce bir uzun ve bir kısa kenarın toplamını bulursun. Bilinen kenarı çıkar.',
 'MAT.5.4.2':'Bir sıradaki birim kareleri say. Sıra sayısıyla çarp. Boş bırakılan bölümleri çıkar ve alan birimini yaz.',
 'FB.5.1.2':'Önce hareketin hangi gök cisminin çevresinde olduğunu söyle. Kendi ekseni etrafında dönme ile başka bir cismin etrafında dolanmayı ayır.',
 'FB.5.1.3':'Yeni ay, ilk dördün, dolunay ve son dördünü sırala. Ardışık iki ana evre arasında yaklaşık bir hafta vardır.',
 'FB.5.1.4':'Modelde ışık kaynağını işaretle. Hangi cismin hangisinin çevresinde dolandığını oklarla göster.',
 'FB.5.2.1':'Ölçekte iki sayı arasındaki farkı bul. Aradaki eşit boşluk sayısına böl. Sonra göstergenin kaç aralık ilerlediğini say.',
 'FB.5.2.3':'Kilogram kütle, newton ağırlık birimidir. Dünya’dan Ay’a giden aynı cismin kütlesi sabit kalırken ağırlığı azalır.',
 'FB.5.2.4':'Önce deneyde nelerin aynı kaldığını kontrol et. Aynı hızla başlayan özdeş kızaklardan kısa mesafede duran, daha fazla sürtünmeyle karşılaşır.',
 'FB.5.3.1':'İki hücrenin ortak yapılarını yaz. Sonra hücre duvarı gibi ayırt edici bir özellik ara. Her bitki hücresinde kloroplast bulunmayabilir.',
 'FB.5.3.2':'Küçükten büyüğe doğru hücre, doku, organ, sistem ve organizma sırasını izle. Her basamağa bir örnek bul.',
 'T.O.5.5':'Bilmediğin sözcüğün öncesini ve sonrasını oku. Tahmin ettiğin anlamı sözcüğün yerine koyup cümleyi yeniden dene.',
 'T.O.5.6':'Soru kim, nerede veya ne zaman diye mi soruyor? Yanıtı söylediğin cümleyi metinde göster.',
 'T.O.5.7':'Görselin önce başlığına, sonra işaret ve açıklamalarına bak. Yalnızca gördüğün bilgilerden çıkarım yap.',
 'T.O.5.11':'Gruplama yapacağın özelliği yaz. Her ögenin o özelliği taşıyıp taşımadığını kontrol et.',
 'T.O.5.13':'Kim, nerede, ne zaman ve hangi sorunla karşılaştı? Metinde bulunmayan bir ayrıntıyı kendin ekleme.',
 'T.O.5.15':'Metni üç sözcükle hatırlatacak olsan hangilerini seçerdin? Başlıkla ve ana düşünceyle ilişkilerine bak.',
 'T.O.5.17':'Her satır bir dizedir. Dizelerin nasıl gruplandığına, seslerin ve kelimelerin tekrarına bak.',
 'T.O.5.18':'Yazar kavramı tanımlıyor mu, örnek mi veriyor, iki şeyi mi karşılaştırıyor? Yöntemi gösteren cümleyi bul.',
 'T.O.5.19':'İnsan dışındaki bir varlığa insan özelliği mi verilmiş? Bir varlık başka bir varlığa mı benzetilmiş? Kanıt olan sözleri seç.',
 'T.O.5.20':'Sözcüğü tek başına düşünme. Cümledeki anlamını bul ve aynı anlamı koruyan bir ifade dene.',
 'T.Y.5.5':'Kahramanı, sorunu ve çözümü önce birer sözcükle planla. Olayları sırayla anlat.',
 'T.Y.5.8':'Sınıflandırma ölçütünü başta söyle. Her grup için ayrı bir örnek ver.',
 'T.Y.5.13':'Tekrarladığın sözcükleri işaretle. Anlamı koruyacak başka sözcükler veya deyimler bul.',
 'T.Y.5.15':'İki cümle arasında karşıtlık mı, neden-sonuç mu var? Bağlantı ifadesini bu ilişkiye göre seç.',
 'T.Y.5.16':'Metni iki kez oku. İlkinde özel adları ve büyük harfleri, ikincisinde noktalama işaretlerini kontrol et.',
 'SB.5.1.1':'Her grup için üstlendiğin rolü ve o role ait bir görevi yaz.',
 'SB.5.1.2':'İki kültürel örneğin ortak yanını ve farklı bir uygulamasını saygılı ifadelerle açıkla.',
 'SB.5.1.3':'Önce ihtiyacı bul. Kim hangi desteği verirse bu ihtiyaç karşılanır?',
 'SB.5.2.1':'Soruda başlangıç noktasını bul. Krokinin yön işaretine bakıp o noktadan hedefe doğru ilerle.',
 'SB.5.2.2':'Önce ve sonra diye iki sütun aç. Değişenin doğal mı yoksa insan eliyle yapılmış bir öge mi olduğunu düşün.',
 'SB.5.2.3':'Olayı ve yol açabileceği zararı ayır. Önerdiğin önlemin bu zararı nasıl azaltacağını yaz.',
 'SB.5.2.4':'Haritadaki sınır çizgisini izle. Komşunun hangi yönde olduğunu, başkentini ve bayrağını ayrı kontrol et.',
 'SB.5.3.1':'Eserin geçmişteki işlevini bul. İnsanlığın ortak mirası için taşıdığı değeri bir kanıtla açıkla.',
 'DKAB.5.1.1':'Metindeki düzenli olayı seç ve bu düzenin canlılara nasıl katkı sağladığını anlat.',
 'DKAB.5.1.2':'Örnekteki uyum ve düzeni bul. Bunun Allah’ın birliğiyle nasıl ilişkilendirildiğini kendi cümlenle anlat.',
 'DKAB.5.1.3':'Örnekte bilme, görme veya işitme gibi hangi anlam öne çıkıyor? İsmi bu anlamla eşleştir.',
 'DKAB.5.1.4':'İhlâs suresinde Allah’ın birliği ve eşsizliğini anlatan ifadeleri anlamlarıyla eşleştir.',
 'DKAB.5.2.1':'Örnekte verilen ibadetin adını ve hükmünü ayrı yaz. Namazın niçin kılındığını bir cümleyle açıkla.',
 'DKAB.5.2.2':'Önce namazdan önce yapılan hazırlıkları ayır. Sonra namazın içindeki hareketleri sırasıyla düşün.',
 'DKAB.5.2.3':'Davranışı belirle. Namazın kazandırdığı değerin günlük yaşamda nasıl göründüğünü bir örnekle anlat.',
 'DKAB.5.2.4':'Tahiyyat duasında selam ve şahitlik bildiren sözlerin anlamlarını ayır.',
 'DKAB.5.3.1':'Ayet, sure ve cüz kavramlarını birbirinden ayır. İçindekiler ve sayfa başlıklarındaki ipuçlarına bak.',
 'MD.1.1.2':'Zamanın belirsizliğini, kalıplaşmış sözleri ve olağanüstü olayları metinde ara.',
 'MD.1.1.3':'Kahraman, yer, zaman, sorun ve çözümü ayrı satırlara yaz.',
 'MD.1.1.5':'Davranışın gösterdiği değeri adlandır. Bugün aynı değeri gösteren bir örnekle benzerlik ve fark kur.',
 'MD.1.1.6':'Görselden bir ayrıntı seç. Girişteki bir ipucuyla birleştirerek devamını tahmin et.',
 'MD.1.1.10':'Tekerlemeyle başla, kahramanı tanıt, bir sorun kur, çöz ve bir dilekle bitir.',
 'MD.1.2.1':'Olayın hangi topluluğu etkilediğini ve kahramanın bu olayda ne yaptığını bul.',
 'MD.1.2.2':'İlk söyleyen belli mi? Eser nesiller boyu sözlü mü aktarılmış, bir şair mi yazmış?',
 'MD.1.2.4':'Her iki metinde de olağanüstülük olabilir. Sorunun kimin yaşamını değiştirdiğine bak.',
 'PH.5.1.1':'Olayın geçtiği yeri, olayın amacını ve sonucunu sırayla yaz.',
 'PH.5.1.2':'Aile büyüklerinin adlarını ve akrabalıklarını eşleştir. Olayları çocukluk sırasına koy.',
 'PH.5.2.1':'Çocuğa nasıl hitap edildiğini ve davranışın onda uyandırabileceği duyguyu düşün.',
 'PH.5.2.2':'Sevgiyi gösteren somut davranışı bul ve günlük yaşamdan bir karşılık düşün.',
 'PH.5.2.3':'Örnekteki değeri belirle. Bu değeri kendi hayatında nasıl göstereceğini bir davranışla açıkla.',
 'DE.5.2.S4.1':'Ad, yaş, ülke ve yaşadığı şehri ayrı ayrı not et. Önce bunları tanıtım sırasına koy.',
 'DE.5.2.S4.4':'Kendini tanıtırken ich ile başla. Başka birini anlatırken özneye göre fiil sonunu değiştir.',
 'DE.5.3.G1.1':'Önce özneyi işaretle. Ardından fiil çekimini ve iyelik sözcüğünü kontrol et.',
 'DE.5.3.H1.2':'İlk dinleyişte kişileri yaz. İkinci dinleyişte aile bağını ve mesleği ekle.',
 'DE.5.3.S4.1':'Aileyi anlatmadan önce kişi, yakınlık ve meslek bilgilerini sırala.',
 'DE.5.3.S4.4':'Her kişi için bir kısa cümle kur. Akrabalık adlarının büyük harfle başladığını kontrol et.',
 'DE.5.3.W2.1':'Akrabalık ve meslek adlarını iki gruba ayır. Sözcükleri artikelleriyle hatırla.'
}
function coachHint(code){
 const languageTips={
  R2:'Başlığa ve sık geçen kelimelere göz gezdir. Metnin genel konusu ne?',
  R3:'Soru sözcüğünü bul. Kişi, yer veya zaman bilgisini metindeki doğru cümleyle eşleştir.',
  V1:'Sözcüğün geçtiği cümleyi ve yanındaki görseli incele. İsimleri ve eylemleri ayır.',
  G1:'Özne tek kişi mi, birden fazla kişi mi? Eylemin özneye ve zaman ifadesine uyup uymadığını kontrol et.',
  W3:'Örnekteki cümle sırasını koru. Kişi ve eylem bilgilerini yeni duruma göre değiştir.',
  W4:'Her istenen bilgi için bir kısa cümle kur. Özne, fiil ve son noktayı kontrol et.'
 }
 return coachHints[code]||languageTips[code.split('.').at(-1)]||'Soru kökünü yeniden oku. Her istenen bilgi için bir kanıt bul.'
}

const coachArt=svg('166 112',`
 <path d="M22 94Q92 85 151 96" stroke="#c2decb" stroke-width="10"/>
 <path d="M22 92Q33 37 76 66T150 92Z" fill="#8bd5ba"/>
 <path d="M65 93L92 44L106 60L119 26L155 93Z" fill="#4d9e87"/>
 <path d="M110 47L119 26L130 46L121 44L116 49Z" fill="#fffbe7"/>
 <path d="M119 29V4L146 11L119 18" fill="#ff9567"/>
 <path d="M33 83Q78 94 90 73T117 57" stroke="#fff" stroke-dasharray="3 6" stroke-width="3"/>
 <g transform="translate(-6 14) rotate(-12 63 45) scale(.28)">${clubCatFace}</g>
 <path d="M38 65L54 78L70 65" fill="#ffaf47"/>
 ${star(17,18,.69,'#ffd160')}${star(91,21,.86,'#ffbf45')}
`,'coachArt')
// These rows are projections. A generated date never overwrites a manual task.
function coachCalendar(){
 const p=coachPlan(),dates=new Map()
 for(const item of [...p.due,...p.later]){
  const day=item.due<p.day?p.day:item.due
  if(!dates.has(day))dates.set(day,[])
  dates.get(day).push(item)
 }
 return dates
}
function coachCalendarRows(items){
 if(!items?.length)return ''
 return '<div class="coachAgenda"><small>Kişisel kontroller · '+items.length+' konu</small>'+items.map(item=>{
  const ready=item.due<=today()
  const label=item.pending?'Devam et':ready&&item.next?'Kontrolü çöz':'İpucuna bak'
  const act=ready&&(item.pending||item.next)?'coachCheck:':'coachInfo:'
  return btn(act+item.code,'<span>'+shortName(item.k)+' · '+item.title+'<small>'+label+'</small></span>'+icon('arrow'),'single row spread')
 }).join('')+'</div>'
}
const coachWhen=(d,day)=>!d?'Tamamlandı':d===day?'Bugün':d===coachPlus(day,1)?'Yarın':dateText(d)
function coachBanner(){
 const p=coachPlan(),item=p.due[0]||p.later[0]
 const info=p.due.length?p.due.length+' konu bugün hazır':item?coachWhen(item.due,p.day)+' · '+item.title:
  p.quick.length?p.quick.length+' kısa tekrar sorusu':p.done.length?p.done.length+' konu pekişti':'Kısa bir çalışmayla başla'
 return btn('coach',coachArt+'<span><b>Kişisel çalışmam</b><small>'+info+'</small></span>'+icon('arrow'), 'coachBanner','data-coach-day="'+p.day+'"')
}
function coachResult(t){
 if(!t.personal&&!weak(t).length)return ''
 const plan=coachPlan()
 const items=[...new Set(t.q.map(x=>x.code))].map(code=>plan.topics.get(code)).filter(Boolean)
 if(!items.length)return ''
 const note=items.filter(x=>x.due).map(item=>item.title+' · '+coachWhen(item.due,plan.day)).join('<br>')
 return '<div class="coachNote"><b>'+(note?'Sıradaki kişisel kontrol':'Üç kontrolü de tamamladın!')+'</b><small>'+note+'</small>'+btn('coach','Kişisel çalışmam'+icon('arrow'),'link')+'</div>'
}
function coachResource(code){
 if(code==='MAT.5.3.7')return btn('atolye:geo','Geometri atölyesine git'+icon('arrow'))
 if(code==='SB.5.2.1')return btn('atolye:map','Harita görevlerine git'+icon('arrow'))
 if(['DKAB.5.2.3','PH.5.2.1','PH.5.2.2','PH.5.2.3'].includes(code))return btn('story:cases','Olay kartlarını aç'+icon('arrow'))
 const i=discoveryLabs.findIndex(([id])=>id===code)
 if(i!==-1)return btn('coachLab:'+code,discoveryLabs[i][1]+' deneyini aç'+icon('arrow'),'btn')
 if(['MAT.5.1.2','T.O.5.5','T.O.5.20'].includes(code))
  return btn('coachGame:'+code,(code.startsWith('MAT')?'Sayı Balonu':'İpucu Ormanı')+' oyna'+icon('arrow'),'btn')
 if(code==='MD.1.1.10')return btn('work:masal','Masalı tamamla','btn')
 return ''
}
function coachSource(item){
 const e=item.source
 if(e.lab===3)return '<p>Hücre görevinde ipucu kullandın veya yeniden denedin. Hücre zarını seçip iki model arasında geçiş yap. Bitkide zarın dışında hangi yapı var?</p>'
 if(e.lab===4)return '<p>Ay görevinde ipucu kullandın veya yeniden denedin. İlk dördünü ve son dördünü seç. İki görünümün aydınlık oranını ve aydınlık tarafını karşılaştır.</p>'
 if(e.lab!=null)return '<p>Deney sonrası uygulamada ipucu kullandın veya yeniden denedin. Farklı ayarlarla iki ölçüm yap ve sonucun neden değiştiğini açıkla.</p>'
 if(!e.t){
  const q=courses[item.k].quiz[e.quiz]
  return '<p>'+q.prompt+'</p><b>'+q.choices[0]+'</b><p>'+q.explain+'</p>'
 }
 return e.miss.map(i=>{
  const q=getQ(e.t.q[i]),examples=q.keys||[q.a,q.b]
  return '<div class="coachExample">'+stimulus(q.fig)+'<p>'+q.text+'</p>'+
   '<small>Yanıtın</small><div class="answer">'+escapeHtml(e.t.answers?.[i]||'Ekrana yanıt yazılmadı.')+'</div>'+
   '<b>Eksik kalan bölümler için örnek</b>'+examples.map((v,j)=>e.t.marks[i][j]?'':'<p>'+letter(j)+' '+v+'</p>').join('')+'</div>'
 }).join('')
}
function coachRow(item,day){
 const {k,code,source:e}=item,due=item.due<=day
 const info=e.t?e.errors+' / '+e.parts+' ölçüt eksik':e.lab!=null?'Deney sonrası destekle çözdün':'Kısa tekrarda yanlış cevap'
 const when=item.due<day?dateText(item.due)+' tarihinden beri hazır':coachWhen(item.due,day)
 let action=''
 if(item.pending)action=btn('coachCheck:'+code,item.pending.status==='review'?'Puanlamaya dön':'Kontrole dön','primary')
 else if(due&&item.next)action=btn('coachCheck:'+code,item.seen?'Farklı soruyu tekrar çöz':'Yeni soruyu çöz','primary')
 else if(due)action='<small>Diğer sorular açık bir çalışmada. Önce o çalışmayı tamamla.</small>'
 const reason=info+' · '+dateText(item.date)+(item.misses>1?' · '+item.misses+' kez zorlandın':'')
 return `<section class="coachRow" style="${theme(k)}">
 <div class="coachHead">${tile(k)}<div><small>${shortName(k)}${item.exam?' · Sınav '+dateText(item.exam):''}</small><h3>${item.title}</h3></div>
 <span class="coachWhen">${when}</span></div>
 <div class="coachStatus"><span>${reason}</span><span class="coachSteps">${[1,2,3].map(n=>'<i class="'+(item.stage>=n?'passed':'')+'"></i>').join('')}${item.stage}/3 kontrol</span></div>
 ${item.seen?'<small>Bu konudaki kullanılabilir yeni sorular bitti. Önceki bir soruyu yeniden göreceksin.</small>':''}
 <div class="coachActs">${action}${btn('coachInfo:'+code,'Nasıl çalışayım?','btn')}${coachResource(code)}</div>
 </section>`
}
function coachInfo(code){
 const item=coachPlan().topics.get(code)
 if(!item)return coachView()
 const e=item.source
 show('coachInfo',`<article class="narrow coachReview">
 ${btn('coach',icon('back')+'Kişisel çalışmam','link')}
 <div class="row title">${tile(item.k)}<div><small>${shortName(item.k)}</small><h1>${item.title}</h1></div></div>
 <section class="panel"><h2>Önce bunu dene</h2><p>${coachHint(code)}</p>
 <div class="coachActs">${coachResource(code)}</div>
 <details><summary>Önceki sorum ve eksik kalan bölümler</summary>${coachSource(item)}</details>
 <p>Çözüm yolunu kendi cümlelerinle anlat. Aynı soruyu yeniden çözmek istersen Tekrar Defteri’ni aç.</p>
 <div class="coachActs">${btn('mistakes','Tekrar defterim','btn')}${btn('coach','Planıma dön'+icon('arrow'),'primary')}</div>
 </section></article>`)
 if(e.t)main.querySelectorAll('.coachExample').forEach((node,j)=>drawSegments(node,e.t.edges?.[e.miss[j]]||[]))
}
function coachView(){
 const p=coachPlan()
 const hasTopics=p.topics.size>0
 const next=p.later[0]
 const count=p.completed
 const goal=coachGoal()
 const n=Math.max(p.due.filter(v=>v.pending).length,Math.min(p.remaining,p.due.length))
 const quizOrder=[...new Set([...schedule().filter(x=>x.date>=p.day).map(x=>x.k),...Object.keys(tables)])].filter(k=>tables[k])
 const intro=p.due.length?(n?'Bugün '+n+' konu seçtim. Hazır olduğunda bir soruyla başla.':'Bugünkü hedefine ulaştın. İstersen bir konu daha çalışabilirsin.'):
  next?'Sıradaki kontrol · '+coachWhen(next.due,p.day)+' · '+next.title:hasTopics?'Tüm kontrollerin tamamlandı.':p.quick.length?'Kısa tekrar sorularını aşağıda bulabilirsin.':'Bir ders seç. Kısa tekrardaki cevaplarına göre sana bir plan hazırlayacağım.'
 const rows=arr=>arr.map(v=>coachRow(v,p.day)).join('')
 const later=p.later.map(v=>v.due).filter((d,i,a)=>a.indexOf(d)===i)
 const body=`<div class="coachPage" data-coach-day="${p.day}">
 <div class="coachTitle"><h1>Kişisel çalışmam</h1>${btn('coachGoal',icon('settings')+'Günlük hedef · '+goal,'btn')}</div>
 <section class="coachHero"><div><h2>${count?'Bugün '+count+' konu çalıştın.':'Merhaba, '+nick()+'!'}</h2><p>${intro}</p>
 <div class="coachMeter" role="progressbar" aria-label="Bugünkü konu hedefi" aria-valuenow="${Math.min(goal,count)}" aria-valuemax="${goal}"><span style="width:${Math.min(100,count/goal*100)}%"></span></div>
 <small>${count} / ${goal} konu · ${p.done.length} konu pekişti</small></div>${coachArt}</section>
 ${p.due.length?'<h2>Bugün hazır</h2><p>Önce yakın sınavları, sonra bekleyen ve sık zorlandığın konuları seçtim.</p>'+rows(p.due.slice(0,n))+(p.due.length>n?'<details class="coachMore"><summary>Diğer hazır konular ('+(p.due.length-n)+')</summary>'+rows(p.due.slice(n))+'</details>':''):''}
 ${later.length?'<h2>Sıradaki kontroller</h2><p>Bugün ipucuna bakabilir veya ilgili etkinliği deneyebilirsin. Kontrol sorusu günü geldiğinde açılır.</p>'+later.map(day=>'<h3 class="coachDate">'+dateText(day,{weekday:'long',day:'numeric',month:'long'})+'</h3>'+rows(p.later.filter(v=>v.due===day))).join(''):''}
 ${p.quick.length?'<section class="panel"><h2>Kısa tekrarlar</h2><p>Bu derslerde aynı soruyu açıklamasıyla yeniden çalışabilirsin.</p>'+p.quick.map(v=>btn('coachQuick:'+v.k+'-'+v.quiz,'<span>'+shortName(v.k)+' · '+v.title+'<small>Önerilen gün · '+coachWhen(v.due,p.day)+'</small></span>'+icon('arrow'),'topic row spread single')).join('')+'</section>':''}
 ${p.done.length?'<details class="coachMore"><summary>Pekişen konular ('+p.done.length+')</summary>'+p.done.map(v=>'<p>'+shortName(v.k)+' · '+v.title+'<small>Son kontrol · '+dateText(v.reviewed.at(-1))+'</small></p>').join('')+'</details>':''}
 <section class="panel coachStart"><h2>${hasTopics?'Başka bir konu keşfet':'Kısa tekrarla başla'}</h2><p>Bir ders kartına dokun. Yanlışlarını bugün inceleyebilir, yarın aynı konuyu farklı bir soruyla deneyebilirsin.</p>
 <div>${quizOrder.map(k=>btn('quick:'+k,tile(k)+'<span>'+shortName(k)+'<small>'+courses[k].quiz.length+' soru</small></span>','coachPick')).join('')}</div></section>
 <details class="coachMore"><summary>Planım nasıl değişiyor?</summary>
 <p>Yazılıda eksik puan aldığında, kısa tekrarda yanıldığında veya deney sonu sorusunu destekle çözdüğünde ilk kontrol ertesi güne eklenir. Bir konuda aynı gün bir kontrol sayılır. Süre yok. Kendi yazdığın yanıtı örnekle karşılaştırarak bir büyüğünle birlikte puanla.</p>
 <p>Farklı bir soruda tüm ölçütleri karşılarsan sıradaki kontrol 3 gün, sonra 7 gün ileriye gider. Üç başarılı kontrolden sonra konu pekişir. Yeniden puan kaybedersen ertesi gün baştan denersin. Aynı soruyu düzeltmek Tekrar Defteri’ni günceller.</p>
 <p>Günlük hedefin çözdüğün konu sayısıdır. Deney ve oyun puanları yazılı puanından ayrıdır. Planın, bu tarayıcıda saklanan sonuçlara ve Türkiye saatine göre hesaplanır.</p>
 </details></div>`
 show('coach',body)
}
function coachGoalEditor(){
 modal('Günde kaç konu çalışalım?','<p>Bu sayı günlük önerini belirler. Diğer konuları da istediğin zaman açabilirsin.</p><label>Konu sayısı<select name="goal">'+[1,2,3,4,5].map(n=>'<option '+(n===coachGoal()?'selected':'')+' value="'+n+'">'+n+' konu</option>').join('')+'</select></label>',data=>ui.goal=Number(data.get('goal')))
}

// Refresh a plan left open overnight. Never replace a question or a dialog.
function refreshCoachDay(){
 if(document.hidden||popup.open)return
 const host=main.querySelector('[data-coach-day]')
 if(host&&host.dataset.coachDay!==today())refresh()
}
document.addEventListener('visibilitychange',refreshCoachDay)
window.addEventListener('focus',refreshCoachDay)
setInterval(refreshCoachDay,60000)
