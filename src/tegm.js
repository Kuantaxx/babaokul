// Embedded illustrations come from the five supplied TEGM workbooks. No online image requests.
const tegmCourses=['fen','tur','sos','eng','din']
const bonusCode='DKAB.5.3.1'
const bonusList=[0,1].map(idx=>({code:bonusCode,idx}))
const oldItems=new Map()
const tagOf=x=>x.code+'_'+x.idx+(x.legacy?'_old':x.previous?'_prev':'')
function photo(id,alt){
 if(!media5[id])throw Error(id)
 return '<img src="'+media5[id]+'" alt="'+alt+'">'
}
function strip(id,alts){
 return '<section class="pictureRow">'+alts.map((alt,i)=>'<figure>'+photo(id+'_'+i,alt)+'<figcaption>'+'ABCD'[i]+'</figcaption></figure>').join('')+'</section>'
}
function springPictures(){
 const depths=[4,6,8,10]
 const blocks=depths.map((cm,i)=>{
  const bottom=31+cm*10
  const coil=Array.from({length:13},(_,j)=>[(j===0||j===12)?40:j%2?32:48,31+j*cm*10/12].join(',')).join(' ')
  return '<g transform="translate('+i*121+' 0)">'+words(60,15,['I','II','III','IV'][i],16)+
   '<path d="M15 30H66" stroke-width="4"/><polyline points="'+coil+'" stroke-width="2.1"/><path d="M40 '+bottom+'H70" stroke="#a83a36" stroke-width="2" stroke-dasharray="3 3"/>'+
   Array.from({length:11},(_,j)=>'<path d="M70 '+(31+j*10)+'h'+(j%2?5:10)+'" stroke-width="1.5"/>'+(j%2?'':words(92,35+j*10,j,12))).join('')+
   '<path d="M70 31v100" stroke-width="1.5"/>'+words(91,151,'cm',12)+
   (i?'<path d="M40 '+bottom+'v6"/><rect x="15" y="'+(bottom+6)+'" width="50" height="24" rx="4" fill="#d9eeed"/>'+words(40,bottom+23,['','3 N','6 N','?'][i],14):words(36,159,'Yüksüz',13))+'</g>'
 }).join('')
 return svg('484 169',blocks,'diagram teachFig','I yüksüz 4 cm, II 3 N ile 6 cm, III 6 N ile 8 cm, IV bilinmeyen yükle 10 cm.')
}
function routinePictures(){
 const drawings=[
 '<circle cx="55" cy="40" r="30" fill="white"/><path fill="#344657" d="M55 26l13 10-5 15H47l-5-15Z"/><path d="M55 26V10M42 36l-15-6m20 21-9 13m25-13 9 13M68 36l15-6"/>',
 '<path fill="#bce3ff" d="M14 17Q35 12 55 25Q74 12 96 17V66Q74 61 55 72Q35 61 14 66ZM55 25V72"/><path d="M24 32l20 4m-20 7 20 4m22-11 20-4m-20 15 20-4"/>',
 '<circle cx="55" cy="40" r="27" fill="#fff"/><circle cx="55" cy="40" r="18" fill="#f5c78a"/><path d="M15 17v47m-6-47v12h12V17m73 1v47m0-48q-14 16 0 24"/>',
 '<path fill="#e1daff" d="M12 42H99V63H12Z"/><path d="M12 20V72m87-34v34M17 42q12-28 28 0"/>'+words(71,30,'Z z z',16)]
 return svg('440 102',drawings.map((d,i)=>'<g transform="translate('+110*i+' 0)">'+d+words(55,95,['4 p.m.','5 p.m.','6 p.m.','9 p.m.'][i],15)+'</g>').join(''),'diagram teachFig','Football at four, a book at five, dinner at six and a bed at nine.')
}
Object.assign(visuals,{
 verseNew:"Bir avuç bahar düştü avcuma<br>Bir tohum sakladım toprağın koynuna<br>Usul usul indi yağmur<br>İlk filiz uzandı göğe<br><br>Bir avuç bahar kondu dalıma<br>Bir serçe yuva kurdu yanıma<br>Gün ısındı, gölge uzadı<br>Bahçem seslerle doldu",
 lookout:photo('tr2_0','Aile ve çocuklar ahşap seyir yerinde Türk bayrağının yanında ormanlık dağlara bakıyor.'),
 valley:photo('sb4_0','Geçmişte tarla ve ormanlar arasından geçen akarsu, bugün aynı akarsu boyunca apartmanlar, yollar ve köprüler.'),
 micro:photo('fb10_0','Birinci örnek düzenli, köşeli hücrelerden, ikinci örnek düzensiz sınırlı hücrelerden oluşuyor.'),
 schoolboy:photo('en6_0','A pupil with short, dark, curly hair, a striped tie, a jacket and a backpack.'),
 people:photo('en4_0','Alex in grey, Emma in a yellow skirt, Jack in green, Sophie in a blue dress and Oliver in a suit with glasses.'),
 flags:strip('en1',['Union Jack','Blue, red and green stripes with a crescent and star','Black, red and gold horizontal stripes','Green, white and red vertical stripes']),
 bag:strip('en3',['A history book','An eraser','A pencil case','A pencil']),
 routine:routinePictures(),
 springTest:springPictures(),
 quarterPair:svg('330 118',[67,263].map((x,i)=>'<circle cx="'+x+'" cy="40" r="31" fill="#fff"/><path fill="#223343" d="M'+x+' 9a31 31 0 0 '+i+' 0 62Z"/>'+words(x,91,i?'R':'P')).join('')+words(165,113,'Kuzey yukarıda',14),'diagram teachFig','Kuzey yukarıda. P’de sağ, R’de sol yarı beyaz.'),
 georgia:svg('400 96','<rect x="8" y="6" width="126" height="84" fill="white" stroke-width="1"/><path d="M71 6v84M8 48H134" stroke="#cc1426" stroke-width="16"/>'+[35,107].map(x=>[23,73].map(y=>'<g transform="translate('+x+' '+y+')" stroke="none" fill="#cc1426"><path d="M-3-10Q0-9 3-10Q1 0 3 10Q0 9-3 10Q-1 0-3-10Z"/><path d="M-10-3Q0-1 10-3Q9 0 10 3Q0 1-10 3Q-9 0-10-3Z"/></g>').join('')).join('')+words(269,32,'Türkiye’nin kuzeydoğusunda,',15)+words(269,54,'Karadeniz kıyısında.',15)+words(269,76,'Sarp Sınır Kapısı’ndan geçilir.',15),'diagram teachFig','Beyaz zemin üzerinde bir büyük dört küçük kırmızı haç. Türkiye’nin kuzeydoğusunda, Karadeniz kıyısında. Sarp Sınır Kapısı’ndan geçilir.')
})
const supplemental={name:'Kur’an-ı Kerim’in iç düzeni',items:[],offset:{5:0}}
const fPositions=new Map(), mathPool={}
const mathOrders={
 'MAT.5.1.1':[[0,1],[2,3],[4,5],[1,4],[3]],
 'MAT.5.1.2':[[0,1],[2,3],[4,5],[3,5],[2,4]],
 'MAT.5.4.1':[[0],[1],[2],[],[]]
}
for(const isF of [false,true]){
 const next={}
 for(const [i,line] of (isF?fSource:tegmSource).split('\n').entries()){
  const [raw,caption,data,...tasks]=line.split('|').map(x=>x.trim())
  const code=raw.split('@')[0]
  const group=code===bonusCode?supplemental:bank[code]
  const occurrence=next[raw]||0
  const eIndex=code===bonusCode?occurrence:code.startsWith('DKAB.')?group.offset[5]+occurrence:ePositions[raw]?.[occurrence]
  const idx=isF?group.items.length:eIndex
  if(eIndex==null&&!(isF&&mathOrders[code]))throw Error('E soru sırası '+raw)
  next[raw]=occurrence+1
  const old=group.items[idx]
  if(isF&&mathOrders[code]){
   ;(mathPool[code]??=[]).push(idx)
  }else if(isF){
   const ref=tagOf({code,idx:eIndex})
   if(fPositions.has(ref)||!group.items[eIndex]?.parts)throw Error('F sırası '+raw)
   fPositions.set(ref,idx)
  }else if(code!==bonusCode){
   if(!old?.caption)throw Error('Kapsam hatası '+code)
   oldItems.set(tagOf({code,idx}),old)
  }
  const fig=(isF?'fItem':'tegm')+i, lang=code.startsWith('ENG.')?'en':code.startsWith('DE.')?'de':'tr'
  const parts=tasks.filter((_,i)=>i%2===0),keys=tasks.filter((_,i)=>i%2)
  if(!data||parts.length<2||parts.length!==keys.length||tasks.some(x=>!x))throw Error(code)
  const listening=data.startsWith('!')?data.slice(1):''
  if(!isF&&listening&&old.listening!==listening)throw Error('Ses metni uyumsuz')
  const body=listening?listeningPlayer(isF?5:4):caseContent(data,code)
  const credit=body.includes('<img')?'<small class="credit">Görsel · MEB TEGM, Yazılıya Hazırlanıyorum</small>':''
  const zoom=/<(img|svg)\b/.test(body)?'<button lang="tr" type="button" class="zoomBtn" data-act="zoom">Görseli büyüt</button>':''
  figs[fig]='<div class="case sourceCase" lang="'+lang+'"><strong>'+caption+'</strong>'+body+zoom+credit+'</div>'
  const text=parts.map((v,j)=>letter(j)+' '+v).join('<br>')
  group.items[idx]={caption,fig,text,parts,keys,listening,a:keys[0],b:keys[1]}
 }
}
function letter(i){return 'abcçd'[i]+')'}
// Answer grids. The first cell of each row is the fixed cue, the remainder are editable.
const grids={
 ...newGrids,
 'Minik müzenin açılışı':{0:['İpucu|Metinden seçtiğim iş ve bağlantım','Birinci','İkinci']},
 'Tiyatro günlüğü':{1:['Grup adı|Cümle numaraları','1. grup','2. grup','3. grup']},
 'Saklı yol':{0:['Hikâye unsuru|Yanıtım','Kişiler','Zaman','Yer','Ana olay']},
 'Bir avuç bahar':{0:['Özellik|Yanıtım','Dize sayısı','Dörtlük sayısı','Tekrarlanan söz']},
 'Kıyıda sabah':{0:['Sanat|Metindeki ifade','Kişileştirme','Benzetme']},
 'Bir eşyanın gözünden':{0:['Plan|Seçimim','Mekân','Nesne','Duygu']},
 'İki farklı model':{0:['Model parçası|Gök cismi','Lamba','Baş','Top']},
 'Yaylı ölçer tasarımı':{1:['Durum|Uzama miktarı','I','II','III']},
 'Ölçüm istasyonu':{0:['Araç|Adı|Nicelik|Birim','K','L']},
 'Ada’nın bir günü':{0:['Sıra|Grup|Sorumluluk','1','2','3']},
 'Aynı vadide iki dönem':{1:['Çevre|Değişim','Doğal','Beşerî']},
 'Farkındalık haftası':{0:['Bölge|Afet','A','B','C'],1:['Bölge|Önerdiğim hazırlık','A','B','C']},
 'Sınır kapıları albümü':{0:['Kart|Ülke','1','2','3'],1:['Ülke bilgisi|Yanıtım','Başkent','Resmî dil','Para birimi']},
 'Mescitte gözlem':{0:['Davranış|Hazırlık şartı','Vakti kontrol','Giysiyi temizleme','Abdest alma'],1:['Davranış|Hazırlık şartı','Örtünme','Yönelme','Kalben karar']},
 'Aile günlüğü':{1:['Vakit|Farz rekât sayısı','Öğle','Akşam','Yatsı']},
 'Kitap inceleme kartları':{0:['Kart|Kavram','K','L','M']},
 'School blog':{0:['Category|Your answer','Person','Places'],1:['Category|Your answer','Club','Rule']},
 'A class message':{0:['Molly|Your answer','Subject','Day','Time','Objects'],1:['Ivan|Your answer','Subject','Day','Time','Objects']},
 'The school show':{0:['Name|Height|Hair','Lucy','Tom','Eve'],1:['Name|Clothes','Lucy','Tom','Eve']},
 'A school morning':{0:['Gap|Verb','1','2','3'],1:['Gap|Verb','4','5','Extra']},
 'Packing for school':{0:['No.|Letter|Object','1','2','3']},
 'School visitors':{0:['Description|Name','1','2']}
}
function answerGrid(q,j,t=null,i=0){
 const spec=grids[q.caption]?.[j]
 if(!spec)return ''
 const [head,...rows]=spec,cols=head.split('|')
 let cell=0
 return '<table class="answerGrid"><thead><tr>'+cols.map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr><th scope="row">'+row+'</th>'+cols.slice(1).map(col=>{
  const index=cell++
  const id=j===0&&index===0?'answer':'cell'+j+'_'+index
  return '<td>'+(t?'<textarea aria-label="'+letter(j)+' '+row+' '+col+'" data-part="'+j+'" data-cell="'+index+'" maxlength="500" rows="1" id="'+id+'">'+escapeHtml(t.cells?.[i]?.[j]?.[index]||'')+'</textarea>':'')+'</td>'
 }).join('')+'</tr>').join('')+'</tbody></table>'
}
function partMarkup(t,i,q,j,points){
 const grid=answerGrid(q,j,t,i)
 const long=j===1&&['T.Y.5.5','T.Y.5.8','T.Y.5.13','MD.1.1.10'].includes(q.code)
 const label='<b>'+letter(j)+'</b> '+q.parts[j]+' <small>('+points+' p)</small>'
 if(!t)return '<div class="prompt">'+label+'</div>'+(grid||'<div class="writing '+(long?(q.code==='MD.1.1.10'?'essay tale':'essay'):'')+'"></div>')
 if(grid)return '<section class="partTask"><span>'+label+'</span>'+grid+'</section>'
 return '<label class="partTask"><span>'+label+'</span><textarea id="'+(j?'part'+j:'answer')+'" data-part="'+j+'" maxlength="4000" placeholder="'+(q.code.startsWith('ENG.')?'Your answer…':q.code.startsWith('DE.')?'Deine Antwort…':'Yanıtını yaz…')+'">'+escapeHtml(t.fields?.[i]?.[j]||'')+'</textarea></label>'
}
function answerBoxes(t,i,q){
 if(!q.parts)return '<p class="question">'+q.text+'</p><textarea id="answer" aria-label="Cevabın" placeholder="Cevabını buraya yazabilir veya kâğıtta çözebilirsin." maxlength="6000">'+escapeHtml(t.answers[i])+'</textarea>'
 const pts=splitPts(t.q.length,i,q.parts.length)
 return q.parts.map((v,j)=>partMarkup(t,i,q,j,pts[j])).join('')
}
function wireAnswer(t,i,q){
 if(!q.parts){$('#answer').oninput=e=>{t.answers[i]=e.target.value;save()};return}
 t.fields??={}
 t.fields[i]??=q.parts.map(()=>'')
 main.querySelectorAll('[data-part]').forEach(el=>el.oninput=()=>{
  const fields=t.fields[i]
  const j=Number(el.dataset.part),grid=grids[q.caption]?.[j]
  if(grid){
   t.cells??={}
   t.cells[i]??={}
   const width=grid[0].split('|').length-1
   const vals=t.cells[i][j]??=Array((grid.length-1)*width).fill('')
   vals[Number(el.dataset.cell)]=el.value
   fields[j]=vals.some(v=>v.trim())?grid.slice(1).map((row,r)=>row+' – '+vals.slice(r*width,(r+1)*width).map(x=>x.trim()||'…').join(' / ')).join('\n'):''
  }else fields[j]=el.value
  t.answers[i]=fields.some(x=>x.trim())?fields.map((v,j)=>letter(j)+' '+(v.trim()||'—')).join('\n'):''
  save()
 })
}
function supplementPanel(){
 const record=historyList.find(t=>!t.personal&&t.q[0]?.code===bonusCode&&!t.retry&&t.status!=='done')
 return '<section class="extra"><h3>Ek çalışma · Kur’an’ın iç düzeni</h3><p>TEGM dosyasındaki 13 ve 14. soruların konusudur. Mevcut senaryoların dışında 2 soruluk ayrı bir çalışma olarak sunulur.</p>'+btn('supplement',record?'Çalışmaya dön':'İki ek soruyu çöz')+'</section>'
}
function partSheet(k,s,list,keyOnly,edition=5){
 const book=booklet(edition)
 const bonus=s===-1
 const title=name(k)+' · '+(bonus?'Ek çalışma':'Senaryo '+(s+1))+' · '+book
 return '<article class="printExam workbook '+(keyOnly?'printKey'+(list.length>=10?' longKey':''):'')+'"><h2>'+title+(keyOnly?' · Cevap anahtarı':'')+'</h2><b>5. sınıf · 1. dönem 2. yazılı · '+list.length+' soru · '+(bonus?'Süresiz':'40 dakika')+' · 100 puan</b><p>'+(keyOnly?'Alt maddeleri ayrı değerlendirin. Aynı anlamı taşıyan cevapları kabul edin.':'Ad soyad ..................................................................................... &nbsp; Tarih .................................')+'</p>'+list.map((x,i)=>{
 const q=getQ(x),pts=splitPts(list.length,i,q.parts.length)
 return '<section class="printQ"><div class="row spread"><b>'+(i+1)+'. '+(keyOnly?q.name:'Soru')+'</b><small>'+short(k)+' · '+(bonus?'Ek':'S'+(s+1))+' · '+book+(keyOnly?' · '+q.code:'')+'</small><b>'+points(list.length,i)+' puan</b></div>'+(keyOnly?(q.listening?'<p lang="de"><b>Dinleme metni</b> · '+q.listening+'</p>':'')+solution(q,list.length,i):stimulus(q.fig)+q.parts.map((task,j)=>partMarkup(null,i,q,j,pts[j])).join(''))+'</section>'
 }).join('')+'</article>'
}
