import { html, useState, useEffect, useRef, Icon, cx, sfx, useStore } from 'app/ui/bits.js';
import { Frame, newKit, useStats, useNote } from 'app/ui/scene.js';
import { award, update } from 'app/store.js';
import { simulate, START, FINE, TESTS, LANES, RUNNERS, MODES, MISSIONS, missionCfg, reached, won } from './sim.js';
import { byId } from '../concepts/index.js';

const num = n => Math.round(n).toLocaleString('vi'), dec = v => v.toLocaleString('vi', { maximumFractionDigits: v < 10 ? 1 : 0 });
const span = v => v < 60 ? Math.round(v) + ' phút' : v < 1440 ? dec(v / 60) + ' giờ' : dec(v / 1440) + ' ngày';
const pct = v => v > 0 && v < .01 ? '< 1%' : Math.round(v * 100) + '%', usd = v => '$' + num(v);
const DEAD = 'dead', TEST = ['không có', 'ít', 'vừa', 'nhiều'], MODE = ['mỗi tháng', 'mỗi ngày', 'tự ra'];

// Sơ đồ 3D suy ra từ cấu hình + kết quả mô phỏng: hàng trên đi từ người viết tới máy CI, hàng dưới đi ngược về tay khách.
function topo(c, r, small, C) {
  const nodes = {}, links = [], neck = r.neck?.at, rate = Math.min(9, Math.max(.5, Math.log2(c.team + 1) * (c.kill.rush ? 1.6 : 1)));
  const add = (id, k, x, z, o = {}) => { nodes[id] = { k, x, z, ...o }; return id; }, link = (a, b, o = {}) => links.push([a, b, { rate, ...o }]);
  const jam = r.load >= .9, out = Math.min(rate, Math.max(.3, Math.log2(r.perDay + 1) * 1.4)), late = r.leak || c.kill.bug || r.cfr > .3;
  add('dev', 'dev', -7.6, -2.2, { n: c.team < 3 ? 1 : c.team < 20 ? 3 : 5, name: num(c.team) + ' người' });
  add('repo', 'repo', -4.2, -2.2, { name: 'Kho code' }); link('dev', 'repo');
  let prev = 'repo'; if (c.review) { add('gate', 'gate', -1.2, -2.2, { name: 'Người đọc PR', st: neck === 'gate' ? 'hot' : undefined }); link(prev, 'gate'); prev = 'gate'; }
  add('ci', 'ci', 2, -2.2, { name: r.up > 1 ? `CI × ${r.up} máy` : 'Máy CI', load: r.up ? Math.min(9.99, r.load) : undefined, st: r.up ? jam || neck === 'ci' ? 'hot' : undefined : DEAD }); link(prev, 'ci', { jam });
  if (jam) { add('q', 'queue', -.6, -5.6, { name: 'Việc xếp hàng', n: 9, st: 'hot' }); link('q', 'ci', { oneway: true, jam: true }); }
  if (c.cache) { add('cache', 'cache', 2.4, -5.6, { name: 'Cache' }); link('ci', 'cache', { color: C.purple }); }
  else if (c.kill.reg) { add('lib', 'lib', 2.4, -5.6, { name: 'Kho thư viện chậm', st: 'hot' }); link('lib', 'ci', { slow: true, color: C.purple }); }
  prev = 'ci'; if (c.tests) { add('test', 'test', 5.6, -2.2, { name: c.lanes > 1 ? `Test × ${c.lanes} làn` : 'Test', st: neck === 'test' ? 'hot' : r.flaky > .1 ? 'warm' : undefined }); link(prev, 'test'); prev = 'test'; }
  // Hàng dưới, chia đều từ phải sang trái
  const row = [c.artifact ? ['pack', 'registry', 'Kho hộp'] : ['pack', 'build', 'Build lại mỗi nơi']];
  if (c.staging) row.push(['stg', 'staging', 'Tiệm thử']); if (c.board) row.push(['board', 'approve', 'Hội đồng duyệt']);
  row.push(['rel', ['dev', 'button', 'bot'][c.mode], ['Chép tay mỗi tháng', 'Bấm nút mỗi ngày', 'Tự ra bản'][c.mode]]); if (c.canary) row.push(['lb', 'lb', '5% khách trước']);
  row.push(['prod', c.team > 20 ? 'cluster' : 'server', 'Tiệm thật'], ['users', 'users', late ? `${pct(r.hurt)} dính lỗi` : 'Khách']);
  row.forEach(([id, k, name], i) => { add(id, k, 7 - i * 14.6 / (row.length - 1), 2.2, { name, st: neck === id ? 'hot' : id === 'prod' && late ? (c.canary && !r.leak ? 'warm' : 'hot') : id === 'users' && late && !c.canary ? 'hot' : undefined, ...(id === 'users' ? { n: 9 } : id === 'rel' && !c.mode ? { n: 1 } : {}) }); link(prev, id, { rate: i ? out : rate, slow: id === 'board', oneway: true }); prev = id; });
  const px = nodes.prod.x;
  if (c.monitor) { add('mon', 'monitor', px + 1.5, 5.6, { name: 'Giám sát', st: late ? 'good' : undefined }); link('prod', 'mon', { color: C.purple }); }
  if (c.rollback) { add('back', 'sync', px + 5, 5.6, { name: r.stuck ? 'Lùi không được' : 'Lùi bản', st: r.stuck ? DEAD : late ? 'good' : undefined }); link('prod', 'back', { color: C.orange, oneway: true, off: !late || r.stuck }); link('back', 'pack', { color: C.orange, oneway: true, off: !late || r.stuck }); }
  if (c.expand || c.kill.db) { add('db', 'db', px - 1.6, 5.6, { name: c.expand ? 'Đổi hai bước' : 'Đã xóa cột', st: r.stuck ? 'hot' : undefined }); link('prod', 'db', {}); }
  if (c.oidc) { add('idp', 'idp', 7.4, 5.6, { name: 'Chìa tạm' }); link('idp', 'rel', { color: C.yellow }); }
  if (c.kill.leak) { add('thief', 'thief', -7.4, 5.6, { name: c.oidc ? 'Chìa đã hết hạn' : 'Vào được tiệm', st: c.oidc ? DEAD : 'hot' }); if (!c.oidc) link('thief', 'users', { color: C.red }); }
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
  ['Kiểm', [['tests', 'Test', 'test', TESTS, TEST], ['lanes', 'Làn chạy song song', 'test', LANES], ['cache', 'Cache thư viện', 'cache'], ['runners', 'Số máy CI', 'ci', RUNNERS], ['calm', 'Cách ly test chập chờn', 'test']]],
  ['Đóng hộp và duyệt', [['review', 'Người đọc PR', 'gate'], ['artifact', 'Build một lần', 'registry'], ['staging', 'Tiệm thử (staging)', 'staging'], ['board', 'Hội đồng duyệt', 'approve']]],
  ['Ra bản', [['mode', 'Ra bản', 'button', MODES, MODE], ['canary', 'Canary 5%', 'lb'], ['monitor', 'Giám sát', 'monitor'], ['rollback', 'Lùi bản', 'sync'], ['expand', 'Đổi database hai bước', 'db'], ['oidc', 'Chìa tạm (OIDC)', 'idp']]],
];
const SAY = { calm: 'Test lúc xanh lúc đỏ được tách ra, không chặn ai nữa, và có người lo sửa.', review: 'Một đồng đội đọc thay đổi trước khi gộp.', artifact: 'Build một lần, nơi nào cũng dùng đúng hộp đó.', board: 'Người ngoài đội họp mỗi tuần để duyệt.', canary: '5% khách dùng bản mới trước, ổn mới mở rộng.', rollback: 'Bản mới hỏng thì bày lại hộp cũ trong kho.', expand: 'Thêm cột mới trước, xóa cột cũ ở lần ra bản sau.', oidc: 'Mỗi lượt chạy xin một chìa mới, xong việc là hết hạn.', lanes: 'Chia test ra nhiều máy chạy cùng lúc. Mỗi làn cần một máy.', runners: 'Máy làm việc cho CI. Thiếu thì việc xếp hàng, thừa thì tốn tiền.', mode: 'Mỗi tháng chép tay, mỗi ngày bấm nút, hay xanh là tự ra.', tests: 'Càng nhiều test càng bắt được nhiều lỗi, và càng lâu.' };
const CHAOS = [['rush', '10 giờ sáng, cả đội cùng đẩy', 'Lượt chạy CI tăng gấp ba.'], ['half', 'Rút điện nửa số máy CI', 'Một nửa máy tắt đột ngột.'], ['reg', 'Kho thư viện bên ngoài chậm', 'Mỗi lượt tải thư viện mất ~30 phút.'], ['bug', 'Một lỗi nặng lọt qua test', 'Lỗi này không test nào bắt được. Ai sẽ dính?'], ['db', 'Bản hỏng vừa xóa cột database', 'Code cũ cần cột đó. Còn lùi được không?'], ['leak', 'Lộ chìa khóa của dây chuyền', 'Có người nhặt được chìa trong log.']];
const GOALS = { ci: v => `chờ CI dưới ${span(v)}`, lead: v => `tới khách trong ${span(v)}`, cfr: v => `bản hỏng dưới ${pct(v)}`, rec: v => `khôi phục dưới ${span(v)}`, hurt: v => `dưới ${pct(v)} khách dính lỗi`, usd: (v, r) => `tiền máy dưới ${usd(v)}, đang ${usd(r.usd)}` };
const TABS = [['ghep', 'Ghép'], ['pha', 'Phá'], ['nv', 'Nhiệm vụ']];

export function Lab() {
  const s = useStore(), [c, setC] = useState(() => ({ ...START, kill: {} })), [tab, setTab] = useState('ghep'), [mi, setMi] = useState(null), [flash, setFlash] = useState(false);
  const [stats, setStat] = useStats([['ci', 'Chờ CI'], ['lead', 'Code tới khách'], ['cfr', 'Bản hỏng'], ['rec', 'Khôi phục']]), [note, setNote] = useNote();
  const w = useRef(), key = useRef(''), last = useRef({}), [info, setInfo] = useState({}), m = mi && MISSIONS.find(x => x.id === mi), goal = m ? m.goal : FINE, r = simulate(c, goal), ok = reached(r, goal), win = m && won(r, m.goal);
  last.current = { c, r, info };
  const draw = () => { const W = w.current; if (!W) return; const { c, r } = last.current, st = W.k.stage, t = topo(c, r, st.w < 620, W.k.C), k = keyOf(t); if (k !== key.current) { key.current = k; W.set(t); const f = W.k.fit, b = f.box; f.box = [b[0] * 1.02, 1.8, b[2] * .92]; f.pol = .98; st.rig.fit(f); } else refresh(W, t); };
  useEffect(() => {
    let kit, on = true;
    Promise.all([newKit({ packets: 420 }), import('app/world/world.js'), import('../world/models.js')]).then(([k, { World }, { KINDS }]) => {
      if (!on) return k.dispose(); kit = k; last.current.info = KINDS; setInfo(KINDS);
      w.current = new World(k, { onTap: (id, d, K) => { sfx('tap'); setNote(`${d.name || K.name}: ${K.what}`); } });
      k.stage.show(k, true); draw(); setNote('8 người, mỗi tháng chép tay ra một bản. Tìm chỗ nghẽn rồi gỡ.');
    }).catch(e => console.error(e));
    return () => { on = false; w.current = null; key.current = ''; kit?.dispose(); };
  }, []);
  useEffect(() => {
    draw(); const tone = (k, warn) => k in goal ? ok[k] ? 'good' : !m && r[k] <= warn ? 'warn' : 'bad' : '';
    setStat('ci', r.ci >= 479 ? '> 8 giờ' : span(r.ci), tone('ci', 30)); setStat('lead', span(r.lead), tone('lead', 10080)); setStat('cfr', pct(r.cfr), tone('cfr', .3)); setStat('rec', span(r.rec), tone('rec', 360));
  }, [c, mi]);
  useEffect(() => {
    if (!win) return setFlash(false);
    const t = setTimeout(() => { // giữ được mốc 0,6 giây mới tính, tránh lướt qua khi đang bấm
      setFlash(true); sfx('win'); setNote('Đạt hết các mốc!', 'good');
      w.current?.cheer('prod');
      if (!last.current.done?.[mi] && !s.iv['lab:' + mi]) { update(x => { x.iv['lab:' + mi] = { best: 1 }; }); award(25); }
    }, 600);
    return () => clearTimeout(t);
  }, [win, mi]);
  const set = (o, say) => { sfx('tap'); setC(p => ({ ...p, ...o })); if (say) setNote(say); };
  const explain = (k, id, t) => { const K = info[k]; if (SAY[id]) setNote(`${t}: ${SAY[id]}`); else if (K) setNote(`${K.name}: ${K.what}`); };
  const start = x => { sfx('pop'); setMi(x.id); setC(missionCfg(x)); setNote(x.text); setTab('ghep'); };
  const free = () => { setMi(null); setC({ ...START, kill: {} }); setNote('Tự do: ghép gì cũng được, xem chỗ nghẽn chạy đi đâu.'); };
  const doneN = MISSIONS.filter(x => s.iv['lab:' + x.id]).length;

  return html`<${Frame} top=${stats} bottom=${note} cls="lab">
    <div class="lab-top">
      ${m ? html`<div class="lab-goal"><div class="lab-gh"><b>${m.name}</b><button class="lab-link" onClick=${free}>Thoát nhiệm vụ</button></div>
        <ul>${Object.keys(m.goal).map(k => [k, GOALS[k](m.goal[k], r)]).map(([k, t]) => html`<li key=${k} class=${ok[k] ? 'ok' : ''}><${Icon} n=${ok[k] ? 'check' : 'x'} s=${15} />${t}</li>`)}</ul></div>`
      : html`<label class="lab-users" for="lab-users"><span>Đội <b>${num(c.team)} người</b><small>Tiền máy ${usd(r.usd)}/tháng</small></span><input id="lab-users" type="range" min="0" max="2.4772" step="0.01" value=${Math.log10(c.team)} onInput=${e => { setNote(''); setC(p => ({ ...p, team: Math.max(1, Math.round(10 ** +e.target.value)) })); }} /></label>`}
      <${Verdict} r=${r} kill=${c.kill} win=${flash && win} next=${flash && win && MISSIONS.find(x => !s.iv['lab:' + x.id])} start=${start} key=${(r.neck?.at || '') + (r.neck?.id || '') + (r.neck?.q || '') + (flash && win)} />
      <div class="tabs" role="tablist">${TABS.map(([t, n]) => html`<button role="tab" key=${t} aria-selected=${tab === t} onClick=${() => { sfx('tap'); setTab(t); }}>${n}${t === 'nv' ? ` ${doneN}/${MISSIONS.length}` : ''}</button>`)}</div>
    </div>
    <div class="pbody lab-body">
      ${tab === 'ghep' && PARTS.map(([name, rows]) => html`<section key=${name}><h2>${name}</h2>${rows.map(([id, t, k, list, names]) => html`<div class="lab-row" key=${id}><button class="lab-name" onClick=${() => explain(k, id, t)} aria-label=${t + ': giải thích'}>${t}</button>${list ? html`<${Step} name=${t} list=${list} names=${names} v=${c[id]} on=${v => set({ [id]: v })} />` : html`<button class="lab-sw" role="switch" aria-checked=${c[id]} aria-label=${t} onClick=${() => { set({ [id]: !c[id] }); explain(k, id, t); }}><i></i></button>`}</div>`)}</section>`)}
      ${tab === 'ghep' && !m && html`<button class="btn ghost" onClick=${free}><${Icon} n="reset" s=${17} />Về ban đầu</button>`}
      ${tab === 'pha' && html`<p class="hint">Phá trước khi đời thật phá. Đoán xem khối nào đỏ, rồi hãy bấm.</p>${CHAOS.map(([id, t, say]) => { const lock = !!m?.start.kill?.[id]; return html`<button key=${id} class="lab-boom" aria-pressed=${!!c.kill[id]} disabled=${lock} onClick=${() => { sfx(c.kill[id] ? 'pop' : 'alarm'); setC(p => ({ ...p, kill: { ...p.kill, [id]: !p.kill[id] } })); setNote(c.kill[id] ? 'Đã sửa xong.' : say, c.kill[id] ? 'good' : 'bad'); }}><${Icon} n=${c.kill[id] ? 'reset' : 'bolt'} s=${18} /><span>${t}</span><small>${lock ? 'Đề bài' : c.kill[id] ? 'Bấm để sửa' : ''}</small></button>`; })}`}
      ${tab === 'nv' && MISSIONS.map(x => html`<button key=${x.id} class=${cx('lab-mis', mi === x.id && 'on')} onClick=${() => start(x)}><span class=${cx('lab-tick', s.iv['lab:' + x.id] && 'ok')}>${s.iv['lab:' + x.id] ? html`<${Icon} n="check" s=${16} />` : null}</span><span><b>${x.name}</b><small>${x.text}</small></span></button>`)}
    </div>
  </${Frame}>`;
}

function Step({ name, list, names, v, on }) {
  const i = list.indexOf(v);
  return html`<div class="lab-step"><button aria-label=${'Bớt ' + name} disabled=${i <= 0} onClick=${() => on(list[i - 1])}>−</button><output class=${names ? 'word' : ''} aria-live="polite">${names ? names[i] : v}</output><button aria-label=${'Thêm ' + name} disabled=${i >= list.length - 1} onClick=${() => on(list[i + 1])}>+</button></div>`;
}
// Chỗ nghẽn: triệu chứng luôn hiện, câu hỏi gợi ý và đáp án chỉ lộ khi người học bấm.
function Verdict({ r, win, next, start, kill: k }) {
  const [lv, setLv] = useState(0), n = r.neck;
  if (win) return html`<div class="lab-ver good" role="status"><p><b>Đạt nhiệm vụ.</b> Thử bỏ bớt linh kiện xem còn đạt không.</p>${next && html`<button class="btn main" onClick=${() => start(next)}>Tiếp: ${next.name}</button>`}</div>`;
  if (!n) return html`<div class="lab-ver good" role="status"><p><b>Dây chuyền chạy êm.</b> ${k.bug ? (r.hurt < 1 ? 'Lỗi lọt ra mà 95% khách không hề biết.' : 'Lỗi lọt ra, mọi khách dính, nhưng cứu lại rất nhanh. Thử thêm canary.') : k.leak ? 'Chìa bị nhặt được đã hết hạn từ lâu.' : k.db ? 'Cột cũ vẫn còn đó nên lùi được ngay.' : k.half || k.reg || k.rush ? 'Vừa bị phá mà cả đội không ai phải chờ.' : 'Thêm người vào đội cho tới khi có khối đỏ.'}</p></div>`;
  return html`<div class="lab-ver" role="status"><p><b>${n.name}.</b> ${n.why}</p>${lv > 0 && html`<p class="lab-q">${n.q}</p>`}${lv > 1 && html`<p>${n.a} <a href=${'#c-' + n.id}>Mở mô hình ${byId[n.id].en}</a></p>`}
    ${lv < 2 && html`<button class="lab-link" onClick=${() => { sfx('tap'); setLv(lv + 1); }}>${lv ? 'Xem cách xử' : 'Gợi ý'}</button>`}</div>`;
}
