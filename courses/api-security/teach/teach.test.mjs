// node js/teach/teach.test.mjs [id...]  soát chữ của từng khái niệm; không có id thì soát hết
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { CONCEPTS, load } from '../concepts/index.js';
import { FACTS, ROOT } from './roots.js';
import { hard, words } from 'app/teach/words.js';

assert.deepEqual(hard('Server hỏi cache, máy chủ trả lời.').map(x => x[0]), ['server', 'cache']); // mỗi nghĩa một lần
assert.deepEqual(hard('Quán trà, observer, cachet'), []); // chỉ bắt nguyên từ
assert.equal(words('  một  hai\nba '), 3); assert.equal(words(' '), 0);
assert.deepEqual(Object.keys(ROOT).sort(), CONCEPTS.map(c => c.id).sort());
const used = new Set(Object.values(ROOT).flatMap(r => r[0]));
assert.deepEqual([...used].sort(), Object.keys(FACTS).sort());

const bad = [], say = (id, ...m) => bad.push(id + ': ' + m.join(' '));
const only = process.argv.slice(2);
for (const { id } of CONCEPTS) {
  if (only.length && !only.includes(id)) continue;
  const c = await load(id), src = readFileSync(new URL(import.meta.resolve(`../concepts/${id}.js`)), 'utf8').replace(/^  plain: [\s\S]*?^  \],\n(?=  when:)/m, '');
  if (!c.real || c.map?.length !== 4) say(id, 'cần real và đúng 4 cặp map');
  for (const k of ['when', 'cost', 'numbers', 'deep', 'quiz']) if (c[k]?.length !== 3) say(id, `${k} phải có 3 mục`);
  if (c.map.some(m => m.some(x => x.length > 44))) say(id, 'ô map dài quá 44 ký tự');
  if (c.say.length > 330) say(id, 'say dài', c.say.length);
  for (const q of c.quiz) { if (q.a.length !== 3 || !q.a[q.ok] || !q.why) say(id, 'quiz thiếu', q.q); const L = q.a.map(x => x.length); if (L[q.ok] === Math.max(...L) && L[q.ok] > 1.35 * [...L].sort((a, b) => b - a)[1]) say(id, 'quiz lộ đáp án vì dài nhất:', q.q); }
  if (new Set(c.quiz.map(q => q.ok)).size < 2) say(id, 'vị trí đáp án đúng giống nhau hết');
  for (const [, t] of src.matchAll(/k\.explain\([^,]+(?:\([^)]*\))?, '[^']*', '([^']*)'/g)) if (t.length > 90) say(id, 'explain dài', t.length, t);
  if (/[—–]\s|\s[—–]/.test(src.replace(/\/\/.*$/gm, ''))) say(id, 'có gạch ngang dài trong câu');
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
console.log('ok teach', only.length || CONCEPTS.length);
