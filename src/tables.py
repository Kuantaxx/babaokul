"""python3 src/tables.py <folder containing MEB workbooks> > src/tables.js"""
import sys,json,re,openpyxl
from pathlib import Path
result={}
for key,file,start,end in [('mat','ilkmat3','I','M'),('din','dkab_orta4','H','L'),('fen','fen3_2','H','L'),('tur','turkce2','I','O'),('eng','ingilizce_orta2','H','L'),('sos','sosyal2','I','O')]:
    sheet=openpyxl.load_workbook(Path(sys.argv[1])/(file+'.xlsx'),data_only=True).worksheets[0]
    assert '5' in sheet.title and '2.' in sheet[start+'5'].value
    cols=range(ord(start)-64,ord(end)-63)
    scenarios=[[] for _ in cols]
    for row in range(7,sheet.max_row+1):
        for idx,c in enumerate(cols):
            count=sheet.cell(row,c).value
            if count:
                code=re.match(r'[A-Z.]+5\.[\dA-Z]+(?:\.[\dA-Z]+)?',sheet.cell(row,2 if key in ('tur','eng') else 3).value.strip()).group()
                scenarios[idx].extend([code]*int(count))
    result[key]=scenarios
print('const tables = '+json.dumps(result,ensure_ascii=False,indent=2)+';')
