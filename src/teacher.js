// The conversation is deliberately scoped to one study view. It never enters profile backups.
let teacherCleanup
function mountTeacher(select,examRecord,index){
 const root=$('#teacher')
 root.innerHTML=`<div class="mentorIntro">${clubPortrait('ideas')}<div><b>${escapeHtml(catName())} ile adım adım</b><div id="mentorHello"></div></div></div>
 <div id="mentorLog" role="log" aria-label="Öğretmenle sohbet"></div>
 <div id="mentorActions" class="row"></div>
 <form id="mentorAsk"><textarea aria-label="Öğretmenime sorum" rows="2" maxlength="320" required></textarea>
 <div class="row spread"><button type="button" class="btn" id="mentorPen">${inkIcon('pen')}Kalemle yaz</button><button class="primary">Sor ${icon('arrow')}</button></div></form>
 <div hidden id="mentorPad"></div>
 <details id="mentorAI"><summary>Yapay zekâ desteği · Ayarlar</summary>
 <p>Yapay zekâ soruna göre ders kartlarından bir örnek, ipucu veya alıştırma seçer. Bir büyüğünle birlikte aç. Qwen3 ilk açılışta yaklaşık 650 MB indirir. Wi-Fi kullan. Tarayıcı modeli saklayabilir. Bazı tabletlerde bellek yetmeyebilir.</p>
 <p>Soruların ve sohbetin bu cihazda kalır. Kişisel bilgi yazma. Yapay zekâ yanılabilir, yanıtını ders notunla karşılaştır.</p>
 <button class="btn" id="mentorLoad">Modeli yükle ve aç</button></details>
 <small id="mentorState" role="status"></small>`
 const log=$('#mentorLog'),form=$('#mentorAsk'),input=form.querySelector('textarea'),actions=$('#mentorActions')
 const toggle=$('#mentorLoad'),state=$('#mentorState'),pad=$('#mentorPad')
 const weak=[...learningPath().seen.values()].filter(v=>!v.right).sort((a,b)=>b.misses-a.misses||b.t.id-a.t.id)
 let k,topic,example,card,used,history,worker,ready,busy,timer,turn=0
 function bubble(text,mine=false){
  const item=document.createElement('div')
  item.className=mine?'mentorMine':'mentorReply'
  item.textContent=text
  log.append(item)
  if(log.childElementCount>18)log.firstChild.remove()
  log.scrollTop=log.scrollHeight
  return item
 }
 function action(label,fn){
  const b=document.createElement('button')
  b.className='btn'
  b.textContent=label
  b.onclick=fn
  actions.append(b)
 }
 function stop(message='Ders kartlarıyla çalışıyorsun.'){
  clearTimeout(timer)
  worker?.terminate()
  worker=null
  ready=busy=false
  state.textContent=message
  toggle.textContent='Modeli yükle ve aç'
  form.querySelector('.primary').disabled=false
 }
 teacherCleanup=()=>stop()
 const failed=()=>stop('Model açılamadı veya yanıt veremedi. Ders kartlarıyla devam edebilirsin.')
 toggle.onclick=()=>{
  if(worker)return stop()
  if(location.protocol==='file:')return stop('Model için Yazılı Kulübü’nü site bağlantısından aç.')
  try{
   worker=new Worker('./teacher/worker.js',{type:'module'})
   toggle.textContent='İndirmeyi durdur'
   state.textContent='Yapay zekâ hazırlanıyor. Beklerken kartlarla çalışabilirsin.'
   worker.onerror=failed
   worker.onmessage=({data})=>{
    if(data.error)return failed()
    if(data.mb!=null){
     clearTimeout(timer)
     timer=setTimeout(failed,150000)
     state.textContent=data.mb>=617?'Model belleğe alınıyor…':'Model yükleniyor · '+data.mb+' / 618 MB'
     return
    }
    clearTimeout(timer)
    ready=true
    busy=false
    toggle.textContent='Yapay zekâyı kapat'
    state.textContent='Yapay zekâ açık · Yanıtları ders notunla kontrol et.'
    form.querySelector('.primary').disabled=false
    if(['A','B','C'].includes(data.action)){
     const step=nextStep(data.action)
     history.push({role:'assistant',content:step})
    }else if(data.skip)state.textContent='Öneri bulamadım. Aşağıdan bir çalışma seçebilirsin.'
   }
   timer=setTimeout(failed,150000)
   worker.postMessage({type:'load'})
  }catch{failed()}
 }
 function nextStep(action){
  const intro='Yapay zekâ · '
  const q=example&&choiceBank[k][example.idx]
  if(action==='B'){
   bubble(intro+'Şimdi sen dene.')
   practice()
   return 'Alıştırma'
  }
  if(action==='C'&&card?.[5]){
   const item=bubble(intro+'Şekli inceleyelim.')
   item.insertAdjacentHTML('beforeend','<div class="stim">'+card[5]()+'</div>')
   log.scrollTop=item.offsetTop
   return 'Şekil'
  }
  const reply=card?(action==='A'?card[4]:teacherChecks[card[2]]):
   action==='A'?q.why:pathGroup(k,example.idx).hint||'Önce sorudaki en önemli iki bilgiyi kendi sözlerinle yaz. Bu bilgiler hangi seçeneği destekliyor?'
  bubble(intro+reply)
  return reply
 }
 function suggest(){
  actions.replaceChildren()
  if(example||card){
   action('Sana anlatayım',()=>teachBack(card,example&&choiceBank[k][example.idx]))
   action('Bir ipucu',()=>bubble(teacherChecks[card?.[2]]||card?.[3]||pathGroup(k,example.idx).hint||'Sorunun son cümlesine bak. Hangi bilgiye ihtiyacın var?'))
   if(card?.[5])action('Şekille göster',()=>{
    const item=bubble('Şekli inceleyelim.')
    item.insertAdjacentHTML('beforeend','<div class="stim">'+card[5]()+'</div>')
    log.scrollTop=item.offsetTop
   })
   action('Örnekle anlat',()=>{
    const q=example&&choiceBank[k][example.idx]
    bubble(card?.[4]||q.prompt+'\n\n'+q.options[0]+' · '+q.why)
   })
  }
  action('Bana soru sor',practice)
  if(k==='mat')action('Tahtada çalış',studioMath)
  if(!example&&!card){
   const missed=weak.find(v=>v.topic.k===k)
   if(missed)action('Zorlandığım soruyu çalış',()=>teach(choiceBank[k][missed.t.q[missed.i].idx].name,missed.t.q[missed.i].idx))
   const ideas=k==='mat'?['Kesirler','Çevre nasıl bulunur?']:k==='fen'?['Ay’ın evreleri','Hücre zarı']:choiceBank[k].slice(0,2).map(x=>x.name)
   for(const idea of ideas)action(idea,()=>teach(idea))
  }
 }
 function practice(){
  if(card?.[2]==='Bir bütünü paylaş'){
   const n=5+turn++%6,a=n-2
   const item=bubble('Bir çikolatayı '+n+' eş parçaya ayırdın. '+a+' parçasını yedin. Yediğin kısmı gösteren kesir hangisi?')
   const result=document.createElement('p')
   result.role='status'
   for(const [i,value] of choiceMix([a+'/'+n,n+'/'+a,'2/'+n,a+'/2'].map((v,i)=>[i,v]))){
    const b=document.createElement('button')
    b.className='btn'
    b.textContent=value
    b.onclick=()=>{
     b.disabled=true
     if(!i)item.querySelectorAll('button').forEach(v=>v.disabled=true)
     result.textContent=i?'Yenilen parçaların sayısını üste, tüm parçaların sayısını alta yaz.':'Doğru! Pay '+a+', payda '+n+'.'
    }
    item.append(b)
   }
   item.append(result)
   log.scrollTop=item.offsetTop
   return
  }
  const refs=topic?tutorFind(k,topic).map(r=>r.idx):[]
  const pool=refs.length?refs:choiceMix(choiceBank[k].map((_,i)=>i))
  const idx=pool.find(i=>!used.has(i))??pool.find(i=>i!==example?.idx)??pool[0]
  used.add(idx)
  const ref=orderedChoices([{k,idx}])[0],q=getQ(ref)
  const item=bubble('')
  item.innerHTML=stimulus(q.fig)+'<p>'+q.prompt+'</p>'
  const tip=document.createElement('p')
  const buttons=q.choices.map((s,i)=>{
   const b=document.createElement('button')
   b.className='btn'
   b.textContent=s
   b.onclick=()=>{
    b.disabled=true
    if(i===q.correct){
     buttons.forEach(x=>x.disabled=true)
     tip.textContent='Doğru! '+choiceBank[k][idx].why
    }else tip.textContent='Tekrar dene. '+(pathGroup(k,idx).hint||'Diğer seçenekleri metindeki bilgilerle karşılaştır.')
   }
   item.append(b)
   return b
  })
  tip.role='status'
  item.append(tip)
  log.scrollTop=item.offsetTop
 }
 function teach(text,fixed){
  if(busy||!text)return
  bubble(text,true)
  if(k==='mat'&&arithmeticLesson(text,bubble)){
   topic='';example=card=null;history=[];suggest();return
  }
  const simple=courseSearchText(text)
  if(k==='fen'&&simple==='ay')text='Ay’ın evreleri'
  if((example||card)&&!ready){
   const request=/^(bana )?(bir )?(soru|test|alistirma)/.test(simple)?'Bana soru sor':/^(bir )?ipucu/.test(simple)?'Bir ipucu':/^(sekil|gorsel|ciz)/.test(simple)?'Şekille göster':null
   const shortcut=[...actions.children].find(el=>el.textContent===request)
   if(shortcut)return shortcut.click()
  }
  const follow=(example||card)&&/^(bana|bir soru|soru sor|şekil|görsel|çiz|peki\b|neden|nasıl yani|anlamadım|bir daha|tekrar|daha |örnek|ipucu|başka|bunu|buna|bu |açıkla)/iu.test(text.toLocaleLowerCase('tr'))
  const match=fixed!=null?null:tutorClassify(k,text)
  const hit=fixed!=null?{idx:fixed}:tutorFind(k,text)[0]
  if(!follow||match||fixed!=null){
   card=match
   topic=match?match[1]:text
   example=hit||(match&&tutorFind(k,topic)[0])
  }
  if(!example&&!card){
   topic=''
   bubble('Buna uygun bir ders notu bulamadım. Dersi kontrol et veya konudan bir kelime daha yaz.')
   return suggest()
  }
  const q=example&&choiceBank[k][example.idx]
  const note=card?card[3]+' '+card[4]:q.prompt+' '+q.options[0]+'. '+q.why
  if(!ready||!follow||match)bubble(card?(follow&&!match?card[4]:card[3]):'Benzer örnek · '+q.name+'\n'+(ready?q.prompt:note))
  if(ready&&follow&&!match)bubble('Aynı konuya devam edelim.')
  suggest()
  if(ready){
   busy=true
   state.textContent='Yapay zekâ düşünüyor…'
   form.querySelector('.primary').disabled=true
   timer=setTimeout(failed,120000)
   worker.postMessage({type:'ask',note,question:text,history:history.slice(-4)})
   history=history.slice(-2).concat({role:'user',content:text})
  }
 }
 form.onsubmit=e=>{
  e.preventDefault()
  if(busy)return
  teach(input.value.trim())
  input.value=''
 }
 $('#mentorPen').onclick=()=>{
  pad.hidden=!pad.hidden
  if(!pad.hidden&&!pad.childElementCount)inkNotebook(pad,[],()=>{},false,input)
 }
 const resetVoice=studioVoice(input)
 function reset(){
  resetVoice()
  if(busy)stop()
  history=[]
  used=new Set()
  k=select.value
  topic=input.value=''
  card=example=null
  pad.hidden=true
  pad.replaceChildren()
  log.replaceChildren()
  input.placeholder=k==='mat'?'Örneğin payda ne demek?':k==='fen'?'Örneğin Ay neden şekil değiştirir?':'Konunu ya da sorunu yaz…'
  $('#mentorHello').textContent='Birlikte '+shortName(k)+' çalışalım. Nerede takıldın?'
  suggest()
 }
 stop()
 reset()
 $('#teacherClear').onclick=reset
 if(examRecord){
  const q=getQ(examRecord.q[index])
  topic=q.name
  card=tutorClassify(k,topic)
  example=isChoice(examRecord)?{idx:q.idx}:tutorFind(k,topic)[0]
  if(example)used.add(example.idx)
  bubble(tutorHints(k,q)[0])
  suggest()
 }
 return reset
}

// Exact arithmetic stays outside the language model.
function arithmeticLesson(text,say){
 const m=text.match(/^\s*(\d{1,4})\s*([+−\-×*xX÷/:])\s*(\d{1,4})\s*(?:=\s*(\d{1,8})?)?\s*\??$/)
 if(!m)return false
 const a=+m[1],op=m[2],b=+m[3]
 const add=op==='+',sub='−-'.includes(op),mul='×*xX'.includes(op)
 if(!add&&!sub&&!mul&&!b){say('Bir sayıyı sıfıra bölemeyiz. Başka bir bölen dene.');return true}
 const v=add?a+b:sub?a-b:mul?a*b:Math.floor(a/b)
 const remainder=add||sub||mul?0:a%b
 const tens=b-b%10
 const check=m[4]==null?'':+m[4]===v&&!remainder?'Doğru! ':'Birlikte kontrol edelim. '
 if(sub&&a<b){say('Doğal sayılarla çıkarma yaparken ilk sayı en az ikinci sayı kadar olmalı. Sayıların sırasını kontrol et.');return true}
 const split=tens>0&&b!==tens?tens:Math.floor(b/2)
 const step=mul?(
  a===0||b===0?'Çarpanlardan biri sıfırsa çarpım sıfırdır.':
  a===1||b===1?'Bir sayıyı 1 ile çarptığında sayının kendisini bulursun.':
  b<=4?b+' tane '+a+' sayısını topla. '+Array(b).fill(a).join(' + ')+' = '+v+'.':
  'İkinci çarpanı iki parçaya ayır. '+a+' × '+split+' = '+a*split+' ve '+a+' × '+(b-split)+' = '+a*(b-split)+'. Bu iki sonucu topla.'):
 add||sub?(
  !b?'Bir sayıya sıfır eklemek veya sayıdan sıfır çıkarmak sonucu değiştirmez.':
  !tens||tens===b?'Ters işlemle kontrol et. '+v+(add?' − ':' + ')+b+' = '+a+'.':
  'Önce '+tens+' '+(add?'ekle':'çıkar')+', sonra '+(b-tens)+' '+(add?'ekle':'çıkar')+'. Ara sonucun '+(add?a+tens:a-tens)+'.'):
 'Kontrol edelim. '+b+' × '+v+' + '+remainder+' = '+a+'.'
 say(check+step+'\n'+(remainder?'Bölüm '+v+', kalan '+remainder+'.':a+' '+op+' '+b+' = '+v))
 return true
}
const teacherChecks={
 'Çevreyi bul':'Parmağınla şeklin dış kenarlarını dolaş. Başladığın noktaya dönünce kaç kenar geçtin?',
 'Alanı bul':'Bir sıraya kaç kare sığıyor? Aynı sıradan kaç tane var?',
 'Bir bütünü paylaş':'Paydayı bulmak için aldığın dilimleri mi, eş dilimlerin tamamını mı sayarsın?',
 'Açıyı ölç':'Açının bir kolu hangi sıfırdan geçiyor? O ölçeği izle.',
 'Paylaş ve kontrol et':'Kalan, bölenden küçük mü? Bir grup daha oluşturabilir misin?',
 'Sayıyı oku':'Birler bölüğünü sağdan başlayarak ayır. Solda kaç bölük kaldı?',
 'Kütle ve ağırlığı ayır':'Ay’a götürdüğün çantanın içindekiler değişir mi? Peki çekim kuvveti?',
 'Hareketi karşılaştır':'Sadece yüzeyi değiştir. Arabayı hangi hızla bırakmalısın ki karşılaştırma adil olsun?',
 'Hücreyi incele':'Bitki ve hayvan hücresinin ikisinde de hücre zarı var mı?',
 'Ölçeği oku':'İki sayı arasındaki çizgileri değil aralıkları say. Bir aralık kaç newton?',
 'Ay neden farklı görünüyor?':'Bir topun yarısını fenerle aydınlat. Farklı yerlerden bakınca aydınlık kısmın ne kadarını görüyorsun?',
 'Gölgeyi değiştir':'Fener ve duvar sabit kalsın. Elini fenere yaklaştırırsan gölge nasıl değişir?',
 'Devreyi tamamla':'Pilin bir ucundan diğerine ampulden geçen kesintisiz bir yol çizebiliyor musun?'
}
