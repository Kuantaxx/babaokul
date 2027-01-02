function validChallenge(v){
 return !v||Array.isArray(v.refs)&&v.refs.length===3&&v.refs.every(x=>typeof x?.code==='string'&&validChoiceRef(x,x.code.slice(5)))&&Number.isInteger(v.points)&&v.points>=0&&v.points<=3
}
function challengeScore(a,progress){
 if(!a.duel)return ''
 const score=progress?.id===a.id?progress.score:null
 return '<p>Aile turu · Veli '+a.duel.points+'/3 · '+(Number.isInteger(score)?'Öğrenci '+score+'/3':'Öğrencinin turunu bekliyor.')+'</p>'
}
function islandQuestions(host,refs,finish){
 let index=0,points=0
 function draw(){
  const ref=refs[index],q=getQ(ref)
  host.innerHTML=`<h3>${index+1}. durak · ${q.name}</h3>${stimulus(q.fig)}<p>${q.prompt}</p><div class="studioTiles">${q.choices.map((x,i)=>`<button type="button" data-island-answer="${i}">${escapeHtml(x)}</button>`).join('')}</div><p role="status"></p><button class="primary" type="button" hidden>${index===refs.length-1?'Turu tamamla':'Sonraki durak'}</button>`
  const next=host.querySelector('.primary')
  host.querySelectorAll('[data-island-answer]').forEach((b,i)=>b.onclick=()=>{
   const ok=i===q.correct
   points+=+ok
   host.querySelectorAll('[data-island-answer]').forEach(el=>el.disabled=true)
   b.setAttribute('aria-pressed','true')
   // getQ returns the escaped explanation for the actual version shown in the family round.
   host.querySelector('[role=status]').innerHTML=(ok?'Doğru! ':'Doğru seçenek '+choiceLetters[q.correct]+'. ')+q.why
   next.hidden=false
  })
  next.onclick=()=>{if(++index<refs.length)draw();else finish(points)}
 }
 draw()
}
const islandSet=k=>orderedChoices(choiceMix(choiceBank[k].map((_,idx)=>({k,idx}))).slice(0,3))
function buildChallenge(draft){
 const host=$('#duelForm')
 draft.duel=null
 host.innerHTML=`<h3>Aile turu</h3><p>Önce siz oynayın. Aynı üç soruyu plana ekleyip çocuğunuza gönderin. Puanlar sınav ortalamasına girmez.</p><select aria-label="Oyun dersi" class="studioField">${keys.map(c=>'<option value="'+c+'">'+shortName(c)+'</option>').join('')}</select><button class="btn" type="button">Turu başlat</button><div></div>`
 const slot=host.querySelector('div')
 host.querySelector('button').onclick=()=>{
  draft.duel=null
  const refs=islandSet(host.querySelector('select').value)
  islandQuestions(slot,refs,points=>{
   draft.duel={refs,points}
   slot.textContent='Turun hazır · '+points+'/3. Tablete gönderebilirsin.'
  })
 }
}
function familyGame(){
 const a=familyDevice?.agenda
 if(!validAgenda(a)||!a.duel)return studioPlay()
 studioShell('Ailemle oynuyorum','Aynı sorular, iki ayrı tur. Ortak hedefimiz altı yıldız.', '<section id="islandPlay" class="panel"></section>','familyGame')
 const host=$('#islandPlay')
 const done=()=>host.innerHTML=challengeScore(a,ui.agendaChecks)+btn('studioPlay','Adalara dön')
 if(ui.agendaChecks?.id===a.id&&Number.isInteger(ui.agendaChecks.score))return done()
 islandQuestions(host,a.duel.refs,points=>{
  if(ui.agendaChecks?.id!==a.id)ui.agendaChecks={id:a.id,days:[]}
  ui.agendaChecks.score=points;persist();queueReport();done()
 })
}
function studioPlay(){
 const ids=['mat','tur','fen','sos','eng','de']
 const saved=ui.islands||{}
 const locked=i=>i>0&&!(saved[ids[i-1]]>=0)
 studioShell('Bilgi adaları','Bir adayı ilk kez tamamladığında sıradaki ada açılır. Her adada en yüksek puanın saklanır.',`${btn('scienceBase',clubPortrait('flask')+'Bilim üssü · Fen yazılı oyunları','pathLink')}${btn('mathPort',clubPortrait('star')+'Matematik limanı · Yazılı oyunları','pathLink')}<section class="panel"><svg viewBox="0 0 520 270" class="studioScene" role="img" aria-label="Altı duraklı ada haritası">
 <defs><linearGradient id="seaMap" x2=".4" y2="1"><stop stop-color="#10509f"/><stop offset="1" stop-color="#0fb9cc"/></linearGradient></defs>
 <rect width="520" height="270" fill="url(#seaMap)"/><path d="M82 80H430Q500 146 430 200H85" stroke="#fff3af" fill="none" stroke-width="4" stroke-dasharray="4 10"/>
 ${ids.map((k,i)=>`<g transform="translate(${84+(i<3?i:5-i)*174} ${i<3?76:202})"><ellipse cy="7" rx="55" ry="28" fill="#005380" opacity=".38"/><ellipse rx="54" ry="27" fill="#ffdd95"/><ellipse cy="-6" rx="46" ry="22" fill="${locked(i)?'#98b6bc':'#68d88c'}"/><path d="M-18 1Q-32 -27 -21 -40" fill="none" stroke="#8a501f" stroke-width="6"/><path d="M-21 -40Q-50 -57 -50 -28Q-32 -43 -21 -40Q-3 -61 7 -29Q-5 -39 -21 -40" fill="#15a766"/><text x="12" y="1" text-anchor="middle" fill="#092e49" font-size="22">${i+1}</text><text y="48" text-anchor="middle" fill="white">${shortName(k)}</text></g>`).join('')}</svg>
 <div class="studioTiles">${ids.map((k,i)=>`<button data-island="${k}" ${locked(i)?'disabled':''}>${i+1} · ${shortName(k)} ${locked(i)?'· Kilitli':saved[k]!=null?'· '+saved[k]+'/3 ★':''}</button>`).join('')}</div><div id="islandPlay"></div></section>
 <div class="row">${btn('adventure','Kaçış odası, uzay, kelimeler ve kedim')}${btn('game:tur','İpucu Ormanı')}${btn('game:mat','Sayı Balonu')}</div>
 ${familyDevice?.agenda?.duel?btn('familyGame','Ailemle oyna','primary'):'<p>İki cihazda oynamak için velin haftalık plana bir aile turu ekleyebilir.</p>'}`,'studioPlay')
 const host=$('#islandPlay')
 main.querySelectorAll('[data-island]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.island
  islandQuestions(host,islandSet(k),points=>{
   saved[k]=Math.max(saved[k]||0,points);ui.islands=saved;persist()
   studioPlay()
   $('#islandPlay').textContent='Tur tamam! '+points+' yıldız kazandın. Adaları yeniden ziyaret edebilirsin.'
  })
  host.scrollIntoView({block:'nearest'})
 })
}
