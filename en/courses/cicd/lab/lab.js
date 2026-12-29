import { html, useState, useEffect, useRef, Icon, cx, sfx, useStore } from 'app/ui/bits.js';
import { Frame, newKit, useStats, useNote } from 'app/ui/scene.js';
import { award, update } from 'app/store.js';
import { simulate, START, FINE, TESTS, LANES, RUNNERS, MODES, MISSIONS, missionCfg, reached, won } from './sim.js';
import { byId } from '../concepts/index.js';

const num = n => Math.round(n).toLocaleString('en'), dec = v => v.toLocaleString('en', { maximumFractionDigits: v < 10 ? 1 : 0 });
const span = v => v < 60 ? Math.round(v) + ' min' : v < 1440 ? dec(v / 60) + ' h' : dec(v / 1440) + ' d';
const pct = v => v > 0 && v < .01 ? '< 1%' : Math.round(v * 100) + '%', usd = v => '$' + num(v);
const DEAD = 'dead', TEST = ['none', 'few', 'some', 'many'], MODE = ['monthly', 'daily', 'auto'];

// Sơ đồ 3D suy ra từ cấu hình + kết quả mô phỏng: hàng trên đi từ người viết tới máy CI, hàng dưới đi ngược về tay khách.
function topo(c, r, small, C) {
  const nodes = {}, links = [], neck = r.neck?.at, rate = Math.min(9, Math.max(.5, Math.log2(c.team + 1) * (c.kill.rush ? 1.6 : 1)));
  const add = (id, k, x, z, o = {}) => { nodes[id] = { k, x, z, ...o }; return id; }, link = (a, b, o = {}) => links.push([a, b, { rate, ...o }]);
  const jam = r.load >= .9, out = Math.min(rate, Math.max(.3, Math.log2(r.perDay + 1) * 1.4)), late = r.leak || c.kill.bug || r.cfr > .3;
  add('dev', 'dev', -7.6, -2.2, { n: c.team < 3 ? 1 : c.team < 20 ? 3 : 5, name: num(c.team) + ' on team' });
  add('repo', 'repo', -4.2, -2.2, { name: 'Code repo' }); link('dev', 'repo');
  let prev = 'repo'; if (c.review) { add('gate', 'gate', -1.2, -2.2, { name: 'PR reviewer', st: neck === 'gate' ? 'hot' : undefined }); link(prev, 'gate'); prev = 'gate'; }
  add('ci', 'ci', 2, -2.2, { name: r.up > 1 ? `CI × ${r.up} machines` : 'CI machine', load: r.up ? Math.min(9.99, r.load) : undefined, st: r.up ? jam || neck === 'ci' ? 'hot' : undefined : DEAD }); link(prev, 'ci', { jam });
  if (jam) { add('q', 'queue', -.6, -5.6, { name: 'Job queue', n: 9, st: 'hot' }); link('q', 'ci', { oneway: true, jam: true }); }
  if (c.cache) { add('cache', 'cache', 2.4, -5.6, { name: 'Cache' }); link('ci', 'cache', { color: C.purple }); }
  else if (c.kill.reg) { add('lib', 'lib', 2.4, -5.6, { name: 'Slow library registry', st: 'hot' }); link('lib', 'ci', { slow: true, color: C.purple }); }
  prev = 'ci'; if (c.tests) { add('test', 'test', 5.6, -2.2, { name: c.lanes > 1 ? `Tests × ${c.lanes} lanes` : 'Test', st: neck === 'test' ? 'hot' : r.flaky > .1 ? 'warm' : undefined }); link(prev, 'test'); prev = 'test'; }
  // Hàng dưới, chia đều từ phải sang trái
  const row = [c.artifact ? ['pack', 'registry', 'Box store'] : ['pack', 'build', 'Rebuild everywhere']];
  if (c.staging) row.push(['stg', 'staging', 'Staging']); if (c.board) row.push(['board', 'approve', 'Review board']);
  row.push(['rel', ['dev', 'button', 'bot'][c.mode], ['Monthly hand copy', 'Daily button', 'Auto release'][c.mode]]); if (c.canary) row.push(['lb', 'lb', '5% first']);
  row.push(['prod', c.team > 20 ? 'cluster' : 'server', 'Real shop'], ['users', 'users', late ? `${pct(r.hurt)} hit by bug` : 'Customers']);
  row.forEach(([id, k, name], i) => { add(id, k, 7 - i * 14.6 / (row.length - 1), 2.2, { name, st: neck === id ? 'hot' : id === 'prod' && late ? (c.canary && !r.leak ? 'warm' : 'hot') : id === 'users' && late && !c.canary ? 'hot' : undefined, ...(id === 'users' ? { n: 9 } : id === 'rel' && !c.mode ? { n: 1 } : {}) }); link(prev, id, { rate: i ? out : rate, slow: id === 'board', oneway: true }); prev = id; });
  const px = nodes.prod.x;
  if (c.monitor) { add('mon', 'monitor', px + 1.5, 5.6, { name: 'Monitoring', st: late ? 'good' : undefined }); link('prod', 'mon', { color: C.purple }); }
  if (c.rollback) { add('back', 'sync', px + 5, 5.6, { name: r.stuck ? 'Can\'t roll back' : 'Rollback', st: r.stuck ? DEAD : late ? 'good' : undefined }); link('prod', 'back', { color: C.orange, oneway: true, off: !late || r.stuck }); link('back', 'pack', { color: C.orange, oneway: true, off: !late || r.stuck }); }
  if (c.expand || c.kill.db) { add('db', 'db', px - 1.6, 5.6, { name: c.expand ? 'Two-step change' : 'Column deleted', st: r.stuck ? 'hot' : undefined }); link('prod', 'db', {}); }
  if (c.oidc) { add('idp', 'idp', 7.4, 5.6, { name: 'Temp key' }); link('idp', 'rel', { color: C.yellow }); }
  if (c.kill.leak) { add('thief', 'thief', -7.4, 5.6, { name: c.oidc ? 'Key expired' : 'Got into the shop', st: c.oidc ? DEAD : 'hot' }); if (!c.oidc) link('thief', 'users', { color: C.red }); }
  // Màn nhỏ mà nhiều khối: chỉ ghi nhãn cho khối đáng chú ý, bấm vào khối nào cũng có giải thích
  if (small && Object.keys(nodes).length > 7) for (const id in nodes) { const n = nodes[id]; if (!['dev', 'users'].includes(id) && !n.st && !(n.load >= .7)) n.label = false; }
  return { nodes, links };
}
const keyOf = t => Object.entries(t.nodes).map(([id, n]) => [id, n.k, n.x, n.z, n.n, id === 'dev' ? '' : n.name, n.st === DEAD]).join('|') + t.links.map(l => l[0] + l[1]).join();

// Kéo thanh trượt không dựng lại cảnh: chỉ đổi tải, màu và nhịp gói tin tại chỗ.
function refresh(w, t) {
  for (const id in t.nodes) {
    const n = w.nodes.get(id), d = t.nodes[id], o = n.d; if (!n) continue;
    if (o.st !== d.st) w.k.state(n.g, d.st === 'warm' ? null : d.st || null);
    n.d = d; if (o.st !== d.st || o.name !== d.name || o.label !== d.label || Math.round((o.load || 0) * 100) !== Math.round((d.load || 0) * 100)) w.dress(id, n);
  }
  for (const [a, b, o] of t.links) { const l = w.links.get(a + '>' + b); if (l) { l.o = o; w.flow(l, t.nodes[a], t.nodes[b]); } }
  w.lanes();
}

const PARTS = [
  ['Check', [['tests', 'Test', 'test', TESTS, TEST], ['lanes', 'Parallel lanes', 'test', LANES], ['cache', 'Library cache', 'cache'], ['runners', 'CI machines', 'ci', RUNNERS], ['calm', 'Quarantine flaky tests', 'test']]],
  ['Pack and review', [['review', 'PR reviewer', 'gate'], ['artifact', 'Build once', 'registry'], ['staging', 'Staging', 'staging'], ['board', 'Review board', 'approve']]],
  ['Release', [['mode', 'Release', 'button', MODES, MODE], ['canary', 'Canary 5%', 'lb'], ['monitor', 'Monitoring', 'monitor'], ['rollback', 'Rollback', 'sync'], ['expand', 'Two-step database change', 'db'], ['oidc', 'Temporary keys (OIDC)', 'idp']]],
];
const SAY = { calm: 'Flaky tests are set aside, block nobody, and someone is in charge of fixing them.', review: 'A teammate reads the change before it merges.', artifact: 'Build once, and every place uses that same box.', board: 'People outside the team meet weekly to approve.', canary: '5% of customers get the new version first. Widen only if all is well.', rollback: 'If the new version breaks, put the old box from the registry back.', expand: 'Add the new column first, drop the old one in a later release.', oidc: 'Each run asks for a new key that expires when the job is done.', lanes: 'Split tests across machines running at once. Each lane needs one machine.', runners: 'The machines that do CI\'s work. Too few and jobs queue, too many and you waste money.', mode: 'Hand copy monthly, press a button daily, or release on green.', tests: 'More tests catch more bugs, and take longer.' };
const CHAOS = [['rush', '10 a.m., the whole team pushes', 'CI runs triple.'], ['half', 'Unplug half the CI machines', 'Half the machines suddenly go off.'], ['reg', 'Outside library registry is slow', 'Each library download takes ~30 minutes.'], ['bug', 'A bad bug slips past tests', 'No test can catch this one. Who gets hit?'], ['db', 'Broken release just dropped a column', 'Old code needs that column. Can you still roll back?'], ['leak', 'Pipeline key leaks', 'Someone picked up the key from a log.']];
const GOALS = { ci: v => `CI wait under ${span(v)}`, lead: v => `to customers within ${span(v)}`, cfr: v => `bad releases under ${pct(v)}`, rec: v => `recovery under ${span(v)}`, hurt: v => `under ${pct(v)} of customers hit`, usd: (v, r) => `machine cost under ${usd(v)}, now ${usd(r.usd)}` };
const TABS = [['ghep', 'Build'], ['pha', 'Break'], ['nv', 'Missions']];

export function Lab() {
  const s = useStore(), [c, setC] = useState(() => ({ ...START, kill: {} })), [tab, setTab] = useState('ghep'), [mi, setMi] = useState(null), [flash, setFlash] = useState(false);
  const [stats, setStat] = useStats([['ci', 'CI wait'], ['lead', 'Code to customers'], ['cfr', 'Bad releases'], ['rec', 'Recovery']]), [note, setNote] = useNote();
  const w = useRef(), key = useRef(''), last = useRef({}), [info, setInfo] = useState({}), m = mi && MISSIONS.find(x => x.id === mi), goal = m ? m.goal : FINE, r = simulate(c, goal), ok = reached(r, goal), win = m && won(r, m.goal);
  last.current = { c, r, info };
  const draw = () => { const W = w.current; if (!W) return; const { c, r } = last.current, st = W.k.stage, t = topo(c, r, st.w < 620, W.k.C), k = keyOf(t); if (k !== key.current) { key.current = k; W.set(t); const f = W.k.fit, b = f.box; f.box = [b[0] * 1.02, 1.8, b[2] * .92]; f.pol = .98; st.rig.fit(f); } else refresh(W, t); };
  useEffect(() => {
    let kit, on = true;
    Promise.all([newKit({ packets: 420 }), import('app/world/world.js'), import('../world/models.js')]).then(([k, { World }, { KINDS }]) => {
      if (!on) return k.dispose(); kit = k; last.current.info = KINDS; setInfo(KINDS);
      w.current = new World(k, { onTap: (id, d, K) => { sfx('tap'); setNote(`${d.name || K.name}: ${K.what}`); } });
      k.stage.show(k, true); draw(); setNote('8 people, one release a month, copied by hand. Find the jam and clear it.');
    }).catch(e => console.error(e));
    return () => { on = false; w.current = null; key.current = ''; kit?.dispose(); };
  }, []);
  useEffect(() => {
    draw(); const tone = (k, warn) => k in goal ? ok[k] ? 'good' : !m && r[k] <= warn ? 'warn' : 'bad' : '';
    setStat('ci', r.ci >= 479 ? '> 8 h' : span(r.ci), tone('ci', 30)); setStat('lead', span(r.lead), tone('lead', 10080)); setStat('cfr', pct(r.cfr), tone('cfr', .3)); setStat('rec', span(r.rec), tone('rec', 360));
  }, [c, mi]);
  useEffect(() => {
    if (!win) return setFlash(false);
    const t = setTimeout(() => { // giữ được mốc 0,6 giây mới tính, tránh lướt qua khi đang bấm
      setFlash(true); sfx('win'); setNote('All targets met!', 'good');
      w.current?.cheer('prod');
      if (!last.current.done?.[mi] && !s.iv['lab:' + mi]) { update(x => { x.iv['lab:' + mi] = { best: 1 }; }); award(25); }
    }, 600);
    return () => clearTimeout(t);
  }, [win, mi]);
  const set = (o, say) => { sfx('tap'); setC(p => ({ ...p, ...o })); if (say) setNote(say); };
  const explain = (k, id, t) => { const K = info[k]; if (SAY[id]) setNote(`${t}: ${SAY[id]}`); else if (K) setNote(`${K.name}: ${K.what}`); };
  const start = x => { sfx('pop'); setMi(x.id); setC(missionCfg(x)); setNote(x.text); setTab('ghep'); };
  const free = () => { setMi(null); setC({ ...START, kill: {} }); setNote('Free play: build anything and watch where the jam moves.'); };
  const doneN = MISSIONS.filter(x => s.iv['lab:' + x.id]).length;

  return html`<${Frame} top=${stats} bottom=${note} cls="lab">
    <div class="lab-top">
      ${m ? html`<div class="lab-goal"><div class="lab-gh"><b>${m.name}</b><button class="lab-link" onClick=${free}>Leave mission</button></div>
        <ul>${Object.keys(m.goal).map(k => [k, GOALS[k](m.goal[k], r)]).map(([k, t]) => html`<li key=${k} class=${ok[k] ? 'ok' : ''}><${Icon} n=${ok[k] ? 'check' : 'x'} s=${15} />${t}</li>`)}</ul></div>`
      : html`<label class="lab-users" for="lab-users"><span>Team <b>size ${num(c.team)}</b><small>Machine cost ${usd(r.usd)}/month</small></span><input id="lab-users" type="range" min="0" max="2.4772" step="0.01" value=${Math.log10(c.team)} onInput=${e => { setNote(''); setC(p => ({ ...p, team: Math.max(1, Math.round(10 ** +e.target.value)) })); }} /></label>`}
      <${Verdict} r=${r} kill=${c.kill} win=${flash && win} next=${flash && win && MISSIONS.find(x => !s.iv['lab:' + x.id])} start=${start} key=${(r.neck?.at || '') + (r.neck?.id || '') + (r.neck?.q || '') + (flash && win)} />
      <div class="tabs" role="tablist">${TABS.map(([t, n]) => html`<button role="tab" key=${t} aria-selected=${tab === t} onClick=${() => { sfx('tap'); setTab(t); }}>${n}${t === 'nv' ? ` ${doneN}/${MISSIONS.length}` : ''}</button>`)}</div>
    </div>
    <div class="pbody lab-body">
      ${tab === 'ghep' && PARTS.map(([name, rows]) => html`<section key=${name}><h2>${name}</h2>${rows.map(([id, t, k, list, names]) => html`<div class="lab-row" key=${id}><button class="lab-name" onClick=${() => explain(k, id, t)} aria-label=${t + ': explain'}>${t}</button>${list ? html`<${Step} name=${t} list=${list} names=${names} v=${c[id]} on=${v => set({ [id]: v })} />` : html`<button class="lab-sw" role="switch" aria-checked=${c[id]} aria-label=${t} onClick=${() => { set({ [id]: !c[id] }); explain(k, id, t); }}><i></i></button>`}</div>`)}</section>`)}
      ${tab === 'ghep' && !m && html`<button class="btn ghost" onClick=${free}><${Icon} n="reset" s=${17} />Start over</button>`}
      ${tab === 'pha' && html`<p class="hint">Break it before real life does. Guess which block turns red, then press.</p>${CHAOS.map(([id, t, say]) => { const lock = !!m?.start.kill?.[id]; return html`<button key=${id} class="lab-boom" aria-pressed=${!!c.kill[id]} disabled=${lock} onClick=${() => { sfx(c.kill[id] ? 'pop' : 'alarm'); setC(p => ({ ...p, kill: { ...p.kill, [id]: !p.kill[id] } })); setNote(c.kill[id] ? 'Fixed.' : say, c.kill[id] ? 'good' : 'bad'); }}><${Icon} n=${c.kill[id] ? 'reset' : 'bolt'} s=${18} /><span>${t}</span><small>${lock ? 'Mission' : c.kill[id] ? 'Press to fix' : ''}</small></button>`; })}`}
      ${tab === 'nv' && MISSIONS.map(x => html`<button key=${x.id} class=${cx('lab-mis', mi === x.id && 'on')} onClick=${() => start(x)}><span class=${cx('lab-tick', s.iv['lab:' + x.id] && 'ok')}>${s.iv['lab:' + x.id] ? html`<${Icon} n="check" s=${16} />` : null}</span><span><b>${x.name}</b><small>${x.text}</small></span></button>`)}
    </div>
  </${Frame}>`;
}

function Step({ name, list, names, v, on }) {
  const i = list.indexOf(v);
  return html`<div class="lab-step"><button aria-label=${'Less ' + name} disabled=${i <= 0} onClick=${() => on(list[i - 1])}>−</button><output class=${names ? 'word' : ''} aria-live="polite">${names ? names[i] : v}</output><button aria-label=${'More ' + name} disabled=${i >= list.length - 1} onClick=${() => on(list[i + 1])}>+</button></div>`;
}
// Chỗ nghẽn: triệu chứng luôn hiện, câu hỏi gợi ý và đáp án chỉ lộ khi người học bấm.
function Verdict({ r, win, next, start, kill: k }) {
  const [lv, setLv] = useState(0), n = r.neck;
  if (win) return html`<div class="lab-ver good" role="status"><p><b>Mission complete.</b> Try removing parts and see if you still pass.</p>${next && html`<button class="btn main" onClick=${() => start(next)}>Next: ${next.name}</button>`}</div>`;
  if (!n) return html`<div class="lab-ver good" role="status"><p><b>The pipeline runs smoothly.</b> ${k.bug ? (r.hurt < 1 ? 'A bug got out, and 95% of customers never noticed.' : 'A bug got out and hit everyone, but recovery was quick. Try adding canary.') : k.leak ? 'The stolen key expired long ago.' : k.db ? 'The old column is still there, so you can roll back at once.' : k.half || k.reg || k.rush ? 'You just broke it, and nobody on the team had to wait.' : 'Add people to the team until a block turns red.'}</p></div>`;
  return html`<div class="lab-ver" role="status"><p><b>${n.name}.</b> ${n.why}</p>${lv > 0 && html`<p class="lab-q">${n.q}</p>`}${lv > 1 && html`<p>${n.a} <a href=${'#c-' + n.id}>Open the ${byId[n.id].en} model</a></p>`}
    ${lv < 2 && html`<button class="lab-link" onClick=${() => { sfx('tap'); setLv(lv + 1); }}>${lv ? 'See the fix' : 'Hint'}</button>`}</div>`;
}
