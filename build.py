from pathlib import Path
from base64 import b64encode
import json
p=Path(__file__).parent/'src'
def read(name):return (p/name).read_text().strip()
fonts=''
for suffix in ['', '-ext']:
 data=b64encode((p/f'nunito-latin{suffix}-wght-normal.woff2').read_bytes()).decode()
 ran='unicode-range:U+0100-024F,U+1E00-1EFF;' if suffix else ''
 fonts+='@font-face{font-family:Nunito;font-weight:200 1000;src:url(data:font/woff2;base64,'+data+') format("woff2");'+ran+'}'
voices=[b64encode((p/f'de{i}.mp3').read_bytes()).decode() for i in range(6)]
media={f.stem:'data:image/'+('jpeg' if f.suffix=='.jpg' else 'png')+';base64,'+b64encode(f.read_bytes()).decode() for f in (p/'tegm').glob('*') if f.suffix in ('.jpg','.png')}
textures={f.stem:'data:image/'+('jpeg' if f.suffix=='.jpg' else 'webp')+';base64,'+b64encode(f.read_bytes()).decode() for f in (p/'space').glob('*') if f.suffix in ('.jpg','.webp')}
clips=[b64encode((p/'listen'/f'{i}.mp3').read_bytes()).decode() for i in range(8)]
js='const clubTracks='+read('listen/tracks.json')+',clubClips='+json.dumps(clips)+';\nconst labTextures='+json.dumps(textures)+';\n'+'/*'+read('lib/three-LICENSE.txt')+'*/\n'+read('lib/three.js')+'\n'+'const fSource='+json.dumps(read('f.txt'),ensure_ascii=False)+';\nconst media5='+json.dumps(media)+';\nconst tegmSource='+json.dumps(read('tegm.txt')+'\n'+read('uc-ders.txt'),ensure_ascii=False)+';\nconst eSource='+json.dumps(read('e.txt'),ensure_ascii=False)+';\nconst voices='+json.dumps(voices)+';\nconst extraItems='+json.dumps(read('ek.txt'),ensure_ascii=False)+';\nconst alternative='+json.dumps(read('alternatif.txt'),ensure_ascii=False)+';\nconst schoolSource='+json.dumps(read('dersler.txt'),ensure_ascii=False)+';\nconst contexts='+json.dumps(read('baglam.txt'),ensure_ascii=False)+';\nconst source='+json.dumps(read('sorular.txt'),ensure_ascii=False)+';\n'+'\n'.join(read(n+'.js') for n in ('tables','art','diagrams','model','context','ek','uc-ders','f-figures','tegm','revisions','masal','math-extra','references','profiles','portal','learn','game','microscope','lunar','science','lab','personal','journal','club','atolye','story','week','ink','lib/qrcode','parent-push','homework','parent-grade','guardian','app'))
html="""<!DOCTYPE html><html lang="tr"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" href="./club-192.png"><meta name="theme-color" content="#134d43"><title>Yazılı Kulübü · 5. Sınıf</title><!--"""+read('Nunito-LICENSE.txt')+'--><style>'+fonts+read('style.css')+read('portal.css')+read('design.css')+read('learn.css')+read('game.css')+read('lab.css')+read('science.css')+read('personal.css')+read('club.css')+read('atolye.css')+read('story.css')+read('week.css')+read('ink.css')+read('guardian.css')+'</style><body><header></header><main></main><aside id="warning" role="alert"></aside><dialog></dialog><div id="paper"></div><script>'+js+'</script></body></html>'
(p.parent/'index.html').write_text(html)
