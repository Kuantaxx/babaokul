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
choice='\n'.join(read('test-'+k+'.txt') for k in ('alan','dil','olcme'))
js='const choiceSource='+json.dumps(choice,ensure_ascii=False)+';\nconst clubTracks='+read('listen/tracks.json')+',clubClips='+json.dumps(clips)+';\nconst labTextures='+json.dumps(textures)+';\n'+'/*'+read('lib/three-LICENSE.txt')+'*/\n'+read('lib/three.js')+'\n'+'const fSource='+json.dumps(read('f.txt'),ensure_ascii=False)+';\nconst media5='+json.dumps(media)+';\nconst tegmSource='+json.dumps(read('tegm.txt')+'\n'+read('uc-ders.txt'),ensure_ascii=False)+';\nconst eSource='+json.dumps(read('e.txt'),ensure_ascii=False)+';\nconst voices='+json.dumps(voices)+';\nconst extraItems='+json.dumps(read('ek.txt'),ensure_ascii=False)+';\nconst alternative='+json.dumps(read('alternatif.txt'),ensure_ascii=False)+';\nconst schoolSource='+json.dumps(read('dersler.txt'),ensure_ascii=False)+';\nconst contexts='+json.dumps(read('baglam.txt'),ensure_ascii=False)+';\nconst source='+json.dumps(read('sorular.txt'),ensure_ascii=False)+';\n'+'\n'.join(read(n+'.js') for n in ('tables','art','diagrams','model','context','ek','uc-ders','f-figures','tegm','revisions','masal','math-extra','references','profiles','portal','appearance','scenes','choice','practice','inspection','learn','game','microscope','lunar','science','lab','personal','journal','club','atolye','story','week','ink','lib/qrcode','parent-push','homework','parent-grade','guardian','app'))
# Provide light/dark pairs for legacy component colours while keeping their light
# declarations as fallbacks on older WebKit. Print and illustration surfaces stay light.
import re,colorsys
def themed(css):
 def pair(m):
  token=m[0]
  raw='ffffff' if token=='white' else '000000' if token=='black' else token[1:]
  if len(raw) in (3,4):raw=''.join(c*2 for c in raw)
  h,l,s=colorsys.rgb_to_hls(*(int(raw[i:i+2],16)/255 for i in (0,2,4)))
  if l>.985: night='192c36'
  elif l>.935 and s<.42:night='203540'
  elif l>.77 and s<.34:night='37515d'
  elif l<.28 and s<.28:night='eaf6f4'
  else:
   lightness=.18+(1-l)*.52 if l>.62 else .91-l*.4
   rgb=colorsys.hls_to_rgb(h,lightness,min(.62,s*.68))
   night=''.join('%02x'%round(x*255) for x in rgb)
  return 'light-dark('+token+',#'+night+raw[6:]+')'
 def prop(m):
  key,value=m.groups()
  if 'url(' in value or 'light-dark(' in value:return m[0]
  dual=re.sub(r'#[0-9a-fA-F]{3,8}\b|\b(?:white|black)\b',pair,value)
  return m[0]+(';'+key+':'+dual if dual!=value else '')
 return re.sub(r'([a-zA-Z-]+):([^;{}]+)(?=[;}])',prop,css)
html="""<!DOCTYPE html><html lang="tr"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" href="./club-192.png"><meta name="theme-color" content="#134d43"><title>Yazılı Kulübü · 5. Sınıf</title><!--"""+read('Nunito-LICENSE.txt')+'--><style>'+fonts+themed(read('style.css')+read('portal.css')+read('design.css')+read('learn.css')+read('game.css')+read('lab.css')+read('science.css')+read('personal.css')+read('club.css')+read('atolye.css')+read('story.css')+read('week.css')+read('ink.css')+read('guardian.css')+read('choice.css')+read('practice.css'))+read('appearance.css')+'</style><body><header></header><main></main><aside id="warning" role="alert"></aside><dialog></dialog><div id="paper"></div><script>'+js+'</script></body></html>'
(p.parent/'index.html').write_text(html)
