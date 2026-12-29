// Xem cả hành trình bằng video, bấm chương nào nhảy tới chương đó.
import { html, useEffect, useRef, useState, Icon, asset, cx, go, sfx } from './bits.js';
import { VIDEO } from 'course/video.js';
import { CHAPTERS } from 'course/concepts/index.js';
import { course } from 'course/course.js';
import { LANGS } from '../lang.js';
import { play } from './stream.js';

const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export function Video({ start }) {
  const v = useRef(), [at, setAt] = useState(start ? start - 1 : 0), [err, setErr] = useState(false), lang = document.documentElement.lang;
  useEffect(() => {
    if (!VIDEO) return; const el = v.current, stop = play(el, asset(`video/${lang}/index.m3u8`), () => setErr(true)), from = start ? VIDEO.at[start - 1] : 0;
    if (from) el.addEventListener('loadedmetadata', () => { el.currentTime = from; }, { once: true });
    return stop;
  }, []);
  if (!VIDEO) return html`<main class="page"><h1>The video is on its way</h1><p class="lead">While you wait, learn with the 3D model.</p><button class="btn main" onClick=${() => go('journey')}>Start the journey</button></main>`;
  const jump = i => { sfx('tap'); v.current.currentTime = VIDEO.at[i]; v.current.play().catch(() => {}); setAt(i); };
  const tick = () => { const t = v.current.currentTime + .2; let i = VIDEO.at.length - 1; while (i > 0 && VIDEO.at[i] > t) i--; if (i !== at) setAt(i); };
  return html`<main class="page film"><div class="film-a"><h1>${course.head}</h1><p class="lead">The whole journey in ${Math.round(VIDEO.sec / 60)} minutes. Watch it for the big picture, then build it yourself.</p>
      <video ref=${v} controls playsinline preload="metadata" poster=${asset(`video/${lang}/poster.webp`)} onTimeUpdate=${tick} onError=${() => { if (v.current?.error) setErr(true); }}>${Object.entries(LANGS).map(([l, name]) => html`<track key=${l} kind="subtitles" srclang=${l} label=${name} src=${asset(`video/${lang}/captions.${l}.vtt`)} />`)}</video>
      ${err && html`<p class="why bad" role="status">Could not play the video. Check your connection and reload the page.</p>`}</div>
    <aside class="film-b"><h2>Chapters</h2><ol>${CHAPTERS.map((c, i) => html`<li key=${c.n}><button class=${cx(i === at && 'on')} aria-current=${i === at ? 'true' : null} onClick=${() => jump(i)}><i>${clock(VIDEO.at[i])}</i><span><b>${c.name}</b><small>${c.users}</small></span></button></li>`)}</ol>
      <button class="btn main wide" onClick=${() => go('journey')}><${Icon} n="play" s=${18} />Build it yourself</button></aside></main>`;
}
