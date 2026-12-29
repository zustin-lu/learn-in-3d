// Trang đầu: chọn khóa. Mỗi khóa là một hòn đảo, cùng khung với bên trong khóa học.
import { html, render, useEffect, useRef, useState, Icon, cx, sfx, useStore } from './ui/bits.js';
import { Frame, newKit } from './ui/scene.js';
import { Lang, Other, Settings } from './ui/top.js';
import { streak } from './store.js';
import { COURSES } from '../courses/list.js';

const read = c => { try { const o = JSON.parse(localStorage.getItem(c.key)) || {}, done = Object.keys(o.j?.done || {}).filter(k => /^\d+$/.test(k)).length; return { t: o.t || 0, pct: Math.min(1, done / c.steps), begun: done > 0 || o.j?.s > 0 || o.j?.b > 0 || Object.keys(o.seen || {}).length > 0, days: o.days || [], due: Object.values(o.srs || {}).filter(x => x.due <= Date.now()).length }; } catch { return { t: 0, pct: 0, begun: false, days: [], due: 0 }; } };
const SPOT = COURSES.map((_, i) => { const n = COURSES.length, a = n === 1 ? 0 : i - (n - 1) / 2; return [a * 7.2, Math.abs(a) * -1.4 + .8]; });

async function build(k, now, pick) {
  const C = k.C, isles = await Promise.all(COURSES.map(c => import(`../courses/${c.id}/island.js`))), labels = [], bits = [];
  COURSES.forEach((c, i) => {
    const [x, z] = SPOT[i], isl = k.build([[k.G.cyl(3, 3.2, .42, 64), i === now ? C.yellow : C.white, 0, .21, 0], [k.G.cyl(2.76, 2.76, .05, 64), '#d3dcc8', 0, .44, 0]]);
    isl.position.set(x, 0, z); const g = k.group(...isles[i].island(k)); g.position.y = .46; isl.add(g); bits[i] = [...g.children]; bits[i].forEach(m => { m.userData.y0 = m.position.y; });
    k.tap(isl, () => pick(i)); labels.push(k.label(isl, c.name, { y: 3.9, tone: i === now ? 'yel' : '', onTap: () => pick(i) }));
  });
  for (let i = 0; i + 1 < COURSES.length; i++) { const [x, z] = SPOT[i], [u, w] = SPOT[i + 1], l = Math.hypot(u - x, w - z), dx = (u - x) / l * 3.2, dz = (w - z) / l * 3.2, p = k.path([[x + dx, .12, z + dz], [u - dx, .12, w - dz]]); k.pipe(p, { color: C.white, r: .1 }); k.stream(p, { rate: 1.4, speed: 1.6, size: .14, color: C.yellow }); }
  const w = COURSES.length * 7.2; Object.assign(k.fit, { center: [0, 1.3, -.4], box: [w, 4, 7.4], az: -.16, pol: .92, tall: { az: -.9, pol: .8 } });
  return i => { labels.forEach((l, j) => l.cls(j === i ? 'navy' : j === now ? 'yel' : '')); bits[i].forEach((m, n) => k.hop(m, { y: m.userData.y0 }, .5, 460, n * 80)); };
}

function Pick() {
  const s = useStore(), [st] = useState(() => COURSES.map(read)), last = st.reduce((b, x, i) => (x.begun && (b < 0 || x.t > st[b].t) ? i : b), -1), now = Math.max(0, last), [open, setOpen] = useState(now), [menu, setMenu] = useState(false), show = useRef(null);
  const days = streak([...new Set(st.flatMap(x => x.days))]), pick = i => { sfx('pop'); setOpen(i); show.current?.(i); }, c = COURSES[open], href = x => `${x.id}/`;
  useEffect(() => { let on = true, kit; newKit({ packets: 60 }).then(async k => { if (!on) return k.dispose(); kit = k; show.current = await build(k, now, pick); k.stage.show(k, true); }).catch(e => console.error(e)); return () => { on = false; kit?.dispose(); }; }, []);
  useEffect(() => { if (!menu) return; const f = e => { if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('.me')) setMenu(false); }; addEventListener('keydown', f); addEventListener('pointerdown', f); return () => { removeEventListener('keydown', f); removeEventListener('pointerdown', f); }; }, [menu]);
  return html`<header class="top"><span class="brand"><${Icon} n="map" s=${22} />Systems Workshop</span><${Lang} /><div class="me"><button class="lvl" onClick=${() => setMenu(!menu)} aria-expanded=${menu} aria-label=${`${days > 0 ? `${days}-day streak. ` : ''}Open settings`}>${days > 0 && html`<span class="fire"><${Icon} n="fire" s=${17} />${days}</span>`}<${Icon} n="gear" s=${22} /></button>${menu && html`<div class="menu"><${Settings} s=${s} /></div>`}</div></header><${Other} />
    <${Frame} bottom=${html`<p class="note">Tap an island to see what that course teaches.</p>`} cls="home pick">
      <div class="pbody"><div class="tab"><h1 class="ctitle">What do you want to build today?</h1><p class="gist">Every course is a story: something breaks, you pick a fix, and you see what happens on a 3D model.</p>
        <ol class="chaps">${COURSES.map((x, i) => html`<li key=${x.id} class=${cx(open === i && 'open', i === last && 'now')}>
          <button class="chap" aria-expanded=${open === i} onClick=${() => pick(i)}><i class=${cx('no', st[i].pct >= 1 && 'ok')}>${st[i].pct >= 1 ? html`<${Icon} n="check" s=${17} />` : i + 1}</i><span><b>${x.name}</b><small>${st[i].begun ? `${Math.round(st[i].pct * 100)}% done${st[i].due ? `, ${st[i].due} to review` : ''}` : `${x.concepts} concepts${x.min ? `, ${x.min}-minute video` : ''}`}</small></span><em style=${`--p:${st[i].pct}`} role="img" aria-label=${`${Math.round(st[i].pct * 100)}% done`}></em></button>
          ${open === i && html`<div class="cin"><p>${x.gist}</p><div class="tags">${x.learn.map(t => html`<span class="tag" key=${t}>${t}</span>`)}</div>${x.min && html`<a class="btn ghost" href=${href(x) + '#video'}><${Icon} n="film" s=${18} />Watch the video first</a>`}</div>`}</li>`)}</ol>
        ${last < 0 && COURSES.length > 1 && html`<p class="hint">Not sure where to start? Go from top to bottom: the first course gives you the big picture, the next two go deeper.</p>`}</div></div>
      <div class="pfoot"><a class=${cx('btn main wide', last < 0 && 'pulse')} href=${href(c)}><${Icon} n="play" /><span class="cut">${st[open].begun ? `Continue ${c.name}` : `Start ${c.name}`}</span></a></div></${Frame}>`;
}
document.getElementById('app').textContent = '';
render(html`<${Pick} />`, document.getElementById('app'));
