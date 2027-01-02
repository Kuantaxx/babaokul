"""Bookmark the E papers, including variable length written tasks and the supplementary exercise."""
from pathlib import Path
from pypdf import PdfReader, PdfWriter
import re,sys
base=Path(__file__).parent
subjects=[('Matematik',5),('Din Kültürü ve Ahlak Bilgisi',5),('Fen Bilimleri',5),('Türkçe',7),('İngilizce',5),('Sosyal Bilgiler',7),('Almanca',10),('Siyer',5),('Din Kültürü · Ek çalışma',1)]
focus='--focus' in sys.argv
if focus:subjects=[subjects[1], subjects[6], subjects[7]]
prefix='Din-Almanca-Siyer-' if focus else 'E-Kitapcigi-'
def books(lesson):
    if "--math-extra" in sys.argv:return "GHIJ"
    if '--masal' in sys.argv:return 'EFABCD'
    if not focus:return 'F' if is_f else 'E'
    return 'ECD' if lesson.startswith('Din') else 'CDAB'
if '--three' in sys.argv:
    subjects=[subjects[0],subjects[6],subjects[7]]
    prefix='Matematik-Almanca-Siyer-E-'
is_f='--f' in sys.argv
if is_f:
    subjects=subjects[:-1]
    prefix='F-Kitapcigi-'
if '--masal' in sys.argv:
    subjects=[('Masal ve Destanlarımız',3)]
    prefix='Masal-ve-Destanlarimiz-'
if '--math-extra' in sys.argv:
    subjects=subjects[:1]
    prefix='Matematik-G-H-I-J-'
expected=[]
for k,n in subjects:
    for i in range(n):
        for form in books(k):expected.append(('Ek çalışma' if k.endswith('çalışma') else f'Senaryo {i+1}')+' · '+form)
numbers=[]
for src,dest in [('questions','Denemeler'),('keys','Cevap-Anahtarlari')]:
    reader=PdfReader(base/('.'+src+'.pdf'))
    pages=[p.extract_text().replace('çalı ş ma', 'çalışma') for p in reader.pages]
    starts=[i for i,s in enumerate(pages) if '5. sınıf · 1. dönem' in s and re.search(r'(Senaryo \d+|Ek çalışma) · [ABCDEFGHIJ]',s.split('\n')[0])]
    print(src,len(pages),len(starts),flush=True)
    assert len(starts)==len(expected) and starts[0]==0,starts
    starts.append(len(pages))
    doc=PdfWriter()
    doc.append(reader,import_outline=False)
    doc.add_metadata({'/Title':'5. Sınıf · '+prefix+dest,'/Author':'Yazılı Kulübü'})
    doc.page_mode='/UseOutlines'
    j=0
    for lesson,n in subjects:
        n*=len(books(lesson))
        top=doc.add_outline_item(lesson,starts[j])
        print(lesson,starts[j]+1,starts[j+n])
        for _ in range(n):
            text='\n'.join(pages[starts[j]:starts[j+1]])
            assert expected[j] in text.splitlines()[0],(j,text[:100])
            nq=int(re.search(r'(\d+) soru · (40|Süresiz)',text)[1])
            assert sum(map(int,re.findall(r'(\d+) puan',text)))==200,(j,text[:100])
            if src=='questions':
                assert len(re.findall(r'\d+\. Soru',text))==nq,j
                numbers.append(nq)
            else:
                pts=re.findall(r'\+(\d+) p',text)
                assert len(pts)>=2*nq and sum(map(int,pts))==100 and numbers[j]==nq,(j,pts)
            if n>1:doc.add_outline_item(expected[j],starts[j],parent=top)
            j+=1
    doc.write(base/(prefix+dest+'.pdf'))
    (base/('.'+src+'.pdf')).unlink()
