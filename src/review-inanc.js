// Preserve original stimuli for previously completed sheets.
function reviewInancFigure(id, ...changes){
 const split=id.lastIndexOf('_'), code=id.slice(0,split)
 const item=(code===bonusCode?supplemental:bank[code]).items[Number(id.slice(split+1))]
 const fig='inanc_'+id
 let body=figs[item.fig]
 for(const [from,to] of changes){
  if(!body.includes(from))throw Error(id+' '+from)
  body=body.replace(from,to)
 }
 figs[fig]=body
 reviewWritten(id,{fig})
}
// DKAB 5 – Namaz, İhlâs suresi ve doğadaki düzen
reviewWritten('DKAB.5.2.1_4',{parts:['Ayete göre namazın iki özelliğini yaz.','Takvimin ne işe yaradığını bir cümleyle anlat. Cümlende beş namaz vaktini gün içindeki sırasıyla belirt.']})
reviewWritten('DKAB.5.2.2_13',{
 parts:['L kartının başlangıç tekbirinden sonraki ayakta duruşu gösterdiğini düşün. Kartları ilk secdeye kadar sırala. İlk üç uygulamanın adını yaz.','K ve M kartlarındaki hareketlerin adlarını yaz. Namazın sonundaki oturuşa ne denir?'],
 keys:['P – L – N – K – M. İftitah tekbiri, kıyam, kıraat.','K rükû, M secdedir. Son oturuşa ka‘de-i ahîre denir.']
})
reviewInancFigure('DKAB.5.1.2_5',['yağmurun toprağı beslediğini','yağmurun toprağı ıslattığını'])
reviewWritten('DKAB.5.2.1_5',{parts:['Üç namazı Hanefi mezhebine göre farz, vacip veya sünnet olarak sınıflandır.','Bir arkadaşın bütün namazların yalnızca ramazanda kılındığını düşünüyor. Sabah namazı ile teravihin ne zaman kılındığını açıklayarak ona cevap ver.']})
reviewWritten('DKAB.5.2.2_15',{keys:['Hadesten taharet, necasetten taharet, vakit.','Setr-i avret, istikbâl-i kıble, niyet.']})
reviewWritten('DKAB.5.2.2_16',{parts:['Kartları namazdaki sıraya göre diz. Her kartta anlatılan uygulamanın adını yaz.','K kartında sözü edilen ayakta duruşun ve namaza başlarken alınan tekbirin adlarını yaz.']})
reviewWritten('DKAB.5.2.3_16',{keys:['Dayanışmayı güçlendirmiştir. Mahalle sakinleri komşularını birlikte ziyaret edip ihtiyaçlarını sormuşlardır.','Örneğin komşular bir ailenin alışveriş masrafını paylaşabilir. Böylece ailenin yükü hafifler ve karşılıklı güven artar.']})
reviewWritten('DKAB.5.2.3_17',{parts:['İki günlük kaydında namazın ve namaza hazırlığın hangi yararları öne çıkıyor?','Salı günü özür dilemek arkadaşlık ilişkisini nasıl etkileyebilir? Nedenini açıkla.']})
reviewWritten('DKAB.5.2.2_17',{parts:['Öğle, akşam ve yatsı namazlarının farzları kaçar rekâttır?','Akşam namazının farzı sabah namazının farzından kaç rekât fazladır? Namazdaki son oturuşun adı nedir?']})
reviewInancFigure('DKAB.5.1.2_2',['yağmur toprağı besler. Tohum filizlenir, başak olur.','yağmur toprağı ıslatır. Uygun koşullarda buğday tanesi filizlenir. Bitki büyüyüp başak verir.'],['son cümleyi','son iki cümleyi'])
reviewWritten('DKAB.5.1.2_2',{a:'Örneğin yağmurun buğdayın gelişmesi için gerekli suyu sağlaması, İslam inancına göre evreni ölçüyle yaratan Allah’ın varlığına işaret eder.'})
reviewWritten('DKAB.5.1.4_2',{text:'Panodaki yanlış cümleyi İhlâs suresine göre düzelt. Düzelttiğin cümle ile panodaki ilk cümle Allah’ın hangi isimlerini anlatır? Sırayla yaz.'})
reviewWritten('DKAB.5.2.2_9',{text:'Yolcunun davranışları namaza hazırlığın hangi iki şartıyla ilgilidir? Her birini açıkla.',a:'Yolcu namaz vaktinin girip girmediğini kontrol ediyor. Vakit şartı, o namazın zamanının gelmiş olmasıdır.'})
reviewWritten('DKAB.5.2.4_3',{text:'Tahiyyat duasının selam bölümünde Hz. Muhammed için neler dilenir? Şehadet bölümünde onunla ilgili hangi inanç dile getirilir?'})
reviewWritten('DKAB.5.2.2_2',{a:'Abdest almak hadesten taharetle, yani ibadet için gereken hükmî temizlikle ilgilidir.'})
reviewWritten('DKAB.5.2.2_7',{a:'İki davranış farklı şartlarla ilgilidir. Abdest almak hadesten taharet, yani ibadet için gereken hükmî temizlik kapsamındadır.'})
reviewWritten('DKAB.5.2.3_0',{text:'Eren, namaz vakitlerini dikkate alarak oyun ve ödev saatlerini planlıyor. Bu alışkanlık hangi iki beceriyi geliştirebilir? Birer örnekle açıkla.'})
reviewWritten('DKAB.5.2.3_4',{text:'Namaz kılmak, bir kişinin dürüst ve sabırlı davranmasına nasıl katkı sağlayabilir? Her biri için birer örnek ver.',a:'Allah’a karşı sorumluluğumu hatırlamak beni dürüst davranmaya yöneltebilir. Örneğin bulduğum bir eşyayı sahibine geri veririm.'})
reviewWritten('DKAB.5.1.2_1',{text:'Bir öğrenci bahçede yetişen buğdayın güneş ışığından, sudan ve topraktaki minerallerden yararlandığını öğreniyor. İslam inancına göre bu örneği yaratıcı ve tevhit kavramlarıyla nasıl açıklarsın?',a:'Bitkinin ihtiyaçlarıyla çevre koşulları arasındaki uyum, her şeyi bir ölçüyle yaratan Allah’ın varlığına işaret olarak yorumlanır.',b:'Tevhit, Allah’ın bir ve tek olduğuna inanmaktır. Farklı varlıkların bir düzen içinde birbirini tamamlaması bu inançla ilişkilendirilir.'})
reviewWritten('DKAB.5.1.1_1',{a:'Yeryüzündeki suyun bir bölümü buharlaşır. Su buharı soğuyup yoğunlaşınca bulutlardaki küçük su damlacıkları oluşur. Damlacıklar büyüyüp yağmur olarak yere düşebilir. Bu süreç su döngüsünün bir parçasıdır.',b:'Örneğin yağmur toprağı ıslatır. Bitkiler kökleriyle bu sudan yararlanır.'})
reviewInancFigure('DKAB.5.3.1_0',['otuz eşit okuma bölümünden','okumayı kolaylaştırmak için ayrıldığı otuz bölümden'])
reviewWritten('DKAB.5.3.1_0',{keys:['K ayet, L sure, M cüz.','Sure, ayetlerden oluşan bir bölümdür.']})
reviewChoice('din',10,{prompt:'Nehir birkaç ay boyunca bahçeyi ve gökyüzünü düzenli olarak gözlemliyor. Hangi kayıt belli bir sırayla tekrarlanan bir olayı gösterir?'})
reviewChoice('din',11,{options:['Semî','Basîr','Kadîr','Hâlık']})
reviewChoice('din',13,{options:['Her şey O’na muhtaçtır, O hiçbir şeye muhtaç değildir.','Allah gizli ya da açık bütün sesleri işitir.','Allah her canlının yaptıklarını görür.','Allah geçmişte ve gelecekte olanları bilir.']})
reviewChoice('din',17,{prompt:'Aylin namaza başlamadan önce öğle namazını kılmaya kalben karar veriyor. Bu hazırlığın adı nedir?'})
reviewChoice('din',20,{prompt:'Zeynep, Türkiye’de gündüz sürelerinin yıl içinde değişmesi ve mevsimlerin belli bir sırayla tekrarlanması hakkında iki sayfa hazırlıyor. Hangi başlık iki sayfaya da uygundur?'})
reviewChoice('din',25,{prompt:'Esra, namaza hazırlık listesine beden, giysi ve yer temizliğini, örtünmeyi, kıbleye yönelmeyi, vaktin girmesini ve niyeti yazdı. Abdest almayı hangi başlıkla eklemelidir?'})
reviewChoice('din',26,{prompt:'Sena, namaza hazırlık kartlarını bir zarfa, namaz sırasında yapılanları gösteren kartları başka bir zarfa koyacak. Hangi seçenekteki iki kart da hazırlık zarfına girmelidir?'})
reviewChoice('din',27,{prompt:'Bir çizelgede sabah namazının farzı iki, öğle ve ikindi namazlarının farzları dörder, akşam namazının farzı üç, yatsı namazının farzı dört rekât olarak gösterilmiş. Sabah ile akşam namazlarının farzları toplam kaç rekâttır?'})
reviewChoice('din',28,{options:['Birlik ve beraberlik','Aile içinde iş bölümü','Kişisel temizliğe özen','Zamanı iyi kullanma']})
reviewChoice('din',29,{prompt:'Cami gezisinde önce minareden namaz vaktinin geldiğini duyuran çağrı işitildi. Ardından müezzin caminin içinde farz namaza başlanacağını bildiren ikinci bir çağrı okudu. Rehber hangi iki kavramı bu sırayla açıklamalı?'})
reviewQuiz('din',0,{prompt:'“Allah fısıltıyla ettiğim duayı da işitir.” ifadesi Allah’ın hangi ismiyle ilgilidir?'})

// Peygamberimizin Hayatı
reviewInancFigure('PH.5.1.1_8',['içinde filler bulunan','içinde fil bulunan'])
reviewInancFigure('PH.5.1.2_8',['Ebva’da','Ebvâ’da'])
reviewInancFigure('PH.5.2.2_8',['Zeyd, babasının da onayını alarak','Zeyd'])
reviewInancFigure('PH.5.2.2_11',['Zeyd, babasının da onayıyla','Zeyd'])
reviewWritten('PH.5.2.3_8',{
 parts:['Kart hangi çocuk sahabiyi anlatıyor? Onun güvenilirliğini gösteren olayı yaz.','Bir çocuğa güvenip görev vermek onun gelişimine nasıl katkı sağlayabilir? Karttaki davranıştan örnek ver.'],
 keys:['Enes bin Malik. Kendisine emanet edilen özel bilgiyi başkalarına açıklamamıştır.','Çocuk sorumluluk almayı öğrenebilir. Enes de kendisine emanet edilen bilgiyi koruyarak bu sorumluluğu yerine getirmiştir. Bir çocuk kendisini kaygılandıran ya da zarar görmesine yol açabilecek bir durumu her zaman güvendiği bir yetişkine anlatabilir.']
})
reviewInancFigure('PH.5.2.1_9',['Onu teselli etti, saçlarını okşadı ve kucakladı.','Beşir’e teselli edici sözler söyledi ve onu kucakladı.'])
reviewWritten('PH.5.2.1_9',{keys:['Teselli edici sözler söylemesi sözlü, Beşir’i kucaklaması sözsüz iletişimdir.','Örneğin yanına gelerek onu teselli etmesi Beşir’e yalnız olmadığını hissettirmiş olabilir.']})
reviewInancFigure('PH.5.2.2_9',['Asrısaadet’te çocuklar','Asrısaadet’i anlatan bir hikâyede çocuklar'],['Onun öğütlerini','Ondan uzaktayken de onun öğütlerini'])
reviewInancFigure('PH.5.2.2_10',['Asrısaadet’te çocuklar','Asrısaadet’i konu alan bir hikâyede çocuklar'])
reviewWritten('PH.5.2.3_11',{parts:['Enes’in hangi davranışı güvenilir olduğunu gösterir? Metinden kanıt ver.','Bir çocuğa güvenmek ve onu incitmeden yönlendirmek, gelişimine nasıl katkı sağlayabilir? Olaydan yararlanarak açıkla.'],keys:['Enes, kendisine emanet edilen özel bilgiyi korumuştur.','Saygı gören çocuk Enes gibi sorumluluk üstlenebilir. Çocuklar korku ya da kaygı uyandıran durumları güvendikleri bir yetişkine anlatabilir.']})
reviewInancFigure('PH.5.1.2_3',['Halime’nin yanında sütçocukluğu geçirdi.','Hz. Muhammed bebekliğinin bir bölümünü Halime’nin yanında geçirdi.'])
reviewInancFigure('PH.5.1.2_7',['Şeritte “Babası','Hz. Muhammed’in çocukluğunu gösteren şeritte “Babası'])
reviewWritten('PH.5.1.1_1',{text:'Fil Yılı’na adını veren olayda Ebrehe’nin amacını ve saldırının sonucunu birer cümleyle yaz.'})
reviewWritten('PH.5.2.2_1',{text:'Enes’in hatıralarını unutmaması Hz. Peygamber’e duyduğu sevgiyle nasıl ilişkilendirilebilir? Hatıralarını başkalarına anlatması bu sevgiyi nasıl gösterebilir?'})
reviewWritten('PH.5.1.2_5',{text:'Ebû Talib, hangi güçlüğe rağmen nasıl bir sorumluluk aldı? Bu davranış yeğenine nasıl katkı sağladı?',b:'Anne ve babasını kaybetmiş olan Hz. Muhammed’in korunmasına ve aile ortamında büyümesine yardımcı oldu.'})
reviewWritten('PH.5.2.3_5',{a:'Enes’e güvenilip görev verilmesi, çocukların yaşlarına uygun işleri yaparak deneyim ve sorumluluk kazanabileceğini gösterir. Görev almak için her işi kusursuz yapmak gerekmez.'})
reviewChoice('pey',1,{options:['Fîl','İhlâs','Fâtiha','Nâs'],why:'Fîl suresinde fil ordusunun uğradığı yenilgi anlatılır.'})
reviewChoice('pey',3,{options:['Âmine ve Abdullah','Halime ve Abdullah','Âmine ve Ebû Talib','Halime ve Abdülmuttalib']})
reviewChoice('pey',5,{options:['Abdülmuttalib ve Ebû Talib','Ebû Talib ve Abdülmuttalib','Abdullah ve Ebû Talib','Abdülmuttalib ve Abdullah'],why:'Annesinin vefatından sonra dedesi Abdülmuttalib, dedesinin vefatından sonra ise amcası Ebû Talib onun bakımını üstlendi.'})
reviewChoice('pey',12,{options:['Ebû Talib','Abdullah','Abdülmuttalib','Halime'],why:'Dedesi Abdülmuttalib vefat edince amcası Ebû Talib onun bakımını üstlenmiştir.'})
reviewChoice('pey',16,{prompt:'Hacerülesved’i yerine kimin koyacağı tartışılınca Hz. Muhammed taşı bir örtüye koydu. Kabilelerin temsilcileri örtüyü birlikte kaldırdı. Bu yöntemin anlaşmayı kolaylaştıran yönü nedir?'})
reviewChoice('pey',18,{prompt:'Eda’nın arkadaşı yarışmayı kaybettiği için üzgün. Hz. Muhammed’in çocukların duygularını önemsemesini örnek alan Eda, arkadaşına ne söyleyebilir?'})
reviewChoice('pey',21,{prompt:'Öğrenciler Halime’nin ailesini gösteren bir şema hazırladı. Halime hem kızı Şeyma’yı hem de Hz. Muhammed’i emzirdi. Şeyma’nın Hz. Muhammed’e yakınlığı nasıl belirtilmelidir?',why:'Halime ikisini de emzirdiği için Şeyma, Hz. Muhammed’in sütkardeşidir.'})
reviewChoice('pey',23,{prompt:'Bir şemada Abdullah ve Ebû Talib aynı anne ve babanın çocukları olarak gösteriliyor. Abdullah’ın oğlu Hz. Muhammed’e göre Ebû Talib’in yakınlığı nedir?',why:'Ebû Talib, Hz. Muhammed’in babası Abdullah’ın erkek kardeşidir. Bu yakınlığa amca denir.'})
reviewChoice('pey',25,{prompt:'Hz. Muhammed’in çobanlık yaptığı yılları okuyan öğrenciler, geride kalan bir hayvanı fark etmenin önemini konuşuyor. Çoban bunu zamanında fark etmek için ne yapmalıdır?',options:['Bütün hayvanların durumunu izlemeli.','Sadece sürünün önünde yürümeli.','Sürüyü yalnızca sabah saymalı.','Yalnızca en hızlı hayvanı izlemeli.']})
reviewChoice('pey',27,{prompt:'Küçük bir öğrenci oyun kuralını değiştirmek istiyor. Hz. Muhammed’in çocuklara değer vermesini örnek alan arkadaşları, karar verirken onun görüşünü nasıl dikkate alabilir?'})
reviewQuiz('pey',0,{choices:['Güvenilir olma','Sabırlı olma','Cömert olma']})

// Kur’an-ı Kerim
reviewChoice('kuran',7,{options:['Öğretmenini dinleyip sesleri tek tek tekrarlamak ve hatalarını sormak','Harflerin sayfadaki yerini ezberlemek','Harflerin çevresini aynı renge boyamak','Sesleri dinlemeden daha hızlı okumak'],why:'Öğretmenini dinleyip sesleri tekrar eden Selim, aldığı yanıtlar sayesinde hangi sesi düzeltmesi gerektiğini öğrenir.'})
reviewChoice('kuran',9,{prompt:'Rabbenâ âtinâ duasında Allah’tan hem dünya hem de ahiret için ne istenir?',options:['İyilik','Uzun ömür','Bol kazanç','Yolculuk kolaylığı']})
reviewChoice('kuran',16,{prompt:'Emir bir kelimeyi okurken öğretmeni “Bu harfi kendinden önceki harfe bağla, sonra kendi harekesiyle yeniden oku.” dedi. Öğretmen hangi işareti anlatıyor?',options:['Şedde','Cezim','Esre','Üstün']})
reviewChoice('kuran',17,{prompt:'Rana bir harfi, ona ünlü eklemeden önceki harekeli harfe bağlayarak okuyor. Bu harfin üzerindeki küçük yuvarlak işaretin adı nedir?'})
reviewChoice('kuran',18,{prompt:'Ömer kısa bir sureyi okurken her defasında ortadaki ayeti atlıyor. Hangi çalışma bu ayeti sırası geldiğinde hatırlamasına en çok yardımcı olur?'})
reviewChoice('kuran',19,{prompt:'Eylül, Rabbenâğfirlî duasının anlamıyla ilgili bir kart hazırlıyor. “Allah’tan kendim, anne babam ve inananlar için … dilerim.” cümlesini hangi sözle tamamlamalı?'})
reviewQuiz('kuran',0,{choices:['Ayet','Cüz','Sure']})
reviewQuiz('kuran',1,{prompt:'Zehra, Kur’an okurken bir ayetin anlamını merak edip ayeti not aldı. Anlamını öğrenmek için nasıl bir yol izleyebilir?',choices:['Öğretmeniyle birlikte güvenilir bir mealden ayetin anlamına bakabilir.','Sayfa numarasını ezberleyebilir.','Bilmediği sözcüklere rastgele anlam verebilir.']})

// Temel Dinî Bilgiler
reviewChoice('temel',0,{prompt:'İslam’da inanç esaslarını gönülden kabul etmeye ne ad verilir?'})
reviewChoice('temel',5,{prompt:'İki öğrenci aynı bağış kutusuna eşit miktarda para attı. Biri övülmek, diğeri ihtiyaç sahibine yardım etmek istedi. Bu iki bağışı birbirinden ayıran nedir?'})
reviewChoice('temel',7,{options:['Defteri özenle saklayıp sahibine geri veririm.','Defteri başka birine ödünç veririm.','Boş sayfalarını kendi notlarım için kullanırım.','Defteri koridorda bir sıranın üzerinde bırakırım.']})
reviewChoice('temel',9,{options:['Yiyebileceğimiz kadar ekmek almak','Ekmek sepetlerinin rengini değiştirmek','Yemek sırasını yeniden düzenlemek','Ekmekleri daha büyük parçalara ayırmak']})
reviewChoice('temel',12,{prompt:'Ramazan günlüğünde “Niyet ettim. İmsaktan güneş batıncaya kadar hiçbir şey yemedim ve içmedim.” yazıyor. Bu not hangi ibadetle ilgilidir?'})
reviewChoice('temel',13,{prompt:'Gül okulun yardım kampanyasına yalnızca Allah’ın rızasını kazanmak için katıldığını söylüyor. Bu tutumu hangi kavram karşılar?'})
reviewChoice('temel',14,{why:'Düzenli alıştırma yapmak çabayı, başarı için dua etmek ise Allah’tan yardım istemeyi gösterir.'})
reviewChoice('temel',17,{prompt:'Bir grup arkadaş, aralarında bulunmayan bir öğrencinin duyduğunda üzüleceği bir kusurundan söz ediyor. Hangi söz gıybeti önlemeye yardımcı olur?'})
reviewChoice('temel',18,{prompt:'Efe, pazar günkü proje buluşmasına karton getireceğine söz verdi. Cumartesi günü, ertesi gün buluşmaya katılamayacağını öğrendi. Sorumluluğunu nasıl yerine getirebilir?'})
reviewQuiz('temel',0,{prompt:'Bir öğrenci yalnızca beğeni toplamak amacıyla yardım ediyor. Bir işi hangi amaçla yaptığımızı ifade eden kavram hangisidir?'})
reviewQuiz('temel',1,{choices:['Yanlışlıkla aldığı fazla para üstünü iade etmesi','Dürüstlükle ilgili bir yazı okuması','Dürüstlüğün tanımını defterine yazması'],explain:'Kendisine fazladan verilen parayı geri vermesi, öğrencinin dürüst davrandığını gösterir.'})

// Kültür ve Medeniyetimize Yön Verenler
reviewChoice('kultur',2,{prompt:'Bir sergide Pîrî Reis’in denizcilik alanındaki çalışmalarına bir bölüm ayrılacak. Bu bölümde hangi esere yer verilmelidir?'})
reviewChoice('kultur',3,{prompt:'Bir ekip Kâşgarlı Mahmud’un Dîvânu Lugâti’t-Türk adlı sözlüğünü inceliyor. Ekip bu eserden yararlanarak hangi soruya doğrudan yanıt verebilir?',options:['Eserin yazıldığı dönemde hangi Türkçe kelimeler kullanılıyordu?','O dönemde her şehirde kaç kişi yaşıyordu?','O dönemde köprüler hangi tekniklerle yapılıyordu?','O dönemden kalma yapıların bugünkü durumu nasıldır?']})
reviewChoice('kultur',6,{prompt:'Bir sergi İbn Sina’nın tıp alanındaki katkılarına ayrılmıştır. Hangi belge bu serginin konusuna doğrudan kanıt sağlar?',options:['İbn Sina’nın hastalıkları ele aldığı eserinden bir sayfa','İbn Sina’nın yaşadığı şehrin haritası','İbn Sina’nın doğduğu bölgenin bir çizimi','İbn Sina’nın adını taşıyan bir okulun fotoğrafı'],why:'İbn Sina’nın el-Kânûn fi’t-Tıb adlı eserinde hastalıklarla ve tedavileriyle ilgili bilgiler bulunur.'})
reviewChoice('kultur',12,{prompt:'Bir ekip, Ahmet Yesevi’nin öğütlerini halkın anlayabileceği Türkçeyle anlattığını öğreniyor. Ekip üyeleri onun bu yaklaşımını örnek alarak küçük çocuklara sunum yapacaklar. Nasıl bir dil seçmeliler?'})
reviewChoice('kultur',15,{options:['Ay’ı gördükleri günlerde şeklini çizmek','Kıyıdaki taşların sertliğini karşılaştırmak','Fidelerin haftalık boy artışını ölçmek','Yağmur suyunun miktarını kaydetmek']})
reviewChoice('kultur',16,{options:['Farklı bilim dallarında çalışan bir araştırmacı','Bir mimarın şehir planları','Bir şairin doğa gözlemleri','Bir bestecinin ezgi defteri']})
reviewChoice('kultur',18,{prompt:'İpek, Dede Korkut Hikâyeleri’nde misafir ağırlama geleneğinin nasıl anlatıldığını araştırıyor. Hangi olayı anlatan bölüme öncelik vermelidir?'})
reviewChoice('kultur',19,{options:['Örnekteki harfleri boyutlarına ve aralarındaki boşluklara dikkat ederek yazmak','Fırçayla çini üzerine bitki deseni çizmek','Renkli kâğıtlarla bir manzara yapmak','Kille bir yapının maketini oluşturmak']})

// Ahlak ve Vatandaşlık Eğitimi
reviewChoice('ahlak',1,{prompt:'Oya, sınıf dergisi için haber yazmayı üstlendi. Hastalanınca yazısını zamanında bitiremeyeceğini fark etti. Hangi davranış ekibine karşı sorumluluğunu gözettiğini gösterir?'})
reviewChoice('ahlak',4,{options:['Deniz yeni bir takıma katıldığı için çekiniyor olabilir. Ona nasıl hissettiğini sorabilirim.','Konuşmuyorsa takımı kesinlikle sevmiyordur.','Ben rahatsam herkes rahat olmalıdır.','Yeni gelenler ilk gün konuşmamalıdır.']})
reviewChoice('ahlak',5,{prompt:'Bir arkadaşın sana gönderdiği özel mesajın başkalarıyla paylaşılmasını istemiyor. Hangi davranış onun kararına saygı gösterir?'})
reviewChoice('ahlak',6,{options:['Önerileri dinleyip her öğrenciye bir oy hakkı tanımak','Yalnızca öneri getirenlere oy hakkı tanımak','Geçen yılın kararını aynen uygulamak','Sadece ilk sıradaki öğrencilerin görüşünü almak']})
reviewChoice('ahlak',8,{prompt:'Sınıftaki satranç kutusunda bir taşın eksik olduğunu fark ettin. Hangi davranış ortak malın korunmasına yardımcı olur?'})
reviewChoice('ahlak',11,{prompt:'Bir öğrenci çalışma kâğıdındaki küçük yazıları okumakta zorlanıyor. Öğretmen herkesin aynı çalışmaya katılabilmesini istiyor. Hangi çözüm bu öğrencinin ihtiyacına uygundur?'})
reviewChoice('ahlak',14,{prompt:'Salı günü salon iki ders saati boyunca boş. İki grup da bu sürede prova yapabilir. Her grubun salonu birer ders saati tek başına kullanması için hangi plan uygundur?',options:['Gruplara farklı birer ders saati ayırmak','İki ders saatini de ilk başvuran gruba ayırmak','Tek bir ders saatini iki grup arasında eşit bölmek','İki gruba da aynı ders saatini ayırmak'],why:'İki gruba farklı ders saatleri ayrılırsa her biri bir ders saati boyunca salonu tek başına kullanabilir.'})
reviewChoice('ahlak',15,{prompt:'Sınıf temsilcisi anket sonuçlarını yazarken bir arkadaşının oyunu iki kez saydığını fark etti. Hangi davranış dürüstlüğe örnektir?',options:['Hatayı sınıfa açıklayıp oyları yeniden saymak','Diğer seçeneklere de birer oy eklemek','Anketi gerekçe göstermeden iptal etmek','Sonucu açıklayıp hatadan söz etmemek'],why:'Yanlış saydığını söylemek ve oyları yeniden saymak, hem dürüst davranmayı hem de hatayı düzeltmeyi sağlar.'})
reviewChoice('ahlak',16,{why:'Sarp’ın daha önce bu grupla oynamamış olması kuralları öğrenemeyeceğini göstermez. Kuralları açıklayıp ona deneme ve öğrenme fırsatı vermek gerekir.'})
reviewChoice('ahlak',17,{prompt:'Sınıfta gezi yeri oylamayla seçildi. Bazı öğrenciler başka bir yeri tercih etti. Gezi planlanırken bu öğrencilerin görüşlerine nasıl saygı gösterilebilir?',options:['Önerilerini dinleyip uygun olanları plana katmak','Onları gezi hazırlıklarının dışında tutmak','Bir sonraki oylamada söz haklarını kaldırmak','Farklı oy verenlerin adlarını duyurmak'],why:'Farklı oy kullanan öğrencilerin de söz hakkı vardır. Önerilerini dinlemek gezi planını iyileştirebilir.'})
reviewQuiz('ahlak',0,{prompt:'Sınıf temsilcisi seçiminde oy hakkı bakımından hangi uygulama adildir?',choices:['Her öğrenciye bir oy hakkı tanımak','Yalnızca adaylara oy hakkı tanımak','Bazı öğrencilere iki oy hakkı tanımak']})
reviewQuiz('ahlak',1,{prompt:'Üç arkadaş tek bir mikroskobu eşit süreyle kullanmak istiyor. Hangi plan bu isteğe uygundur?',choices:['Her öğrenciye beş dakika ayırmak','İlk gelene on, diğerlerine beşer dakika ayırmak','İlk iki öğrenciye altışar, sonuncuya üç dakika ayırmak']})
