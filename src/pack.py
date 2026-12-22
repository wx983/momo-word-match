"""Usage: python3 pack.py [target HTML] [--check] [--web]. No external packages."""
import base64,json,sys,shutil
from pathlib import Path
root=Path(__file__).resolve().parent
def read(n):
    return (root/n).read_text('utf8')
def uri(n,mime):
    return 'data:'+mime+';base64,'+base64.b64encode((root/n).read_bytes()).decode('ascii')
def js(data):
    return json.dumps(data,ensure_ascii=False).replace('<',r'\u003c')
dst=next((Path(arg) for arg in sys.argv[1:] if not arg.startswith('--')),root/'index.html')
dst.parent.mkdir(exist_ok=True,parents=True)
data=json.loads(read('data.json'))
assert len(set(x[0].lower() for x in data['words'][:1560]))==1560
assert len(data['parts'])==240 and len(data['words'])==1800
assert json.loads(read('lines.json'))==[w[0] for w in data['words']]
pet=json.loads(read('petlines.json'))
mods=['orchard','animals','stuff','artA','artB','artC','artD','artE','engine','icons','game']
code='\n;\n'.join(read(n+'.js') for n in mods)
html=read('page.html').replace('@@scripts@@',code).replace('@@style@@',read('style.css')).replace('@@words@@',js(data)).replace('@@petlines@@',js(pet))
def res(n,mime):
    if '--web' in sys.argv:
        target=dst.parent/n
        target.parent.mkdir(exist_ok=True,parents=True)
        shutil.copyfile(root/n,target)
        return n
    return uri(n,mime)
sounds={voice:[res(voice+'/'+str(i)+'.mp3','audio/mpeg') for i in range(1800+len(pet))] for voice in ('pip','sunny')}
html=html.replace('@@audio@@',js(sounds))
def webp(name):
    return res('build/'+name+'.webp','image/webp')
scenes='field forest cafe school trip rainbow room fashion sport nature sea space mood time city'.split()
html=html.replace('@@scenes@@',js({n:webp(n) for n in scenes})).replace('@@pets@@',js([webp(x) for x in ('momo','petChef','petRain','petMagic','petSpace')]))
for asset,mime in [('icon.png','image/png'),('momo.webp','image/webp'),('town.woff','font/woff'),('nunito.woff','font/woff')]:
    html=html.replace('@@'+asset+'@@',res('build/'+asset,mime))
html=html.replace('@@licenses@@',(read('credits/Nunito.txt')+'\n'+read('credits/Noto.txt')).replace('--','—'))
assert '@@' not in html
dst.write_text(html,'utf8')
print(dst,dst.stat().st_size)
if '--check' in sys.argv:
    content=read('game.js')
    test=content.rsplit('})();',1)[0].replace("const storageKey='momo.wordgarden.v2',legacy='momo.wordgarden.v1';","const storageKey='momo.test.'+innerWidth+'-'+innerHeight,legacy=storageKey;localStorage.removeItem(storageKey);")
    test=test.replace("fn()},t)","fn()},1)").replace('audio.src=AUDIO[pack][i];','audio.muted=true;audio.src=AUDIO[pack][i];')
    demo=html.replace(content,test+read('check-ui.js')+'\n})();')
    (dst.parent/'verify.html').write_text(demo,'utf8')
