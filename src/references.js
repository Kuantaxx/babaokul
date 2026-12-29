// Official programme detail pages. Language and elective variants are selected by the school.
const programmeIDs={mat:2340,tur:2352,fen:2334,sos:2347,din:2150,eng:1903,de:2023,pey:2151,bil:2024,art:2043,muz:1924,spor:1946,oku:2344,yaz:2354,kent:2364,robot:2346,proje:2345,afet:2330,yasam:2349,aile:2350,kuran:2152,temel:2215,kultur:2363,ahlak:2355,nez:2336,smuz:2357,etkin:2348,oyun:2366,masal:2311,halk:2337}
const schoolGuide='https://orgm.meb.gov.tr/meb_iys_dosyalar/2025_02/14142433_ortaokulsinifrehberliketkinlikleri.pdf'
function programNote(k){
 const id=programmeIDs[k]
 const url=id?'https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID='+id:k==='reh'?schoolGuide:'https://mufredat.meb.gov.tr/Programlar.aspx'
 const text={reh:'Ortaokul rehberlik etkinlikleri',dil:'Dil programları',leh:'Yaşayan diller ve lehçeler',oyun:'Geleneksel oyunlar modülü',smuz:'Genel müzik eğitimi modülü'}[k]||'Öğretim programı'
 return '<div class="programRef">'+link(url,'MEB · '+text)+(k==='pey'?' · 2, 3 ve 4. senaryoların soru dağılımı güncellendi.':'')+'</div>'
}
