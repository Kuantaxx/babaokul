// İl tablosunun satır kodları, TYMM programının kodlarıyla bire bir örtüşmez.
function masalNote(){
 return '<details class="hint"><summary>Masal ve Destanlarımız 1 · Sakarya örnek senaryoları</summary><p>2026–2027 il tablosuna göre üç senaryo hazırlandı. MD kodları il tablosuna aittir. Okulunun duyurduğu kapsamı ve tarihi esas al. Farklı tahminler ve masallar, istenen özellikleri taşıyorsa kabul edilir.</p><div class="refs">'+
 link('https://sakaryaodm.meb.gov.tr/meb_iys_dosyalar/2026_09/6ab661a7283c7977191185_MASALVEDESTANLARIMIZ.pdf','İl soru dağılımı')+link('https://tymm.meb.gov.tr/kitap/296/masal-ve-destanlarimiz-ders-kitabi-1','MEB ders kitabı')+link('https://tymm.meb.gov.tr/ortaokul-masal-ve-destanlarimiz-dersi/unite/1456','TYMM · Masallar I')+'</div></details>'
}
{
 const codes=[]
 function topic(id,name){
  const code='MD.1.'+id
  codes.push(code)
  bank[code]={name,items:[]}
 }
 // Her bir satır bir kitapçığa, her istem bir puanlama ölçütüne karşılık gelir.
 function add(caption,body,...pairs){
  const code=codes.at(-1),items=bank[code].items,fig='tale'+codes.length+'_'+items.length
  const parts=pairs.map(x=>x[0]),keys=pairs.map(x=>x[1])
  const zoom=body.includes('<svg')?'<button type="button" class="zoomBtn" data-act="zoom">Görseli büyüt</button>':''
  figs[fig]='<div class="case sourceCase" lang="tr"><strong>'+caption+'</strong><div>'+body+'</div>'+zoom+'</div>'
  items.push({caption,fig,parts,keys,a:keys[0],b:keys[1],text:parts.map((p,j)=>letter(j)+' '+p).join('<br>')})
 }
 topic('1.2','Masalın özellikleri')
 add('Yedi kapılı konak','Bir varmış bir yokmuş. Uzak ülkelerin birinde yedi kapılı bir konak varmış. Kapılar her sabah birbirlerine gördükleri düşleri anlatırmış.',
 ['Hangi ifade olayın geçtiği ülkeyi tam olarak bilmemizi engelliyor?','“Uzak ülkelerin birinde” sözüyle ülke adı verilmemiştir.'],
 ['Kapıların davranışının masala nasıl bir özellik kattığını açıklayınız.','Kapıların düş görüp konuşması gerçek yaşamda mümkün değildir. Anlatıya olağanüstülük katar.'])
 add('Takvim yaprağı','Vaktiyle, develer terzi iken bir kız bulutlardan gömlek dikermiş. Gömleği giyen güneş yanığı nedir bilmezmiş.',
 ['Bir arkadaşınız bu olay için kesin bir tarih yazmak istiyor. Metinden yararlanarak ona yanıt veriniz.','“Vaktiyle” ve tekerleme belirli bir tarih bildirmez.'],
 ['Gömleğin yapımında masallara özgü hangi özellik görülür? Gerekçenizi yazınız.','Bulut kumaş gibi dikilemez. Bu hayalî ayrıntı olağanüstülük örneğidir.'])
 add('Eksik sayfa','Az gitmiş, uz gitmiş, arpa boyu yol gitmiş. Bir de bakmış ki ay, gölden çıkıp onunla yürümeye başlamış.',
 ['Yolculuğu anlatan kalıplaşmış sözü yazınız.','“Az gitmiş, uz gitmiş, arpa boyu yol gitmiş.”'],
 ['Ayın göle yansıması ile bu parçadaki olay arasında nasıl bir fark vardır?','Yansıma gerçekte görülebilir. Ayın sudan çıkıp yürümesi masala özgü olağanüstü bir olaydır.'])
 add('Anlatıcının vedası','Kızın dokuduğu halı kanatlanıp onu evine götürmüş. Onlar ermiş muradına, biz çıkalım kerevetine.',
 ['Son cümlenin masaldaki görevini açıklayınız.','Kalıplaşmış bir bitiş sözüyle masalı sonlandırır ve kahramanların dileğine kavuştuğunu bildirir.'],
 ['Halı, günlük hayattaki halılardan hangi yönüyle ayrılır? Bu hangi özelliği gösterir?','Kanatlanıp yolcu taşır. Bu, masalın olağanüstü yönünü gösterir.'])
 add('Müzenin ses kaydı','Evvel zaman içinde, kalbur saman içinde, bir dağın ardında bir köy varmış. Köylüler geceleri yıldızları toplayıp fenerlerine koyarmış.',
 ['Bu kaydın başlangıcındaki tekerlemeyi bulunuz ve dinleyici üzerindeki etkisini yazınız.','“Evvel zaman içinde, kalbur saman içinde” sözü ritmiyle dikkat çeker ve dinleyiciyi masala hazırlar.'],
 ['Bir ziyaretçi bunun gerçek bir köyün belgeseli olduğunu söylüyor. Hangi iki ayrıntı masal olduğunu düşündürüyor?','Köyün yeri belirsizdir. Yıldızların toplanıp fenere konması olağanüstüdür. Başka gerekçeli iki ipucu da kabul edilir.'])
 add('İki açılış','I. Geçen salı okulun bahçesinde bir kirpi gördük.<br>II. Zamanın birinde, bir kirpi sırtındaki dikenlerle göğün söküklerini dikermiş.',
 ['Zaman ifadelerini karşılaştırarak hangi girişin masala daha uygun olduğunu açıklayınız.','II. girişte “Zamanın birinde” belirsizlik bildirir. İlkinde belli bir güne gönderme vardır.'],
 ['Kirpiyle ilgili hangi ayrıntı seçiminizi güçlendirir? Neden?','Gökyüzünü dikenleriyle dikmesi olağanüstüdür. Bir kirpi görmek ise gündelik bir olaydır.'])

 topic('1.3','Kahraman, yer, zaman ve olay')
 const stories=[
 ['Kırık çan','Bir kış sabahı çoban Ela, yaylada sürüsünün çanını kaybetmiş. Bir saksağan onu çanın düştüğü çalıya götürmüş.','Ela ile saksağan','yaylada, bir kış sabahı','Ela çanı kaybeder. Saksağan çalının yerini gösterir.'],
 ['Saklı renk','Bir akşamüstü ressam Ege, sarayın avlusunda boyalarının solduğunu görmüş. Tavus kuşu kanadını sallayınca renkler geri gelmiş.','Ege ile tavus kuşu','sarayın avlusunda, bir akşamüstü','Ege’nin boyaları solar. Kuş kanadını sallayınca renkler geri gelir.'],
 ['Çınarın saati','Gün doğarken köy meydanında dev bir saat durmuş. Zeynep, yaşlı çınarın öğüdünü dinleyip sarkacı hafifçe itmiş. Saat yeniden işlemiş.','Zeynep ile yaşlı çınar','köy meydanında, gün doğarken','Saat durur. Zeynep çınarın önerisiyle sarkacı itince saat çalışır.'],
 ['Kardan mektup','Yılın ilk karı yağarken Elif, dağ evinin önünde erimeye başlayan bir kar mektubu bulmuş. Kuzey yeli üfleyerek mektubu dondurmuş. Elif yazıyı okuyabilmiş.','Elif ile kuzey yeli','dağ evinin önünde, yılın ilk karı yağarken','Mektup erimeye başlar. Kuzey yeli onu dondurur ve Elif yazıyı okur.'],
 ['Gölgelerin oyunu','Bir yaz gecesi göl kıyısında gölgeler kaybolmuş. Fenerci Ulaş, bir kurbağadan suya düşen ışığı çıkarmasını istemiş. Kurbağa ışığı kıyıya taşıyınca gölgeler dönmüş.','Ulaş ile kurbağa','göl kıyısında, bir yaz gecesi','Gölgeler kaybolur. Kurbağa Ulaş’ın isteğiyle ışığı çıkarınca gölgeler geri gelir.'],
 ['Suskun değirmen','Hasat zamanı vadideki değirmenin çarkı dönmez olmuş. Duru, kırlangıcın işaret ettiği dala bakmış. Çarka sıkışan dalı çekince un yeniden akmaya başlamış.','Duru ile kırlangıç','vadideki değirmende, hasat zamanı','Değirmen durur. Kırlangıcın gösterdiği dalı Duru çıkarınca çark döner.']
 ]
 for(const [title,story,who,where,what] of stories)add(title,story,
 [title+' masalında olaya yön veren iki kişi veya varlığı yazınız.',who+'.'],
 ['Olay nerede ve ne zaman geçiyor?',where[0].toLocaleUpperCase('tr')+where.slice(1)+'.'],
 ['Önce sorunu, ardından nasıl çözüldüğünü yazınız.',what])

 topic('1.5','Masaldaki değerleri bugünle karşılaştırma')
 const values=[
 ['İpek kese','Sena, pazarda bulduğu keseyi hiç açmadan tellala götürmüş. Sahibi kesenin desenini anlatınca ona geri vermiş.','dürüstlük','Keseyi kendine almadan sahibine ulaştırır.','Okulda bulduğum kalemliği öğretmene teslim ederim. İkimiz de başkasının eşyasını koruruz. Tellalın görevini bugün öğretmen üstlenir.'],
 ['Son somun','Kış kapıya dayanmış. Fırıncı, kalan tek ekmeğini ikiye bölüp yarısını yolcuya uzatmış.','paylaşma','Az miktardaki yiyeceğinin yarısını yolcuya verir.','Sınıf kitaplığına sevdiğim kitabı bırakırım. İkimiz de elimizdekinden başkasını yararlandırırız. Ben eşya, fırıncı yiyecek paylaşır.'],
 ['Ustanın sözü','Çırak, komşusunun kırık çıkrığını akşama kadar onaracağına söz vermiş. Arkadaşları şenliğe çağırsa da işini bitirip öyle gitmiş.','sorumluluk','Eğlenceyi erteleyip söz verdiği işi tamamlar.','Oyun oynamadan önce grup sunumundaki payımı bitiririm. İkimiz de sözümüzü tutarız. Ben okul görevini, çırak bir onarımı tamamlar.'],
 ['En küçük ses','Orman meclisinde herkes aynı anda konuşmuş. Başkan turna, sözünü bitiremeyen karıncaya dönüp diğerlerinden onu dinlemelerini istemiş.','saygı','Turna, karıncanın da sözünü tamamlamasını sağlar.','Sınıf tartışmasında arkadaşımın sözünü kesmem. İki durumda da herkes dinlenir. Ben kendi sıramı beklerim, turna başkalarını da uyarır.'],
 ['İki ilmek','Dokumacı kız, halısındaki hatayı kimse görmese de gece söküp düzeltmiş. Ertesi sabah yaptığı değişikliği alıcıya anlatmış.','dürüstlük','Gizleyebileceği hatayı düzeltip açıkça söyler.','Takımın puanı fazla yazılınca hakeme söylerim. İkimiz de hatayı saklamayız. Ben sayının düzeltilmesini isterim, dokumacı kendi işini onarır.'],
 ['Yorgun kanatlar','Leylek, kanadı iyileşene kadar kendisine bakan kaplumbağayı unutmamış. Baharda dönünce onun yuvasına taze ot taşımış.','vefa','Gördüğü iyiliği unutmaz ve karşılık verir.','Geçen ay bana ders anlatan arkadaşım hastalanınca notlarımı ona götürürüm. İkimiz de iyiliği hatırlarız. Ben ders notu, leylek ot taşır.']
 ]
 for(const [title,story,value,proof,today] of values)add(title,story,
 [title+' masalındaki davranış hangi değeri yansıtır?','Örneğin '+value+'. Davranışla desteklenen başka uygun bir değer de kabul edilir.'],
 ['Bu değeri gösteren davranışı metinden belirtiniz.',proof],
 ['Bugün aynı değeri gösteren bir olay örneği veriniz. Masalla bir benzerliğini ve bir farkını yazınız.',today])

 // Aynı çizim parçaları tahminde tek bir ipucu, yazmada iki nesneli bir kurgu sunar.
 const objects=[
 ['anahtar','<g transform="rotate(35)"><path fill="#ffc55c" d="M-4 -6V28H11V21H4V16H11V10H4V-6A13 13 0 1 0-4-6Z"/><circle cy="-19" r="5" fill="#fff"/></g>'],
 ['hilal','<path fill="#ffd86b" d="M14-26A29 29 0 1 0 25 16A25 25 0 0 1 14-26Z"/>'],
 ['tüy','<path fill="#8bd3da" d="M-16 19Q-27-9 24-29Q25-15 20-7L9-3L19-3Q12 17-16 19Z"/><path d="M-24 29L12-13M-12 14L-13 2M-6 7L6 5"/>'],
 ['çan','<circle cy="-23" r="6" fill="#ffc86b"/><circle cy="19" r="8" fill="#ed985b"/><path fill="#ffcf60" d="M-24 17C-8 2-24-20 0-20S8 2 24 17Z"/><path d="M-18 10H18M-30-7Q-34 1-30 6M30-7Q34 1 30 6"/>'],
 ['filiz','<path fill="#70c998" d="M0 6Q-26 8-27-16Q-4-16 0 6Q-2-23 25-25Q25 0 0 6Z"/><path d="M0 21V5M-14-6L0 5L14-14"/><path fill="#c79069" d="M-24 26Q0 3 24 26Z"/>'],
 ['yıldız','<path fill="#ffce63" d="M0-30L9-10L30-9L14 6L19 26L0 16L-19 26L-14 6L-30-9L-9-10Z"/><path d="M-7 3Q0 10 7 3M-6-3V-5M6-3V-5"/>']
 ]
 function scene(...ids){
  const mountains='<rect x="2" y="2" width="376" height="112" rx="17" fill="#2b4463"/><path fill="#83b7bf" d="M3 85L46 35L90 82L132 58L211 101L280 78L329 28L377 82V101H3Z"/><path fill="white" d="M30 54L46 35L63 54L50 51L43 58L38 51ZM309 49L329 28L349 50L335 46L330 53L323 46Z"/><path fill="#479c8a" d="M3 87Q72 61 162 93T377 83V98Q377 113 362 113H18Q3 113 3 98Z"/>'
  const sparks=[[22,23],[80,41],[102,15],[278,26],[351,18],[302,55]].map(([x,y])=>'<path transform="translate('+x+' '+y+')" stroke="#ffe4a5" d="M-3 0H3M0-3V3"/>').join('')
  const symbols=ids.map((id,j)=>'<g transform="translate('+(ids.length===1?190:141+j*98)+' 57)"><circle r="44" fill="#fff8de" stroke="#ffdd92"/>'+objects[id][1]+'</g>').join('')
  return svg('380 116',mountains+sparks+symbols,'diagram teachFig taleArt','Gece, iki dağın arasında ışıklı çember içinde görülen '+ids.map(i=>objects[i][0]).join(' ve ')+'.')
 }
 topic('1.6','Görselden ve girişten tahmin')
 const predictions=[
 ['Kilitli geçit','Deniz, köye giden tek geçidin kapısında durmuş. Kilit paslıymış. Başını kaldırınca iki dağ arasında bir ışık görmüş.','Anahtar kapıyı açabilir ama kilidin pası önce temizlenmelidir.','Işıktaki anahtar ve kapıdaki paslı kilit birbirini tamamlıyor.'],
 ['Eksik gece','Gecenin bekçisi gökteki boşluğa bakmış. Ay takvimini tamamlayamazsa köyün bayramı hangi gün kutlayacağını bulamayacakmış.','Bekçi dağlardaki hilali göğe yerleştirir ve ayı yeniden izler.','Görseldeki hilal ve metindeki gökyüzü boşluğu bu tahmini destekliyor.'],
 ['Yarım kalan mektup','Bir kuş, elçiye boş bir kâğıt getirmiş. Elçi, iki köyü barıştıracak mektubu yazmak istemiş ama kalemi yokmuş.','Elçi ışığın içinden düşen tüyü mürekkebe batırıp mektubu yazabilir.','Görseldeki tüy kalem olarak kullanılabilir. Metinde elçinin kalemi yok.'],
 ['Uykudaki vadi','Dağ köyünde herkes derin bir uykuya dalmış. Yalnızca Zümrüt uyanıkmış. Yaşlı bilgenin “Bütün evlere ulaşan bir ses bul.” sözünü hatırlamış.','Zümrüt çanı çalıp bütün köyü uyandırabilir.','Görselde çan var ve bilge herkese ulaşan bir ses istiyor.'],
 ['Taş bahçe','Bir zamanlar vadideki bütün bahçeler taş kesilmiş. Bahçıvan Mina, “Tek bir canlı yaprak bulursan bu büyü bozulur.” diyen rüzgârın peşinden gitmiş.','Mina filizin yapraklarını taş bahçeye değdirir ve bahçe canlanır.','Görülen yeşil filiz, rüzgârın sözünü ettiği canlı yaprağı taşıyor.'],
 ['Yolunu unutan gök','Küçük bir bulut geceleri sürüsünü bulamaz olmuş. Annesinin “En parlak arkadaşın seni eve götürür.” sözünü düşünürken dağların üstüne bakmış.','Gülümseyen yıldız buluta yol gösterip onu ailesine ulaştırabilir.','Işık içindeki yıldız ile annesinin söylediği parlak arkadaş birbirine uyuyor.']
 ]
 predictions.forEach(([title,body,guess,evidence],i)=>add(title,scene(i)+body,
 [title+' masalının devamında ne olabilir? Bir veya iki cümleyle tahmin ediniz.','Girişle tutarlı bir devam yazılır. Örneğin '+guess],
 ['Tahmininizi görselden bir ayrıntı ve girişten bir ipucuyla destekleyiniz.',evidence+' Farklı tahminlerde iki ipucuyla kurulan bağ esas alınır.']))

 topic('1.10','Planlı masal yazma')
 const plans=[
 [0,4,'Bahçenin kilidi','Sabırlı Defne’nin bir bahçeyi kurtarması. Emek verince sonuç alınır.','Evvel zaman içinde, kalbur saman içinde. Defne’nin köyünde kapısı kilitli bir bahçe varmış. Bahçenin anahtarı toprağın altında uyurmuş. Defne günlerce kuru toprağı sulamış. Sonunda bir filiz anahtarı yukarı taşımış. Defne kapıyı açıp bahçeyi yeniden yeşertmiş.','Darısı emek veren herkesin başına.'],
 [1,3,'Gece nöbeti','Cesur tavşanın kaybolanları kurtarması. Başkasına yardım etmek için korkumuzu yenebiliriz.','Bir varmış bir yokmuş. Tepede karanlıktan korkan bir tavşan yaşarmış. Bir gece yavru kuşlar siste kaybolmuş. Tavşan titreyerek hilale tırmanıp çanını çalmış. Yavrular sesi izleyip yuvalarına dönmüş.','Her yuvaya böyle cesur bir dost nasip olsun.'],
 [2,5,'Yıldızın kalemi','Düşünceli Ali’nin okuma sevinci yayması. Bilgi paylaştıkça çoğalır.','Az gittim uz gittim, yıldızlara misafir gittim. Ali her akşam bir yıldızdan masal dinlermiş. Uzak köylerdeki çocuklar yıldızın sesini duyamazmış. Ali sihirli bir tüyle masalları bulutlara yazmış. Çocuklar da göğe bakıp masalları okumuş.','Gökten her çocuğa bir masal düşsün.'],
 [3,0,'İki ustanın kapısı','İş birliğine açık iki ustanın bir geçidi açması. Birlikte düşünmek çözüm getirir.','Bir varmış bir yokmuş. Bir vadide iki usta yaşarmış. Bir gün geçidin kapısı uykuya dalmış ve anahtar dönmemiş. Biri çan çalıp kapıyı uyandırmış. Diğeri anahtarı çevirip yolu açmış.','Birlik olanın yolu hep açık olsun.'],
 [4,1,'Ayın bahçesi','Cömert Selin’in son filizi koruması. Paylaşılan iyilik başkalarına da ulaşır.','Evvel zaman içinde, kalbur saman içinde. Selin, gecesi bitmeyen bir köyde yaşarmış. Son filiz de ışıksızlıktan solmaya başlamış. Selin cebindeki küçük hilali çıkarıp filizin üzerine asmış. Filiz bir gecede büyüyüp köye ışık saçan meyveler vermiş.','Her bahçe iyilikle aydınlansın.'],
 [5,2,'Yamuk kanat','Kararlı bir serçenin yıldıza ulaşması. Vazgeçmeden denemek önemlidir.','Bir varmış bir yokmuş. Uzak bir ormanda kanadı eğri bir serçe yaşarmış. Yere düşen yıldızı taşırken defalarca yorulmuş. Her denemesinde bir tüyü daha ışıkla dolmuş. Sonunda kanatları güçlenmiş ve yıldızı göğe bırakmış.','Dileyen her gönül umuduna kavuşsun.']
 ]
 for(const [a,b,title,plan,tale,wish] of plans)add('Masal atölyesi · '+objects[a][0]+' ve '+objects[b][0],scene(a,b),
 [objects[a][0][0].toLocaleUpperCase('tr')+objects[a][0].slice(1)+' ve '+objects[b][0]+' ile bir masal planlayınız. Başlık, konu, ana fikir ve kahramanın bir özelliğini yazınız.',title+' · '+plan],
 ['İki ögeyi de olayda kullanarak masalınızı 5–7 cümleyle yazınız. Tekerlemeyle başlayıp kahramanı tanıtınız. Bir sorun ve olağanüstü bir çözüm anlatınız.','Döşeme, serim, düğüm ve çözüm birbiriyle bağlantılı olmalı. Her iki öge de kullanılmalı. Örnek metin — '+tale],
 ['Masalınızın iletisine uygun bir dilek cümlesi ekleyiniz.','Örnek dilek — '+wish+' Kendi masalına uygun farklı bir dilek kabul edilir.'])

 topic('2.1','Destan türünü tanıma')
 add('Bir demircinin önerisi · Özet','Ergenekon’a sığınan Türkler zamanla vadiye sığmaz olmuş. Bir demircinin önerisiyle boylar birlikte ateş yakmış. Dağın demirli bölümünü eriterek kendilerine yol açmışlar.',
 ['Kütüphanede bu anlatıyı hangi edebî türün rafına yerleştirirsiniz?','Destan. Ergenekon Destanı adı da kabul edilir.'],
 ['Bir topluluğun kaderini değiştiren olayı göstererek seçiminizi açıklayınız.','Boyların birlikte dağdan çıkışı bütün topluluğun geleceğini değiştirir. Bu ortak mücadelenin olağanüstü biçimde anlatılması destana uygundur.'])
 add('Bozkırın yiğidi · Özet','Küçük yaşta at sürülerini yöneten Oğuz, halkı ve hayvanları tehdit eden güçlü bir gergedanı alt etmek için plan kurar. Olağanüstü yeteneklerini kullanarak halkını bu tehlikeden kurtarır.',
 ['Oğuz’un bu mücadelesi hangi geleneksel anlatı türüne örnektir?','Destan. Oğuz Kağan Destanı adı da kabul edilir.'],
 ['Kahramanın bir özelliğini ve bunu kimin yararına kullandığını belirterek türle ilişkilendiriniz.','Oğuz cesaretini veya üstün becerilerini halkı korumak için kullanır. Toplumu savunan sıra dışı kahraman destana özgü bir ipucudur.'])
 add('Yola çıkan halk · Özet','Uygurların kutsal saydığı dağın kayaları götürülünce ülkede felaketler birbirini izler. Dağdaki canlıların göç çağrısına uyan halk Turfan’a doğru yola çıkar. Bu olay kuşaklar boyunca anlatılır.',
 ['Bir halkın yurt değiştirmesini böyle aktaran geleneksel anlatının türünü yazınız.','Destan. Uygur Göç Destanı adı da kabul edilir.'],
 ['Parçada bir toplumun geçmişiyle olağanüstülüğün nasıl birleştiğini gösteriniz.','Uygurların topluca göçü, dağdaki canlıların dile gelip göç çağrısı yapmasıyla açıklanır.'])
 add('Müze için tür etiketi','Taslak metin — Boylar yurtlarını kurtarmak için omuz omuza verdi. Yiğit, bir sıçrayışta iki tepeyi aştı, kuşatılan obalara haber ulaştırdı. Ozanlar milletin bu zor gününü yüzyıllarca anlattı.',
 ['Müze bu kurmaca parçayı hangi anlatı türüne örnek olarak kullanabilir?','Destan.'],
 ['Haberciyi sıradan bir haberciden ayıran ayrıntıyı bulunuz. Haber neden tüm boyları ilgilendiriyor?','İki tepeyi bir sıçrayışta aşar. Haber yurdun kurtarılması ve obaların ortak savunmasıyla ilgilidir.'])
 add('Yıllık mı, sözlü anlatı mı?','Okul sergisindeki I. kartta bir köyde o yıl kaç ev yapıldığı yazıyor. II. kartta ise bir milletin büyük kıtlığı nasıl atlattığı, tek başına bir dağı yararak su getiren yiğidin öyküsüyle kuşaktan kuşağa aktarılıyor.',
 ['Hangi kart destan örneği olarak sergilenebilir? Olayın kimi etkilediğini belirtiniz.','II. kart. Kıtlık bütün milleti etkiler.'],
 ['Seçtiğiniz karttaki kahramanlık ve aktarım biçimi bu türe nasıl uyuyor?','Yiğidin dağı yarıp su getirmesi olağanüstü bir kurtarma eylemidir. Bu olayın nesiller boyunca anlatılması sözlü geleneğe uygundur.'])
 add('Demirin anısı · Özet','Ergenekon’dan çıkmayı sağlayan geçit açılınca Türk boyları o günü unutmaz. Sonraki yıllarda da ateşte kızdırılmış demiri örs üzerinde döverek çıkışı anarlar.',
 ['Bu anlatının ait olduğu türü ve anılan olayı yazınız.','Destan. Türk boylarının Ergenekon’dan çıkışı anılır.'],
 ['Demir dövmenin ortak geçmişi hatırlatmadaki rolünü açıklayınız.','Geçit demir eritilerek açılır. Törende demir dövülmesi kurtuluşu yeni kuşaklara hatırlatır ve ortak hafızayı yaşatır.'])

 topic('2.2','Destanın özellikleri ve oluşumu')
 add('Karışan arşiv kartları','K — Bir araştırmacı farklı anlatımları toplar, metni yazıya geçirir.<br>L — Büyük bir kuraklık yüzünden boylar göç eder.<br>M — Ozanlar bu göçü yıllarca yeni kuşaklara anlatır.',
 ['Doğal destanın oluşum sırasına göre kart harflerini yazınız.','L → M → K.'],
 ['M ve K kartlarında anlatılan aşamaların adını ve farkını belirtiniz.','M yayılma, K derlemedir. İlkinde anlatı sözlü aktarılır, ikincisinde anlatımlar toplanıp yazıya geçirilir.'])
 add('Kitap fuarında iki eser','Birinci eserin ilk söyleyeni bilinmiyor. Birçok ozan farklı biçimlerde anlatmış. İkinci eseri ise adı bilinen bir şair, ülkesinin bağımsızlık mücadelesini anlatmak için kendisi yazmış.',
 ['Oluşumlarına göre bu iki destanın türlerini sırasıyla yazınız.','Birinci doğal destan, ikinci yapma destandır.'],
 ['İki eserin ortaya çıkışıyla ilgili ayırt edici kanıtları belirtiniz.','Birincisi anonimdir ve sözlü gelenekte biçimlenmiştir. İkincisini belli bir şair kendi eseri olarak yazmıştır.'])
 add('Aynı yiğit, iki anlatıcı','Yüzyıllar önce yaşanan bir savaşı anlatan doğal destanda bir ozan yiğidin nehri atla geçtiğini söyler. Başka bir ozan aynı yiğidin nehrin üzerinden uçarak geçtiğini anlatır.',
 ['Bu farklılık doğal destanın hangi aşamasında ve nasıl ortaya çıkmış olabilir?','Yayılma aşamasında sözlü aktarım sırasında ozanlar anlatıya yeni ayrıntılar katmış olabilir.'],
 ['İkinci anlatıcının eklediği ayrıntı hangi destan özelliğini örneklendirir?','Yiğidin uçması olağanüstülüğü gösterir.'])
 add('Sergi panosuna itiraz','Bir öğrencinin notunda “Kapağında derleyenin adı var. Demek ki bu yapma destan.” yazıyor. Kitabın ön sözünde ise metnin köylerde nesiller boyu anlatıldığı, ilk söyleyenin bilinmediği belirtiliyor.',
 ['Öğrencinin tür kararını ön sözdeki bilgilerle değerlendiriniz.','Bu bir doğal destandır. İlk söyleyen bilinmez ve anlatı kuşaklar boyunca sözlü aktarılmıştır.'],
 ['Derleyen ile yapma destan yazarı arasındaki farkı açıklayınız.','Derleyen var olan sözlü anlatımları toplar. Yapma destan yazarı eseri kendisi oluşturur.'])
 add('Ses arşivindeki eksik kayıt','1. kayıt — Bir savaş yüzünden halk yurdunu terk eder.<br>2. kayıt — Silinmiş.<br>3. kayıt — Bir şair, farklı yörelerdeki anlatımları bir araya getirerek yazıya geçirir.',
 ['Doğal destanın eksik aşamasının adını yazınız. İkinci kayda uygun bir cümle kurunuz.','Yayılma. Örneğin ozanlar halkın göçünü yıllar boyu başka yerlerde anlattılar.'],
 ['Birinci ve üçüncü kayda aşama adları veriniz. İlk olay neden bir destana kaynak olabilir?','İlki ortaya çıkma (çekirdek), sonuncusu derlemedir. Savaş ve göç bütün toplumu derinden etkiler.'])
 add('Şairin not defteri','Bir şair, yıllar önceki bir savunmayı konu alan uzun bir şiir yazmış. Eserine kendi adını koymuş. Dizelerde halkın toyda bir araya gelişini ve koca bir kayayı tek eliyle kaldıran bir yiğidi anlatmış.',
 ['Bu destanı oluşumuna göre sınıflandırınız. Metindeki dayanağınızı belirtiniz.','Yapma destandır. Adı belli bir şair olayı kendisi şiir hâlinde anlatmıştır.'],
 ['Toplumun kültürünü yansıtan bir ayrıntı ile olağanüstü bir ayrıntıyı ayırarak yazınız.','Toyda toplanmak kültürel bir ayrıntıdır. Yiğidin dev kayayı tek elle kaldırması olağanüstüdür.'])

 topic('2.4','Masal ve destanı karşılaştırma')
 const pairs=[
 ['İki dağ','Bir varmış bir yokmuş. Bir terzi, dağın cebinden aldığı iplikle kendine görünmez bir ceket dikmiş.','Türk boyları Ergenekon’dan birlikte çıkabilmek için dağın demirli kısmını eritip yol açmış.','Terzi kendisine ceket diker. Türk boyları topluca çıkış yolu arar.','Dağın cebi ve görünmez ceket ile dağdaki demirin eritilerek geçit açılması olağanüstü anlatımlardır.'],
 ['İki yolculuk','Uygurlar, dağdaki canlıların dile gelip göç çağrısı yapmasıyla yeni bir yurda yönelmiş.','Evvel zaman içinde bir kız, konuşan bir sincabın sırtında kayıp oyuncağını aramaya çıkmış.','Kız oyuncağını arar. Uygurlar yurt değiştirir.','Sincap ile dağdaki canlılar konuşur.'],
 ['Gücün sırrı','Vaktiyle uzak bir ülkede çocuk, sihirli tarağını sallayarak saçını bir anda göğe uzatmış.','Oğuz Kağan sıra dışı gücü ve zekâsıyla halkını tehlikeye düşüren canavarı alt etmiş.','Çocuk kendi saçını uzatır. Oğuz halkını korur.','Birinde sihirli tarak, diğerinde üstün güç taşıyan kahraman olağan dışı işler başarır.'],
 ['İki haberci','Kurmaca bir anlatıda yiğit, bir adımda koca bir dağı aşıp yurdunu savunan boylara zafer haberini götürür. Ozanlar onu nesillerce anar.','Bir varmış bir yokmuş. Minik fare, bir ceviz kabuğuyla denizi geçip ninesine doğum gününü kutlayan bir haber götürmüş.','Fare ninesini sevindirir. Yiğit bütün boylara zaferi haber verir.','İki haberci de sıra dışı biçimde yol alır. Biri ceviz kabuğunda denizi geçer, diğeri tek adımda dağı aşar.'],
 ['Kimin yolu?','Uzak bir ülkede, vaktiyle bir kız buluttan merdiven yapmış. Merdivene tırmanıp kaçan uçurtmasını yakalamış.','Bir milletin büyük göçünü anlatan kurmaca bir parçada, bir kartal kanatlarını açınca bütün bir halkın geçebileceği bir köprü oluşmuş. Ozanlar göçü nesillerce söylemiş.','Kız kendi uçurtmasını alır. Göç eden halk yeni yola geçer.','Bulutun merdiven olması ve kanatların halka köprü oluşturması olağanüstüdür.'],
 ['İki ışık','Kurmaca bir anlatıda, vatanı için nöbet tutan bir yiğidin kalkanı güneş gibi parlayıp bütün orduya gece yol gösterir. Halk bu kurtuluşu yüzyıllarca anlatır.','Bir varmış bir yokmuş. Bir gece ateş böceği, yıldızdan ödünç aldığı ışıkla kaybolan tekini arayan bir terliğe yol göstermiş.','Terlik eşini arar. Yiğit orduya yol göstererek yurdunu korur.','Kalkanın orduyu aydınlatması ve yıldızın ışığını ödünç vermesi olağanüstüdür.']
 ]
 pairs.forEach(([title,first,second,aim,common],i)=>add(title,'<b>I.</b> '+first+'<br><b>II.</b> '+second,
 [title+' başlıklı karttaki iki parçadan hangisi masal, hangisi destan özellikleri taşır?',i%2?'I destan, II masal özellikleri taşır.':'I masal, II destan özellikleri taşır.'],
 ['Bu iki parçada amaçlar ve olaydan etkilenenler nasıl farklılaşıyor?',aim],
 ['Ortak bir özelliği her parçadan bir örnekle açıklayınız.',common+' İki örnekle desteklenen başka bir ortak özellik de kabul edilir.']))
 tables.masal=[[2,4,7],[1,3,5,6,7],[0,1,2,4,5,6]].map(row=>row.map(i=>codes[i]))
}
const count=Object.values(bank).reduce((n,g)=>n+g.items.length,0)
