#!/usr/bin/env python3
"""把真貓錄音剪成遊戲用的一條音檔：app/snd/cats.mp3，位置表寫進 src/data/voices.js，出處寫進 app/snd/credits.json
用法：python3 -I tools/voices.py <cat-sounds-app-storage 的資料夾> <ESC-50 貓叫的資料夾，含 src.json>
錄音全部來自 freesound.org 與 archive.org，授權是 CC0 或 CC BY。"""
import json, os, re, subprocess, sys
import numpy as np
A, B = sys.argv[1], sys.argv[2]; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SR = 32000
# 每隻貓兩段：平常叫、放絕招時叫。[檔案, 起, 迄, 速度]。E 開頭是 ESC-50 的檔案
CATS = {
 'jipai': (['kitten/young', .79, 1.20, 1], ['kitten/young', 3.60, 4.11, 1.04]), 'heilun': (['meow/senior', .04, .56, .88], ['meow/sharp', 0, .72, .82]), 'zhennai': (['meow/siamese', .17, 1.04, 1], ['meow/siamese3', .05, .84, 1.05]),
 'mianhua': (['kitten/cute', 0, .5, .95], ['happy/soft-mew', .09, .77, .92]), 'digua': (['meow/feedme', .14, 1.02, 1], ['E2-110010-A-5', 0, .57, 1]), 'daju': (['funny/russian-blue', .02, 1.5, .9], ['funny/complaint', .02, 1.6, .78]),
 'pingan': (['meow/classic', .02, .82, .95], ['E5-256452-A-5', 0, .83, 1.05]), 'luogu': (['funny/short-yowl', .02, .85, 1], ['funny/dramatic-cry', .02, .70, 1]), 'qiantong': (['meow/simple', .02, .71, 1], ['E4-120160-A-5', 0, .91, 1]),
 'xingshi': (['E4-133047-A-5', .03, .74, 1], ['E4-133047-C-5', 1.24, 2.38, 1.04]), 'menshen': (['funny/grumble', .03, 1.02, .86], ['angry/furious', 1.85, 3.14, .86]), 'hongxian': (['seasonal/sweet-call', .12, 1, 1.05], ['seasonal/smooth-call', .15, 1.3, 1.05]),
 'touyu': (['meow/reiterated', 0, .30, 1.1], ['meow/squeaky', 0, .36, 1.14]), 'xiaojuan': (['kitten/calling', .34, .80, 1], ['kitten/calling', 2.41, 2.87, 1.05]), 'langhua': (['E5-214759-A-5', 0, .78, 1], ['E5-214759-B-5', .10, .95, 1.04]),
 'jiusheng': (['E5-177614-A-5', .32, .78, .95], ['E5-177614-A-5', 1.75, 2.13, .95]), 'dengta': (['seasonal/longing-call', .03, 1.44, 1], ['seasonal/desperate-meow', .08, 1.22, 1]), 'chuanzhang': (['funny/cameron-howl', .01, .82, .88], ['funny/night-serenade', .04, 1, .84]),
 'shaoye': (['kitten/snowball', 3.55, 4.08, .95], ['kitten/snowball', 5.11, 5.80, .95]), 'guanjia': (['meow/soft', .03, .88, .95], ['meow/exasperated', 0, .57, .95]), 'gongjue': (['funny/bathtub-concert', 1.64, 2.70, .94], ['funny/bathtub-concert', .02, 1.03, .94]),
 'furen': (['seasonal/crying-call', .39, 1.32, 1], ['seasonal/crying-call', 1.63, 2.41, 1]), 'buou': (['E4-149940-A-5', 2.43, 3.33, .92], ['E4-149940-B-5', .91, 1.70, .92]), 'zhaocai': (['happy/purr-meow', .63, 1.32, 1], ['E4-149940-A-5', .83, 1.86, 1.08]),
 'cainiao': (['kitten/attention', .02, .65, 1.04], ['kitten/attention', 2.87, 3.41, 1.04]), 'huofu': (['E5-172639-A-5', 4.13, 4.74, .95], ['E5-172639-A-5', .95, 1.55, .95]), 'haobing': (['seasonal/beep-meow', .14, .69, 1.05], ['E5-172299-A-5', 2.26, 3.33, 1]),
 'chihou': (['meow/short', .21, 1, 1], ['E2-82274-B-5', .55, 1.31, 1]), 'paozhang': (['meow/general', .01, .76, .9], ['E2-110011-A-5', 0, 1.05, .86]), 'lianzhang': (['fight/howl-one', .36, 1.75, .95], ['fight/howl-two', .60, 2.10, .95]),
 'shutong': (['kitten/three-weeks', .03, .57, 1], ['kitten/three-weeks', 2.42, 3.08, 1]), 'moshui': (['seasonal/tweet-call', 2.92, 3.67, 1], ['meow/double', 0, .22, 1, 'meow/double', .84, 1.05]), 'keshui': (['seasonal/soft-whine', .02, .65, .88], ['happy/whirr', .10, .84, .78]),
 'zhentan': (['E3-95695-B-5', 1.56, 2.21, 1], ['E3-95695-B-5', .26, 1.09, 1]), 'shiren': (['seasonal/eerie-call', 5.40, 6, .96], ['seasonal/eerie-call', 1.03, 2.75, .96]), 'jiuming': (['funny/alien-howl', .05, .92, 1], ['funny/attention-please', .03, .85, .94]),
 'caicha': (['mama/kitten-squeaks', 1.93, 2.52, 1], ['mama/kitten-squeaks', 8.32, 8.89, 1.04]), 'xianggu': (['kitten/little', .39, 1.01, .94], ['kitten/little', 4.69, 5.45, .94]), 'zhusun': (['E3-95698-A-5', .05, .66, .95], ['E3-95697-A-5', .03, .96, .95]),
 'asen': (['meow/siamese2', .19, 1.21, .84], ['E3-146964-A-5', .06, 1.8, .82]), 'shihu': (['trills/trilling', 3.33, 4.12, .88], ['fight/roar-2', .09, .88, 1]), 'yunbao': (['bigcats/tiger-cry', 0, 1.25, 1], ['bigcats/tiger-roar', 0, .92, 1]),
}
# 大家共用的：哈氣、低吼、尖叫、顫音、紙箱。最後一格是音量
POOL = {
 'hiss': [['angry/hiss-angry', .70, 1.60, 1], ['angry/hiss-long', 1.34, 2.11, 1], ['angry/hiss-sharp', .15, 1.0, 1], ['angry/hiss-short', .20, 1.1, 1], ['seasonal/courtship-spat', 3.29, 3.75, 1], ['seasonal/courtship-spat', 4.10, 4.62, 1]],
 'growl': [['angry/growl-low', .67, 2.3, 1.1], ['fight/growl-2', .3, 1.9, 1.25], ['fight/growl-3', .4, 2.0, 1.1]], 'yowl': [['fight/bossy-scream', .07, 1.07, 1], ['fight/swat-fuss', 0, 1.14, 1], ['funny/scream', .16, 1.2, 1], ['fight/cat-fight', 1.11, 2.02, 1]],
 'trill': [['happy/twit-hello', 0, .36, 1], ['happy/twit-happy', .02, .34, 1], ['happy/twit-purr', .02, .37, 1], ['happy/twit-quick', .01, .33, 1], ['trills/trill-6', 0, .28, 1], ['trills/quiet-trill', .01, .57, 1]],
 'box': [['toys/cardboard-box', 0, 0, 1]], 'cricket': [['toys/cricket', 0, 4.3, 1]],
}
def path(f): return f'{B}/{f[1:]}.wav' if f[0] == 'E' else f'{A}/sounds/{f}.mp3'
def dec(f, a, b, r=1, extra=''):
    t = (f'atrim={a}:{b},asetpts=PTS-STARTPTS,' if b > a else '') + f'aresample=48000,asetrate={int(48000 * r)},aresample={SR}' + extra
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', path(f), '-ac', '1', '-af', t, '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(np.float64).copy()
def env(x, w=.01): n = int(SR * w); k = max(1, len(x) // n); return np.sqrt((x[:k * n].reshape(k, n) ** 2).mean(1) + 1e-12), n
def shape(x, lo, hi):  # 只留 lo–hi Hz，過渡平滑
    S = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(S / np.sqrt(1 + (lo / np.maximum(f, 1)) ** 8) / np.sqrt(1 + (f / hi) ** 10), len(x))
def denoise(x, full, amt=.16):  # 用整段錄音最安靜的部分估底噪，輕輕壓下去
    n, h = 1024, 256; w = np.hanning(n + 1)[:n]; pad = lambda y: np.pad(y, (n, n)); F = lambda y: np.array([np.fft.rfft(y[i:i + n] * w) for i in range(0, len(y) - n, h)])
    N = np.abs(F(pad(full))); e = (N ** 2).sum(1); q = N[(e > e.max() * 1e-7) & (e <= np.percentile(e[e > e.max() * 1e-7], 12))]
    if len(q) < 3: return x
    nz = np.sqrt((q ** 2).mean(0)); X = F(pad(x)); M = np.abs(X); G = np.maximum(amt, 1 - (1.7 * nz / np.maximum(M, 1e-9)) ** 2); k = np.ones(3) / 3; G = np.apply_along_axis(lambda v: np.convolve(v, k, 'same'), 0, G); G = np.apply_along_axis(lambda v: np.convolve(v, k, 'same'), 1, G)
    out = np.zeros(len(x) + 2 * n + n); win = np.zeros_like(out)
    for i, s in enumerate(X * G): out[i * h:i * h + n] += np.fft.irfft(s, n) * w; win[i * h:i * h + n] += w ** 2
    return (out / np.maximum(win, 1e-3))[n:n + len(x)]
def loud(x):  # 近似人耳：低頻不算，取最響的部分
    y = shape(x, 350, 12000); e, _ = env(y, .02); t = np.sort(e)[::-1]; return float(np.sqrt((t[:max(3, int(len(t) * .5))] ** 2).mean()))
def norm(x, tgt): x = x * tgt / max(loud(x), 1e-5); p = np.abs(x).max(); return x if p < .8 else np.where(np.abs(x) < .6, x, np.sign(x) * (.6 + .3 * np.tanh((np.abs(x) - .6) / .3)))
def trim(x, db=-34, fi=.006, fo=.045):
    e, n = env(x); ok = np.where(e > e.max() * 10 ** (db / 20))[0]; a, b = max(0, ok[0] - 1) * n, min(len(x), (ok[-1] + 3) * n); x = x[a:b]; i, o = int(SR * fi), min(len(x) // 3, int(SR * fo)); x[:i] *= np.linspace(0, 1, i) ** 2; x[-o:] *= np.linspace(1, 0, o) ** 2; return x
def clip(c, tgt=.17, lo=130, hi=12500, nr=True):
    f, a, b, r = c[:4]; x = dec(f, a, b, r)
    if nr: x = denoise(x, dec(f, 0, 0, r))
    if len(c) > 4: y = dec(c[4], c[5], c[6], r); x = np.concatenate([trim(shape(x, lo, hi)), np.zeros(int(SR * .05)), trim(shape(y, lo, hi))])
    return trim(norm(shape(x, lo, hi), tgt))
def loop(f, a, L, X=.35, **k):  # 首尾交叉淡化，可以無限循環
    x = shape(dec(f, a, a + L + X), k.get('lo', 60), k.get('hi', 5200)); n, m = int(L * SR), int(X * SR); y = x[:n].copy(); t = np.linspace(0, np.pi / 2, m); y[:m] = y[:m] * np.sin(t) + x[n:n + m] * np.cos(t); return y
out, idx, at = [], {}, 0
def put(name, x, gap=.07):
    global at; idx[name] = [round(at / SR * 1000), round(len(x) / SR * 1000)]; g = np.zeros(int(SR * gap)); out.extend([x, g]); at += len(x) + len(g)
mk = np.zeros(int(SR * .25)); i0 = int(SR * .05); mk[i0:i0 + 96] = .9 * np.sin(np.arange(96) / SR * 2 * np.pi * 1000) ; out.append(mk); at += len(mk)  # 開頭一個小標記，用來對準各家瀏覽器解碼後的位移
WILD = {'shihu': .15, 'yunbao': .125}  # 吼聲的能量在低頻，音量另外調
for id, (m, c) in CATS.items(): put(id + '.m', clip(m, WILD.get(id, .17))); put(id + '.c', clip(c, WILD.get(id, .2)))
for k, L in POOL.items():
    if k in ('box', 'cricket'): continue
    for i, c in enumerate(L): put(f'{k}{i}', clip(c, {'hiss': .15, 'growl': .15, 'yowl': .18, 'trill': .15}[k], nr=k != 'hiss'))
b = dec('toys/cardboard-box', 0, 0); e, n = env(b, .02); pk = [i for i in range(3, len(e) - 30) if e[i] == e[max(0, i - 25):i + 25].max()]; pk = sorted(pk, key=lambda i: -e[i])[:3]
for j, i in enumerate(pk): put(f'box{j}', trim(norm(shape(b[max(0, i - 4) * n:(i + 26) * n], 170, 11000), .10), -30, .003, .12))
put('cricket', trim(norm(shape(denoise(dec('toys/cricket', 0, 4.3), dec('toys/cricket', 0, 0)), 1500, 9000), .1), -34, .1, .3))
p = loop('purr/loud', 1.0, 4.12); p = p + .9 * shape(p, 380, 4200); p = p / max(np.abs(p).max(), 1e-6) * .7; put('purr', p, .3)
x = np.concatenate(out); raw = '/tmp/cats.f32'; x.astype(np.float32).tofile(raw); mp3 = f'{ROOT}/app/snd/cats.mp3'; os.makedirs(os.path.dirname(mp3), exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', raw, '-c:a', 'libmp3lame', '-b:a', '56k', '-map_metadata', '-1', mp3], check=True)
# 出處
T = {}
for l in open(f'{A}/LICENSES.md', encoding='utf8'):
    m = re.match(r'^- (.+) - (.+) - (CC0|CC-BY[-\d.]*) - (https?://\S+)$', l.strip())
    if m and 'photo' not in l: T[m[4]] = (m[1], m[2], m[3])
cat = {s['file'][7:-4]: s for p in json.load(open(f'{A}/catalog.json', encoding='utf8'))['packs'] for s in p['sounds']}; esc = json.load(open(f'{B}/src.json', encoding='utf8')); cr = {}
def who(f):
    if f[0] == 'E': s = esc[f[1:].rsplit('-', 1)[0]]; u = s['url'].replace('http://www.', 'https://'); cr[u] = dict(t=s['name'], by=s['by'], lic=s['lic'].replace('CC-BY', 'CC BY 3.0') if s['lic'] != 'CC0' else 'CC0', u=u)
    else: s = cat[f]; u = s['source_url']; cr.setdefault(u, dict(t=s['titles']['en'], by=s['author'], lic=s['license'].replace('CC-BY-', 'CC BY '), u=u))
for m, c in CATS.values():
    for q in (m, c): who(q[0]); len(q) > 4 and who(q[4])
for L in POOL.values():
    for q in L: who(q[0])
who('purr/loud'); cr = sorted(cr.values(), key=lambda v: (v['lic'] == 'CC0', v['by'].lower())); json.dump(cr, open(f'{ROOT}/app/snd/credits.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
js = "// 由 tools/voices.py 產生：真貓錄音在 app/snd/cats.mp3 裡的位置 [開始毫秒, 長度毫秒]\nexport const MARK = 50;\nexport const CLIPS = " + json.dumps(idx, separators=(',', ':')) + ";\n"; open(f'{ROOT}/src/data/voices.js', 'w', encoding='utf8').write(js)
print('長度', round(len(x) / SR, 1), '秒，檔案', os.path.getsize(mp3) // 1024, 'KB，段數', len(idx), '，出處', len(cr), [c['by'] + ' ' + c['lic'] for c in cr if c['lic'] != 'CC0'])
