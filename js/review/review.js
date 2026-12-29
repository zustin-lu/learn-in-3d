import { html, useState, useEffect, useRef, Icon, Quiz, cx, sfx, useStore } from '../ui/bits.js';
import { CONCEPTS, byId, load } from '../concepts/index.js';
import { STEPS } from '../journey/steps.js';
import { INCIDENTS } from './incidents.js';
import { KidQuiz, Na, Probe } from '../teach/teach.js';
import { S, review, update, GAPS, DAY, today as day } from '../store.js';

const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cidOf = card => { const [a, b] = card.split(':'); return a === 'inc' ? INCIDENTS[b]?.a[0] : byId[a] ? a : null; };
// Trộn chương: bốc lần lượt mỗi chương một thẻ để não phải đổi ngữ cảnh.
export function interleave(ids) {
  const by = {}; for (const x of mix(ids)) (by[byId[cidOf(x)].ch] ||= []).push(x);
  const out = [], rows = mix(Object.values(by)); while (out.length < ids.length) for (const r of rows) if (r.length) out.push(r.pop());
  return out;
}
/** Dựng thẻ từ id. Khái niệm chưa tải được thì bỏ qua. */
async function deck(ids) {
  const need = [...new Set(ids.filter(x => !x.startsWith('inc:')).map(cidOf))], got = {};
  await Promise.all(need.map(id => load(id).then(c => { got[id] = c; }, () => {})));
  return ids.map(id => {
    const cid = cidOf(id), k = id.split(':')[1];
    if (id.startsWith('inc:')) { const x = INCIDENTS[k]; return x && { id, cid, m: x.m, q: { q: x.s, a: x.a.map(a => `${byId[a].vi} (${byId[a].en})`), ok: 0, why: x.why } }; }
    const c = got[cid]; if (!c) return null;
    if (k === 'day') { const gi = S.teach[cid]?.gaps[0] ?? Math.random() * c.gaps.length | 0; return { id, cid, gi, day: c.gaps[gi] }; }
    return k === 'say' ? { id, cid, say: c } : k === 'kid' ? { id, cid, kid: c } : c.quiz[k] && { id, cid, q: c.quiz[k] };
  }).filter(Boolean);
}
const dueIds = s => Object.keys(s.srs).filter(k => cidOf(k) && s.srs[k].due <= Date.now());
const cardsOf = id => ['kid', 0, 1, 2, 'day', 'say'].map(k => `${id}:${k}`);
// Đã học: xem trong Sổ tay hoặc đã đi qua trong hành trình.
export const learned = s => [...new Set([...Object.keys(s.seen), ...STEPS.filter((x, n) => s.j.done[n]).map(x => x.c)])].filter(id => byId[id]);
// Vừa sai: làm lại được ngay, không phải đợi tới hạn.
export const wrongIds = s => Object.keys(s.srs).filter(k => cidOf(k) && s.srs[k].box === 0 && s.srs[k].bad);
const freshIds = s => learned(s).flatMap(cardsOf).filter(k => !s.srs[k]);
const quota = s => Math.max(0, Math.max(4, 10 - dueIds(s).length) - Object.values(s.srs).filter(c => c.d === day()).length); // thẻ mới còn lại trong ngày
const isNew = s => !learned(s).length && !Object.keys(s.srs).length;
const today = s => { const due = dueIds(s); return isNew(s) ? ['client-server:0', 'dns:0', 'database:0', 'client-server:1', 'database:1'] : interleave([...mix(due).slice(0, 14), ...mix(freshIds(s)).slice(0, quota(s))]); };

let live = null; // phiên đang làm dở
export function Review() {
  const s = useStore(), [run, setRun] = useState(live), [busy, setBusy] = useState(false), [msg, setMsg] = useState('');
  const start = async (name, ids, exam) => { sfx('tap'); setBusy(true); setMsg(''); const cards = await deck(ids); setBusy(false); if (cards.length) setRun(live = { name, cards: exam ? cards.slice(0, 10) : cards, exam, key: Date.now() }); else setMsg('Chưa tải được câu hỏi nào. Kiểm tra mạng rồi thử lại.'); };
  if (run) return html`<${Run} ...${run} key=${run.key} exit=${() => setRun(live = null)} />`;
  const due = dueIds(s).length, fresh = freshIds(s).length, known = learned(s), wrong = wrongIds(s), first = isNew(s), n = first ? 5 : Math.min(14, due) + Math.min(fresh, quota(s));
  const incs = () => { const all = INCIDENTS.map((_, i) => 'inc:' + i), rank = k => { const c = s.srs[k]; return !c ? 1 : c.due <= Date.now() ? 0 : 2 + c.box; }; return interleave(mix(all).sort((a, b) => rank(a) - rank(b)).slice(0, 8)); };
  const says = () => interleave(mix(known.length ? known : ['client-server', 'dns', 'database']).slice(0, 6).map(id => id + ':say'));
  const asks = () => mix(known.length ? known : ['client-server', 'dns', 'database']).sort((a, b) => (s.teach[b]?.gaps.length || 0) - (s.teach[a]?.gaps.length || 0)).slice(0, 6).map(id => id + ':day');
  const exam = () => interleave([...mix(CONCEPTS).slice(0, 9).map(c => `${c.id}:${Math.random() * 3 | 0}`), ...mix(INCIDENTS.map((_, i) => 'inc:' + i)).slice(0, 5)]);
  const boxes = GAPS.map((_, b) => Object.values(s.srs).filter(c => c.box === b).length), top = Math.max(4, ...boxes);
  const weak = Object.entries(Object.entries(s.srs).reduce((o, [k, c]) => { const id = cidOf(k); if (id && c.bad) o[id] = (o[id] || 0) + c.bad; return o; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 6);
  return html`<main class="page rv"><section class="rv-hero"><div><h1>Ôn tập</h1>
      <p class="rv-big"><b>${n}</b> ${first ? 'câu khởi động' : n ? 'thẻ cho hôm nay' : 'thẻ. Hôm nay xong rồi'}</p>
      <p class="lead">${first ? 'Đoán trước khi học giúp nhớ lâu hơn. Sai cũng không sao.' : n ? due ? `${Math.min(14, due)} thẻ tới hạn, còn lại là thẻ mới từ những gì bạn đã học.` : 'Thẻ mới từ những gì bạn đã học, trộn các chương.' : 'Học thêm một khái niệm hoặc thử một trò bên dưới.'}</p>
      <div class="row">${wrong.length > 0 && html`<button class="btn main" disabled=${busy} onClick=${() => start('Câu vừa sai', interleave(wrong))}>Ôn ${wrong.length} câu vừa sai<${Icon} n="reset" s=${18} /></button>`}${n > 0 && html`<button class=${cx('btn', wrong.length ? 'soft' : 'main')} disabled=${busy} onClick=${() => start(first ? 'Khởi động' : 'Phiên hôm nay', today(s))}>${busy ? 'Đang lấy thẻ…' : wrong.length ? 'Phiên hôm nay' : 'Bắt đầu'}<${Icon} n="next" s=${18} /></button>`}</div>${msg && html`<p class="why bad" role="status">${msg}</p>`}</div>
      <figure class=${cx('rv-boxes', !Object.keys(s.srs).length && 'zero')}><div>${boxes.map((v, b) => html`<div key=${b}><b>${v}</b><i style=${`height:${v ? 14 + 86 * v / top : 5}%`}></i><span>${b ? GAPS[b] + ' ngày' : 'Vừa sai'}</span></div>`)}</div><figcaption>Nhớ thì thẻ nhảy sang hộp bên phải, lâu hơn mới hỏi lại. Quên thì về đầu.</figcaption></figure></section>
    <section class="rv-modes">${[['na', 'Bé Na hỏi vặn', 'Trả lời bằng lời thường, chỗ hổng cũ hỏi trước', () => start('Bé Na hỏi vặn', asks())], ['alert', 'Nhìn sự cố, chọn thuốc', '8 ca bệnh có triệu chứng và số liệu', () => start('Nhìn sự cố, chọn thuốc', incs())], ['sound', 'Nói thành tiếng', `${Math.min(6, known.length) || 3} khái niệm, nói vài câu như đang phỏng vấn`, () => start('Nói thành tiếng', says())], ['clock', 'Thi thử 10 câu', s.iv.exam ? `Trộn cả 8 chương. Cao nhất ${s.iv.exam.best}/10` : 'Trộn cả 8 chương, chấm điểm cuối bài', () => start('Thi thử', exam(), true)]].map(([ic, t, d, f]) => html`<button key=${t} disabled=${busy} onClick=${f}>${ic === 'na' ? html`<${Na} s=${40} />` : html`<${Icon} n=${ic} s=${26} />`}<span><b>${t}</b><small>${d}</small></span><${Icon} n="next" s=${20} /></button>`)}</section>
    ${weak.length > 0 && html`<section><h2>Hay sai</h2><ul class="rv-weak">${weak.map(([id, v]) => html`<li key=${id}><a href=${'#kn-' + id}><b>${byId[id].vi}</b><span>sai ${v} lần</span></a></li>`)}</ul></section>`}
    <${Numbers} /></main>`;
}

function Run({ name, cards, exam, exit }) {
  const [log, setLog] = useState(live.log || []), [i, setI] = useState(log.length), c = cards[i], head = useRef(); if (live) live.log = log;
  const mark = ok => { review(c.id, ok); if (c.day) update(s => { const t = s.teach[c.cid]; if (t) t.gaps = [...t.gaps.filter(x => x !== c.gi), ...(ok ? [] : [c.gi])]; }); setLog(l => [...l, { ...c, ok }]); };
  const next = () => { sfx('tap'); setI(i + 1); head.current?.closest('.page')?.scrollTo(0, 0); };
  const good = log.filter(x => x.ok).length;
  useEffect(() => { if (c) return; sfx('win'); if (exam && good > (S.iv.exam?.best || 0)) update(s => { s.iv.exam = { best: good }; }); }, [c]);
  const Next = html`<${Go} on=${next} last=${i + 1 >= cards.length} cid=${c?.cid} />`;
  return html`<main class="page rv"><div class="rv-run"><div class="rv-bar" ref=${head}><button class="iconbtn" onClick=${exit} aria-label="Thoát"><${Icon} n="x" /></button><progress value=${i} max=${cards.length} aria-label="Tiến độ"></progress><span>${Math.min(i + 1, cards.length)}/${cards.length}</span></div>
    ${!c ? html`<div class="done"><b>${good}/${cards.length}</b><p>${good === cards.length ? 'Không trượt câu nào. Lần sau sẽ hỏi thưa hơn.' : 'Thẻ sai sẽ quay lại sau ~10 phút, thẻ đúng thì lâu hơn.'}</p>
        ${good < cards.length && html`<ul class="rv-weak">${[...new Set(log.filter(x => !x.ok).map(x => x.cid))].map(id => html`<li key=${id}><a href=${'#kn-' + id}><b>${byId[id].vi}</b><span>Xem mô hình</span></a></li>`)}</ul>`}<button class="btn main" onClick=${exit}>Xong</button></div>`
      : c.say ? html`<${Say} key=${c.id} c=${c.say} mark=${mark} next=${next} />`
        : c.day ? html`<div key=${c.id} class="tab"><p class="hint">${name}: ${byId[c.cid].vi}</p><${Probe} g=${c.day} on=${ok => { mark(ok); next(); }} /></div>`
        : c.kid ? html`<div key=${c.id} class="tab"><p class="hint">${byId[c.cid].vi}. Câu nào dễ hiểu nhất với bé Na, 7 tuổi?</p><${KidQuiz} c=${c.kid} onDone=${mark} foot=${Next} /></div>`
        : html`<div key=${c.id} class="tab"><p class="hint">${name}${c.m || exam ? '' : `, chương ${byId[c.cid].ch}`}</p>${c.m && html`<dl class="rv-sym">${c.m.map(([a, b]) => html`<div key=${a}><dt>${a}</dt><dd>${b}</dd></div>`)}</dl>`}<${Quiz} q=${c.q} onDone=${mark} foot=${Next} /></div>`}</div></main>`;
}
// Nút tiếp nhận focus ngay để bấm Enter là đi.
const Go = ({ on, last, cid }) => { const r = useRef(); useEffect(() => r.current?.focus({ preventScroll: true }), []); return html`<div class="rv-go"><a href=${'#kn-' + cid}>Mở mô hình ${byId[cid].en}</a><button ref=${r} class="btn main" onClick=${on}>${last ? 'Xem kết quả' : 'Câu tiếp'}</button></div>`; };
function Say({ c, mark, next }) {
  const [open, setOpen] = useState(false), [tick, setTick] = useState({}), said = Object.values(tick).filter(Boolean).length, done = ok => { sfx(ok ? 'good' : 'bad'); mark(ok); next(); };
  return html`<div class="tab rv-say"><p class="hint">Nói thành tiếng, ba ý, mỗi ý một câu</p><h2>${c.vi}</h2><p class="en">${c.en}</p><p>Nó là gì, dùng khi nào, và phải trả giá gì?</p>
    ${!open ? html`<button class="btn main" onClick=${() => { sfx('tap'); setOpen(true); }}>Nói xong, mở đáp án</button>`
      : html`<div class="tab"><p class="hint">Đánh dấu ý bạn đã nói được, dùng từ khác cũng tính.</p><div class="rv-tick">${[['Là gì', c.gist], ['Dùng khi', c.when[0]], ['Cái giá', c.cost[0]]].map(([t, v], i) => html`<label key=${t}><input type="checkbox" checked=${!!tick[i]} onChange=${e => { sfx('tap'); setTick(o => ({ ...o, [i]: e.target.checked })); }} /><span><b>${t}</b>${v}</span></label>`)}</div>
        <p class="hint">Ghép lại, một câu nói mẫu:</p><blockquote class="say">${c.say}</blockquote><button class="btn main" onClick=${() => done(said >= 2)}>${said >= 2 ? `Được ${said}/3 ý, tiếp` : `Được ${said}/3 ý, hỏi lại sau`}</button></div>`}</div>`;
}

// Bảng số: thang log, mỗi vạch gấp 10 lần vạch trước.
const LAT = [['Đọc RAM', 1e-7, '~100 ns'], ['Đọc SSD', 1e-4, '~0,1 ms'], ['Khứ hồi cùng trung tâm dữ liệu', 5e-4, '~0,5 ms'], ['Hỏi Redis', 1e-3, '~1 ms'], ['Query có index', 5e-3, '~5 ms'], ['Đĩa quay tìm chỗ', 1e-2, '~10 ms'], ['Việt Nam tới Singapore, khứ hồi', 4e-2, '~40 ms'], ['Việt Nam tới Mỹ, khứ hồi', .2, '~200 ms'], ['Người dùng bắt đầu mất mạch', 1, '~1 s']];
const QPS = [['Một server ứng dụng', 1e3, '~1 nghìn/s'], ['Một Postgres, query đơn giản', 1e4, '~10 nghìn/s'], ['Một Redis', 1e5, '~100 nghìn/s'], ['Một broker Kafka', 5e5, '~vài trăm nghìn/s']];
const MATH = [['Một ngày có bao nhiêu giây?', '~100 nghìn (86.400)'], ['1 triệu request mỗi ngày', '~12 mỗi giây'], ['Giờ cao điểm so với trung bình', '~2 tới 5 lần'], ['99,9% sống', 'chết ~9 giờ mỗi năm'], ['99,99% sống', 'chết ~53 phút mỗi năm'], ['2¹⁰', '~1 nghìn (KB)'], ['2²⁰', '~1 triệu (MB)'], ['2³⁰', '~1 tỷ (GB)'], ['2⁴⁰', '~1 nghìn tỷ (TB)']];
function Numbers() {
  const [hide, setHide] = useState(false), [seen, setSeen] = useState({});
  const val = (k, v) => hide && !seen[k] ? html`<button class="rv-q" onClick=${() => { sfx('tap'); setSeen(o => ({ ...o, [k]: 1 })); }}>Đoán rồi mở</button>` : html`<b>${v}</b>`;
  const chart = (rows, lo, hi) => html`<div class="rv-log" style=${`--n:${Math.log10(hi / lo)}`}>${rows.map(([n, x, v]) => html`<div key=${n}><span>${n}</span>${val(n, v)}<i>${hide && !seen[n] ? null : html`<em style=${`width:${Math.max(1.5, 100 * Math.log10(x / lo) / Math.log10(hi / lo))}%`}></em>`}</i></div>`)}</div>`;
  return html`<section class="rv-nums"><div class="rv-nh"><h2>Con số cần nhớ</h2><button class="btn soft" aria-pressed=${hide} onClick=${() => { sfx('tap'); setHide(!hide); setSeen({}); }}><${Icon} n="eye" s=${18} />${hide ? 'Hiện hết' : 'Che số để đoán'}</button></div>
    <p class="hint">Ước lượng để tính nhẩm trên bảng trắng. Cứ dài thêm một ô là gấp 10 lần.</p>
    <div class="rv-cols"><div><h3>Mất bao lâu</h3>${chart(LAT, 1e-8, 1)}</div><div><h3>Chịu được bao nhiêu</h3>${chart(QPS, 10, 1e6)}<h3>Tính nhẩm</h3><dl class="rv-math">${MATH.map(([a, b]) => html`<div key=${a}><dt>${a}</dt><dd>${val(a, b)}</dd></div>`)}</dl></div></div></section>`;
}
