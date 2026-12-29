// Mở app thật bằng Chrome ẩn và bấm thử mọi thứ: lỗi JS, file thiếu, chữ bị cắt, tràn ngang, thời gian vẽ khung hình.
//   python3 -m http.server 8080, rồi: PLAYWRIGHT=<đường dẫn playwright> node tools/qa.mjs <concepts|journey|pages|perf> <khóa> <vi|en> [phone|desktop] [cổng] [thư mục ảnh] [khái niệm…]
// concepts: mọi khái niệm, bấm mọi nút. journey: mọi bước, trước và sau khi sửa. pages: các trang còn lại. perf: điện thoại được giả lập chậm bốn lần. SITE=https://… để kiểm bản trên mạng.
// Có [khái niệm…] thì concepts và journey chỉ mở những khái niệm đó và các bước dạy chúng. Không cần ảnh thì ghi - ở chỗ thư mục.
import { readdirSync } from 'node:fs';
import { COURSES } from '../courses/list.js';
const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
const [, , what, course, lang, size = 'desktop', port = 8080, shotDir, ...only] = process.argv, shots = shotDir === '-' ? '' : shotDir, phone = size === 'phone', info = COURSES.find(c => c.id === course);
if (!info || !/^(vi|en)$/.test(lang) || !/^(concepts|journey|pages|perf)$/.test(what)) { console.error('node tools/qa.mjs <concepts|journey|pages|perf> <khóa> <vi|en> [phone|desktop] [cổng] [thư mục ảnh] [khái niệm…]'); process.exit(2); }
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=metal', '--ignore-gpu-blocklist', ...(what === 'perf' ? ['--disable-frame-rate-limit', '--disable-gpu-vsync'] : [])] });
const bad = new Set(), base = `${process.env.SITE || `http://127.0.0.1:${port}`}/${lang}/${course}/`, store = lang === 'en' ? '../js/store.js' : '../../js/store.js';
const open = async (o = {}) => {
  const c = await b.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1280, height: 800 }, locale: lang === 'en' ? 'en-US' : 'vi-VN', isMobile: phone, hasTouch: phone, reducedMotion: 'reduce', ...o }), p = await c.newPage();
  await c.addInitScript(l => localStorage.setItem('xuong:lang', l), lang); p.at = 'mở trang';
  p.on('pageerror', e => bad.add(`${p.at}: LỖI ${e.message}`)); p.on('console', m => m.type() === 'error' && bad.add(`${p.at}: ${m.text().slice(0, 200)}`)); p.on('response', r => r.status() >= 400 && bad.add(`${p.at}: ${r.status()} ${r.url()}`));
  await p.goto(base); await p.waitForFunction(() => window.__stage?.view, null, { timeout: 15000 }); await p.waitForTimeout(600); return p;
};
const look = async (p, at) => { p.at = at; for (const x of await p.evaluate(() => {
  const out = [], W = innerWidth; if (document.documentElement.scrollWidth > W + 1) out.push('trang tràn ngang ' + document.documentElement.scrollWidth);
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('canvas, svg, .vh, .cut, [hidden]') || ![...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())) continue;
    const c = getComputedStyle(e), r = e.getBoundingClientRect(), t = e.textContent.slice(0, 60); if (!r.width || c.visibility === 'hidden' || +c.opacity === 0 || c.clip !== 'auto') continue;
    if (/hidden|clip/.test(c.overflowX) && e.scrollWidth > e.clientWidth + 1) out.push(`cắt chữ: ${t}`);
    else if (r.right > W + 1 && r.left < W) { let q = e.parentElement, s = false; while (q && q !== document.body) { s ||= /auto|scroll|hidden/.test(getComputedStyle(q).overflowX); q = q.parentElement; } if (!s) out.push(`ra ngoài mép: ${t}`); }
    if (e.tagName === 'BUTTON' && e.closest('.ctrls') && r.height > 64) out.push(`nút xuống dòng: ${t}`);
  }
  return out; })) bad.add(`${at}: ${x}`); if (shots) await p.screenshot({ path: `${shots}/${course}-${lang}-${size}-${at.replace(/\W+/g, '-')}.jpg`, type: 'jpeg', quality: 70 }); };
const go = (p, h) => p.evaluate(x => { location.hash = x; }, h);
const step = (p, s, ph) => p.evaluate(async ([f, s, ph]) => { const m = await import(new URL(f, location.href.split('#')[0]).href); location.hash = 'map'; m.update(x => { x.j.s = s; x.j.b = ph; x.j.max = 99; }); await new Promise(r => setTimeout(r, 120)); location.hash = 'journey'; }, [store, s, ph]);
const split = (n, f) => Promise.all(Array.from({ length: n }, (_, z) => open().then(p => f(p, x => x.filter((_, i) => i % n === z)))));
const ids = readdirSync(new URL(`../courses/${course}/concepts/`, import.meta.url)).filter(f => f.endsWith('.js') && !/^(index|kitchen)\.|\.test\./.test(f)).map(f => f.slice(0, -3)).filter(id => !only.length || only.includes(id)); let n = ids.length;
if (only.length && n !== only.length) { console.error('Không có khái niệm: ' + only.filter(id => !ids.includes(id)).join(', ')); process.exit(2); }

if (what === 'concepts') await split(Math.min(3, n), async (p, mine) => { for (const id of mine(ids)) {
  await go(p, 'c-' + id); await p.waitForTimeout(650); await look(p, id); const k = p.locator('.ctrls button'), m = await k.count(); if (!m) bad.add(id + ': không có nút nào');
  for (let i = 0; i < m; i++) { await k.nth(i).click({ timeout: 2000 }).catch(e => bad.add(`${id}: không bấm được nút ${i + 1}, ${e.message.split('\n')[0]}`)); await p.waitForTimeout(140); }
  await p.waitForTimeout(250); await look(p, id + ' sau khi bấm'); await go(p, `c-${id}/teach`); await p.waitForTimeout(350); await look(p, id + ' dạy lại'); } });
if (what === 'journey') { process.env.COURSE = course; await import('./hook.mjs'); const { STEPS } = await import('course/journey/steps.js'), list = [...STEPS.keys()].filter(i => !only.length || only.includes(STEPS[i].c)); n = list.length;
  await split(Math.min(4, n), async (p, mine) => { for (const s of mine(list)) for (const ph of [0, 2]) { await step(p, s, ph); await p.waitForTimeout(750); await look(p, `bước ${s + 1} ${ph ? 'sau' : 'trước'}`); } }); }
if (what === 'pages') { const p = await open({ reducedMotion: 'no-preference' }), list = ['map', 'handbook', 'review', 'lab', 'interview', 'video']; n = list.length; for (const h of list) { await go(p, h); await p.waitForTimeout(1300); await look(p, h); } }
if (what === 'perf') { const p = await open({ deviceScaleFactor: phone ? 3 : 2, reducedMotion: 'no-preference' }), list = ['map', 'journey', 'lab', ...[0, 1, 2, 3].map(i => 'c-' + ids[Math.floor(i * ids.length / 4)])]; n = list.length; if (phone) await (await p.context().newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: 4 });
  for (const h of list) { if (h === 'journey') await step(p, info.steps - 2, 0); else await go(p, h); await p.waitForTimeout(3000);
    const [mid, top] = await p.evaluate(() => new Promise(done => { const a = [], t0 = performance.now(); let l = t0; const f = () => { const t = performance.now(); a.push(t - l); l = t; if (t - t0 < 1200) requestAnimationFrame(f); else { a.sort((x, y) => x - y); done([.5, .99].map(k => a[Math.floor(a.length * k)])); } }; requestAnimationFrame(f); }));
    console.log(`  ${h}: giữa ${mid.toFixed(1)} ms, 99% ${top.toFixed(1)} ms`); if (top > 8.3) bad.add(`${h}: khung chậm ${top.toFixed(1)} ms, màn 120 Hz chỉ có 8,3 ms`); } }
await b.close(); console.log(`${what} ${course} ${lang} ${size}: ${n} chỗ đã mở, ${bad.size} lỗi`); for (const x of [...bad].slice(0, 40)) console.log('  ' + x); process.exit(bad.size ? 1 : 0);
