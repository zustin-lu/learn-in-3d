"""Ghép các câu thành lời của từng ý, đo độ dài.   python tools/video/timing.py <khóa> <vi|en>
Cân âm lượng, chừa 0,8 giây giữa hai câu, 1,2 giây sau câu hỏi. Không đụng vào tốc độ đọc."""
import json, os, re, sys
import numpy as np, soundfile as sf
H = os.path.dirname(os.path.abspath(__file__)); C, L = sys.argv[1:3]; W = f'{H}/out/{C}-{L}'; os.makedirs(W + '/say', exist_ok=True); D = {}; P = []
for k, t in json.load(open(f'{H}/{C}/{L}.json', encoding='utf-8')).items():
    parts = []; out = []; at = 0; c = 0; prev = ''
    for i, q in enumerate(re.split(r'(?<=[.?!]) ', t.replace('|', ''))):
        a, SR = sf.read(f'{W}/wav/{k}.{i}.wav', dtype='float32'); a = a * (.085 / np.sqrt((a[np.abs(a) > .02] ** 2).mean())); d = len(a) / SR; n = int(.012 * SR); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n)
        if i: g = 1.2 if prev[-1] == '?' else .8; at += g; out.append(np.zeros(int(g * SR), 'float32'))
        parts.append([c, c + len(q) + 1, round(at, 3), round(at + d, 3)]); out.append(a); at += d; c += len(q) + 1; prev = q; P.append((round(len(q) / d, 1), f'{k}.{i}'))
    x = np.concatenate(out); sf.write(f'{W}/say/{k}.wav', x, SR, subtype='FLOAT'); D[k] = {'seconds': round(len(x) / SR, 3), 'parts': parts}
json.dump(D, open(W + '/durations.json', 'w')); v = np.array([p[0] for p in P]); print(f"{sum(d['seconds'] for d in D.values()):.0f} giây lời, {len(P)} câu, nhịp giữa {np.median(v):.1f} ký tự/giây ({v.min()} tới {v.max()})"); print('nhanh nhất', sorted(P)[-5:]); print('chậm nhất', sorted(P)[:5])
