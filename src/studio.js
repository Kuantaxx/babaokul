// Use the latest graded answer for each item. Do not infer the cause of an error
// from duration or a distractor. Reasons come from the student's own reflections.
function studyEvidence(exams,filter='',since=''){
 const recent=new Map(),reasons=pathReasons.map(()=>0),topics=new Map()
 for(const t of exams.filter(t=>t.status==='done').sort((a,b)=>(a.gradedAt||a.id)-(b.gradedAt||b.id))){
  if(since&&coachDay(t.gradedAt||t.id)<since)continue
  t.q.forEach((ref,i)=>{
   const k=questionCourse(t,i)
   if(filter&&k!==filter)return
   const group=isChoice(t)?pathGroup(k,ref.idx):{id:ref.code,title:getQ(ref).name}
   const correct=t.marks[i].every(Boolean)
   const tag=tagOf(ref)
   recent.set(tag,{k,group,correct,t,i,flag:t.flags?.[i],recovered:correct&&(recent.get(tag)?.recovered||recent.get(tag)?.correct===false)})
  })
 }
 const items=[...recent.values()]
 for(const v of items){
  const {k,group,correct,t,i}=v
  const g=topics.get(group.id)||{k,title:group.title,n:0,good:0}
  g.n++;g.good+=Number(correct)
  topics.set(group.id,g)
  const cause=t.reflections?.[i]
  if(!correct&&Number.isInteger(cause)&&pathReasons[cause])reasons[cause]++
 }
 const missed=items.filter(v=>!v.correct).reverse(),flagged=items.filter(v=>v.flag)
 const focus=reasons.indexOf(Math.max(...reasons))
 return {items,missed,flagged,reasons,focus,recovered:items.filter(v=>v.recovered).length,topics:[...topics.values()].sort((a,b)=>a.good/a.n-b.good/b.n)}
}
function studySummary(exams,k='',parent=false){
 const {items,missed,flagged,reasons,focus,recovered,topics}=studyEvidence(exams,k)
 const correct=items.length-missed.length
 return `<div class="studySummary"><h3>${parent?'Çalışma özeti':'Neleri öğrendim?'}</h3>${!items.length?'<p>Puanlanan ilk çalışmadan sonra konu sonuçları burada görünecek.</p>':`<p>Her sorunun son sonucuna göre ${items.length} sorudan ${correct} tanesi tam doğru. ${recovered} soru tekrar çözülerek düzeltilmiş.</p>
 <div class="studyBars">${topics.map(t=>`<div><b>${shortName(t.k)} · ${t.title}</b><progress max="${t.n}" value="${t.good}" aria-label="${escapeHtml(t.title)}"></progress> ${t.good}/${t.n}</div>`).join('')}</div>
 <h3>${parent?'Öğrencinin işaretlediği nedenler':'Nerede zorlandım?'}</h3>
 ${reasons[focus]?reasons.map((v,i)=>v?'<p>'+pathReasons[i]+' · '+v+'</p>':'').join('')+'<b>'+pathAdvice(focus)+'</b>':'<p>Sonuç ekranında zorlandığın sorunun nedenini seçebilirsin.</p>'}
 <p><b>Hazırlık durumu</b> · ${items.length<5?'Karar vermek için birkaç soru daha çöz.':missed.length?'Önce '+topics[0].title+' konusundan bir örnek dene.':'Çözdüğün sorular tamam. Yeni bir soruyla kendini dene.'} Bu özet çözülen sorulara dayanır.</p>
 <p>${flagged.length} işaretli soru var. Bunlardan ${flagged.filter(v=>v.correct).length} tanesi doğru.</p>
 ${parent?'':missed.concat(flagged.filter(v=>v.correct)).slice(0,5).map(v=>btn('studyReview:'+v.i,shortName(v.k)+' · '+getQ(v.t.q[v.i]).name+' ↗','link','data-exam="'+v.t.id+'"')).join('')}`}</div>`
}
const studyActions=[
 ['studio','Bugünkü dersim','calendar'],['studioMath','Matematik tahtam','write'],['tutor','Özel öğretmenim','ideas'],['studioLab','Deney bahçesi','flask'],['studioPlay','Oyun adaları','star'],['studioQuiz','Seviyeme göre test','compass'],['studioSafe','Çevrimdışı ve yedekler','plant']
]
function studyDoor(){
 return btn('studio',clubPortrait('calendar')+'<span>Bugünkü dersim<small>Günlük görevler, konu haritam ve yeni etkinlikler</small></span>'+icon('arrow'),'pathDoor')
}
function studioShell(title,description,html,id='studio'){
 show('workshop',`<section class="narrow pathHub studio" id="${id}"><div class="row spread">${id==='studio'?btn('home',icon('back')+'Ana sayfa','link'):btn('studio',icon('back')+'Bugünkü dersim','link')}${btn('studioSafe','Yedekler','link')}</div>${pageHeading('ideas',title,description)}${html}</section>`)
}
function studyPlan(){
 const day=today(),next=schedule().filter(x=>x.date>=day&&x.date<=coachPlus(day,7))
 const e=studyEvidence(historyList)
 const focus=next[0]?.k||e.missed[0]?.k||mine()[new Date(day).getUTCDate()%mine().length]||'mat'
 const reason=e.reasons[e.focus]?e.focus:-1
 const f=e.missed.find(v=>v.k==='fen')
 const lab=f&&isChoice(f.t)?pathGroup('fen',f.t.q[f.i].idx).lab:null
 const tasks=[
  [e.missed.length?'Zorlandığım soruya dön':'Kısa bir ısınma',5,e.missed.length?'studyWeak':'quick:'+focus],
  [shortName(focus)+' · '+(reason===2&&focus==='mat'?'İşlem çalışması':'Özel ders'),10,reason===2&&focus==='mat'?'studioMath':'studyTutor:'+focus],
  ['Tahmin et ve dene',8,lab?(lab==='moon'?'lab:4':'labPlus:'+lab):'studioLab'],
  [focus==='mat'?'Matematik limanı':focus==='fen'?'Bilim üssü':'Oyun molası',5,focus==='mat'?'mathPort':focus==='fen'?'scienceBase':'studioPlay'],
  ['Bugün ne öğrendim?',5,'studioQuiz:'+focus]
 ]
 return {day,focus,tasks,next,reason}
}
function studyDay(){
 const {day,focus,tasks,next,reason}=studyPlan()
 if(ui.lessonDay?.date!==day)ui.lessonDay={date:day,done:{},note:'',minutes:33}
 const d=ui.lessonDay
 const list=d.minutes===15?[0,1,4]:[0,1,2,3,4]
 const count=list.filter(i=>d.done[i]).length
 const headline=next.length?dateText(next[0].date)+' · '+shortName(focus)+' yazılısı yaklaşıyor.':shortName(focus)+' ile başlayalım.'
 studioShell('Bugünkü dersim',headline,`<section class="panel">
 <div class="row spread"><b>${count===list.length?'Günlük hedefin tamam!':count+' / '+list.length+' görev'}</b><label>Bugün <select id="studyLength">${[15,33].map(n=>'<option '+(d.minutes===n?'selected':'')+' value="'+n+'">'+n+' dakika</option>').join('')}</select></label></div>
 <progress max="${list.length}" value="${count}" aria-label="Tamamlanan görevler"></progress>
 <p>${reason<0?'Çalışmayı bitirince yanındaki kutuyu işaretle.':pathAdvice(reason)}</p>
 ${list.map(i=>`<div class="studyStep">${btn(tasks[i][2],clubPortrait(['compass','ideas','flask','star','write'][i])+'<span>'+tasks[i][0]+'<small>'+(d.minutes===15?5:tasks[i][1])+' dakika</small></span>','pathLink')}<label><input type="checkbox" data-daily="${i}" aria-label="${tasks[i][0]} tamamlandı" ${d.done[i]?'checked':''}></label></div>`).join('')}
 <label>Bugünden aklımda kalan<textarea id="studyNote" rows="2" maxlength="400">${escapeHtml(d.note||'')}</textarea></label></section>
 ${familyAgendaCard()}
 <section class="panel">${studySummary(historyList)}</section>
 <h2>Başka ne çalışabilirim?</h2><div class="pathExplore">${studyActions.slice(1).map(([a,t,r])=>btn(a,clubPortrait(r)+t,'pathLink')).join('')}</div>`)
 $('#studyLength').onchange=e=>{d.minutes=+e.target.value;persist();studyDay()}
 $('#studyNote').oninput=e=>{d.note=e.target.value;persist()}
 main.querySelectorAll('[data-daily]').forEach(el=>el.onchange=()=>{d.done[el.dataset.daily]=el.checked;persist();studyDay()})
}
// An adaptive practice set can replace only a future question that has never been opened.
function adaptiveNext(t){
 if(!t.adaptive||!isPractice(t)||t.homework||t.status!=='exam')return
 const i=t.i,plan=t.adaptive
 if(i<=plan.last||!Array.isArray(plan.pool))return
 const prior=t.q.slice(0,i)
 plan.last=i
 if(prior.some((_,j)=>!t.answers[j]))return
 const right=prior.map((r,j)=>{const q=getQ(r);return t.answers[j]===q.choices[q.correct]})
 plan.level=Math.min(3,Math.max(1,plan.level+(right.at(-1)?1:-1)))
 const picks=plan.pool.filter(x=>validChoiceRef(x,t.k)&&!t.q.some(q=>tagOf(q)===tagOf(x))&&!historyList.some(z=>z!==t&&z.status==='exam'&&z.q.some(q=>tagOf(q)===tagOf(x))))
 const best=[t.q[i],...picks].sort((a,b)=>Math.abs(pathLevel(t.k,a.idx)-plan.level)-Math.abs(pathLevel(t.k,b.idx)-plan.level))[0]
 t.q[i]=best
 save()
}
function studioQuiz(k='mat'){
 if(!keys.includes(k))k='mat'
 studioShell('Seviyeme göre test','İlk sorudan sonra doğru yanıtta bir üst, yanlışta bir alt düzeye geçeriz. Uygun soru yoksa en yakın düzeyi seçeriz.',`<section class="panel">
 <div class="pathForm"><label>Ders <select id="studyCourse">${keys.map(c=>`<option value="${c}" ${k===c?'selected':''}>${shortName(c)}</option>`).join('')}</select></label>
 <label>İlk seviye <select id="studyLevel"><option value="0">Önerilen</option><option value="1">Kolay</option><option value="2">Orta</option><option value="3">Zor</option></select></label>
 <label>Süre <select id="studyMinutes"><option value="0">Süresiz</option><option value="10">10 dakika</option><option value="20">20 dakika</option></select></label></div>
 <p>Seviyeler soru uzunluğuna ve işlem sayısına göre yaklaşık belirlenir. Emin olmadığın soruları işaretleyebilirsin.</p>
 <button class="primary" id="beginAdaptive">Çalışmaya başla</button><p role="status" id="adaptiveMessage"></p></section>
 <section class="panel" id="quizEvidence">${studySummary(historyList,k)}</section>${studyPdfPanel()}`,'studioQuiz')
 $('#studyCourse').onchange=e=>studioQuiz(e.target.value)
 $('#beginAdaptive').onclick=()=>{
  const h=practiceHistory(historyList),pool=choiceMix(practicePool([k],'all',h))
  const {items,missed}=studyEvidence(historyList,k)
  const level=+$('#studyLevel').value||(!items.length?1:missed.length/items.length>.5?1:missed.length/items.length>.2?2:3)
  const refs=orderedChoices(pool.sort((a,b)=>Number(!!a.last)-Number(!!b.last)||Math.abs(pathLevel(k,a.idx)-level)-Math.abs(pathLevel(k,b.idx)-level)))
  if(!refs.length){$('#adaptiveMessage').textContent='Önce açık çalışmanı tamamla.';return}
  startPractice(refs.slice(0,5),4,+$('#studyMinutes').value)
  current.adaptive={level,last:0,pool:refs}
  save()
 }
 bindStudyPdf(k)
}
function studioReview(id,index){
 const found=historyList.find(t=>t.id===id&&t.status==='done')
 if(!found||!found.q[index])return
 current=found;result();tutorView(index)
}

// Rationale indices refer to the original bank order. Scrambling the options must
// never move a rationale to another answer.
const optionNotes={
 mat:[
  ['Eğri parça çokgen kenarı olamaz.','Altı kenar altıgen oluşturur.','Açık uçlar kapalı bir şekil oluşturmaz.'],
  ['C köşesi arada kaldığı için BD bir köşegendir.','B ve E komşu köşeler değildir.','A arada kalır. BF bir köşegendir.'],
  ['14, iki büyük yarıçapın toplamı. Üç kenarın hepsini kullan.','6 + 7 + 4 toplamını bir kez daha hesapla.','İki yarıçapı da birer kez toplamalısın.'],
  ['Ortadaki bölük 036. Bu, 36 bin demektir.','En soldaki 80 bölüğü seksen milyonu gösterir.','Son bölük 005, yani beştir.'],
  ['Bu değer binler basamağında beş birimlik fark olurdu.','Bu değer on binler basamağındaki beş birimlik farktır.','Bu değer milyonlar basamağındaki beş birimlik farktır.'],
  ['45, ayrılan kalemleri çıkarmadan yapılan paylaşımın sonucudur.','Ayrılan 48 kalemi toplamdan çıkar.','312 tüm sınıflara dağıtılacak miktar. Sekize bölmek gerekiyor.'],
  ['6 grup en fazla 108 kişi alır.','7 grupta 126 kişi olur, bir kişi dışarıda kalır.','9 gruba herkes sığar ama 8 grup da yeter. En azı soruluyor.'],
  ['43 cm bir uzun ve bir kısa kenarın toplamıdır.','İki uzun kenarın toplamını buldun. İkiye böl.','Çevreden bir kısa kenarı çıkarmak üç kenar bırakır.'],
  ['Satırlarla sütunları çarparak başla.','54 bütün panonun alanıdır.','Yeşil kareler zaten 54 karenin içindedir.'],
  ['3 × 9 = 27 m², 35 m² değerinden küçük.','4 × 8 = 32 m², 35 m² değerinden küçük.','2 × 10 = 20 m², 35 m² değerinden küçük.']
 ],
 fen:[
  ['Ters yönde dönerse yıldız hep Dünya’ya bakmaz.','İki turda, Dünya’ya bakan yüz değişir.','Hiç dönmezse modelin yıldızlı yüzü uzayda aynı yöne bakar.'],
  ['İlk dördün dolunaydan önce gelir.','Dolunaydan yeni aya yaklaşık iki hafta vardır.','Bir dolunaydan diğerine yaklaşık 29,5 gün geçer.'],
  ['Topun ışığa dönük yüzü aydınlanır.','Feneri kapatırsan top ışık üretmez.','Modelde ışık fenerden topa gider.'],
  ['En büyük küre Güneş olmalı.','Ay için Dünya’dan daha küçük küre gerekiyor.','Güneş en büyük, Ay en küçük küre olmalı.'],
  ['4 N yalnızca bir aralığın değeri.','16 N dört aralığın değeri.','Altı aralık için her biri 4 N olan altı adımı say.'],
  ['10 N ölçüm sınırı 14 N için yetersiz.','Her aralık 3 N. Daha küçük aralıklı uygun bir araç var.','Her aralık 5 N. Daha küçük aralıklı uygun bir araç var.'],
  ['Kütle aynı kalır, kilogram değerini altıya bölme.','Ay’da ağırlık altıda bire iner.','Kütle aynı kalır, ağırlık azalır.'],
  ['Hem yüzey hem blok değişmiş.','Yüzey aynı kalmış, hız değişmiş.','Yüzey aynı kalmış, blok değişmiş.'],
  ['İki hücrede de çekirdek bulunabilir.','İki hücrede de hücre zarı bulunur.','Her iki hücrede de mitokondri bulunur.'],
  ['Organ farklı dokulardan oluşabilir.','Sistem, birlikte çalışan organları içerir.','Organizma, bu örnekteki kas hücresi grubundan daha kapsamlıdır.']
 ]
}
function optionComparison(t,i,q){
 if(!isChoice(t)||t.marks[i][0]||!t.answers[i])return ''
 const k=questionCourse(t,i),ref=t.q[i],chosen=q.choices.indexOf(t.answers[i])
 if(chosen<0)return ''
 const why=optionNotes[k]?.[ref.idx]?.[+ref.order[chosen]-1]
 return `<div class="pathNote"><b>Seçtiğin ${choiceLetters[chosen]} şıkkını incele</b><p>${why||('“'+escapeHtml(q.choices[chosen].slice(3))+'” seçeneğini çözümdeki gerekçeyle karşılaştır. '+q.why)}</p></div>`
}
const studyLexicon={
 pay:'Kesir çizgisinin üstündeki sayıdır. Kaç eş parçayı ele aldığımızı gösterir.',payda:'Bir bütünün kaç eş parçaya ayrıldığını gösterir.',alan:'Bir yüzeyin kapladığı yerin ölçüsü.',çevre:'Bir düzlemsel şeklin dış sınırının uzunluğu.',köşegen:'Çokgenin komşu olmayan iki köşesini birleştiren doğru parçası.',açı:'Başlangıç noktaları aynı olan iki ışının oluşturduğu şekil.',kütle:'Madde miktarının ölçüsü. Birimi kilogram olabilir.',ağırlık:'Bir gök cisminin bir cisme uyguladığı çekim kuvveti. Birimi newtondur.',sürtünme:'Temas eden yüzeylerin birbirine göre kaymasına ya da kayma eğilimine karşı koyan kuvvet.',hücre:'Canlıların temel yapı ve görev birimi.',doku:'Benzer yapılardaki hücrelerin belirli görevler için oluşturduğu topluluk.',çekirdek:'Hücrenin kalıtsal bilgisinin büyük bölümünün bulunduğu yapı.',mitokondri:'Hücresel solunumla kullanılabilir enerji üretiminde görev alan organel.',kloroplast:'Fotosentezin gerçekleştiği organel.',gezegen:'Bir yıldızın çevresinde dolanan, kendi ışığını üretmeyen büyük gök cismi.',yörünge:'Bir cismin başka bir cismin çevresinde izlediği yol.',dinamometre:'Kuvvet ölçmek için kullanılan araç.',buharlaşma:'Sıvının yüzeyinden gaz hâline geçmesi.',kanıt:'Bir düşüncenin doğruluğunu destekleyen bilgi veya bulgu.',benzetme:'Bir varlığın bir özelliğini başka bir varlığa benzeterek anlatma.',miras:'Önceki kuşaklardan kalan maddi veya manevi değerler.',school:'Okul',book:'Kitap',water:'Su',schule:'Okul',buch:'Kitap',wasser:'Su'
}
document.addEventListener('selectionchange',()=>{
 const s=window.getSelection()
 let chip=$('#studyWord')
 if(!s?.rangeCount||s.isCollapsed||!main.contains(s.anchorNode)||['exam','parent','review'].includes(page)||popup.open){chip?.remove();return}
 const word=s.toString().trim().toLocaleLowerCase('tr')
 const entry=Object.keys(studyLexicon).find(w=>word===w||w.length>3&&word.startsWith(w)&&/^(ı|i|ü|u|ın|in|ün|un|de|da|ler|lar|leri|ları|si|sı|sü|su)$/.test(word.slice(w.length)))
 if(!entry){chip?.remove();return}
 if(!chip){
  chip=document.createElement('button')
  chip.id='studyWord';chip.className='primary'
  chip.onpointerdown=e=>e.preventDefault()
  document.body.append(chip)
 }
 chip.textContent='Sözcüğü açıkla · '+word
 chip.onclick=()=>{chip.remove();s.removeAllRanges();popup.innerHTML='<h2>'+entry+'</h2><p>'+studyLexicon[entry]+'</p>'+btn('close','Anladım');popup.showModal()}
})
