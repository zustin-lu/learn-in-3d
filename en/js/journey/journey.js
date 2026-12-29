import { html, useEffect, useMemo, useRef, useState, Icon, Quiz, reveal, cx, go, sfx, useStore, order } from '../ui/bits.js';
import { Frame, newKit, useStats } from '../ui/scene.js';
import { CHAPTERS, byId, load } from 'course/concepts/index.js';
import { award, review, update, S } from '../store.js';
import { World } from '../world/world.js';
import { KINDS } from 'course/world/models.js';
import { STEPS } from 'course/journey/steps.js';
import { TOPO, ghost } from './topo.js';
import { patch } from '../world/patch.js';
import { course } from 'course/course.js';
import { SCENES } from 'course/journey/scenes.js';
import { KidQuiz, Why } from '../teach/teach.js';

const last = STEPS.length - 1;

export function Journey() {
  const st = useStore(), [s, setS] = useState(() => Math.min(S.j.s, last)), [b, setB] = useState(() => (S.j.b === 1 && !STEPS[Math.min(S.j.s, last)].pick ? 0 : S.j.b)), step = STEPS[s];
  const [wrong, setWrong] = useState([]), [hit, setHit] = useState(null), [tryI, setTry] = useState(-1), [ins, setIns] = useState(null), [ban, setBan] = useState(null);
  const [stats, setStat] = useStats(course.stats), w = useRef(null), k = useRef(null), mNow = useRef([0, 0, 0, 0]), timers = useRef([]), fresh = useRef(true), act = useRef({}), scene = useRef(null), box = useRef();
  const topo = TOPO[s], jump = (ns, nb) => { setS(ns); setB(nb); setWrong([]); setHit(null); setTry(-1); setIns(null); };

  // Số liệu chạy mượt tới giá trị mới
  const meter = m => {
    const a = [...mNow.current], z = course.read(m); mNow.current = z;
    const put = t => course.show(setStat, z.map((x, i) => a[i] + (x - a[i]) * t), z);
    if (k.current && !fresh.current) k.current.tween(800, put, k.current.ease.out); else put(1);
  };
  const later = (ms, f) => timers.current.push(setTimeout(f, ms));
  const alarm = (text, tone) => { setBan({ text, tone, n: Math.random() }); if (tone !== 'chap') sfx('alarm'); };

  useEffect(() => {
    let on = true, kit;
    newKit({ packets: 500 }).then(x => {
      if (!on) return x.dispose();
      kit = k.current = x; w.current = new World(x, { onTap: (id, d, K) => { sfx('tap'); setIns({ name: d.name || K.name, what: K.what, c: d.c || K.c }); }, onBuild: () => act.current.build?.() });
      x.stage.show(x, true); act.current.paint(true); fresh.current = false;
    }).catch(e => console.error(e));
    return () => { on = false; timers.current.forEach(clearTimeout); kit?.dispose(); w.current = k.current = null; };
  }, []);

  const paint = act.current.paint = instant => {
    timers.current.forEach(clearTimeout); timers.current = []; setBan(null);
    const W = w.current; if (!W) return;
    if (step.boss) { W.set(patch(topo.base, scene.current), { instant }); meter(topo.m); alarm('Your shift begins'); later(3500, () => setBan(null)); return; }
    if (b === 0) {
      if (instant) { W.set(topo.top, { instant }); meter(step.m); if (step.alarm) alarm(step.alarm); } else {
        const newCh = s > 0 && STEPS[s - 1].ch !== step.ch; if (newCh) alarm(`Chapter ${step.ch}: ${CHAPTERS[step.ch - 1].name}. ${course.chapter(CHAPTERS[step.ch - 1])}`, 'chap');
        const d = newCh ? 1900 : 250; W.set(topo.base); later(d, () => { W.set(topo.top); meter(step.m); }); if (step.alarm) later(d + 700, () => alarm(step.alarm));
      }
      if (!step.pick) later(instant ? 0 : 900, () => W.set(ghost(s)));
    } else if (b === 1) { W.set(ghost(s), { instant }); meter(step.m); } else { W.set(topo.aft, { instant }); meter(step.m2); }
  };
  useEffect(() => { if (!fresh.current) { paint(false); box.current?.focus({ preventScroll: true }); } update(x => { x.j = { ...x.j, s, b, max: Math.max(x.j.max || 0, s) }; }); }, [s, b]);

  useEffect(() => { reveal(box.current?.querySelector('.opts .why')); }, [wrong, tryI]);
  const pick = i => {
    const p = step.pick[i]; if (hit !== null) return;
    if (p.ok) { sfx('good'); setHit(i); if (!wrong.length && !S.j.done['p' + s]) { award(5); update(x => { x.j.done['p' + s] = 1; }); } setB(1); } else { sfx('bad'); setWrong(a => [...a.filter(x => x !== i), i]); setBan(null); w.current?.set(patch(topo.top, p.p)); meter(p.m || step.m); }
  };
  const build = act.current.build = () => {
    if (step.boss || !(b === 1 || (b === 0 && !step.pick))) return;
    sfx('win'); setB(2); setIns(null); setTimeout(() => { w.current?.cheer(step.build); k.current && (k.current.stage.shadowFrames = 4); }, 650);
  };
  const tryIt = i => { const off = tryI === i; setTry(off ? -1 : i); sfx(off ? 'tap' : step.try[i].bad ? 'bad' : 'pop'); w.current?.set(off ? topo.aft : patch(topo.aft, step.try[i].p)); meter(off ? step.m2 : step.try[i].m || step.m2); };
  const next = () => { if (!st.j.done[s]) { award(10); update(x => { x.j.done[s] = 1; }); } if (s < last) jump(s + 1, 0); };
  const toRecall = () => (STEPS[s + 1]?.c === step.c ? next() : (tryI >= 0 && w.current?.set(topo.aft), setB(3)));

  const tip = s < 4 ? 'Tap any block to see what it does. Drag to rotate.' : b === 0 && step.tip;
  const play = useMemo(() => v => { scene.current = v; w.current?.set(patch(topo.base, v)); }, [s]);
  const chSteps = STEPS.filter(x => x.ch === step.ch), pos = chSteps.indexOf(step);
  const bottom = ins ? html`<div class="ins" role="status"><div><b>${ins.name}</b><p>${ins.what}</p></div>${ins.c && html`<button class="btn soft" onClick=${() => go('c-' + ins.c)}>See the model</button>`}<button class="iconbtn" aria-label="Close" onClick=${() => setIns(null)}><${Icon} n="x" /></button></div>` : tip && html`<p class="note">${tip}</p>`;
  return html`<${Frame} top=${html`${!step.boss && stats}${ban && html`<div class=${cx('ban', ban.tone)} key=${ban.n} role="alert"><${Icon} n=${ban.tone === 'chap' ? 'map' : 'alert'} />${ban.text}</div>`}`} bottom=${bottom} cls="jr">
    <div class="phead"><button class="iconbtn" disabled=${!s && !b} aria-label="Go back" onClick=${() => { sfx('tap'); step.boss || b === 0 ? s && jump(s - 1, STEPS[s - 1].boss ? 0 : 2) : jump(s, 0); }}><${Icon} n="back" /></button><span class="chn">Chapter ${step.ch}: ${CHAPTERS[step.ch - 1].name}</span>
      <span class="prog" role="img" aria-label=${`Step ${pos + 1} of ${chSteps.length}`}>${chSteps.map((x, i) => html`<i key=${x.id} class=${cx(i < pos && 'on', i === pos && 'now')}></i>`)}</span></div>
    ${step.boss ? html`<${Boss} key=${step.id} step=${step} done=${next} lastOne=${s === last} play=${play} />` : html`
    <div class="pbody" key=${s + ':' + b} ref=${box} tabindex="-1"><div class="tab">
      ${b < 2 && html`<h1 class="ctitle">${step.t}</h1><p class="gist">${step.say}</p>`}
      ${b === 0 && step.pick && html`<h2 class="askq">${step.ask}</h2><div class="opts">${order(step.id + step.ask, step.pick.length).map(i => [step.pick[i], i]).map(([p, i]) => html`<div key=${i}><button class=${cx('opt', wrong.includes(i) && 'no')} onClick=${() => pick(i)}><span>${p.t}</span>${wrong.includes(i) && html`<${Icon} n="x" />`}</button>${wrong.at(-1) === i && html`<div class="why bad" role="status">${p.r}</div>`}</div>`)}</div>`}
      ${b === 1 && html`<div class="why good"><b>${step.pick.find(p => p.ok).t}.</b> ${step.pick.find(p => p.ok).r}</div><p class="hint">Tap the blinking block in the model, or the button below.</p>`}
      ${b === 2 && html`<${Learn} step=${step} tryI=${tryI} tryIt=${tryIt} />`}
      ${b === 3 && html`<${Recall} step=${step} next=${next} />`}
    </div></div>
    ${(b === 1 || (b === 0 && !step.pick)) && html`<div class="pfoot"><button class="btn main pulse wide" onClick=${build}><${Icon} n="plus" />${step.cta}</button></div>`}
    ${b === 2 && html`<div class="pfoot">${st.seen[step.c] ? html`<button class="btn ghost" onClick=${() => go('c-' + step.c)}><${Icon} n="eye" s=${18} />Look at the model again</button><button class="btn main" onClick=${toRecall}>Next<${Icon} n="next" s=${18} /></button>` : html`<button class="btn ghost" onClick=${toRecall}>Later</button><button class="btn main" onClick=${() => go('c-' + step.c)}><${Icon} n="eye" s=${19} />See the real-life model</button>`}</div>`}`}
  </${Frame}>`;
}

const Learn = ({ step, tryI, tryIt }) => { const c = byId[step.c]; return html`<h1 class="ctitle">${c.vi}</h1><p class="en">${c.en}</p><p class="gist">${step.win}</p>
  <div class="like"><b>It's like</b><p>${step.like}</p></div><${Why} id=${step.c} />
  ${step.try && html`<h2>Play with it</h2><div class="opts">${step.try.map((t, i) => html`<div key=${i}><button class=${cx('opt tri', tryI === i && 'on')} aria-pressed=${tryI === i} onClick=${() => tryIt(i)}><span>${t.t}</span><${Icon} n=${tryI === i ? 'undo' : 'bolt'} s=${18} /></button>${tryI === i && html`<div class=${cx('why', t.bad ? 'bad' : 'good')} role="status">${t.r}</div>`}</div>`)}</div>`}`; };

function Recall({ step, next }) {
  const [c, setC] = useState(null), [ok, setOk] = useState(null), qi = useMemo(() => ['kid', 0, 1].find(k => !S.srs[`${step.c}:${k}`]) ?? 2, [step.c]);
  useEffect(() => { let on = true; load(step.c).then(x => on && setC(x), () => on && setC({ quiz: [] })); return () => { on = false; }; }, [step.c]);
  if (!c) return html`<p class="hint">Loading questions…</p>`;
  const kid = qi === 'kid' && c.kid, q = kid || c.quiz[qi], done = r => { setOk(r); review(`${step.c}:${qi}`, r); }, foot = html`<button class="btn main wide" onClick=${next}>Next step<${Icon} n="next" s=${18} /></button>`; if (!q) return html`<button class="btn main" onClick=${next}>Next step</button>`;
  return html`<p class="hint">${kid ? 'Which one would Na, age 7, understand best?' : 'Recall it without looking at the model'}</p>${kid ? html`<${KidQuiz} c=${c} onDone=${done} foot=${foot} />` : html`<${Quiz} q=${q} onDone=${done} foot=${foot} />`}
    ${ok === null && html`<button class="btn ghost" onClick=${next}>Skip this question</button>`}`;
}

/** Ca trực: xem cảnh, chọn thuốc. Hết lượt thì cho làm lại đúng những câu vừa sai. */
const kept = {}; // ca trực đã xong: mở mô hình rồi quay lại vẫn còn kết quả
function Boss({ step, done, lastOne, play }) {
  const all = step.items.length, m = kept[step.id], [q, setQ] = useState(() => m?.q || step.items.map((_, i) => i)), [i, setI] = useState(m ? m.q.length : 0), [bad, setBad] = useState(m?.bad || []), [round, setRound] = useState(m?.round || 0), it = step.items[q[i]], n = all - bad.length;
  useEffect(() => { play(it ? SCENES[step.id][q[i]] : null); if (it) delete kept[step.id]; else kept[step.id] = { q, bad, round }; }, [i, q]);
  const page = useRef(); useEffect(() => { if (i) page.current?.focus({ preventScroll: true }); }, [i]);
  useEffect(() => () => play(null), []);
  const quiz = useMemo(() => it && { q: it.s, a: it.o.map(id => byId[id].vi + ' (' + byId[id].en + ')'), ok: it.o.indexOf(it.ok), why: it.why, salt: round || '' }, [i, q]);
  const leave = () => { delete kept[step.id]; done(); if (lastOne) go('interview'); }, on = lastOne ? 'Enter the interview room' : `On to chapter ${step.ch + 1}`;
  if (!it) return html`<div class="pbody"><div class="tab done"><b>${n}/${all}</b><h1 class="ctitle">${bad.length ? `${bad.length} spots to look at again` : lastOne ? course.finish : 'A smooth shift'}</h1>
    <p>${bad.length ? 'Redoing them right now is when they stick best. They will also come back in Review.' : 'You can tell the illness from its symptoms. That\'s what interviewers look for.'}</p>
    ${bad.length > 0 && html`<ul class="rv-weak">${bad.map(x => step.items[x].ok).map(id => html`<li key=${id}><a href=${'#c-' + id}><b>${byId[id].vi}</b><span>See the model</span></a></li>`)}</ul>`}</div></div>
    <div class="pfoot">${bad.length > 0 && html`<button class="btn ghost" onClick=${leave}>${lastOne ? 'Later' : on}</button>`}<button class="btn main wide" onClick=${bad.length ? () => { sfx('tap'); setQ(bad); setBad([]); setI(0); setRound(round + 1); } : leave}>${bad.length ? `Redo ${bad.length} missed questions` : on}<${Icon} n=${bad.length ? 'reset' : 'next'} s=${18} /></button></div>`;
  return html`<div class="pbody" key=${round + ':' + i} ref=${page} tabindex="-1"><div class="tab"><h1 class="ctitle">${round ? 'Redo the missed question' : step.t}</h1><p class="hint">Incident ${i + 1} of ${q.length}. Look at the model, read the symptoms, then pick a fix.</p>
    <${Quiz} q=${quiz} onDone=${r => { if (r) { const once = `${step.id}:${q[i]}`; if (!round && !S.j.done[once]) { award(10); update(x => { x.j.done[once] = 1; }); } } else setBad(a => [...a, q[i]]); review(it.ok + ':0', r); }} foot=${html`<button class="btn main wide" onClick=${() => setI(i + 1)}>${i + 1 < q.length ? 'Next incident' : 'End the shift'}</button>`} /></div></div>`;
}
