import { html, useState, useEffect, useRef } from 'preact';
import { S, subscribe } from '../store.js';
import { course } from 'course/course.js';

export { html, useState, useEffect, useRef };
export { useMemo, useCallback, render } from 'preact';
export const useStore = () => { const [, f] = useState(0); useEffect(() => subscribe(() => f(n => n + 1)), []); return S; };
export const go = h => { location.hash = h; };
/** Đường dẫn tới file của khóa đang học (ảnh, video), dùng chung cho mọi ngôn ngữ. */
export const root = document.documentElement.dataset.root || '.';
export const asset = p => `${root}/courses/${course.id}/${p}`;
export const cx = (...a) => a.filter(Boolean).join(' ');

const P = {
  play: 'M7 5l12 7-12 7z', next: 'M9 5l7 7-7 7', back: 'M15 5l-7 7 7 7', check: 'M5 13l4 4L19 7', x: 'M6 6l12 12M18 6L6 18', plus: 'M12 5v14M5 12h14',
  gate: 'M5 21V11a7 7 0 0114 0v10M3 21h18M9 15l2.200 2.200L15.500 12.500', film: 'M4 5h16v14H4zM10 9.500l5 2.500-5 2.500z', globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  map: 'M9 4L3 6.5v13L9 17l6 3 6-2.5v-13L15 7 9 4zM9 4v13M15 7v13', book: 'M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14', cards: 'M4 8h12v12H4zM8 8V4h12v12h-4', lab: 'M9 3h6M10 3v6L4.5 18.5A1.6 1.6 0 006 21h12a1.6 1.6 0 001.5-2.5L14 9V3M7.5 15h9',
  board: 'M3 4h18v12H3zM9 21l3-5 3 5', alert: 'M12 4l9.5 16h-19zM12 10v4.5M12 17.4v.1', sound: 'M4 9.5v5h4l5 4v-13l-5 4zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11', mute: 'M4 9.5v5h4l5 4v-13l-5 4zM17 9.5l5 5M22 9.5l-5 5', reset: 'M4 12a8 8 0 108-8 8 8 0 00-6 2.7L4 9M4 4v5h5',
  fire: 'M12 3c1 4 5 5.5 5 10.5A5 5 0 0112 19a5 5 0 01-5-5c0-2 1-3 2-4 .3 1.500 1 2 1.700 2C12.500 9.500 11 6 12 3z', eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9.500a2.500 2.500 0 100 5 2.500 2.500 0 000-5', gear: 'M12 9a3 3 0 100 6 3 3 0 000-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100', clock: 'M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v4.500l3 1.800',
  find: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5', trash: 'M5 7h14M9 7V4.500h6V7M7 7l1 13h8l1-13', bolt: 'M13 3L5 14h6l-1 7 8-11h-6z', list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01', link: 'M5 19L19 5M12 5h7v7', undo: 'M9 7L4 12l5 5M4 12h10a5 5 0 010 10h-2',
};
export const Icon = ({ n, s = 20 }) => html`<svg class="ic" width=${s} height=${s} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${P[n]} /></svg>`;

// Âm thanh nhỏ tổng hợp bằng WebAudio, chỉ phát sau khi người dùng bấm.
let ac;
const NOTES = { tap: [[520, .05]], pop: [[360, .07], [620, .09]], good: [[523, .09], [659, .09], [784, .16]], bad: [[220, .14], [175, .2]], alarm: [[740, .13], [560, .13], [740, .13], [560, .16]], win: [[523, .1], [659, .1], [784, .1], [1046, .26]] };
export function sfx(name) {
  if (!S.sound || !navigator.userActivation?.hasBeenActive) return;
  try {
    ac ||= new AudioContext(); if (ac.state === 'suspended') ac.resume(); let t = ac.currentTime + .01;
    for (const [f, d] of NOTES[name] || []) { const o = ac.createOscillator(), g = ac.createGain(); o.type = name === 'alarm' || name === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + d + .1); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .12); t += d; }
  } catch { /* máy không cho phát tiếng */ }
}

// Xáo đáp án nhưng ổn định theo câu hỏi, để vị trí đúng không lộ quy luật.
export const order = (q, n) => { let h = 7; for (const c of q) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; const j = (h >>> 16) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** Một câu hỏi. onDone(đúng?) gọi đúng một lần, khi người dùng chọn. */
/** Kéo vừa đủ để thấy lời giải và nút tiếp vừa hiện ra dưới mép bảng. */
export const reveal = el => requestAnimationFrame(() => {
  const b = el?.closest('.pbody,.page,.iv-body'); if (!b) return;
  const r = el.getBoundingClientRect(), v = b.getBoundingClientRect(), nav = document.querySelector('.nav').getBoundingClientRect().top, d = Math.min(r.bottom + 12 - (nav > v.top ? Math.min(v.bottom, nav) : v.bottom), r.top - 8 - v.top);
  if (d > 0) b.scrollBy({ top: d, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
});
export function Quiz({ q, onDone, foot, head }) {
  const [pick, setPick] = useState(null), end = useRef();
  useEffect(() => setPick(null), [q]);
  useEffect(() => { if (pick !== null) reveal(end.current); }, [pick]);
  const choose = i => { if (pick !== null) return; setPick(i); const ok = i === q.ok; sfx(ok ? 'good' : 'bad'); onDone?.(ok); };
  return html`<div class="quiz">${head || html`<p class="q">${q.q}</p>`}<div class="opts">${(q.keep ? q.a.map((_, i) => i) : order(q.q + (q.salt || ''), q.a.length)).map(i => html`<button key=${i} class=${cx('opt', pick !== null && i === q.ok && 'ok', pick === i && i !== q.ok && 'no')} aria-disabled=${pick !== null} onClick=${() => choose(i)}><span>${q.a[i]}</span>${pick !== null && i === q.ok ? html`<${Icon} n="check" />` : pick === i ? html`<${Icon} n="x" />` : null}</button>`)}</div>
    <div ref=${end}>${pick !== null && html`<div class=${cx('why', pick === q.ok ? 'good' : 'bad')} role="status"><b>${q.tag?.[pick] || (pick === q.ok ? 'That\'s right.' : 'Not quite.')}</b> ${q.r?.[pick] || q.why}</div>`}${pick !== null && foot}</div></div>`;
}

/** Hộp thoại nhỏ trong trang (thay cho confirm). */
export function Ask({ text, yes, onYes, onNo }) {
  const r = useRef(); useEffect(() => { r.current?.showModal(); }, []);
  return html`<dialog ref=${r} class="ask" onClose=${onNo}><p>${text}</p><div class="row"><button class="btn ghost" onClick=${() => r.current.close()}>Cancel</button><button class="btn red" onClick=${() => { onYes(); r.current.close(); }}>${yes}</button></div></dialog>`;
}
