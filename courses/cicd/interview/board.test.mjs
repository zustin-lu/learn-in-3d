// Chạy: node js/interview/board.test.mjs. Mũi tên của 12 bài mẫu không được đè lên khối khác.
import assert from 'node:assert/strict';
import { line, W, H } from 'app/interview/board.js';
import { PROBLEMS, sampleBoard } from './problems.js';
const pts = d => { const v = d.match(/-?[\d.]+/g).map(Number), [p, c, q] = v.length === 6 ? [v.slice(0, 2), v.slice(2, 4), v.slice(4)] : [v.slice(0, 2), [(v[0] + v[2]) / 2, (v[1] + v[3]) / 2], v.slice(2)]; return [...Array(61)].map((_, i) => { const t = i / 60, u = 1 - t; return [0, 1].map(k => u * u * p[k] + 2 * u * t * c[k] + t * t * q[k]); }); };
let bent = 0, bad = [];
for (const p of PROBLEMS) for (const tall of [false, true]) {
  const { n, e } = sampleBoard(p, tall), all = n.map(([id, , x, y]) => ({ id, x, y })), by = Object.fromEntries(all.map(b => [b.id, b]));
  for (const [a, b] of e) { const d = line(by[a], by[b], e.some(o => o[0] === b && o[1] === a) ? 9 : 0, all), [x, y] = pts(d).at(-1), B = by[b]; if (d.includes('Q')) bent++; assert.ok(x < B.x - 2 || x > B.x + W + 2 || y < B.y - 2 || y > B.y + H + 2, `${p.id}: đầu mũi tên ${a}→${b} nằm dưới khối`); if (all.some(k => k !== by[a] && k !== by[b] && pts(d).some(([x, y]) => x > k.x && x < k.x + W && y > k.y && y < k.y + H))) bad.push(`${p.id} ${tall ? 'dọc' : 'ngang'} ${a}→${b}`); }
}
assert.deepEqual(bad, []);
for (const p of PROBLEMS) for (const tall of [false, true]) { const n = sampleBoard(p, tall).n; for (const a of n) for (const b of n) assert.ok(a === b || Math.abs(a[2] - b[2]) >= W + 16 || Math.abs(a[3] - b[3]) >= H + 16, `${p.id}: ${a[4]} đè ${b[4]}`); }
const A = { x: 0, y: 0 }, B = { x: 600, y: 0 }; assert.ok(!line(A, B, 0, [A, B]).includes('Q')); assert.ok(line(A, B, 0, [A, B, { x: 300, y: 0 }]).includes('Q'));
console.log('ok bảng vẽ:', bent, 'mũi tên uốn vòng');
