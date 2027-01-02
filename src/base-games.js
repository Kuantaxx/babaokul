// Each route uses the written exam table, including repeated outcomes.
const baseGames=[
 ['FB.5.1.2','Ay pilotu','Ay’ın dönme ve dolanma hareketleri'],
 ['FB.5.1.3','Evre kamerası','Ay’ın evreleri'],
 ['FB.5.1.4','Yörünge ustası','Güneş, Dünya ve Ay modeli'],
 ['FB.5.2.1','Yay laboratuvarı','Dinamometre ile kuvvet ölçümü'],
 ['FB.5.2.3','Uzay kargosu','Kütle ve ağırlık'],
 ['FB.5.2.4','Deney parkuru','Sürtünme ve direnç'],
 ['FB.5.3.1','Hücre avı','Bitki ve hayvan hücreleri'],
 ['FB.5.3.2','Yaşam kulesi','Hücreden organizmaya']
]
const baseRoutes=gameRoutes('fen',baseGames)
const baseLevels=['Hücre','Doku','Organ','Sistem','Organizma']
const baseChains=[
 ['Kalp kası hücresi','Kalp kası dokusu','Kalp','Dolaşım sistemi','İnsan'],
 ['Midedeki düz kas hücresi','Düz kas dokusu','Mide','Sindirim sistemi','İnsan'],
 ['Yapraktaki özümleme hücresi','Özümleme dokusu','Yaprak','Sürgün sistemi','Fasulye bitkisi']
]
const baseFaces=['Dünya','Ay','Güneş']
function baseRound(id,seed){
 let a=(seed+43)*13381+id*719
 const rand=n=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return Math.floor(n*a/4294967296)}
 const mix=values=>{
  const items=values.slice()
  for(let j=items.length-1;j>0;j--){
   const k=rand(j+1)
   ;[items[j],items[k]]=[items[k],items[j]]
  }
  return items
 }
 const make=(ask,answer,hint,why,data)=>({id,ask,answer:answer.map(String),hint,why,...data})
 if(id===0){
  const start=rand(4),turn=1+seed%3
  return make(`Yörüngeye kuzeyden bakıyorsun. Ay, Dünya çevresinde saat yönünün tersine ${turn} çeyrek tur ilerledi. Turuncu işaret yine Dünya’ya baksın. Ay kendi ekseninde aynı yönde ne kadar dönmeli?`,
   [turn,'Eşit'], 'Her çeyrek dolanma için aynı yönde çeyrek dönüş dene.',
   `${turn} çeyrek tur dönünce işaret yine Dünya’ya bakar. Ay’ın bir kez dönmesi ve Dünya çevresinde bir tur atması yaklaşık 27,3 gün sürer. Bu yüzden hemen hemen aynı yüzünü görürüz. Dünya da Güneş çevresinde ilerlediği için aynı evrenin tekrarı yaklaşık 29,5 gün sürer.`,{start,turn})
 }
 if(id===1){
  const from=(seed*3+2)%8,delay=1+Math.floor(seed/8)%3,to=(from+2*delay)%8
  return make(`Modeldeki evreyi adlandır. Sonra yaklaşık ${delay} hafta sonraki görüntüyü bul. Kuzey yukarıda.`,[lunarNames[from],to],
   'Yeni ay, ilk dördün, dolunay ve son dördün arasında yaklaşık birer hafta vardır. Kuzey yukarıdayken büyüyen Ay’ın sağ tarafı aydınlıktır.',
   `Bugün ${lunarNames[from].toLocaleLowerCase('tr')}, yaklaşık ${delay} hafta sonra ${lunarNames[to].toLocaleLowerCase('tr')}. Ay dolanırken Güneş’in aydınlattığı yarısının farklı bölümlerini görürüz.`,
   {from,delay,to,names:mix([0,2,4,6].map(i=>lunarNames[(from+i)%8])),cards:mix([to,(to+2)%8,(to+4)%8,(to+6)%8])})
 }
 if(id===2){
  const large=seed%2===0,order=large?[2,0,1]:[1,0,2],body=seed%3
  return make(`Gök cisimlerini çaplarına göre ${large?'büyükten küçüğe':'küçükten büyüğe'} sırala. Sonra gök cismiyle ilgili hareket sorusunu yanıtla.`,
   [...order,['Güneş’in çevresinde','Dünya’nın çevresinde','Kendi ekseni etrafında'][body]],
   'Dünya, Güneş’ten küçük ve Ay’dan büyüktür. Uydunun hangi gezegenin çevresinde dolandığını düşün.',
   order.map(i=>baseFaces[i]).join(' → ')+'. Dünya, Güneş’in çevresinde dolanır. Ay ise Dünya’nın çevresinde dolanır. Güneş de kendi ekseni etrafında döner.',
   {body,large,items:mix([0,1,2]),motion:mix(['Güneş’in çevresinde','Dünya’nın çevresinde','Kendi ekseni etrafında'])})
 }
 if(id===3){
  const step=[1,2,3,4,5][seed%5],div=seed%2?5:10,pos=1+rand(div-1)
  const fine={div,step,pos},coarse={div,step:step*2,pos:1+rand(div-1)}
  // The selected instrument must have a graduation exactly at the requested load.
  const gauges=mix([fine,coarse]),lastFine=Math.floor(div/2)
  const target=seed%3?step*(2+rand(div-1)):coarse.step*(lastFine+1+rand(div-lastFine))
  const choice=gauges.indexOf(target>div*step?coarse:fine)
  return make(`A ve B dinamometrelerinin gösterdiği kuvvetleri yaz. Sonra ${target} N kuvveti sınırı aşmadan ölçebilen aracı seç. İkisi de uygunsa bölme değeri daha küçük olanı seç.`,
   [...gauges.map(g=>g.pos*g.step),['A','B'][choice]],'En büyük değeri eşit aralık sayısına böl. Bulduğun değeri okun sıfırdan uzaklığı kadar aralıkla çarp.',
   gauges.map((g,i)=>`${i?'B':'A'} için ${g.div*g.step} ÷ ${g.div} = ${g.step} N. Ok sıfırdan ${g.pos} aralık ileride. Ölçüm ${g.pos*g.step} N.`).join(' ')+` ${target} N için ${choice?'B':'A'} uygundur. ${target>fine.step*div?'Diğerinin sınırı aşılır.':'Bu aracın bölme değeri daha küçüktür.'}`,{gauges,target})
 }
 if(id===4){
  const mass=(1+seed%15)*6,dest=seed%2,weight=[10*mass,10*mass/6]
  return make(`Kapalı kasa ${dest?'Dünya’dan Ay’a':'Ay’dan Dünya’ya'} gidiyor. Varış kartına kütleyi ve ağırlığı gir. Yaklaşık hesap için 1 kg kütlenin ağırlığını Dünya’da 10 N, Ay’da bunun altıda biri olarak al.`,
   [mass,weight[dest]],'Kasanın kütlesi (kg) değişmez. Ağırlığı (N) ise bulunduğu yerdeki çekime bağlıdır.',
   `Kütle iki yerde de ${mass} kg. Dünya’da ${mass} × 10 = ${weight[0]} N, Ay’da ${weight[0]} ÷ 6 = ${weight[1]} N.`,{mass,dest,weight})
 }
 if(id===5){
  const kind=seed%3,labels=['A','B','C'],values=mix([2+rand(2),5+rand(2),8+rand(2)])
  const definitions=[
   ['Özdeş üç kızağı farklı kaplamalı yatay pistlerde aynı ilk hızla kaydır. Hava direncini yok say. Durma yollarına göre sürtünmeyi en azdan en çoğa sırala.','Pist kaplaması','Sürtünme büyüdükçe aynı ilk hızla başlayan kızak daha kısa yolda durur.'],
   ['Yükleri açık paraşütlerle 15 m yükseklikten bırak. Her birinin yükle birlikte toplam kütlesi aynı. Yalnız paraşüt alanları farklı. Çizim temsilî ve hareket hızlandırılmıştır. Süreleri tablodan oku. İniş süresine göre hava direncinin etkisini en azdan en çoğa sırala.','Paraşüt alanı','Daha geniş paraşüt aynı hızda daha çok hava direnciyle karşılaşır. Bu deneyde iniş daha uzun sürer.'],
   ['Özdeş cisimleri üç farklı sıvıda aynı sabit hızla yatay çek. Cisimler sıvılara tamamen batmış ve tabana değmiyor. Ölçülen çekme kuvvetlerine göre sıvı direncini en azdan en çoğa sırala.','Sıvının türü','Sabit hızda yatay çekme kuvveti sıvı direncini dengeler. Büyük kuvvet daha büyük direnç gösterir.']
  ]
  const [ask,variable,hint]=definitions[kind]
  const order=[0,1,2].sort((x,y)=>(kind?1:-1)*(values[x]-values[y])).map(j=>labels[j])
  return make(ask,[...order,variable],hint,order.join(' → ')+'. '+hint+' Değiştirilen özellik '+variable.toLocaleLowerCase('tr')+'.',
   {kind,values,items:labels,variable,controls:mix([variable,'Yükün kütlesi',kind===1?'Bırakma yüksekliği':kind===2?'Çekme hızı':'İlk hız'])})
 }
 if(id===6){
  const leaf=seed%2===0
  const parts=leaf?['nucleus','chloro','mito']:['nucleus','vacuole','mito']
  const key=parts[Math.floor(seed/2)%3]
  const task={nucleus:'Hücre faaliyetlerini yöneten',mito:'Besinlerden kullanılabilir enerji elde edilmesinde görev alan',chloro:'Fotosentez yapan',vacuole:'Su ve başka maddeler depolayabilen'}
  return make(task[key]+' yapının üzerindeki işarete dokun. Ardından bu örneğin hangi hücre olduğunu seç.',
   [key,leaf?'Yeşil yaprak':'Yanak içi'],'Mor küre çekirdek, turuncu kıvrımlı yapı mitokondridir. Duvar ve kloroplastları da ara.',
   cellParts[key][0]+'. '+cellParts[key][2]+' '+(leaf?'Bu yeşil yaprak hücresinde duvar ve kloroplastlar var. Her bitki hücresinde kloroplast bulunmaz.':'Yanak içinden alınan bu örnek bir hayvan hücresidir. Duvarı ve kloroplastı yoktur.'),{leaf,key,parts:mix(parts)})
 }
 const chain=seed%3,items=mix([0,1,2,3,4])
 if(items.every((n,i)=>n===i))items.reverse()
 return make('Örneklere dokunarak en basit yapıdan bütün canlıya doğru yaşam kulesini kur.',[0,1,2,3,4],
  'Benzer görevli hücreler dokuyu, farklı dokular organı, birlikte çalışan organlar sistemi oluşturur.',
  baseChains[chain].map((s,i)=>baseLevels[i]+' · '+s).join(' → ')+'.',{chain,items})
}
