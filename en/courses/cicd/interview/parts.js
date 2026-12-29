// Bước 2 và 3 của buổi phỏng vấn CI/CD: ước lượng tải của máy CI, rồi kể dây chuyền và quy tắc.
import { html, useState, useMemo, Icon, Quiz, sfx } from 'app/ui/bits.js';
import { score } from 'app/interview/score.js';
import { load } from './problems.js';

export const STEPS = [['Clarify', 5], ['Estimate', 5], ['Pipeline', 8], ['Draw', 17], ['Deep dive', 10]];
export const MAX = { ask: 20, est: 10, line: 10, draw: 45, deep: 15 };
export const PART = [['ask', 'Clarify requirements'], ['est', 'Estimate CI load'], ['line', 'Pipeline'], ['draw', 'Draw the diagram'], ['deep', 'Deep dive']];
export const TINT = ['ci', 'dev', 'scan']; // màu của đề dễ, vừa, khó: lấy theo loại khối
export const TO = ['To estimate', 'To pipeline']; // chữ trên nút sang bước 2 và 3
export const LINK = 'Drag from one block to another, following the path of the code and the build.';
const num = n => n >= 1e6 ? (n / 1e6).toLocaleString('en', { maximumFractionDigits: 1 }) + ' million' : (n >= 10 ? Math.round(n) : n).toLocaleString('en', { maximumFractionDigits: 1 });

// 2. Ước lượng tải CI: đoán hàng trước, rồi mới xem phép tính.
const MAG = ['single digits', 'tens', 'hundreds', 'thousands', 'tens of thousands', 'hundreds of thousands', 'millions'];
export function Est({ p, parts, next }) {
  const e = p.est, base = load(e.devs, e.push, e.min, e.have), [guess, setGuess] = useState(parts.est != null);
  const mag = useMemo(() => { const ok = Math.floor(Math.log10(base.minutes)), lo = Math.min(MAG.length - 4, Math.max(0, ok - 1 - p.id.length % 2));
    return { keep: 1, q: `${num(e.devs)} people × ${num(e.push)} pushes × ${num(e.min)} machine-minutes. About how many machine-minutes does the pipeline use a day?`, a: MAG.slice(lo, lo + 4).map(t => t[0].toUpperCase() + t.slice(1)), ok: ok - lo, why: `${num(e.devs)} × ${num(e.push)} = ${num(base.runs)} runs, times ${num(e.min)} minutes is ${num(base.minutes)} machine-minutes. For scale: one machine running around the clock gives 1,440 minutes.` }; }, [p]);
  const [d, setD] = useState(Math.log10(e.devs)), [push, setPush] = useState(e.push), [min, setMin] = useState(e.min), [have, setHave] = useState(e.have);
  const round = x => { const m = 10 ** Math.max(0, Math.floor(Math.log10(x)) - 1); return Math.round(x / m) * m; }, devs = round(10 ** d), t = load(devs, push, min, have), pct = Math.round(t.busy * 100);
  const R = (id, t, v, min, max, step, val, f) => html`<label class="iv-r" for=${id}><span>${t}<b>${v}</b></span><input id=${id} type="range" min=${min} max=${max} step=${step} value=${val} onInput=${x => f(+x.target.value)} /></label>`;
  if (!guess) return html`<h1>Guess the size first, then calculate</h1><p class="hint">In an interview you only need the right order: hundreds, thousands or tens of thousands. Machine-minutes are all machines' time per run.</p><${Quiz} q=${mag} foot=${html`<div class="iv-next"><button class="btn main" onClick=${() => setGuess(true)}>See the math<${Icon} n="next" s=${18} /></button></div>`} />`;
  return html`<h1>Work out whether CI will jam</h1><p class="hint">Drag each slider and watch how the queue changes when you add machines or cut minutes.</p>
    <div class="iv-est"><div class="iv-rs">${R('iv-devs', e.whoL || 'Engineers', num(devs), 0, 3.3, .05, d, setD)}${R('iv-push', e.pushL || 'Pushes per person per day', num(push), 1, 20, 1, push, setPush)}${R('iv-min', e.minL || 'Machine-minutes per run', num(min), 1, e.min * 4, 1, min, setMin)}${R('iv-have', 'Machines you have (runners)', num(have), 1, Math.max(10, base.need * 2), 1, have, setHave)}</div>
      <dl class="iv-out2" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div><dt>All day</dt><dd>${num(t.minutes)}<small> machine-min</small></dd><p>${num(devs)} × ${num(push)} = ${num(t.runs)} runs, ${num(min)} min each</p></div><div><dt>Peak hour</dt><dd>${num(t.work)}<small> machine-min</small></dd><p>Take ~1/4 of the day's runs: ${num(t.peak)} × ${num(min)}</p></div>
        <div class="hot"><dt>At least</dt><dd>${num(t.need)}<small> machines</small></dd><p>${num(t.work)} ÷ 60 minutes, rounded up</p></div><div style="grid-column:auto"><dt>Last in line waits</dt><dd>${t.wait >= 90 ? `~${num(t.wait / 60)} hours` : t.wait >= 1 ? `~${Math.round(t.wait)} minutes` : pct >= 80 ? 'Now and then' : 'Hardly at all'}</dd><p>${t.wait >= 1 ? `${num(have)} machines can only do ${num(have * 60)} minutes per hour` : `Machines ${pct}% busy${pct >= 80 ? ', so pushes landing together wait' : ''}`}</p></div></dl></div>
    <h2>What does this number tell you to do?</h2><${Quiz} q=${e.quiz} onDone=${ok => { if (ok || parts.est == null) score(p.id, 'est', +ok); }} foot=${html`<div class="iv-next">${next}</div>`} />`;
}

// 3. Dây chuyền và quy tắc
export function Mid({ p, parts, next }) {
  const [a, setA] = useState(parts.line != null), [b, setB] = useState(parts.line != null);
  const stage = ([when, work, gate]) => html`<li key=${when}><b>${when}</b><br /><code>${work}</code><br /><span class="hint">Gate: ${gate}</span></li>`, rule = ([n, t]) => html`<li key=${n}><b>${n}:</b> ${t}</li>`;
  const box = (t, tip, on, set, list, row) => html`<section class="iv-rev"><h2>${t}</h2>${on ? html`<ul class="iv-code">${list.map(row)}</ul>` : html`<p>${tip}</p>${p.level === 1 && html`<p class="hint">Here's one line as an example, you say the rest:</p><ul class="iv-code">${row(list[0])}</ul>`}<button class="btn soft" onClick=${() => { sfx('pop'); set(true); }}><${Icon} n="eye" s=${18} />I've said mine, show the answer</button>`}</section>`;
  return html`<h1>Say it aloud first, then open</h1><p class="hint">You remember what you can say yourself. It doesn't need to match the answer word for word.</p>
    <div class="iv-two">${box('Pipeline', 'When does it run, what steps, and which gates must pass before moving on? Name 2 to 4 stages.', a, setA, p.line, stage)}${box('Rules', 'Branches, versions, environments, keys: which rules must the team keep?', b, setB, p.rules, rule)}</div>
    <h2>One choice you must defend</h2><${Quiz} q=${p.ruleQuiz} onDone=${ok => { if (ok || parts.line == null) score(p.id, 'line', +ok); }} foot=${html`<div class="iv-next">${next}</div>`} />`;
}
