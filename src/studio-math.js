// Generate checked examples with natural numbers and reversible steps.
function boardExercise(mode,round){
 const a=12+round%13,b=3+round%6,c=b+2
 if(mode===1){
  const n=4+round%6,m=1+(round%6+Math.floor(round/6))%(n-1)
  const slices=Array.from({length:n},(_,i)=>{
   const xy=j=>[170+86*Math.sin(j*2*Math.PI/n),102-86*Math.cos(j*2*Math.PI/n)].join(' ')
   return `<path d="M170 102 L${xy(i)} A86 86 0 0 1 ${xy(i+1)}Z" stroke="#824120" stroke-width="2" fill="${i<m?'#ff9e55':'#ffeaaf'}"/>`
  }).join('')
  return {scene:slices,ask:'Bir pizzanın '+n+' eş diliminden turuncu olan '+m+' dilimi servis ettin. Kalan kısmı sadeleştirmeden kesirle yaz.',value:(n-m)+'/'+n,steps:['Payda, toplam eş dilim sayısıdır. '+n+' dilim var.','Kalan dilim sayısı '+n+' − '+m+' = '+(n-m)+'.','Kalan kısmı '+(n-m)+'/'+n+' olarak yaz.'],other:'Turuncu olmayan dilimleri tek tek say. Payda değişmez.'}
 }
 if(mode===2){
  const w=5+(round+Math.floor(round/2))%4,h=3+round%3,area=round%2
  const scene=Array.from({length:w*h},(_,i)=>`<rect x="${170-w*16+i%w*32}" y="${102-h*16+Math.floor(i/w)*32}" width="32" height="32" rx="3" fill="${i%2?'#9ce3a4':'#60c894'}" stroke="#164e43"/>`).join('')
  return {scene,alt:w+' sütun ve '+h+' sıradan oluşan birim kareli bahçe',unit:area?'m²':'m',ask:'Bahçe planındaki her kare 1 m² alanı temsil ediyor. '+(area?'Tamamına kaç metrekare çim gerekir?':'Çevresine kaç metre çit gerekir?'),value:area?w*h:2*(w+h),steps:[w+' sütun ve '+h+' sıra var.',area?'Bir sırada '+w+' kare var. Bu sayıyı sıra sayısı olan '+h+' ile çarp.':'Dört kenarın uzunluklarını topla.',area?w+' × '+h+' = '+w*h+' m²':'2 × ('+w+' + '+h+') = '+2*(w+h)+' m'],other:area?Array(h).fill(w).join(' + ')+' = '+w*h+' m²':[w,h,w,h].join(' + ')+' = '+2*(w+h)+' m'}
 }
 if(mode===3){
  return {unit:'TL',ask:'Bir defter '+a+' TL. '+b+' defter alıp 200 TL verdin. Kaç TL para üstü almalısın?',value:200-a*b,steps:['Önce toplam ücreti bul.',a+' × '+b+' = '+a*b+' TL','200 − '+a*b+' = '+(200-a*b)+' TL'],other:'Kontrol için para üstüne ücreti ekle. '+(200-a*b)+' + '+a*b+' = 200.'}
 }
 if(mode===4){
  const fault=round%3,total=a*b+(fault===0?1:0),left=total-c+(fault===1?1:0)
  const work=['1. '+a+' × '+b+' = '+total,'2. '+total+' − '+c+' = '+left,'3. '+left+' + 2 = '+(left+2+(fault===2?1:0))]
  return {unit:'satır',ask:'Her birinde '+b+' kalem olan '+a+' kutu var. '+c+' kalem verildi, sonra 2 kalem eklendi. İlk hatalı satır hangisi?',work,value:fault+1,steps:['Her eşitliği tek tek incele.','Doğru çarpım '+a*b+'. Bu sayıdan '+c+' çıkar.', 'İlk yanlış '+(fault+1)+'. satırda. Sonuç '+(a*b-c+2)+' kalem olmalı.'],other:'İşlemi tersinden kontrol et. '+(a*b-c+2)+' − 2 + '+c+' = '+a*b+'.'}
 }
 const left=a*b-c
 return {unit:'kitap',ask:'Kütüphanede '+a+' rafın her birinde '+b+' kitap var. '+c+' kitap ödünç verildi. Masada 3 kalem de var. Raflarda kaç kitap kaldı?',value:left,steps:['Aranan kalan kitap sayısı. Kalem bilgisine ihtiyacımız yok.',a+' × '+b+' = '+a*b+' kitap',a*b+' − '+c+' = '+left+' kitap'],other:'Bir rafı ayır. '+(a-1)+' × '+b+' = '+((a-1)*b)+'. Ayrılan raftaki '+b+' kitabı ekle, '+c+' kitabı çıkar. Sonuç '+left+'.'}
}
function boardFeedback(q,answer,step=0){
 const input=answer.trim().toLocaleLowerCase('tr').replace(/\s+/g,' ').replace(/m(?:\^?2|etre ?kare)$/,'m²').replace(/metre$/,'m')
 const fraction=input.match(/^(\d+)\s*\/\s*(\d+)$/)
 const [a,b]=String(q.value).split('/').map(Number)
 if(b&&fraction&&+fraction[2]===0)return 'Payda sıfır olamaz. Başlangıçtaki eş dilimlerin sayısına bak.'
 if(b&&fraction&&+fraction[2]>0){
  if(+fraction[1]===a&&+fraction[2]===b)return 'Doğru! Yeni soruya geçebilirsin.'
  if(+fraction[1]*b===+fraction[2]*a)return 'Kesrin aynı miktarı gösteriyor. Bu kez paydaya pizzanın başlangıçtaki dilim sayısını yaz.'
 }
 const normalized=q.unit==='satır'?input.replace(/^(\d+)\.(?:\s*satır)?$/,'$1'):input
 const n=normalized.match(/^(\d+)\s*([a-zış²]*)$/)
 if(!b&&n&&+n[1]===a){
  if(n[2]&&n[2]!==q.unit.toLocaleLowerCase('tr'))return 'Sayısal sonuç doğru. Birimi kontrol et. Bu soruda '+q.unit+' kullanıyoruz.'
  return q.unit==='satır'?'Doğru! İlk hata '+a+'. satırda.':'Doğru! Sonuç '+a+' '+q.unit+'.'
 }
 return 'Bir kez daha düşün. '+q.steps[Math.min(step,q.steps.length-1)]
}
function studioMath(){
 studioShell('Matematik tahtam','Kendi yolunu dene. Takıldığında tahtayı bir adım ilerlet.',`${btn('mathPort',clubPortrait('star')+'Matematik limanı · Yazılı oyunları','pathLink')}<section class="panel"><div class="studioTiles">${['Problem çöz','Kesir mutfağı','Bahçe tasarla','Sanal market','İşlem dedektifi'].map((x,i)=>`<button data-board="${i}">${x}</button>`).join('')}</div><div id="boardTask"></div></section><div class="row">${btn('mathDesk:islem','Defterimdeki adımları kontrol et')}${btn('mathDesk:bahce','Ölçüleri kendim seçeyim')}${btn('mathDesk:kesir','Kesirleri karşılaştır')}</div>`,'studioMath')
 let mode=0,round=ui.boardRound||0
 function render(){
  const q=boardExercise(mode,round)
  main.querySelectorAll('[data-board]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.board)===mode))
  $('#boardTask').innerHTML=`${q.scene?'<svg class="studioScene" viewBox="0 0 340 204" role="img" aria-label="'+(q.alt||'Eş dilimlere ayrılmış pizza')+'">'+q.scene+'</svg>':''}
  <h3>${q.ask}</h3>${q.work?'<div class="studyBoard">'+q.work.join('<br>')+'</div>':''}
  <form class="pathForm"><label>Yanıtım<input required maxlength="18" autocomplete="off"></label><button class="primary">Kontrol et</button></form><p role="status"></p>
  <div class="studyBoard" aria-live="polite">${mode===0?'Verilenler → Aranan → İşlem':'İlk adımı sen düşün.'}</div>
  <div class="row"><button class="btn" id="boardStep">Bir adım göster</button><button class="btn" id="boardOther">Başka bir yol</button><button class="primary" id="boardNew">Yeni soru</button></div>`
  let step=0
  const board=$('#boardTask [aria-live]')
  $('#boardStep').onclick=e=>{
   if(!step)board.textContent=''
   const line=document.createElement('p')
   line.textContent=q.steps[step++]
   board.append(line)
   if(!matchMedia('(prefers-reduced-motion:reduce)').matches)line.animate([{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],550)
   e.target.disabled=step===q.steps.length
  }
  $('#boardOther').onclick=()=>{board.textContent=q.other;step=0;$('#boardStep').disabled=false}
  $('#boardNew').onclick=()=>{ui.boardRound=++round;persist();render()}
  $('#boardTask form').onsubmit=e=>{
   e.preventDefault()
   $('#boardTask [role=status]').textContent=boardFeedback(q,e.target.querySelector('input').value,step)
  }
 }
 main.querySelectorAll('[data-board]').forEach(b=>b.onclick=()=>{mode=Number(b.dataset.board);render()})
 render()
}
function teachBack(card,q){
 const rule=card?.[3]||q?.why
 if(!rule)return
 const words=new Set(courseSearchText(rule).match(/\p{L}{5,}/gu)||[])
 const block=document.createElement('form')
 block.innerHTML='<label>Şimdi öğretmen sensin. Kendi cümlelerinle anlat.<textarea required rows="3" maxlength="500"></textarea></label><button class="btn">Ders notuyla karşılaştır</button><p role="status"></p>'
 $('#mentorLog').append(block)
 $('#mentorLog').scrollTop=block.offsetTop
 block.onsubmit=e=>{
  e.preventDefault()
  const text=courseSearchText(block.querySelector('textarea').value)
  const matches=(text.match(/\p{L}{5,}/gu)||[]).some(w=>words.has(w))
  block.querySelector('p').textContent=(matches?'Bazı sözcükler ortak. ':'Aynı fikri farklı sözlerle anlatabilirsin. ')+'Ders notunu oku. '+rule+' Anlattıkların bu bilgiyle uyumlu mu? Kendi örneğinle kontrol et.'
 }
}
