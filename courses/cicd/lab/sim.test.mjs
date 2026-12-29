import assert from 'node:assert/strict';
import { simulate, START, MISSIONS, missionCfg, won, reached, FINE, TESTS, LANES, RUNNERS } from './sim.js';
import { byId } from '../concepts/index.js';
const s = (o = {}) => simulate({ ...START, kill: {}, ...o });

// Thêm máy không bao giờ làm chờ lâu hơn; thêm test không bao giờ làm bản hỏng nhiều hơn
for (const team of [1, 8, 60, 300]) for (const lanes of LANES) { let last = 1e9; for (const runners of RUNNERS) { const r = s({ team, lanes, runners, tests: 2 }); assert.ok(r.ci <= last + 1e-6, `runners=${runners} team=${team} lanes=${lanes}`); last = r.ci; } }
{ let last = 1; for (const tests of TESTS) { const r = s({ tests }); assert.ok(r.cfr <= last); last = r.cfr; } }
// Gói nhỏ ít hỏng hơn gói to, có cache thì nhanh hơn, canary thì ít khách dính hơn
assert.ok(s({ mode: 2 }).cfr < s({ mode: 1 }).cfr && s({ mode: 1 }).cfr < s({ mode: 0 }).cfr); assert.ok(s({ cache: true }).ci < s().ci); assert.ok(s({ canary: true }).hurt < s().hurt);
// Mọi tổ hợp công tắc: số hợp lệ; chưa đạt mốc nào thì phải có lời khuyên; lời khuyên không bảo bật thứ đang bật
const KEYS = ['cache', 'calm', 'review', 'artifact', 'staging', 'board', 'canary', 'monitor', 'rollback', 'expand', 'oidc'], ADVICE = { 'build-cache': 'cache', 'flaky-test': 'calm', 'pull-request': 'review', artifact: 'artifact', staging: 'staging', canary: 'canary', monitoring: 'monitor', rollback: 'rollback', 'db-migration': 'expand', 'least-privilege': 'oidc' };
let n = 0;
for (let m = 0; m < 2048; m++) for (const kill of [{}, { rush: 1 }, { half: 1, reg: 1 }, { bug: 1, db: 1 }, { leak: 1 }]) {
  const c = { ...START, ...Object.fromEntries(KEYS.map((k, i) => [k, !!(m >> i & 1)])), team: [1, 8, 40, 300][m % 4], tests: m % 3 + (m % 4 === 3 ? 1 : 0), lanes: LANES[m * 7 % 4], runners: RUNNERS[m * 5 % 9], mode: (m >> 3) % 3, kill }, r = simulate(c); n++;
  for (const k of ['ci', 'lead', 'cfr', 'rec', 'usd']) assert.ok(Number.isFinite(r[k]) && r[k] >= 0, k + JSON.stringify(c)); assert.ok(r.cfr <= 1);
  if (!won(r, FINE)) assert.ok(r.neck, 'thiếu lời khuyên ' + JSON.stringify([c, reached(r, FINE)]));
  if (r.neck) { assert.ok(byId[r.neck.id], r.neck.id); const k = ADVICE[r.neck.id]; if (k) assert.ok(!c[k], `bảo bật ${k} đang bật: ` + JSON.stringify(c)); if (r.neck.id === 'approval') assert.ok(c.board); if (r.neck.id === 'parallel-jobs') assert.ok(c.lanes < 8); }
}
// Mỗi nhiệm vụ: lúc đầu thua, có lời giải trong ngân sách, mua hết mọi thứ thì quá tiền (nếu có mốc tiền)
const SOL = {
  month: { mode: 2, artifact: true, tests: 2 }, slow: { cache: true, lanes: 8, runners: 40 }, rush: { cache: true, calm: true, runners: 40 },
  friday: { monitor: true, canary: true, expand: true }, bank: { board: false, review: true, artifact: true, staging: true, mode: 2, rollback: true }, huge: { oidc: true, cache: true, calm: true, lanes: 8, runners: 160, mode: 2, artifact: true, staging: true, rollback: true },
};
const all = { ...Object.fromEntries(KEYS.map(k => [k, true])), board: false, tests: 3, lanes: 8, runners: 320, mode: 2 }, f = r => `ci=${r.ci.toFixed(1)} lead=${(r.lead / 60).toFixed(1)}h cfr=${(r.cfr * 100).toFixed(1)}% rec=${Math.round(r.rec)} $${r.usd} load=${r.load.toFixed(2)} | ${r.neck?.name}`;
for (const m of MISSIONS) {
  const c = missionCfg(m), r0 = simulate(c, m.goal), r1 = simulate({ ...c, ...SOL[m.id] }, m.goal); console.log(m.id.padEnd(6), 'đầu', f(r0), '\n       giải', f(r1));
  assert.ok(!won(r0, m.goal) && r0.neck, m.id + ' phải bắt đầu ở thế thua'); assert.ok(won(r1, m.goal), m.id + ' phải giải được'); if (m.goal.usd) assert.ok(!won(simulate({ ...c, ...all }, m.goal), m.goal), m.id + ' mua hết phải quá tiền');
}
console.log('ok lab', n, 'tổ hợp');
