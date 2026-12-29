// Chạy phép kiểm trên bản Việt và bản Anh: chuẩn chung của mọi khóa (tools/standard.mjs) rồi mọi *.test.mjs.
//   node tools/test.mjs [vi|en] [khóa]
import { spawn } from 'node:child_process';
import { existsSync, globSync } from 'node:fs';
import path from 'node:path';
import { COURSES } from '../courses/list.js';
const root = path.resolve(import.meta.dirname, '..'), args = process.argv.slice(2), only = args.find(a => a === 'vi' || a === 'en'), course = args.find(a => a !== only), ids = course ? [course] : COURSES.map(c => c.id); let bad = 0;
if (course && !(COURSES.some(c => c.id === course) && existsSync(path.join(root, 'courses', course)))) { console.log(`Không có khóa “${course}” trong courses/list.js`); process.exit(1); }
const run = (file, env, name) => new Promise(done => { let out = ''; const p = spawn(process.execPath, ['--import', path.join(root, 'tools/hook.mjs'), path.join(root, file)], { env: { ...process.env, ...env, NODE_NO_WARNINGS: '1' } });
  for (const s of [p.stdout, p.stderr]) s.on('data', d => out += d); p.on('close', code => { if (code) bad++; console.log(code ? '✗' : '✓', name, code ? '\n' + out.trimEnd() : ''); done(); }); });
const jobs = (only ? [only] : ['vi', 'en']).flatMap(lang => { const TREE = lang === 'en' ? 'en' : ''; return [
  ...ids.map(COURSE => ['tools/standard.mjs', { TREE, COURSE }, `${lang} ${COURSE}: chuẩn chung`]),
  ...course ? [] : globSync(['js/**/*.test.mjs', 'courses/*.test.mjs', 'tools/*.test.mjs'], { cwd: root }).map(f => [f, { TREE }, `${lang} ${f}`]),
  ...globSync(`courses/${course || '*'}/**/*.test.mjs`, { cwd: root }).map(f => [f, { TREE, COURSE: f.split(path.sep)[1] }, `${lang} ${f}`])]; });
await Promise.all(Array.from({ length: 4 }, async () => { for (let j; j = jobs.shift();) await run(...j); }));
process.exit(bad ? 1 : 0);
