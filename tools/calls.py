#!/usr/bin/env python3
"""把動物錄音剪成天敵用的一條音檔：app/snd/foes.mp3，位置表寫進 src/data/calls.js，出處寫進 app/snd/credits_foes.json
用法：python3 -I tools/calls.py <AntumMT/mod-sounds 的資料夾>
錄音來自 freesound.org、archive.org、opengameart.org、soundbible.com 與美國魚類及野生動物管理局，授權是 CC0 或 CC BY 3.0。"""
import json, os, subprocess, sys
import numpy as np
SRC = sys.argv[1] + '/sounds_src/sounds_'; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SR = 32000
# 每一聲由幾段接起來：[檔案, 起, 迄, 速度, 前面空幾秒]；最後是 (音量, 低切, 高切)
CALLS = {
 'sparrow.m': ([['bird_01', .60, .83, 1.30, 0], ['bird_01', .88, 1.09, 1.36, .05]], (.11, 1500, 12500)), 'sparrow.c': ([['bird_01', 1.14, 1.36, 1.42, 0], ['bird_01', .88, 1.09, 1.48, .02], ['bird_01', 1.14, 1.36, 1.55, .02]], (.11, 1500, 12500)),
 'mouse.m': ([['mouse', 0, .225, 1.08, 0]], (.09, 1800, 12500)), 'mouse.c': ([['mouse', 0, .225, 1.16, 0], ['mouse', .28, .52, 1.26, .03]], (.09, 1800, 12500)),
 'goose.m': ([['goose', .04, .34, .98, 0]], (.16, 250, 12000)), 'goose.c': ([['goose', .04, .34, .90, 0], ['goose', .46, .74, .96, .05], ['goose', 2.00, 2.28, .88, .05]], (.19, 220, 12000)),
 'dog.m': ([['dog_bark', .175, .365, .92, 0]], (.17, 130, 9000)), 'dog.c': ([['dog_bark', .175, .365, .90, 0], ['dog_bark', .68, .86, .94, .03]], (.20, 130, 9000)), 'dog.gr': ([['wolf_snarl', .35, 1.75, 1.02, 0]], (.10, 110, 6500)),
 'cobra.m': ([['cobra_02', .06, .66, .95, 0]], (.07, 700, 12500)), 'cobra.c': ([['cobra_01', .20, 1.10, .88, 0]], (.11, 350, 12500)),
 'monkey.m': ([['monkey_02', .04, .48, 1.10, 0]], (.16, 220, 9500)), 'monkey.c': ([['monkey_03', .40, 1.18, 1.14, 0]], (.18, 220, 9500)),
 'bear.m': ([['bear_02', .03, 1.08, .86, 0]], (.15, 70, 6500)), 'bear.c': ([['bear_01', .03, .95, .74, 0], ['bear_02', .50, 1.10, .74, -.45]], (.21, 55, 6500)),
 'eagle.m': (None, (.12, 900, 12500)), 'eagle.c': (None, (.15, 900, 12500)),
}
def dec(f, a, b, r=1, pre=''):
    t = f'atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000,{pre}asetrate={int(48000 * r)},aresample={SR}'
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', SRC + f + '.flac', '-ac', '1', '-af', t, '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(np.float64).copy()
def env(x, w=.01): n = int(SR * w); k = max(1, len(x) // n); return np.sqrt((x[:k * n].reshape(k, n) ** 2).mean(1) + 1e-12), n
def shape(x, lo, hi): S = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(S / np.sqrt(1 + (lo / np.maximum(f, 1)) ** 8) / np.sqrt(1 + (f / hi) ** 10), len(x))
def loud(x): y = shape(x, 350, 12000); e, _ = env(y, .02); t = np.sort(e)[::-1]; return float(np.sqrt((t[:max(3, int(len(t) * .5))] ** 2).mean()))
def norm(x, tgt): x = x * tgt / max(loud(x), 1e-5); return np.where(np.abs(x) < .6, x, np.sign(x) * (.6 + .3 * np.tanh((np.abs(x) - .6) / .3)))
def trim(x, db=-36, fi=.005, fo=.05):
    e, n = env(x); ok = np.where(e > e.max() * 10 ** (db / 20))[0]; a, b = max(0, ok[0] - 1) * n, min(len(x), (ok[-1] + 3) * n); x = x[a:b]; i, o = int(SR * fi), min(len(x) // 3, int(SR * fo)); x[:i] *= np.linspace(0, 1, i) ** 2; x[-o:] *= np.linspace(1, 0, o) ** 2; return x
def join(L):
    out = np.zeros(0)
    for f, a, b, r, g in L:
        x = trim(dec(f, a, b, r), fo=.03); at = max(0, len(out) + int(g * SR)); y = np.zeros(max(len(out), at + len(x))); y[:len(out)] += out; y[at:at + len(x)] += x; out = y
    return out
def scream(d, r):  # 老鷹：海鷗的一聲拉高、拉長，再疊一點氣聲
    x = trim(dec('seagull_02', .045, .255, 1, f'rubberband=tempo={.205 / d}:pitch={r}:transients=smooth:formant=shifted,'), fo=.16); u = np.linspace(0, 1, len(x)); ns = shape(np.random.default_rng(4).standard_normal(len(x)), 2200, 7000)
    return x + ns * np.abs(x).max() * .05 * np.interp(u, [0, .1, .7, 1], [0, 1, .7, 0])
out, idx, at = [], {}, 0
def put(name, x, gap=.07):
    global at; idx[name] = [round(at / SR * 1000), round(len(x) / SR * 1000)]; g = np.zeros(int(SR * gap)); out.extend([x, g]); at += len(x) + len(g)
mk = np.zeros(int(SR * .25)); i0 = int(SR * .05); mk[i0:i0 + 96] = .9 * np.sin(np.arange(96) / SR * 2 * np.pi * 1000); out.append(mk); at += len(mk)  # 開頭的小標記，和 cats.mp3 同一套對準方式
for k, (L, (v, lo, hi)) in CALLS.items(): x = join(L) if L else np.concatenate([scream(.62, 1.72), np.zeros(int(SR * .04)), scream(.40, 1.60) * .8]) if k[-1] == 'c' else scream(.50, 1.78); put(k, trim(norm(shape(x, lo, hi), v)))
x = np.concatenate(out); raw = '/tmp/foes.f32'; x.astype(np.float32).tofile(raw)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', raw, '-c:a', 'libmp3lame', '-b:a', '64k', '-map_metadata', '-1', f'{ROOT}/app/snd/foes.mp3'], check=True)
open(f'{ROOT}/src/data/calls.js', 'w', encoding='utf8').write('// 由 tools/calls.py 產生：天敵的錄音在 app/snd/foes.mp3 裡的位置 [開始毫秒, 長度毫秒]\nexport const CALLS = ' + json.dumps(idx, separators=(',', ':')) + ';\n')
FS = 'https://freesound.org/s/'; CR = [('Bird Song', 'Jc Guan', 'CC0', 'https://soundbible.com/340-Bird-Song.html'), ('Mouse Imitation', 'AntumDeluge', 'CC0', 'https://opengameart.org/node/16331'), ('Goose', 'Glaneur de sons', 'CC BY 3.0', FS + '104959/'), ('Dog bark', 'ivolipa', 'CC0', FS + '328730/'), ('Wolf snarl', 'newagesoup', 'CC BY 3.0', FS + '338674/'), ('Cobra bite', '（未署名）', 'CC0', 'https://archive.org/details/unknowncobracobrabitewmv'), ('Monkey Sounds', 'AntumDeluge', 'CC0', 'https://opengameart.org/node/81240'), ('Bear growls', 'U.S. Fish & Wildlife Service', 'CC0', 'https://www.fws.gov/video/sound.htm'), ('Seagull', 'squashy555', 'CC0', FS + '353416/')]
json.dump([dict(t=t, by=b, lic=l, u=u) for t, b, l, u in CR], open(f'{ROOT}/app/snd/credits_foes.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0); print({k: v[1] for k, v in idx.items()}, os.path.getsize(f'{ROOT}/app/snd/foes.mp3') // 1024, 'KB', round(len(x) / SR, 1), '秒')
