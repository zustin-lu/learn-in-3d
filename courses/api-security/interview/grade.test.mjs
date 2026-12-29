// node js/interview/grade.test.mjs [id đề...]
import assert from 'node:assert/strict';
import { PROBLEMS, KINDS, grade, sampleBoard } from './problems.js';

const only = process.argv.slice(2), LIST = PROBLEMS.filter(p => !only.length || only.includes(p.id));
assert.equal(PROBLEMS.length, 12); assert.equal(new Set(PROBLEMS.map(p => p.id)).size, 12);
for (const p of LIST) {
  const s = sampleBoard(p), r = grade(p, s);
  assert.deepEqual(r.warn, [], p.id); assert.equal(r.score, 100, `${p.id}: ${r.items.filter(i => !i.ok).map(i => i.label)}`);
  assert.equal(grade(p, { n: [], e: [] }).score, 0, p.id); assert.equal(grade(p, null).score, 0, p.id);
  const ids = new Set(s.n.map(n => n[0])); for (const [a, b] of s.e) assert(ids.has(a) && ids.has(b), `${p.id} ${a}${b}`);
  for (const n of s.n) assert(KINDS[n[1]], p.id);
  assert.equal(p.ask.filter(a => a[1]).length, 4, p.id); assert.equal(p.ask.length, 7, p.id);
  for (const q of [p.est.quiz, p.dataQuiz]) assert(q.a.length === 3 && q.a[q.ok] && q.why, p.id);
  for (const w of Object.keys(p.waste)) assert(!p.waste[w] || !p.rubric.some(i => (i.k || []).includes(w)), `${p.id} ${w} vừa cần vừa thừa`);
  assert(grade(p, { n: s.n, e: [] }).score < 80, p.id + ' không nối gì mà điểm cao');
  assert(grade(p, { n: s.n, e: s.e.map(([a, b]) => [b, a]) }).score < 100, p.id + ' ngược mũi tên vẫn đủ điểm');
}
// Thiết kế hợp lệ khác bài mẫu cũng phải được điểm khá. 'a:client' là khối a, 'ab' là mũi tên a sang b. Mỗi đề: ./problems/<id>.alt.mjs
for (const p of LIST) {
  const { default: alts } = await import(`./problems/${p.id}.alt.mjs`); assert(alts.length >= 2, p.id + ' cần ít nhất 2 thiết kế khác');
  for (const [name, ns, es] of alts) { const r = grade(p, { n: ns.split(' ').map(s => [...s.split(':'), 0, 0, s]), e: es.split(' ').map(s => [...s]) }); assert(r.score >= 75, `${p.id}, ${name}: ${r.score} thiếu ${r.items.filter(i => !i.ok).map(i => i.label)} ${r.warn.map(w => w.t)}`); }
}
const direct = grade(LIST[0], { n: [['a', 'client', 0, 0, 'x'], ['b', 'sql', 0, 0, 'y']], e: [['a', 'b']] });
assert(direct.warn.some(w => /nối thẳng|straight|direct/i.test(w.t)));
console.log(`ok: ${LIST.length} bài mẫu đạt 100, bảng trống 0`);
