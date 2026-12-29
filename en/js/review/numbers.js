// Khung cho bảng "con số cần nhớ" của mỗi khóa: che để đoán, mở từng ô, vẽ theo thang log.
import { html, useState, Icon, sfx } from '../ui/bits.js';

export function useNums() {
  const [hide, setHide] = useState(false), [seen, setSeen] = useState({}), shut = k => hide && !seen[k];
  const val = (k, v) => shut(k) ? html`<button class="rv-q" onClick=${() => { sfx('tap'); setSeen(o => ({ ...o, [k]: 1 })); }}>Guess, then open</button>` : html`<b>${v}</b>`;
  /** rows: [tên, trị số, chữ hiện ra] */
  const chart = (rows, lo, hi) => html`<div class="rv-log" style=${`--n:${Math.log10(hi / lo)}`}>${rows.map(([n, x, v]) => html`<div key=${n}><span>${n}</span>${val(n, v)}<i>${shut(n) ? null : html`<em style=${`width:${Math.max(1.5, 100 * Math.log10(x / lo) / Math.log10(hi / lo))}%`}></em>`}</i></div>`)}</div>`;
  /** rows: [câu hỏi, đáp án] */
  const list = rows => html`<dl class="rv-math">${rows.map(([a, b]) => html`<div key=${a}><dt>${a}</dt><dd>${val(a, b)}</dd></div>`)}</dl>`;
  const head = (title, cover) => html`<div class="rv-nh"><h2>${title}</h2><button class="btn soft" aria-pressed=${hide} onClick=${() => { sfx('tap'); setHide(!hide); setSeen({}); }}><${Icon} n="eye" s=${18} />${hide ? 'Show all' : cover}</button></div>`;
  return { shut, val, chart, list, head };
}
