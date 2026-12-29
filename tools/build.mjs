// Sinh những thứ không viết tay: en/ (bản dịch) và các trang vi/*, en/* (kèm app.webmanifest), index.html, sitemap.xml.
//   node tools/build.mjs          sinh lại
//   node tools/build.mjs --check  chỉ kiểm tra: thiếu bản dịch hay file sinh ra đã cũ thì báo lỗi
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'acorn';
import { ROOT, sources, table, translate } from './i18n.mjs';
import { ICON, SITE, T } from './site.mjs';

const check = process.argv.includes('--check'), out = new Map(), missing = [];
const files = await sources(), code = new Map();
for (const f of files) {
  const src = await readFile(path.join(ROOT, f), 'utf8'), r = translate(src, await table(f)); code.set(f, src);
  if (r.need.length || r.maybe.length || r.bad.length) missing.push(`${f}: ${r.need.length} chưa dịch, ${r.maybe.length} chưa quyết giữ hay dịch, ${r.bad.length} sai chỗ chèn`);
  out.set('en/' + f, r.code);
}

// Những file một trang chắc chắn cần (import tĩnh từ file gốc) để trình duyệt tải song song
const imports = f => parse(code.get(f), { ecmaVersion: 'latest', sourceType: 'module' }).body.filter(n => n.source).map(n => n.source.value);
function graph(entry, course) {
  const seen = new Set(), go = f => { if (seen.has(f)) return; seen.add(f); if (!code.has(f)) return; for (const s of imports(f)) go(s === 'three' ? 'vendor/three.module.js' : s === 'preact' ? 'vendor/preact-htm.js' : s.startsWith('app/') ? 'js/' + s.slice(4) : s.startsWith('course/') ? `courses/${course}/${s.slice(7)}` : s.startsWith('vendor/') ? s : path.join(path.dirname(f), s)); };
  go(entry); for (const f of ['js/three/stage.js', 'js/three/kit.js']) go(f); seen.add('vendor/three.core.js'); return [...seen];
}

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// Thẻ xem trước khi gửi liên kết. Ảnh: courses/<khóa>/img/<tiếng>/cover.jpg, do tools/covers.mjs vẽ
const social = (lang, c, url, up) => {
  const t = T[lang], s = c ? { title: t.course(c.name), desc: c.share, alt: c.alt } : t.share, og = (k, v) => `<meta property="og:${k}" content="${esc(v)}">`;
  return [og('site_name', t.brand), og('type', 'website'), og('url', url), og('locale', t.locale), og('locale:alternate', T[lang === 'vi' ? 'en' : 'vi'].locale), og('title', s.title), og('description', s.desc),
    og('image', `${SITE}/courses/${c ? c.id : 'home'}/img/${lang}/cover.jpg`), og('image:type', 'image/jpeg'), og('image:width', '1200'), og('image:height', '630'), og('image:alt', s.alt),
    '<meta name="twitter:card" content="summary_large_image">', `<meta name="twitter:image:alt" content="${esc(s.alt)}">`,
    `<link rel="apple-touch-icon" href="${up}courses/home/img/icons/apple-touch-icon.png">`].join('\n');
};
function page(lang, c) {
  const t = T[lang], up = c ? '../../' : '../', tree = lang === 'en' ? 'en/' : '', dir = c ? `${lang}/${c.id}/` : `${lang}/`, id = c?.id || 'home', entry = c ? 'js/main.js' : 'js/pick.js';
  const title = c ? `${t.course(c.name)} · ${t.brand}` : t.title, desc = c ? c.seo : t.about, url = l => `${SITE}/${l}/${c ? c.id + '/' : ''}`;
  const pre = graph(entry, id).map(f => f.startsWith('vendor/') ? up + f : up + tree + f), css = ['app', 'journey', 'home', ...c ? ['interview', 'study'] : []];
  const map = { three: up + 'vendor/three.module.js', preact: up + 'vendor/preact-htm.js', 'vendor/': up + 'vendor/', 'app/': `${up}${tree}js/`, 'course/': `${up}${tree}courses/${id}/` };
  return [dir + 'index.html', `<!DOCTYPE html>
<html lang="${lang}" data-root="${up.slice(0, -1)}">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(lang)}">
<link rel="alternate" hreflang="vi" href="${url('vi')}">
<link rel="alternate" hreflang="en" href="${url('en')}">
<link rel="alternate" hreflang="x-default" href="${c ? url('en') : SITE + '/'}">
${social(lang, c, url(lang), up)}
<link rel="manifest" href="${c ? '../' : ''}app.webmanifest">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#c6d1c4">
<link rel="icon" href="${ICON}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap">
${css.map(f => `<link rel="stylesheet" href="${up}css/${f}.css">`).join('\n')}
<script type="importmap">${JSON.stringify({ imports: map })}</script>
${pre.map(f => `<link rel="modulepreload" href="${f}">`).join('\n')}
</head>
<body>
<div id="app"><p class="boot">${t.boot}</p></div>
<script type="module" src="${up}${tree}${entry}" onerror="document.querySelector('.boot').textContent='${t.fail}'"></script>
</body>
</html>
`];
}
const listVi = (await import(path.join(ROOT, 'courses/list.js'))).COURSES;
const enList = out.get('en/courses/list.js'), listEn = (await import('data:text/javascript,' + encodeURIComponent(enList))).COURSES;
for (const [lang, list] of [['vi', listVi], ['en', listEn]]) for (const c of [null, ...list]) { const [f, html] = page(lang, c); out.set(f, html); }

// Để người học lưu trang ra màn hình chính của điện thoại
for (const [lang, t] of Object.entries(T)) { const icon = (f, size, purpose) => ({ src: `../courses/home/img/icons/${f}.png`, sizes: `${size}x${size}`, type: 'image/png', purpose });
  out.set(lang + '/app.webmanifest', JSON.stringify({ name: t.brand, short_name: t.brand, description: t.share.desc, lang, start_url: './', scope: '../', display: 'standalone', background_color: '#c6d1c4', theme_color: '#c6d1c4', icons: [icon('icon-192', 192, 'any'), icon('icon-512', 512, 'any'), icon('icon-maskable-512', 512, 'maskable')] }, null, 2) + '\n'); }

// Trang gốc: chọn ngôn ngữ rồi chuyển đi. Liên kết cũ (/#hanh-trinh, /#kn-dns) vẫn tới đúng chỗ.
out.set('index.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(T.en.title)}</title>
<meta name="description" content="${esc(T.en.about)}">
<link rel="canonical" href="${SITE}/">
<link rel="alternate" hreflang="vi" href="${SITE}/vi/">
<link rel="alternate" hreflang="en" href="${SITE}/en/">
<link rel="alternate" hreflang="x-default" href="${SITE}/">
${social('en', null, SITE + '/', '')}
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="${ICON}">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:12px;background:#c6d1c4;color:#2f3d37;font:600 18px/1.4 system-ui,sans-serif;text-align:center}a{color:inherit;padding:14px 26px;border-radius:14px;background:#f8f6ef;text-decoration:none}</style>
<script type="module">
import { detect, saved } from './js/lang.js';
const l = saved() || detect(), old = { 'trang-chu': 'map', 'hanh-trinh': 'journey', 'so-tay': 'handbook', 'on-tap': 'review', 'phong-van': 'interview', lab: 'lab' }, h = decodeURIComponent(location.hash.slice(1));
const to = old[h] || (h.startsWith('kn-') ? 'c-' + h.slice(3).replace(/\\/day$/, '/teach') : '');
location.replace(l + '/' + (to ? 'system-design/#' + to : ''));
</script>
</head>
<body><a href="en/" lang="en">Systems Workshop in English</a><a href="vi/" lang="vi">Xưởng hệ thống, tiếng Việt</a></body>
</html>
`);
out.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.w3.org/2000/svg">\n</urlset>\n`.replace('http://www.w3.org/2000/svg', 'http://www.sitemaps.org/schemas/sitemap/0.9').replace('\n</urlset>', '\n' + ['vi', 'en'].flatMap(l => ['', ...listVi.map(c => c.id + '/')].map(p => `<url><loc>${SITE}/${l}/${p}</loc></url>`)).join('\n') + '\n</urlset>'));

if (check) {
  const stale = []; for (const [f, s] of out) if (await readFile(path.join(ROOT, f), 'utf8').catch(() => null) !== s) stale.push(f);
  if (missing.length || stale.length) { console.error([...missing, ...stale.map(f => f + ': cũ, chạy lại npm run build')].join('\n')); process.exit(1); }
  console.log('ok build');
} else {
  // Chỉ ghi file có đổi và xóa file thừa, để trang đang mở thử không bị mất file giữa chừng
  for (const d of ['vi', 'en']) for (const f of await readdir(path.join(ROOT, d), { recursive: true, withFileTypes: true }).catch(() => [])) { const p = path.relative(ROOT, path.join(f.parentPath, f.name)); if (f.isFile() && !out.has(p)) await rm(path.join(ROOT, p)); }
  await Promise.all([...out].map(async ([f, s]) => { const p = path.join(ROOT, f); if (await readFile(p, 'utf8').catch(() => null) === s) return; await mkdir(path.dirname(p), { recursive: true }); await writeFile(p, s); }));
  console.log(`${out.size} file. ${missing.length ? 'Thiếu bản dịch ở ' + missing.length + ' file (npm run missing)' : 'Đủ bản dịch.'}`);
}
