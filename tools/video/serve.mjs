// Máy chủ cho phòng quay: mở trang quay phim và nhận hình đã mã hóa.  node tools/video/serve.mjs <khóa> <vi|en> [cổng]
import http from 'node:http'; import { readFile, writeFile, mkdir } from 'node:fs/promises'; import { spawn } from 'node:child_process'; import path from 'node:path';
import { translate } from '../i18n.mjs';
const [, , course, lang, port = 8160] = process.argv, ROOT = path.resolve(import.meta.dirname, '../..'), HERE = import.meta.dirname, OUT = path.join(HERE, 'out', `${course}-${lang}`), tree = lang === 'en' ? '/en' : '';
const T = { js: 'text/javascript', json: 'application/json', css: 'text/css' }, enc = new Map(); await mkdir(OUT + '/seg', { recursive: true }); await mkdir(OUT + '/still', { recursive: true });
const PAGE = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>film</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=block">
<script type="importmap">${JSON.stringify({ imports: { three: '/vendor/three.module.js', preact: '/vendor/preact-htm.js', 'vendor/': '/vendor/', 'app/': tree + '/js/', 'course/': `${tree}/courses/${course}/`, film: '/tools/video/film.js', script: '/script.js' } })}</script>
<style>body{margin:0;background:#c6d1c4}#h{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden}.labels{display:none}#o{position:absolute;left:0;top:0}</style>
<div id="h"></div><script type="module">import 'film';</script>`;
const body = q => new Promise(r => { const a = []; q.on('data', c => a.push(c)); q.on('end', () => r(Buffer.concat(a))); });
const file = async p => {
  if (p === '/script.js') { const s = await readFile(`${HERE}/${course}/script.js`, 'utf8'); if (lang === 'vi') return s; return translate(s, JSON.parse(await readFile(`${HERE}/${course}/labels.${lang}.json`, 'utf8'))).code; }
  if (p === '/words.json') return readFile(`${HERE}/${course}/${lang}.json`); if (p === '/durations.json') return readFile(OUT + p);
  const f = path.normalize(path.join(ROOT, p)); if (!f.startsWith(ROOT)) throw 0; return readFile(f);
};
http.createServer(async (q, s) => {
  const u = new URL(q.url, 'http://x'), id = (u.searchParams.get('id') || u.searchParams.get('n') || '').replace(/[^\w.-]/g, ''); try {
    if (q.method === 'POST') {
      const b = await body(q);
      if (u.pathname === '/still') await writeFile(`${OUT}/still/${id}.jpg`, b);
      if (u.pathname === '/chunk') { let f = enc.get(id); if (!f) { f = spawn('ffmpeg', ['-y', '-v', 'error', '-framerate', '30', '-f', 'h264', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-g', '60', `${OUT}/seg/${id}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] }); f.done = new Promise(r => f.on('close', r)); enc.set(id, f); } if (b.length && !f.stdin.write(b)) await new Promise(r => f.stdin.once('drain', r)); }
      if (u.pathname === '/end') { const f = enc.get(id); f.stdin.end(); const c = await f.done; enc.delete(id); if (c) throw Error('ffmpeg ' + c); }
      return s.end('ok');
    }
    if (u.pathname === '/') { s.writeHead(200, { 'content-type': 'text/html' }); return s.end(PAGE); }
    const d = await file(u.pathname); s.writeHead(200, { 'content-type': T[u.pathname.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' }); s.end(d);
  } catch (e) { s.writeHead(e?.code === 'ENOENT' ? 404 : 500); s.end(String(e)); }
}).listen(+port, '127.0.0.1', () => console.log('sẵn sàng', course, lang, port));
