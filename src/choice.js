// Keep the selected permutation in the saved question. Keys of existing attempts never move.
const choiceForm=11, choiceBank=Object.create(null),choiceLetters='ABCD'
forms[choiceForm]='Dört seçenekli test'
{
 let k
 for(const raw of choiceSource.split('\n')){
  const line=raw.trim()
  if(!line)continue
  if(line.startsWith('# ')){
   k=line.slice(2).trim()
   if(!keys.includes(k)||choiceBank[k])throw Error('Test dersi '+k)
   choiceBank[k]=[]
   continue
  }
  const [name,prompt,answer,b,c,d,why,...other]=line.split('|').map(x=>x.trim())
  const options=[answer,b,c,d]
  if(!k||other.length||![name,prompt,...options,why].every(Boolean)||new Set(options).size!==4)throw Error('Test sorusu '+k+' '+name)
  choiceBank[k].push({name,prompt,options,why})
 }
}
const isChoice=t=>t.f===choiceForm
const choiceLabel=t=>(t.homework?'Veli ödevi · ':t.retry?'Tekrar · ':'')+(t.s===0?'Test':t.s===1?'Mini test 1':t.s===2?'Mini test 2':t.s===3?'Günün 5 Sorusu':'Özel test')+' · '+t.q.length+' soru'
function choiceMix(list){
 for(let j=list.length-1;j>0;j--){
  const k=Math.floor(Math.random()*(j+1))
  ;[list[k],list[j]]=[list[j],list[k]]
 }
 return list
}
function choiceRefs(k,s){
 const count=s?5:10
 const pool=practicePool([k],'all',practiceHistory(historyList))
 return pool.length<count?[]:pickPractice(pool,count)
}
function choiceProgress(k,h){
 const total=choiceBank[k].length,available=practicePool([k],'all',h)
 const fresh=available.filter(q=>!q.last).length,busy=total-available.length
 const seen=choiceBank[k].filter((_,idx)=>h.seen.has(tagOf({code:'TEST.'+k,idx}))).length
 return {total,fresh,busy,seen,label:busy?'Yarım çalışman var':!seen?'Teste başla':fresh?fresh+' yeni soru kaldı':'Yeniden çalış'}
}
function orderedChoices(selected){
 const offsets=choiceMix([0,1,2,3])
 const positions=choiceMix(selected.map((_,i)=>offsets[i%4]))
 return selected.map(({k,idx},j)=>{
  const order=choiceMix([1,2,3])
  order.splice(positions[j],0,0)
  return {code:'TEST.'+k,idx,order:order.join(''),...(reviewedChoices.has(k+'_'+idx)?{edition:3}:priorOptions[k+'_'+idx]?{edition:2}:{})}
 })
}
function validChoiceRef(x,k){
 return x.code==='TEST.'+k&&Number.isInteger(x.idx)&&!!choiceBank[k]?.[x.idx]&&
  (x.edition==null||x.edition===2||x.edition===3)&&typeof x.order==='string'&&x.order.split('').sort().join('')==='0123'
}
function choiceQuestion(ref){
 const {code,idx,order}=ref,k=code.slice(5)
 if(!validChoiceRef(ref,k))throw Error('Geçersiz test kaydı')
 const id=k+'_'+idx,current=choiceBank[k][idx]
 const saved=ref.edition===3?current:reviewedChoices.get(id)||current
 const {name,prompt}=saved
 const options=ref.edition==null&&priorOptions[id]||saved.options
 const why=options===current.options?current.why:saved.why
 const choices=order.split('').map((v,j)=>choiceLetters[j]+') '+options[Number(v)])
 const correct=order.indexOf('0')
 const promptHtml=escapeHtml(prompt).replace(/[\u0600-\u06ff]+/gu,v=>'<bdi lang="ar" dir="rtl">'+v+'</bdi>')
 const text=promptHtml+'<div class="mcPaper">'+choices.map(s=>'<div>'+escapeHtml(s)+'</div>').join('')+'</div>'
 return {code,idx,name:escapeHtml(name),prompt:promptHtml,text,choices,correct,keys:[escapeHtml(choices[correct])],why:escapeHtml(why),fig:choiceVisual(k,idx,prompt)}
}
function choiceVisual(k,idx,prompt){
 const id='pick_'+k+idx
 if(figs[id])return id
 let s=sceneFor(k,idx)
 if(k==='fen'&&idx===4&&prompt.includes('40 N')&&prompt.includes('6 aralık'))s=scaleDiagram(40,10,6)
 if(k==='mat'&&idx===1&&prompt.includes('düzgün altıgen')){
  const pts=Array.from({length:6},(_,j)=>{
   const a=j*Math.PI/3
   return [145+64*Math.cos(a),77+64*Math.sin(a),18*Math.cos(a),5+18*Math.sin(a)]
  })
  s=pins(pts,true,'Düzgün altıgenin köşeleri sırayla A, B, C, D, E ve F.')
 }
 if(k==='mat'&&idx===8&&prompt.includes('6 satır')&&prompt.includes('9 sütun')&&prompt.includes('8'))s=grid(9,6,'tiles').replaceAll('fill="white"','fill="#bedff9"').replace('koyu bloklar var.', 'yeşil taralı bloklar var. Diğer kareler mavi.')
 if(k==='eng'&&idx===4&&prompt.includes('art at 10.15'))s='<div class="mcSchedule">'+['09.00|Science','10.15|Art','11.30|Maths','12.45|Music'].map(v=>'<div>'+v.split('|').join('<br>')+'</div>').join('')+'</div>'
 if(!s)return ''
 figs[id]='<div class="mcPicture">'+s+'</div>'
 return id
}
function choiceEntry(k){
 if(!choiceBank[k]?.length)return ''
 const currentSet=historyList.find(t=>t.k===k&&isChoice(t)&&!isPractice(t)&&t.status==='exam'&&!t.retry)
 return btn('testHub:'+k,'<span class="activityArt" aria-hidden="true"></span><span><b>Dört seçenekli test</b><small>'+ (currentSet?'Yarım kalan testine devam et':'Mini test veya tam test seç')+'</small></span>'+icon('arrow'),'familyEntry mcEntry')
}
function choiceCatalog(){
 const h=practiceHistory(historyList)
 show('testHub',`<section class="narrow"><div class="row spread">${btn('catalog',icon('back')+'Derslerim','link')}<small>5. sınıf</small></div>
 ${pageHeading('check','Dört seçenekli testler','Mini testte 5, tam testte 10 soru var. Önce yeni sorular gelir.')}
 ${practiceCard()}
 <div class="testPicker"><h2>Ders seç</h2><input type="search" id="findTest" aria-label="Testler içinde ders ara" placeholder="Ders ara…"></div>
 <p id="noTest" role="status" hidden>Bu adla bir ders bulamadım. Daha kısa bir ad dene.</p>
 <div class="mcList">${keys.filter(k=>choiceBank[k]?.length).map(k=>{
  const last=historyList.find(t=>isChoice(t)&&!isPractice(t)&&t.k===k&&!t.retry&&t.status==='done')
  return btn('testHub:'+k,tile(k)+'<span><b>'+shortName(k)+'</b><small>'+choiceProgress(k,h).label+(last?'<br>Son puanın '+sum(grade(last))+'/100':'')+'</small></span>'+icon('arrow'),'familyEntry',`style="${theme(k)}" data-subject="${k}"`)
 }).join('')}</div>
 <div class="mcReportLink">${btn('inspection',icon('book')+'Soru inceleme raporu'+icon('arrow'))}</div></section>`)
 $('#findTest').oninput=e=>{
  const needle=courseSearchText(e.target.value.trim())
  for(const row of main.querySelectorAll('.mcList button')){
   const k=row.dataset.subject
   row.hidden=!courseSearchText(courseName(k)+' '+shortName(k)).includes(needle)
  }
  $('#noTest').hidden=!!main.querySelector('.mcList button:not([hidden])')
 }
}
function choiceHub(k){
 course=k
 const {total,seen,fresh,busy}=choiceProgress(k,practiceHistory(historyList))
 show('testHub',`<section class="narrow mcHub">${btn('choose:'+k,icon('back')+'Derse dön','link')}
 <div class="row title">${tile(k)}<h1>${shortName(k)}</h1></div>
 <section class="panel"><h2>Dört seçenekli test</h2>
 <p>Her soruda tek doğru cevap var. Testi bitirince puanını ve açıklamaları göreceksin. Yanlışların doğrularını götürmez.</p>
 <div class="mcPool">
 <b>${seen?'Gördüğün sorular · '+seen+' / '+total:'İlk testini seç'}</b>
 <progress value="${seen}" max="${total}" aria-label="Tamamlanan testlerde görülen sorular"></progress>
 <span>${fresh?seen?fresh+' yeni soru kaldı.':'İstersen sadece yeni soruları seçebilirsin.':seen===total?'Hepsini gördün!':'Kalan yeni sorular yarım testlerinde.'} ${busy?busy+' soru devam eden çalışmalara ayrıldı.':''}</span>
 ${fresh?btn('prFresh:'+k,'Sadece yeni sorularla çalış '+icon('arrow'),'link'):''}
 </div>
 <p class="small">Önce yeni sorular gelir. Sayı yetmezse testi en uzun süredir çözmediğin sorularla tamamlarız.</p>
 <div class="mcTimes" role="group" aria-label="Test süresi">${[0,10,15,20].map(n=>btn('testTime:'+n,n?n+' dk':'Süresiz','tab','aria-pressed="'+(duration===n)+'"')).join('')}</div>
 ${[0,1,2].map(s=>{
  const attempts=historyList.filter(t=>t.k===k&&isChoice(t)&&!t.retry&&t.s===s)
  const active=attempts.find(t=>t.status==='exam'),last=attempts.find(t=>t.status==='done')
  const description=active?active.answers.filter(Boolean).length+' / '+active.q.length+' yanıt · '+stamp(active.left):last?'Son puanın '+sum(grade(last))+' / 100':'Henüz çözmedin'
  return btn('testStart:'+s,'<span><b>'+['Tam test','Mini test 1','Mini test 2'][s]+' · '+(s?5:10)+' soru</b><small>'+description+'</small></span><strong>'+(active?'Devam et':last?'Yeni test':'Başla')+' →</strong>','taskRow mcStart')
 }).join('')}
 <p class="small">Ev çalışması · Açık uçlu yazılılardan ayrı bir alıştırmadır.</p></section>
 <div class="mcReportLink">${btn('testList','Tüm testler'+icon('arrow'),'link')}${btn('practice:'+k,'Kendi testini oluştur','link')}${btn('inspection:'+k,'Soruları önizle','link')}</div></section>`)
}
function startChoice(s){
 const active=historyList.find(t=>t.k===course&&isChoice(t)&&!t.retry&&t.s===s&&t.status==='exam')
 if(active){current=active;openCurrent();return}
 const refs=choiceRefs(course,s)
 if(!refs.length){
  popup.innerHTML='<h2>Yarım kalan bir testi tamamla</h2><p>Devam eden çalışmalarındaki soruları ayırdık. Bu test için yeterli soru kalmadı.</p>'+btn('stats','Çalışmalarımı aç','primary')+btn('close','Geri dön','link')
  popup.showModal()
  return
 }
 scenario=s;form=choiceForm
 begin(refs,false,s!==0)
}
function choiceButtons(t,i,q,compact=false){
 return `<div class="mcAnswers${compact?' mcCompact':''}" role="group" aria-label="Seçenekler">
 ${q.choices.map((v,j)=>btn('pick:'+j,'<b>'+choiceLetters[j]+'</b>'+(compact?'':'<span>'+escapeHtml(v.slice(3))+'</span>'),'mcOption','aria-pressed="'+(t.answers[i]===v)+'" aria-label="'+escapeHtml(v)+'"')).join('')}
 ${btn('unpick',compact?'Sil':'Seçimi kaldır','link mcUnpick',t.answers[i]?'':'disabled')}</div>`
}
function pickChoice(j){
 const t=current
 if(page!=='exam'||!isChoice(t)||t.status!=='exam')return
 const i=t.i,q=getQ(t.q[i])
 t.answers[i]=q.choices[j]||''
 const saved=save()
 main.querySelectorAll('.mcOption').forEach((el,z)=>el.setAttribute('aria-pressed',String(z===j)))
 $('.mcUnpick').disabled=j<0
 main.querySelectorAll('.step')[i]?.classList.toggle('filled',j>=0)
 if($('#mcProgress'))$('#mcProgress').textContent=t.answers.filter(Boolean).length+' / '+t.q.length+' yanıt'
 if($('#inkSaved')){
  $('#inkSaved').textContent=saved?'Kaydedildi':'Kayıt hatası'
  $('.inkPager select').options[i].textContent='Soru '+(i+1)+' / '+t.q.length+(t.flags[i]?' ⚑':'')+(t.answers[i]?' ✓':'')
 }
}
function choiceExam(t,i,q){
 const n=t.q.length,k=questionCourse(t,i)
 show('exam',`<div class="narrow mcExam">
 <div class="row spread topbar"><div><h2>${shortName(k)}</h2><small>${label(t)}</small></div><div class="row timer">${icon('clock')}<b id="timer">${stamp(t.left)}</b></div></div>
 <div class="mcTrack" aria-hidden="true"><i style="width:${100*(i+1)/n}%"></i></div>
 <div class="row steps">${t.q.map((x,j)=>btn('go:'+j,(j+1)+(t.flags[j]?' ⚑':''),'step '+(j===i?'this':t.answers[j]?'filled':''),'aria-label="Soru '+(j+1)+'"')).join('')}</div>
 <section class="panel"><div class="row spread"><b>Soru ${i+1} / ${n}</b>${btn('flag',icon('flag')+(t.flags[i]?'İşaretli':'İşaretle'),'link '+(t.flags[i]?'marked':''))}</div>
 <div lang="${k==='eng'?'en':k==='de'?'de':'tr'}"><p class="mcPrompt">${q.prompt}</p>${stimulus(q.fig)}${choiceButtons(t,i,q)}</div>${isPractice(t)&&!t.homework&&t.left===null?tutorHelp(t,i):''}
 <div class="row spread mcLine">${btn('handMode',inkIcon('pen')+'Kalemle çöz','btn inkStart')}<small id="mcProgress" aria-live="polite">${t.answers.filter(Boolean).length} / ${n} yanıt</small></div>
 <div class="row spread actions">${btn('go:'+(i-1),icon('back')+'Önceki','btn',i===0?'disabled':'')}${i<n-1?btn('go:'+(i+1),'Sonraki'+icon('arrow'),'primary'):btn('finish',(t.homework?'Ödevi teslim et':'Testi bitir')+icon('check'),'primary')}</div></section>
 <div class="row spread actions">${btn('home',icon('pause')+'Kaydet ve çık','link')}${i<n-1?btn('finish',t.homework?'Ödevi teslim et':'Testi bitir','link'):''}</div></div>`)
}
function finishChoice(){
 const t=current
 t.marks=t.q.map((ref,i)=>{
  const q=getQ(ref)
  return [t.answers[i]===q.choices[q.correct]]
 })
 t.status='done';t.gradedAt=Date.now()
 save();examEnded(t);result()
}
function choiceBreakdown(t){
 const right=t.marks.filter(m=>m[0]).length,empty=t.answers.filter(x=>!x).length
 return `<div class="mcCounts"><b>${right} doğru</b><b>${t.q.length-right-empty} yanlış</b><b>${empty} boş</b></div>`
}
function choiceSolution(q){
 return `<div class="mcSolution"><b>Doğru cevap · ${q.keys[0]}</b><p>${q.why}</p></div>`
}
