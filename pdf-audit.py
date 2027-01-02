"""Check every exported question, scoring part and bookmark. Requires PyMuPDF and Playwright."""
import json
import re
import subprocess
import sys
import unicodedata
from collections import Counter
from pathlib import Path

import pymupdf as pdf

root = Path(__file__).resolve().parent
folder = Path(next((a for a in sys.argv[1:] if a!='--index'),root))
locations = ['Soru kimliği\tKitapçık\tSoru no\tSoru dosyası\tSoru sayfası\tCevap dosyası\tCevap sayfası']
model = json.loads(subprocess.check_output(['node', '-e', r"""
const {chromium}=require('playwright')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({offline:true})
  await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href)
  console.log(JSON.stringify(await p.evaluate(()=>{
   const plain=s=>{
    const box=document.createElement('div')
    box.innerHTML=s
    return box.textContent
   }
   const rows={}
   function record(k,i,f,refs){
    const label=name(k)+' · '+(i<0?'Ek çalışma':'Senaryo '+(i+1))+' · '+booklet(f)
    const used=new Set()
    rows[label]=refs.map((x,j)=>{
     const q=getQ(x),keys=q.keys||[q.a,q.b],id=tagOf(x)
     if(!itemReviews[id]||keys.some(v=>!v))throw Error(id)
     const prompt=(q.parts||[q.text]).map(plain)
     if(q.caption)prompt.unshift(plain(q.caption))
     const expected=keys.map(plain)
     if(q.listening)expected.unshift(plain(q.listening))
     const picture=q.fig&&!used.has(q.fig)?figs[q.fig]:''
     if(picture){
      const box=document.createElement('div')
      box.innerHTML=picture
      box.querySelectorAll('button,audio,svg,style').forEach(el=>el.remove())
      const walker=document.createTreeWalker(box,NodeFilter.SHOW_TEXT)
      while(walker.nextNode()){
       const wording=walker.currentNode.textContent.trim()
       if(wording.length>1)prompt.push(wording)
      }
     }
     used.add(q.fig)
     return {id,prompt,expected,score:points(refs.length,j),parts:splitPts(refs.length,j,keys.length),
             images:(picture.match(/<img\b/g)||[]).length,hasParts:!!q.parts}
    })
   }
   for(const k in tables)for(const f of editions(k))for(const s of tables[k].keys())record(k,s,f,questions(k,s,f))
   record('din',-1,5,bonusList)
   return rows
  })))
 }finally{await b.close()}
})()
"""], cwd=root))

def norm(text):
    return re.sub(r'\s+', '', unicodedata.normalize('NFKC', text).replace('\u00ad', ''))

def read_sheets(doc):
    pages = []
    starts_by_page = []
    for p in doc:
        display = p.get_textpage()
        text = display.extractText()
        assert 'Yazılı Kulübü' in text and 'undefined' not in text and 'Görseli büyüt' not in text, (doc.name, p.number)
        body = text.rsplit('Yazılı Kulübü', 1)[0]
        assert body.strip() and abs(p.rect.width - 595) < 2 and abs(p.rect.height - 842) < 2, (doc.name,p.number)
        for x0,y0,x1,y1,word,*_ in display.extractWORDS():
            if x0<29 or x1>567 or y0<25 or (y0<816 and y1>812):
                problems.append(('margin',doc.name,p.number+1,word))
        pages.append(body)
        starts_by_page.append(len(re.findall(r'(?m)^\d+\. Soru\s*\n',body)))
    starts = []
    for depth,title,page in doc.get_toc():
        if depth == 2 or title.endswith('Ek çalışma'):
            if depth == 2:
                assert title in pages[page-1].splitlines()[0], (doc.name, page, title)
            starts.append(page-1)
    assert starts[0] == 0 and starts == sorted(set(starts))
    sheets = {}
    for first,end in zip(starts,starts[1:]+[len(doc)]):
        label = re.split(r' · (?:Bağlam temelli|Cevap anahtarı)',pages[first].splitlines()[0])[0].strip()
        assert label in model and label not in sheets, (doc.name, first+1, label)
        sheets[label] = (first,end,'\n'.join(pages[first:end]))
    return sheets,starts_by_page

problems = []
covered = set()
ids = set()
counts = Counter()
for path in sorted(folder.glob('*Denemeler.pdf')):
    with pdf.open(path) as questions, pdf.open(path.with_name(path.name.replace('Denemeler','Cevap-Anahtarlari'))) as keys:
        qs,by_page = read_sheets(questions)
        ks,_ = read_sheets(keys)
        assert list(qs)==list(ks),path
        counts['files']+=2
        counts['pages']+=len(questions)+len(keys)
        counts['sheets']+=len(qs)
        for label,(start,end,text) in qs.items():
            covered.add(label)
            expected=model[label]
            keytext=ks[label][2]
            assert re.findall(r'(?m)^(\d+)\. Soru\s*\n',text)==[str(i+1) for i in range(len(expected))]
            parts=re.split(r'(?m)^\d+\. Soru\s*\n',text)[1:]
            answers=[]
            rest=keytext
            for index in range(1,len(expected)+1):
                marker=re.search(rf'(?m)^{index}\. (?!sınıf)',rest)
                assert marker,(label,index)
                if index>1:
                    answers.append(rest[:marker.start()])
                rest=rest[marker.end():]
            answers.append(rest)
            assert len(parts)==len(answers)==len(expected),(path,label,len(parts),len(answers),len(expected))
            assert sum(q['score'] for q in expected)==100
            images=sum(len(questions[p].get_image_info()) for p in range(start,end))
            if images<sum(q['images'] for q in expected):
                problems.append(('image',label,images))
            page_numbers=[i+1 for i in range(start,end)
                          for _ in range(by_page[i])]
            assert len(page_numbers)==len(expected)
            assert ks[label][1]-ks[label][0]==1,(label,'answer pages')
            for n,(q,task,answer) in enumerate(zip(expected,parts,answers)):
                locations.append('\t'.join([q['id'],label,str(n+1),path.name,str(page_numbers[n]),
                                            Path(keys.name).name,str(ks[label][0]+1)]))
                ids.add(q['id'])
                counts['questions']+=1
                counts['criteria']+=len(q['parts'])
                for side,content,items in [('task',task,q['prompt']),('key',answer,q['expected'])]:
                    assert int(re.search(r'(\d+) puan',content)[1])==q['score'], (label,q['id'],side)
                    for item in items:
                        if norm(item) not in norm(content):
                            problems.append((side,label,q['id'],item[:80]))
                marks=[int(v) for v in re.findall(r'\+(\d+) p',answer)]
                assert marks==q['parts'] and sum(marks)==q['score'],(label,q['id'],marks)
                if q['hasParts']:
                    assert not re.search(r'\(\d+\n+p\)',task), (label,q['id'],'split score')
                    assert [int(v) for v in re.findall(r'\((\d+)\s+p\)',task)]==marks,(label,q['id'])
        print(path.name,len(qs),len(questions),len(keys))
print(dict(counts),len(covered),'unique sheets',len(ids),'unique questions')
assert covered==set(model) and len(ids)==790 and counts['files']==18
if problems:
    print(Counter(p[0] for p in problems))
    for p in problems[:25]:print(p)
    raise SystemExit(1)

if '--index' in sys.argv:
    (folder/'PDF-Soru-Dizini.tsv').write_text('\n'.join(locations)+'\n',encoding='utf-8')
