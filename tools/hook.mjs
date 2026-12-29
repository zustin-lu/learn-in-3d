// Cho node hiểu các tên app/, course/, vendor/, three như import map trong trang.
//   COURSE=cicd TREE=en node --import ./tools/hook.mjs file.test.mjs
import { registerHooks } from 'node:module';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = path.resolve(import.meta.dirname, '..'), { COURSE = 'system-design', TREE = '' } = process.env, at = (...p) => pathToFileURL(path.join(root, ...p)).href;
const map = s => s.startsWith('app/') ? at(TREE, 'js', s.slice(4)) : s.startsWith('course/') ? at(TREE, 'courses', COURSE, s.slice(7)) : s.startsWith('vendor/') ? at(s) : s === 'three' ? at('vendor/three.module.js') : s === 'preact' ? at('vendor/preact-htm.js') : null;
// File kiểm nằm cạnh mã tiếng Việt và gọi './x.js': khi TREE=en thì phải lấy x.js của bản tiếng Anh
const tree = (s, c) => { if (!TREE || !s.startsWith('.') || !c.parentURL) return; const f = path.relative(root, fileURLToPath(new URL(s, c.parentURL))), to = path.join(root, TREE, f); return /^(js|courses)\//.test(f) && existsSync(to) ? pathToFileURL(to).href : undefined; };
registerHooks({ resolve: (s, c, next) => { const u = map(s) || tree(s, c); return u ? { url: u, shortCircuit: true } : next(s, c); } });
// Vài thứ của trình duyệt mà mã dùng chung đọc ngay lúc tải
globalThis.matchMedia ||= () => ({ matches: false, addEventListener() {} });
globalThis.document ||= { documentElement: { lang: TREE || 'vi', dataset: {} } };
