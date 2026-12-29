// Dạy lại (kỹ thuật Feynman): kể cho bé Na 7 tuổi, bé hỏi vặn để lộ chỗ hổng, vá, rồi kể gọn.
import { html, useEffect, useRef, useState, Icon, Quiz, cx, sfx } from '../ui/bits.js';
import { S, review, update } from '../store.js';
import { FACTS, ROOT } from 'course/teach/roots.js';
import { hard, words } from './words.js';

const FACE = { hoi: 'M18.500 30.500q3.500 2.500 7 0', ngo: 'M19 31.500h6', vui: 'M17 29q5 6.500 10 0z' };
/** mood: hoi | ngo | vui */
export const Na = ({ mood = 'hoi', s = 56 }) => html`<svg class=${'na ' + mood} width=${s} height=${s} viewBox="0 0 44 44" aria-hidden="true"><circle cx="6.500" cy="19" r="5.500" fill="#5a4638"/><circle cx="37.500" cy="19" r="5.500" fill="#5a4638"/><path d="M11 13l-3.500 2.500M33 13l3.500 2.500" stroke="#d98a76" stroke-width="3.500" stroke-linecap="round"/><circle cx="22" cy="23" r="15" fill="#f3cfae"/><path d="M7 21.500C7.500 11 14 6 22 6s14.500 5 15 15.500C31 20 27 17 25 12.500 21.500 17.500 14 21 7 21.500z" fill="#5a4638"/><g fill="#2f3d37"><circle cx="16.500" cy="24.500" r="1.700"/><circle cx="27.500" cy="24.500" r="1.700"/></g><circle cx="12.500" cy="28.500" r="2.200" fill="#e9a78f" opacity=".7"/><circle cx="31.500" cy="28.500" r="2.200" fill="#e9a78f" opacity=".7"/>${mood === 'ngo' && html`<path d="M14.500 20.500l4-1.500M29.500 20.500l-4-1.500" stroke="#5a4638" stroke-width="1.500" stroke-linecap="round"/>`}<path d=${FACE[mood]} fill=${mood === 'vui' ? '#b5513e' : 'none'} stroke="#8a4a38" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const Says = ({ mood, children }) => html`<div class="says"><${Na} mood=${mood} /><p><span class="vh">Na: </span>${children}</p></div>`;

/** Vì sao phải có nó: đoán trước, rồi mở chuỗi suy luận từ sự thật gốc. */
export const Why = ({ id }) => html`<details class="root" key=${id}><summary onClick=${() => sfx('tap')}>Why do we need it? Guess, then open<${Icon} n="next" s=${16} /></summary><div>${ROOT[id][0].map(f => html`<p key=${f}><b>${FACTS[f][0]}</b>${FACTS[f][1]}</p>`)}<p class="so">${ROOT[id][1]}</p></div></details>`;

/** Bé Na hỏi một câu, chọn cách trả lời: dễ hiểu, đúng mà toàn tên gọi, hoặc sai. */
export function KidQuiz({ c, onDone, foot }) {
  const [mood, setMood] = useState('hoi'), [q] = useState(() => { const [ask, ...o] = c.kid; return { q: ask, a: o.map(x => x[0]), r: o.map(x => x[1]), tag: ['Na gets it.', 'Correct, but Na doesn\'t get it.', 'Na is puzzled.'], ok: 0 }; });
  return html`<${Quiz} q=${q} foot=${foot} head=${html`<${Says} mood=${mood}>${q.q}</${Says}>`} onDone=${ok => { setMood(ok ? 'vui' : 'ngo'); onDone(ok); }} />`;
}

/** Một câu hỏi vặn: trả lời thành tiếng, mở ra so, tự chấm. */
export function Probe({ g, on }) {
  const [open, setOpen] = useState(false);
  return html`<${Says} mood="hoi">${g[0]}</${Says}>${open
    ? html`<div class="why good" role="status">${g[1]}</div><p class="hint">Did you say this? Different words count too.</p><div class="row two"><button class="btn soft" onClick=${() => { sfx('bad'); on(false); }}>Still stuck</button><button class="btn main" onClick=${() => { sfx('good'); on(true); }}>Said it</button></div>`
    : html`<p class="hint">Answer out loud, in plain words, then open it to compare.</p><button class="btn main wide" onClick=${() => { sfx('pop'); setOpen(true); }}><${Icon} n="eye" s=${18} />I've answered, compare</button>`}`;
}

const FEEL = ['Fuzzy', 'Okay', 'Can teach it'];
const Feel = ({ t, v, on }) => html`<fieldset class="feel"><legend>${t}</legend>${FEEL.map((f, i) => html`<button type="button" key=${i} aria-pressed=${v === i} onClick=${() => { sfx('tap'); on(i); }}>${f}</button>`)}</fieldset>`;
const Gaps = ({ c, list }) => html`<ul class="fix">${list.map(i => c.gaps[i]).map(([q, a, see]) => html`<li key=${q}><b>${q}</b><span>${a}</span>${see && html`<small><${Icon} n="eye" s=${16} />${see}</small>`}</li>`)}</ul>`;

const draft = {}; // giữ lời đang kể khi người học qua tab khác xem lại
const START = { step: 0, txt: '', a: null, b: null, i: 0, gaps: [], model: false };
const STEPS = ['Learn', 'Tell', 'Gaps', 'Shorter'];
export function Teach({ c, done }) {
  const old = S.teach[c.id], [d, setD] = useState(() => draft[c.id] || { ...START, step: old ? 3 : 0 }), put = o => setD(draft[c.id] = { ...d, ...o });
  const jar = hard(d.txt).slice(0, 4), n = words(d.txt), box = (ph, rows) => html`<textarea id="ke" rows=${rows} maxlength="700" aria-label="Your explanation" placeholder=${ph} value=${d.txt} onInput=${e => put({ txt: e.target.value })}></textarea>`;
  // Sang bước mới thì kéo bước đó lên đầu bảng; lúc vừa mở chỉ làm vậy khi bảng thấp (điện thoại)
  const top = useRef(null), first = useRef(true);
  useEffect(() => { const b = top.current.closest('.pbody'), was = first.current; first.current = false; if (b && !(was && b.clientHeight > 420)) b.scrollTop += top.current.getBoundingClientRect().top - b.getBoundingClientRect().top - 4; }, [d.step, d.i]);
  const save = () => { sfx('win'); update(s => { s.teach[c.id] = { t: Date.now(), txt: d.txt.trim(), gaps: d.gaps, a: d.a, b: d.b }; }); review(c.id + ':day', !d.gaps.length); delete draft[c.id]; setD({ ...START, step: 3 }); };
  const again = () => { sfx('tap'); put({ ...START, txt: old.txt }); };
  const body = [
    () => html`<${Says} mood="hoi">What's “${c.vi}”?</${Says}>
      <p class="hint">Na is 7 and knows nothing about computers. Wherever you stumble, that's a spot you don't fully understand yet.</p>
      <${Feel} t="Before you explain: how well do you think you understand it?" v=${d.a} on=${a => put({ a })} />
      ${box('It\'s like…', 4)}<p class="hint">Type a few sentences, or say it out loud, then press the button.</p>
      <button class="btn main wide" onClick=${() => { sfx('pop'); put({ step: 1, i: 0, gaps: [] }); }}>I'm done, let Na ask<${Icon} n="next" s=${18} /></button>`,
    () => html`${d.i === 0 && jar.length > 0 && html`<div class="hard"><${Says} mood="ngo">${jar.map(([w], i) => (i ? ', ' : '') + `“${w}”`).join('')}? What does that mean?</${Says}><dl>${jar.map(([w, e]) => html`<div key=${w}><dt>${w}</dt><dd>${e}</dd></div>`)}</dl><button class="btn soft" onClick=${() => put({ step: 0 })}><${Icon} n="undo" s=${17} />Edit my explanation</button></div>`}
      <p class="hint">Na's question ${d.i + 1} of ${c.gaps.length}</p>
      <${Probe} key=${d.i} g=${c.gaps[d.i]} on=${ok => { const gaps = ok ? d.gaps : [...d.gaps, d.i], end = d.i + 1 >= c.gaps.length; put({ gaps, i: end ? 0 : d.i + 1, step: end ? 2 : 1 }); }} />`,
    () => html`${d.gaps.length ? html`<h2>Gaps to patch first: ${d.gaps.length}</h2><${Gaps} c=${c} list=${d.gaps} />` : html`<${Says} mood="vui">I get almost all of it!</${Says}>`}
      <h2>Now tell it again, shorter</h2>${box('Two or three sentences, no hard words.', 4)}
      <p class="hint">${n > 45 ? `Words: ${n}. Try to get down to 45.` : jar.length ? `Hard words left: ${jar.map(x => x[0]).join(', ')}.` : 'If you can tell it in two or three sentences, you have the core.'}</p>
      ${d.model ? html`<p class="hint">One way to tell it</p><blockquote class="say">${c.plain}</blockquote>` : html`<button class="btn soft" onClick=${() => { sfx('pop'); put({ model: true }); }}><${Icon} n="eye" s=${18} />I'm done, show me one way</button>`}
      <${Feel} t="Now how well do you think you understand it?" v=${d.b} on=${b => put({ b })} />
      <button class="btn main wide" onClick=${save}><${Icon} n="check" s=${18} />Save my explanation</button>`,
    () => html`<${Says} mood="vui">${old.gaps.length ? 'I get it! I\'ll ask you about those other spots again tomorrow.' : 'I get it! I\'m off to tell my friend.'}</${Says}>
      <p class="hint">${old.txt ? 'Your explanation' : 'One way to tell it'}</p><blockquote class="say">${old.txt || c.plain}</blockquote>
      ${old.a !== null && old.b !== null && html`<p class="shift"><span>Before: <b>${FEEL[old.a]}</b></span><${Icon} n="next" s=${16} /><span>After: <b>${FEEL[old.b]}</b></span></p>${old.b < old.a && html`<p class="hint">A lower score is good news: explaining it shows you what you only thought you knew.</p>`}`}
      ${old.gaps.length > 0 && html`<h2>Gaps left: ${old.gaps.length}</h2><${Gaps} c=${c} list=${old.gaps} />`}
      <div class="row two"><button class="btn soft" onClick=${again}>Tell it again</button><button class="btn main" onClick=${done}>Say it like in an interview<${Icon} n="next" s=${18} /></button></div>`,
  ][d.step];
  return html`<ol ref=${top} class="fey" aria-label="Feynman's four steps">${STEPS.map((t, i) => html`<li key=${t} class=${cx(i < d.step + 1 && 'on', i === d.step + 1 && 'now')} aria-current=${i === d.step + 1 ? 'step' : null}>${t}</li>`)}</ol><div class="tab" key=${d.step + ':' + d.i}>${body()}</div>`;
}
