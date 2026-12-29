import assert from 'node:assert/strict';
import { hard, words } from 'app/teach/words.js';

assert.deepEqual(hard('Server hỏi cache, máy chủ trả lời.').map(x => x[0]), ['server', 'cache']); // mỗi nghĩa một lần
assert.deepEqual(hard('Quán trà, observer, cachet'), []); // chỉ bắt nguyên từ
assert.equal(words('  một  hai\nba '), 3); assert.equal(words(' '), 0);
console.log('ok từ khó');
