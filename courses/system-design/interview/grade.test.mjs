// node js/interview/grade.test.mjs
import assert from 'node:assert/strict';
import { tr } from '../../../tools/tr.mjs';
import { PROBLEMS, KINDS, grade, sampleBoard } from './problems.js';

assert.equal(PROBLEMS.length, 12); assert.equal(new Set(PROBLEMS.map(p => p.id)).size, 12);
for (const p of PROBLEMS) {
  const s = sampleBoard(p), r = grade(p, s);
  assert.deepEqual(r.warn, [], p.id); assert.equal(r.score, 100, `${p.id}: ${r.items.filter(i => !i.ok).map(i => i.label)}`);
  assert.equal(grade(p, { n: [], e: [] }).score, 0, p.id); assert.equal(grade(p, null).score, 0, p.id);
  const ids = new Set(s.n.map(n => n[0])); for (const [a, b] of s.e) assert(ids.has(a) && ids.has(b), `${p.id} ${a}${b}`);
  for (const n of s.n) assert(KINDS[n[1]], p.id);
  assert.equal(p.ask.filter(a => a[1]).length, 4, p.id); assert.equal(p.ask.length, 7, p.id);
  for (const q of [p.est.quiz, p.dataQuiz]) assert(q.a.length === 3 && q.a[q.ok] && q.why, p.id);
  for (const w of Object.keys(p.waste)) assert(!p.waste[w] || !p.rubric.some(i => (i.k || []).includes(w)), `${p.id} ${w} vừa cần vừa thừa`);
  assert(grade(p, { n: s.n, e: [] }).score < 80, p.id + ' không nối gì mà điểm cao');
  assert(grade(p, { n: s.n, e: s.e.map(([a, b]) => [b, a]) }).score < 100, p.id + ' ngược mũi tên vẫn đủ điểm');
}
// Thiết kế hợp lệ khác bài mẫu cũng phải được điểm khá. 'a:client' là khối a, 'ab' là mũi tên a sang b.
const alt = (id, ns, es) => grade(PROBLEMS.find(p => p.id === id), { n: ns.split(' ').map(s => [...s.split(':'), 0, 0, s]), e: es.split(' ').map(s => [...s]) }).score;
for (const [id, name, ns, es] of [
  ['rate-limiter', 'middleware sau load balancer', 'a:client b:lb s:svc r:cache d:sql m:mon', 'ab bs sr sd sm'],
  ['goi-y', 'trie trong RAM của service', 'a:client c:cdn b:lb s:svc q:queue w:worker f:blob', 'ac cb bs sq qw wf sf'],
  ['ban-ve', 'phòng chờ và UPDATE có điều kiện', 'a:client b:gw s:svc d:sql e:ext', 'ab bs sd se'],
  ['chat', 'SQL chia shard', 'a:client b:lb w:ws s:svc r:cache d:sql q:queue e:ext', 'ab bw ws wr sd sq qw se'],
  ['chat', 'gọi thẳng giữa các máy', 'a:client b:lb w:ws s:svc r:cache d:nosql e:ext', 'ab bw ws wr sr sd se'],
  ['thanh-toan', 'saga có điều phối, không queue', 'a:client b:gw s:svc d:sql w:worker e:ext', 'ab bs sd dw we'],
  ['thong-bao', 'dịch vụ nội bộ gọi thẳng', 's:svc q:queue w:worker e:ext d:sql', 'sq qw we sd'],
]) assert(alt(id, ns, es) >= 75, `${id}, ${name}: ${alt(id, ns, es)}`);
for (const id of ['rut-gon-link', 'bang-tin', 'xem-video', 'thong-bao']) {
  const p = PROBLEMS.find(p => p.id === id), s = sampleBoard(p), n = s.n.filter(x => x[1] !== 'sql' && x[1] !== 'nosql'), ids = new Set(n.map(x => x[0]));
  assert(grade(p, { n, e: s.e.filter(e => e.every(x => ids.has(x))) }).items.some(i => !i.ok && i.label === tr('Có database')), id + ' thiếu database mà không báo');
}
const p = PROBLEMS[0], direct = grade(p, { n: [['a', 'client', 0, 0, 'x'], ['b', 'sql', 0, 0, 'y']], e: [['a', 'b']] });
assert(direct.warn.some(w => /nối thẳng|straight|direct/i.test(w.t)));
console.log('ok: 12 bài mẫu đạt 100, bảng trống 0');
// Các bảng từng bị chấm sai: đảo WebSocket không ai nối tới, hình sao quanh load balancer, worker vẽ bằng khối Service.
{
  const P = id => PROBLEMS.find(p => p.id === id), B = (n, e) => ({ n: n.split(' ').map((k, i) => ['n' + i, k.split(':')[0], 0, 0, k.split(':')[1] || k]), e: e.split(' ').map(x => x.split('>').map(i => 'n' + i)) });
  const miss = (id, b) => grade(P(id), b).items.filter(i => !i.ok).map(i => i.label);
  assert.ok(grade(P('chat'), B('client lb svc nosql ws cache queue ext', '0>1 1>2 2>3 4>5 4>6 6>7')).score < 95, 'WebSocket đứng riêng vẫn được trọn điểm');
  assert.ok(grade(P('bang-tin'), B('client lb svc cache sql queue worker', '0>1 1>2 1>3 1>4 1>5 1>6')).score < 70, 'hình sao quanh LB');
  assert.deepEqual(miss('web-crawler', B('queue svc:Downloader blob nosql', '0>1 1>2 1>3 1>0')).filter(t => /worker/i.test(t)), []);
}
console.log('ok chấm: ba bẫy cũ');
