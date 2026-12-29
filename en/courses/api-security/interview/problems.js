// 12 đề phỏng vấn + hàm chấm. Mỗi đề một file trong ./problems.
import { KINDS } from './kinds.js';
import p0 from './problems/dat-tu.js';
import p1 from './problems/dang-nhap.js';
import p2 from './problems/quen-mat-khau.js';
import p3 from './problems/dang-nhap-google.js';
import p4 from './problems/thanh-toan.js';
import p5 from './problems/webhook.js';
import p6 from './problems/api-cong-khai.js';
import p7 from './problems/tai-file.js';
import p8 from './problems/chia-se.js';
import p9 from './problems/nhieu-cong-ty.js';
import p10 from './problems/noi-bo.js';
import p11 from './problems/app-cu.js';
export { KINDS };
export const PROBLEMS = [p0, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11];

// Bài mẫu → dữ liệu bảng trắng
/** tall: xoay dọc cho màn hình đứng, để chữ còn đọc được. */
export const sampleBoard = (p, tall) => ({ n: p.sample.n.map(([id, k, c, r, t]) => [id, k, tall ? r * 172 : c * 200, tall ? c * 112 : r * 118, t || KINDS[k].n]), e: p.sample.e.map(s => [s[0], s[1]]), p: [] });

const PASS = new Set(['gw']);
/** Chấm bảng vẽ theo rubric. Thuần: (đề, {n:[[id,kind,x,y,tên]], e:[[từ,tới]]}) → { score, items, warn }. */
export function grade(p, board) {
  const nodes = (board?.n || []).filter(n => n[1] !== 'note'), kind = new Map(nodes.map(n => [n[0], n[1]])), name = new Map(nodes.map(n => [n[0], n[4]]));
  const out = new Map(nodes.map(n => [n[0], []])), both = new Map(nodes.map(n => [n[0], []]));
  for (const [a, b] of board?.e || []) if (kind.has(a) && kind.has(b)) { out.get(a).push(b); both.get(a).push(b); both.get(b).push(a); }
  const of = ks => nodes.filter(n => ks.includes(n[1])).map(n => n[0]);
  const reach = (from, next, through) => { const seen = new Set(from), q = [...from], hit = new Set(); while (q.length) for (const y of next.get(q.pop())) { hit.add(y); if (!seen.has(y) && (!through || through.has(kind.get(y)))) { seen.add(y); q.push(y); } } return hit; };
  const test = r => {
    if (r.k) return of(r.k).length > 0 || !!r.alt && nodes.some(n => r.alt.test(n[4]));
    if (r.a) { const A = of(r.a), B = of(r.b), f = reach(A, out, PASS), g = reach(B, out, PASS); return B.some(id => f.has(id)) || A.some(id => g.has(id)); } // cùng treo dưới một gateway không tính là nối nhau
    let cur = of(r.flow[0]);
    for (const g of r.flow.slice(1)) { const hit = reach(cur, out); cur = of(g).filter(id => hit.has(id)); }
    return cur.length > 0;
  };
  const items = p.rubric.map(r => ({ ...r, ok: test(r) })), all = items.reduce((s, r) => s + r.w, 0), got = items.reduce((s, r) => s + (r.ok ? r.w : 0), 0);
  const warn = [];
  for (const [a, b] of board?.e || []) { const x = kind.get(a), y = kind.get(b), o = x === 'client' ? y : y === 'client' ? x : null; if (['sql', 'cache', 'queue', 'vault'].includes(o)) warn.push({ t: `Users are wired straight into ${KINDS[o].n}. Who checks their permissions?`, pts: 8 }); }
  for (const k in p.waste) if (p.waste[k] && of([k]).length) warn.push({ t: `${KINDS[k].n} looks unnecessary: ${p.waste[k]}`, pts: 4 });
  for (const n of nodes) if (n[1] !== 'mon' && nodes.length > 1 && !both.get(n[0]).length) warn.push({ t: `The “${name.get(n[0])}” block isn't connected to anything.`, pts: 3 });
  for (const id of of(['queue'])) if (both.get(id).length === 1) warn.push({ t: `Queue “${name.get(id)}” has only one end. It needs someone putting in and someone taking out.`, pts: 4 });
  const minus = Math.min(20, warn.reduce((s, w) => s + w.pts, 0));
  return { score: Math.max(0, Math.round(100 * got / all) - (got ? minus : 0)), items, warn };
}
