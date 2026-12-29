import assert from 'node:assert/strict';
import { INCIDENTS } from './incidents.js';
import { byId, CONCEPTS } from '../concepts/index.js';
import { order } from 'app/ui/bits.js';
const ids = CONCEPTS.map(c => c.id), low = t => t.toLowerCase();
INCIDENTS.forEach((x, i) => {
  const at = `ca ${i} (${x.a[0]})`, shown = low([x.s, ...x.m.flat()].join(' '));
  assert.equal(x.a.length, 4, at); assert.equal(new Set(x.a).size, 4, at); x.a.forEach(a => assert.ok(byId[a], `${at}: ${a}`));
  assert.ok(x.m.length === 2 && x.m.every(p => p.length === 2 && p[1].length <= 24), at + ': số liệu'); assert.ok(x.s.length < 150, `${at}: tình huống dài ${x.s.length}`); assert.ok(x.why.length < 170, `${at}: why dài ${x.why.length}`);
  for (const t of [byId[x.a[0]].vi, ...byId[x.a[0]].en.split(/ & | \(|, /)]) assert.ok(!shown.includes(low(t)), `${at}: lộ đáp án “${t}”`);
  assert.ok(!/[—–]/.test(x.s + x.why), at + ': gạch ngang dài');
});
assert.equal(new Set(INCIDENTS.map(x => x.s)).size, INCIDENTS.length, 'tình huống trùng nhau');
assert.deepEqual(ids.filter(id => !INCIDENTS.some(x => x.a[0] === id)), [], 'mỗi khái niệm có ít nhất một ca');
assert.deepEqual(ids.filter(id => !INCIDENTS.some(x => x.a.indexOf(id) > 0)), [], 'khái niệm chưa từng gây nhiễu: thấy nó là biết đáp án');
const pos = [0, 0, 0, 0]; for (const x of INCIDENTS) pos[order(x.s, 4).indexOf(0)]++; // đúng cách Quiz xáo
assert.ok(pos.every(n => n > INCIDENTS.length * .12 && n < INCIDENTS.length * .4), 'vị trí đáp án lệch: ' + pos);
console.log('ok', INCIDENTS.length, 'ca, vị trí đáp án', pos.join(' '));
