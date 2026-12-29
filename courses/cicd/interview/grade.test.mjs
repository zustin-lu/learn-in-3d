// node js/interview/grade.test.mjs
import assert from 'node:assert/strict';
import { tr } from '../../../tools/tr.mjs';
import { PROBLEMS, KINDS, grade, load, sampleBoard } from './problems.js';
import { byId } from '../concepts/index.js';

assert.equal(PROBLEMS.length, 12); assert.equal(new Set(PROBLEMS.map(p => p.id)).size, 12);
for (const k in KINDS) assert(k === 'note' || byId[KINDS[k].ref], `khối ${k} trỏ tới khái niệm lạ`);
for (const p of PROBLEMS) {
  const s = sampleBoard(p), r = grade(p, s);
  assert.deepEqual(r.warn, [], p.id); assert.equal(r.score, 100, `${p.id}: ${r.items.filter(i => !i.ok).map(i => i.label)}`);
  assert.equal(grade(p, { n: [], e: [] }).score, 0, p.id); assert.equal(grade(p, null).score, 0, p.id);
  const ids = new Set(s.n.map(n => n[0])); assert.equal(ids.size, s.n.length, p.id); for (const [a, b] of s.e) assert(ids.has(a) && ids.has(b), `${p.id} ${a}${b}`);
  for (const n of s.n) assert(KINDS[n[1]] && n[4].length <= 28, `${p.id} ${n[4]}`);
  assert.equal(p.ask.filter(a => a[1]).length, 4, p.id); assert.equal(p.ask.length, 7, p.id);
  for (const q of [p.est.quiz, p.ruleQuiz]) assert(q.a.length === 3 && q.a[q.ok] && q.why, p.id);
  assert(p.line.every(x => x.length === 3) && p.rules.every(x => x.length === 2) && p.walk.length === 3 && p.deep.length >= 3, p.id);
  for (const i of p.rubric) assert(byId[i.ref], `${p.id}: ${i.ref}`); assert.equal(new Set(p.rubric.map(i => i.label)).size, p.rubric.length, p.id + ' trùng tên mục chấm');
  for (const w of Object.keys(p.waste)) assert(KINDS[w] && !s.n.some(n => n[1] === w) && !p.rubric.some(i => [i.k, i.same, i.fan, i.mid].flat().includes(w)), `${p.id} ${w} vừa cần vừa thừa`);
  assert(grade(p, { n: s.n, e: [] }).score < 80, p.id + ' không nối gì mà điểm cao');
  assert(grade(p, { n: s.n, e: s.e.map(([a, b]) => [b, a]) }).score < 100, p.id + ' ngược mũi tên vẫn đủ điểm');
  // Câu đoán hàng chỉ công bằng khi kết quả không nằm sát ranh giới hai hàng.
  const { minutes } = load(p.est.devs, p.est.push, p.est.min, p.est.have), m = minutes / 10 ** Math.floor(Math.log10(minutes)); assert(m >= 1.4 && m <= 8, `${p.id}: ${minutes} phút`);
}
// Số trong lời giải phải khớp với phép tính trên màn hình.
const L = id => { const e = PROBLEMS.find(p => p.id === id).est; return load(e.devs, e.push, e.min, e.have); };
assert.deepEqual(load(8, 5, 6, 1), { runs: 40, minutes: 240, peak: 10, work: 60, need: 1, wait: 0, busy: 1 });
assert.equal(L('web-3-nguoi').minutes, 72); assert.equal(L('app-di-dong').need, 7); assert.equal(Math.round(L('rut-45-phut').wait / 2), 9); assert.equal(L('ngan-hang').wait, 52.5);
assert.equal(L('monorepo').need, 320); assert.equal(load(120, 4, 12, 60).need, 24); assert.equal(load(40, 4, 17, 10).need - L('lo-chia-khoa').need, 2); assert.equal(L('nen-tang-300').need, 75); assert.equal(Math.ceil(L('nen-tang-300').minutes / 1440), 13);

// Thiết kế hợp lệ khác bài mẫu cũng phải được điểm khá. 'a:dev' là khối a, 'ab' là mũi tên a sang b, 'c:ci:Build, test' là khối đã đổi tên.
const P = id => PROBLEMS.find(p => p.id === id), B = (ns, es) => ({ n: ns.split(' | ').map(s => { const [i, k, t] = s.split(':'); return [i, k, 0, 0, t || KINDS[k].n]; }), e: es.split(' ').map(s => [...s]) });
const miss = (id, b) => grade(P(id), b).items.filter(i => !i.ok).map(i => i.label), BOX = tr('Nơi nào cũng chạy đúng một bản'), TEST = tr('Test đứng trước khách');
for (const [id, name, ns, es] of [
  ['web-3-nguoi', 'đường thẳng, test nằm giữa', 'a:dev | r:gate | c:ci | t:test | g:registry | d:deploy | p:prod | v:vault', 'ar rc ct tg gd dp vd'],
  ['web-3-nguoi', 'CI ở giữa, test treo bên', 'a:dev | b:repo | r:gate | c:ci | t:test | g:registry | d:deploy | p:prod | v:vault', 'ar rb bc ct cg gd dp vc'],
  ['web-3-nguoi', 'một khối CI ghi “Build, test”', 'a:dev | r:gate | c:ci:Build, test | g:registry | d:deploy | p:prod | v:vault', 'ar rc cg gd dp vd'],
  ['web-3-nguoi', 'CI ra lệnh deploy, deploy lấy bản từ kho', 'a:dev | r:gate | c:ci | t:test | g:registry | d:deploy | p:prod | v:vault', 'ar rc ct cg cd gd dp vd'],
  ['gitops-60-cum', 'robot vẽ mũi tên đi lấy về', 'a:dev | r:gate | c:ci | t:test | g:registry | f:repo:Cấu hình · Config | b:bot | k:canary | p:prod | m:mon | x:approve', 'ar rc ct cg cf bf bg bk bp pm xf'],
  ['ngan-hang', 'người duyệt đứng cạnh bước deploy', 'a:dev | r:gate | c:ci | t:test | q:scan | g:registry | s:staging | x:approve | d:deploy | p:prod | l:log | v:vault | m:mon', 'ar rc ct cq cg gs gd xd dp dl vd pm'],
  ['khong-dong-cua', 'CI chạy migration', 'a:dev | r:gate | c:ci | t:test | g:registry | s:staging | d:deploy | p:prod | l:lb | b:db | m:mon', 'ar rc ct cg cb gs sd dp lp pm md'],
  ['nen-tang-300', 'bước deploy chung thay cho robot', 'a:dev | r:gate | c:ci:Mẫu CI chung · Shared CI template | t:test | q:scan | n:runner | g:registry | s:staging | d:deploy | p:prod | i:iac | v:vault | m:mon', 'ar rc ct cq cn cg gs gd dp ip vd pm mc'],
]) { const g = grade(P(id), B(ns, es)); assert(g.score >= 90, `${id}, ${name}: ${g.score} ${miss(id, B(ns, es))} ${g.warn.map(w => w.t)}`); }

// Bẫy: hình trông đủ khối nhưng dây chuyền hở.
const plus = (id, ...es) => { const s = sampleBoard(P(id)); return { ...s, e: [...s.e, ...es.map(x => [...x])] }; }, only = (id, drop) => { const s = sampleBoard(P(id)), n = s.n.filter(x => x[1] !== drop), ids = new Set(n.map(x => x[0])); return { n, e: s.e.filter(e => e.every(x => ids.has(x))) }; };
for (const p of PROBLEMS) if (p.rubric.some(i => i.mid === 'test')) assert(miss(p.id, only(p.id, 'test')).length, p.id + ' bỏ hết test mà không báo');
{
  const g = grade(P('web-3-nguoi'), plus('web-3-nguoi', 'ai')); assert(g.warn.some(w => /nối thẳng|straight|direct/i.test(w.t))); // đường tắt từ laptop lên server
  assert.deepEqual(g.items.filter(i => !i.ok).map(i => i.label), [TEST, BOX]); assert(g.score < 75, `đường tắt vẫn ${g.score} điểm`);
}
assert(miss('ngan-hang', plus('ngan-hang', 'gp')).includes(tr('Người duyệt đứng trước máy thật'))); // kho nối thẳng máy thật, né người duyệt
assert(miss('khong-dong-cua', B('a:dev | r:gate | c:ci | t:test | g:registry | s:staging | p:prod', 'ar rc ct cg cs cp')).includes(BOX)); // hình sao quanh CI: mỗi nơi build lại một lần
assert(miss('web-3-nguoi', B('a:dev | b:repo | c:ci | g:registry | d:deploy | p:prod | t:test', 'ab bc cg gd dp pt')).includes(TEST)); // test sau khi khách đã dùng
assert(miss('canary-tu-lui', B('a:dev | r:gate | c:ci | t:test | g:registry | d:deploy | k:canary | p:prod | l:lb | m:mon', 'ar rc ct cg gd dk dp lk lp pm md')).includes(tr('Đo riêng nhóm canary'))); // chỉ đo cả trang
assert(miss('canary-tu-lui', B('a:dev | c:ci | g:registry | d:deploy | p:prod | m:mon', 'ac cg gd dp dm')).includes(tr('Có đường lùi'))); // theo dõi chỉ nhận, không gọi lùi
assert(miss('rut-45-phut', B('a:dev | r:gate | c:ci | b:build | t:test | u:test | w:test', 'ar rc cb bt tu uw')).includes(tr('Các nhóm test chạy cùng lúc'))); // test nối đuôi
assert(grade(P('web-3-nguoi'), B('a:dev | b:repo | v:vault', 'ab vb')).warn.some(w => /không được nằm trong Git|Git/.test(w.t))); // chìa khóa trong kho code
console.log('ok: 12 bài mẫu đạt 100, bảng trống 0, 8 cách vẽ khác được công nhận, các bẫy đều lộ');
