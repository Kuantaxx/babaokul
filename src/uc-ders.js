// MEB ÖDSGM mathematics examples and the two TYMM course books. See the source guide.
const sourceNotes={
 mat:'MEB TEGM Matematik çalışma dosyası ve ÖDSGM örnekleri temel alındı. İşlemlerini ve gerekçeni yaz.',
 de:'ÇYDEM Almanca 5 ders kitabı, 2 ve 3. ünite etkinliklerine göre hazırlandı. Yanıtlarını Almanca yaz. Dinleme varsa kaydı iki kez dinle.',
 pey:'Peygamberimizin Hayatı 5 ders kitabındaki 1 ve 2. ünite değerlendirmelerine göre hazırlandı. Açıklamalarını metindeki ipuçlarıyla destekle.'
}
const newCourses=Object.keys(sourceNotes)
function barePair(r,s,d){
 return circlePair(r,s,d,'both','',14,true)
}
Object.assign(visuals,{
 robotPaths:svg('370 118',draftingPad(370,118)+'<path stroke="#126889" d="M12 80L34 18H88L108 80Z M136 80L158 18H212L232 80 M260 80L282 18H336Q370 49 356 80Z" stroke-width="3"/>'+[60,184,308].map((x,i)=>words(x,105,'KLM'[i])).join(''),'diagram wide','K kapalı ve düz kenarlı. L’nin alt kenarı eksik. M kapalı ancak sağ kenarı eğri.'),
 newPair1:barePair(5,5,8),
 newPair2:barePair(4,6,7),
 boardFour:svg('228 208',draftingPad(228,208)+'<rect x="42" y="8" width="144" height="48" fill="#ffdd88" stroke="#143d65"/>'+['#96eadc','#adceff','#e0c2ff'].map((color,i)=>`<rect x="${42+i*48}" y="56" width="48" height="144" fill="${color}" stroke="#143d65"/>`).join('')+words(114,37,'12 cm'),'diagram','Üstte yatay bir kart, altında yan yana üç dikey kart yer alıyor. Üstteki kartın uzun kenarı 12 cm.'),
 tileThree:svg('214 112',Array.from({length:18},(_,i)=>'<rect x="'+(5+i%6*34)+'" y="'+(5+Math.floor(i/6)*34)+'" width="34" height="34" fill="'+['#addcff','#ffe4a6','#97edd9'][Math.floor(i%6/2)]+'" stroke-width="1"/>').join('')+'<path d="M5 5H209V107H5ZM73 5V107M141 5V107" stroke-width="4"/>','diagram','Üç karo yan yana. Her karoda iki sütun ve üç satır var.'),
 noraTree:svg('340 155','<path d="M115 22H225M170 22V52H76V67M170 52H264V67M76 98V122"/>'+[[76,22,'Eva'],[264,22,'Max'],[76,82,'Ben'],[264,82,'Anna'],[76,136,'Nora']].map(([x,y,n])=>'<rect x="'+(x-46)+'" y="'+(y-15)+'" width="92" height="30" rx="9" fill="#97edd9"/>'+words(x,y+5,n)).join(''),'diagram wide','Eva und Max sind die Eltern von Ben und Anna. Ben ist Noras Vater.')
})
const familyPlan={0:['Person|Name|Alter|Beruf','Mutter'],1:['Person|Name|Alter|Beruf','Vater']}
const newGrids={
 'Kaybolan sıfırlar':{0:['Bölük|Rakamlar','Milyarlar','Milyonlar','Binler','Birler']},
 'Post für die Klasse 5A':{0:['Lina|Steckbrief','Name','Alter','Land'],1:['Lina|Steckbrief','Wohnort','Sprachen']},
 'Eine Sprachnachricht':{0:['Frage|Antwort','Name des Mädchens','Beruf der Mutter'],1:['Person|Beruf','Vater','Schwester']},
 'Wer ist wer?':{1:['Name|Familienwort|Beruf','Eva','Max']},
 'Das Familienheft':familyPlan,
 'Die Klassenzeitung':{0:['Emir|Steckbrief','Name','Alter','Land','Wohnort'],1:['Nina|Steckbrief','Land','Wohnort']},
 'Die Fotowand':{0:['Person|Name|Alter|Beruf','Onkel'],1:['Person|Name|Alter|Beruf','Tante']},
 'Dönüş yolculuğu':{1:['Yakınlığı|Adı','Anne','Dede','Amca']}
}
// Draw the selected segments, retaining the construction along with the written answer.
function drawSegments(root,segments){
 const diagram=root.querySelector('svg.construction')
 if(!diagram)return
 diagram.querySelectorAll('line').forEach(line=>line.remove())
 for(const edge of segments){
  if(!/^[ABCD]{2}$/.test(edge))continue
  const line=document.createElementNS('http://www.w3.org/2000/svg','line')
  for(const [j,id] of [...edge].entries()){
   const dot=diagram.querySelector('[data-point="'+id+'"]')
   for(const axis of ['x','y'])line.setAttribute(axis+(j+1),dot.getAttribute('c'+axis))
  }
  line.setAttribute('stroke','#ad421b')
  diagram.append(line)
 }
}
function geometryTool(t,i){
 const diagram=main.querySelector('.construction')
 if(!diagram)return
 const panel=document.createElement('div')
 panel.className='edgeChoices'
 panel.innerHTML='<small>Çizmek için doğru parçalarını seç. Silmek için tekrar dokun.</small>'
 const edges=['AB','AC','AD','BC','BD','CD']
 t.edges??={}
 const selected=new Set(t.edges[i]||[])
 function render(){
  drawSegments(main,selected)
  panel.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',selected.has(el.textContent)))
 }
 for(const edge of edges){
  const b=document.createElement('button')
  b.type='button'
  b.textContent=edge
  b.onclick=()=>{
   if(selected.has(edge))selected.delete(edge)
   else selected.add(edge)
   t.edges[i]=[...selected]
   render();save()
  }
  panel.append(b)
 }
 diagram.after(panel)
 render()
}
