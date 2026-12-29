import { html, useState, useEffect, useRef, useMemo, useStore, Icon, Quiz, Ask, cx, sfx, order } from '../ui/bits.js';
import { byId } from 'course/concepts/index.js';
import { S } from '../store.js';
import { total, save, score } from './score.js';
import { STEPS, PART, MAX, TINT, TO, LINK, Est, Mid } from 'course/interview/parts.js';
import { PROBLEMS, KINDS, grade, sampleBoard } from 'course/interview/problems.js';
import { Board } from './board.js';

const LEVEL = ['', 'Easy', 'Medium', 'Hard'], COLOR = ['', ...TINT.map(k => KINDS[k].c)], LIST = [...PROBLEMS].sort((a, b) => a.level - b.level);
const FREE = 'tu-do';
let opened = null, clock0 = 0; // giữ đề đang mở khi người học ghé Sổ tay rồi quay lại

const Pic = ({ d, c, s = 20 }) => html`<i class="iv-ki" style=${`background:${c}`}><svg viewBox="0 0 24 24" width=${s} height=${s} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${d} /></svg></i>`;

export function Interview() {
  const s = useStore(), [id, set] = useState(opened), pick = x => { opened = x; clock0 = 0; set(x); };
  if (id === FREE) return html`<main class="iv"><header class="iv-top"><button class="iconbtn" aria-label="Back to the list" onClick=${() => pick(null)}><${Icon} n="back" /></button><b class="iv-name">Free whiteboard</b><${Clock} /></header><${Draw} id=${FREE} /></main>`;
  const p = PROBLEMS.find(x => x.id === id); if (p) return html`<${Session} key=${id} p=${p} r=${s.iv[id] || {}} close=${() => pick(null)} open=${pick} />`;
  const done = PROBLEMS.filter(x => (s.iv[x.id]?.best || 0) >= 70).length;
  return html`<main class="page"><h1>Interview room</h1><p class="lead">Pick a problem and do it for real: ask, estimate, draw, defend. ${done ? `You have ${done} of ${PROBLEMS.length} problems down.` : 'Start with an easy one.'}</p>
    <button class="iv-free" onClick=${() => pick(FREE)}><${Icon} n="board" s=${26} /><span><b>Free whiteboard</b>Draw any system you like, no scoring.</span><${Icon} n="next" /></button>
    <ul class="iv-grid">${LIST.map(x => { const b = s.iv[x.id]?.best || 0, going = s.iv[x.id]?.step > 0; return html`<li key=${x.id}><button class="iv-card" onClick=${() => pick(x.id)}><${Pic} d=${x.ic} c=${COLOR[x.level]} s=${26} /><span class="iv-cn">${x.name}</span><span class="iv-ct">${x.tests}</span><span class="iv-cf"><em class=${'iv-l' + x.level}>${LEVEL[x.level]}</em>${b ? html`<b>${b} points</b>` : going ? html`<b>In progress</b>` : null}</span></button></li>`; })}</ul></main>`;
}
function Clock({ step }) {
  const [t0, put] = useState(clock0), setT0 = v => { clock0 = v; put(v); }, [now, setNow] = useState(Date.now());
  useEffect(() => { if (!t0) return; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, [t0]);
  if (!t0) return html`<button class="iv-clock" onClick=${() => { sfx('tap'); setT0(Date.now()); setNow(Date.now()); }}><${Icon} n="clock" s=${18} />45-minute timer</button>`;
  const left = Math.max(0, 2700 - Math.floor((now - t0) / 1000)), plan = 60 * STEPS.slice(0, step + 1).reduce((a, b) => a + b[1], 0), late = step != null && 2700 - left > plan;
  return html`<button class=${cx('iv-clock on', late && 'late')} onClick=${() => setT0(0)} aria-label="Stop the timer"><${Icon} n="clock" s=${18} /><b>${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}</b><span>${!left ? 'Time\'s up' : step == null ? 'Time left' : late ? 'Time to move on' : `Finish this step with ${45 - plan / 60} minutes left`}</span></button>`;
}

function Session({ p, r, close, open }) {
  const step = Math.min(r.step || 0, 5), go = i => { sfx('tap'); save(p.id, x => { x.step = i; }); }, parts = r.parts || {}, body = useRef();
  useEffect(() => { body.current?.scrollTo(0, 0); }, [step]);
  const next = (t, i) => html`<button class="btn main" onClick=${() => go(i)}>${t}<${Icon} n="next" s=${18} /></button>`, head = html`<header class="iv-top"><button class="iconbtn" aria-label="Back to the list" onClick=${close}><${Icon} n="back" /></button><b class="iv-name">${p.name}</b><${Clock} step=${step} />
    <nav class="iv-steps" aria-label="Steps">${STEPS.map(([t], i) => html`<button key=${t} aria-current=${step === i ? 'step' : null} onClick=${() => go(i)}><i>${parts[PART[i][0]] != null ? html`<${Icon} n="check" s=${14} />` : i + 1}</i><span>${t}</span></button>`)}</nav></header>`;
  if (step === 3) return html`<main class="iv">${head}<${Draw} key="d" id=${p.id} p=${p} next=${() => go(4)} /></main>`;
  return html`<main class="iv">${head}<div class="iv-body" ref=${body}><div class="iv-in2" key=${step}>
    ${step === 0 ? html`<${AskStep} p=${p} r=${r} next=${next(TO[0], 1)} />` : step === 1 ? html`<${Est} p=${p} parts=${parts} next=${next(TO[1], 2)} />` : step === 2 ? html`<${Mid} p=${p} parts=${parts} next=${next('Go to the board', 3)} />` : step === 4 ? html`<${Deep} p=${p} r=${r} next=${next('See the summary', 5)} />` : html`<${Sum} p=${p} r=${r} go=${go} open=${open} />`}
  </div></div></main>`;
}

// 1. Hỏi rõ: có 4 lượt, câu nào cũng được trả lời, câu phí thì mất lượt.
function AskStep({ p, r, next }) {
  const asked = r.asked || [], done = r.askDone, left = 4 - asked.length, rows = useMemo(() => order(p.id + p.name, 7), [p]);
  const finish = a => { score(p.id, 'ask', a.filter(i => p.ask[i][1]).length / 4); };
  const ask = i => { const a = [...asked, i]; sfx(p.ask[i][1] ? 'pop' : 'bad'); save(p.id, x => { x.asked = a; if (a.length === 4) x.askDone = true; }); if (a.length === 4) finish(a); };
  const good = asked.filter(i => p.ask[i][1]).length, missed = rows.filter(i => p.ask[i][1] && !asked.includes(i));
  return html`<h1>Don't draw yet, ask first</h1><div class="iv-chat"><p class="iv-them">${p.brief}</p>${asked.map(i => html`<p class="iv-me" key=${'q' + i}>${p.ask[i][0]}</p><p class=${cx('iv-them', !p.ask[i][1] && 'waste')} key=${'a' + i}>${p.ask[i][2]}${!p.ask[i][1] && html`<b>That question was wasted</b>`}</p>`)}</div>
    ${!done ? html`<h2>${asked.length ? `${left} questions left` : 'You get 4 questions. What do you ask first?'}</h2><div class="opts">${rows.filter(i => !asked.includes(i)).map(i => html`<button class="opt" key=${i} onClick=${() => ask(i)}>${p.ask[i][0]}</button>`)}</div>
      ${asked.length > 0 && html`<button class="btn soft" onClick=${() => { save(p.id, x => { x.askDone = true; }); finish(asked); }}>Done asking, lock the requirements</button>`}`
      : html`<div class=${cx('why', good >= 3 ? 'good' : 'bad')}><b>${good} of 4 were the right questions.</b> ${good === 4 ? 'Exactly the ones that change the design.' : 'A question is worth asking when a different answer would change the design.'}</div>
      ${missed.length > 0 && html`<h2>Questions you missed</h2>${missed.map(i => html`<details class="deep" key=${i}><summary>${p.ask[i][0]}</summary><p>${p.ask[i][2]}</p></details>`)}`}
      <h2>Agreed requirements</h2><div class="iv-scope"><div><b>In scope</b><ul class="yes">${p.scope.yes.map(t => html`<li key=${t}><${Icon} n="check" s=${18} />${t}</li>`)}</ul></div><div><b>Out of scope</b><ul class="iv-out">${p.scope.no.map(t => html`<li key=${t}><${Icon} n="x" s=${18} />${t}</li>`)}</ul></div><div><b>Must achieve</b><ul class="yes">${p.scope.quality.map(t => html`<li key=${t}><${Icon} n="bolt" s=${18} />${t}</li>`)}</ul></div></div><div class="iv-next">${next}</div>`}`;
}

// 4. Vẽ
const PALETTE = Object.keys(KINDS), MODES = [['move', 'Select', 'V'], ['link', 'Connect', 'C'], ['pen', 'Pen', 'P']];
function Draw({ id, p, next }) {
  const host = useRef(), sam = useRef(), bd = useRef(), sb = useRef(), view = () => sample ? sb.current : bd.current, pend = useRef(null), [st, setSt] = useState({ mode: 'move', count: 0 }), [res, setRes] = useState(null), [sample, setSample] = useState(false), [wipe, setWipe] = useState(false);
  useEffect(() => {
    let t = 0; const flush = () => { clearTimeout(t); if (pend.current == null) return; const j = pend.current; pend.current = null; save(id, r => { r.board = j; }); };
    const b = bd.current = new Board(host.current, { data: S.iv[id]?.board, onState: setSt, onChange: j => { pend.current = j; clearTimeout(t); t = setTimeout(flush, 500); } }); b.state();
    addEventListener('pagehide', flush); return () => { b.destroy(); removeEventListener('pagehide', flush); flush(); };
  }, [id]);
  useEffect(() => { if (!sample) return; bd.current.select(null); const b = sb.current = new Board(sam.current, { data: sampleBoard(p, sam.current.clientWidth < sam.current.clientHeight * 1.15), readonly: true }); return () => b.destroy(); }, [sample]);
  useEffect(() => { if (res) bd.current.fit(); if (sample) sb.current?.fit(); }, [res]); // khung hẹp lại khi mở kết quả
  const check = () => { bd.current.commitName?.(); bd.current.select(null); const g = grade(p, bd.current.dump()); setRes(g); setSample(false); sfx(g.score >= 80 ? 'win' : g.score >= 50 ? 'good' : 'bad'); score(id, 'draw', g.score / 100); };
  const node = st.sel?.t === 'n' && bd.current?.n.get(st.sel.id), kind = node && KINDS[node.k], ref = kind?.ref && byId[kind.ref];
  const tool = (n, t, f, off, key) => html`<button class="iv-tool" title=${key ? `${t} (${key})` : t} aria-label=${t} disabled=${off} onClick=${f}><${Icon} n=${n} /></button>`;
  return html`<div class=${cx('iv-draw', res && 'has')}>
    <div class="iv-pal" role="toolbar" aria-label="Blocks">${PALETTE.map(k => html`<button key=${k} onPointerDown=${e => { if (sample) setSample(false); bd.current.startPlace(e, k); }} onClick=${e => { if (e.currentTarget.dataset.drag) return; sfx('pop'); bd.current.add(k); }}><${Pic} d=${KINDS[k].d} c=${KINDS[k].c} /><span>${KINDS[k].n}</span></button>`)}</div>
    <section class="iv-stage"><div class="iv-canvas" ref=${host}></div>
      ${sample && html`<div class="iv-sample"><div ref=${sam}></div><ol>${p.walk.map(t => html`<li key=${t}>${t}</li>`)}</ol></div>`}
      ${!sample && !st.count && html`<div class="iv-empty"><b>${p ? p.brief : 'The board is empty'}</b><span>Tap a block in the tray to place it. Tap a block, press Connect, then tap the target.</span></div>`}
      <div class="iv-tools">${!sample && html`<div class="seg" role="radiogroup" aria-label="Tools">${MODES.map(([m, t, k]) => html`<button key=${m} role="radio" aria-checked=${st.mode === m} title=${`${t} (${k})`} onClick=${() => bd.current.setMode(m)}>${t}</button>`)}</div><div class="iv-grp">${tool('undo', 'Undo', () => bd.current.undo(), !st.undo, 'Ctrl Z')}<span class="flip">${tool('undo', 'Redo', () => bd.current.undo(1), !st.redo, 'Ctrl Shift Z')}</span></div>`}
        ${sample && html`<button class="btn soft" onClick=${() => setSample(false)}><${Icon} n="back" s=${18} />My drawing</button><button class="btn soft" onClick=${() => { setSample(false); setRes(null); bd.current.clear(); }}>Hide it and redraw</button>`}
        ${p && html`<div class=${cx('iv-act', !st.count && 'none')}>${!sample && html`<button class="btn soft" onClick=${() => { sfx('tap'); setSample(true); }}>Sample answer</button><button class="btn main" disabled=${!st.count} onClick=${check}>Check my drawing</button>`}</div>`}</div>
      <div class="iv-zoom">${tool('map', 'Fit to view', () => view().fit(), !st.count && !sample, 'F')}<button class="iv-tool z" aria-label="Zoom in" title="Zoom in (+)" onClick=${() => view().zoom(1.25)}><${Icon} n="plus" /></button><button class="iv-tool z" aria-label="Zoom out" title="Zoom out (-)" onClick=${() => view().zoom(.8)}><svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14" /></svg></button>${!sample && tool('trash', 'Clear the board', () => setWipe(true), !st.count && !st.undo)}</div>
      ${!sample && st.from ? html`<p class="iv-tip on" role="status">Tap the target block to connect. Tap an empty spot to cancel.</p>` : !sample && st.mode === 'link' ? html`<p class="iv-tip on">${LINK}</p>` : !sample && ref && html`<p class="iv-tip"><span><b>${kind.n}</b> ${ref.gist}</span><a href=${'#c-' + kind.ref}>See the model</a></p>`}
    </section>
    ${res && html`<${Result} res=${res} close=${() => setRes(null)} sample=${() => { setSample(true); if (matchMedia('(max-aspect-ratio:9/10)').matches) setRes(null); }} next=${next} />`}
    ${wipe && html`<${Ask} text="Remove every block and line from the board? Undo still brings them back." yes="Clear the board" onYes=${() => bd.current.clear()} onNo=${() => setWipe(false)} />`}</div>`;
}
function Result({ res, close, sample, next }) {
  const [open, setOpen] = useState({}), miss = res.items.filter(i => !i.ok), ok = res.items.filter(i => i.ok);
  useEffect(() => setOpen({}), [res]);
  return html`<aside class="iv-res" aria-label="Result"><button class="iconbtn" aria-label="Close the result" onClick=${close}><${Icon} n="x" /></button>
    <p class="iv-big" role="status"><b>${res.score}</b><span>${res.score >= 90 ? 'Draw it like this and you can walk up to the board with confidence.' : res.score >= 60 ? 'The frame is solid, with a few gaps left.' : 'Some main blocks are missing. Read the questions, fix the gaps, then check again.'}</span></p>
    ${miss.length > 0 && html`<h2>The interviewer will ask</h2>${miss.map(i => html`<div class="iv-miss" key=${i.label}><p>${i.hint}</p>${open[i.label] ? html`<div class="iv-ans"><b>${i.label}.</b> ${i.ans} ${byId[i.ref] && html`<a href=${'#c-' + i.ref}>See the model: ${byId[i.ref].vi}</a>`}</div>` : html`<button class="iv-show" onClick=${() => setOpen(o => ({ ...o, [i.label]: 1 }))}>I give up, show the answer</button>`}</div>`)}`}
    ${res.warn.length > 0 && html`<h2>To review</h2><ul class="no">${res.warn.map(w => html`<li key=${w.t}><${Icon} n="alert" s=${18} />${w.t}</li>`)}</ul>`}
    ${ok.length > 0 && html`<h2>Covered</h2><ul class="yes">${ok.map(i => html`<li key=${i.label}><${Icon} n="check" s=${18} />${i.label}</li>`)}</ul>`}
    <div class="iv-rf"><button class="btn soft" onClick=${sample}>See the sample answer</button><button class="btn main" onClick=${next}>Deep dive<${Icon} n="next" s=${18} /></button></div></aside>`;
}

// 5. Đào sâu: tự nói, tự chấm
const SELF = [['Covered it', 1], ['Missed a point', .5], ['Didn\'t know', 0]];
function Deep({ p, r, next }) {
  const [open, setOpen] = useState({}), self = r.self || {}, all = p.deep.every((_, i) => self[i] != null);
  const rate = (i, v) => { sfx(v === 1 ? 'good' : 'tap'); const n = { ...self, [i]: v }; save(p.id, x => { x.self = n; }); if (p.deep.every((_, j) => n[j] != null)) score(p.id, 'deep', Object.values(n).reduce((a, b) => a + b, 0) / p.deep.length); };
  return html`<h1>Now they dig into the weak spots</h1><p class="hint">Answer out loud as if you were sitting across from them, then open the answer and score yourself honestly.</p>
    ${p.deep.map(([q, a], i) => html`<section class="iv-dq" key=${q}><h2>${q}</h2>${open[i] || self[i] != null ? html`<p>${a}</p><div class="iv-self" role="radiogroup" aria-label="Score yourself">${SELF.map(([t, v]) => html`<button key=${t} role="radio" aria-checked=${self[i] === v} onClick=${() => rate(i, v)}>${t}</button>`)}</div>` : html`<button class="btn soft" onClick=${() => { sfx('pop'); setOpen(o => ({ ...o, [i]: 1 })); }}><${Icon} n="eye" s=${18} />I've answered, show the answer</button>`}</section>`)}
    ${all && html`<div class="iv-next">${next}</div>`}`;
}
function Sum({ p, r, go, open }) {
  const parts = r.parts || {}, t = total(r), pct = k => (parts[k] || 0) / MAX[k], worst = PART.map(([k, n], i) => [pct(k), n, i]).sort((a, b) => a[0] - b[0])[0], best = PART.map(([k, n]) => [pct(k), n]).sort((a, b) => b[0] - a[0])[0];
  const refs = useMemo(() => { let b = null; try { b = JSON.parse(r.board || 'null'); } catch { /* nháp hỏng thì coi như trống */ } return [...new Set(grade(p, b).items.filter(i => !i.ok).map(i => i.ref))].filter(x => byId[x]).slice(0, 4); }, [r.board]);
  const again = () => { save(p.id, x => { Object.assign(x, { parts: {}, asked: [], askDone: false, self: {}, step: 0 }); delete x.board; }); }, nx = LIST[(LIST.indexOf(p) + 1) % 12];
  return html`<h1>${t >= 85 ? 'You\'re ready for the board' : t >= 60 ? 'Almost there' : 'This was only round one, the next will be different'}</h1>
    <p class="iv-big"><b>${t}</b><span>out of 100. Best: ${r.best || 0}.</span></p>
    <div class="iv-bars">${PART.map(([k, n], i) => html`<button key=${k} onClick=${() => go(i)}><span>${n}</span><i><u style=${`transform:scaleX(${pct(k)})`}></u></i><b>${parts[k] ?? 0}/${MAX[k]}</b></button>`)}</div>
    <div class="iv-two"><section><h2>Strongest part</h2><p>${best[0] > 0 ? `${best[1]}: ${Math.round(best[0] * 100)}%.` : 'Nothing has been scored yet.'}</p></section><section><h2>Practice more</h2><p>${worst[0] < 1 ? `${worst[1]}: only ${Math.round(worst[0] * 100)}%.` : 'No gaps left. Try drawing it again from a blank board in a few days.'}</p>${refs.length > 0 && html`<ul class="iv-refs">${refs.map(x => html`<li key=${x}><a href=${'#c-' + x}>${byId[x].vi}</a></li>`)}</ul>`}</section></div>
    <h2>Tell it back in one minute</h2><ol class="iv-walk">${p.walk.map(w => html`<li key=${w}>${w}</li>`)}</ol>
    <div class="iv-next"><button class="btn soft" onClick=${again}>Start over from a blank board</button><button class="btn main" onClick=${() => open(nx.id)}>Next problem: ${nx.name}<${Icon} n="next" s=${18} /></button></div>`;
}
