// Vẽ ảnh bìa khi gửi liên kết (cover.jpg, 1200×630): đặt logo và chữ lên tranh img/cover-art.webp.
//   npm run build, rồi: PLAYWRIGHT=<đường dẫn playwright> node tools/covers.mjs <khóa|home> <vi|en>
// Ra courses/<khóa>/img/<tiếng>/cover.jpg. Chữ lấy từ courses/list.js (cover) và tools/site.mjs. Cần Google Chrome và mạng để tải phông chữ.
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { ICON, SITE, T } from './site.mjs';
const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
const [, , id, lang] = process.argv, root = path.resolve(import.meta.dirname, '..'), t = T[lang], home = id === 'home';
const { COURSES } = await import(path.join(root, lang === 'en' ? 'en' : '', 'courses/list.js')), c = COURSES.find(x => x.id === id);
if (!t || !home && !c) { console.error('Cách dùng: node tools/covers.mjs <khóa|home> <vi|en>'); process.exit(1); }
// Cỡ chữ lớn, chỗ nền mờ dần sang tranh (% bề ngang) và mép phải của chữ. Trang chọn khóa có ba đảo nên phần chữ hẹp hơn.
const { size, fade, edge } = home ? { size: 50, fade: [16, 34], edge: 400 } : { size: id === 'cicd' ? 50 : 58, fade: [24, 45], edge: 520 };
const art = 'data:image/webp;base64,' + readFileSync(path.join(root, `courses/${id}/img/cover-art.webp`), 'base64'), out = path.join(root, `courses/${id}/img/${lang}`), esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', headless: true }), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(`<html lang="${lang}"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@600;700;800&display=block"><style>
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;position:relative;overflow:hidden;background:#c6d1c4;color:#2f3d37;font:700 25px/1.4 "Be Vietnam Pro"}
.art{position:absolute;left:0;top:-20px;width:1200px}.fade{position:absolute;inset:0;background:linear-gradient(90deg,#c9d4c7 0,#c9d4c7e0 ${fade[0]}%,#c9d4c700 ${fade[1]}%)}
.words{position:absolute;left:56px;top:48px;bottom:48px;display:flex;flex-direction:column;align-items:flex-start}.brand{display:flex;gap:14px;align-items:center;font-weight:800;font-size:27px}
.mid{margin:auto 0}.name{display:inline-block;background:#ecc472;padding:8px 18px;border-radius:14px;margin-bottom:20px}h1{font-weight:800;font-size:${size}px;line-height:1.14;letter-spacing:-.015em;white-space:pre}.url{font-weight:600;color:#47705d}
</style><img class="art" src="${art}"><div class="fade"></div><div class="words"><div class="brand"><img src="${ICON}" width="48" height="48">${t.brand}</div>
<div class="mid">${home ? '' : `<div class="name">${esc(c.name)}</div>`}<h1>${esc(home ? t.share.cover : c.cover)}</h1></div><div>${home ? t.share.foot : t.free(c.concepts)}<div class="url">${SITE.slice(8)}</div></div></div>`, { waitUntil: 'networkidle' });
const bad = await p.evaluate(async edge => {
  await document.fonts.ready; const w = document.querySelector('.words'), r = document.querySelector('h1').getBoundingClientRect().right;
  return [![...document.fonts].some(f => f.status === 'loaded') && 'chưa tải được phông chữ', r > edge && `chữ lớn đè lên tranh (${Math.round(r)} > ${edge}), viết ngắn lại`, w.scrollHeight > w.clientHeight && 'chữ quá cao'].filter(Boolean);
}, edge);
if (bad.length) { console.error(id, lang, bad.join(', ')); process.exitCode = 1; } else { await p.screenshot({ path: out + '/cover.jpg', type: 'jpeg', quality: 88 }); console.log('ok', id, lang); }
await b.close();
