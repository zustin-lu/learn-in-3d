// Bản đồ: tám hòn đảo là tám chương. Bấm một đảo để xem chương đó dạy gì, bảng bên phải mở theo.
import { html, useEffect, useRef, useState, Icon, asset, cx, go, sfx, useStore } from './bits.js';
import { Frame, newKit } from './scene.js';
import { CHAPTERS, CONCEPTS } from 'course/concepts/index.js';
import { STEPS } from 'course/journey/steps.js';
import { makeNode } from 'course/world/models.js';
import { DECOR, GOAL, flair } from 'course/home.js';
import { VIDEO } from 'course/video.js';
import { course } from 'course/course.js';
import { update } from '../store.js';

const SPOT = i => [(i < 4 ? i : 7 - i) * 5.4 - 8.1, i < 4 ? 2.9 : -2.9];
const FIRST = CHAPTERS.map(c => STEPS.findIndex(s => s.ch === c.n)), COUNT = CHAPTERS.map(c => STEPS.filter(s => s.ch === c.n).length);

async function build(k, now, done, pick) {
  // Màn hẹp: chỉ đảo đang học và đảo vừa bấm hiện tên, còn lại hiện số cho khỏi che nhau (tên có đủ ở danh sách dưới)
  const name = (i, full) => (full || innerWidth >= 600 ? `${i + 1}. ${CHAPTERS[i].name}` : `${i + 1}`);
  const C = k.C, marks = [], labels = [], gates = [];
  for (let i = 0; i < 8; i++) {
    const [x, z] = SPOT(i), isl = k.build([[k.G.cyl(2.25, 2.4, .34, 56), i === now ? C.yellow : C.white, 0, .17, 0], [k.G.cyl(2.05, 2.05, .04, 56), done[i] >= 1 ? '#a9cbb2' : '#d3dcc8', 0, .35, 0]]);
    isl.position.set(x, 0, z);
    for (const [kind, dx, dz, s, col] of DECOR[i]) { const m = kind === 'shop' ? k.shop() : makeNode(k, { k: kind, col }); m.scale.setScalar(s); m.position.set(dx, .36, dz); isl.add(m); marks.push(m); gates[i] ||= m; }
    if (i % 2) { const t = k.tree(.8); t.position.set(-1.5, .36, -1); isl.add(t); }
    k.tap(isl, () => pick(i));
    labels.push(k.label(isl, name(i, i === now), { y: 2.9, tone: i === now ? 'yel' : done[i] >= 1 ? 'good' : '', onTap: () => pick(i) })); labels[i].el.ariaLabel = name(i, true);
    if (i < 7) { const [u, w] = SPOT(i + 1), l = Math.hypot(u - x, w - z), a = [x + (u - x) / l * 2.4, .1, z + (w - z) / l * 2.4], b = [u - (u - x) / l * 2.4, .1, w - (w - z) / l * 2.4], p = k.path([a, b]); k.pipe(p, { color: done[i] >= 1 ? C.yellow : C.white, r: .09 }); if (i <= now) k.stream(p, { rate: 1.6, speed: 1.6, size: .13, color: C.yellow }); }
  }
  const [x, z] = SPOT(now), me = k.person(C.mint, { hat: 'cap', hatColor: C.red }); me.position.set(x - 1.2, .36, z + 1.35); me.rotation.y = .5;
  const extra = flair?.(k, SPOT, gates); let next = 1;
  k.tick = (dt, t) => { if (t > next) { next = t + 2.6; k.hop(me, {}, .55, 520); } extra?.(dt, t); };
  Object.assign(k.fit, { center: [0, 1.1, 0], box: [20.4, 3, 10.4], az: -.2, pol: .8, tall: { az: -1.25, pol: .72 } });
  return i => { labels.forEach((l, j) => l.text(name(j, j === i || j === now)).cls(j === i ? 'navy' : j === now ? 'yel' : done[j] >= 1 ? 'good' : '')); const g = marks.filter(m => m.parent === marks.find(q => q.parent.position.x === SPOT(i)[0] && q.parent.position.z === SPOT(i)[1]).parent); g.forEach((m, n) => k.hop(m, { y: .36 }, .5, 460, n * 90)); };
}

export function Home() {
  const s = useStore(), at = Math.min(s.j.s, STEPS.length - 1), now = STEPS[at].ch - 1;
  const done = CHAPTERS.map((_, i) => STEPS.filter((x, n) => x.ch === i + 1 && s.j.done[n]).length / COUNT[i]);
  const [open, setOpen] = useState(-1), show = useRef(null), list = useRef(null), begun = at > 0 || s.j.b > 0, due = Object.values(s.srs).filter(c => c.due <= Date.now()).length, tell = !due && CONCEPTS.find(c => s.seen[c.id] && !s.teach[c.id]);
  const pick = i => { sfx('pop'); setOpen(i); show.current?.(i); };
  useEffect(() => { let on = true, kit; newKit({ packets: 120 }).then(async k => { if (!on) return k.dispose(); kit = k; show.current = await build(k, now, done, pick); k.stage.show(k, true); }).catch(e => console.error(e)); return () => { on = false; kit?.dispose(); }; }, []);
  useEffect(() => { if (open >= 0) list.current?.children[open]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [open]);
  const enter = i => { if (i !== now) { const n = STEPS.findIndex((x, n) => x.ch === i + 1 && !s.j.done[n]); update(x => { x.j = { ...x.j, s: n < 0 ? FIRST[i] : n, b: 0 }; }); } go('journey'); };
  return html`<${Frame} bottom=${html`<p class="note">Tap an island to see what that chapter teaches.</p>`} cls="home">
    <div class="pbody"><div class="tab">
      <h1 class="ctitle">${course.head}</h1>
      <p class="gist">${course.gist}</p>
      ${due > 0 && html`<button class="opt due" onClick=${() => go('review')}><span><b>${due} questions due for review</b>, do them before they fade</span><${Icon} n="next" /></button>`}
      ${tell && html`<button class="opt due na" onClick=${() => go(`c-${tell.id}/teach`)}><span><b>${tell.vi}:</b> can you explain it to Na, age 7?</span><${Icon} n="next" /></button>`}
      ${VIDEO && html`<button class="vid" onClick=${() => go('video')}><img src=${asset(`video/${document.documentElement.lang}/poster.webp`)} alt="" width="160" height="90" loading="lazy" /><span><b>Watch the whole journey in ${Math.round(VIDEO.sec / 60)} minutes</b><small>Watch it first for the big picture, or after learning to recap</small></span><${Icon} n="film" /></button>`}
      <ol class="chaps" ref=${list}>${CHAPTERS.map((c, i) => { const cs = CONCEPTS.filter(x => x.ch === c.n); return html`<li key=${c.n} class=${cx(open === i && 'open', i === now && 'now')}>
        <button class="chap" aria-expanded=${open === i} onClick=${() => (open === i ? setOpen(-1) : pick(i))}><i class=${cx('no', done[i] >= 1 && 'ok')}>${done[i] >= 1 ? html`<${Icon} n="check" s=${17} />` : c.n}</i><span><b>${c.name}</b><small>${c.users}</small></span><em style=${`--p:${done[i]}`} role="img" aria-label=${`${Math.round(done[i] * 100)}% done`}></em></button>
        ${open === i && html`<div class="cin"><p>${GOAL[i]}</p><div class="tags">${cs.map(x => html`<button key=${x.id} class=${cx('tag', s.seen[x.id] && 'ok')} onClick=${() => go('c-' + x.id)}>${s.seen[x.id] && html`<${Icon} n="check" s=${14} />`}${x.vi}</button>`)}</div><div class="row"><button class="btn soft" onClick=${() => enter(i)}><${Icon} n="play" s=${17} />${i === now && begun ? 'Continue this chapter' : 'Start chapter ' + c.n}</button>${VIDEO?.at[i] != null && html`<button class="btn ghost" onClick=${() => go('video/' + (i + 1))}><${Icon} n="film" s=${18} />Watch this part</button>`}</div></div>`}</li>`; })}</ol>
    </div></div>
    <div class="pfoot"><button class=${cx('btn main wide', !begun && 'pulse')} onClick=${() => go('journey')}><${Icon} n="play" />${begun ? html`<span class="cut">Continue: ${STEPS[at].t}</span>` : 'Start'}</button></div>
  </${Frame}>`;
}
