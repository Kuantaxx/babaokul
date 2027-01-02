function mathReading(n){
 const ones=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz']
 const tens=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan']
 const group=v=>[v>=200?ones[Math.floor(v/100)]:'',v>=100?'yüz':'',tens[Math.floor(v/10)%10],ones[v%10]].filter(Boolean).join(' ')
 return ['','bin','milyon','milyar'].map((u,i)=>{
  const v=Math.floor(n/1000**i)%1000
  return v?((i===1&&v===1?'':group(v)+' ')+u).trim():''
 }).reverse().filter(Boolean).join(' ')
}

// Append-only IDs preserve the questions in earlier attempts.
const extraMath={}
{
 const fmt=n=>n.toLocaleString('tr-TR').replaceAll('.',' ')
 function shape(n,labels,breakKind){
  const pts=Array.from({length:n},(_,j)=>[134+67*Math.sin(2*Math.PI*j/n),94-67*Math.cos(2*Math.PI*j/n)])
  const path='M'+pts.join('L')+(breakKind===1?'':breakKind===2?'Q65 4 134 27':'Z')
  const tags=pts.map(([x,y],j)=>words(134+(x-134)*1.24,99+(y-94)*1.24,labels[j],14)).join('')
  return svg('268 190',draftingPad(268,190)+'<path d="'+path+'" fill="'+(breakKind?'none':'#abece2')+'" stroke="#116882" stroke-width="3"/>'+pts.map(([x,y])=>peg(x,y)).join('')+tags,'diagram pins','Köşeler '+labels+' sırasındadır. '+['Kapalı şekil.','Son köşe ilkine bağlı değil.','Kapanış eğri bir çizgidir.'][breakKind])
 }
 function make(code,f,s,j){
  const a=f-7,u=a*5+s,t=2*u+j
  const site=[
   ['Bilim şenliği','Kitap fuarı','Oyun festivali','Spor günü','Bahar şenliği'],
   ['Kaşifler kulübü','Doğa kampı','Orman okulu','İzci kampı','Botanik bahçesi'],
   ['Tasarım atölyesi','Okul tiyatrosu','Okul müzesi','Resim sergisi','Bilim atölyesi'],
   ['Sıfır atık projesi','Okul bahçesi','Kardeş okul','Okuma projesi','Kütüphane haftası']
  ][a][s]
  const place=['Okul','İlçe','Şehir','Bölge'][a]
  switch(code){
   case 'MAT.5.3.5':{
    const n=4+a+(s===4?1:0),letters='ABCDEFGH'.slice(0,n),k=s===4?2:1
    const last=letters.at(-1)
    return [site+' rozeti',`Tasarım ekibi ${n} köşeli bir rozet hazırlıyor. Kesim makinesi yalnızca çokgen biçimindeki sınırları kesebiliyor.`,shape(n,letters,k),
     `Makine ${n} köşeli bu tasarımı kesebilir mi? Şekilden kanıt göster.`,k===1?`Hayır. ${last} ile A birleşmediği için sınır açık kalmış.`:`Hayır. ${last} ile A arasındaki çizgi eğridir.`,
     'Köşeleri taşımadan tek bir düzeltme yap. Oluşan çokgeni adlandır.',`${k===1?'Eksik kenarı tamamlarım':'Eğriyi silerim'}. ${last} ile A arasına doğru parçası çizince ${n} kenarlı bir ${['','','','','dörtgen','beşgen','altıgen','yedigen','sekizgen'][n]} oluşur.`,
     ['Sınırı A’dan başlayarak izle. Başlangıca geri gelebiliyor musun?', 'Her bağlantının bir doğru parçası olup olmadığını incele.', 'Düzeltmeden sonra köşe sayısı ile kenar sayısının eşit olduğunu kontrol et.']]
   }
   case 'MAT.5.3.6':{
    const n=5+a+(s===4?1:0),letters='ABCDEFGHK'.slice(0,n),p=(s+a)%n
    const v=letters[p],other=[...letters].filter((x,i)=>![p,(p+1)%n,(p+n-1)%n].includes(i))
    const edges=[letters[(p+n-1)%n],letters[(p+1)%n]]
    return [site+' ışıkları',`Şekildeki sahnenin her köşesine bir lamba konuyor. ${v} lambasından diğer bütün lambalara düz kablolar çekilecek.`,shape(n,letters,0),
     `${v} köşesinden çıkan hangi iki kablo sahnenin kenarındadır?`,edges.map(x=>v+x).join(' ve ')+' kenardır.',
     'Sahnenin içinden geçen kabloları adlandır. Kaç tane olduğunu açıkla.',other.map(x=>v+x).join(', ')+' köşegendir. '+n+' − 3 = '+other.length+' köşegen vardır.',
     [`${v} harfinin hemen önündeki ve arkasındaki köşeleri bul.`,`${edges.join(' ve ')}, ${v} köşesinin komşularıdır. Bu nedenle ${v} ile bu köşeleri birleştiren kablolar kenarlar üzerindedir.`,`${n} köşeden başlangıcı ve iki komşuyu çıkar. Geriye ${other.length} hedef kalır.`]]
   }
   case 'MAT.5.3.7':{
    const x=4+u+j,y=x+[0,1,2][(u+j)%3],d=(u+j)%3===0?x:x+1+(j?1:0)
    const lengths=[x,y,d],different=new Set(lengths).size
    const label=['','eşkenar','ikizkenar','çeşitkenar'][different]
    const point='C'
    if(j){
     const length=2*(x+y),roll=length+3+s
     return [site+' · Uçurtma iskeleti',`Merkezleri A ve B olan çemberlerin yarıçapları sırasıyla ${x} ve ${y} cm’dir. C ile D kesişim noktalarıdır. Uçurtmanın dış sınırı A–C–B–D–A yoludur. Elde ${roll} cm şerit var.`,circlePair(x,y,d,'both','cm',Math.min(16,320/(x+y+d))),
      `ABC ve ABD üçgenlerinin kenar uzunluklarını karşılaştır. AB = ${d} cm olduğuna göre bu üçgenler kenarlarına göre hangi türdedir?`,`AC = AD = ${x} cm, BC = BD = ${y} cm. Ortak kenar AB = ${d} cm. Her iki üçgenin de kenarları ${x}, ${y} ve ${d} cm olduğundan ikisi de ${label} üçgendir.`,
      'Yalnızca dış sınıra bir sıra şerit yapıştırılırsa kaç santimetre şerit kalır?',`${roll} − ${length} = ${roll-length} cm kalır.`,
      ['C ve D iki çemberin de üzerindedir. Aynı merkezden çizilen yarıçaplar eşittir.',`AB içeride kalır. Dışarıda iki çift yarıçap var. 2 × (${x} + ${y}) = ${length} cm.`,`Toplam şeritten kullanılanı çıkar → ${roll} − ${length} = ${roll-length} cm.`]]
    }
    return [site+' · Çember deseni',`İki çemberin merkezleri A ve B, kesişimleri C ve D’dir. A merkezli çemberin yarıçapı ${x} cm, B merkezlinin ${y} cm’dir. Ekip AB${point} üçgeninin çevresine bir sıra ip gerecek.`,circlePair(x,y,d,'both','cm',Math.min(16,320/(x+y+d))),
     `Yarıçapları ${x} cm ve ${y} cm olan çemberlerde A${point} ve B${point} uzunluklarını gerekçeleriyle yaz.`,`${point} iki çemberin de üzerindedir. A${point} = ${x} cm ve B${point} = ${y} cm.`,
     `AB${point} üçgeninin kenarlarına göre türünü ve gerekli ip uzunluğunu bul.`,`Kenarlarına göre ${label} üçgendir. İp uzunluğu ${x} + ${y} + ${d} = ${x+y+d} cm.`,
     [`Merkezden ${point} noktasına olan uzaklık o çemberin yarıçapıdır.`,`Şekilde AB = ${d} cm. ${['','Üç kenar eşit.','Yalnızca iki kenar eşit.','Üç uzunluk farklı.'][different]}`,`İp sadece üç kenarı izler. Bu nedenle iki yarıçapa merkezler arası ${d} cm’yi de ekle.`]]
   }
   case 'MAT.5.1.1':{
    const million=104+u*13,thousand=12+u*3,n=million*1000000+thousand*1000+36+u
    if(!j&&a===1){
     const wrong=n+9*thousand*1000
     return [site+' · Kayıt denetimi',`Gözlem uygulamasında kayıt kodu “${mathReading(n)}” diye okundu. Deniz, kodu ${fmt(wrong)} olarak yazdı.`,'',
      `Deniz’in ${fmt(wrong)} kaydında hangi bölük yanlış? Doğru numarayı yaz.`,`Binler bölüğü hatalı. Doğru numara ${fmt(n)}.`,
      'Yazılan sayı doğru sayıdan ne kadar fazla? İşlemini göster.',`${fmt(wrong)} − ${fmt(n)} = ${fmt(wrong-n)}.`,
      [`Okunan binler bölüğü ${thousand} olduğundan üç haneli kutuya 0${thousand} yaz.`,`Deniz bunun yerine ${thousand*10} yazmış. Diğer iki bölük aynı.`,`${thousand*10} − ${thousand} = ${thousand*9}. Birim bin olduğu için 1 000 ile çarp.`]]
    }
    if(!j&&a===3)return [site+' · Silinen sayaç',`Kitap kampanyası sayacında milyonlar bölüğü ${million}, binler bölüğü ${thousand}, birler bölüğü ${36+u} olarak bildirildi. Ekranda iki sıfır silinmiş.`,'',
     `Milyonlar bölüğü ${million} olan değeri sıfırları yerleştirerek rakamla yaz.`,fmt(n)+'.',
     'Sayının okunuşunu yaz. Eklediğin sıfırların basamak adlarını belirt.',mathReading(n)+'. Yüz binler ve yüzler basamakları sıfırdır.',
     ['En soldaki bölük dışında her bölüğü üç rakamla göster.',`${million} | 0${thousand} | 0${36+u} biçiminde yerleştir.`,'Okurken sıfırları seslendirme. Milyon ve bin sözcüklerini ait oldukları bölüklerden sonra söyle.']]
    if(!j)return [site+' · Dijital arşiv',`${place} arşivindeki bir görselin kayıt numarası ${fmt(n)}. Sunucu bu numarayı okuyup binler bölüğünü denetleyecek.`,'',
     `${fmt(n)} numarasını yazıyla yaz.`,mathReading(n)+'.',
     'Binler bölüğünü üç rakamla göster. Bu bölüğün sayıya katkısını bul.',`${String(thousand).padStart(3,'0')} bölüğü ${fmt(thousand*1000)} değerindedir.`,
     [`Sağdan üçerli ayır → ${fmt(n)}.`,`Soldan sağa ${million} milyon, ${thousand} bin ve ${36+u} olarak oku.`,`Binler bölüğündeki ${thousand} sayısını 1 000 ile çarp. Baştaki sıfır, bölüğün yerini korur.`]]
    const m=(a+2)*1e9+(s+4)*1e6+(u+2)*1000+8
    return [site+' · Veri sayacı',`Sistemdeki toplam veri sayısı “${mathReading(m)}” olarak okundu.`,'',
     `${place} veri merkezinin sayacındaki sayıyı rakamla yaz. Bölükleri boşlukla ayır.`,fmt(m)+'.',
     'Sayaca bir milyon daha eklenirse hangi bölük değişir? Yeni sayıyı yaz.',`Milyonlar bölüğü ${s+4} yerine ${s+5} olur. Yeni sayı ${fmt(m+1e6)}.`,
     [`Milyarlar, milyonlar, binler ve birler için dört kutu aç.`,`İlk kutudan sonra her kutuya üç rakam yaz → ${fmt(m)}.`,`1 000 000 ekle. Son iki bölüğün değişmediğini doğrula.`]]
   }
   case 'MAT.5.1.2':{
    const things=['kitap','pusula','madalya','defter'],thing=things[a]
    if(j){
     const size=12+a*3,buses=5+s+a,rem=2+s,n=buses*size+rem
     if(a===2)return [site+' · Madalya takımları',`Atölyede ${n} madalya var. Her takım için ${size} madalya gerekir. Takımlara eksik set verilemez.`,'',
      `${n} madalya ile en çok kaç takıma tam set verilebilir?`,`${n} ÷ ${size} işleminde bölüm ${buses}, kalan ${rem}. Tam set alabilen takım sayısı ${buses}.`,
      'İki takıma daha tam set vermek için en az kaç madalya üretilmeli?',`2 × ${size} − ${rem} = ${2*size-rem} madalya.`,
      [`${buses} × ${size} = ${size*buses} madalya ayrılır.`,`${n} − ${size*buses} = ${rem} madalya kalır.`,`İki takım için gereken ${2*size} madalyadan elde kalan ${rem} taneyi çıkar.`]]
     return [site+' · Paketleme',`Dağıtım için ${n} ${thing} hazırlandı. Her kutuya en fazla ${size} ${thing} sığıyor.`,'',
      `${n} ${thing} ile kaç kutu tamamen dolar? Kaç tane ürün artar?`,`${n} ÷ ${size} işleminde bölüm ${buses}, kalan ${rem}.`,
      'Tüm ürünler için gereken en az kutu sayısını ve boş kalan yer sayısını hesapla.',`${buses+1} kutu gerekir. Son kutuda ${size-rem} yer boş kalır.`,
      [`${buses} × ${size} = ${size*buses} ürün tam kutulara girer.`,`${n} − ${size*buses} = ${rem} ürün için bir kutu daha aç.`,`Kontrol et → ${buses+1} × ${size} − ${n} = ${size-rem} boş yer.`]]
    }
    const pack=18+s*3+a,units=12+u,extra=47+t,used=86+u*3,total=pack*units+extra
    if(a===1||a===3)return [site+' · Kayıp koli etiketi',`Depoya eşit sayıda ${thing} içeren ${pack} koli ve ayrıca ${extra} ${thing} geldi. ${used} tanesi dağıtıldıktan sonra ${total-used} ${thing} kaldı. Koli etiketi kayıp.`,'',
     `Dağıtım öncesinde kaç ${thing} vardı? ${pack} kolideki toplamı bul.`,`${total-used} + ${used} = ${total}. Kolilerde ${total} − ${extra} = ${pack*units} tane vardı.`,
     'Bir kolide kaç ürün olduğunu bul ve sonucunu kontrol et.',`${pack*units} ÷ ${pack} = ${units}. Kontrol → ${pack} × ${units} + ${extra} − ${used} = ${total-used}.`,
     ['Geriye doğru çalış. Dağıtılanları elde kalanlara ekle.',`Ayrı gelen ${extra} taneyi çıkarınca sadece kolilerde bulunanlar kalır.`,`${pack*units} ürünü ${pack} koliye eşit böl. Bulduğun ${units} sayısını ilk öyküde yerine koy.`]]
    return [site+' · Stok listesi',`${place} deposuna her birinde ${units} ${thing} bulunan ${pack} koli ve ayrıca ${extra} ${thing} geldi. Gelenlerden ${used} tanesi dağıtıldı.`,'',
     `${pack} koli ve tek tek gelenleri sayarsan dağıtımdan önce toplam kaç ${thing} vardır?`,`${pack} × ${units} + ${extra} = ${total}.`,
     'Gelen ürünlerden kaç tane kaldı? Ters işlemle kontrol et.',`${total} − ${used} = ${total-used}. Kontrol → ${total-used} + ${used} = ${total}.`,
     [`Koliler için ${pack} × ${units} = ${pack*units}.`,`Tek tek gelen ${extra} ürünü ekle. ${total} ürün olur.`,`Dağıtılan ${used} ürünü çıkar. Kalanla dağıtılanın toplamı başlangıç sayısını vermeli.`]]
   }
   case 'MAT.5.4.1':{
    const w=5+u,h=w+7+s+a,p=2*(w+h),gap=2+s
    if(a===2||a===3)return [site+' · Sergi alanı',`Çevresi ${p} m, kısa kenarı ${w} m olan dikdörtgen bir sergi alanı kuruldu. Aynı uzunluktaki çitle ikinci bir dikdörtgen oluşturulacak. Yeni kısa kenar ${gap} m daha uzun olacak.`,'',
     `İlk alanın ${p} metrelik çevresinden uzun kenarı hesapla.`,`${p} ÷ 2 − ${w} = ${h} m.`,
     'Yeni alanın iki farklı kenar uzunluğunu bul. Aynı çitin yeterli olduğunu göster.',`Yeni kenarlar ${w+gap} m ve ${h-gap} m. Çevre 2 × (${w+gap} + ${h-gap}) = ${p} m.`,
     [`Çevrenin yarısı her iki planda da ${p/2} m olur.`,`Kısa kenar ${w} + ${gap} = ${w+gap} m olur.`,`Toplam sabit kaldığı için uzun kenarı aynı miktarda kısalt → ${h} − ${gap} = ${h-gap} m.`]]
    return [site+' · Çit planı',`Dikdörtgen etkinlik alanının çevresi ${p} m, kısa kenarı ${w} m. Girişte ${gap} m açıklık bırakılacak.`,'',
     `Çevresi ${p} m olan alanın uzun kenarını bul ve işlemini açıkla.`,`${p} ÷ 2 − ${w} = ${h} m.`,
     'Kalan sınır boyunca iki sıra ip gerilecek. Kaç metre ip gerekir?',`(${p} − ${gap}) × 2 = ${2*(p-gap)} m.`,
     [`İki uzun ve iki kısa kenar var. Bir uzun ve bir kısa birlikte ${p/2} m eder.`,`${p/2} − ${w} = ${h}. Kontrol → 2 × (${w} + ${h}) = ${p}.`,`Kapı boşluğunu her sırada çıkar. Bir sıra ${p-gap} m olduğundan iki katını al.`]]
   }
   case 'MAT.5.4.2':{
    const w=7+a,h=5+(a%3),n=w*h
    const [pattern,built,why]=[['block',6,'2 × 3'],['mosaic',12,'3 × 4'],['tiles',8,'2 × (2 × 2)'],['block',6,'2 × 3']][a]
    return ['Seramik panosu',`Panonun her karesi 1 cm² büyüklüğünde. Koyu renkli kareler daha önce kaplandı. Kalanlara da birer seramik yerleştirilecek.`,grid(w,h,pattern),
     `Bir satırı ${w} kare olan panonun alanını hesapla. Satır sayısını çizimden bul.`,`${w} × ${h} = ${n} cm².`,
     'İşi bitirmek için kaç seramik daha gerekli? Neden?',`${why} = ${built} kare hazır. ${n} − ${built} = ${n-built} seramik gerekir.`,
     [`Bir sırada ${w} kare var. ${h} sıranın tamamını saymak için çarp.`,`Koyu bölümü say → ${why} = ${built}. Bu kareleri tekrar kaplama.`,`Kontrol → ${n-built} + ${built} = ${n} kare.`]]
   }
   default:throw Error(code)
  }
 }
 for(let f=7;f<=10;f++)extraMath[f]=tables.mat.map((row,s)=>{
  const repeats={}
  return row.map((code,i)=>{
   const j=repeats[code]||0
   repeats[code]=j+1
   const [caption,story,picture,p1,a,p2,b,steps]=make(code,f,s,j)
   const fig='mathMore'+f+'_'+s+'_'+i
   figs[fig]='<div class="case sourceCase"><strong>'+caption+'</strong><div>'+story+'</div>'+picture+(picture?'<button class="zoomBtn" data-act="zoom">Görseli büyüt</button>':'')+'</div>'
   const text='a) '+p1+'<br>b) '+p2
   const idx=bank[code].items.push({caption,fig,text,parts:[p1,p2],keys:[a,b],a,b,steps})-1
   return {code,idx}
  })
 })
}
function workedSolution(q){
 const answers=q.keys||[q.a,q.b]
 const math=q.code.startsWith('MAT.')
 const steps=q.steps||[coachHint(q.code),...answers]
 return '<details class="worked"><summary>'+icon('book')+(math?'Adım adım çözüm':'Çözümü ve örnek yanıtı gör')+'</summary><ol>'+steps.map(v=>'<li>'+v+'</li>').join('')+'</ol>'+(q.steps?'<p><b>Sonuç</b> · '+answers.join(' ')+'</p>':'')+'</details>'
}
const count=Object.values(bank).reduce((n,g)=>n+g.items.length,0)
