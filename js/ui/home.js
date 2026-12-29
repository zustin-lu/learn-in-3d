// Bản đồ: tám hòn đảo là tám chương. Bấm một đảo để xem chương đó dạy gì, bảng bên phải mở theo.
import { html, useEffect, useRef, useState, Icon, cx, go, sfx, useStore } from './bits.js';
import { Frame, newKit } from './scene.js';
import { CHAPTERS, CONCEPTS } from '../concepts/index.js';
import { STEPS } from '../journey/steps.js';
import { makeNode } from '../world/models.js';
import { update } from '../store.js';

const SPOT = i => [(i < 4 ? i : 7 - i) * 5.4 - 8.1, i < 4 ? 2.9 : -2.9];
// [loại khối, x, z, cỡ] đặt trên mỗi đảo
const DECOR = [
  [['shop', 0, -.3, .92]],
  [['lb', -.95, .5, .8], ['server', .55, -.75, .85], ['server', 1.15, .75, .85]],
  [['db', .65, -.45, .95], ['cache', -.85, .55, .8]],
  [['cdn', -.75, -.45, 1.05], ['storage', .85, .55, .72]],
  [['queue', 0, .6, .72], ['worker', .2, -1, 1]],
  [['gateway', -.6, 0, .9], ['breaker', 1.05, .1, .8]],
  [['pay', -.15, -.5, .85], ['lock', 1.05, .95, .75]],
  [['cluster', -.4, -.5, .82], ['monitor', .8, .95, .75]],
];
const GOAL = ['Trang web, server, database: ba khối đầu tiên của mọi hệ thống.', 'Một máy không gánh nổi. Thêm máy, rồi chia khách đều ra.', 'Database chậm trước tiên. Tìm nhanh hơn, hỏi ít hơn, chia nhỏ ra.', 'Ảnh nặng để kho riêng, và để gần nhà khách.', 'Việc nặng cho vào hàng đợi, trả lời khách ngay.', 'Một phần hỏng thì phần còn lại vẫn phải sống.', 'Tiền và dữ liệu không được sai, kể cả khi máy chết giữa chừng.', 'Nhiều đội, nhiều nơi trên thế giới, một hệ thống.'];
const FIRST = CHAPTERS.map(c => STEPS.findIndex(s => s.ch === c.n)), COUNT = CHAPTERS.map(c => STEPS.filter(s => s.ch === c.n).length);

async function build(k, now, done, pick) {
  const C = k.C, marks = [], labels = [];
  for (let i = 0; i < 8; i++) {
    const [x, z] = SPOT(i), isl = k.build([[k.G.cyl(2.25, 2.4, .34, 56), i === now ? C.yellow : C.white, 0, .17, 0], [k.G.cyl(2.05, 2.05, .04, 56), done[i] >= 1 ? '#a9cbb2' : '#e2e2d0', 0, .35, 0]]);
    isl.position.set(x, 0, z);
    for (const [kind, dx, dz, s] of DECOR[i]) { const m = kind === 'shop' ? k.shop() : makeNode(k, { k: kind }); m.scale.setScalar(s); m.position.set(dx, .36, dz); isl.add(m); marks.push(m); }
    if (i % 2) { const t = k.tree(.8); t.position.set(-1.5, .36, -1); isl.add(t); }
    k.tap(isl, () => pick(i));
    labels.push(k.label(isl, `${i + 1}. ${CHAPTERS[i].name}`, { y: i ? 2.5 : 3, tone: i === now ? 'yel' : done[i] >= 1 ? 'good' : '', onTap: () => pick(i) }));
    if (i < 7) { const [u, w] = SPOT(i + 1), l = Math.hypot(u - x, w - z), a = [x + (u - x) / l * 2.4, .1, z + (w - z) / l * 2.4], b = [u - (u - x) / l * 2.4, .1, w - (w - z) / l * 2.4], p = k.path([a, b]); k.pipe(p, { color: done[i] >= 1 ? C.yellow : C.white, r: .09 }); if (i <= now) k.stream(p, { rate: 1.6, speed: 1.6, size: .13, color: C.yellow }); }
  }
  const [x, z] = SPOT(now), me = k.person(C.mint, { hat: 'cap', hatColor: C.red }); me.position.set(x - 1.2, .36, z + 1.35); me.rotation.y = .5;
  let next = 1; k.tick = (dt, t) => { if (t > next) { next = t + 2.6; k.hop(me, {}, .55, 520); } };
  Object.assign(k.fit, { center: [0, 1.1, 0], box: [20.4, 3, 10.4], az: -.2, pol: .8, tall: { az: -1.25, pol: .72 } });
  return i => { labels.forEach((l, j) => l.cls(j === i ? 'navy' : j === now ? 'yel' : done[j] >= 1 ? 'good' : '')); const g = marks.filter(m => m.parent === marks.find(q => q.parent.position.x === SPOT(i)[0] && q.parent.position.z === SPOT(i)[1]).parent); g.forEach((m, n) => k.hop(m, { y: .36 }, .5, 460, n * 90)); };
}

export function Home() {
  const s = useStore(), at = Math.min(s.j.s, STEPS.length - 1), now = STEPS[at].ch - 1;
  const done = CHAPTERS.map((_, i) => STEPS.filter((x, n) => x.ch === i + 1 && s.j.done[n]).length / COUNT[i]);
  const [open, setOpen] = useState(-1), show = useRef(null), list = useRef(null), begun = at > 0 || s.j.b > 0, due = Object.values(s.srs).filter(c => c.due <= Date.now()).length, tell = !due && CONCEPTS.find(c => s.seen[c.id] && !s.teach[c.id]);
  const pick = i => { sfx('pop'); setOpen(i); show.current?.(i); };
  useEffect(() => { let on = true, kit; newKit({ packets: 120 }).then(async k => { if (!on) return k.dispose(); kit = k; show.current = await build(k, now, done, pick); k.stage.show(k, true); }).catch(e => console.error(e)); return () => { on = false; kit?.dispose(); }; }, []);
  useEffect(() => { if (open >= 0) list.current?.children[open]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [open]);
  const enter = i => { if (i !== now) { const n = STEPS.findIndex((x, n) => x.ch === i + 1 && !s.j.done[n]); update(x => { x.j = { ...x.j, s: n < 0 ? FIRST[i] : n, b: 0 }; }); } go('hanh-trinh'); };
  return html`<${Frame} bottom=${html`<p class="note">Bấm một đảo để xem chương đó dạy gì.</p>`} cls="home">
    <div class="pbody"><div class="tab">
      <h1 class="ctitle">Dựng một hệ thống từ 10 tới 100 triệu khách</h1>
      <p class="gist">Bạn mở tiệm trà bán online. Khách đông dần, hệ thống hỏng dần, và mỗi lần hỏng bạn học một cách sửa.</p>
      ${due > 0 && html`<button class="opt due" onClick=${() => go('on-tap')}><span><b>${due} câu tới hạn ôn</b>, làm ngay kẻo quên</span><${Icon} n="next" /></button>`}
      ${tell && html`<button class="opt due na" onClick=${() => go(`kn-${tell.id}/day`)}><span><b>${tell.vi}:</b> kể lại cho bé Na nghe được không?</span><${Icon} n="next" /></button>`}
      <ol class="chaps" ref=${list}>${CHAPTERS.map((c, i) => { const cs = CONCEPTS.filter(x => x.ch === c.n); return html`<li key=${c.n} class=${cx(open === i && 'open', i === now && 'now')}>
        <button class="chap" aria-expanded=${open === i} onClick=${() => (open === i ? setOpen(-1) : pick(i))}><i class=${cx('no', done[i] >= 1 && 'ok')}>${done[i] >= 1 ? html`<${Icon} n="check" s=${17} />` : c.n}</i><span><b>${c.name}</b><small>${c.users}</small></span><em style=${`--p:${done[i]}`} role="img" aria-label=${`Xong ${Math.round(done[i] * 100)}%`}></em></button>
        ${open === i && html`<div class="cin"><p>${GOAL[i]}</p><div class="tags">${cs.map(x => html`<button key=${x.id} class=${cx('tag', s.seen[x.id] && 'ok')} onClick=${() => go('kn-' + x.id)}>${s.seen[x.id] && html`<${Icon} n="check" s=${14} />`}${x.vi}</button>`)}</div><button class="btn soft" onClick=${() => enter(i)}><${Icon} n="play" s=${17} />${i === now && begun ? 'Học tiếp chương này' : 'Vào chương ' + c.n}</button></div>`}</li>`; })}</ol>
    </div></div>
    <div class="pfoot"><button class=${cx('btn main wide', !begun && 'pulse')} onClick=${() => go('hanh-trinh')}><${Icon} n="play" />${begun ? html`<span class="cut">Học tiếp: ${STEPS[at].t}</span>` : 'Bắt đầu'}</button></div>
  </${Frame}>`;
}
