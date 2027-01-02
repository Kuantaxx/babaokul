// Both explorations use the same local progress and subject codes as the earlier experiments.
const cellChallenges=[
 ['İki hücrede de bulunan ve maddelerin giriş çıkışını düzenleyen yapı hangisi?',['Hücre duvarı','Hücre zarı','Çekirdek'],1,'İki modelin dış sınırını incele. Bitkide duvarın hemen iç tarafına bak.','Hücre zarı madde geçişini düzenler. Bitki hücresinde de zar vardır.'],
 ['Yeşil bir yaprak hücresinde fotosentez hangi organelde gerçekleşir?',['Kloroplast','Koful','Mitokondri'],0,'Yeşil organelleri incele.','Kloroplastta fotosentez yapılır. Bitkilerin toprak altında kalan köklerindeki hücrelerin çoğunda kloroplast bulunmaz.'],
 ['İki hücrede de besinlerden kullanılabilir enerji elde edilmesinde hangi organel görevlidir?',['Kloroplast','Golgi aygıtı','Mitokondri'],2,'Turuncu, kıvrımlı yapıları iki modelde de ara.','İncelediğin iki hücrede de mitokondri bulunur.'],
 ['Bu iki modelden hangisinde büyük bir merkezî koful görülüyor?',['Hayvan hücresinde','Yaprak hücresinde','İkisinde de'],1,'Açık mavi bölümlerin kapladığı alanı karşılaştır.','Olgun bir yaprak hücresinde büyük bir merkezî koful, hayvan modelinde küçük kofullar görülür.'],
 ['Bir öğrenci bitki hücresinde duvar bulunduğu için zarı kaldırdı. Modeli nasıl düzeltmeli?',['Duvarın hemen iç tarafına zarı yerleştirmeli','Duvarı kaldırmalı','Zarı duvarın dışına koymalı'],0,'En dıştaki destek tabakası ile madde geçişini düzenleyen yapıyı ayır.','Hücre duvarı zarın dışındadır. Bu iki yapının görevleri farklıdır.']
]
const moonChallenges=[
 ['Yeni aydan yaklaşık bir hafta sonra hangi ana evre görülür?',['Dolunay','Son dördün','İlk dördün'],2,'Zaman çizgisinde 7. günün yakınına git.','İlk dördünde Dünya’dan görülen Ay diskinin yaklaşık yarısı aydınlıktır.'],
 ['Dünya’dan baktığında Ay diskinin tamamı aydınlık. Hangi evredesin?',['Şişkin ay','Dolunay','Yeni ay'],1,'Aydınlık oranını en yüksek değerine getir.','Dolunayda Ay’ın bize dönük yüzünün neredeyse tamamı Güneş ışığı alır.'],
 ['Dolunaydan sonra aydınlık kısım küçülüyor. Sıradaki ana evre hangisi?',['Son dördün','İlk dördün','Yeni ay'],0,'Dolunayın ardından yaklaşık bir hafta ilerle.','Dolunayı küçülen şişkin ay ve ardından son dördün izler.'],
 ['Ay’ın evrelerinin temel nedeni nedir?',['Ay’ın biçiminin değişmesi','Güneş’in aydınlattığı kısmı farklı açılardan görmemiz','Dünya’nın her ay Ay’a gölge düşürmesi'],1,'İki pencerede de Güneş ışığını izle.','Ay tutulması dışında Güneş, Ay’ın yaklaşık yarısını aydınlatır. Dünya’nın gölgesi Ay tutulmasında rol oynar.'],
 ['Bir yeni aydan bir sonraki yeni aya ortalama kaç gün geçer?',['Yaklaşık 7 gün','Yaklaşık 14,8 gün','Yaklaşık 29,5 gün'],2,'Zaman çizgisinin başını ve sonunu karşılaştır.','Evre döngüsü yaklaşık 29,5 gün sürer. Ay’ın yıldızlara göre bir turu ise yaklaşık 27,3 gündür.']
]
let releaseScience
function stopScience(){
 if(releaseScience)releaseScience()
 releaseScience=null
}
function scienceView(index,coach){
 const cell=index===3
 const tabs=discoveryLabs.map(([,title],i)=>'<button data-lab="'+i+'" aria-pressed="'+(i===index)+'">'+title+'</button>').join('')
 const links=cell?link('https://tymm.meb.gov.tr/fen-bilimleri-dersi/unite/388','MEB · Canlıların Yapısına Yolculuk'):
  link('https://tymm.meb.gov.tr/fen-bilimleri-dersi/unite/367','MEB · Gökyüzündeki Komşularımız')+' '+
  link('https://science.nasa.gov/moon/moon-phases/','NASA · Evreler')+' '+
  link('https://svs.gsfc.nasa.gov/4720/','Ay · NASA/GSFC/ASU')+' '+
  link('https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/','Dünya · NASA Blue Marble')
 show('lab',`<section id="labDesk" class="explorer">
 ${btn(coach?'coach':'learn',icon('back')+(coach?'Kişisel çalışmam':'Keşfet'),'link')}
 <div class="labTitle"><h1>${clubPortrait('flask')}Fen laboratuvarı</h1><div class="labTabs" role="group" aria-label="Deney seç">${tabs}</div></div>
 <section id="scienceHost"></section>
 <section class="sciTask panel" aria-label="Deney görevleri"></section>
 <div class="labFoot">${links}${btn('choose:fen','Fen yazılılarına git '+icon('arrow'),'link')}</div></section>`)
 const host=$('#scienceHost'),task=$('.sciTask')
 main.querySelectorAll('[data-lab]').forEach(el=>el.onclick=()=>{if(+el.dataset.lab!==index)labView(+el.dataset.lab,coach)})
 releaseScience=cell?mountCell(host):mountMoon(host)
 const log=ui.labLog??={},levels=labLevels[index]
 let n=(log[index]||0)%levels.length
 function askNext(focus=false){
  const [question,answers,right,tip,explanation]=levels[n]
  task.innerHTML=`<div><small>Deney görevi · ${n+1} / ${levels.length}</small><h3 tabindex="-1">${question}</h3><details><summary>İpucu</summary>${tip}</details></div>
  <div class="sciAnswers">${answers.map((t,i)=>'<button data-choice="'+i+'">'+t+'</button>').join('')}<div role="status"></div></div>`
  if(focus)task.querySelector('h3').focus()
  let helped=false
  task.querySelector('details').ontoggle=e=>{if(e.target.open)helped=true}
  const options=task.querySelectorAll('button'),status=task.querySelector('[role=status]')
  options.forEach((button,i)=>button.onclick=()=>{
   if(i!==right){
    helped=true
    button.classList.add('tryAgain')
    status.textContent='Bir kez daha dene. '+tip
    return
   }
   options.forEach(b=>b.disabled=true)
   button.classList.add('correct')
   log[index]=Math.max(log[index]||0,n+1)
   const record=(ui.applyLog??={})[index]??={solved:0,solo:0}
   record.solved++
   if(helped||task.querySelector('details').open)record.supportAt=Date.now()
   else record.solo++
   recordActivity(discoveryLabs[index][1]+' · Görev '+(n+1),!helped&&!task.querySelector('details').open)
   status.innerHTML='<b>Doğru!</b> '+explanation+'<br><button id="labShow" class="link">Modelde göster</button> <button id="labNext" class="link">'+(n===levels.length-1?'Baştan dene':'Sonraki görev')+' →</button>'
   status.querySelector('#labShow').onclick=()=>{
    if(cell){
     host.querySelector('[data-scope=home]').click()
     if(n!==2)host.querySelector('[data-plant="1"]').click()
     const id=['membrane','chloro','mito','vacuole','wall'][n]
     host.querySelector('[data-part-id="'+id+'"]').click()
    }else if(n===4){
     const slider=host.querySelector('#moonTime')
     slider.value=slider.max
     slider.dispatchEvent(new Event('input'))
    }else host.querySelector('[data-phase="'+[2,4,6,3][n]+'"]').click()
    const visual=host.querySelector(cell?'.cellVisual':'.moonBox')
    visual.tabIndex=-1;visual.focus({preventScroll:true})
    visual.scrollIntoView({block:'center'})
   }
   status.querySelector('#labNext').onclick=()=>{n=(n+1)%levels.length;askNext(true)}
  })
 }
 askNext()
 mountJournal(index)
}
