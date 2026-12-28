import assert from 'node:assert/strict';
import { INCIDENTS } from './incidents.js';
import { byId, CONCEPTS } from '../concepts/index.js';
INCIDENTS.forEach((x, i) => { assert.equal(new Set(x.a).size, 4, 'ca ' + i); x.a.forEach(a => assert.ok(byId[a], `ca ${i}: ${a}`)); assert.ok(x.m.length === 2 && x.why.length < 170, 'ca ' + i); });
assert.deepEqual(CONCEPTS.map(c => c.id).filter(id => !INCIDENTS.some(x => x.a[0] === id)), [], 'mỗi khái niệm có ít nhất một ca');
console.log('ok', INCIDENTS.length);
