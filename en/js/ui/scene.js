// Khung màn hình 3D: sân khấu + lớp điều khiển + bảng bên.
import { html, useEffect, useRef, useState, Icon, cx, sfx } from './bits.js';
import { S } from '../store.js';

let host = null, stage = null, making = null;
/** Sân khấu dùng chung, chỉ tạo một lần. */
export function getStage() {
  return making ||= import('../three/stage.js').then(async ({ Stage }) => {
    host = document.createElement('div'); host.className = 'stage'; document.body.append(host);
    try { await Promise.race([document.fonts.load('700 20px "Be Vietnam Pro"', 'ế'), new Promise(r => setTimeout(r, 1500))]); } catch { /* dùng phông dự phòng */ }
    stage = new Stage(host); window.__stage = stage; return stage;
  }).catch(e => { making = null; host?.remove(); throw e; });
}
export const newKit = async opt => { const [st, { Kit }] = await Promise.all([getStage(), import('../three/kit.js')]); return new Kit(st, opt); };

/** top: số liệu, bottom: chú thích + nút. Camera tự né hai vùng này. */
export function Frame({ top, bottom, children, cls }) {
  const slot = useRef(), a = useRef(), b = useRef(), [min, setMin] = useState(false), [moved, setMoved] = useState(false), [err, setErr] = useState(null), [ready, setReady] = useState(!!stage);
  useEffect(() => {
    let on = true;
    getStage().then(st => { if (!on) return; slot.current.append(host); st.resize(); st.setActive(true); st.rig.onMoved = setMoved; setReady(true); }, e => { console.error(e); on && setErr(e); });
    return () => { on = false; stage?.setActive(false); };
  }, []);
  useEffect(() => { if (!ready) return; const f = () => { const v = slot.current.getBoundingClientRect(), p = slot.current.parentNode.nextSibling.getBoundingClientRect(); stage.right = p.top < v.top + 80 ? Math.max(0, v.right - p.left) : 0; stage.setInset(a.current.offsetHeight, b.current.offsetHeight); }, ro = new ResizeObserver(f); ro.observe(a.current); ro.observe(b.current); f(); return () => ro.disconnect(); }, [ready]);
  return html`<main class=${cx('work', cls, min && 'min')}><section class="view"><div class="slot" ref=${slot}></div>
    ${!ready && !err && html`<div class="wait">Building the 3D model…</div>`}
    ${err && html`<div class="wait">${/WebGL/i.test(err.message) ? 'This browser can\'t open 3D (WebGL).' : 'Could not load the 3D part. Check your connection and open this section again.'} The text and questions still work.</div>`}
    ${moved && html`<button class="recenter" onClick=${() => stage.rig.reset()}><${Icon} n="reset" s=${16} />Reset the view</button>`}
    ${S.fps && html`<${Fps} />`}<div class="hud"><div class="htop" ref=${a}>${top}</div><div class="hbot" ref=${b}>${bottom}</div></div></section><aside class="panel"><button class="grip" onClick=${() => setMin(!min)} aria-expanded=${!min} aria-label=${min ? 'Open the content panel' : 'Shrink the panel for a bigger model'}></button>${children}</aside></main>`;
}
function Fps() {
  const r = useRef();
  useEffect(() => { const t = setInterval(() => { if (stage && r.current) r.current.textContent = `${Math.round(stage.fps)} fps, ${(stage.cpu || 0).toFixed(1)} ms/frame, ${stage.renderer.info.render.calls} draw calls, ${stage.dpr.toFixed(2)}x`; }, 500); return () => clearInterval(t); }, []);
  return html`<div class="fps" ref=${r}></div>`;
}

/** Ô số liệu cập nhật thẳng vào DOM, không vẽ lại cây giao diện. */
export function useStats(list) {
  const refs = useRef({});
  const set = (id, v, tone) => { const e = refs.current[id]; if (!e) return; const t = String(v); if (e.b.textContent !== t) e.b.textContent = t; const c = 'stat ' + (tone || ''); if (e.root.className !== c) e.root.className = c; };
  const view = list?.length ? html`<dl class="stats">${list.map(([id, name]) => html`<div class="stat" key=${id} ref=${el => { if (el) refs.current[id] = { root: el, b: el.lastChild }; else delete refs.current[id]; }}><dt>${name}</dt><dd>–</dd></div>`)}</dl>` : null;
  return [view, set];
}

/** Dòng chú thích: chữ do mô hình tự đổi, Preact không đụng vào. */
export const useNote = () => { const r = useRef(), set = (t, tone) => { if (r.current) { r.current.textContent = t; r.current.className = 'note ' + (tone || ''); } }; return [html`<p class="note" ref=${r} role="status"></p>`, set]; };

/** Thanh điều khiển của mô hình: seg | btn | range. */
export function Controls({ list, on, pulse }) {
  const [v, setV] = useState({}), val = c => v[c.id] ?? c.value;
  const fire = (c, x) => { setV(o => ({ ...o, [c.id]: x })); on(c.id, x); };
  return html`<div class="ctrls">${list.map(c => c.type === 'seg' ? html`<div class="seg" role="radiogroup" key=${c.id} aria-label=${c.label || 'Mode'}>${c.options.map(([id, t]) => html`<button key=${id} role="radio" aria-checked=${val(c) === id} onClick=${() => { sfx('tap'); fire(c, id); }}>${t}</button>`)}</div>`
    : c.type === 'range' ? html`<label class="range" key=${c.id}><span>${c.label} <b>${c.format ? c.format(val(c)) : val(c)}</b></span><input id=${'rg-' + c.id} type="range" min=${c.min} max=${c.max} step=${c.step || 1} value=${val(c)} onInput=${e => fire(c, +e.target.value)} /></label>`
      : html`<button key=${c.id} class=${cx('btn', c.main ? 'main' : 'soft', c.danger && 'red', c.main && pulse && 'pulse')} onClick=${() => { sfx('tap'); on(c.id); }}>${c.label}</button>`)}</div>`;
}
