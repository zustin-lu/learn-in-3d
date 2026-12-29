// Sổ tay: tra cứu mọi khái niệm theo chương hoặc theo chữ gõ vào (không cần dấu).
import { html, useState, Icon, asset, cx, sfx, useStore } from './bits.js';
import { ALSO, CHAPTERS, CONCEPTS } from 'course/concepts/index.js';
import { course } from 'course/course.js';
import { FACTS, ROOT } from 'course/teach/roots.js';
import { Na } from '../teach/teach.js';

export const plain = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const HAY = Object.fromEntries(CONCEPTS.map(c => [c.id, plain([c.vi, c.en, c.gist, ALSO[c.id] || ''].join(' '))]));
export const find = q => { const w = plain(q).split(/\s+/).filter(Boolean); return CONCEPTS.filter(c => w.every(x => HAY[c.id].includes(x))); };

export function Codex() {
  const s = useStore(), [q, setQ] = useState(''), [f, setF] = useState(null), hit = find(q).filter(c => !f || ROOT[c.id][0].includes(f)), taught = CONCEPTS.filter(c => s.teach[c.id]).length, seen = CONCEPTS.filter(c => s.seen[c.id]).length;
  return html`<main class="page codex"><h1>Sổ tay</h1><p class="lead">${CONCEPTS.length} khái niệm, mỗi khái niệm một mô hình 3D để nghịch. Bạn đã xem ${seen}${taught ? `, dạy lại được ${taught}` : ''}.</p>
    <label class="find"><${Icon} n="find" /><input id="find" type="search" placeholder=${course.search} aria-label="Tìm khái niệm" value=${q} onInput=${e => setQ(e.target.value)} /></label>
    <details class="facts"><summary onClick=${() => { sfx('tap'); setF(null); }}>Nhìn từ 10 sự thật gốc</summary><p class="hint">Mọi khái niệm ở đây đều suy ra từ mười điều này. Bấm một điều để xem nó đẻ ra những gì.</p>
      <div class="tags">${Object.entries(FACTS).map(([k, [t]]) => html`<button key=${k} class=${cx('tag', f === k && 'on')} aria-pressed=${f === k} onClick=${() => { sfx('tap'); setF(f === k ? null : k); }}>${t}</button>`)}</div>${f && html`<p class="fact">${FACTS[f][1]}</p>`}</details>
    ${!hit.length && html`<p class="lead">${f ? 'Không có khái niệm nào khớp cả hai. Bỏ chọn sự thật gốc hoặc xóa chữ tìm.' : `Không có khái niệm nào khớp “${q}”. Thử một từ ngắn hơn.`}</p>`}
    ${CHAPTERS.map(ch => { const cs = hit.filter(c => c.ch === ch.n); return cs.length > 0 && html`<section key=${ch.n}><h2>${ch.n}. ${ch.name} <small>${ch.users}</small></h2><div class="cards">${cs.map(c => html`<a key=${c.id} class=${cx('card', s.seen[c.id] && 'seen')} href=${'#c-' + c.id}><img src=${asset(`img/${document.documentElement.lang}/${c.id}.webp`)} alt="" width="480" height="300" loading="lazy" /><b>${c.vi}${s.seen[c.id] && html`<${Icon} n="check" s=${16} />`}${s.teach[c.id] && html`<span class="vh">Đã dạy lại</span><${Na} mood="vui" s=${24} />`}</b><small>${c.en}</small><p>${f ? ROOT[c.id][1] : c.gist}</p></a>`)}</div></section>`; })}
  </main>`;
}
