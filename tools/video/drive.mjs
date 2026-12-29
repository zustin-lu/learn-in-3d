// Điều khiển trang quay. Cần playwright-core (PLAYWRIGHT=đường dẫn tới index.mjs của nó) và Chrome.
//   node tools/video/drive.mjs <cổng> marks                     mốc giờ của từng câu → JSON
//   node tools/video/drive.mjs <cổng> stills <câu:tỉ lệ | giây>…  ảnh tại các mốc, ví dụ s4a:0.5
//   node tools/video/drive.mjs <cổng> scan                      soát nhãn lòi khung, đè nhau
//   node tools/video/drive.mjs <cổng> render <từ> <tới|end> <tên đoạn>
const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright-core');
const [, , port, mode, ...a] = process.argv, b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=metal', '--ignore-gpu-blocklist', '--enable-features=PlatformHEVCEncoderSupport'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('console', m => { if (['error', 'warning'].includes(m.type())) console.error(m.type(), m.text().slice(0, 300)); }); p.on('pageerror', e => console.error('PAGEERROR', e.message, e.stack?.split('\n')[1]));
await p.goto(`http://127.0.0.1:${port}/?` + (mode === 'stills' || mode === 'scan' || mode === 'marks' ? 'w=1280&dpr=1&' + (process.env.Q || '') : 'dpr=2')); await p.waitForFunction(() => window.film, null, { timeout: 60000 });
const r = await p.evaluate(() => film.init());
if (mode === 'marks') console.log(JSON.stringify(r));
if (mode === 'stills') { const T = a.map(s => { if (!s.includes(':')) return [+s, s]; const [k, f] = s.split(':'), m = r.marks.find(x => x[0] === k); return [m[1] + m[2] * f, k + '-' + f]; }); for (const [t, n] of T.sort((x, y) => x[0] - y[0])) await p.evaluate(([t, n]) => film.still(t, n), [t, n]); }
if (mode === 'scan') { await p.evaluate(async () => { window.scan = {}; await film.to(film.dur); }); const s = await p.evaluate(() => scan); for (const [k, q] of Object.entries(s).sort((x, y) => x[1].from - y[1].from)) if (q.n > 20) { const m = r.marks.filter(m => m[1] <= q.from).pop(); console.log(m?.[0], q.from.toFixed(1) + '-' + q.to.toFixed(1), (q.n / 60).toFixed(1) + 's', k); } console.log('soát xong', r.dur.toFixed(1)); }
if (mode === 'render') { const iv = setInterval(async () => console.log(new Date().toTimeString().slice(0, 8), a[2], await p.evaluate(() => window.prog).catch(() => '')), 30000); console.log(await p.evaluate(([x, y, i]) => film.render(+x, y === 'end' ? film.dur : +y, i), a)); clearInterval(iv); }
await b.close();
