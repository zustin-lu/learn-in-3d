"""Đọc lời bằng máy, chạy trên máy mình.   python tools/video/voice.py <khóa> <vi|en> [phần] [trên]
vi: VieNeu-TTS v3 Turbo, giọng Ngọc Huyền, 5 lượt mỗi câu, giữ lượt giống các lượt khác nhất.   en: Kokoro, giọng af_heart, luôn ra một kết quả nên chỉ cần 1 lượt.
Giữ nguyên tốc độ đọc tự nhiên. Chỗ để người nghe kịp nghĩ là khoảng lặng giữa các câu (timing.py), không phải kéo giãn tiếng."""
import json, os, re, sys
import numpy as np, soundfile as sf
H = os.path.dirname(os.path.abspath(__file__)); C, L = sys.argv[1:3]; part, of = (int(x) for x in (sys.argv[3:5] or (0, 1))); W = f'{H}/out/{C}-{L}/wav'; os.makedirs(W, exist_ok=True)
S = [(f'{k}.{i}', q) for k, t in json.load(open(f'{H}/{C}/{L}.json', encoding='utf-8')).items() for i, q in enumerate(re.split(r'(?<=[.?!]) ', t.replace('|', '')))][part::of]
def trim(a, sr):
    e = np.convolve(np.abs(a), np.ones(480) / 480, 'same'); i = np.where(e > .006)[0]; return a[max(0, i[0] - int(.03 * sr)):i[-1] + int(.09 * sr)]
def feat(a, sr):
    n = 2048; h = int(sr * .02); w = np.hanning(n); a = np.pad(a, (0, n)); F = np.abs(np.fft.rfft(np.stack([a[i:i + n] * w for i in range(0, len(a) - n, h)]))) ** 2
    f = np.fft.rfftfreq(n, 1 / sr); mel = lambda x: 2595 * np.log10(1 + x / 700); m = np.linspace(mel(80), mel(7600), 27); B = np.stack([np.clip(np.minimum((mel(f) - m[i]) / (m[i + 1] - m[i]), (m[i + 2] - mel(f)) / (m[i + 2] - m[i + 1])), 0, 1) for i in range(25)])
    X = np.log(F @ B.T + 1e-6) @ np.cos(np.pi / 25 * (np.arange(25) + .5)[None] * np.arange(1, 14)[:, None]).T; return (X - X.mean(0)) / (X.std(0) + 1e-6)
def dtw(x, y):
    d = np.sqrt(((x[:, None] - y[None]) ** 2).sum(-1)); n, m = d.shape; D = np.full((n + 1, m + 1), 1e9); D[0, 0] = 0
    for i in range(1, n + 1):
        for j in range(1, m + 1): D[i, j] = d[i - 1, j - 1] + min(D[i - 1, j - 1], D[i - 1, j], D[i, j - 1])
    return D[n, m] / (n + m)
if L == 'vi':
    os.environ['HF_HUB_OFFLINE'] = '1'
    from vieneu import Vieneu
    v = Vieneu()
    for k, q in S:
        if os.path.exists(f'{W}/{k}.wav'): continue
        T = [trim(np.asarray(v.infer(q, voice='Ngọc Huyền')).ravel(), v.sample_rate) for _ in range(5)]; F = [feat(a, v.sample_rate) for a in T]
        M = np.array([[0 if i == j else dtw(F[i], F[j]) for j in range(5)] for i in range(5)]); pace = np.array([len(q) / (len(a) / v.sample_rate) for a in T])
        n = int(np.argmin(np.median(M, 1) + .04 * np.abs(pace - 17.5))); sf.write(f'{W}/{k}.wav', T[n], v.sample_rate); print(k, f'{pace[n]:.1f}', flush=True)
else:
    from kokoro_onnx import Kokoro
    D = os.path.expanduser('~/.local/share/kokoro'); m = Kokoro(f'{D}/kokoro-v1.0.onnx', f'{D}/voices-v1.0.bin')
    F = f'{H}/{C}/say.en.json'; N = {w: k for k, w in json.load(open(F, encoding='utf-8')).items()} if os.path.exists(F) else {}  # tên riêng: viết sao cho máy đọc đúng
    for k, q in S: a, sr = m.create(re.sub(r"[A-Za-z]+", lambda x: N.get(x[0], x[0]), q), voice='af_heart', speed=1.0, lang='en-us'); a = trim(a, sr); sf.write(f'{W}/{k}.wav', a, sr); print(k, f'{len(q) / (len(a) / sr):.1f}', flush=True)
