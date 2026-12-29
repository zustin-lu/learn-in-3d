"""Trộn tiếng vào hình, cắt nhỏ để phát trên web, làm phụ đề và ảnh bìa.   python tools/video/pack.py <khóa> <vi|en> [video có sẵn.mp4]
Cần out/<khóa>-<tiếng>/marks.json (drive.mjs marks) và seg/*.mp4 (drive.mjs render), hoặc một video đã có tiếng.
Ra courses/<khóa>/video/<tiếng>/: index.m3u8 + init.mp4 + s*.m4s, captions.vi.vtt, captions.en.vtt, poster.webp; và courses/<khóa>/video.js."""
import glob, json, os, re, shutil, subprocess, sys
import numpy as np, soundfile as sf
H = os.path.dirname(os.path.abspath(__file__)); C, L = sys.argv[1:3]; have = sys.argv[3] if len(sys.argv) > 3 else None; W = f'{H}/out/{C}-{L}'; ROOT = os.path.dirname(os.path.dirname(H)); TO = f'{ROOT}/courses/{C}/video/{L}'
m = json.load(open(W + '/marks.json')); run = lambda *a: subprocess.run(['ffmpeg', '-y', '-v', 'error', *a], check=True); full = have or W + '/full.mp4'
if not have:
    SR = 48000; a = np.zeros(int(m['dur'] * SR) + SR, 'float32')
    for k, t, d in m['marks']:
        x, r = sf.read(f'{W}/say/{k}.wav', dtype='float32')
        if r != SR: run('-i', f'{W}/say/{k}.wav', '-ar', str(SR), '-c:a', 'pcm_f32le', f'{W}/say/{k}.48.wav'); x, _ = sf.read(f'{W}/say/{k}.48.wav', dtype='float32')
        i = round(t * SR); a[i:i + len(x)] += x
    sf.write(W + '/voice.wav', a[:int(m['dur'] * SR)], SR, subtype='FLOAT'); N = 'loudnorm=I=-16:TP=-1.5:LRA=11'
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', W + '/voice.wav', '-af', N + ':print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr; j = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
    open(W + '/seg/list.txt', 'w').write(''.join(f"file '{os.path.basename(f)}'\n" for f in sorted(glob.glob(W + '/seg/[0-9]*.mp4'))))
    run('-f', 'concat', '-safe', '0', '-i', W + '/seg/list.txt', '-i', W + '/voice.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', f"{N}:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true", '-ar', '48000', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', full)
shutil.rmtree(TO, ignore_errors=True); os.makedirs(TO)
run('-i', full, '-r', '30', '-vf', 'scale=1920:1080', '-c:v', 'libx264', '-preset', 'slow', '-tune', 'animation', '-crf', '29', '-profile:v', 'high', '-level:v', '4.0', '-pix_fmt', 'yuv420p', '-g', '120', '-keyint_min', '120', '-sc_threshold', '0', '-c:a', 'aac', '-b:a', '96k', '-ac', '1', '-f', 'hls', '-hls_time', '16', '-hls_playlist_type', 'vod', '-hls_segment_type', 'fmp4', '-hls_fmp4_init_filename', 'init.mp4', '-hls_segment_filename', TO + '/s%02d.m4s', TO + '/index.m3u8')
# Phụ đề: cả hai tiếng cho mỗi video. Tiếng kia đi theo từng ý, chia theo độ dài câu.
SAY = json.load(open(f'{H}/{C}/say.vi.json', encoding='utf-8')) if os.path.exists(f'{H}/{C}/say.vi.json') else {}; DUR = json.load(open(W + '/durations.json'))
stamp = lambda s: f'{int(s // 3600):02d}:{int(s % 3600 // 60):02d}:{s % 60:06.3f}'
for l in ('vi', 'en'):
    p = f'{H}/{C}/{l}.json'
    if not os.path.exists(p): continue
    T = json.load(open(p, encoding='utf-8')); out = ['WEBVTT', '']
    for k, t, d in m['marks']:
        q = re.split(r'(?<=[.?!]) ', T[k].replace('|', '')); n = sum(map(len, q)); at = 0; spans = [(a, b) for _, _, a, b in DUR[k]['parts']] if l == L else []
        if not spans:
            for x in q: spans.append((at, at + d * len(x) / n)); at = spans[-1][1]
        for x, (a, b) in zip(q, spans):
            if l == 'vi':
                for s, w in SAY.items(): x = x.replace(s, w)
            out += [f'{stamp(t + a)} --> {stamp(t + b + .35)}', x, '']
    open(f'{TO}/captions.{l}.vtt', 'w', encoding='utf-8').write('\n'.join(out))
at = [round(next(x[1] for x in m['marks'] if x[0] == c) - (.6 if i else 0), 1) if i else 0 for i, c in enumerate(m['chapters'])]
run('-ss', str(next(x[1] + x[2] for x in m['marks'] if x[0] == (m.get('poster') or m['chapters'][0]))), '-i', full, '-frames:v', '1', '-vf', 'scale=1280:-2', '-quality', '82', TO + '/poster.webp')
p = f'{ROOT}/courses/{C}/video.js'; old = re.search(r'const V = (\{.*\});', open(p).read()) if os.path.exists(p) else None; V = json.loads(old[1]) if old else {}; V[L] = {'sec': round(m['dur']), 'at': at}
open(p, 'w', encoding='utf-8').write('// Sinh bởi tools/video/pack.py. sec: video dài bao nhiêu giây, at: mỗi chương bắt đầu ở giây nào. Chưa có video thì null.\nconst V = ' + json.dumps(V) + ';\nexport const VIDEO = V[globalThis.document?.documentElement.lang] || null;\n')
print(sum(os.path.getsize(TO + '/' + f) for f in os.listdir(TO)) // 1000, 'KB,', len(os.listdir(TO)), 'file', at)
