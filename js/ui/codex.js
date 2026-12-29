// Sổ tay: tra cứu mọi khái niệm theo chương hoặc theo chữ gõ vào (không cần dấu).
import { html, useState, Icon, cx, sfx, useStore } from './bits.js';
import { CHAPTERS, CONCEPTS } from '../concepts/index.js';
import { FACTS, ROOT } from '../teach/roots.js';
import { Na } from '../teach/teach.js';

export const plain = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
// Từ hay gõ nhưng không có trong tên
const ALSO = { indexing: 'b-tree full scan cham', caching: 'redis memcached ttl', 'cache-invalidation': 'ttl stampede thundering herd', 'load-balancer': 'nginx round robin can bang tai', 'message-queue': 'kafka rabbitmq sqs async', 'pub-sub': 'kafka event su kien', 'object-storage': 's3 anh video file', idempotency: 'trung lap thanh toan hai lan key', 'rate-limiting': 'token bucket 429 gioi han', 'circuit-breaker': 'cau dao ngat', retry: 'backoff jitter thu lai', failover: 'backup du phong mat du lieu', cap: 'nhat quan san sang partition', quorum: 'nhat quan w r n consistency', saga: 'giao dich phan tan bu tru', 'distributed-lock': 'khoa redlock', transactions: 'acid giao dich', realtime: 'websocket sse long polling', observability: 'log metric trace giam sat', deployment: 'canary blue green rollback', stateless: 'session sticky', 'sql-nosql': 'mongodb postgres mysql cassandra', sharding: 'partition consistent hashing', replication: 'read replica lag', search: 'elasticsearch inverted index tim kiem', cdn: 'cloudflare edge cache', autoscaling: 'kubernetes hpa', dns: 'ten mien ip route53', timeout: 'treo cho deadline', microservices: 'monolith tach dich vu', 'multi-region': 'geo da vung', 'api-gateway': 'cong auth routing' };
const HAY = Object.fromEntries(CONCEPTS.map(c => [c.id, plain([c.vi, c.en, c.gist, ALSO[c.id] || ''].join(' '))]));
export const find = q => { const w = plain(q).split(/\s+/).filter(Boolean); return CONCEPTS.filter(c => w.every(x => HAY[c.id].includes(x))); };

export function Codex() {
  const s = useStore(), [q, setQ] = useState(''), [f, setF] = useState(null), hit = find(q).filter(c => !f || ROOT[c.id][0].includes(f)), taught = CONCEPTS.filter(c => s.teach[c.id]).length, seen = CONCEPTS.filter(c => s.seen[c.id]).length;
  return html`<main class="page codex"><h1>Sổ tay</h1><p class="lead">${CONCEPTS.length} khái niệm, mỗi khái niệm một mô hình 3D để nghịch. Bạn đã xem ${seen}${taught ? `, dạy lại được ${taught}` : ''}.</p>
    <label class="find"><${Icon} n="find" /><input id="find" type="search" placeholder="Tìm: redis, trừ tiền hai lần, chậm…" aria-label="Tìm khái niệm" value=${q} onInput=${e => setQ(e.target.value)} /></label>
    <details class="facts"><summary onClick=${() => { sfx('tap'); setF(null); }}>Nhìn từ 10 sự thật gốc</summary><p class="hint">Mọi khái niệm ở đây đều suy ra từ mười điều này. Bấm một điều để xem nó đẻ ra những gì.</p>
      <div class="tags">${Object.entries(FACTS).map(([k, [t]]) => html`<button key=${k} class=${cx('tag', f === k && 'on')} aria-pressed=${f === k} onClick=${() => { sfx('tap'); setF(f === k ? null : k); }}>${t}</button>`)}</div>${f && html`<p class="fact">${FACTS[f][1]}</p>`}</details>
    ${!hit.length && html`<p class="lead">${f ? 'Không có khái niệm nào khớp cả hai. Bỏ chọn sự thật gốc hoặc xóa chữ tìm.' : `Không có khái niệm nào khớp “${q}”. Thử một từ ngắn hơn.`}</p>`}
    ${CHAPTERS.map(ch => { const cs = hit.filter(c => c.ch === ch.n); return cs.length > 0 && html`<section key=${ch.n}><h2>${ch.n}. ${ch.name} <small>${ch.users}</small></h2><div class="cards">${cs.map(c => html`<a key=${c.id} class=${cx('card', s.seen[c.id] && 'seen')} href=${'#kn-' + c.id}><img src=${`img/${c.id}.webp`} alt="" width="480" height="300" loading="lazy" /><b>${c.vi}${s.seen[c.id] && html`<${Icon} n="check" s=${16} />`}${s.teach[c.id] && html`<span class="vh">Đã dạy lại</span><${Na} mood="vui" s=${24} />`}</b><small>${c.en}</small><p>${f ? ROOT[c.id][1] : c.gist}</p></a>`)}</div></section>`; })}
  </main>`;
}
