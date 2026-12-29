// node js/store.test.mjs : lịch ôn, chuỗi ngày, dữ liệu hỏng.
import assert from 'node:assert/strict';
const mem = {}; globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } };
const s = await import('./store.js'), now = 1e12;
s.review('dns:0', true, now); assert.equal(s.S.srs['dns:0'].box, 1); { const d = s.S.srs['dns:0'].due - now; assert.ok(d > 0 && d <= 28 * 36e5, 'hộp 1 tới hạn vào sáng hôm sau'); }
for (let i = 0; i < 9; i++) s.review('dns:0', true, now); assert.equal(s.S.srs['dns:0'].box, 1, 'chưa tới hạn thì không lên hộp');
for (let i = 1; i < 9; i++) s.review('dns:0', true, now + i * 50 * s.DAY); assert.equal(s.S.srs['dns:0'].box, 5);
s.review('dns:0', false, now); assert.equal(s.S.srs['dns:0'].box, 0); assert.ok(s.S.srs['dns:0'].due - now < 36e5, 'sai thì gặp lại sớm'); assert.equal(s.S.srs['dns:0'].bad, 1);
assert.equal(s.streak([s.today()]), 1); assert.equal(s.streak([s.today(new Date(Date.now() - s.DAY))]), 1, 'hôm nay chưa học thì chuỗi chưa đứt'); assert.equal(s.streak([]), 0);
assert.match(s.level(0).name, /^(Thực tập|Intern)$/); assert.equal(s.level(1e6).pct, 1);
mem['xuong-he-thong:v1'] = '{hỏng'; assert.ok((await import('./store.js?2')).S.j, 'dữ liệu hỏng vẫn mở được');
console.log('ok store');
