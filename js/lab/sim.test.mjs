import assert from 'node:assert/strict';
import { simulate, START, MISSIONS, missionCfg, won, SERVERS, CACHES, REPLICAS, SHARDS, WORKERS } from './sim.js';
const s = (o = {}) => simulate({ ...START, kill: {}, ...o });

// Gỡ một chỗ nghẽn thì chỗ nghẽn chuyển sang nơi khác
assert.equal(s().neck.at, 'server');
assert.equal(s({ servers: 5, lb: true, cdn: true, storage: true, workers: 5 }).neck.at, 'db');
assert.equal(s({ servers: 5, lb: true, cdn: true, storage: true, workers: 5, index: true }).neck, null);
// Thêm server mà không có load balancer thì vô ích
assert.equal(s({ servers: 10 }).load.server, s().load.server);
// Thêm tài nguyên không bao giờ làm lỗi tăng
for (const users of [10, 1e3, 1e5, 1e7]) for (const [key, list] of [['servers', SERVERS], ['cache', CACHES], ['shards', SHARDS]]) {
  let last = 1; for (const v of list) { const r = s({ users, lb: true, index: true, [key]: v }); if (key !== 'servers') assert.ok(r.err <= last + 1e-9, `${key}=${v} users=${users}`); last = r.err; }
}
// Lời khuyên không được bảo bật thứ đã bật, và máy ngồi chơi thì bật load balancer trước
assert.equal(s({ servers: 5 }).neck.id, 'load-balancer');
{ const n = s({ users: 1e7, servers: 500, big: true, lb: true, cdn: true, storage: true, index: true, workers: 400, cache: 10, replicas: 5, shards: 16, kill: { front: true } }).neck; assert.equal(n.at, 'storage'); assert.ok(!/Bật CDN/.test(n.a)); }
// Luôn ra số hợp lệ ở mọi tổ hợp công tắc
for (let m = 0; m < 8192; m++) {
  const b = i => !!(m >> i & 1), r = s({ users: 10 ** (1 + m % 7), big: b(0), lb: b(1), limiter: b(2), cdn: b(3), storage: b(4), breaker: b(5), index: b(6), cache: b(7) ? 1 : 0, replicas: b(8) ? 1 : 0, servers: b(9) ? 3 : 1, workers: b(10) ? 5 : 0, kill: { server: b(11), db: b(12), cache: b(7) && b(3), pay: b(2) } });
  assert.ok(r.err >= 0 && r.err <= 1 && r.p95 > 0 && r.p95 <= 10000 && r.usd > 0, JSON.stringify(r));
  if (r.err > .05) assert.ok(r.neck, 'lỗi cao phải chỉ ra chỗ nghẽn: ' + m);
}
// Mỗi nhiệm vụ: lúc đầu thua, có lời giải trong ngân sách, và mua hết mọi thứ thì quá tiền
const SOL = {
  rush: { servers: 2, lb: true, index: true, storage: true, workers: 1 }, plug: { servers: 3, lb: true }, pay: { breaker: true, workers: 1 }, front: { cdn: true, servers: 50, workers: 20, cache: 1 },
  cache: { cache: 3, replicas: 2 }, huge: { servers: 200, big: true, cache: 6, shards: 16, replicas: 1, workers: 400 },
};
const all = { servers: 500, big: true, lb: true, limiter: true, cdn: true, storage: true, workers: 400, breaker: true, index: true, cache: 10, replicas: 5, shards: 16 };
for (const m of MISSIONS) {
  const c = missionCfg(m), r0 = simulate(c), r1 = simulate({ ...c, ...SOL[m.id] }), r2 = simulate({ ...c, ...all }), f = r => `p95=${Math.round(r.p95)} err=${(r.err * 100).toFixed(2)}% $${Math.round(r.usd)} nghẽn=${r.neck?.name}`;
  console.log(m.id.padEnd(6), '| đầu:', f(r0), '| giải:', f(r1), '| hết:', f(r2));
  assert.ok(!won(r0, m.goal) && r0.neck, m.id + ' phải bắt đầu ở thế thua'); assert.ok(won(r1, m.goal), m.id + ' phải giải được'); assert.ok(!won(r2, m.goal), m.id + ' mua hết phải quá tiền');
}
console.log('ok');
