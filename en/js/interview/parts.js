// Bước 2 và 3 của một buổi phỏng vấn thiết kế hệ thống. Khóa nào hỏi khác thì tự viết parts.js với cùng tên export.
import { html, useState, useMemo, Icon, Quiz, sfx } from '../ui/bits.js';
import { score } from './score.js';

export const STEPS = [['Clarify', 5], ['Estimate', 5], ['API, data', 8], ['Draw', 17], ['Deep dive', 10]];
export const MAX = { ask: 20, est: 10, data: 10, draw: 45, deep: 15 };
export const PART = [['ask', 'Clarify requirements'], ['est', 'Estimate'], ['data', 'API and data'], ['draw', 'Draw the system'], ['deep', 'Deep dive']];
export const TINT = ['svc', 'client', 'cache']; // màu của đề dễ, vừa, khó: lấy theo loại khối
export const TO = ['On to the estimate', 'On to API and data']; // chữ trên nút sang bước 2 và 3
export const LINK = 'Drag from one block to the next, following the request. A queue points to its worker.';
const num = n => n >= 1e9 ? (n / 1e9).toLocaleString('en', { maximumFractionDigits: 1 }) + ' billion' : n >= 1e6 ? (n / 1e6).toLocaleString('en', { maximumFractionDigits: 1 }) + ' million' : n >= 1e4 ? Math.round(n / 1e3).toLocaleString('en') + ' thousand' : n >= 10 ? Math.round(n).toLocaleString('en') : n > 0 && n < .1 ? 'under 0.1' : n.toLocaleString('en', { maximumFractionDigits: 1 });
const bytes = kb => { let i = 0; while (kb >= 1000 && i < 5) { kb /= 1000; i++; } return kb < 1 && !i ? Math.round(kb * 1000) + ' byte' : kb.toLocaleString('en', { maximumFractionDigits: kb < 10 ? 1 : 0 }) + ' ' + ['KB', 'MB', 'GB', 'TB', 'PB', 'EB'][i]; };

// 2. Ước lượng: đoán hàng trước, rồi mới xem phép tính.
const MAG = ['a few', 'tens', 'hundreds', 'thousands', 'tens of thousands', 'hundreds of thousands', 'millions', 'tens of millions', 'hundreds of millions'];
export function Est({ p, parts, next }) {
  const [guess, setGuess] = useState(parts.est != null);
  const mag = useMemo(() => { const e = p.est, x = e.dau * e.per / 86400 * (e.flat ? 1 : 3), ok = Math.max(0, Math.floor(Math.log10(x))), lo = Math.min(MAG.length - 4, Math.max(0, ok - 1 - p.id.length % 2));
    return { keep: 1, q: `${num(e.dau)} × ${num(e.per)} requests a day. ${e.flat ? 'Each second' : 'At peak'}, about how many requests${e.flat ? '' : ' per second'}?`, a: MAG.slice(lo, lo + 4).map(t => t[0].toUpperCase() + t.slice(1)), ok: ok - lo, why: `A day has about 100 thousand seconds, so drop 5 zeros${e.flat ? '' : ', then multiply by 3 for peak hours'}. That gives about ${num(x)} per second.` }; }, [p]);
  const e = p.est, [d, setD] = useState(Math.log10(e.dau)), [per, setPer] = useState(e.per), [k, setK] = useState(Math.log10(e.kb));
  const round = x => { const m = 10 ** (Math.floor(Math.log10(x)) - 1); return Math.round(x / m) * m; }, dau = round(10 ** d), kb = round(10 ** k), day = dau * per, avg = day / 86400, w = day / (e.ratio || 1);
  const R = (id, t, v, min, max, step, val, f) => html`<label class="iv-r" for=${id}><span>${t}<b>${v}</b></span><input id=${id} type="range" min=${min} max=${max} step=${step} value=${val} onInput=${x => f(+x.target.value)} /></label>`;
  if (!guess) return html`<h1>Guess the size first, then calculate</h1><p class="hint">In an interview only the size matters: hundreds, thousands or millions.</p><${Quiz} q=${mag} foot=${html`<div class="iv-next"><button class="btn main" onClick=${() => setGuess(true)}>Show the math<${Icon} n="next" s=${18} /></button></div>`} />`;
  return html`<h1>Quick math to find the hard part</h1><p class="hint">Drag each slider. In an interview only the size matters (thousands or millions), not the decimals.</p>
    <div class="iv-est"><div class="iv-rs">${R('iv-dau', e.dauL || 'Daily active users (DAU)', num(dau), 3, 9, .05, d, setD)}${R('iv-per', e.perL, num(per), 1, e.perMax, Math.max(1, Math.round(e.perMax / 200)), per, setPer)}${R('iv-kb', e.kbL, bytes(kb), Math.log10(e.kb) - 1, Math.log10(e.kb) + 1, .05, k, setK)}</div>
      <dl class="iv-out2"><div><dt>On average</dt><dd>${num(avg)}<small>/sec</small></dd><p>${num(dau)} × ${num(per)} ÷ 86.400</p></div>${!e.flat && html`<div class="hot"><dt>At peak</dt><dd>${num(avg * 3)}<small>/sec</small></dd><p>Average × 3</p></div>`}
        ${e.live ? html`<div><dt>Kept in RAM</dt><dd>${bytes(dau * kb)}</dd><p>Only the latest version, overwritten</p></div>` : html`<div><dt>Added per year</dt><dd>${bytes(w * kb * 365)}</dd><p>${e.ratio > 1 ? `Read:write = ${num(e.ratio)}:1, ${num(w)} writes/day` : `${num(w)} writes/day`}</p></div>`}</dl></div>
    <h2>What does this number tell you to do?</h2><${Quiz} q=${e.quiz} onDone=${ok => { if (ok || parts.est == null) score(p.id, 'est', +ok); }} foot=${html`<div class="iv-next">${next}</div>`} />`;
}

// 3. API và dữ liệu
export function Mid({ p, parts, next }) {
  const [a, setA] = useState(parts.data != null), [b, setB] = useState(parts.data != null);
  const box = (t, tip, on, set, list) => html`<section class="iv-rev"><h2>${t}</h2>${on ? html`<ul class="iv-code">${list.map(x => html`<li key=${x}><code>${x}</code></li>`)}</ul>` : html`<p>${tip}</p>${p.level === 1 && html`<p class="hint">Here's one line, you say the rest:</p><ul class="iv-code"><li><code>${list[0]}</code></li></ul>`}<button class="btn soft" onClick=${() => { sfx('pop'); set(true); }}><${Icon} n="eye" s=${18} />I've said it, show the answer</button>`}</section>`;
  return html`<h1>Say it out loud first, then open it</h1><p class="hint">You only remember what you can say yourself. It doesn't have to match word for word.</p>
    <div class="iv-two">${box('Main API', `“${p.scope.yes[0]}”: which API does it call, what do you send, what do you get back? Name 2 or 3.`, a, setA, p.api)}${box('Data', 'Which tables do you store? What\'s the key of each one?', b, setB, p.data)}</div>
    <h2>One choice you must be able to defend</h2><${Quiz} q=${p.dataQuiz} onDone=${ok => { if (ok || parts.data == null) score(p.id, 'data', +ok); }} foot=${html`<div class="iv-next">${next}</div>`} />`;
}
