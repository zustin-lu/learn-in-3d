// Chạy mọi *.test.mjs, cho từng khóa, trên cả bản Việt và bản Anh. node tools/test.mjs [vi|en]
import { spawnSync } from 'node:child_process';
import { globSync } from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..'), only = process.argv[2]; let bad = 0;
const run = (file, env, name) => { const r = spawnSync(process.execPath, ['--import', path.join(root, 'tools/hook.mjs'), path.join(root, file)], { env: { ...process.env, ...env, NODE_NO_WARNINGS: '1' }, encoding: 'utf8' }); if (r.status) bad++; console.log(r.status ? '✗' : '✓', name, r.status ? '\n' + r.stderr.split('\n').slice(0, 14).join('\n') : ''); };
for (const TREE of only === 'vi' ? [''] : only === 'en' ? ['en'] : ['', 'en']) {
  for (const f of globSync(['js/**/*.test.mjs', 'courses/*.test.mjs'], { cwd: root })) run(f, { TREE }, `${TREE || 'vi'} ${f}`);
  for (const f of globSync('courses/*/**/*.test.mjs', { cwd: root })) run(f, { TREE, COURSE: f.split('/')[1] }, `${TREE || 'vi'} ${f}`);
}
process.exit(bad ? 1 : 0);
