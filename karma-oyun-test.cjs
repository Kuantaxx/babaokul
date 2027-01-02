// Access the local task factories only in an isolated test context, without changing the browser API.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=name=>fs.readFileSync(__dirname+'/src/'+name+'.js','utf8')
const mix=source('choice').match(/function choiceMix\(list\)[\s\S]*?\n}/)[0]
const {arithmetic,journey,makers,atConstruction}=vm.runInNewContext([
 'let seed=1408; Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)',
 source('art').split('function icon(')[0],source('diagrams'),mix,source('story'),source('atolye'),
 source('adventure').replace('return ()=>homeRoom()','return makers'),
 source('game').replace('return function gameView(mode','return {arithmetic,journey}; function gameView(mode'),
 '({makers:adventure,...gameView,atConstruction})'
].join('\n;'),{setInterval(){}})
function compute(expr){
 const [a,op1,b,op2,c]=expr.split(' ')
 const calc=(a,op,b)=>({'+':a+b,'−':a-b,'÷':a/b,'×':a*b})[op]
 const first=calc(+a,op1,+b)
 return op2?calc(first,op2,+c):first
}
const distinct=new Set()
for(let kind=0;kind<5;kind++){
 for(let x=24;x<=86;x++)for(let d=1;d<=3;d++){
  const q=arithmetic(kind,(lo,hi)=>lo===24?x:lo===1?d:lo+(x-24)%(hi-lo+1))
  distinct.add(q.task)
  assert.equal(compute(q.task),q.answer)
  assert.equal(q.paths.filter(p=>compute(p)===q.answer).length,1)
  assert.equal(compute(q.paths[0]),q.answer)
 }
}
assert.equal(distinct.size,2*63*3+33+36+10)
for(const seed of [0,1,222,4294967295]){
 const words=[0,1,2].flatMap(i=>journey(false,seed,i))
 assert.equal(new Set(words.map(q=>q.strategy)).size,15)
 for(const q of words)for(const key of ['paths','answers','order','options'])assert.equal(new Set(q[key]).size,3)
}
for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)for(const flip of [false,true]){
 const {svg,valid,description}=atConstruction(a,b,flip)
 const [small,mid,large]=[a,b,6].sort((x,y)=>x-y)
 assert.equal(valid,small+mid>large)
 assert.equal(description.includes('Tek noktada'),small+mid===large)
 const centers=[...svg.matchAll(/<circle cx="([^"]+)" cy="([^"]+)" r="6" stroke="#11334e"/g)]
 assert.equal(centers.length,small+mid>=large?3:2)
 if(centers.length===3){
  const [,x,y]=centers[2]
  assert.ok(Math.abs(Math.hypot(x-180,y-204)-20*a)<1e-6)
  assert.ok(Math.abs(Math.hypot(x-300,y-204)-20*b)<1e-6)
 }
}
const routes=new Set(),orders=new Set()
for(let i=0;i<300;i++){
 const cards=makers.map(make=>make(i))
 for(const q of cards){
  assert.ok(q.hint&&q.prompt&&q.why&&!q.picture.includes('undefined'))
  const pool=[...q.options]
  for(const answer of q.answer){
   const at=pool.indexOf(answer)
   assert.notEqual(at,-1,q.prompt)
   pool.splice(at,1)
  }
 }
 const [bridge,moon,cell,letters,,dates,map,,,tale]=cards
 const [a,b,c]=bridge.picture.match(/\d+/g).map(Number)
 assert.equal(bridge.answer.join(),[a*b,a*b+c].join())
 assert.equal(moon.answer[0],['İlk dördün','Dolunay','Son dördün','Yeni ay'][i%4])
 assert.ok(moon.picture.includes(['karanlık','sağ yarısı beyaz','tamamı beyaz','sol yarısı beyaz'][i%4]))
 assert.ok(cell.picture.includes(cell.answer[0]+'. '+['Yeşil taralı oval','Mor daire','Geniş mavi bölme','Turuncu kıvrımlı şekil'][i%4]))
 orders.add(cell.picture.match(/aria-label="([^"]+)"/)[1])
 for(const q of [letters,dates,tale])assert.notEqual(q.options.join(),q.answer.join())
 assert.equal([...dates.options].sort().join(),dates.answer.join())
 const dirs=map.prompt.match(/doğuya|batıya|güneye|kuzeye/g)
 routes.add(dirs.join())
 let pos=4
 for(let j=0;j<2;j++){
  pos+=({doğuya:1,batıya:-1,güneye:3,kuzeye:-3})[dirs[j]]
  assert.equal(map.answer[j],map.options[pos])
 }
 assert.equal(tale.picture.includes('data-token="butterfly"'),tale.answer.join().includes('kelebek'))
}
assert.equal(routes.size,8)
assert.equal(orders.size,24)
console.log('PASS · 457 işlemin tamamı, 15 sözcük, 128 çizim, 11 oyunda 300’er görev, 8 yön rotası, 24 hücre etiketi sıralaması')
