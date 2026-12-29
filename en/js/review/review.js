import { html, useState, useEffect, useRef, Icon, Quiz, cx, sfx, useStore } from '../ui/bits.js';
import { CONCEPTS, byId, load } from 'course/concepts/index.js';
import { STEPS } from 'course/journey/steps.js';
import { INCIDENTS } from 'course/review/incidents.js';
import { KidQuiz, Na, Probe } from '../teach/teach.js';
import { Numbers } from 'course/review/numbers.js';
import { course } from 'course/course.js';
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
const today = s => { const due = dueIds(s); return isNew(s) ? course.warm : interleave([...mix(due).slice(0, 14), ...mix(freshIds(s)).slice(0, quota(s))]); };

let live = null; // phiên đang làm dở
export function Review() {
  const s = useStore(), [run, setRun] = useState(live), [busy, setBusy] = useState(false), [msg, setMsg] = useState('');
  const start = async (name, ids, exam) => { sfx('tap'); setBusy(true); setMsg(''); const cards = await deck(ids); setBusy(false); if (cards.length) setRun(live = { name, cards: exam ? cards.slice(0, 10) : cards, exam, key: Date.now() }); else setMsg('No questions could be loaded. Check your connection and try again.'); };
  if (run) return html`<${Run} ...${run} key=${run.key} exit=${() => setRun(live = null)} />`;
  const due = dueIds(s).length, fresh = freshIds(s).length, known = learned(s), wrong = wrongIds(s), first = isNew(s), n = first ? 5 : Math.min(14, due) + Math.min(fresh, quota(s));
  const incs = () => { const all = INCIDENTS.map((_, i) => 'inc:' + i), rank = k => { const c = s.srs[k]; return !c ? 1 : c.due <= Date.now() ? 0 : 2 + c.box; }; return interleave(mix(all).sort((a, b) => rank(a) - rank(b)).slice(0, 8)); };
  const says = () => interleave(mix(known.length ? known : course.first).slice(0, 6).map(id => id + ':say'));
  const asks = () => mix(known.length ? known : course.first).sort((a, b) => (s.teach[b]?.gaps.length || 0) - (s.teach[a]?.gaps.length || 0)).slice(0, 6).map(id => id + ':day');
  const exam = () => interleave([...mix(CONCEPTS).slice(0, 9).map(c => `${c.id}:${Math.random() * 3 | 0}`), ...mix(INCIDENTS.map((_, i) => 'inc:' + i)).slice(0, 5)]);
  const boxes = GAPS.map((_, b) => Object.values(s.srs).filter(c => c.box === b).length), top = Math.max(4, ...boxes);
  const weak = Object.entries(Object.entries(s.srs).reduce((o, [k, c]) => { const id = cidOf(k); if (id && c.bad) o[id] = (o[id] || 0) + c.bad; return o; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 6);
  return html`<main class="page rv"><section class="rv-hero"><div><h1>Review</h1>
      <p class="rv-big"><b>${n}</b> ${first ? 'warm-up questions' : n ? 'cards for today' : 'cards. You\'re done for today'}</p>
      <p class="lead">${first ? 'Guessing before you learn helps you remember longer. Wrong guesses are fine.' : n ? due ? `${Math.min(14, due)} cards are due, the rest are new ones from what you've learned.` : 'New cards from what you\'ve learned, mixed across chapters.' : 'Learn one more concept or try a game below.'}</p>
      <div class="row">${wrong.length > 0 && html`<button class="btn main" disabled=${busy} onClick=${() => start('Just missed', interleave(wrong))}>Review ${wrong.length} missed questions<${Icon} n="reset" s=${18} /></button>`}${n > 0 && html`<button class=${cx('btn', wrong.length ? 'soft' : 'main')} disabled=${busy} onClick=${() => start(first ? 'Warm-up' : 'Today\'s session', today(s))}>${busy ? 'Getting your cards…' : wrong.length ? 'Today\'s session' : 'Start'}<${Icon} n="next" s=${18} /></button>`}</div>${msg && html`<p class="why bad" role="status">${msg}</p>`}</div>
      <figure class=${cx('rv-boxes', !Object.keys(s.srs).length && 'zero')}><div>${boxes.map((v, b) => html`<div key=${b}><b>${v}</b><i style=${`height:${v ? 14 + 86 * v / top : 5}%`}></i><span>${b ? `${GAPS[b]}-day` : 'Missed'}</span></div>`)}</div><figcaption>Remember a card and it moves one box to the right, so it comes back later. Forget it and it goes back to the start.</figcaption></figure></section>
    <section class="rv-modes">${[['na', 'Na\'s tricky questions', 'Answer in plain words, old gaps come first', () => start('Na\'s tricky questions', asks())], ['alert', 'See the incident, pick the fix', `${INCIDENTS.length} cases with symptoms and numbers`, () => start('See the incident, pick the fix', incs())], ['sound', 'Say it out loud', `${Math.min(6, known.length) || 3} concepts, a few sentences each, like in an interview`, () => start('Say it out loud', says())], ['clock', '10-question mock test', s.iv.exam ? `Mixed from all 8 chapters. Best: ${s.iv.exam.best}/10` : 'Mixed from all 8 chapters, scored at the end', () => start('Mock test', exam(), true)]].map(([ic, t, d, f]) => html`<button key=${t} disabled=${busy} onClick=${f}>${ic === 'na' ? html`<${Na} s=${40} />` : html`<${Icon} n=${ic} s=${26} />`}<span><b>${t}</b><small>${d}</small></span><${Icon} n="next" s=${20} /></button>`)}</section>
    ${weak.length > 0 && html`<section><h2>Often missed</h2><ul class="rv-weak">${weak.map(([id, v]) => html`<li key=${id}><a href=${'#c-' + id}><b>${byId[id].vi}</b><span>missed ${v} times</span></a></li>`)}</ul></section>`}
    <${Numbers} /></main>`;
}

function Run({ name, cards, exam, exit }) {
  const [log, setLog] = useState(live.log || []), [i, setI] = useState(log.length), c = cards[i], head = useRef(); if (live) live.log = log;
  const mark = ok => { review(c.id, ok); if (c.day) update(s => { const t = s.teach[c.cid]; if (t) t.gaps = [...t.gaps.filter(x => x !== c.gi), ...(ok ? [] : [c.gi])]; }); setLog(l => [...l, { ...c, ok }]); };
  const next = () => { sfx('tap'); setI(i + 1); head.current?.closest('.page')?.scrollTo(0, 0); };
  const good = log.filter(x => x.ok).length;
  useEffect(() => { if (c) return; sfx('win'); if (exam && good > (S.iv.exam?.best || 0)) update(s => { s.iv.exam = { best: good }; }); }, [c]);
  const Next = html`<${Go} on=${next} last=${i + 1 >= cards.length} cid=${c?.cid} />`;
  return html`<main class="page rv"><div class="rv-run"><div class="rv-bar" ref=${head}><button class="iconbtn" onClick=${exit} aria-label="Exit"><${Icon} n="x" /></button><progress value=${i} max=${cards.length} aria-label="Progress"></progress><span>${Math.min(i + 1, cards.length)}/${cards.length}</span></div>
    ${!c ? html`<div class="done"><b>${good}/${cards.length}</b><p>${good === cards.length ? 'Not one missed. These will come back less often.' : 'Missed cards come back in about 10 minutes, correct ones much later.'}</p>
        ${good < cards.length && html`<ul class="rv-weak">${[...new Set(log.filter(x => !x.ok).map(x => x.cid))].map(id => html`<li key=${id}><a href=${'#c-' + id}><b>${byId[id].vi}</b><span>See the model</span></a></li>`)}</ul>`}<button class="btn main" onClick=${exit}>Done</button></div>`
      : c.say ? html`<${Say} key=${c.id} c=${c.say} mark=${mark} next=${next} />`
        : c.day ? html`<div key=${c.id} class="tab"><p class="hint">${name}: ${byId[c.cid].vi}</p><${Probe} g=${c.day} on=${ok => { mark(ok); next(); }} /></div>`
        : c.kid ? html`<div key=${c.id} class="tab"><p class="hint">${byId[c.cid].vi}. Which one would Na, age 7, understand best?</p><${KidQuiz} c=${c.kid} onDone=${mark} foot=${Next} /></div>`
        : html`<div key=${c.id} class="tab"><p class="hint">${name}${c.m || exam ? '' : `, chapter ${byId[c.cid].ch}`}</p>${c.m && html`<dl class="rv-sym">${c.m.map(([a, b]) => html`<div key=${a}><dt>${a}</dt><dd>${b}</dd></div>`)}</dl>`}<${Quiz} q=${c.q} onDone=${mark} foot=${Next} /></div>`}</div></main>`;
}
// Nút tiếp nhận focus ngay để bấm Enter là đi.
const Go = ({ on, last, cid }) => { const r = useRef(); useEffect(() => r.current?.focus({ preventScroll: true }), []); return html`<div class="rv-go"><a href=${'#c-' + cid}>Open the ${byId[cid].en} model</a><button ref=${r} class="btn main" onClick=${on}>${last ? 'See the result' : 'Next question'}</button></div>`; };
function Say({ c, mark, next }) {
  const [open, setOpen] = useState(false), [tick, setTick] = useState({}), said = Object.values(tick).filter(Boolean).length, done = ok => { sfx(ok ? 'good' : 'bad'); mark(ok); next(); };
  return html`<div class="tab rv-say"><p class="hint">Say it out loud, three points, one sentence each</p><h2>${c.vi}</h2><p class="en">${c.en}</p><p>What is it, when do you use it, and what does it cost you?</p>
    ${!open ? html`<button class="btn main" onClick=${() => { sfx('tap'); setOpen(true); }}>I've said it, show the answer</button>`
      : html`<div class="tab"><p class="hint">Tick the points you covered. Different words count too.</p><div class="rv-tick">${[['What it is', c.gist], ['When to use it', c.when[0]], ['The price', c.cost[0]]].map(([t, v], i) => html`<label key=${t}><input type="checkbox" checked=${!!tick[i]} onChange=${e => { sfx('tap'); setTick(o => ({ ...o, [i]: e.target.checked })); }} /><span><b>${t}</b>${v}</span></label>`)}</div>
        <p class="hint">Put together, a sample answer:</p><blockquote class="say">${c.say}</blockquote><button class="btn main" onClick=${() => done(said >= 2)}>${said >= 2 ? `Got ${said} of 3, next` : `Got ${said} of 3, ask me again later`}</button></div>`}</div>`;
}
