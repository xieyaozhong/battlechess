# 從 Chiron GoRound TC（昭源環方，SIL OFL）取出遊戲用到的字，做成兩個粗細的小字型檔
# 用法：python3 tools/fonts.py 字型套件資料夾（@fontsource-variable/chiron-goround-tc 解開後的 package）
import sys, glob, os, re, tempfile
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.subset import Subsetter, Options
from fontTools.merge import Merger
root = os.path.join(os.path.dirname(__file__), '..'); pkg = sys.argv[1]
text = ''.join(open(f, encoding='utf8').read() for f in glob.glob(root + '/src/**/*.js', recursive=True) + [root + '/index.html'] if os.path.exists(f))
need = {ord(c) for c in text if ord(c) > 0x2000} | set(range(0x20, 0x7f)) | {ord(c) for c in '·×÷％＋－：／、。，！？「」『』（）…—～★☆○●▲▼◀▶±°'}
os.makedirs(root + '/app/fonts', exist_ok=True); tmp = tempfile.mkdtemp(); got = set()
for name, w in (('r', 500), ('b', 800)):
    parts = []
    for f in sorted(glob.glob(pkg + '/files/*wght-normal*.woff2')):
        t = TTFont(f); have = set(t.getBestCmap()) & need - (got if False else set())
        have = {c for c in have if (name, c) not in got}
        if not have: continue
        got |= {(name, c) for c in have}
        t = instancer.instantiateVariableFont(t, {'wght': w}); o = Options(); o.layout_features = ['kern']; o.notdef_outline = True; o.hinting = False; o.drop_tables += ['GPOS', 'GSUB', 'GDEF', 'BASE', 'STAT', 'vhea', 'vmtx', 'VORG']
        s = Subsetter(o); s.populate(unicodes=have); s.subset(t); t.flavor = None; p = f'{tmp}/{name}{len(parts)}.ttf'; t.save(p); parts.append(p)
    m = Merger().merge(parts) if len(parts) > 1 else TTFont(parts[0])
    for r in m['name'].names: pass
    m.flavor = 'woff2'; out = f'{root}/app/fonts/{name}.woff2'; m.save(out); miss = [chr(c) for c in need if (name, c) not in got]
    print(name, len(parts), '份', len(m.getGlyphOrder()), '字', os.path.getsize(out) // 1024, 'KB', '缺字：' + ''.join(miss) if miss else '')
