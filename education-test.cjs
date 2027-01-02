// Exercise only a new, isolated browser context with synthetic answers.
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const live=!!process.env.LIVE
const base=live?'https://kuantaxx.github.io/babaokul/':require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage({offline:!live,reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(base+'?sayfa=harita&v='+Date.now(),{timeout:90000})
  const summary=await page.evaluate(()=>{
   const check=(ok,label)=>{if(!ok)throw Error(label)}
   const orders=s=>s?[...s].flatMap(c=>orders(s.replace(c,'')).map(v=>c+v)):['']
   const variants=orders('0123')
   const covered=new Set()
   function verifyNote(id,k){
    const row=itemReviews[id]
    check(row&&row[0]===k&&row.every(v=>v.trim()),id+' review')
    covered.add(id)
   }
   let subjects=0,topics=0,items=0,archived=0,exams=0
   for(const k of keys){
    const groups=pathGroups[k],current=choiceBank[k]
    check(groups.length>=2&&groups.every(([title,ids])=>title&&ids.length>=2),k+' topics')
    check(groups.flatMap(g=>g[1]).sort((a,b)=>a-b).join()==current.map((_,i)=>i).join(),k+' mapping')
    topics+=groups.length
    subjects++
    courses[k].quiz.forEach((_,i)=>verifyNote('QUIZ.'+k+'_'+i,k))
    const refs=orderedChoices(current.map((_,idx)=>({k,idx})))
    for(const ref of refs){
     items++
     verifyNote(tagOf(ref),k)
     const idx=ref.idx,id=k+'_'+idx,q=current[idx]
     check(!/İlk (ifade|soru),? /u.test(q.why),id+' position')
     const first=priorOptions[id]
     if(first)archived++
     for(const order of variants){
      const entry=getQ({...ref,order})
      const match=(x,options)=>x.choices.every((answer,i)=>answer==='ABCD'[i]+') '+options[+order[i]])&&x.correct===order.indexOf('0')&&x.keys[0]===escapeHtml(x.choices[x.correct])
      check(match(entry,q.options),id+' current '+order)
      const old=reviewedChoices.get(id)
      if(old){
       check(ref.edition===3&&match(getQ({code:ref.code,idx,order,edition:2}),old.options),id+' earlier '+order)
       if(!first)check(match(getQ({code:ref.code,idx,order}),old.options),id+' original '+order)
      }
      if(first)check(match(getQ({code:ref.code,idx,order}),first),id+' legacy '+order)
     }
    }
   }
   const score=(refs,k)=>{
    refs.forEach(ref=>verifyNote(tagOf(ref),k))
    const marks=refs.map(x=>{const q=getQ(x);return (q.keys||[q.a,q.b]).map(()=>true)})
    check(grade({q:refs,marks}).reduce((a,b)=>a+b,0)===100,tagOf(refs[0])+' points')
    exams++
   }
   for(const k in tables)for(const f of editions(k))for(const s of tables[k].keys())score(questions(k,s,f),k)
   score(bonusList,'din')
   check(covered.size===1622&&covered.size===Object.keys(itemReviews).length,'review coverage')
   for(const [id,original] of originalWritten){
    const i=id.lastIndexOf('_'),entry={code:id.slice(0,i),idx:Number(id.slice(i+1))}
    const old={revision:4,q:[entry]},latest={revision:5,q:[{...entry}]}
    const signature=JSON.stringify(old)
    identifyArchivedSheets([old,latest])
    const past=getQ(old.q[0])
    check(JSON.stringify(old)===signature&&past.text===original.text&&past.fig===original.fig&&past.a===original.a&&past.b===original.b,id+' written archive')
    check(!archivedRefs.has(latest.q[0]),id+' current sheet')
   }
   const ref=orderedChoices([{k:'tur',idx:9}])[0]
   const blank={status:'done',id:1,f:choiceForm,k:'tur',q:[ref],marks:[[false]],answers:['']}
   const partial={status:'done',id:2,k:'mat',q:questions('mat',0,0).slice(0,1),marks:[[true,false]]}
   const fixed={...blank,id:3,marks:[[true]],answers:[getQ(ref).choices[getQ(ref).correct]]}
   const report=studySummary([blank,partial],'',true)
   check(report.includes('boş bıraktı.')&&report.includes('kısmi puan aldı.'),'feedback')
   check(studyEvidence([fixed,partial,blank],'tur').recovered===1,'corrected response')
   check(studyEvidence([fixed,partial,blank],'mat').missed.length===1,'subject isolation')
   check(studyEvidence([fixed,blank,{...blank,id:4}]).recovered===0,'new mistake')
   for(const [input,key] of [['6 × 4','6 + 6 + 6 + 6'],['14 − 7','7 + 7 = 14'],['5 × 0','sıfır'],['23 ÷ 4','kalan 3'],['8 ÷ 0','bölemeyiz']]){
    let response=''
    arithmeticLesson(input,v=>response=v)
    check(response.includes(key),input+' '+response)
   }
   check(boardFeedback(boardExercise(2,1),'24 m²',0).includes('Doğru!'),'square metres')
   check(boardFeedback(boardExercise(2,1),'24 m',0).includes('Birimi'),'wrong unit')
   check(boardFeedback(boardExercise(2,0),'16 metre',0).includes('Doğru!'),'metres')
   check(boardFeedback(boardExercise(3,0),'164 TL',0).includes('Doğru!'),'money')
   check(boardFeedback({value:'2/4',steps:['Paydayı incele.']},'1/2',0).includes('aynı miktarı'),'equivalent fraction')
   check(!boardFeedback({value:'2/4',steps:['Paydayı incele.']},'0/0',0).includes('aynı miktarı'),'invalid fraction')
   for(const t of [2,3,5,6,8,9]){
    const drop=baseDrop(t)
    check(drop(0)===0&&Math.abs(drop(1)-1)<1e-7,'landing')
    check(Math.abs(drop(.001/t)*15*2e6-10)<.001,'acceleration')
    for(let j=1;j<=40;j++)check(drop(j/40)>drop((j-1)/40),'fall')
   }
   studioLab(1)
   for(const [t,expected] of [[-8,[40,0,0]],[0,[20,20,0]],[24,[0,40,0]],[100,[0,20,20]],[110,[0,0,40]]]){
    $('#tempWater').value=t
    $('#newControls').oninput()
    const counts=['ice','water','gas'].map(state=>document.querySelectorAll('#newStage [data-phase='+state+']').length)
    check(counts.join()===expected.join(),'water '+t)
   }
   studioLab(2)
   $('#beanTime').value=0
   $('#beanSun').value=0
   $('#newControls').oninput()
   const seedlings=()=>[...document.querySelectorAll('#newStage svg > g')].map(n=>n.querySelector('g').outerHTML)
   check(seedlings().length===2&&seedlings()[0]===seedlings()[1],'initial seedlings')
   $('#beanTime').value=7
   $('#newControls').oninput()
   check(seedlings()[0]!==seedlings()[1],'change over time')
   $('#beanWater').value=1
   $('#newControls').oninput()
   check($('#newObservation').textContent.includes('İki koşulu'),'two changed variables')
   startQuiz('mat',[0])
   const labels=()=>Array.from(document.querySelectorAll('button.option span'),n=>n.textContent)
   const before=labels()
   check(before.length===3,'quiz')
   document.querySelector('button.option').click()
   check(labels().join()===before.join()&&document.querySelector('button.option.right span')?.textContent===courses.mat.quiz[0].choices[0],'quiz feedback')
   return {subjects,topics,items,variants:variants.length,archived,exams}
  })
  console.log(summary)
  assert.equal(summary.subjects,33)
  assert.equal(summary.exams,333)
  assert.equal(summary.items,750)
  assert.equal(summary.archived,13)
  assert.equal(summary.variants,24)
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
