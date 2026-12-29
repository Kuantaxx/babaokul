"""Verify printed counts, build PDF bookmarks, and keep answer sheets separate."""
from pathlib import Path
from pypdf import PdfReader,PdfWriter
import re,sys
context_only="--context" in sys.argv
forms="E" if "--e" in sys.argv else "D" if "--alternative" in sys.argv else "C" if context_only else "AB"
base=Path(__file__).parent
subjects=[('Matematik',5),('Din Kültürü ve Ahlak Bilgisi',5),('Fen Bilimleri',5),('Türkçe',7),('İngilizce',5),('Sosyal Bilgiler',7)]
subjects += [('Almanca',10),('Siyer',5)]
focus='--focus' in sys.argv
if focus: subjects=[subjects[1],*subjects[-2:]]
def books(lesson):
    if not focus: return forms
    return 'ECD' if lesson.startswith('Din') else 'CDAB'
for src,dest,step in [('questions','Denemeler',2),('keys','Cevap-Anahtarlari',1)]:
    if focus: dest="Din-Almanca-Siyer-"+dest
    elif forms=="E": dest="E-Kitapcigi-"+dest
    elif forms=="D": dest="Alternatif-"+dest
    elif context_only: dest="Baglam-"+dest
    reader=PdfReader(base/('.'+src+'.pdf'))
    assert len(reader.pages)==sum(n*len(books(l)) for l,n in subjects)*step, len(reader.pages)
    doc=PdfWriter()
    doc.append(reader,import_outline=False)
    doc.add_metadata({'/Title':'Yazılı Kulübü · 5. Sınıf · '+dest,'/Author':'Yazılı Kulübü'})
    doc.page_mode='/UseOutlines'
    page=0
    for lesson,n in subjects:
        top=doc.add_outline_item(lesson,page)
        for s in range(1,n+1):
            for f in books(lesson):
                text='\n'.join(reader.pages[page+i].extract_text() for i in range(step))
                assert f'Senaryo {s} · {f}' in text.splitlines()[0]
                nq=int(re.search(r'(\d+) soru · 40',text)[1])
                assert sum(map(int,re.findall(r'(\d+) puan',text)))==200
                if step==2:
                    assert len(re.findall(r'\d+\. Soru',text))==nq
                    assert '2. sayfa' in reader.pages[page+1].extract_text()
                else:
                    pts=re.findall(r'\+(\d+) p',text)
                    assert len(pts)==2*nq and sum(map(int,pts))==100
                doc.add_outline_item(f'Senaryo {s} · {f}',page,parent=top)
                page+=step
    out=base/(dest+'.pdf')
    doc.write(out)
    assert len(PdfReader(out).outline)==len(subjects)*2
    print(dest,page)
    (base/('.'+src+'.pdf')).unlink()
