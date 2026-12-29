// Sinh những thứ không viết tay: en/ (bản dịch) và các trang vi/*, en/*, index.html, sitemap.xml.
//   node tools/build.mjs          sinh lại
//   node tools/build.mjs --check  chỉ kiểm tra: thiếu bản dịch hay file sinh ra đã cũ thì báo lỗi
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'acorn';
import { ROOT, sources, table, translate } from './i18n.mjs';

const SITE = 'https://learn-in-3d.pages.dev', check = process.argv.includes('--check'), out = new Map(), missing = [];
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
const ICON = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%2347705d'/%3E%3Cpath d='M7 21l9 5 9-5M7 16l9 5 9-5M16 6l9 5-9 5-9-5z' fill='none' stroke='%23ecc472' stroke-width='2.500' stroke-linejoin='round'/%3E%3C/svg%3E`;
const T = {
  vi: { brand: 'Xưởng hệ thống', locale: 'vi_VN', boot: 'Đang mở xưởng…', fail: 'Không tải được. Kiểm tra mạng rồi mở lại.', title: 'Xưởng hệ thống: học làm hệ thống phần mềm bằng mô hình 3D', course: n => `Học ${n} bằng mô hình 3D`, about: 'Các khóa học 3D về system design, CI/CD, API và bảo mật. Mỗi khóa là một câu chuyện: gặp sự cố, chọn cách sửa, thấy ngay hậu quả. Miễn phí, có tiếng Việt và tiếng Anh.' },
  en: { brand: 'Systems Workshop', locale: 'en_US', boot: 'Opening the workshop…', fail: 'Could not load. Check your connection and try again.', title: 'Systems Workshop: learn how software systems work in 3D', course: n => `Learn ${n} in 3D`, about: 'Interactive 3D courses on system design, CI/CD, APIs and security. Each course is a story: something breaks, you pick a fix, and you see what happens. Free, in English and Vietnamese.' },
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
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${t.locale}">
<meta property="og:url" content="${url(lang)}">
<meta property="og:image" content="${SITE}/courses/${c ? c.id : 'home'}/img/${lang}/og.jpg">
<meta name="twitter:card" content="summary_large_image">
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
<meta property="og:title" content="${esc(T.en.title)}">
<meta property="og:description" content="${esc(T.en.about)}">
<meta property="og:image" content="${SITE}/courses/home/img/en/og.jpg">
<meta name="twitter:card" content="summary_large_image">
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
