// Chữ thường không dấu ("xanh") phải bị hỏi lại khi nó hiện cho người đọc, và được bỏ qua khi nó là tên trong mã.
import assert from 'node:assert/strict';
import { translate } from './i18n.mjs';
const ask = (src, cat = {}) => translate(src, cat).maybe;
assert.deepEqual(ask("k.stat('main', 'xanh', 'good')"), ['xanh']);
assert.deepEqual(ask("l.text(a ? 'xanh' : 'bad')"), ['xanh']);
assert.deepEqual(ask("const s = [['Khách', '3'], ['Kết quả', 'xanh']]", { t: { Khách: 'x', 'Kết quả': 'x' } }), ['xanh']);
assert.deepEqual(ask("k.stat('main', 'xanh')", { t: { xanh: 'green' } }), []);
assert.deepEqual(ask("k.stat('main', 'latest')", { same: ['latest'] }), []);
assert.deepEqual(ask("go('xanh'); const a = ['xanh', 'kho']"), []);
