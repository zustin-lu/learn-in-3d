// node js/journey/steps.test.mjs [số chương...]: soát kịch bản: đủ khái niệm, mỗi câu đúng một đáp án, vá sơ đồ không trỏ vào khối không tồn tại.
import assert from 'node:assert/strict';
import { STEPS } from './steps.js';
import { readFileSync } from 'node:fs';
import { patch } from 'app/world/patch.js';
import { ghost } from 'app/journey/topo.js';
import { SCENES } from './scenes.js';
const src = f => readFileSync(new URL(f, import.meta.url), 'utf8');
const ids = [...src('../concepts/index.js').matchAll(/c\((\d), '([\w-]+)'/g)].map(m => [m[2], +m[1]]), CON = Object.fromEntries(ids);
const kinds = new Set([...src('../world/models.js').split('export const KINDS')[1].matchAll(/^ {2}(\w+): \{ name/gm)].map(m => m[1]));
const good = (t, where) => { for (const id in t.nodes) { const n = t.nodes[id]; assert(kinds.has(n.k), `${where}: khối ${id} thiếu loại (${n.k})`); assert(Number.isFinite(n.x) && Number.isFinite(n.z), `${where}: khối ${id} thiếu tọa độ`); if (n.c) assert(CON[n.c], `${where}: ${n.c}`); }
  const seat = Object.entries(t.nodes); for (let i = 0; i < seat.length; i++) for (let j = i + 1; j < seat.length; j++) assert(Math.hypot(seat[i][1].x - seat[j][1].x, seat[i][1].z - seat[j][1].z) > 1.9, `${where}: ${seat[i][0]} đè ${seat[j][0]}`); };
const refs = (t, p, where) => { for (const [a, b, o] of p?.links || []) if (o !== null) assert(t.nodes[a] && t.nodes[b], `${where}: đường ${a}>${b} trỏ vào khối không có`); };
let t = { nodes: {}, links: [] }; const used = new Set(), only = process.argv.slice(2).map(Number); let last = 0;
for (const s of STEPS) {
  if (only.length && !only.includes(s.ch)) continue;
  if (s.ch !== last) { last = s.ch; assert(!s.boss && s.top.only, `chương ${s.ch}: bước đầu phải có top.only để tự dựng lại sơ đồ`); if (only.length) t = { nodes: {}, links: [] }; }
  const w = `${s.i} ${s.id}`; assert(s.ch >= 1 && s.ch <= 8);
  if (s.boss) { assert.equal(SCENES[s.id].length, s.items.length, w); SCENES[s.id].forEach((v, i) => { const q = patch(t, v); refs(q, v, `${w} cảnh ${i}`); good(q, `${w} cảnh ${i}`); });
    for (const q of s.items) { assert(q.o.includes(q.ok), w); assert.equal(new Set(q.o).size, 4, w); q.o.forEach(c => { assert(CON[c], `${w}: ${c}`); }); assert(CON[q.ok] <= s.ch, `${w}: hỏi thứ chưa học (${q.ok})`); } continue; }
  assert(CON[s.c], w); used.add(s.c); if (s.pick) assert.equal(s.pick.filter(p => p.ok).length, 1, w);
  assert(s.m.length === 4 && s.m2.length === 4 && s.win.length <= 230 && s.like, `${w}: m, m2, win, like`);
  for (const x of s.pick || []) assert(x.t.length <= 62 && x.r.length <= 170, `${w}: lựa chọn dài: ${x.t}`);
  if (s.pick) assert(s.ask, w); assert(s.say.length <= 175, `${w}: câu dẫn dài ${s.say.length}`);
  t = patch(t, s.top); refs(t, s.top, w + ' top'); good(t, w + ' top');
  for (const p of s.pick || []) { const q = patch(t, p.p); refs(q, p.p, w + ' pick'); good(q, w + ' pick'); }
  good(ghost(s.i), w + ' ghost');
  t = patch(t, s.after); refs(t, s.after, w + ' after'); good(t, w + ' after'); assert(t.nodes[s.build], `${w}: build ${s.build} không có sau khi lắp`);
  for (const p of s.try || []) { const q = patch(t, p.p); refs(q, p.p, w + ' try'); good(q, w + ' try'); }
}
for (const [id, ch] of ids) if (!only.length || only.includes(ch)) assert(used.has(id), 'chưa dạy: ' + id);
console.log(`ok${only.length ? ' chương ' + only : ''}: ${STEPS.length} bước, ${used.size} khái niệm`);
