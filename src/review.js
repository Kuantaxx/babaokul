// Stable identifiers also belong to saved exams, assignments and topic statistics.
// Keep the wording seen on earlier multiple-choice exam sheets when options change.
const reviewedChoices=new Map()
function reviewChoice(k,i,patch){
 const id=k+'_'+i,old=choiceBank[k][i]
 if(!old)throw Error(id)
 if(!reviewedChoices.has(id))reviewedChoices.set(id,old)
 const next={...old,...patch}
 if(next.options.length!==4||new Set(next.options).size!==4)throw Error(id)
 choiceBank[k][i]=next
}
function reviewQuiz(k,i,patch){
 const old=courses[k].quiz[i]
 if(!old)throw Error(k+' '+i)
 Object.assign(old,patch)
}
function reviewWritten(id,patch){
 const cut=id.lastIndexOf('_'),code=id.slice(0,cut),idx=Number(id.slice(cut+1))
 const group=code===bonusCode?supplemental:bank[code]
 const original=group.items[idx]
 if(!original)throw Error(id)
 if(!originalWritten.has(id))originalWritten.set(id,original)
 const edited={...original,...patch}
 if(original.parts){
  if(edited.parts.length!==original.parts.length||edited.keys.length!==original.keys.length)throw Error(id)
  if(patch.parts&&!patch.text)edited.text=edited.parts.map((s,i)=>letter(i)+' '+s).join('<br>')
  if(patch.keys)[edited.a,edited.b]=edited.keys
 }
 group.items[idx]=edited
}
