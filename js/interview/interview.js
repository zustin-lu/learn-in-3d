import { html, useState, useEffect, useRef, useMemo, useStore, Icon, Quiz, Ask, cx, sfx, order } from '../ui/bits.js';
import { byId } from '../concepts/index.js';
import { S, update, award } from '../store.js';
import { PROBLEMS, KINDS, grade, sampleBoard } from './problems.js';
import { Board } from './board.js';

const STEPS = [['Hỏi rõ', 5], ['Ước lượng', 5], ['API, dữ liệu', 8], ['Vẽ', 17], ['Đào sâu', 10]];
const MAX = { ask: 20, est: 10, data: 10, draw: 45, deep: 15 };
const PART = [['ask', 'Hỏi rõ yêu cầu'], ['est', 'Ước lượng'], ['data', 'API và dữ liệu'], ['draw', 'Vẽ hệ thống'], ['deep', 'Đào sâu']];
const LEVEL = ['', 'Dễ', 'Vừa', 'Khó'], COLOR = ['', KINDS.svc.c, KINDS.client.c, KINDS.cache.c], LIST = [...PROBLEMS].sort((a, b) => a.level - b.level);
const FREE = 'tu-do';
let opened = null, clock0 = 0; // giữ đề đang mở khi người học ghé Sổ tay rồi quay lại

const total = r => Object.values(r?.parts || {}).reduce((a, b) => a + b, 0);
const save = (id, fn) => update(s => { const r = s.iv[id] = { best: 0, step: 0, ...s.iv[id] }; r.parts ||= {}; fn(r); });
function score(id, part, ratio) {
  const before = S.iv[id]?.best || 0;
  save(id, r => { r.parts[part] = Math.round(MAX[part] * ratio); r.best = Math.max(r.best, total(r)); });
  const gain = S.iv[id].best - before; if (gain > 0) award(Math.ceil(gain / 2));
}
const num = n => n >= 1e9 ? (n / 1e9).toLocaleString('vi', { maximumFractionDigits: 1 }) + ' tỷ' : n >= 1e6 ? (n / 1e6).toLocaleString('vi', { maximumFractionDigits: 1 }) + ' triệu' : n >= 1e4 ? Math.round(n / 1e3).toLocaleString('vi') + ' nghìn' : n >= 10 ? Math.round(n).toLocaleString('vi') : n > 0 && n < .1 ? 'dưới 0,1' : n.toLocaleString('vi', { maximumFractionDigits: 1 });
const bytes = kb => { let i = 0; while (kb >= 1000 && i < 5) { kb /= 1000; i++; } return kb < 1 && !i ? Math.round(kb * 1000) + ' byte' : kb.toLocaleString('vi', { maximumFractionDigits: kb < 10 ? 1 : 0 }) + ' ' + ['KB', 'MB', 'GB', 'TB', 'PB', 'EB'][i]; };
const Pic = ({ d, c, s = 20 }) => html`<i class="iv-ki" style=${`background:${c}`}><svg viewBox="0 0 24 24" width=${s} height=${s} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${d} /></svg></i>`;

export function Interview() {
  const s = useStore(), [id, set] = useState(opened), pick = x => { opened = x; clock0 = 0; set(x); };
  if (id === FREE) return html`<main class="iv"><header class="iv-top"><button class="iconbtn" aria-label="Về danh sách đề" onClick=${() => pick(null)}><${Icon} n="back" /></button><b class="iv-name">Bảng trắng tự do</b><${Clock} /></header><${Draw} id=${FREE} /></main>`;
  const p = PROBLEMS.find(x => x.id === id); if (p) return html`<${Session} key=${id} p=${p} r=${s.iv[id] || {}} close=${() => pick(null)} open=${pick} />`;
  const done = PROBLEMS.filter(x => (s.iv[x.id]?.best || 0) >= 70).length;
  return html`<main class="page"><h1>Phòng phỏng vấn</h1><p class="lead">Chọn một đề và làm như thật: hỏi, tính, vẽ, bảo vệ. ${done ? `Bạn đã vững ${done}/12 đề.` : 'Bắt đầu từ đề dễ.'}</p>
    <button class="iv-free" onClick=${() => pick(FREE)}><${Icon} n="board" s=${26} /><span><b>Bảng trắng tự do</b>Vẽ bất cứ hệ thống nào, không chấm điểm.</span><${Icon} n="next" /></button>
    <ul class="iv-grid">${LIST.map(x => { const b = s.iv[x.id]?.best || 0, going = s.iv[x.id]?.step > 0; return html`<li key=${x.id}><button class="iv-card" onClick=${() => pick(x.id)}><${Pic} d=${x.ic} c=${COLOR[x.level]} s=${26} /><span class="iv-cn">${x.name}</span><span class="iv-ct">${x.tests}</span><span class="iv-cf"><em class=${'iv-l' + x.level}>${LEVEL[x.level]}</em>${b ? html`<b>${b} điểm</b>` : going ? html`<b>Đang làm</b>` : null}</span></button></li>`; })}</ul></main>`;
}
function Clock({ step }) {
  const [t0, put] = useState(clock0), setT0 = v => { clock0 = v; put(v); }, [now, setNow] = useState(Date.now());
  useEffect(() => { if (!t0) return; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, [t0]);
  if (!t0) return html`<button class="iv-clock" onClick=${() => { sfx('tap'); setT0(Date.now()); setNow(Date.now()); }}><${Icon} n="clock" s=${18} />Bấm giờ 45 phút</button>`;
  const left = Math.max(0, 2700 - Math.floor((now - t0) / 1000)), plan = 60 * STEPS.slice(0, step + 1).reduce((a, b) => a + b[1], 0), late = step != null && 2700 - left > plan;
  return html`<button class=${cx('iv-clock on', late && 'late')} onClick=${() => setT0(0)} aria-label="Tắt đồng hồ"><${Icon} n="clock" s=${18} /><b>${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}</b><span>${!left ? 'Hết giờ' : step == null ? 'Còn lại' : late ? 'Nên sang bước sau' : `Xong bước này khi còn ${45 - plan / 60} phút`}</span></button>`;
}

function Session({ p, r, close, open }) {
  const step = Math.min(r.step || 0, 5), go = i => { sfx('tap'); save(p.id, x => { x.step = i; }); }, parts = r.parts || {}, body = useRef();
  useEffect(() => { body.current?.scrollTo(0, 0); }, [step]);
  const next = (t, i) => html`<button class="btn main" onClick=${() => go(i)}>${t}<${Icon} n="next" s=${18} /></button>`, head = html`<header class="iv-top"><button class="iconbtn" aria-label="Về danh sách đề" onClick=${close}><${Icon} n="back" /></button><b class="iv-name">${p.name}</b><${Clock} step=${step} />
    <nav class="iv-steps" aria-label="Các bước">${STEPS.map(([t], i) => html`<button key=${t} aria-current=${step === i ? 'step' : null} onClick=${() => go(i)}><i>${parts[PART[i][0]] != null ? html`<${Icon} n="check" s=${14} />` : i + 1}</i><span>${t}</span></button>`)}</nav></header>`;
  if (step === 3) return html`<main class="iv">${head}<${Draw} key="d" id=${p.id} p=${p} next=${() => go(4)} /></main>`;
  return html`<main class="iv">${head}<div class="iv-body" ref=${body}><div class="iv-in2" key=${step}>
    ${step === 0 ? html`<${AskStep} p=${p} r=${r} next=${next('Sang ước lượng', 1)} />` : step === 1 ? html`<${Est} p=${p} parts=${parts} next=${next('Sang API, dữ liệu', 2)} />` : step === 2 ? html`<${Data} p=${p} parts=${parts} next=${next('Ra bảng vẽ', 3)} />` : step === 4 ? html`<${Deep} p=${p} r=${r} next=${next('Xem tổng kết', 5)} />` : html`<${Sum} p=${p} r=${r} go=${go} open=${open} />`}
  </div></div></main>`;
}

// 1. Hỏi rõ: có 4 lượt, câu nào cũng được trả lời, câu phí thì mất lượt.
function AskStep({ p, r, next }) {
  const asked = r.asked || [], done = r.askDone, left = 4 - asked.length, rows = useMemo(() => order(p.id + p.name, 7), [p]);
  const finish = a => { score(p.id, 'ask', a.filter(i => p.ask[i][1]).length / 4); };
  const ask = i => { const a = [...asked, i]; sfx(p.ask[i][1] ? 'pop' : 'bad'); save(p.id, x => { x.asked = a; if (a.length === 4) x.askDone = true; }); if (a.length === 4) finish(a); };
  const good = asked.filter(i => p.ask[i][1]).length, missed = rows.filter(i => p.ask[i][1] && !asked.includes(i));
  return html`<h1>Đừng vẽ vội, hỏi đã</h1><div class="iv-chat"><p class="iv-them">${p.brief}</p>${asked.map(i => html`<p class="iv-me" key=${'q' + i}>${p.ask[i][0]}</p><p class=${cx('iv-them', !p.ask[i][1] && 'waste')} key=${'a' + i}>${p.ask[i][2]}${!p.ask[i][1] && html`<b>Phí một lượt hỏi</b>`}</p>`)}</div>
    ${!done ? html`<h2>${asked.length ? `Còn ${left} lượt hỏi` : 'Bạn có 4 lượt hỏi. Hỏi gì trước?'}</h2><div class="opts">${rows.filter(i => !asked.includes(i)).map(i => html`<button class="opt" key=${i} onClick=${() => ask(i)}>${p.ask[i][0]}</button>`)}</div>
      ${asked.length > 0 && html`<button class="btn soft" onClick=${() => { save(p.id, x => { x.askDone = true; }); finish(asked); }}>Hỏi đủ rồi, chốt yêu cầu</button>`}`
      : html`<div class=${cx('why', good >= 3 ? 'good' : 'bad')}><b>Hỏi trúng ${good}/4.</b> ${good === 4 ? 'Đúng những câu làm thiết kế khác đi.' : 'Câu đáng hỏi là câu mà trả lời khác đi thì thiết kế cũng khác đi.'}</div>
      ${missed.length > 0 && html`<h2>Câu bạn bỏ lỡ</h2>${missed.map(i => html`<details class="deep" key=${i}><summary>${p.ask[i][0]}</summary><p>${p.ask[i][2]}</p></details>`)}`}
      <h2>Yêu cầu đã chốt</h2><div class="iv-scope"><div><b>Làm</b><ul class="yes">${p.scope.yes.map(t => html`<li key=${t}><${Icon} n="check" s=${18} />${t}</li>`)}</ul></div><div><b>Không làm</b><ul class="iv-out">${p.scope.no.map(t => html`<li key=${t}><${Icon} n="x" s=${18} />${t}</li>`)}</ul></div><div><b>Phải đạt</b><ul class="yes">${p.scope.quality.map(t => html`<li key=${t}><${Icon} n="bolt" s=${18} />${t}</li>`)}</ul></div></div><div class="iv-next">${next}</div>`}`;
}

// 2. Ước lượng: đoán hàng trước, rồi mới xem phép tính.
const MAG = ['hàng đơn vị', 'hàng chục', 'hàng trăm', 'hàng nghìn', 'hàng chục nghìn', 'hàng trăm nghìn', 'hàng triệu', 'hàng chục triệu', 'hàng trăm triệu'];
function Est({ p, parts, next }) {
  const [guess, setGuess] = useState(parts.est != null);
  const mag = useMemo(() => { const e = p.est, x = e.dau * e.per / 86400 * (e.flat ? 1 : 3), ok = Math.max(0, Math.floor(Math.log10(x))), lo = Math.min(MAG.length - 4, Math.max(0, ok - 1 - p.id.length % 2));
    return { keep: 1, q: `${num(e.dau)} × ${num(e.per)} lượt mỗi ngày. ${e.flat ? 'Mỗi giây' : 'Giờ cao điểm'} khoảng bao nhiêu lượt${e.flat ? '' : ' mỗi giây'}?`, a: MAG.slice(lo, lo + 4).map(t => 'H' + t.slice(1)), ok: ok - lo, why: `Một ngày có khoảng 100 nghìn giây, nên bỏ bớt 5 số 0${e.flat ? '' : ', rồi nhân 3 cho giờ cao điểm'}. Ra khoảng ${num(x)} mỗi giây.` }; }, [p]);
  const e = p.est, [d, setD] = useState(Math.log10(e.dau)), [per, setPer] = useState(e.per), [k, setK] = useState(Math.log10(e.kb));
  const round = x => { const m = 10 ** (Math.floor(Math.log10(x)) - 1); return Math.round(x / m) * m; }, dau = round(10 ** d), kb = round(10 ** k), day = dau * per, avg = day / 86400, w = day / (e.ratio || 1);
  const R = (id, t, v, min, max, step, val, f) => html`<label class="iv-r" for=${id}><span>${t}<b>${v}</b></span><input id=${id} type="range" min=${min} max=${max} step=${step} value=${val} onInput=${x => f(+x.target.value)} /></label>`;
  if (!guess) return html`<h1>Đoán hàng trước, tính sau</h1><p class="hint">Phỏng vấn chỉ cần đúng hàng: trăm, nghìn hay triệu.</p><${Quiz} q=${mag} foot=${html`<div class="iv-next"><button class="btn main" onClick=${() => setGuess(true)}>Xem phép tính<${Icon} n="next" s=${18} /></button></div>`} />`;
  return html`<h1>Tính nhẩm để biết khó ở đâu</h1><p class="hint">Kéo thử từng thanh. Phỏng vấn chỉ cần đúng hàng (nghìn hay triệu), không cần số lẻ.</p>
    <div class="iv-est"><div class="iv-rs">${R('iv-dau', e.dauL || 'Người dùng mỗi ngày (DAU)', num(dau), 3, 9, .05, d, setD)}${R('iv-per', e.perL, num(per), 1, e.perMax, Math.max(1, Math.round(e.perMax / 200)), per, setPer)}${R('iv-kb', e.kbL, bytes(kb), Math.log10(e.kb) - 1, Math.log10(e.kb) + 1, .05, k, setK)}</div>
      <dl class="iv-out2"><div><dt>Trung bình</dt><dd>${num(avg)}<small>/giây</small></dd><p>${num(dau)} × ${num(per)} ÷ 86.400</p></div>${!e.flat && html`<div class="hot"><dt>Giờ cao điểm</dt><dd>${num(avg * 3)}<small>/giây</small></dd><p>Lấy trung bình × 3</p></div>`}
        ${e.live ? html`<div><dt>Giữ trong RAM</dt><dd>${bytes(dau * kb)}</dd><p>Chỉ giữ bản mới nhất, ghi đè</p></div>` : html`<div><dt>Thêm mỗi năm</dt><dd>${bytes(w * kb * 365)}</dd><p>${e.ratio > 1 ? `Đọc:ghi = ${num(e.ratio)}:1, ghi ${num(w)}/ngày` : `Ghi ${num(w)} lần/ngày`}</p></div>`}</dl></div>
    <h2>Con số này bảo bạn làm gì?</h2><${Quiz} q=${e.quiz} onDone=${ok => { if (ok || parts.est == null) score(p.id, 'est', +ok); }} foot=${html`<div class="iv-next">${next}</div>`} />`;
}

// 3. API và dữ liệu
function Data({ p, parts, next }) {
  const [a, setA] = useState(parts.data != null), [b, setB] = useState(parts.data != null);
  const box = (t, tip, on, set, list) => html`<section class="iv-rev"><h2>${t}</h2>${on ? html`<ul class="iv-code">${list.map(x => html`<li key=${x}><code>${x}</code></li>`)}</ul>` : html`<p>${tip}</p>${p.level === 1 && html`<p class="hint">Ví dụ một dòng, bạn nói tiếp phần còn lại:</p><ul class="iv-code"><li><code>${list[0]}</code></li></ul>`}<button class="btn soft" onClick=${() => { sfx('pop'); set(true); }}><${Icon} n="eye" s=${18} />Tôi nói xong, mở đáp án</button>`}</section>`;
  return html`<h1>Nói thành tiếng trước, mở sau</h1><p class="hint">Tự nói ra được mới nhớ lâu. Không cần trùng từng chữ với đáp án.</p>
    <div class="iv-two">${box('API chính', `“${p.scope.yes[0]}” gọi API nào, gửi gì, nhận gì? Kể 2 đến 3 cái.`, a, setA, p.api)}${box('Dữ liệu', 'Lưu những bảng nào? Khóa của từng bảng là gì?', b, setB, p.data)}</div>
    <h2>Một lựa chọn phải bảo vệ được</h2><${Quiz} q=${p.dataQuiz} onDone=${ok => { if (ok || parts.data == null) score(p.id, 'data', +ok); }} foot=${html`<div class="iv-next">${next}</div>`} />`;
}

// 4. Vẽ
const PALETTE = Object.keys(KINDS), MODES = [['move', 'Chọn', 'V'], ['link', 'Nối', 'C'], ['pen', 'Bút', 'P']];
function Draw({ id, p, next }) {
  const host = useRef(), sam = useRef(), bd = useRef(), sb = useRef(), view = () => sample ? sb.current : bd.current, pend = useRef(null), [st, setSt] = useState({ mode: 'move', count: 0 }), [res, setRes] = useState(null), [sample, setSample] = useState(false), [wipe, setWipe] = useState(false);
  useEffect(() => {
    let t = 0; const flush = () => { clearTimeout(t); if (pend.current == null) return; const j = pend.current; pend.current = null; save(id, r => { r.board = j; }); };
    const b = bd.current = new Board(host.current, { data: S.iv[id]?.board, onState: setSt, onChange: j => { pend.current = j; clearTimeout(t); t = setTimeout(flush, 500); } }); b.state();
    addEventListener('pagehide', flush); return () => { b.destroy(); removeEventListener('pagehide', flush); flush(); };
  }, [id]);
  useEffect(() => { if (!sample) return; bd.current.select(null); const b = sb.current = new Board(sam.current, { data: sampleBoard(p, sam.current.clientWidth < sam.current.clientHeight * 1.15), readonly: true }); return () => b.destroy(); }, [sample]);
  useEffect(() => { if (res) bd.current.fit(); }, [res]); // khung hẹp lại khi mở kết quả
  const check = () => { bd.current.commitName?.(); bd.current.select(null); const g = grade(p, bd.current.dump()); setRes(g); setSample(false); sfx(g.score >= 80 ? 'win' : g.score >= 50 ? 'good' : 'bad'); score(id, 'draw', g.score / 100); };
  const node = st.sel?.t === 'n' && bd.current?.n.get(st.sel.id), kind = node && KINDS[node.k], ref = kind?.ref && byId[kind.ref];
  const tool = (n, t, f, off, key) => html`<button class="iv-tool" title=${key ? `${t} (${key})` : t} aria-label=${t} disabled=${off} onClick=${f}><${Icon} n=${n} /></button>`;
  return html`<div class=${cx('iv-draw', res && 'has')}>
    <div class="iv-pal" role="toolbar" aria-label="Linh kiện">${PALETTE.map(k => html`<button key=${k} onPointerDown=${e => { if (sample) setSample(false); bd.current.startPlace(e, k); }} onClick=${e => { if (e.currentTarget.dataset.drag) return; sfx('pop'); bd.current.add(k); }}><${Pic} d=${KINDS[k].d} c=${KINDS[k].c} /><span>${KINDS[k].n}</span></button>`)}</div>
    <section class="iv-stage"><div class="iv-canvas" ref=${host}></div>
      ${sample && html`<div class="iv-sample"><div ref=${sam}></div><ol>${p.walk.map(t => html`<li key=${t}>${t}</li>`)}</ol></div>`}
      ${!sample && !st.count && html`<div class="iv-empty"><b>${p ? p.brief : 'Bảng đang trống'}</b><span>Chạm một linh kiện để đặt. Chạm khối, bấm Nối, rồi chạm khối đích.</span></div>`}
      <div class="iv-tools">${!sample && html`<div class="seg" role="radiogroup" aria-label="Công cụ">${MODES.map(([m, t, k]) => html`<button key=${m} role="radio" aria-checked=${st.mode === m} title=${`${t} (${k})`} onClick=${() => bd.current.setMode(m)}>${t}</button>`)}</div><div class="iv-grp">${tool('undo', 'Hoàn tác', () => bd.current.undo(), !st.undo, 'Ctrl Z')}<span class="flip">${tool('undo', 'Làm lại', () => bd.current.undo(1), !st.redo, 'Ctrl Shift Z')}</span></div>`}
        ${sample && html`<button class="btn soft" onClick=${() => setSample(false)}><${Icon} n="back" s=${18} />Bài của tôi</button><button class="btn soft" onClick=${() => { setSample(false); setRes(null); bd.current.clear(); }}>Che đi, vẽ lại</button>`}
        ${p && html`<div class=${cx('iv-act', !st.count && 'none')}>${!sample && html`<button class="btn soft" onClick=${() => { sfx('tap'); setSample(true); }}>Bài mẫu</button><button class="btn main" disabled=${!st.count} onClick=${check}>Chấm bài</button>`}</div>`}</div>
      <div class="iv-zoom">${tool('map', 'Vừa khung', () => view().fit(), !st.count && !sample, 'F')}<button class="iv-tool z" aria-label="Phóng to" title="Phóng to (+)" onClick=${() => view().zoom(1.25)}><${Icon} n="plus" /></button><button class="iv-tool z" aria-label="Thu nhỏ" title="Thu nhỏ (-)" onClick=${() => view().zoom(.8)}><svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14" /></svg></button>${!sample && tool('trash', 'Xóa cả bảng', () => setWipe(true), !st.count && !st.undo)}</div>
      ${!sample && st.from ? html`<p class="iv-tip on" role="status">Chạm khối đích để nối. Chạm chỗ trống để thôi.</p>` : !sample && st.mode === 'link' ? html`<p class="iv-tip on">Kéo từ khối này sang khối kia, theo đường đi của yêu cầu. Queue thì kéo sang worker.</p>` : !sample && ref && html`<p class="iv-tip"><span><b>${kind.n}</b> ${ref.gist}</span><a href=${'#kn-' + kind.ref}>Xem mô hình</a></p>`}
    </section>
    ${res && html`<${Result} res=${res} close=${() => setRes(null)} sample=${() => setSample(true)} next=${next} />`}
    ${wipe && html`<${Ask} text="Xóa hết khối và nét vẽ trên bảng? Bấm hoàn tác vẫn lấy lại được." yes="Xóa bảng" onYes=${() => bd.current.clear()} onNo=${() => setWipe(false)} />`}</div>`;
}
function Result({ res, close, sample, next }) {
  const [open, setOpen] = useState({}), miss = res.items.filter(i => !i.ok), ok = res.items.filter(i => i.ok);
  useEffect(() => setOpen({}), [res]);
  return html`<aside class="iv-res" aria-label="Kết quả chấm"><button class="iconbtn" aria-label="Đóng kết quả" onClick=${close}><${Icon} n="x" /></button>
    <p class="iv-big" role="status"><b>${res.score}</b><span>${res.score >= 90 ? 'Vẽ thế này là tự tin lên bảng.' : res.score >= 60 ? 'Khung đã ổn, còn vài chỗ hở.' : 'Còn thiếu mấy khối chính. Đọc câu hỏi, tự vá rồi chấm lại.'}</span></p>
    ${miss.length > 0 && html`<h2>Người phỏng vấn sẽ hỏi</h2>${miss.map(i => html`<div class="iv-miss" key=${i.label}><p>${i.hint}</p>${open[i.label] ? html`<div class="iv-ans"><b>${i.label}.</b> ${i.ans} ${byId[i.ref] && html`<a href=${'#kn-' + i.ref}>Xem mô hình: ${byId[i.ref].vi}</a>`}</div>` : html`<button class="iv-show" onClick=${() => setOpen(o => ({ ...o, [i.label]: 1 }))}>Chịu, cho xem đáp án</button>`}</div>`)}`}
    ${res.warn.length > 0 && html`<h2>Xem lại</h2><ul class="no">${res.warn.map(w => html`<li key=${w.t}><${Icon} n="alert" s=${18} />${w.t}</li>`)}</ul>`}
    ${ok.length > 0 && html`<h2>Đã có</h2><ul class="yes">${ok.map(i => html`<li key=${i.label}><${Icon} n="check" s=${18} />${i.label}</li>`)}</ul>`}
    <div class="iv-rf"><button class="btn soft" onClick=${sample}>Xem bài mẫu</button><button class="btn main" onClick=${next}>Đào sâu<${Icon} n="next" s=${18} /></button></div></aside>`;
}

// 5. Đào sâu: tự nói, tự chấm
const SELF = [['Nói đủ ý', 1], ['Thiếu ý', .5], ['Chưa biết', 0]];
function Deep({ p, r, next }) {
  const [open, setOpen] = useState({}), self = r.self || {}, all = p.deep.every((_, i) => self[i] != null);
  const rate = (i, v) => { sfx(v === 1 ? 'good' : 'tap'); const n = { ...self, [i]: v }; save(p.id, x => { x.self = n; }); if (p.deep.every((_, j) => n[j] != null)) score(p.id, 'deep', Object.values(n).reduce((a, b) => a + b, 0) / p.deep.length); };
  return html`<h1>Giờ họ xoáy vào chỗ yếu</h1><p class="hint">Trả lời thành tiếng như đang ngồi trước họ, rồi mới mở đáp án và tự chấm thật lòng.</p>
    ${p.deep.map(([q, a], i) => html`<section class="iv-dq" key=${q}><h2>${q}</h2>${open[i] || self[i] != null ? html`<p>${a}</p><div class="iv-self" role="radiogroup" aria-label="Tự chấm">${SELF.map(([t, v]) => html`<button key=${t} role="radio" aria-checked=${self[i] === v} onClick=${() => rate(i, v)}>${t}</button>`)}</div>` : html`<button class="btn soft" onClick=${() => { sfx('pop'); setOpen(o => ({ ...o, [i]: 1 })); }}><${Icon} n="eye" s=${18} />Tôi trả lời xong, mở đáp án</button>`}</section>`)}
    ${all && html`<div class="iv-next">${next}</div>`}`;
}
function Sum({ p, r, go, open }) {
  const parts = r.parts || {}, t = total(r), pct = k => (parts[k] || 0) / MAX[k], worst = PART.map(([k, n], i) => [pct(k), n, i]).sort((a, b) => a[0] - b[0])[0], best = PART.map(([k, n]) => [pct(k), n]).sort((a, b) => b[0] - a[0])[0];
  const refs = useMemo(() => { let b = null; try { b = JSON.parse(r.board || 'null'); } catch { /* nháp hỏng thì coi như trống */ } return [...new Set(grade(p, b).items.filter(i => !i.ok).map(i => i.ref))].filter(x => byId[x]).slice(0, 4); }, [r.board]);
  const again = () => { save(p.id, x => { Object.assign(x, { parts: {}, asked: [], askDone: false, self: {}, step: 0 }); delete x.board; }); }, nx = LIST[(LIST.indexOf(p) + 1) % 12];
  return html`<h1>${t >= 85 ? 'Lên bảng được rồi' : t >= 60 ? 'Gần tới nơi' : 'Mới là lượt đầu, làm lại sẽ khác'}</h1>
    <p class="iv-big"><b>${t}</b><span>trên 100 điểm. Cao nhất: ${r.best || 0}.</span></p>
    <div class="iv-bars">${PART.map(([k, n], i) => html`<button key=${k} onClick=${() => go(i)}><span>${n}</span><i><u style=${`transform:scaleX(${pct(k)})`}></u></i><b>${parts[k] ?? 0}/${MAX[k]}</b></button>`)}</div>
    <div class="iv-two"><section><h2>Điểm mạnh</h2><p>${best[0] > 0 ? `${best[1]}: đạt ${Math.round(best[0] * 100)}%.` : 'Chưa có phần nào được chấm.'}</p></section><section><h2>Luyện thêm</h2><p>${worst[0] < 1 ? `${worst[1]}: mới đạt ${Math.round(worst[0] * 100)}%.` : 'Không còn chỗ hở. Thử vẽ lại từ bảng trắng sau vài ngày.'}</p>${refs.length > 0 && html`<ul class="iv-refs">${refs.map(x => html`<li key=${x}><a href=${'#kn-' + x}>${byId[x].vi}</a></li>`)}</ul>`}</section></div>
    <h2>Kể lại trong một phút</h2><ol class="iv-walk">${p.walk.map(w => html`<li key=${w}>${w}</li>`)}</ol>
    <div class="iv-next"><button class="btn soft" onClick=${again}>Làm lại từ bảng trắng</button><button class="btn main" onClick=${() => open(nx.id)}>Đề tiếp: ${nx.name}<${Icon} n="next" s=${18} /></button></div>`;
}
