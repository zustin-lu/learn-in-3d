// Cho node hiểu các tên app/, course/, vendor/, three như import map trong trang.
//   COURSE=cicd TREE=en node --import ./tools/hook.mjs file.test.mjs
import { registerHooks } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const root = path.resolve(import.meta.dirname, '..'), { COURSE = 'system-design', TREE = '' } = process.env, at = (...p) => pathToFileURL(path.join(root, ...p)).href;
const map = s => s.startsWith('app/') ? at(TREE, 'js', s.slice(4)) : s.startsWith('course/') ? at(TREE, 'courses', COURSE, s.slice(7)) : s.startsWith('vendor/') ? at(s) : s === 'three' ? at('vendor/three.module.js') : s === 'preact' ? at('vendor/preact-htm.js') : null;
registerHooks({ resolve: (s, c, next) => { const u = map(s); return u ? { url: u, shortCircuit: true } : next(s, c); } });
