// node courses/list.test.mjs — số bước và số khái niệm khai ở list.js phải đúng với khóa, vì trang chọn khóa tính phần trăm từ đó.
import assert from 'node:assert/strict';
import { COURSES } from './list.js';
for (const c of COURSES) {
  const { STEPS } = await import(`./${c.id}/journey/steps.js`), { CONCEPTS } = await import(`./${c.id}/concepts/index.js`);
  assert.equal(c.steps, STEPS.length, `${c.id}: steps`); assert.equal(c.concepts, CONCEPTS.length, `${c.id}: concepts`);
}
console.log('ok list', COURSES.length);
