// Bước 2 và 3 của buổi phỏng vấn CI/CD: ước lượng tải của máy CI, rồi kể dây chuyền và quy tắc.
import { html, useState, useMemo, Icon, Quiz, sfx } from 'app/ui/bits.js';
import { score } from 'app/interview/score.js';
import { load } from './problems.js';

export const STEPS = [['Hỏi rõ', 5], ['Ước lượng', 5], ['Dây chuyền', 8], ['Vẽ', 17], ['Đào sâu', 10]];
export const MAX = { ask: 20, est: 10, line: 10, draw: 45, deep: 15 };
export const PART = [['ask', 'Hỏi rõ yêu cầu'], ['est', 'Ước lượng tải CI'], ['line', 'Dây chuyền'], ['draw', 'Vẽ sơ đồ'], ['deep', 'Đào sâu']];
export const TINT = ['ci', 'dev', 'scan']; // màu của đề dễ, vừa, khó: lấy theo loại khối
export const TO = ['Sang ước lượng', 'Sang dây chuyền']; // chữ trên nút sang bước 2 và 3
export const LINK = 'Kéo từ khối này sang khối kia, theo đường đi của code và bản build.';
const num = n => n >= 1e6 ? (n / 1e6).toLocaleString('vi', { maximumFractionDigits: 1 }) + ' triệu' : (n >= 10 ? Math.round(n) : n).toLocaleString('vi', { maximumFractionDigits: 1 });

// 2. Ước lượng tải CI: đoán hàng trước, rồi mới xem phép tính.
const MAG = ['hàng đơn vị', 'hàng chục', 'hàng trăm', 'hàng nghìn', 'hàng chục nghìn', 'hàng trăm nghìn', 'hàng triệu'];
export function Est({ p, parts, next }) {
  const e = p.est, base = load(e.devs, e.push, e.min, e.have), [guess, setGuess] = useState(parts.est != null);
  const mag = useMemo(() => { const ok = Math.floor(Math.log10(base.minutes)), lo = Math.min(MAG.length - 4, Math.max(0, ok - 1 - p.id.length % 2));
    return { keep: 1, q: `${num(e.devs)} người × ${num(e.push)} lượt × ${num(e.min)} phút máy. Cả ngày dây chuyền tốn khoảng bao nhiêu phút máy?`, a: MAG.slice(lo, lo + 4).map(t => t[0].toUpperCase() + t.slice(1)), ok: ok - lo, why: `${num(e.devs)} × ${num(e.push)} = ${num(base.runs)} lượt, nhân ${num(e.min)} phút ra ${num(base.minutes)} phút máy. Để dễ hình dung: một máy chạy suốt ngày đêm được 1.440 phút.` }; }, [p]);
  const [d, setD] = useState(Math.log10(e.devs)), [push, setPush] = useState(e.push), [min, setMin] = useState(e.min), [have, setHave] = useState(e.have);
  const round = x => { const m = 10 ** Math.max(0, Math.floor(Math.log10(x)) - 1); return Math.round(x / m) * m; }, devs = round(10 ** d), t = load(devs, push, min, have), pct = Math.round(t.busy * 100);
  const R = (id, t, v, min, max, step, val, f) => html`<label class="iv-r" for=${id}><span>${t}<b>${v}</b></span><input id=${id} type="range" min=${min} max=${max} step=${step} value=${val} onInput=${x => f(+x.target.value)} /></label>`;
  if (!guess) return html`<h1>Đoán hàng trước, tính sau</h1><p class="hint">Phỏng vấn chỉ cần đúng hàng: trăm, nghìn hay chục nghìn. Phút máy là tổng thời gian mọi máy làm việc cho một lượt chạy.</p><${Quiz} q=${mag} foot=${html`<div class="iv-next"><button class="btn main" onClick=${() => setGuess(true)}>Xem phép tính<${Icon} n="next" s=${18} /></button></div>`} />`;
  return html`<h1>Tính nhẩm xem CI có kẹt không</h1><p class="hint">Kéo thử từng thanh, để ý hàng chờ đổi thế nào khi thêm máy hoặc bớt phút.</p>
    <div class="iv-est"><div class="iv-rs">${R('iv-devs', e.whoL || 'Kỹ sư', num(devs), 0, 3.3, .05, d, setD)}${R('iv-push', e.pushL || 'Lượt đẩy code mỗi người mỗi ngày', num(push), 1, 20, 1, push, setPush)}${R('iv-min', e.minL || 'Phút máy mỗi lượt', num(min), 1, e.min * 4, 1, min, setMin)}${R('iv-have', 'Số máy đang có (runner)', num(have), 1, Math.max(10, base.need * 2), 1, have, setHave)}</div>
      <dl class="iv-out2" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div><dt>Cả ngày</dt><dd>${num(t.minutes)}<small> phút máy</small></dd><p>${num(devs)} × ${num(push)} = ${num(t.runs)} lượt, mỗi lượt ${num(min)} phút</p></div><div><dt>Giờ cao điểm</dt><dd>${num(t.work)}<small> phút máy</small></dd><p>Lấy ~1/4 số lượt cả ngày: ${num(t.peak)} × ${num(min)}</p></div>
        <div class="hot"><dt>Cần ít nhất</dt><dd>${num(t.need)}<small> máy</small></dd><p>${num(t.work)} ÷ 60 phút, làm tròn lên</p></div><div style="grid-column:auto"><dt>Lượt cuối hàng chờ</dt><dd>${t.wait >= 90 ? `~${num(t.wait / 60)} giờ` : t.wait >= 1 ? `~${Math.round(t.wait)} phút` : pct >= 80 ? 'Đôi lúc' : 'Gần như không'}</dd><p>${t.wait >= 1 ? `${num(have)} máy chỉ làm được ${num(have * 60)} phút mỗi giờ` : `Máy bận ${pct}%${pct >= 80 ? ', nhiều người đẩy cùng lúc là phải chờ' : ''}`}</p></div></dl></div>
    <h2>Con số này bảo bạn làm gì?</h2><${Quiz} q=${e.quiz} onDone=${ok => { if (ok || parts.est == null) score(p.id, 'est', +ok); }} foot=${html`<div class="iv-next">${next}</div>`} />`;
}

// 3. Dây chuyền và quy tắc
export function Mid({ p, parts, next }) {
  const [a, setA] = useState(parts.line != null), [b, setB] = useState(parts.line != null);
  const stage = ([when, work, gate]) => html`<li key=${when}><b>${when}</b><br /><code>${work}</code><br /><span class="hint">Cửa: ${gate}</span></li>`, rule = ([n, t]) => html`<li key=${n}><b>${n}:</b> ${t}</li>`;
  const box = (t, tip, on, set, list, row) => html`<section class="iv-rev"><h2>${t}</h2>${on ? html`<ul class="iv-code">${list.map(row)}</ul>` : html`<p>${tip}</p>${p.level === 1 && html`<p class="hint">Ví dụ một dòng, bạn nói tiếp phần còn lại:</p><ul class="iv-code">${row(list[0])}</ul>`}<button class="btn soft" onClick=${() => { sfx('pop'); set(true); }}><${Icon} n="eye" s=${18} />Tôi nói xong, mở đáp án</button>`}</section>`;
  return html`<h1>Nói thành tiếng trước, mở sau</h1><p class="hint">Tự nói ra được mới nhớ lâu. Không cần trùng từng chữ với đáp án.</p>
    <div class="iv-two">${box('Dây chuyền', 'Lúc nào thì chạy, chạy những bước gì, và phải qua cửa nào mới được đi tiếp? Kể 2 đến 4 chặng.', a, setA, p.line, stage)}${box('Quy tắc', 'Nhánh, phiên bản, môi trường, chìa khóa: đội phải giữ những luật nào?', b, setB, p.rules, rule)}</div>
    <h2>Một lựa chọn phải bảo vệ được</h2><${Quiz} q=${p.ruleQuiz} onDone=${ok => { if (ok || parts.line == null) score(p.id, 'line', +ok); }} foot=${html`<div class="iv-next">${next}</div>`} />`;
}
