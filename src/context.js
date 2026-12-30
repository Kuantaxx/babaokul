// Append new items after the A/B pairs so saved attempts keep their original questions.
const visuals={
 signE:svg('346 112','<path d="M25 75L49 13H138L118 75Z" fill="#9ce6c6" stroke="#116b68"/><path d="M98 63q20-20 42-4t-9 26q-46 1-33-22" fill="#5bbcf7" stroke="#317da8" stroke-width="1.5"/><path d="M138 43q6-7 12 0q6-7 12 0m-6 13q4-5 8 0q4-5 8 0" stroke="#244364"/><path d="M195 75L219 13H308Q338 49 288 75Z" fill="#9ce6c6" stroke="#116b68"/><path d="M98 63q20-20 42-4t-9 26q-46 1-33-22" fill="#5bbcf7" stroke="#317da8" stroke-width="1.5"/><path d="M138 43q6-7 12 0q6-7 12 0m-6 13q4-5 8 0q4-5 8 0" stroke="#244364"/>'+words(82,101,'K')+words(254,101,'L'),'diagram wide','K kapalıdır, dört kenarı da düzdür. L kapalıdır, sağ tarafta eğri bir parça bulunur.'),
 parkE:svg('264 142',draftingPad(264,142)+'<polygon points="76,24 188,24 234,71 188,118 76,118 30,71" fill="#9ce6c6" stroke="#116b68"/><path d="M98 63q20-20 42-4t-9 26q-46 1-33-22" fill="#5bbcf7" stroke="#317da8" stroke-width="1.5"/><path d="M138 43q6-7 12 0q6-7 12 0m-6 13q4-5 8 0q4-5 8 0" stroke="#244364"/>'+[[72,17],[192,17],[248,76],[193,135],[72,135],[16,76]].map(([x,y],i)=>words(x,y,'ABCDEF'[i])).join(''),'diagram wide','Dış sınırı boyunca sırasıyla A, B, C, D, E, F köşeleri bulunan dışbükey altıgen.'),
 tentE:circlePair(6,6,6,'onlyC','cm',13),
 stampE:grid(9,5,'block'),
 forceE:scaleDiagram(32,8,3),
 mapE:svg('354 128',figPanel(354,128,'#e9f6dd')+'<path d="M58 49H294M177 49V92" stroke="#fff" stroke-width="14"/><rect x="130" y="33" width="94" height="32" rx="13" fill="#ffdc86" stroke="none"/>'+words(177,54,'Ankara')+words(54,54,'Eskişehir')+words(294,54,'Kırıkkale')+words(177,97,'Konya')+words(325,18,'K')+'<path d="M98 49H135M219 49H250M177 61V79M325 37V22l-4 6m4-6 4 6" stroke-width="1.8"/>'+words(177,121,'Şema ölçekli değildir.',13),'diagram wide','Kuzey yukarıda. Ankara ortada, Eskişehir solda, Kırıkkale sağda, Konya aşağıda. Ölçekli değildir.'),
 libraryE:bars('Onarılan kitap sayısı',[['Ocak',16],['Şubat',10],['Mart',20]]),
 poemE:'Bazen kuşun kanadında<br>Bazen ince bir zarfta<br>Yolunu bulur bir mektup<br><br>Karlı dağları aşar<br>Uzak evlere ulaşır<br>Yolunu bulur bir mektup',
 sprinkler:circlePair(4,4,6,'onlyC','m',18),
 mosaic:grid(7,5,'mosaic'),
 tiles:grid(8,4,'tiles'),
 thread:pins([[60,130,-16,5],[60,63,-16,5],[145,23,0,-8],[230,63,16,5],[230,130,16,5]],false),
 octagon:pins(octagon,true),
 stage:circlePair(5,3,4),
 scaleD:scaleDiagram(24,8,7),
 moonRow:phaseStrip('KLM',[1,0,-1]),
 cells:cellPair(),
 globes:modelOrbs(false),
 clubsD:bars('Kulüplere yeni katılan öğrenci sayısı',[['Doğa',18],['Resim',14],['Drama',10]]),
 poemD:'Ağlar iner tekneye<br>Bir yel değer yelkene<br>Uyanır küçük liman<br><br>Kuşlar süzülür suya<br>Güneş vurur kıyıya<br>Uyanır küçük liman',
 mapTR:svg('338 138',figPanel(338,138,'#e4f5d3')+'<path d="M0 105Q48 87 126 107T250 100Q301 92 338 105V122Q338 138 322 138H16Q0 138 0 122Z" fill="#9ddfff" stroke="none"/><path d="M89 68H240M167 27V102" stroke="white" stroke-width="12"/><rect x="124" y="52" width="86" height="32" rx="12" stroke="none" fill="#ffdc86"/>'+`<g stroke="none" font-size="16" font-weight="800" text-anchor="middle" fill="#17382f"><text x="167" y="22">Burdur</text><text x="57" y="73">Muğla</text><text x="274" y="73">Mersin</text><text x="167" y="73">Antalya</text><text x="167" y="126" fill="#27689a">Akdeniz</text><text x="309" y="21">K</text></g><path stroke-width="2" d="M167 30v19m0 34v21M90 68h34m88 0h27m70-21V27l-5 7m5-7 5 7"/>`,'diagram','Kuzey üsttedir. Şema ölçekli değildir. Antalya ortada, Burdur üstte, Akdeniz altta, Muğla solda, Mersin sağda.'),
 reading:bars('Ödünç alınan kitap sayısı',[['Pazartesi',10],['Çarşamba',8],['Cuma',12]])
}
function dataTable(rows){
 return '<table>'+rows.split(';').map((row,i)=>{
  const tag=i?'td':'th'
  return '<tr>'+row.split('^').map(v=>'<'+tag+'>'+v+'</'+tag+'>').join('')+'</tr>'
 }).join('')+'</table>'
}
function caseContent(data,code){
 const parts=data.split('~').filter(Boolean).map(part=>{
  if(part.startsWith('@'))return visuals[part.slice(1)]
  return part.includes('^')?dataTable(part):'<div>'+part+'</div>'
 })
 if(parts.some(x=>!x))throw Error('Eksik görsel '+code)
 return parts.join('')
}
for(const [f,sourceText] of [[2,contexts],[3,alternative]])for(const [i,line] of sourceText.split('\n').entries()){
 const [code,caption,data,text,a,b]=line.split('|')
 const group=bank[code],fig='context'+f+'_'+i
 group.offset??={}
 group.offset[f]??=group.items.length
 const content=caseContent(data,code)
 if(!text||!a||!b||!content)throw Error('Geçersiz soru: '+code)
 figs[fig]='<div class="case"><strong>'+caption+'</strong>'+content+'</div>'
 group.items.push({fig,text,a,b,caption})
}
const forms=['A kitapçığı','B kitapçığı','C · Bağlam temelli','D · Alternatif','Karma deneme','E · Yazılıya hazırlık','F · Yeni deneme','G · Şenlik','H · Keşif','I · Atölye','J · Proje']
function practiceMap(f=5) {
 const sections=[]
 let total=0
 for(const [k,preferred] of Object.entries(covers())){
  const seen=new Set(),parts=[]
  const order=new Set([...preferred,...tables[k].map((_,i)=>i+1)])
  for(const number of order){
   const slots=questions(k,number-1,f)
   const fresh=[]
   slots.forEach(({code,idx},i)=>{
    const token=code+'/'+idx
    if(!seen.has(token))fresh.push(i+1)
    seen.add(token)
   })
   if(fresh.length){
    parts.push('<b>Senaryo '+number+'</b> · '+(fresh.length===slots.length?'Tümü':'Soru '+fresh.join(', ')))
   }
  }
  total+=seen.size
  sections.push('<tr><th scope="row">'+short(k)+'<small>'+seen.size+' soru</small></th><td>'+parts.join('<br>')+'</td></tr>')
 }
 return '<h2>Tekrar etmeden çalışmak için</h2><p>Bu sıra '+booklet(f)+' kitapçığı içindir. Her derste ilk satırı tam deneme olarak çözün. Sonraki satırlarda sadece belirtilen sorulara bakın. Böylece '+total+' farklı '+booklet(f)+' sorusunu birer kez görürsünüz. Seçili soruları çözerken puanı tam deneme puanıyla karşılaştırmayın.</p><table class="study"><tbody>'+sections.join('')+'</tbody></table>'
}
const firstExamAnalysis=()=>`<h2>İlk yazılılardan ne öğrendik?</h2>
<p>Kasım 2026’daki 5. sınıf OYSS kitapçıklarının kamuya açık doğrulanmış bir kopyasına ulaşamadık. MEB, bu soruların okul dışında paylaşılmasına izin vermiyor. Bu yüzden hangi soruların çıktığını veya yüzde kaçının bağlam temelli olduğunu söyleyemeyiz.</p>
<p>MEB’in 2024–2025 tarihli 5. sınıf ilk yazılı <b>örneklerinde</b> öne çıkan görevleri inceledik. Bu yılın konularını ise 2026–2027 ikinci yazılı tablosundan aldık. İngilizcede de güncel öğrenme çıktıları kullanıldı.</p>
<div class="analysisList">
${[
 ['Matematik','Ölçümden sonuca gitme ve gerekçe gösterme','Plandaki uzaklıklarla hortumun yetip yetmediğine karar ver.'],
 ['Fen Bilimleri','Gözlemi bir iddiayla karşılaştırma','İki araçta farklı aralık sayılarının aynı kuvveti gösterip göstermediğini incele.'],
 ['Türkçe','Metinden anlam ve anahtar kelime çıkarma','Bir kelimenin anlamını tahmin et, öyküden kanıt göster.'],
 ['Sosyal Bilgiler','Bir örneği yaşadığı çevreye uyarlama','Krokiyle gezi notundaki yön hatalarını düzelt.'],
 ['Din Kültürü','Metindeki olaylarla kavramları ilişkilendirme','Günlükteki ifadelerden hareketle iki ismi doğru eşleştir.'],
 ['İngilizce','Çizelge ve mesajlardan bilgi seçme','Bir öğrenci için programına uygun kulübü bul ve nedenini açıkla.']
 ].map(([title,task,example])=>'<div class="topic"><b>'+title+'</b> · '+task+'<div>'+example+'</div></div>').join('')}
</div>
<p>11 Kasım 2026’da uygulanıp yayımlanan <b>6. sınıf matematik</b> sınavının iki oturumunda da yedişer soru var. Örneğin sabah oturumunda bir otopark planı, öğle oturumunda bir servis yolculuğu kaydı kullanılmış. Beşinci sınıfa yalnızca soru kurma biçimini uyarladık. Her yeni soruda verilen bilgiye geri dönmen gerekiyor.</p>
<div class="refs">
 ${link('https://odsgm.meb.gov.tr/www/sss.php','MEB · Soruların sınıfta değerlendirilmesi ve gizlilik')}
 ${link('https://odsgm.meb.gov.tr/www/1-donem-1-yazili-ornek-soru-kitapciklari-2024-2025/icerik/1308/tr','MEB · 5. sınıf ilk yazılı örnekleri, altı ders')}
 ${link('https://odsgm.meb.gov.tr/www/ulke-geneli-1-donem-1ortak-yazili-sinavlari-es-zamanli-olarak-gerceklestirildi/icerik/1766/tr','MEB · Kasım 2026, 6. sınıf matematik oturumları')}
</div>`
