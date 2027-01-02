// Use evidence from finished work only. These are practice topics, not official outcome codes.
const pathGroups={
 mat:[
 ['Şekiller ve açılar',[0,1,2,10,11,12,13,21,22,23],'Önce köşe ve kenarları göster. Açıyı ölçüyorsan başlangıç kolunun sıfırını bul.'],
 ['Sayılar ve basamaklar',[3,4,14,15,24],'Sayıyı sağdan üçlü bölüklere ayır. Basamakları sağdan itibaren adlandır.'],
 ['Problem çözme',[5,6,16,17,25,26],'Verilenleri ve arananı iki ayrı satıra yaz. Önce hangi ara sonucu bulmalısın?'],
 ['Uzunluk, çevre ve alan',[7,8,9,18,19,20,27,28,29],'Bir kenar mı, dış sınır mı, kaplanan yüzey mi isteniyor? Birimi kontrol et.']],
 fen:[
 ['Gök cisimleri',[0,1,2,3,10,11,12,13,20,21,22],'Işığın nereden geldiğini ve gözlemcinin yerini çiz. Zaman aralığını işaretle.','orbit'],
 ['Kuvvet ve ölçme',[4,5,14,15,23,24],'Ölçekte çizgilerin arasındaki boşlukları say. Yaydaki uzama ile toplam boyu ayır.','spring'],
 ['Kütle ve ağırlık',[6,27],'Önce her ölçümün birimini bul. Cisim yer değiştirdiğinde hangi özellik değişir?','gravity'],
 ['Sürtünme',[7,16,17,25,26],'Deneyde sabit tutulanları ve değişen koşulu işaretle. Harekete karşı koyan etkiyi düşün.','track'],
 ['Hücre ve canlılar',[8,9,18,19,28,29],'Ortak yapıları ve yalnız bir örnekte bulunanları iki sütuna ayır.','scope']],
 sos:[['Birlikte yaşam',[0,1,2,10,11,12,20,21,22]],['Çevremiz',[3,4,5,6,7,13,14,15,16,17,23,24,25,26,27]],['Ortak miras',[8,9,18,19,28,29]]],
 din:[['İnanç ve anlam',[0,1,2,3,4,10,11,12,13,20,21,22,23,24]],['Namaz',[5,6,7,8,9,14,15,16,17,18,19,25,26,27,28,29]]]
}
function pathGroup(k,idx){
 const list=pathGroups[k]||[]
 const g=list.findIndex(v=>v[1].includes(idx))
 const lab=k==='fen'?({1:null,12:null,13:null,21:null,9:'build',18:'build',29:'build',19:'arm',20:'orbit'})[idx]:undefined
 return {id:k+'-'+(g<0?'all':g),title:list[g]?.[0]||shortName(k),hint:list[g]?.[2],lab:lab===null?'moon':lab||list[g]?.[3]}
}
function learningPath(exams=historyList){
 const topics=new Map(), seen=new Map()
 for(const k of keys)choiceBank[k].forEach((q,idx)=>{
  const group=pathGroup(k,idx)
  if(!topics.has(group.id))topics.set(group.id,{...group,k,n:0,correct:0,stage:0,errors:0,due:'',indices:[]})
  topics.get(group.id).indices.push(idx)
 })
 const finished=exams.filter(t=>isChoice(t)&&t.status==='done').sort((a,b)=>(a.gradedAt||a.id)-(b.gradedAt||b.id))
 for(const t of finished){
  const batches=new Map(),day=coachDay(t.gradedAt||t.id)
  t.q.forEach((x,i)=>{
   const topic=topics.get(pathGroup(questionCourse(t,i),x.idx).id)
   const right=t.marks[i][0],id=tagOf(x)
   const row=seen.get(id)
   if(!row)topic.n++
   topic.correct+=Number(right)-Number(!!row?.right)
   if(!right)topic.errors++
   seen.set(id,{right,misses:(row?.misses||0)+Number(!right),topic,t,i})
   if(!batches.has(topic))batches.set(topic,[])
   batches.get(topic).push({right,id})
  })
  for(const [topic,answers] of batches){
   const misses=answers.filter(a=>!a.right)
   if(misses.length){
    topic.last=misses.map(a=>a.id)
    topic.stage=0;topic.due=coachPlus(day,1)
   }else if(topic.due&&topic.due<=day&&!t.retry&&answers.some(a=>!topic.last.includes(a.id))){
    topic.stage++
    topic.last=answers.map(a=>a.id)
    topic.due=topic.stage===3?'':coachPlus(day,coachIntervals[topic.stage])
   }
  }
 }
 return {topics:[...topics.values()],seen}
}
function pathLevel(k,idx){
 // Approximate reading and operation load. No claim of calibrated item difficulty.
 const q=choiceBank[k][idx]
 const core={mat:[1,1,2,1,1,3,2,2,2,3,1,1,1,2,1,1,2,2,2,2,2,1,1,2,2,2,3,3,3,2],
 fen:[2,1,1,1,1,2,2,2,1,1,1,1,1,2,1,2,1,2,1,2,2,2,2,2,3,3,2,2,2,2]}
 return core[k]?.[idx]||(q.prompt.length>180?3:q.prompt.length>110?2:1)
}
function pathPriority(t){return t.due&&t.due<=today()?0:t.errors&&t.correct<t.n?1:t.n?3:2}
function pathPick(k='',id='',except=''){
 const h=practiceHistory(historyList),{topics}=learningPath()
 const byId=new Map(topics.map(t=>[t.id,t]))
 const pool=practicePool(k?[k]:mine(),'all',h).filter(x=>!id||pathGroup(x.k,x.idx).id===id)
 const day=today(),dates=new Map(schedule().filter(x=>x.date>=day&&x.date<=coachPlus(day,7)).map(x=>[x.k,x.date]))
 const ranked=choiceMix(pool).map(x=>{
  const t=byId.get(pathGroup(x.k,x.idx).id),tag='TEST.'+x.k+'_'+x.idx
  const target=!t.n?1:t.correct/t.n<.5?1:t.correct/t.n<.8?2:3
  const rank=pathPriority(t)*12+(x.last?40:0)+(t.last?.includes(tag)?6:0)+Math.abs(pathLevel(x.k,x.idx)-target)*2+(dates.has(x.k)?0:4)
  return {...x,tag,rank}
 }).filter(x=>x.tag!==except).sort((a,b)=>a.rank-b.rank||(a.last?.stamp||0)-(b.last?.stamp||0))
 return orderedChoices(ranked.slice(0,5))
}
function startPath(id='',except=''){
 const group=learningPath().topics.find(t=>t.id===id)
 const q=pathPick(group?.k||'',id,except)
 if(!q.length){popup.innerHTML='<h2>Bu konu için uygun soru kalmadı</h2><p>Önce açık çalışmalarından birini bitir.</p>'+btn('stats','Çalışmalarım');popup.showModal();return}
 startPractice(q,4,0)
}
const pathReasons=['Konuyu hatırlayamadım','Soruyu yanlış okudum','İşlemde takıldım','Süre yetmedi','Emin değilim']
function pathReflection(t,i){
 const x=t.q[i],k=questionCourse(t,i),topic=isChoice(t)?pathGroup(k,x.idx):null
 const duration=t.activeMs?.[i]||0
 const when=duration?'<small>Bu soruda yaklaşık '+Math.max(1,Math.round(duration/1000))+' saniye geçirdin.</small>':''
 if(t.marks[i].every(Boolean))return when
 return `<section class="pathReflection">${when}<label>Nerede zorlandın?<select data-reason="${i}"><option value="">Seçebilirsin</option>${pathReasons.map((v,n)=>`<option value="${n}" ${t.reflections?.[i]===n?'selected':''}>${v}</option>`).join('')}</select></label><p role="status">${pathAdvice(t.reflections?.[i])}</p>
 <div class="row">${topic?btn('pathTry:'+i,'Aynı konudan farklı sorular'):''}${topic?.lab?btn(topic.lab==='moon'?'lab:4':'labPlus:'+topic.lab,'Deneyle keşfet'):''}${btn('tutor:'+i,'Birlikte çöz')}</div></section>`
}
function pathAdvice(n){return ['Kısa konu notunu oku, ardından kendi cümlenle açıkla.','Soruda istenenin altını çiz. Olumsuz sözcüklere dikkat et.','İşlemi bir de tersinden kontrol et.','Önce kolay gelenleri çöz, işaretlediğin sorulara geri dön.','İpucu alıp benzer bir soruyla yeniden dene.'][n]||''}
main.addEventListener('change',e=>{
 if(page!=='result'||!e.target.matches('[data-reason]'))return
 const i=Number(e.target.dataset.reason),n=e.target.value
 current.reflections??={}
 if(n==='')delete current.reflections[i];else current.reflections[i]=Number(n)
 e.target.closest('section').querySelector('[role=status]').textContent=pathAdvice(n)
 save()
})
// Time only a visible question. Activity must resume after 90 seconds of inactivity.
let pathClock=null,pathLastUse=0
function pathTick(){
 if(!pathClock)return
 const now=Date.now(),{t,i,at}=pathClock
 const delta=Math.max(0,Math.min(now,pathLastUse+90000)-at)
 if(delta){
  t.activeMs??={}
  t.activeMs[i]=(t.activeMs[i]||0)+delta
 }
 pathClock.at=now
}
function pathWatch(view){
 pathTick()
 pathClock=null
 if(view==='exam'&&current?.status==='exam'&&!document.hidden){
  pathLastUse=Date.now()
  pathClock={at:pathLastUse,t:current,i:current.i}
 }
}
for(const type of ['pointerdown','keydown','input'])document.addEventListener(type,()=>{pathTick();pathLastUse=Date.now()},{capture:true,passive:true})
function pathPause(){
 pathWatch('')
 if(page!=='exam'||!current?.activeMs)return
 // A different tab may already have saved new answers or replaced this profile.
 // Patch only the timing field of this exact attempt, never the whole saved history.
 try{
  const records=JSON.parse(localStorage.getItem(key)||'[]')
  const old=records.find(t=>t.id===current.id&&t.status==='exam')
  if(!old)return
  if(Object.entries(old.activeMs||{}).some(([i,v])=>v>(current.activeMs[i]||0)))return
  old.activeMs=current.activeMs
  localStorage.setItem(key,JSON.stringify(records))
 }catch{warn()}
}
document.addEventListener('visibilitychange',()=>document.hidden?pathPause():pathWatch(page))
window.addEventListener('pagehide',pathPause)
window.addEventListener('pageshow',()=>pathWatch(page))


function pathHub(subject='mat'){
 const k=keys.includes(subject)?subject:'mat'
 const {topics}=learningPath(),active=topics.filter(t=>t.k===k).sort((a,b)=>pathPriority(a)-pathPriority(b))
 const outcomes=new Map()
 for(const set of tables[k]||[])for(const code of set)if(bank[code])outcomes.set(code,{n:0,right:0})
 const used=new Set()
 for(const t of historyList.filter(t=>t.k===k&&t.status==='done'&&!isChoice(t)).sort((a,b)=>b.id-a.id))t.q.forEach((x,i)=>{
  if(used.has(tagOf(x))||!outcomes.has(x.code))return
  used.add(tagOf(x))
  const o=outcomes.get(x.code);o.n++;if(t.marks[i].every(Boolean))o.right++
 })
 const due=topics.filter(t=>t.due&&t.due<=today()&&mine().includes(t.k))
 const nav=[['labPlus','Fen deneyleri','flask'],['mathDesk','Matematik masası','write'],['adventure','Oyun dünyası','star'],['tutor','Çalışma arkadaşım','ideas'],['year','Yıl boyunca','calendar']]
 const items=active.map(t=>{
  const status=!t.n?'İlk adım':t.due&&t.due<=today()?'Tekrar zamanı':t.due?'Sonraki tekrar · '+dateText(t.due):t.correct===t.n?'Doğru ilerliyorsun':'Çalışmaya devam'
  return `<li class="${t.due?'repeat':t.n?'practised':''}"><div><b>${t.title}</b><small>${status}${t.n?' · '+t.n+' farklı soruda '+t.correct+' doğru':''}</small>
  ${t.n?`<progress aria-label="Son doğru yanıt oranı" value="${t.correct}" max="${t.n}"></progress>`:''}</div>${btn('pathStart:'+t.id,'Çalış','btn')}</li>`
 }).join('')
 show('path',`<div class="narrow pathHub">${btn('home',icon('back')+'Ana sayfa','link')}
 ${pageHeading('compass','Öğrenme haritam',due.length?shortName(due[0].k)+' için tekrar zamanı.':'Bir ders seç veya sana uygun bir turla başla.',btn('pathStart','Bana bir tur hazırla','primary'))}
 <section class="panel"><div class="row spread"><h2>Ders yolum</h2><select id="pathCourse" aria-label="Harita dersi">${keys.map(c=>`<option value="${c}" ${c===k?'selected':''}>${courseName(c)}</option>`).join('')}</select></div>
 <ol class="pathTrail">${items}</ol>
 <details><summary>Sorular nasıl seçiliyor?</summary><p>Önce yeni sorulara, yaklaşan sınavlara ve takıldığın konulara bakarım. Doğru yanıtların arttıkça daha çok adım gerektiren sorular seçerim. Seviye, soru türüne veya metin uzunluğuna göre tahmin edilir.</p><p>Bir konuyu kaçırırsan 1 gün sonra tekrar öneririm. Farklı soruları doğru çözdükçe arayı 3 ve 7 güne çıkarırım. Boş ve yanlış sorular ayrı ayrı sayılır.</p></details>
 ${outcomes.size?`<details><summary>Yazılı kazanımlarım</summary>${[...outcomes].map(([code,o])=>`<div class="pathTopic"><b>${coachTitle(code)}</b><small>${code} · ${o.n?o.right+' / '+o.n+' tam yanıt':'Henüz çalışmadın'}</small>${btn('choose:'+k,'Yazılıya git','link')}</div>`).join('')}</details>`:''}
 <div class="row">${btn('week','Haftamı planla','link')}${btn('coach','Kişisel çalışmam','link')}</div></section>
 <h2>Şimdi ne yapalım?</h2><div class="pathExplore">${nav.map(([act,title,role])=>btn(act,clubPortrait(role)+'<span>'+title+'</span>'+icon('arrow'),'pathLink')).join('')}</div></div>`)
 $('#pathCourse').onchange=e=>pathHub(e.target.value)
}
function pathDoor(){
 return btn('path',clubPortrait('compass')+'<span><b>Öğrenme haritam</b><small>Deney, oyun ve sana özel çalışmalar</small></span>'+icon('arrow'),'pathDoor')
}
