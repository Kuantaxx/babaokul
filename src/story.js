// A single illustrated stage changes with all three cards. No network or shared text.
function taleStage([hero,place,problem],id="current"){
 const [sky,light,ground]=[['#35316a','#f79d77','#295971'],['#1f568a','#97ebe4','#356581'],['#623765','#f9c678','#a35965']][place]
 const scene=[
  Array.from({length:13},(_,i)=>'<g transform="translate('+(i*43-12)+' 235) scale('+(0.67+0.09*(i*3%7))+')"><path fill="'+(i%2?'#183c58':'#2b5a69')+'" d="M-48 0L-21-54H-41L-12-98H-32L0-162L32-98H12L42-54H22L47 0Z"/><path stroke="#82ad96" opacity=".4" stroke-width="3" fill="none" d="M0 0V-123M0-85l16-15M0-60l-19-20"/></g>').join(''),
  [15,195,395].map((x,i)=>'<g transform="translate('+x+' '+(i===1?20:0)+')"><path fill="#477ba0" d="M-160 230L0 23L165 230Z"/><path fill="#345d91" d="M0 23L150 230H46Z"/><path fill="#f6ffff" d="M-68 111L0 23L68 111L22 84L0 108L-14 76Z"/></g>').join(''),
  '<g fill="#944e65"><path d="M0 232V119H52V79H86V135H145V98H199V233M301 233V113H338V74H373V134H426V57H461V230"/></g><path fill="#763d5e" d="M20 85L69 17L118 85ZM303 75L356 12L403 75ZM410 57L444 9L478 57Z"/>'+[10,63,115,154,322,351,391,434].map((x,i)=>'<rect x="'+x+'" y="'+(i%2===0?151:109)+'" width="12" height="20" rx="6" fill="#ffdf8a"/>').join('')
 ][place]
 const heroShape=[
  '<path fill="#ed793c" d="M-26 51Q-102 53-85-37C-75-4-27-22-21 25"/><path fill="#ffeac9" d="M-86-34Q-75-10-55-11L-56 8L-70 0L-72 19L-85 8Z" stroke="none"/><path fill="#fa8749" d="M-47-11L-45-74L-13-46Q0-50 14-46L46-74L47-11L57-1Q0 48-57-1Z"/><path fill="#fff2d8" stroke="none" d="M-52-3Q-27-17 0 6Q30-18 52-3Q0 41-52-3"/>',
  '<path fill="#9271be" d="M-48 0L-52-58L-23-45Q0-51 24-45L52-58L48 0Q0 45-48 0Z"/><g fill="#fff4cf"><circle cx="-20" cy="-12" r="23"/><circle cx="20" cy="-12" r="23"/></g><path fill="#ffb64e" d="M-6-2H6L0 10Z"/>',
  '<path fill="#fff1dd" d="M-30-31Q-69-100-44-103Q-24-109-11-44H10Q26-113 44-103Q63-96 31-30Q76 29 0 24Q-76 29-30-31Z"/><path fill="none" stroke="#eea6a4" stroke-width="9" d="M-41-89L-25-49M40-89L25-49"/>'
 ][hero]
 const token=[
  '<path d="M0-37L11-12L39-10L18 9L24 36L0 21L-24 36L-18 9L-39-10L-11-12Z" fill="#ffdc66"/><path stroke="#fffceb" stroke-width="6" d="M-15-6L-6-8L0-21"/>',
  '<path fill="#ffe38c" fill-rule="evenodd" d="M-6-3a21 21 0 1 1 12 0V18H18V32H-6ZM0-13a10 10 0 1 0 0-20a10 10 0 1 0 0 20"/>',
  '<path fill="#f39ca4" d="M0 31Q-74-7-25-19Q-9-50 10-23Q47-26 37 3Z"/><path stroke-width="4" fill="none" d="M-6 24L-24-18M0 24L10-24M6 24L26-11"/>',
  '<g data-token="butterfly">'+[1,-1].map(d=>'<g transform="scale('+d+' 1)"><path fill="#ffab59" d="M0 0C25-47 54-31 25 3Q43 32 16 29Q5 27 0 0Z"/><circle fill="#fff1b7" cx="22" cy="-12" r="6"/><circle fill="#bd6ed5" cx="18" cy="15" r="5"/><path fill="none" d="M0-9Q3-18 10-22"/></g>').join('')+'<ellipse rx="4" ry="16" fill="#552c61"/></g>'
 ][problem]
 return `<svg class="taleStage" aria-hidden="true" viewBox="0 0 480 270"><defs><linearGradient id="taleLight${id}" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${light}"/></linearGradient></defs>
 <rect fill="url(#taleLight${id})" width="480" height="270"/>
 <circle cx="122" cy="72" r="59" fill="#fff4c5" opacity=".18"/><circle cx="122" cy="72" r="46" fill="#ffe6b4"/>
 ${Array.from({length:32},(_,i)=>'<path fill="#fffcda" transform="translate('+((i*83)%470+6)+' '+(6+(i*31)%118)+') scale('+(i%3*.32+.46)+')" d="M0-6L1-1L5 0L1 1L0 6L-1 1L-5 0L-1-1Z"/>').join('')}
 ${scene}<path fill="${ground}" d="M0 200Q160 154 480 198V270H0Z"/><path fill="#172f46" d="M0 202Q183 264 480 177V270H0Z"/>
 <ellipse cx="203" cy="223" rx="94" ry="12" fill="#0b1a35" opacity=".62"/>
 <g transform="translate(204 162)" stroke="#352d4d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
 <path fill="#49bfa7" d="M-41 57Q-32-16 0-10Q38-9 41 57Z"/>${heroShape}
 <path d="M-30 20Q0 34 29 20L42 43L12 37L20 56L0 34L-35 35Z" fill="#ffbc51"/>
 <path stroke-width="8" d="M-19-13v4M19-13v4"/>${hero===1?'':'<path fill="#382d45" d="M-4 1H4L0 5Z"/><path fill="none" d="M-6 8Q0 15 6 8"/>'}</g>
 <g transform="translate(315 100) rotate(16)" stroke-linejoin="round" stroke-linecap="round"><circle r="54" fill="#ffefa0" opacity=".22"/><circle r="44" fill="#fff" opacity=".22"/><g stroke="#7a4239" stroke-width="3">${token}</g></g>
 ${[12,58,117,316,368,423,455].map((x,i)=>'<g transform="translate('+x+' '+(246+i%3*9)+')" fill="'+(i%2?'#3a867b':'#3a6671')+'"><path d="M0 15Q-37 8-35-42Q-5-31 0 0Q5-32 20-58Q31-10 0 15Z"/><circle cy="-15" r="4" fill="#ffdf85"/></g>').join('')}</svg>`
}

function storyView(kind){
 const book=ui.story??={}
 const header=title=>btn('learn',icon('back')+'Keşfet','link')+pageHeading('write',title)
 if(kind==='cases')return valueCards(book,header)
 const decks=[['Gezgin tilki','Bilge baykuş','Meraklı tavşan'],['Fısıltı Ormanı','Buz Dağları','Günbatımı Sarayı'],['Yıldız söndü','Anahtar küçüldü','Deniz kabuğu sustu']]
 const clues=['Yıldız, birisi iyilik yaptığında bir anlığına parlıyormuş.','Anahtar, ay ışığına tutulduğunda biraz büyüyormuş.','Kabuğun içinde yalnızca şarkı söylenince bir uğultu duyuluyormuş.']
 const sections=['Döşeme','Serim','Düğüm','Çözüm','Dilek']
 const blank=()=>({picks:[0,0,0],parts:['','','','',''],title:'',why:'',at:0})
 const draft=book.draft??=blank(),shelf=book.shelf??=[]
 const cards=d=>d.picks.map((v,i)=>decks[i][v]).join(' · ')
 const title=d=>d.title.trim()||decks[0][d.picks[0]]+' ve '+decks[1][d.picks[1]]
 const reading=(d,id)=>'<h2>'+escapeHtml(title(d))+'</h2>'+taleStage(d.picks,id)+d.parts.map(t=>'<p>'+escapeHtml(t)+'</p>').join('')+'<div class="taleClue"><b>Yazarın notu</b><p>'+escapeHtml(d.why)+'</p></div>'
 const count=()=>draft.parts.filter(t=>t.trim()).length
 const finished=()=>count()===5&&draft.why.trim()
 show('story','<section id="storyLab">'+header('Masal kur')+'<div id="taleRoot"></div><div id="taleShelf"></div></section>')
 const root=$('#taleRoot')
 function library(){
  const el=$('#taleShelf')
  el.innerHTML=shelf.length?'<h2>Masal kitaplığım</h2>'+shelf.map((d,i)=>'<details><summary>'+escapeHtml(title(d))+' · '+dateText(d.day)+'</summary><article>'+reading(d,i)+'<button class="btn" data-save-text="'+i+'">Metni indir</button></article></details>').join(''):''
  el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
   const d=shelf[i],url=URL.createObjectURL(new Blob([title(d)+'\n\n'+d.parts.join('\n\n')+'\n\nYazarın notu\n'+d.why],{type:'text/plain;charset=utf-8'}))
   const a=document.createElement('a');a.href=url;a.download='masalim-'+d.day+'.txt';a.click()
   setTimeout(()=>URL.revokeObjectURL(url),5000)
  })
 }
 function edit(){
  const n=draft.at
  const labels=['Bir tekerlemeyle kapıyı arala.','Kahramanı, yaşadığı yeri ve belirsiz bir zamanı anlat.','Sorun nasıl çıktı? İpucunu bu bölüme gizle.','Kahraman ipucunu nasıl kullandı? Olağanüstü bir çözüm bul.','Kahramanına veya okuruna bir dilek gönder.']
  const prompts=['Evvel zaman içinde…','Vaktiyle, uzak bir ülkede…','Günlerden bir gün…','Tam o sırada…','Gökten üç elma düşmüş…']
  root.innerHTML=`<p>Kartlarını seç, beş bölümü yaz ve masalını kitaplığına ekle. Sonunu sen belirle.</p>
  <div class="taleGrid"><div class="taleDeck">
  <div id="taleImage">${taleStage(draft.picks)}</div>
  <div class="talePicks">${decks.map((items,i)=>'<label>'+['Kahraman','Yer','Sorun'][i]+'<select data-deck="'+i+'">'+items.map((v,j)=>'<option value="'+j+'" '+(draft.picks[i]===j?'selected':'')+'>'+v+'</option>').join('')+'</select></label>').join('')}
  <button id="drawTale" class="btn">Kartları karıştır</button></div></div>
  <div class="taleWrite">
  <div class="taleClue" role="status"><b>Gizli ipucu</b><p id="taleHint">${clues[draft.picks[2]]}</p></div>
  <div class="taleSteps">${sections.map((s,i)=>'<button aria-pressed="'+(n===i)+'" data-section="'+i+'">'+s+'</button>').join('')}</div>
  <label for="talePart">${n+1}. ${sections[n]}</label><p>${labels[n]}</p>
  <textarea id="talePart" maxlength="900" placeholder="${prompts[n]}">${escapeHtml(draft.parts[n])}</textarea>
  ${n===4?`<label for="taleWhy">Yazarın notu</label><p>Hangi ipucu çözümüne nasıl yardım etti?</p><textarea id="taleWhy" maxlength="400">${escapeHtml(draft.why)}</textarea>
  <label>Masal adı <small>· İsteğe bağlı</small><input id="taleTitle" maxlength="70" value="${escapeHtml(draft.title)}"></label>`:''}
  <small id="taleCount"></small><div class="taleBar"><button class="btn" id="taleRead">Birlikte oku</button>
  <button class="primary" id="taleNext">${n===4?'Kitaplığa ekle':'Sonraki bölüm'}</button></div>
  <p id="taleMessage" role="status"></p></div></div>`
  function meter(){
   $('#taleCount').textContent=count()+' / 5 bölüm yazıldı · Taslak bu tarayıcıda tutulur.'
   root.querySelectorAll('[data-section]').forEach((b,i)=>b.textContent=(draft.parts[i].trim()?'✓ ':'')+sections[i])
  }
  function updateCards(){
   $('#taleImage').innerHTML=taleStage(draft.picks)
   $('#taleHint').textContent=clues[draft.picks[2]]
   if(count())$('#taleMessage').textContent='Yazdıkların duruyor. Yeni kartlarla uyumlu mu, kontrol et.'
   persist()
  }
  root.querySelectorAll('select').forEach((b,i)=>b.onchange=()=>{draft.picks[i]=+b.value;updateCards()})
  $('#drawTale').onclick=()=>{
   root.querySelectorAll('select').forEach((b,i)=>{draft.picks[i]=(draft.picks[i]+1+Math.floor(Math.random()*2))%3;b.value=draft.picks[i]})
   updateCards()
  }
  function go(i){draft.at=i;persist();edit();$('#talePart').focus()}
  root.querySelectorAll('[data-section]').forEach((b,i)=>b.onclick=()=>go(i))
  $('#talePart').oninput=e=>{draft.parts[n]=e.target.value;$('#taleMessage').textContent='';meter();persist()}
  if(n===4){
   $('#taleWhy').oninput=e=>{draft.why=e.target.value;$('#taleMessage').textContent='';persist()}
   $('#taleTitle').oninput=e=>{draft.title=e.target.value;persist()}
  }
  $('#taleRead').onclick=()=>{
   root.innerHTML='<article class="talePreview">'+reading(draft)+'<p>'+escapeHtml(cards(draft))+'</p><p>Üç kart da masalda yer alıyor mu? Çözümünü önceden verdiğin bir ipucuyla açıklayabiliyor musun?</p><button id="taleReturn" class="btn">Yazmaya dön</button></article>'
   root.scrollIntoView({block:'start'})
   $('#taleReturn').onclick=()=>go(n)
  }
  $('#taleNext').onclick=()=>{
   if(!draft.parts[n].trim()){$('#taleMessage').textContent='Önce bu bölüme kendi cümleni yaz.';$('#talePart').focus();return}
   if(n<4)return go(n+1)
   if(!finished()){
    const empty=draft.parts.findIndex(t=>!t.trim())
    if(empty!==-1){go(empty);$('#taleMessage').textContent='Bu bölüm boş kalmış. Yazınca Dilek bölümüne dönebilirsin.'}
    else{$('#taleMessage').textContent='İpucunu çözümüne bağlayan bir yazar notu ekle.';$('#taleWhy').focus()}
    return
   }
   shelf.unshift({...draft,day:today()})
   Object.assign(draft,blank())
   recordActivity('Masal kur',null);persist()
   library()
   $('#taleShelf details').open=true
   root.innerHTML='<div class="taleBar"><p role="status">Masalın kitaplığa eklendi. Birlikte okuyup ipucunu bulmayı deneyin.</p><button class="primary" id="newTale">Yeni masal</button></div>'
   $('#newTale').onclick=edit
   root.scrollIntoView({block:'start'})
  }
  meter()
 }
 edit();library()
}

function valueCards(book,header){
 const sources=[
  link('https://tymm.meb.gov.tr/din-kulturu-ve-ahlak-bilgisi-dersi-temel-egitim/unite/59','MEB · Namaz'),
  link('https://tymm.meb.gov.tr/peygamberimizin-hayati-dersi-temel-egitim/unite/203','MEB · Peygamberimizin Çevresindeki Çocuklar')+' '+link('https://webdosyasp.diyanet.gov.tr/muftuluk/UserFiles/erzincan/UserFiles/Files/14.04.2017%20-%20PEYGAMBER%C4%B0M%C4%B0Z%20VE%20%C3%87OCUK%20SEVG%C4%B0S%C4%B0_8be25132-1e14-4ede-9f43-28f3f6934260.pdf','Diyanet · Çocuk sevgisi')
 ]
 const cards=[
  ['Bir bölüm daha','Mina oyununu çok seviyor. Namaz için ayırdığı vakit geldiğinde yeni bölüme geçmeden oyunu kaydedip hazırlanmaya başlıyor.',
   ['Paylaşma','Öz denetim','Misafirperverlik'],1,['Sevdiği oyunu kendi kararıyla durduruyor.','Oyunun yeni bölümü var.','Kayıt tuşunu kullanabiliyor.'],0,'Kendi isteğini nasıl yönettiğini düşün.','Mina oynamak istese de önceden verdiği karara uyuyor. Başka hangi işte bunu deneyebilirsin?'],
  ['Bahçedeki oyun','Deniz namaza hazırlanırken abdest alıyor. Bahçede üstüne sıçrayan çamuru fark edip kıyafetini de temizliyor.',
   ['Cömertlik','Cesaret','Temizlik'],2,['Bahçede oyun oynuyor.','Hem bedeninin hem kıyafetinin bakımına özen gösteriyor.','Dışarıda çamur var.'],1,'Oyun sonrasındaki iki davranışı bir arada düşün.','Deniz abdest alıyor ve kıyafetini temizliyor. Sen günlük bakımında nelere dikkat ediyorsun?'],
  ['Düzenli adımlar','Zehra namaz vakitlerini her gün takip ediyor. Bu alışkanlığı kitap okumaya da taşıyor. Bir aydır her akşam birkaç sayfa okuyor.',
   ['İstikrar','Yardımlaşma','Adalet'],0,['Okuduğu kitap kısa.','Arkadaşıyla iş bölümü yapıyor.','Bir davranışı günler boyunca sürdürüyor.'],2,'Her akşam ifadesine dikkat et.','Süreklilik iki alışkanlığın ortak yönü. Sen hangi küçük adımı her gün atabilirsin?'],
  ['Bir selam','Hz. Muhammed karşılaştığı çocuklara selam verir, nasıl olduklarını sorardı.',
   ['Eşyayı koruma','Zamanı planlama','Çocuğa değer verme'],2,['Çocuklarla konuşmak için ilk adımı atıyor.','Verdiği eşyayı geri istiyor.','Günün işlerini sıraya koyuyor.'],0,'Selam alınca kendini nasıl hissedersin?','İlgi göstermek iletişimi başlatır. Sınıfa yeni gelen birine nasıl seslenirsin?'],
  ['Enes’in hatırası','Enes bin Mâlik, Hz. Muhammed’in yanında uzun yıllar geçirmiştir. Bu süre içinde Hz. Muhammed’in kendisini hiç azarlamadığını anlatmıştır.',
   ['Sabır ve anlayış','Tutumlu olma','Dakiklik'],0,['Eşyaları dikkatli kullanması','Enes’e kırıcı tepki vermemesi','İşlerin tam saatinde bitmesi'],1,'Enes hangi tür tepkiyle karşılaşmadı?','Kırmadan yaklaşmak çocuğu rahatlatır. Yanlış okuyan arkadaşına nasıl yardım edersin?'],
  ['Bir çocuğun sesi','Hz. Muhammed namaz kıldırırken bir çocuğun ağladığını duyunca çocuğun annesi zor durumda kalmasın diye namazı planladığından kısa tutardı.',
   ['Düzenli çalışma','Merhamet','İsraftan kaçınma'],1,['Aynı planı her durumda uygulaması','Malzemeyi ölçülü kullanması','Annenin durumunu düşünüp namazı kısa tutması'],2,'Bir ses duyduktan sonra ne değişti?','Başkasının sıkıntısını fark edip işini kolaylaştırmak şefkatli bir davranıştır. Ağlayan bir arkadaşına nasıl destek olursun?']
 ]
 const state=book.cases??={i:0,done:{},started:{}}
 const labels=['Din Kültürü','Siyer']
 const nDone=()=>Object.keys(state.done).length
 show('story','<section id="storyLab">'+header('Olay kartları')+'<p>Önce davranışın gösterdiği değeri bul. Sonra kararını destekleyen kanıtı seç.</p><div id="valueRoot"></div></section>')
 const root=$('#valueRoot')
 function draw(){
  const i=state.i,k=+(i>=3),[title,event,values,v,evidence,e,hint,explain]=cards[i],progress=state.started[i]??={}
  const done=Object.hasOwn(state.done,i),second=progress.proof
  const answers=second?evidence:values
  const art=[
   '<circle r="32" fill="#fff4ce"/><path d="M0-22V0L16 9"/>',
   '<path fill="#9be5ff" d="M0-39Q-58 27 0 34Q58 27 0-39Z"/><path d="M-14 7q0 10 10 12"/>',
   '<path fill="#ffdfa1" d="M0-20Q-17-30-37-26V22Q-17 18 0 28Q17 18 37 22V-26Q17-30 0-20V28"/>',
   '<path fill="#fff4ce" d="M-30 18q-20-55 31-50q44-2 34 40Q31 28-3 24L-26 37Z"/><path d="M-18-6h34M-18 6H8"/>',
   '<path fill="#aee0a4" d="M-19 21Q-32-33 27-33Q38 29-19 21Z"/><path d="M-33 35L11-13"/>',
   '<path fill="#ffb292" d="M0 32Q-55-9-28-27Q-12-35 0-17Q12-35 28-27Q55-9 0 32Z"/>'
  ][i]
  root.innerHTML=`<div class="taleSteps">${cards.map((c,j)=>'<button data-event="'+j+'" aria-pressed="'+(i===j)+'">'+(Object.hasOwn(state.done,j)?'✓ ':'')+labels[+(j>=3)]+' '+(j%3+1)+'</button>').join('')}</div>
  <div class="taleGrid"><div class="eventBox">
  <svg viewBox="0 0 300 105" aria-hidden="true"><path fill="#fff" opacity=".13" d="M0 0L50 50L0 100L-50 50ZM300 0L350 50L300 100L250 50Z"/>
  <g transform="translate(150 52)"><circle r="48" fill="#fff" opacity=".24"/><g stroke="#273951" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">${art}</g></g></svg>
  <small>${k?'Siyer · Kaynaktan özet':'Din Kültürü · Kurgu'}</small><h2>${title}</h2><p>${event}</p>
  <div>${sources[k]}${i===5?' '+link('https://webdosyasp.diyanet.gov.tr/muftuluk/UserFiles/izmir/Ilceler/kiraz/UserFiles/Files/%C3%96rnek%20Vaazlar%20II%20-%20L%C3%BCtfi%20%C5%9Eent%C3%BCrk_8f2e94a6-2f7d-4ecc-ab8a-4900a7451be7.pdf#page=325','Diyanet · Örnek Vaazlar, s. 325'):''}</div></div>
  <div class="taleWrite"><small>${nDone()} / 6 kart tamamlandı</small>
  ${second?'<p><b>Değer · '+values[v]+'</b></p>':''}
  ${done?`<h2>Kanıtı buldun!</h2><p>${evidence[e]}</p><div class="taleClue"><b>Yorum ve günlük hayat</b><p>${explain}</p></div><p>${Object.values(state.done).filter(Boolean).length} kartı yardımsız tamamladın.</p>
  <button id="nextValue" class="primary">${nDone()===6?'Yeni tur başlat':'Sonraki kart'}</button>`:
  `<h2>${second?'Hangi ayrıntı bunu gösteriyor?':'Hangi değer öne çıkıyor?'}</h2>
  ${answers.map((a,j)=>'<button class="valueChoice" data-value="'+j+'">'+a+'</button>').join('')}
  <button id="valueTip" class="link">İpucu</button>`}
  <p role="status" id="valueFeedback"></p></div></div>`
  function refresh(){
   persist();draw()
   const heading=root.querySelector('.taleWrite h2')
   heading.tabIndex=-1;heading.focus()
  }
  root.querySelectorAll('[data-event]').forEach((b,j)=>b.onclick=()=>{state.i=j;persist();draw();root.querySelector('.eventBox').scrollIntoView({block:'nearest'});root.querySelector('[data-event="'+j+'"]').focus({preventScroll:true})})
  if(done){
   $('#nextValue').onclick=()=>{
    if(nDone()===6){state.started={};state.done={};state.i=0}
    else do{state.i=(state.i+1)%cards.length}while(Object.hasOwn(state.done,state.i))
    persist();draw()
    const heading=root.querySelector('.eventBox h2')
    heading.tabIndex=-1;heading.focus();root.scrollIntoView({block:'start'})
   }
   return
  }
  function help(prefix){
   progress.help=true;persist()
   $('#valueFeedback').textContent=prefix+hint
  }
  $('#valueTip').onclick=()=>help('')
  root.querySelectorAll('[data-value]').forEach((b,j)=>b.onclick=()=>{
   if(j!==(second?e:v))return help('Bir daha dene. ')
   if(!second)progress.proof=true
   else{
    state.done[i]=!progress.help
    recordActivity(labels[k]+' · '+title,state.done[i])
   }
   refresh()
  })
 }
 draw()
}
