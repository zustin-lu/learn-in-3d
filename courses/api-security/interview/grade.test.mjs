// node js/interview/grade.test.mjs [id đề...]
import assert from 'node:assert/strict';
import { PROBLEMS, grade } from './problems.js';

const only = process.argv.slice(2), LIST = PROBLEMS.filter(p => !only.length || only.includes(p.id));
// Thiết kế hợp lệ khác bài mẫu cũng phải được điểm khá. 'a:client' là khối a, 'ab' là mũi tên a sang b. Mỗi đề: ./problems/<id>.alt.mjs
for (const p of LIST) {
  const { default: alts } = await import(`./problems/${p.id}.alt.mjs`); assert(alts.length >= 2, p.id + ' cần ít nhất 2 thiết kế khác');
  for (const [name, ns, es] of alts) { const r = grade(p, { n: ns.split(' ').map(s => [...s.split(':'), 0, 0, s]), e: es.split(' ').map(s => [...s]) }); assert(r.score >= 75, `${p.id}, ${name}: ${r.score} thiếu ${r.items.filter(i => !i.ok).map(i => i.label)} ${r.warn.map(w => w.t)}`); }
}
const direct = grade(LIST[0], { n: [['a', 'client', 0, 0, 'x'], ['b', 'sql', 0, 0, 'y']], e: [['a', 'b']] });
assert(direct.warn.some(w => /nối thẳng|straight|direct/i.test(w.t)));
console.log(`ok: ${LIST.length} đề, thiết kế khác cũng được điểm`);
