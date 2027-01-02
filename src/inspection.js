// Public, read-only teaching material. Never create an attempt while previewing.
function openTestPage(){
 const query=new URLSearchParams(location.search)
 const view=query.get('sayfa'),k=query.get('ders')
 if(view==='bugun')studyDay()
 else if(view==='hazine')gameHub(Number(query.get('senaryo')),false,true)
 else if(view==='us')scienceBase(Number(query.get('senaryo')))
 else if(view==='liman')mathPort(Number(query.get('senaryo')))
 else if(view==='tahta')studioMath()
 else if(view==='bahce')studioLab()
 else if(view==='adalar')studioPlay()
 else if(view==='seviye')studioQuiz(k)
 else if(view==='cevrimdisi')studioSafe()
 else if(view==='harita')pathHub(k)
 else if(view==='deneyler')labPlus(query.get('deney')||'')
 else if(view==='matematik')mathDesk(query.get('konu')||'kesir')
 else if(view==='oyunlar')adventure()
 else if(view==='arkadas')tutorView(null,keys.includes(k)?k:'mat')
 else if(view==='yil')yearStudy(k,Number(query.get('sinif')))
 else if(view==='calisma')practiceBuilder(keys.includes(k)?k:'')
 else if(view==='karne'){if(familyDevice&&!familyDevice.writer)guardianView();else stats()}
 else if(view==='inceleme')inspectionView(keys.includes(k)?k:'')
 else if(view==='testler'){
  if(keys.includes(k)){duration=0;choiceHub(k)}
  else choiceCatalog()
 }else return false
 return true
}
function testInventory(){
 const seen=new Set()
 return keys.map(k=>{
  const items=choiceBank[k]||[]
  const ok=items.filter(({name,prompt,options,why})=>{
   const norm=s=>s.normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase()
   const unique=!seen.has(norm(prompt))
   seen.add(norm(prompt))
   return unique&&name.trim()&&prompt.trim()&&why.trim()&&options.length===4&&options.every(x=>x.trim())&&new Set(options.map(norm)).size===4
  }).length
  return {k,n:items.length,ok,options:sum(items.map(q=>q.options.length))}
 })
}
function inspectionView(selected=''){
 const rows=testInventory(),valid=rows.every(row=>row.n>0&&row.ok===row.n)
 const changes=[
  ['Alan bilgisi','Fen Bilimleri · Kütle ve ağırlık','“20 N korunur” ifadesi ağırlığın değişmediği izlenimini veriyordu.','Kütle sabit kalır. Ay’daki çekim Dünya’dakinin altıda biri alındığında ağırlık 120 N’dan 20 N’a düşer.'],
  ['Ölçme ve değerlendirme','Kur’an-ı Kerim · Harfleri ayırt etme','Türkçe ve Arapça yazı yönleri farklı olduğu için “ikinci kart” ifadesi belirsizdi.','Kartlar te (ت) ve se (ث) adlarıyla belirtildi. Öğrenci iki harfin üzerindeki noktaları karşılaştırıyor.'],
  ['Görsel tasarım','Matematik · Alan','Kareli panonun görsel açıklaması yalnızca koyu bloklardan söz ediyordu.','Yeşil kareler tarandı. Görsel açıklamasında yeşil ve mavi bölgeler ile konumları açıklandı.'],
  ['Dil','İngilizce · Fiil seçimi','Altı fiilin her birini bir kere kullanmak ve birini dışarıda bırakmak aynı anda isteniyordu.','Yönerge beş fiil seçip her birini bir kez doğru biçimde kullanmayı istiyor.'],
  ['Öğretmen bakışı','İngilizce · Günlük rutinler','Leo’nun pazar günleri tenis oynadığı söyleniyor, öğrenciden bu soruya olumsuz yanıt vermesi bekleniyordu.','Metin Leo’nun yalnızca cumartesileri tenis oynadığını belirtiyor. Öğrenci pazar günüyle ilgili soruyu metne göre yanıtlayabiliyor.']
 ]
 show('testHub',`<section class="narrow inspect">
 <div class="row spread">${btn('testList',icon('back')+'Testler','link')}${btn('parent','Veli paneli','link')}</div>
 ${pageHeading('ideas','Soru inceleme raporu','Bir ders seçerek soruları ve çözümleri sınav kaydı oluşturmadan inceleyebilirsiniz.')}
 <p id="formatStatus" role="status" class="${valid?'':'checkNeeded'}">${valid?'Biçim kontrolünde eksik bulunmadı.':'Kontrol gereken dersler aşağıda işaretlendi.'}</p>
 <details class="panel"><summary>Hangi kontroller yapıldı?</summary>
 <p>Otomatik kontrol, soru metninin tekrarlanıp tekrarlanmadığına, seçeneklerin farklı olmasına, cevap anahtarına ve açıklamaya bakar. Bu kontrol tek başına bilimsel doğruluğu göstermez.</p>
 <p>Yapay zekâ desteğiyle seçilen örneklerde dil, görsel etiketler ve soru ile cevap uyumu incelendi. Bu çalışma insan uzman veya MEB onayı içermez.</p></details>
 <details class="panel examples"><summary>Düzeltme örnekleri</summary>
 ${changes.map(([role,title,old,now])=>`<article><small>${role}</small><h3>${title}</h3><p><b>Önce</b> ${old}</p><p><b>Sonra</b> ${now}</p></article>`).join('')}</details>
 <h2>Derslere göre kontrol</h2>

 <label class="inspectLabel">Ders ara<input type="search" id="reviewSearch" placeholder="Örneğin Fen Bilimleri"></label>
 <div id="inspectionRows">${rows.map(({k,n,ok})=>`<details class="panel reviewCourse" data-course="${k}"><summary>${courseName(k)}<small>${!n||ok!==n?'Kontrol gerekli':'Soruları ve çözümleri aç'}</small></summary><div class="sample"></div></details>`).join('')}</div>
 <p id="reviewEmpty" hidden>Bu adla eşleşen ders bulunamadı.</p>
 ${btn('testList','Testlere git'+icon('arrow'),'primary')}</section>`)
 const entries=[...main.querySelectorAll('.reviewCourse')]
 for(const el of entries){
  const k=el.dataset.course
  el.ontoggle=()=>{
   const box=el.querySelector('.sample')
   if(!el.open||box.childElementCount)return
   const questions=choiceBank[k].map((_,idx)=>{
    const q=choiceQuestion({code:'TEST.'+k,idx,edition:2,order:['2013','3120','0321','1302'][idx%4]})
    return `<article class="sampleQuestion"><h3>${idx+1}. ${q.name}</h3><div lang="${k==='eng'?'en':k==='de'?'de':'tr'}">${q.text}${stimulus(q.fig)}</div><details><summary>Cevap ve açıklama</summary>${choiceSolution(q)}</details></article>`
   })
   box.innerHTML=btn('testHub:'+k,'Testi aç'+icon('arrow'),'btn')+questions.join('')
   box.querySelectorAll('.stim svg.diagram,.stim img').forEach(node=>node.setAttribute('tabindex','0'))
  }
  if(k===selected){el.open=true;el.scrollIntoView({block:'start'})}
 }
 const search=$('#reviewSearch')
 search.oninput=()=>{
  const normalize=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')
  const needle=normalize(search.value.trim())
  for(const el of entries)el.hidden=!normalize(courseName(el.dataset.course)).includes(needle)
  $('#reviewEmpty').hidden=entries.some(el=>!el.hidden)
 }
}
