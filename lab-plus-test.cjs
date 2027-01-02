const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.env.LAB_FILE||__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,offline:true,viewport:{width:768,height:1024}})
  const errors=[]
  p.on('pageerror',e=>{errors.push(String(e));console.error(e)})
  p.setDefaultTimeout(5000)
  const tap=sel=>p.locator(sel).first().tap()
  const pick=(key,i)=>tap('[data-option="'+key+'"][data-index="'+i+'"]')
  const set=(key,n)=>p.locator('[data-range="'+key+'"]').evaluate((slider,n)=>{
   slider.value=n;slider.dispatchEvent(new Event('input',{bubbles:true}))
  },n)
  const reading=()=>p.innerText('.benchReading')
  const open=id=>p.evaluate(id=>labPlus(id),id)
  const sizes=async id=>{
   for(const w of [320,375,768,1024]){
    await p.setViewportSize({width:w,height:1024})
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' overflow '+w)
    assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.benches button:not([hidden])')].every(b=>b.getBoundingClientRect().height>=43&&b.scrollWidth<=b.clientWidth+2)),id+' controls '+w)
   }
  }
  await p.goto(url)
  for(const mode of ['light','dark']){
   await p.emulateMedia({colorScheme:mode})
   await open('')
   assert.equal(await p.locator('.benchList button').count(),10)
   await sizes('shelf')
   for(const id of ['orbit','gravity','spring','track','scope','build','arm','shadow','heat','circuit']){
    await tap('[data-act="labPlus:'+id+'"]')
    await sizes(id)
    assert.ok((await reading()).length>5)
    assert.equal(await p.locator('.benchScene svg').count(),1)
    assert.doesNotMatch(await p.innerHTML('.benchScene'),/NaN|undefined|Infinity/)
    if(process.env.PREVIEW&&mode==='light')await p.locator('.benchDesk').screenshot({path:'/tmp/bench-'+id+'.png'})
    await tap('.benches [data-act="labPlus"]')
    assert.equal(await p.evaluate(()=>releaseScience),null)
   }
  }
  await open('orbit');await set('day',27.25)
  assert.match(await reading(),/Ay Dünya çevresinde 1 tur/)
  await pick('view',1);await tap('[data-run]');await p.waitForTimeout(360);await tap('[data-run]')
  assert.ok(await p.evaluate(()=>+document.querySelector('[data-range=day]').value>27.25))
  await open('scope');await set('focus',65);await pick('zoom',2)
  assert.match(await reading(),/400×.*bitişik/)
  await pick('sample',1);assert.match(await reading(),/Yanak içi.*düzensiz/)
  await open('build')
  const build=async leaf=>{
   const common=['Hücre zarı','Sitoplazma','Çekirdek','Mitokondri']
   for(const part of leaf?['Hücre duvarı',...common,'Koful','Kloroplast']:common)
    await p.getByRole('button',{name:part,exact:true}).tap()
  }
  await build(true);assert.match(await reading(),/Kloroplast/)
  await pick('type',1);await build(false);assert.doesNotMatch(await reading(),/Kloroplast|duvarı/)
  await open('arm');await set('bend',0);assert.match(await reading(),/Kol düz/)
  await set('bend',120);await set('turn',40);assert.match(await reading(),/120°/)
  await open('shadow');await set('dist',25);assert.match(await reading(),/40 cm/)
  await set('dist',50);assert.match(await reading(),/20 cm/)
  await pick('material',2);assert.match(await reading(),/görünmüyor/)
  await open('circuit');assert.match(await reading(),/Işık yok/)
  await pick('closed',1);assert.match(await reading(),/orta/)
  await pick('bulbs',1);assert.match(await reading(),/düşük/)
  await pick('cells',2);assert.match(await reading(),/orta/)
  await pick('wire',1);assert.match(await reading(),/Işık yok/)
  await open('track');await set('speed',1);await tap('[data-run]')
  await p.waitForFunction(()=>document.querySelector('.benchReading').textContent.includes('durma yolları'))
  assert.match(await reading(),/Buz 0,5 m, Tahta 0,25 m, Halı 0,13 m, Kum 0,1 m/)
  await open('heat');await tap('[data-run]');assert.match(await reading(),/40 °C/)
  await pick('ratio',1);await tap('[data-run]');assert.match(await reading(),/46,67 °C/)
  await open('spring');assert.match(await reading(),/Uzama 4 cm, toplam boy 9 cm/)
  await pick('spring',1);assert.match(await reading(),/Uzama 2 cm, toplam boy 7 cm/)
  await open('gravity');assert.match(await reading(),/10 kg.*98 N/)
  await tap('[data-observe]');assert.match(await p.innerText('.benches [role=alert]'),/tahminini/)
  await p.fill('.benchQuestion input','<b>Daha az</b>');await tap('[data-observe]');await tap('[data-observe]')
  assert.match(await p.innerText('.benches [role=alert]'),/Farklı/)
  await pick('world',2);assert.match(await reading(),/10 kg.*37 N/);await tap('[data-observe]')
  await p.fill('.benchRecord textarea','Kütle aynı kaldı.')
  await p.reload();await open('gravity')
  assert.equal(await p.locator('[data-observations] p').count(),2)
  await tap('[data-save]')
  assert.match(await p.innerText('.benches .journalSheet'),/<b>Daha az<\/b>/)
  assert.deepEqual(await p.evaluate(()=>[ui.benchNotes.length,!!ui.benchDraft.gravity]),[1,false])
  assert.deepEqual(errors,[])
  console.log('PASS · Fen istasyonları, iki tema, on deney, ölçümler ve günlük')
 }finally{await browser.close()}
})()
