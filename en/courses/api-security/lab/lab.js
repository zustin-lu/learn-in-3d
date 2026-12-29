import { html, useState, useEffect, useRef, Icon, cx, sfx, useStore } from 'app/ui/bits.js';
import { Frame, newKit, useStats, useNote } from 'app/ui/scene.js';
import { award, update } from 'app/store.js';
import { simulate, trouble, hint, reached, won, doorOf, START, MIX, GATES, DOOR, INSIDE, GOOD, BAD, QUOTA, MISSIONS, missionCfg } from './sim.js';
import { byId } from '../concepts/index.js';

const num = n => Math.round(n).toLocaleString('en'), ms = v => v >= 5000 ? '≥ 5 s' : Math.round(v) + ' ms', pct = v => Math.round(v * 100) + '%', crowdBy = v => Math.abs(v - 1) < .05 ? 'as usual' : v > 1 ? `${v.toLocaleString('en', { maximumFractionDigits: v < 3 ? 1 : 0 })}x as many` : `only ${Math.round(v * 100)}% left`;
const SHORT = { limip: 'Count by IP', limacc: 'Count by account', waf: 'Odd-text filter' }, short = g => SHORT[g] || GATES[g].name;

// Sơ đồ 3D suy ra từ cấu hình + kết quả mô phỏng: khách và kẻ xấu bên trái, dãy chốt ở giữa, API và kho bên phải.
function topo(c, r, small) {
  const nodes = {}, links = [], w = c.w, row = [...(c.on.https ? ['https'] : []), ...doorOf(c)], many = row.length > (small ? 2 : 4), rate = x => x < .5 ? 0 : Math.min(9, Math.log10(x + 1) * 1.8);
  const add = (id, k, x, z, o = {}) => { nodes[id] = { k, x, z, ...o }; return id; };
  // good, bad: lượt mỗi phút trên đoạn đường · cutG, cutB: phần vỡ ở cuối đoạn
  const link = (a, b, good, bad, o = {}) => links.push([a, b, { rate: rate(good), red: rate(bad), bad: !good && bad > 0, off: !good && !bad, ...o }]);
  const slip = id => r.bad[id]?.slip || 0, first = r.path[0], office = (w.office || 0) * 4, B = id => r.flow[id] || 0;

  // Người gửi phiếu
  const src = [w.office && 'office', B('peek') && (slip('peek') || w.peek >= 50 && row.length < 5) && 'peek', 'users', B('forged') && 'evil', first.bad - B('forged') > 0 && 'attacker'].filter(Boolean), z0 = i => (i - (src.length - 1) / 2) * 2.7;
  src.forEach((id, i) => add(id, { office: 'users', users: 'users', evil: 'evil', attacker: 'attacker', peek: 'attacker' }[id], -8 + (id === 'evil' ? -.6 : 0), z0(i), { office: { n: 9, name: `Office: ${w.office} people, 1 IP` }, users: { n: 5, name: `Customers: ${num(Object.keys(GOOD).reduce((s, g) => s + (g === 'office' ? 0 : w[g] || 0), 0))}` }, evil: { name: 'Strange page' }, attacker: { name: `Bad guys: ${num(first.bad - B('forged'))} calls` }, peek: { name: slip('peek') ? `Slips read: ${slip('peek')}` : 'Snoopers locked out', st: slip('peek') ? 'hot' : undefined } }[id]));

  // Dãy chốt: ít thì thẳng hàng, nhiều thì so le cho gọn
  const dx = many ? 1.8 : 3; let x = -8 + (many ? 3.4 : 3.6);
  row.forEach((g, i) => {
    const t = r.gate[g], blind = r.blind.includes(g), harm = blind || t.good > 15;
    add(g, GATES[g].k, x, many ? (i % 2 ? 1.6 : -1.6) : 0, { st: harm ? 'hot' : t.bad >= 1 ? 'good' : undefined, name: harm ? `${short(g)}: wrong blocks ${num(t.good)}` : t.bad >= 1 && g !== 'https' ? `${short(g)}: stops ${num(t.bad)}` : short(g) }); x += dx;
  });
  x += many ? .9 : 0;
  add('server', 'server', x, 0, { name: 'API', load: Math.min(9.99, r.load), st: r.load >= .9 ? 'hot' : undefined });
  const chain = [...row, 'server'];
  chain.forEach((id, i) => {
    const p = r.path[i], cut = { cutG: p.cutGood || 0, cutB: p.cutBad || 0, slow: id === 'server' && r.load >= 1 };
    if (i) return link(chain[i - 1], id, p.good, p.bad, cut);
    if (w.office) link('office', id, office, 0, cut);
    link('users', id, p.good - office, B('forged'), cut); if (nodes.evil) link('evil', 'users', 0, B('forged'), { oneway: true });
    if (nodes.attacker) link('attacker', id, 0, p.bad - B('forged'), cut);
  });
  if (nodes.peek) link('users', 'peek', 0, slip('peek'), { oneway: true });

  // Bên trong
  const end = r.path[r.path.length - 1], dbx = x + (c.on.param ? 5.4 : 3.6), weird = r.inside.weird, through = r.leak - slip('peek') - slip('inner'), leaks = slip('swap') >= slip('weird') ? [slip('swap'), 'lockers peeked'] : [slip('weird'), 'queries hijacked'];
  if (c.on.param) { add('param', 'param', x + 2.7, 0, weird >= 1 ? { st: 'good', name: `Templated: ${num(weird)} harmless` } : { name: short('param') }); link('server', 'param', end.good, weird + through, { cutB: weird / (weird + through || 1) }); }
  add('db', 'db', dbx, 0, leaks[0] ? { st: 'hot', name: `DB: ${num(leaks[0])} ${leaks[1]}` } : { name: 'Database' }); link(c.on.param ? 'param' : 'server', 'db', end.good, through);
  if (c.on.egress || w.inner) {
    const go = r.inside.inner; if (c.on.egress) { add('egress', 'egress', x, 3.4, go >= 1 ? { st: 'good', name: `${short('egress')}: stops ${num(go)}` } : { name: short('egress') }); link('server', 'egress', 40, go, { cutB: 1, oneway: true }); }
    if (w.inner) { add('inner', 'inner', x + 3.2, 3.4, slip('inner') ? { st: 'hot', name: `Back room: broken into ${num(slip('inner'))}x` } : { name: 'Back room' }); if (!c.on.egress) link('server', 'inner', 0, go, { oneway: true }); }
  }
  if (c.on.idem) { add('idem', 'idem', x, -3.4, w.twice ? { st: 'good', name: `Code book: ${w.twice} repeats merged` } : { name: short('idem') }); link('server', 'idem', end.good / 4, 0); }
  if (c.on.audit) { add('audit', 'audit', x + 3.2, -3.4, { name: short('audit') }); link('server', 'audit', end.good / 4, 0, { oneway: true }); }
  // Nhiều khối: chỉ ghi nhãn cho khối có chuyện (máy tính: cả khối đang chặn được, ghi gọn), bấm vào khối nào cũng có giải thích
  if (Object.keys(nodes).length > (small ? 6 : 11)) for (const id in nodes) { const n = nodes[id]; if (n.st !== 'hot' && !['users', 'attacker', 'office', 'server'].slice(0, small ? 2 : 4).includes(id) && (small || n.st !== 'good' || id === 'https')) n.label = false; else if (n.st === 'good' || n.st === 'hot' && small && Object.keys(nodes).length > 11) n.name = n.name.split(': ').pop(); }
  return { nodes, links };
}
const keyOf = t => Object.entries(t.nodes).map(([id, n]) => [id, n.k, n.x, n.z, n.n]).join('|') + t.links.map(l => l[0] + l[1]).join();

// Thêm làn gói đỏ chạy song song với làn khách, và cho gói vỡ ở chốt chặn nó.
function lanes(w, t, C) {
  for (const [a, b] of t.links) {
    const l = w.links.get(a + '>' + b); if (!l) continue;
    if (!l.streams[2]) {
      const pop = (p, color) => { if (Math.random() < p) w.k.puff(l.p1, { n: 3, color, up: 1.8, spread: 1.5, size: .11, life: 1, g: 5 }); };
      l.streams.push(w.k.stream(l.path, { color: C.red, speed: 4.4, size: .15, end: () => pop(l.o.cutB, C.red) })); l.streams[0].end = () => pop(l.o.cutG, C.yellow);
    }
    const s = l.streams[2]; s.rate = l.o.red || 0; s.speed = l.o.slow ? 1.1 : 4.4; s.off = l.o.rate ? l.off.map(v => v * 2.4) : [0, 0, 0];
  }
}
// Kéo thanh trượt không dựng lại cảnh: chỉ đổi nhãn, màu và nhịp gói tại chỗ.
function refresh(w, t) {
  for (const id in t.nodes) {
    const n = w.nodes.get(id), d = t.nodes[id], o = n.d;
    if (o.st !== d.st) w.k.state(n.g, d.st || null);
    n.d = d; if (o.st !== d.st || o.name !== d.name || o.label !== d.label || Math.round((o.load || 0) * 100) !== Math.round((d.load || 0) * 100)) w.dress(id, n);
  }
  for (const [a, b, o] of t.links) { const l = w.links.get(a + '>' + b); l.o = o; w.flow(l, t.nodes[a], t.nodes[b]); }
  w.lanes();
}

const TABS = [['chot', 'Checks'], ['dot', 'Traffic'], ['nv', 'Missions']], GOAL = [['leak', g => `leaks ≤ ${g.leak}`], ['hurt', g => `upset ≤ ${g.hurt}`], ['ms', g => `delay ≤ ${g.ms} ms`], ['days', g => `work days ≤ ${g.days}`]];
// Ba chốt này không chặn phiếu nào, nên nói đúng việc chúng làm
const DID = { https: n => `keeps slips private: ${n}`, param: n => `odd queries made harmless: ${n}`, audit: n => `revokes tickets early, lost ticket uses cut: ${n}` };
const HELLO = 'Yellow packets are real customers, red ones are trouble. Set up checks so red breaks and yellow gets through.';

let kept = { c: START, mi: null }; // giữ bài đang làm khi người học ghé Sổ tay rồi quay lại

export function Lab() {
  const s = useStore(), [c, setC] = useState(kept.c), [tab, setTab] = useState('chot'), [mi, setMi] = useState(kept.mi), [flash, setFlash] = useState(false), [open, setOpen] = useState(null);
  const [stats, setStat] = useStats([['leak', 'Got through'], ['hurt', 'Upset'], ['ms', 'Delay'], ['load', 'Server load'], ['days', 'Work days']]), [note, setNote] = useNote();
  const w = useRef(), key = useRef(''), last = useRef({}), seek = useRef(null), r = simulate(c), m = mi && MISSIONS.find(x => x.id === mi), ok = m ? reached(r, m.goal) : null, win = m && won(r, m.goal);
  last.current = { c, r };
  const draw = () => {
    const W = w.current; if (!W) return; const { c, r } = last.current, st = W.k.stage, t = topo(c, r, st.w < 620), k = keyOf(t);
    if (k !== key.current) { key.current = k; W.set(t); const f = W.k.fit, b = f.box; f.box = [b[0] * .97, 1.6, b[2] * .85]; f.pol = 1.02; st.rig.fit(f); } else refresh(W, t);
    lanes(W, t, W.k.C);
  };
  useEffect(() => {
    let kit, on = true;
    Promise.all([newKit({ packets: 420 }), import('app/world/world.js')]).then(([k, { World }]) => {
      if (!on) return k.dispose(); kit = k;
      w.current = new World(k, { onTap: (id, d, K) => { sfx('tap'); if (GATES[id]) { seek.current = 'g-' + id; setTab('chot'); setOpen(id); setNote(`${GATES[id].name}: ${GATES[id].does}`); } else setNote(`${d.name || K.name}. ${K.what}`); } });
      k.stage.show(k, true); draw(); setNote(m ? m.text : HELLO);
    }).catch(e => console.error(e));
    return () => { on = false; w.current = null; key.current = ''; kit?.dispose(); };
  }, []);
  useEffect(() => {
    kept = { c, mi }; draw(); const g = m?.goal, tone = (k, v, a, b) => m ? (ok[k] ? 'good' : 'bad') : v <= a ? 'good' : v <= b ? 'warn' : 'bad';
    setStat('leak', num(r.leak), tone('leak', r.leak, 15, 50)); setStat('hurt', num(r.hurt), tone('hurt', r.hurt, 15, 60)); setStat('ms', ms(r.ms), tone('ms', r.ms, 25, 60));
    setStat('load', pct(r.load), r.load >= .9 ? 'bad' : r.load >= .7 ? 'warn' : ''); setStat('days', g ? `${r.days}/${g.days}` : r.days, m ? (ok.days ? 'good' : 'bad') : '');
  }, [c, mi]);
  useEffect(() => { // giữ tiêu điểm ở nút vừa bấm, hoặc cuộn tới chốt vừa chạm trên mô hình
    const id = seek.current; if (!id) return; seek.current = null; const e = document.getElementById(id); if (!e) return;
    if (id.startsWith('g-')) e.scrollIntoView({ block: 'center' }); else (e.disabled ? e.parentNode.querySelector('button:not(:disabled)') : e)?.focus({ preventScroll: true });
  });
  useEffect(() => {
    if (!win) return setFlash(false);
    const t = setTimeout(() => { // giữ được mốc 0,6 giây mới tính, tránh lướt qua khi đang bấm
      setFlash(true); toTop('.lab .panel'); sfx('win'); setNote('All four targets met!', 'good'); w.current?.cheer('server'); w.current?.cheer('db');
      if (!s.iv['lab:' + mi]) { update(x => { x.iv['lab:' + mi] = { best: 1 }; }); award(25); }
    }, 600);
    return () => clearTimeout(t);
  }, [win, mi]);

  const toggle = g => { const on = !c.on[g]; sfx(on ? 'pop' : 'tap'); setC(p => ({ ...p, on: { ...p.on, [g]: on } })); setNote(on ? `${GATES[g].name}: ${GATES[g].does}` : `${GATES[g].name} is now off.`); };
  const move = (g, d) => { const D = doorOf(c), to = D[D.indexOf(g) + d], o = c.order.filter(x => x !== g); o.splice(o.indexOf(to) + (d > 0 ? 1 : 0), 0, g); sfx('tap'); seek.current = `mv-${g}-${d}`; setC(p => ({ ...p, order: o })); setNote(`${GATES[g].name} now runs ${d < 0 ? 'before' : 'after'} ${GATES[to].name}.`); };
  const quota = (g, v) => setC(p => ({ ...p, q: { ...p.q, [g]: v } }));
  const toTop = q => document.querySelectorAll(q).forEach(e => e.scrollTo({ top: 0, behavior: 'smooth' }));
  const start = x => { toTop('.lab .panel, .lab-body'); sfx('pop'); setMi(x.id); setC(missionCfg(x)); setNote(x.text); setTab('chot'); setOpen(null); };
  const free = () => { setMi(null); setC(START); setNote(HELLO); setOpen(null); };
  const mix = id => { const on = !c.w[id]; sfx(on ? 'alarm' : 'tap'); setC(p => ({ ...p, w: { ...p.w, [id]: on ? MIX[id] : 0 } })); setNote((BAD[id] || GOOD[id])[on ? (BAD[id] ? 2 : 1) : 0] + (on ? '' : ': sent home.'), on && BAD[id] ? 'bad' : ''); };
  const doneN = MISSIONS.filter(x => s.iv['lab:' + x.id]).length, D = doorOf(c), tr = trouble(r, m?.goal);

  const gate = g => { const G = GATES[g], i = D.indexOf(g), on = !!c.on[g], t = r.gate[g], bad = on && (r.blind.includes(g) || t.good > 15); return html`<div key=${g} id=${'g-' + g} class="lab-g">
    <div class="lab-row"><button class="lab-name" aria-expanded=${open === g} onClick=${() => { sfx('tap'); setOpen(open === g ? null : g); }}>${i >= 0 ? `${i + 1}. ` : ''}${G.name}</button>
      ${i >= 0 && D.length > 1 && html`<div class="lab-step"><button id=${`mv-${g}--1`} aria-label=${`Move ${G.name} earlier`} disabled=${!i} onClick=${() => move(g, -1)}>↑</button><button id=${`mv-${g}-1`} aria-label=${`Move ${G.name} later`} disabled=${i === D.length - 1} onClick=${() => move(g, 1)}>↓</button></div>`}
      <button class="lab-sw" role="switch" aria-checked=${on} aria-label=${G.name} onClick=${() => toggle(g)}><i></i></button></div>
    ${on && c.q[g] && DOOR.includes(g) && html`<label class="lab-users"><span>${g === 'limip' ? 'Per IP' : 'Per account'} <b>${c.q[g]} calls/min</b></span><input id=${'q-' + g} type="range" min="0" max=${QUOTA.length - 1} value=${QUOTA.indexOf(c.q[g])} onInput=${e => quota(g, QUOTA[+e.target.value])} /></label>`}
    ${open === g && html`<div class="why" style="background:var(--soft);display:grid;gap:6px"><p>${G.does}</p><p><b>Can't handle:</b> ${G.miss}</p>${on && (t.bad >= 1 || t.good >= 1) && html`<p style=${bad ? 'color:var(--bad)' : ''}><b>This round:</b> ${[t.bad >= 1 && (DID[g] || (n => `bad calls stopped: ${n}`))(num(t.bad)), t.good >= 1 && `customers wrongly blocked: ${num(t.good)}`].filter(Boolean).join(', ')}.</p>`}<p>Example numbers: ${G.days} work days to build, ${G.ms}\u00a0ms added to each call. <a href=${'#c-' + G.c}><b>Open the ${byId[G.c].vi} model</b></a></p></div>`}</div>`; };
  const crowd = (id, [name, a, b], x) => { const bad = !!BAD[id], v = bad ? x?.slip : x?.hurt, can = !m && id !== 'ok' && id !== 'login'; return (x || can) && html`<div key=${id}><div class="lab-row"><button class="lab-name" aria-expanded=${open === id} onClick=${() => { sfx('tap'); setOpen(open === id ? null : id); }}>${name}</button>${x && html`<b style=${`color:var(--${v ? 'bad' : 'good'});text-align:right`}>${num(v)}<small style="font-weight:500"> / ${num(x.n)}</small></b>`}
      ${can && html`<button class="lab-sw" role="switch" aria-checked=${!!x} aria-label=${name} onClick=${() => mix(id)}><i></i></button>`}</div>${open === id && html`<p class="why" style="background:var(--soft)">${bad ? `${b} The number is ${a}.` : a}</p>`}</div>`; };

  return html`<${Frame} top=${stats} bottom=${note} cls="lab">
    <div class="lab-top">
      ${m ? html`<div class="lab-goal"><div class="lab-gh"><b>${m.name}</b><button class="lab-link" onClick=${free}>Exit mission</button></div>
        <ul>${GOAL.map(([k, f]) => html`<li key=${k} class=${ok[k] ? 'ok' : ''}><${Icon} n=${ok[k] ? 'check' : 'x'} s=${15} />${f(m.goal)}</li>`)}</ul></div>`
      : html`<label class="lab-users" for="lab-more"><span>Bad guys arriving <b>${crowdBy(c.more)}</b></span><input id="lab-more" type="range" min="-1" max="1" step="0.1" value=${Math.log10(c.more)} onInput=${e => { setNote(''); const v = 10 ** +e.target.value; setC(p => ({ ...p, more: v })); }} /></label>`}
      <${Verdict} t=${tr} r=${r} tip=${() => hint(c, m?.goal, m?.sol)} win=${flash && win} next=${flash && win && [...MISSIONS.slice(MISSIONS.indexOf(m) + 1), ...MISSIONS].find(x => !s.iv['lab:' + x.id])} start=${start} free=${free} learn=${m?.learn} key=${tr?.at + (flash && win) + mi} />
      <div class="tabs" role="tablist" style="top:-12px">${TABS.map(([t, n]) => html`<button role="tab" key=${t} aria-selected=${tab === t} onClick=${() => { sfx('tap'); setTab(t); }}>${n}${t === 'nv' ? ` ${doneN}/${MISSIONS.length}` : ''}</button>`)}</div>
    </div>
    <div class="pbody lab-body">
      ${tab === 'chot' && html`<section><h2>On the road</h2>${gate('https')}</section><section><h2>At the door, checked top down</h2>${c.order.map(gate)}</section><section><h2>Inside</h2>${INSIDE.map(gate)}</section>${!m && html`<button class="btn ghost" onClick=${free}><${Icon} n="reset" s=${17} />Start over</button>`}`}
      ${tab === 'dot' && html`<section><h2>Bad stuff: got through / total</h2>${Object.keys(BAD).map(id => crowd(id, BAD[id], r.bad[id]))}</section><section><h2>Real customers: upset / total</h2>${r.hurt > 0 && html`<p class="hint">${[[r.blocked, 'wrongly blocked'], [r.why.timeout, 'waited too long'], [r.why.twice, 'charged twice'], [r.why.clumsy, 'never told a field was missing']].filter(([n]) => n >= .5).map(([n, t]) => `${num(n)} ${t}`).join(', ')}.</p>`}${Object.keys(GOOD).map(id => crowd(id, GOOD[id], r.good[id]))}</section>`}
      ${tab === 'nv' && MISSIONS.map(x => html`<button key=${x.id} class=${cx('lab-mis', mi === x.id && 'on')} onClick=${() => start(x)}><span class=${cx('lab-tick', s.iv['lab:' + x.id] && 'ok')}>${s.iv['lab:' + x.id] ? html`<${Icon} n="check" s=${16} />` : null}</span><span><b>${x.name}</b><small>${x.text}</small></span></button>`)}
      <p class="hint" style="margin-top:14px">These are example numbers for learning, not real measurements. They cover one minute.</p>
    </div>
  </${Frame}>`;
}

// Chuyện đáng lo nhất: triệu chứng luôn hiện, câu hỏi gợi ý và cách xử chỉ lộ khi người học bấm.
function Verdict({ t, r, tip, win, next, start, free, learn }) {
  const [lv, setLv] = useState(0);
  if (win) return html`<div class="lab-ver good" role="status"><p><b>Mission complete.</b> ${learn}</p>${next ? html`<button class="btn main" onClick=${() => start(next)}>Next: ${next.name}</button>` : html`<p>All ${MISSIONS.length} missions done. Now throw in trouble under Traffic and build your own checks.</p><button class="btn main" onClick=${free}>Free play</button>`}</div>`;
  if (!t) return html`<div class="lab-ver good" role="status"><p><b>This round went smoothly.</b> ${r.leak ? `Still got through: ${num(r.leak)}. No set of checks is ever airtight.` : 'Open the Traffic tab and throw in more trouble.'}</p></div>`;
  const h = lv > 1 && tip();
  return html`<div class="lab-ver" role="status"><p><b>${t.name}.</b> ${t.why}</p>${lv > 0 && html`<p class="lab-q">${t.q}</p>`}${lv > 1 && html`<p>${h ? html`${h.text} <a href=${'#c-' + h.id}>Open the ${byId[h.id].vi} model</a>` : 'Adding or removing one more check won\'t help. No set of checks is airtight.'}</p>`}
    ${lv < 2 && html`<button class="lab-link" onClick=${() => { sfx('tap'); setLv(lv + 1); }}>${lv ? 'See the fix' : 'Hint'}</button>`}</div>`;
}
