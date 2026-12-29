import { html, useEffect, useRef, useState, Icon, Quiz, cx, go, sfx, useStore } from './bits.js';
import { Frame, newKit, useStats, useNote, Controls } from './scene.js';
import { CONCEPTS, CHAPTERS, byId, load } from 'course/concepts/index.js';
import { markSeen, review } from '../store.js';
import { course } from 'course/course.js';
import { Teach, Why } from '../teach/teach.js';

const TABS = [['learn', 'Understand'], ['use', 'When to use'], ['teach', 'Teach it'], ['say', 'Interview'], ['test', 'Quiz']];

export function Concept({ id, back, start }) {
  const s = useStore(), m = byId[id], [c, setC] = useState(null), [d, setD] = useState(null), [tab, setTab] = useState(TABS.some(t => t[0] === start) ? start : 'learn'), [touched, setTouched] = useState(false), [err, setErr] = useState(false);
  const [note, setNote] = useNote(), [stats, setStat] = useStats(d?.stats), statRef = useRef(); statRef.current = setStat;
  useEffect(() => {
    let kit, on = true; setC(null); setD(null); setTouched(false); setErr(false);
    load(id).then(async x => {
      if (!on) return; setC(x); markSeen(id);
      const k = await newKit({ packets: x.packets || 240 }).catch(e => console.error(e)); if (!k) return; if (!on) return k.dispose();
      kit = k; const early = [];
      k.ui = { stat: (...a) => early.push(a), note() {} };
      const demo = x.demo(k); Object.assign(k.fit, demo.fit); k.tick = demo.tick; setD(demo); k.stage.show(k);
      requestAnimationFrame(() => { if (!on) return; k.ui = { stat: (...a) => statRef.current(...a), note: setNote }; setNote(demo.hello || ''); early.forEach(a => statRef.current(...a)); });
    }).catch(e => { console.error(e); if (on) setErr(true); });
    return () => { on = false; kit?.dispose(); };
  }, [id]);
  const i = m.i, prev = CONCEPTS[i - 1], next = CONCEPTS[i + 1];
  const bottom = html`${note}${d && html`<${Controls} key=${id} list=${d.controls} pulse=${!touched} on=${(a, v) => { setTouched(true); d.on(a, v); }} />`}`;
  return html`<${Frame} top=${stats} bottom=${bottom} cls=${cx('kn', !back && 'free', tab === 'teach' && 'read')}>
    <div class="phead"><button class="iconbtn" onClick=${() => back ? back() : go('handbook')} aria-label="Back"><${Icon} n="back" /></button><span>${back ? 'Back to the journey' : `Chapter ${m.ch}: ${CHAPTERS[m.ch - 1].name}`}</span>${!back && next && html`<button class="nx" onClick=${() => go('c-' + next.id)} aria-label=${'Next concept: ' + next.vi}>Next<${Icon} n="next" s=${16} /></button>`}</div>
    <div class="pbody"><h1 class="ctitle">${m.vi}</h1><p class="en">${m.en}</p><p class="gist">${m.gist}</p>
      <div class="tabs" role="tablist">${TABS.map(([t, n]) => html`<button role="tab" key=${t} aria-selected=${tab === t} onClick=${() => { sfx('tap'); setTab(t); }}>${n}</button>`)}</div>
      ${err && html`<p class="why bad">Could not load this content. Check your connection and try again.</p>`}
      ${c && html`<div class="tab" key=${id + tab}>${tab === 'learn' ? html`<${Understand} c=${c} teach=${() => { sfx('tap'); setTab('teach'); }} />` : tab === 'use' ? html`<${Use} c=${c} />` : tab === 'teach' ? html`<${Teach} c=${c} done=${() => { sfx('tap'); setTab('say'); }} />` : tab === 'say' ? html`<${Say} c=${c} />` : html`<${Test} c=${c} s=${s} />`}</div>`}
    </div>
    ${back ? html`<div class="pfoot"><button class="btn main wide" onClick=${back}>Back to the journey<${Icon} n="next" s=${18} /></button></div>` : html`<div class="pfoot"><button class="btn ghost" disabled=${!prev} onClick=${() => go('c-' + prev.id)}><${Icon} n="back" s=${18} />Previous</button><button class=${cx('btn', tab === 'teach' ? 'soft' : 'main')} disabled=${!next} onClick=${() => go('c-' + next.id)}><span class="cut">${next ? next.vi : 'The end'}</span><${Icon} n="next" s=${18} /></button></div>`}
  </${Frame}>`;
}
const Understand = ({ c, teach }) => html`<div class="pair"><div class="ph"><b>${c.real}</b><b>${course.right}</b></div>${c.map.map(([a, b]) => html`<div class="pr" key=${a}><span>${a}</span><${Icon} n="next" s=${16} /><span>${b}</span></div>`)}</div>
  ${c.numbers?.length ? html`<dl class="nums">${c.numbers.map(([a, b]) => html`<div key=${a}><dt>${a}</dt><dd>${b}</dd></div>`)}</dl>` : null}<${Why} id=${c.id} /><button class="btn soft wide" onClick=${teach}>Try explaining it to Na<${Icon} n="next" s=${18} /></button>`;
const Use = ({ c }) => html`<h2>When to use</h2><ul class="yes">${c.when.map(t => html`<li key=${t}><${Icon} n="check" s=${18} />${t}</li>`)}</ul><h2>The price you pay</h2><ul class="no">${c.cost.map(t => html`<li key=${t}><${Icon} n="alert" s=${18} />${t}</li>`)}</ul>`;
const Say = ({ c }) => { const [open, setOpen] = useState(false); return html`<h2>The interviewer asks: ${course.why(c)}</h2>${open ? html`<p class="hint">One way to say it</p><blockquote class="say">${c.say}</blockquote>` : html`<p class="hint">Say 1 or 2 sentences out loud: what it solves, and what you give up.</p><button class="btn soft" onClick=${() => { sfx('pop'); setOpen(true); }}><${Icon} n="eye" s=${18} />I've said it, show the answer</button>`}<h2>They'll ask next</h2><p class="hint">Answer out loud first, then open it.</p>${c.deep.map(([q, a]) => html`<details class="deep" key=${q}><summary>${q}</summary><p>${a}</p></details>`)}`; };
function Test({ c, s }) {
  const [i, setI] = useState(0), [ok, setOk] = useState(0), q = c.quiz[i];
  if (!q) return html`<div class="done"><b>${ok}/${c.quiz.length}</b><p>${ok === c.quiz.length ? 'You\'ve got it. Review will ask you again in a few days.' : 'The ones you missed will come back in Review.'}</p><button class="btn soft" onClick=${() => { setI(0); setOk(0); }}>Try again</button></div>`;
  return html`<p class="hint">Question ${i + 1} of ${c.quiz.length}</p><${Quiz} key=${i} q=${q} onDone=${r => { review(`${c.id}:${i}`, r); if (r) setOk(n => n + 1); }} foot=${html`<button class="btn main" onClick=${() => setI(i + 1)}>${i + 1 < c.quiz.length ? 'Next question' : 'See the result'}</button>`} />`;
}
