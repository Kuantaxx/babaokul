// Practice clusters use stable item positions, independent of official scenario codes.
// A group always contains at least two questions, so a different example can be offered.
const studyClusters={
 tur:[['Sözcük ve ifade anlamı',[0,10,14,20]],['Okuma ve çıkarım',[1,2,3,4,11,18,21,22,23,24,26,27]],['Şiir ve söz sanatları',[5,7,12,13]],['Metnin akışı ve anlatım',[6,8,15,16,25,29]],['Yazım ve noktalama',[9,17,19,28]]],
 eng:[['Okul ve sınıf',[1,2,3,5,6,11,12,13,15,23,27]],['Günlük işler ve zaman',[4,7,10,14,16,19,22,26]],['Kişiler ve giysiler',[8,9,17,24,29]],['Kulüpler ve etkinlikler',[0,18,20,21,25,28]]],
 de:[['Kendini tanıtma',[0,1,2,3,10,11,12,13,18,19,23,26]],['Aile ve meslekler',[4,5,6,7,8,9,14,15,16,17,25,27]],['Günlük yaşam ve okul',[20,21,22,24,28,29]]],
 masal:[['Masalın yapısı ve olaylar',[0,1,2,3,5,6,10,11,12,15,20,22,25]],['Kahraman ve değerler',[4,13,14,17,24]],['Destan ve sözlü aktarım',[7,8,9,23,28]],['Anlatım ve canlandırma',[16,18,19,21,26,27,29]]],
 pey:[['Aile ve çocukluk',[3,4,5,10,11,12,21,22,23,24,25]],['Siyer kaynakları ve olaylar',[0,1,2,13,15,16,19,20,26]],['Davranışlardan ders çıkarma',[6,7,8,9,14,17,18,27,28,29]]],
 kuran:[['Harfler ve okuma işaretleri',[2,3,4,5,6,12,13,14,15,16,17]],['Okuma, anlam ve dualar']],
 temel:[['İnanç ve ibadet',[0,1,2,3,4,5,10,11,12,13,14]],['Değerler ve davranışlar']],
 kultur:[['Bilim, sanat ve öncü kişiler',[0,2,3,4,6,12,13,14,15,16,17,18,19]],['Kültürel miras ve kaynaklar']],
 ahlak:[['Haklar ve toplumsal sorumluluk',[2,3,5,6,7,8,10,11,13,17,18]],['Duyarlılık ve dürüstlük']],
 aile:[['Aile tarihi ve kuşaklar',[0,1,6,10,11,12,17]],['Görev paylaşımı ve bütçe',[2,3,5,7,14,15,19]],['İletişim ve özel alan']],
 nez:[['Kibar ifadeler ve iletişim',[0,1,2,3,4,7,9,10,11,17,18]],['Ortak alanlarda davranış']],
 oku:[['Metinde kanıt ve çıkarım',[1,5,6,7,10,12,13,15,16,19]],['Metnin amacı ve akışı']],
 yaz:[['Öyküleme ve betimleme',[0,1,2,4,7,11,16,18]],['Anlamı ve akışı düzenleme',[3,5,8,9,14,15,19]],['Amaca uygun yazma']],
 leh:[['Sözcükler ve dil kaynakları',[1,2,4,6,8,12,13,14,15]],['Dinleme ve sözlü iletişim']],
 dil:[['Konuşma ve iletişim',[0,4,6,8,9,10,11,13,17,18]],['Sözcükler ve anlam']],
 reh:[['Hedef belirleme ve ilerleme',[0,2,4,6,8,10,12,13,16,19]],['İletişim ve iş birliği']],
 kent:[['Kent tarihi ve kültür',[1,3,6,8,11,15,16,17]],['Yer, ulaşım ve çevre']],
 yasam:[['Bütçe ve kaynak kullanımı',[0,1,4,6,7,10,11,16]],['Planlama ve günlük işler']],
 bil:[['Dosyalar ve depolama',[3,4,5,10,11,12,17]],['Bilgi ve dijital iletişim',[6,7,8,16,18,19]],['Donanım ve uygulamalar']],
 art:[['Renk, ton ve ışık',[0,1,2,10,11,12]],['Görsel düzenleme',[3,4,5,6,7,14,15,16]],['Teknikler ve eserler']],
 muz:[['Ses ve çalgılar',[0,2,3,7,14,15,17,19]],['Nota, ritim ve tempo']],
 spor:[['Takım ve iletişim',[3,5,6,8,13,14,16,18,19]],['Hareket ve denge']],
 robot:[['Komutlar ve döngüler',[0,1,4,5,6,9,10,11,15,17,18,19]],['Algılama ve karar verme',[2,3,7,8,13,16]],['Görev ve uygulama']],
 proje:[['Araştırma ve kaynaklar',[0,1,5,6,9,10,17]],['Planlama ve ürün',[2,3,4,7,12,13,15,18]],['Veri ve sonuç']],
 afet:[['Risk ve hazırlık',[0,1,2,3,5,7,8,9,13,14,16,18]],['Bilgi kaynakları ve gözlem']],
 smuz:[['Sesin özellikleri ve dinleme',[0,1,3,4,8,11,14,16]],['Ritim ve birlikte müzik']],
 etkin:[['Kurallar ve düzen',[0,1,2,3,5,6,8,9,10,13,14,18,19]],['Hareket ve gözlem']],
 oyun:[['Kurallar ve oyun tasarımı',[0,1,2,4,7,8,9,17,18]],['İpuçları ve strateji']],
 halk:[['Kültür ve yöre',[4,5,6,8,13,16,18]],['Diziliş, ritim ve figürler']]
}
for(const [k,groups] of Object.entries(studyClusters)){
 const rest=new Set(choiceBank[k].map((_,i)=>i))
 for(const g of groups){
  if(!g[1])g[1]=[...rest]
  for(const i of g[1])if(!rest.delete(i))throw Error('Konu eşlemesi '+k+' '+i)
 }
 if(rest.size)throw Error('Eksik konu '+k)
 pathGroups[k]=groups
}
