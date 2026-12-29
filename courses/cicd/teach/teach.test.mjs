// node js/teach/teach.test.mjs
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { CONCEPTS, load } from '../concepts/index.js';
import { FACTS, ROOT } from './roots.js';
import { hard, words } from 'app/teach/words.js';


assert.deepEqual(hard('Server hỏi cache, máy chủ trả lời.').map(x => x[0]), ['server', 'cache']); // mỗi nghĩa một lần
assert.deepEqual(hard('Tiệm bánh, observer, cachet'), []); // chỉ bắt nguyên từ
assert.equal(words('  một  hai\nba '), 3); assert.equal(words(' '), 0);
assert.deepEqual(Object.keys(ROOT).sort(), CONCEPTS.map(c => c.id).sort());
const used = new Set(Object.values(ROOT).flatMap(r => r[0]));
assert.deepEqual([...used].sort(), Object.keys(FACTS).sort());

const bad = [], say = (id, ...m) => bad.push(id + ': ' + m.join(' '));
for (const { id } of CONCEPTS) {
  const c = await load(id), src = readFileSync(new URL(import.meta.resolve(`../concepts/${id}.js`)), 'utf8').replace(/^  plain: [\s\S]*?^  \],\n(?=  when:)/m, '');
  const clean = (t, where) => { const h = hard(t); if (h.length) say(id, where, 'còn từ khó', h.map(x => x[0]).join(', ')); };
  const [q, ok, jargon, wrong] = c.kid, len = [ok, jargon, wrong].map(o => o[0].length);
  clean(c.plain, 'plain'); clean(q, 'kid'); clean(ok[0], 'kid đúng'); clean(wrong[0], 'kid sai');
  if (words(c.plain) > 48) say(id, 'plain dài', words(c.plain));
  if (!hard(jargon[0]).length) say(id, 'câu toàn tên gọi mà không có từ khó');
  if (len[0] > Math.max(len[1], len[2]) + 3 || Math.max(...len) > 1.3 * Math.min(...len)) say(id, 'độ dài đáp án lộ câu đúng', len);
  if (c.gaps.length !== 3) say(id, 'cần đúng 3 câu hỏi vặn');
  for (const [ask, a, see] of c.gaps) {
    if (!ask.endsWith('?')) say(id, 'không phải câu hỏi:', ask); clean(ask, 'gaps'); clean(a, 'gaps');
    if (words(a) > 32) say(id, 'đáp dài', words(a), a);
    for (const [, l] of (see || '').matchAll(/“([^”]+)”/g)) if (!src.replaceAll("\\'", "'").includes(l)) say(id, 'mô hình không có nút', l);
  }
}
assert.deepEqual(bad, []);
console.log('ok teach', CONCEPTS.length);
