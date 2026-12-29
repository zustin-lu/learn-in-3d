import { html, useState, useEffect, useRef, Icon, cx, sfx, useStore } from 'app/ui/bits.js';
import { Frame, newKit, useStats, useNote } from 'app/ui/scene.js';
import { award, update } from 'app/store.js';
import { simulate, START, SERVERS, CACHES, REPLICAS, SHARDS, WORKERS, MISSIONS, missionCfg, reached, won } from './sim.js';
import { byId } from '../concepts/index.js';

const num = n => n >= 1e6 ? (n / 1e6).toLocaleString('en', { maximumFractionDigits: 1 }) + ' million' : n >= 1e4 ? Math.round(n / 1e3).toLocaleString('en') + ' thousand' : Math.round(n).toLocaleString('en');
const ms = v => v >= 9999 ? '≥ 10 s' : v >= 1000 ? (v / 1000).toLocaleString('en', { maximumFractionDigits: 1 }) + ' s' : Math.round(v) + ' ms';
const pct = v => v === 0 ? '0%' : v < .01 ? '< 1%' : Math.round(v * 100) + '%';
const usd = v => '$' + num(v);
const DEAD = 'dead';

// Sơ đồ 3D suy ra từ cấu hình + kết quả mô phỏng
function topo(c, r, small, C) {
  const nodes = {}, links = [], L = r.load, rate = x => Math.min(12, Math.max(.4, Math.log10(x + 1) * 1.7));
  const add = (id, k, x, z, o = {}) => { nodes[id] = { k, x, z, ...o }; return id; };
  const st = (at, load) => load >= .9 || load >= .8 && r.neck?.at === at ? 'hot' : undefined;
  const link = (a, b, x, o = {}) => links.push([a, b, { rate: rate(x), jam: nodes[b].st === 'hot' && (nodes[b].load ?? 1) > 1, off: x <= 0, ...o }]);
  const cap = v => Math.min(9.99, v);
  let x = -7.6, prev = add('users', 'users', x, 0, { n: r.users < 1e3 ? 2 : r.users < 3e4 ? 5 : r.users < 1e6 ? 9 : 14, name: num(r.users) + ' customers' });
  if (c.limiter) { add('limiter', 'limiter', x += 2.9, 0, r.shed > .01 ? { st: 'good', name: `Blocking ${Math.round(r.shed * 100)}%` } : {}); link(prev, 'limiter', r.rps); prev = 'limiter'; }
  if (c.lb) { add('lb', 'lb', x += 2.9, 0); link(prev, 'lb', r.rps); prev = 'lb'; }
  const sx = x + 3, many = c.servers > 3, srv = [], hotS = st('server', L.server);
  const nm = c.big ? 'Big server' : 'Server', kill = c.kill.server;
  if (many) {
    add('sc', 'cluster', sx + .4, 0, { name: c.big ? `${c.servers - (kill ? 1 : 0)} big servers` : `${c.servers - (kill ? 1 : 0)} servers`, load: cap(L.server), st: hotS }); srv.push('sc');
    if (kill) add('s1', c.big ? 'big' : 'server', sx + .4, 2.6, { st: DEAD, name: nm });
  } else for (let i = 0; i < c.servers; i++) {
    const off = kill && i === 0, on = c.lb || i === 0, id = 's' + (i + 1);
    add(id, c.big ? 'big' : 'server', sx, (i - (c.servers - 1) / 2) * 2.3, { name: c.servers > 1 ? `${nm} ${i + 1}` : nm, load: off ? undefined : on ? cap(L.server) : 0, st: off ? DEAD : on ? hotS : undefined }); srv.push(id);
  }
  const busy = srv.filter(id => nodes[id].st !== DEAD && (c.lb || (many ? !kill : id === 's1')));
  for (const id of srv) if (c.lb || id === 's1' || many && !kill) link(prev, id, busy.length ? r.rps / srv.length : r.rps);
  if (many && kill && !c.lb) link(prev, 's1', r.rps); // không ai chia việc: khách vẫn dồn vào máy đã chết
  const topZ = c.servers > 1 || c.cache ? -5 : -3.6;
  if (c.storage) add('storage', 'storage', c.cdn ? -1.8 : -3.4, topZ, { load: cap(L.storage), st: st('storage', L.storage) });
  if (c.cdn) { add('cdn', 'cdn', -5.2, topZ); link('users', 'cdn', r.rps / 2, { color: C.purple }); if (c.storage) link('cdn', 'storage', r.rps / 40, { color: C.purple }); else link('cdn', srv[0], r.rps / 40, { color: C.purple }); } else if (c.storage) link('users', 'storage', r.rps / 2, { color: C.purple });
  const dx = sx + (many ? 5.4 : 5), served = r.rps * .5;
  if (c.cache) { add('cache', 'cache', dx - 2.1, -4.2, { name: c.cache > 1 ? `Cache × ${c.cache}` : 'Cache (Redis)', load: c.kill.cache && c.cache === 1 ? undefined : cap(L.cache), st: c.kill.cache && c.cache === 1 ? DEAD : st('cache', L.cache) }); busy.forEach(id => link(id, 'cache', served / busy.length)); }
  const sh = Math.min(3, c.shards), dbs = [];
  for (let i = 0; i < sh; i++) dbs.push(add('d' + i, c.shards > 1 ? 'shard' : 'db', dx, (i - (sh - 1) / 2) * 2.3, { name: c.shards > 3 && i === 2 ? `… Shard ${c.shards}` : c.shards > 1 ? `Shard ${i + 1}` : 'Database', load: c.kill.db && !c.replicas && i === 0 ? undefined : cap(L.db), st: c.kill.db && !c.replicas && i === 0 ? DEAD : st('db', L.db) }));
  busy.forEach(id => dbs.forEach(d => link(id, d, served * (1 - r.hit) / busy.length / sh)));
  if (c.replicas) { add('rep', 'replica', dx + 3.2, sh > 1 ? -1.6 : 0, { name: c.replicas * c.shards > 1 ? `Replicas × ${c.replicas * c.shards}` : 'Read replica', load: cap(L.replica), st: st('replica', L.replica) }); link(dbs[sh >> 1], 'rep', r.rps * .05, { oneway: true, color: C.purple }); if (c.kill.db) add('dx', 'db', dx + 3.2, 2.2, { st: DEAD, name: 'Old primary' }); }
  let qz = 4.2;
  if (c.kill.pay || c.breaker) {
    const s = busy[busy.length - 1]; add('pay', 'pay', dx + 1.6, 4.9, { st: c.kill.pay ? (c.breaker ? DEAD : 'hot') : undefined, name: 'Payment' }); qz = 6.4;
    if (c.breaker) { add('br', 'breaker', dx - 1.8, 3.9, { st: c.kill.pay ? 'good' : undefined, name: c.kill.pay ? 'Cut off' : 'Circuit breaker' }); if (s) link(s, 'br', r.rps / 100); link('br', 'pay', r.rps / 100); } else if (s) link(s, 'pay', r.rps / 100, { slow: true });
  }
  if (c.workers) { add('q', 'queue', sx + .3, qz, { load: cap(L.queue), n: r.backlog ? 9 : 4, st: r.backlog ? 'hot' : undefined }); add('w', 'worker', sx + 4.4, qz, { name: c.workers > 1 ? `Worker × ${c.workers}` : 'Worker' }); if (busy.length) link(busy[busy.length - 1], 'q', r.rps * .05, { oneway: true }); link('q', 'w', r.rps * .05, { oneway: true, jam: false }); }
  // Màn nhỏ mà nhiều khối: chỉ ghi nhãn cho khối đáng chú ý, bấm vào khối nào cũng có giải thích
  if (small && Object.keys(nodes).length > 6) for (const id in nodes) { const n = nodes[id]; if (id !== 'users' && !n.st && !(n.load >= .7)) n.label = false; }
  return { nodes, links };
}
const keyOf = t => Object.entries(t.nodes).map(([id, n]) => [id, n.k, n.x, n.z, n.n, id === 'users' || id === 'limiter' ? '' : n.name, n.st === DEAD]).join('|') + t.links.map(l => l[0] + l[1]).join();

// Kéo thanh trượt không dựng lại cảnh: chỉ đổi tải, màu và nhịp gói tin tại chỗ.
function refresh(w, t) {
  for (const id in t.nodes) {
    const n = w.nodes.get(id), d = t.nodes[id], o = n.d; if (!n) continue;
    if (o.st !== d.st) w.k.state(n.g, d.st || null);
    n.d = d; if (o.st !== d.st || o.name !== d.name || o.label !== d.label || Math.round((o.load || 0) * 100) !== Math.round((d.load || 0) * 100)) w.dress(id, n);
  }
  for (const [a, b, o] of t.links) { const l = w.links.get(a + '>' + b); if (l) { l.o = o; w.flow(l, t.nodes[a], t.nodes[b]); } }
  w.lanes();
}

const PARTS = [
  ['Front door', [['lb', 'Load balancer', 'lb'], ['limiter', 'Rate limiter', 'limiter'], ['cdn', 'CDN', 'cdn'], ['storage', 'Object storage', 'storage']]],
  ['Processing', [['servers', 'Servers', 'server', SERVERS], ['big', '4x bigger machine', 'big'], ['workers', 'Queue + workers', 'queue', WORKERS], ['breaker', 'Circuit breaker', 'breaker']]],
  ['Data', [['index', 'Index', 'db'], ['cache', 'Cache nodes', 'cache', CACHES], ['replicas', 'Read replica', 'replica', REPLICAS], ['shards', 'Shard', 'shard', SHARDS]]],
];
const CHAOS = [['server', 'Unplug a server', 'One server shuts off suddenly.'], ['cache', 'Kill a cache node', 'One Redis node loses all its data.'], ['db', 'Kill the primary database', 'The primary goes down. A replica, if any, takes over.'], ['pay', 'Slow down payments', 'The third party takes ~10 seconds per call.'], ['front', 'Front page, 10x customers', 'Suddenly there are 10x more customers.']];
const TABS = [['ghep', 'Build'], ['pha', 'Break'], ['nv', 'Missions']];

export function Lab() {
  const s = useStore(), [c, setC] = useState(() => ({ ...START, kill: {} })), [tab, setTab] = useState('ghep'), [mi, setMi] = useState(null), [flash, setFlash] = useState(false);
  const [stats, setStat] = useStats([['rps', 'Requests/second'], ['p95', 'p95 latency'], ['err', 'Errors'], ['usd', 'Cost/month']]), [note, setNote] = useNote();
  const w = useRef(), key = useRef(''), last = useRef({}), [info, setInfo] = useState({}), r = simulate(c), m = mi && MISSIONS.find(x => x.id === mi), ok = m ? reached(r, m.goal) : null, win = m && won(r, m.goal);
  last.current = { c, r, info };
  const draw = () => { const W = w.current; if (!W) return; const { c, r } = last.current, st = W.k.stage, t = topo(c, r, st.w < 620, W.k.C), k = keyOf(t); if (k !== key.current) { key.current = k; W.set(t); const f = W.k.fit, b = f.box; f.box = [b[0] * .9, 1.6, b[2] * .8]; f.pol = 1.04; st.rig.fit(f); } else refresh(W, t); };
  useEffect(() => {
    let kit, on = true;
    Promise.all([newKit({ packets: 420 }), import('app/world/world.js'), import('../world/models.js')]).then(([k, { World }, { KINDS }]) => {
      if (!on) return k.dispose(); kit = k; last.current.info = KINDS; setInfo(KINDS);
      w.current = new World(k, { onTap: (id, d, K) => { sfx('tap'); setNote(`${d.name || K.name}: ${K.what}`); } });
      k.stage.show(k, true); draw(); setNote('20,000 customers, one server on fire. Find the bottleneck and clear it.');
    }).catch(e => console.error(e));
    return () => { on = false; w.current = null; key.current = ''; kit?.dispose(); };
  }, []);
  useEffect(() => {
    draw(); setStat('rps', num(r.rps)); setStat('usd', usd(r.usd), m ? (ok.usd ? 'good' : 'bad') : '');
    setStat('p95', ms(r.p95), r.p95 <= (m?.goal.p95 ?? 200) ? 'good' : !m && r.p95 <= 1000 ? 'warn' : 'bad'); setStat('err', pct(r.err), r.err <= (m?.goal.err ?? .01) + 1e-6 ? 'good' : !m && r.err <= .05 ? 'warn' : 'bad');
  }, [c, mi]);
  useEffect(() => {
    if (!win) return setFlash(false);
    const t = setTimeout(() => { // giữ được mốc 0,6 giây mới tính, tránh lướt qua khi đang bấm
      setFlash(true); sfx('win'); setNote('All three targets met!', 'good');
      for (const id of ['sc', 's1']) w.current?.nodes.has(id) && w.current.cheer(id);
      if (!last.current.done?.[mi] && !s.iv['lab:' + mi]) { update(x => { x.iv['lab:' + mi] = { best: 1 }; }); award(25); }
    }, 600);
    return () => clearTimeout(t);
  }, [win, mi]);
  const set = (o, say) => { sfx('tap'); setC(p => ({ ...p, ...o })); if (say) setNote(say); };
  const explain = k => { const K = info[k]; if (K) setNote(`${K.name}: ${K.what}`); };
  const start = x => { sfx('pop'); setMi(x.id); setC(missionCfg(x)); setNote(x.text); setTab('ghep'); };
  const free = () => { setMi(null); setC({ ...START, kill: {} }); setNote('Free play: build anything and watch where the bottleneck moves.'); };
  const doneN = MISSIONS.filter(x => s.iv['lab:' + x.id]).length;

  return html`<${Frame} top=${stats} bottom=${note} cls="lab">
    <div class="lab-top">
      ${m ? html`<div class="lab-goal"><div class="lab-gh"><b>${m.name}</b><button class="lab-link" onClick=${free}>Leave mission</button></div>
        <ul>${[['p95', `p95 under ${m.goal.p95} ms`], ['err', `errors under ${m.goal.err * 100}%`], ['usd', `under ${usd(m.goal.usd)}/month`]].map(([k, t]) => html`<li key=${k} class=${ok[k] ? 'ok' : ''}><${Icon} n=${ok[k] ? 'check' : 'x'} s=${15} />${t}</li>`)}</ul></div>`
      : html`<label class="lab-users" for="lab-users"><span>Customers online <b>${num(r.users)}</b></span><input id="lab-users" type="range" min="1" max="7" step="0.05" value=${Math.log10(c.users)} onInput=${e => { setNote(''); setC(p => ({ ...p, users: Math.round(10 ** +e.target.value) })); }} /></label>`}
      <${Verdict} r=${r} kill=${c.kill} win=${flash && win} next=${flash && win && MISSIONS.find(x => !s.iv['lab:' + x.id])} start=${start} key=${(r.neck?.at || '') + (r.neck?.id || '') + (r.neck?.q || '') + (flash && win)} />
      <div class="tabs" role="tablist">${TABS.map(([t, n]) => html`<button role="tab" key=${t} aria-selected=${tab === t} onClick=${() => { sfx('tap'); setTab(t); }}>${n}${t === 'nv' ? ` ${doneN}/${MISSIONS.length}` : ''}</button>`)}</div>
    </div>
    <div class="pbody lab-body">
      ${tab === 'ghep' && PARTS.map(([name, rows]) => html`<section key=${name}><h2>${name}</h2>${rows.map(([id, t, k, list]) => html`<div class="lab-row" key=${id}><button class="lab-name" onClick=${() => explain(k)} aria-label=${t + ': explain'}>${t}</button>${list ? html`<${Step} name=${t} list=${list} v=${c[id]} on=${v => set({ [id]: v })} />` : html`<button class="lab-sw" role="switch" aria-checked=${c[id]} aria-label=${t} onClick=${() => { set({ [id]: !c[id] }); explain(k); }}><i></i></button>`}</div>`)}</section>`)}
      ${tab === 'ghep' && !m && html`<button class="btn ghost" onClick=${free}><${Icon} n="reset" s=${17} />Reset</button>`}
      ${tab === 'pha' && html`<p class="hint">Break it before real life does. Guess which block turns red, then tap.</p>${CHAOS.map(([id, t, say]) => { const lock = !!m?.start.kill?.[id], off = id === 'cache' && !c.cache; return html`<button key=${id} class="lab-boom" aria-pressed=${!!c.kill[id]} disabled=${lock || off} onClick=${() => { sfx(c.kill[id] ? 'pop' : 'alarm'); setC(p => ({ ...p, kill: { ...p.kill, [id]: !p.kill[id] } })); setNote(c.kill[id] ? 'Fixed.' : say, c.kill[id] ? 'good' : 'bad'); }}><${Icon} n=${c.kill[id] ? 'reset' : 'bolt'} s=${18} /><span>${t}</span><small>${lock ? 'The task' : off ? 'No cache yet' : c.kill[id] ? 'Tap to fix' : ''}</small></button>`; })}`}
      ${tab === 'nv' && MISSIONS.map(x => html`<button key=${x.id} class=${cx('lab-mis', mi === x.id && 'on')} onClick=${() => start(x)}><span class=${cx('lab-tick', s.iv['lab:' + x.id] && 'ok')}>${s.iv['lab:' + x.id] ? html`<${Icon} n="check" s=${16} />` : null}</span><span><b>${x.name}</b><small>${x.text}</small></span></button>`)}
    </div>
  </${Frame}>`;
}

function Step({ name, list, v, on }) {
  const i = list.indexOf(v);
  return html`<div class="lab-step"><button aria-label=${'Remove ' + name} disabled=${i <= 0} onClick=${() => on(list[i - 1])}>−</button><output aria-live="polite">${v}</output><button aria-label=${'Add ' + name} disabled=${i >= list.length - 1} onClick=${() => on(list[i + 1])}>+</button></div>`;
}
// Chỗ nghẽn: triệu chứng luôn hiện, câu hỏi gợi ý và đáp án chỉ lộ khi người học bấm.
function Verdict({ r, win, next, start, kill: k }) {
  const [lv, setLv] = useState(0), n = r.neck;
  if (win) return html`<div class="lab-ver good" role="status"><p><b>Mission complete.</b> Try removing parts and see if it still passes.</p>${next && html`<button class="btn main" onClick=${() => start(next)}>Next: ${next.name}</button>`}</div>`;
  if (!n) return html`<div class="lab-ver good" role="status"><p><b>The system is healthy.</b> ${k.pay ? 'The rest still works. Orders that need payment wait for the partner to recover.' : k.server || k.cache || k.db ? 'You just lost a part and customers never noticed.' : k.front ? '10x the customers, and it still held up.' : r.idle ? 'A server sits idle because there\'s no load balancer.' : 'Add customers until a block turns red.'}</p></div>`;
  return html`<div class="lab-ver" role="status"><p><b>${n.name}.</b> ${n.why}</p>${lv > 0 && html`<p class="lab-q">${n.q}</p>`}${lv > 1 && html`<p>${n.a} <a href=${'#c-' + n.id}>Open the model: ${byId[n.id].en}</a></p>`}
    ${lv < 2 && html`<button class="lab-link" onClick=${() => { sfx('tap'); setLv(lv + 1); }}>${lv ? 'Show the fix' : 'Hint'}</button>`}</div>`;
}
