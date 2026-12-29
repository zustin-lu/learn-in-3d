import assert from 'node:assert/strict';
import { simulate, trouble, hint, won, flip, doorOf, START, MISSIONS, missionCfg, MIX, GATES, DOOR, INSIDE, QUOTA, BAD, GOOD } from './sim.js';
import { byId } from '../concepts/index.js';

const all = { ...START.w, ...MIX }, on = (...a) => Object.fromEntries(a.map(g => [g, true])), s = (o = {}) => simulate({ ...START, ...o });
const ALL = on(...Object.keys(GATES)), order = (...a) => [...a, ...DOOR.filter(g => !a.includes(g))];
for (const g in GATES) assert.ok(byId[GATES[g].c], 'khái niệm có thật: ' + g);
assert.deepEqual([...DOOR, ...INSIDE, 'https'].sort(), Object.keys(GATES).sort());

// Đếm lượt trước khi băm mật khẩu thì nhẹ máy, sau khi băm thì vô ích
{ const w = { ok: 600, login: 40, guess: { n: 4000, ips: 4, accts: 4000 } }, a = s({ w, on: on('limip', 'auth'), order: order('limip', 'auth') }), b = s({ w, on: on('limip', 'auth'), order: order('auth', 'limip') });
  assert.ok(a.load < .2 && b.load > 1, `trước ${a.load} sau ${b.load}`); assert.ok(a.leak < b.leak && a.hurt < b.hurt); }
// Biết là ai rồi mới hỏi được làm gì
{ const w = { ok: 500, swap: 200 }, a = s({ w, on: on('auth', 'owner'), order: order('auth', 'owner') }), b = s({ w, on: on('auth', 'owner'), order: order('owner', 'auth') }), c = s({ w, on: on('owner') });
  assert.equal(a.leak + a.hurt, 0); assert.equal(b.hurt, 500); assert.equal(c.hurt, 500); assert.equal(trouble(b).at, 'owner'); }
// Đếm theo IP bắt nhầm cả văn phòng, đếm theo tài khoản thì không
{ const w = { office: 150 }, f = g => s({ w, on: on('auth', g), order: order('limip', 'limacc', 'auth') }).hurt; assert.ok(f('limip') > 130 && f('limacc') < 3); }
// Đếm theo tài khoản: đăng nhập thì đếm được trước Xem thẻ, còn vé thì phải kiểm trước đã
{ const f = (w, ...o) => s({ w, on: on('auth', 'limacc'), order: order(...o) }), flood = { ok: 100, flood: MIX.flood }, guess = { ok: 100, guess: { n: 2400, ips: 40, accts: 10 } };
  assert.equal(f(flood, 'limacc', 'auth').leak, 40); assert.equal(f(flood, 'auth', 'limacc').leak, 0); assert.ok(f(guess, 'limacc', 'auth').load < f(guess, 'auth', 'limacc').load / 3); }
// Đếm càng gắt khách càng phiền, càng lỏng kẻ xấu càng lọt
for (const g of ['limip', 'limacc']) { let h = 1e9, l = -1; for (const q of QUOTA) { const r = s({ w: { ok: 500, office: 100, guess: { n: 1500, ips: 20, accts: 20 } }, on: on('auth', g), order: order(g, 'auth'), q: { [g]: q } }); assert.ok(r.hurt <= h && r.leak >= l, g + q); h = r.hurt; l = r.leak; } }
// Mật khẩu thử từ khắp nơi, mỗi nơi một lần: đếm kiểu nào cũng lọt, phải nhờ khóa thứ hai
{ const w = { ok: 100, guess: { n: 2000, ips: 2000, accts: 2000 } }, o = order('limip', 'limacc', 'auth', 'second'), f = (...a) => s({ w, on: on('auth', ...a), order: o }).leak; assert.equal(f('limip', 'limacc'), 20); assert.equal(f('second'), 0); }
// Chữ lạ: lọc ở cổng vừa sót vừa đuổi nhầm, sửa ở chỗ hỏi kho thì hết
{ const w = { ok: 100, odd: 30, weird: 100 }, a = s({ w, on: on('waf', 'check') }), b = s({ w, on: on('param') }); assert.ok(a.leak > 0 && a.hurt >= 30); assert.equal(b.leak + b.hurt, 0); }
// Khách vụng về: thiếu ô thì cần soát phiếu, bấm hai lần thì cần sổ mã
{ const w = { clumsy: 30, twice: 20 }; assert.equal(s({ w, on: {} }).hurt, 50); assert.equal(s({ w, on: on('check', 'idem') }).hurt, 0); }
// Không chốt nào chặn được mọi thứ, và bật hết vẫn không về 0
for (const g in GATES) assert.ok(Object.values(s({ w: all, on: on(g) }).bad).some(b => b.slip > 0), g);
{ const r = s({ w: all, on: ALL }); assert.ok(r.leak > 0 && r.leak < 20 && r.hurt > 0, JSON.stringify(r.bad)); assert.ok(r.bad.stale.slip > 0, 'vé rơi còn hạn vẫn lọt'); }
// Mọi tổ hợp công tắc: số hợp lệ, có chuyện thì chỉ ra được
for (let m = 0; m < 8192; m++) {
  const ks = Object.keys(GATES), o = Object.fromEntries(ks.map((g, i) => [g, !!(m >> i & 1)])), r = s({ w: all, on: o, order: m % 3 ? DOOR : [...DOOR].reverse() });
  for (const k of ['leak', 'hurt', 'ms', 'load', 'days']) assert.ok(Number.isFinite(r[k]) && r[k] >= 0, k + m);
  for (const id in r.bad) assert.ok(r.bad[id].slip <= r.bad[id].n); for (const id in r.good) assert.ok(r.good[id].hurt <= r.good[id].n);
  const t = trouble(r); assert.ok(r.leak <= 15 || t && t.why && t.q, 'phải chỉ ra chuyện: ' + m);
}
// Gợi ý: không bảo bật thứ đang bật, không bảo tắt thứ đang tắt, và cứ theo gợi ý thì tới đích
const follow = (c, goal, sol, tag) => { for (let i = 0; i < 25; i++) { if (!trouble(simulate(c), goal)) return i; const h = hint(c, goal, sol); assert.ok(h, tag + ': kẹt ở ' + Object.keys(c.on).filter(g => c.on[g])); assert.notEqual(h.t === 'on' && c.on[h.g], true, tag); assert.ok(h.t === 'on' || c.on[h.g], tag); assert.ok(byId[h.id] && h.text); c = h.c; } assert.fail(tag + ': đi mãi không tới'); };

// Mỗi nhiệm vụ: đầu thua, có lời giải vừa ngân sách, bỏ chốt nào trong lời giải cũng thua, bật hết cũng thua
assert.equal(hint(missionCfg(MISSIONS[4]), MISSIONS[4].goal, MISSIONS[4].sol).g, 'owner', 'gợi ý phải nói đúng chuyện đang báo');
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
for (const m of MISSIONS) {
  const c = missionCfg(m), w = { ...m.sol, w: m.w }, r0 = simulate(c), r1 = simulate(w), r2 = simulate({ ...w, on: ALL });
  const f = r => `lọt=${r.leak} bực=${r.hurt} ${Math.round(r.ms)}ms máy=${Math.round(r.load * 100)}% ${r.days} ngày`;
  const steps = follow(c, m.goal, m.sol, m.id); console.log(m.id.padEnd(7), '| đầu:', f(r0), `(${trouble(r0, m.goal)?.name}) | giải:`, f(r1), '| hết:', f(r2), '| theo gợi ý:', steps, 'bước');
  assert.ok(!won(r0, m.goal) && trouble(r0, m.goal), m.id + ' phải bắt đầu ở thế thua'); assert.ok(won(r1, m.goal), m.id + ' phải giải được'); assert.equal(trouble(r1, m.goal), null);
  assert.ok(!won(r2, m.goal), m.id + ' bật hết phải thua'); assert.ok(steps >= 1); assert.ok(m.learn, m.id + ' phải có bài học khi thắng');
  for (const g in m.sol.on) assert.ok(!won(simulate({ ...w, on: { ...w.on, [g]: false } }), m.goal), `${m.id}: bỏ ${g} mà vẫn thắng thì chốt đó thừa`);
  for (let i = 0; i < 40; i++) follow({ ...c, on: Object.fromEntries(Object.keys(GATES).map(g => [g, rnd() < .5])), order: DOOR.map(g => [rnd(), g]).sort((a, b) => a[0] - b[0]).map(x => x[1]), q: { limip: QUOTA[rnd() * 8 | 0], limacc: QUOTA[rnd() * 8 | 0] } }, m.goal, m.sol, m.id + ' ngẫu nhiên ' + i);
}
follow(START, undefined, undefined, 'tự do');
assert.deepEqual(doorOf({ order: flip(order('limip', 'auth'), 'limip'), on: on('limip', 'auth') }), ['auth', 'limip']);
console.log('ok');
