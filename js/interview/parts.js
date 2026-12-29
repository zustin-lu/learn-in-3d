// Bước 2 và 3 của một buổi phỏng vấn thiết kế hệ thống. Khóa nào hỏi khác thì tự viết parts.js với cùng tên export.
import { html, useState, useMemo, Icon, Quiz, sfx } from '../ui/bits.js';
import { score } from './score.js';

export const STEPS = [['Hỏi rõ', 5], ['Ước lượng', 5], ['API, dữ liệu', 8], ['Vẽ', 17], ['Đào sâu', 10]];
export const MAX = { ask: 20, est: 10, data: 10, draw: 45, deep: 15 };
export const PART = [['ask', 'Hỏi rõ yêu cầu'], ['est', 'Ước lượng'], ['data', 'API và dữ liệu'], ['draw', 'Vẽ hệ thống'], ['deep', 'Đào sâu']];
export const TINT = ['svc', 'client', 'cache']; // màu của đề dễ, vừa, khó: lấy theo loại khối
export const TO = ['Sang ước lượng', 'Sang API, dữ liệu']; // chữ trên nút sang bước 2 và 3
export const LINK = 'Kéo từ khối này sang khối kia, theo đường đi của yêu cầu. Queue thì kéo sang worker.';
const num = n => n >= 1e9 ? (n / 1e9).toLocaleString('vi', { maximumFractionDigits: 1 }) + ' tỷ' : n >= 1e6 ? (n / 1e6).toLocaleString('vi', { maximumFractionDigits: 1 }) + ' triệu' : n >= 1e4 ? Math.round(n / 1e3).toLocaleString('vi') + ' nghìn' : n >= 10 ? Math.round(n).toLocaleString('vi') : n > 0 && n < .1 ? 'dưới 0,1' : n.toLocaleString('vi', { maximumFractionDigits: 1 });
const bytes = kb => { let i = 0; while (kb >= 1000 && i < 5) { kb /= 1000; i++; } return kb < 1 && !i ? Math.round(kb * 1000) + ' byte' : kb.toLocaleString('vi', { maximumFractionDigits: kb < 10 ? 1 : 0 }) + ' ' + ['KB', 'MB', 'GB', 'TB', 'PB', 'EB'][i]; };

// 2. Ước lượng: đoán hàng trước, rồi mới xem phép tính.
const MAG = ['hàng đơn vị', 'hàng chục', 'hàng trăm', 'hàng nghìn', 'hàng chục nghìn', 'hàng trăm nghìn', 'hàng triệu', 'hàng chục triệu', 'hàng trăm triệu'];
export function Est({ p, parts, next }) {
  const [guess, setGuess] = useState(parts.est != null);
  const mag = useMemo(() => { const e = p.est, x = e.dau * e.per / 86400 * (e.flat ? 1 : 3), ok = Math.max(0, Math.floor(Math.log10(x))), lo = Math.min(MAG.length - 4, Math.max(0, ok - 1 - p.id.length % 2));
    return { keep: 1, q: `${num(e.dau)} × ${num(e.per)} lượt mỗi ngày. ${e.flat ? 'Mỗi giây' : 'Giờ cao điểm'} khoảng bao nhiêu lượt${e.flat ? '' : ' mỗi giây'}?`, a: MAG.slice(lo, lo + 4).map(t => t[0].toUpperCase() + t.slice(1)), ok: ok - lo, why: `Một ngày có khoảng 100 nghìn giây, nên bỏ bớt 5 số 0${e.flat ? '' : ', rồi nhân 3 cho giờ cao điểm'}. Ra khoảng ${num(x)} mỗi giây.` }; }, [p]);
  const e = p.est, [d, setD] = useState(Math.log10(e.dau)), [per, setPer] = useState(e.per), [k, setK] = useState(Math.log10(e.kb));
  const round = x => { const m = 10 ** (Math.floor(Math.log10(x)) - 1); return Math.round(x / m) * m; }, dau = round(10 ** d), kb = round(10 ** k), day = dau * per, avg = day / 86400, w = day / (e.ratio || 1);
  const R = (id, t, v, min, max, step, val, f) => html`<label class="iv-r" for=${id}><span>${t}<b>${v}</b></span><input id=${id} type="range" min=${min} max=${max} step=${step} value=${val} onInput=${x => f(+x.target.value)} /></label>`;
  if (!guess) return html`<h1>Đoán hàng trước, tính sau</h1><p class="hint">Phỏng vấn chỉ cần đúng hàng: trăm, nghìn hay triệu.</p><${Quiz} q=${mag} foot=${html`<div class="iv-next"><button class="btn main" onClick=${() => setGuess(true)}>Xem phép tính<${Icon} n="next" s=${18} /></button></div>`} />`;
  return html`<h1>Tính nhẩm để biết khó ở đâu</h1><p class="hint">Kéo thử từng thanh. Phỏng vấn chỉ cần đúng hàng (nghìn hay triệu), không cần số lẻ.</p>
    <div class="iv-est"><div class="iv-rs">${R('iv-dau', e.dauL || 'Người dùng mỗi ngày (DAU)', num(dau), 3, 9, .05, d, setD)}${R('iv-per', e.perL, num(per), 1, e.perMax, Math.max(1, Math.round(e.perMax / 200)), per, setPer)}${R('iv-kb', e.kbL, bytes(kb), Math.log10(e.kb) - 1, Math.log10(e.kb) + 1, .05, k, setK)}</div>
      <dl class="iv-out2"><div><dt>Trung bình</dt><dd>${num(avg)}<small>/giây</small></dd><p>${num(dau)} × ${num(per)} ÷ 86.400</p></div>${!e.flat && html`<div class="hot"><dt>Giờ cao điểm</dt><dd>${num(avg * 3)}<small>/giây</small></dd><p>Lấy trung bình × 3</p></div>`}
        ${e.live ? html`<div><dt>Giữ trong RAM</dt><dd>${bytes(dau * kb)}</dd><p>Chỉ giữ bản mới nhất, ghi đè</p></div>` : html`<div><dt>Thêm mỗi năm</dt><dd>${bytes(w * kb * 365)}</dd><p>${e.ratio > 1 ? `Đọc:ghi = ${num(e.ratio)}:1, ghi ${num(w)}/ngày` : `Ghi ${num(w)} lần/ngày`}</p></div>`}</dl></div>
    <h2>Con số này bảo bạn làm gì?</h2><${Quiz} q=${e.quiz} onDone=${ok => { if (ok || parts.est == null) score(p.id, 'est', +ok); }} foot=${html`<div class="iv-next">${next}</div>`} />`;
}

// 3. API và dữ liệu
export function Mid({ p, parts, next }) {
  const [a, setA] = useState(parts.data != null), [b, setB] = useState(parts.data != null);
  const box = (t, tip, on, set, list) => html`<section class="iv-rev"><h2>${t}</h2>${on ? html`<ul class="iv-code">${list.map(x => html`<li key=${x}><code>${x}</code></li>`)}</ul>` : html`<p>${tip}</p>${p.level === 1 && html`<p class="hint">Ví dụ một dòng, bạn nói tiếp phần còn lại:</p><ul class="iv-code"><li><code>${list[0]}</code></li></ul>`}<button class="btn soft" onClick=${() => { sfx('pop'); set(true); }}><${Icon} n="eye" s=${18} />Tôi nói xong, mở đáp án</button>`}</section>`;
  return html`<h1>Nói thành tiếng trước, mở sau</h1><p class="hint">Tự nói ra được mới nhớ lâu. Không cần trùng từng chữ với đáp án.</p>
    <div class="iv-two">${box('API chính', `“${p.scope.yes[0]}” gọi API nào, gửi gì, nhận gì? Kể 2 đến 3 cái.`, a, setA, p.api)}${box('Dữ liệu', 'Lưu những bảng nào? Khóa của từng bảng là gì?', b, setB, p.data)}</div>
    <h2>Một lựa chọn phải bảo vệ được</h2><${Quiz} q=${p.dataQuiz} onDone=${ok => { if (ok || parts.data == null) score(p.id, 'data', +ok); }} foot=${html`<div class="iv-next">${next}</div>`} />`;
}
