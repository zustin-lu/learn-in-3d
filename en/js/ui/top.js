// Phần đầu trang dùng chung cho trang chọn khóa và mọi khóa.
import { html, useState, Icon, sfx } from './bits.js';
import { update } from '../store.js';
import { LANGS, choose, detect, here, saved } from '../lang.js';

export const Lang = () => html`<div class="lang" role="group" aria-label="Ngôn ngữ"><${Icon} n="globe" s=${18} />${Object.entries(LANGS).map(([l, name]) => html`<button key=${l} lang=${l} aria-pressed=${l === here()} aria-label=${name} onClick=${() => { sfx('tap'); choose(l); }}>${l.toUpperCase()}</button>`)}</div>`;

const ASK = { vi: ['Trang này có bản tiếng Việt.', 'Xem tiếng Việt', 'Đóng'], en: ['This page is available in English.', 'Read in English', 'Close'] };
/** Vào thẳng một liên kết không đúng ngôn ngữ của mình: mời đổi, không tự nhảy. */
export function Other() {
  const [to, setTo] = useState(() => { const l = detect(); return saved() || l === here() ? null : l; }); if (!to) return null;
  const [text, yes, no] = ASK[to];
  return html`<div class="other" lang=${to}><span>${text}</span><button class="btn main" onClick=${() => choose(to)}>${yes}</button><button class="iconbtn" aria-label=${no} onClick=${() => { choose(here()); setTo(null); }}><${Icon} n="x" /></button></div>`;
}

export const Settings = ({ s }) => html`<label class="tog"><input id="set-sound" type="checkbox" checked=${s.sound} onChange=${e => update(x => { x.sound = e.target.checked; })} />Âm thanh</label>
  <label class="tog"><input id="set-fps" type="checkbox" checked=${s.fps} onChange=${e => update(x => { x.fps = e.target.checked; })} />Hiện tốc độ khung hình</label>`;
