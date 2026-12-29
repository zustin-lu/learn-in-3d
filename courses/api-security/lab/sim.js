// Mô phỏng một phút trước cửa API: vào là các chốt đang bật + đợt yêu cầu, ra là chuyện xấu lọt, khách thật bực mình, độ trễ, sức máy, công sức.
// Mọi con số là số ví dụ để học, không phải số đo thật.
const REQ = 4, HASH = 100, WORK = 4, BASE = 40, CAP = 240000; // lượt mỗi khách mỗi phút · ms CPU cho một lần băm mật khẩu, cho một lượt ở API · ms một lượt lúc rảnh · ms CPU của máy 4 nhân trong một phút
export const QUOTA = [5, 10, 20, 30, 60, 120, 300, 600];

// days: ngày công để dựng và trông · ms: độ trễ thêm mỗi lượt · cpu: ms CPU mỗi lượt đi qua
export const GATES = {
  https: { name: 'HTTPS', k: 'tls', c: 'tls', days: 1, ms: 8, cpu: .05, does: 'Dán kín phiếu trên đường đi, người ngồi chung wifi không đọc, không sửa được.', miss: 'Kẻ xấu cũng gửi được phiếu dán kín. Nó không xét bên trong có gì.' },
  limip: { name: 'Đếm lượt theo IP', k: 'limiter', c: 'rate-limiting', days: 1, ms: 1, cpu: .05, does: 'Mỗi địa chỉ mạng có một số lượt mỗi phút. Đếm rất rẻ, nên đứng ngay ngoài cửa.', miss: 'Cả văn phòng chung một IP thì bị tính là một người. Kẻ có nhiều IP thì đi vòng được.' },
  limacc: { name: 'Đếm lượt theo tài khoản', k: 'limiter', c: 'rate-limiting', days: 2, ms: 1, cpu: .05, does: 'Mỗi tài khoản có một số lượt. Lúc đăng nhập đếm theo tên ghi trên phiếu, đăng nhập rồi thì đếm theo vé.', miss: 'Đứng trước Xem thẻ thì chỉ đếm được lượt đăng nhập, vì vé chưa kiểm thì ghi tên ai cũng được. Kẻ xấu cố tình thử sai cũng làm chủ tài khoản phải chờ theo.' },
  csrf: { name: 'Chính bạn bấm', k: 'csrf', c: 'csrf', days: 1, ms: 0, cpu: .02, does: 'Cookie thì trình duyệt tự gửi kèm, nên đòi thêm một dấu hiệu mà trang lạ không có, ví dụ CSRF token. SameSite trên cookie đỡ thêm một lớp.', miss: 'Kẻ xấu dùng tài khoản của chính họ thì vẫn qua, vì đúng là họ bấm. Trang của mình bị cài mã lạ (XSS) thì chốt này cũng thua.' },
  check: { name: 'Soát phiếu', k: 'check', c: 'validation', days: 2, ms: 1, cpu: .1, does: 'Thiếu ô, sai kiểu thì trả lại ngay, kèm lý do để khách sửa.', miss: 'Phiếu đúng mẫu mà ý xấu thì vẫn qua, như đổi tủ 12 thành tủ 13.' },
  waf: { name: 'Lọc chữ lạ (WAF)', k: 'gateway', c: 'sql-injection', days: 3, ms: 6, cpu: 1, does: 'Thấy chữ giống lệnh thì chặn. Đỡ được những trò quen mặt.', miss: 'Đoán theo mặt chữ nên vừa sót, vừa chặn nhầm khách có tên lạ. Chỉ nên là lớp phụ.' },
  auth: { name: 'Xem thẻ', k: 'login', c: 'password-hashing', days: 4, ms: 3, cpu: .3, does: 'Đăng nhập thì băm mật khẩu rồi so, cố ý chỉnh cho tốn ~100 ms sức máy. Có vé rồi thì chỉ xem dấu, hạn và danh sách vé đã thu hồi, rất nhẹ.', miss: 'Máy nhìn thẻ, không nhìn mặt: vé rơi còn hạn vẫn vào được.' },
  second: { name: 'Khóa thứ hai', k: 'second', c: 'mfa-passkey', days: 3, ms: 1, cpu: .1, does: 'Đúng mật khẩu rồi vẫn phải có thứ đang cầm trong tay.', miss: 'Ở đây chỉ hỏi lúc đăng nhập nên không cản được vé rơi. Mã gõ tay còn bị trang giả lừa lấy, passkey thì không. Vài khách để quên điện thoại sẽ kẹt ngoài cửa.' },
  owner: { name: 'Đúng chủ', k: 'owner', c: 'object-access', days: 3, ms: 5, cpu: .5, does: 'Mỗi lần mở tủ đều tra: người này có quyền với đúng tủ này không.', miss: 'Phải biết là ai trước đã. Tài khoản bị chiếm rồi thì nó cũng tưởng là chủ.' },
  idem: { name: 'Sổ mã phiếu', k: 'idem', c: 'idempotency', days: 2, ms: 4, cpu: .5, does: 'Khách bấm lại, phiếu vẫn mang mã cũ, thì trả kết quả cũ, không trừ tiền lần nữa.', miss: 'Đây là chốt cho khách vụng về. Kẻ xấu chỉ cần ghi mã mới là thành phiếu mới.' },
  param: { name: 'Câu lệnh có khuôn', k: 'param', c: 'sql-injection', days: 1, ms: 0, cpu: 0, does: 'Lệnh cố định, chữ của khách chỉ điền vào chỗ trống. Sửa ngay chỗ hỏi kho nên chữ gì cũng chỉ là chữ.', miss: 'Tên cột, chiều sắp xếp không điền kiểu này được, phải chọn từ danh sách có sẵn. Câu hỏi hợp lệ để xem tủ người khác thì nó cũng không biết là sai.' },
  egress: { name: 'Chốt đi ra', k: 'egress', c: 'ssrf', days: 2, ms: 1, cpu: .02, does: 'Máy chủ chỉ được gọi ra những nơi có trong danh sách.', miss: 'Chỉ lo chiều đi ra. Nơi do khách tự khai, như webhook, thì không lập sẵn danh sách được: phải chặn địa chỉ nội bộ và kiểm lại ở mỗi lần chuyển hướng.' },
  audit: { name: 'Sổ nhật ký', k: 'audit', c: 'audit-log', days: 2, ms: 2, cpu: .1, does: 'Không chặn ai. Nhưng thấy vé dùng lạ thì biết mà thu hồi, nên vé rơi sống ngắn hơn.', miss: 'Ghi mà không ai xem, không có chuông báo thì chỉ còn để tra lại khi đã mất.' },
};
export const DOOR = ['limip', 'csrf', 'check', 'waf', 'auth', 'limacc', 'second', 'owner'], INSIDE = ['idem', 'param', 'egress', 'audit'];

export const GOOD = {
  ok: ['Khách đang dùng app', 'Có vé sẵn, mở tủ, xem đơn.'], login: ['Khách đang đăng nhập', 'Mỗi lần đăng nhập là một lần băm mật khẩu.'],
  office: ['Cả văn phòng chung một IP', 'Nhìn từ ngoài thì giống một người bấm rất nhiều.'], clumsy: ['Khách điền thiếu ô', 'Không ai báo thiếu gì thì họ bỏ cuộc.'],
  twice: ['Khách bấm lại hai lần', 'Mạng chậm, không thấy gì nên bấm nữa. Dễ bị trừ tiền hai lần.'], odd: ['Khách có tên lạ', 'Tên thật có dấu hoặc chữ trông giống lệnh.'],
};
// [tên, đơn vị của thứ lọt qua, chuyện gì xảy ra, câu hỏi gợi ý]
export const BAD = {
  peek: ['Đọc trộm trên đường', 'phiếu bị đọc', 'Phiếu đi qua wifi quán cà phê mà không dán kín.', 'Làm sao để người đứng giữa đường cầm được phiếu mà không đọc được?'],
  guess: ['Thử mật khẩu hàng loạt', 'tài khoản bị chiếm', 'Mật khẩu hay gặp, hoặc đã lộ ở nơi khác, được đem thử vào đây. Thử nhiều thì có cái trúng.', 'Khách thật có ai đăng nhập cả trăm lần một phút không? Và nếu mật khẩu đã đúng thì còn hỏi thêm được gì?'],
  stale: ['Dùng vé rơi, vé hết hạn', 'vé lạ vẫn vào được', 'Vé không phải của họ, hoặc đã quá hạn, mà vẫn mở được cửa.', 'Ai đang xem dấu và hạn trên vé? Vé còn hạn mà bị rơi thì sao biết để thu lại?'],
  swap: ['Đổi số để xem tủ người khác', 'tủ bị xem trộm', 'Người có tài khoản thật đổi số tủ trên phiếu, và mở được tủ của người khác.', 'Biết là ai rồi, nhưng có ai tra xem tủ đó của người nào chưa?'],
  weird: ['Chữ lạ chen vào câu hỏi', 'câu hỏi bị sửa ý', 'Chữ của khách được ghép thẳng vào câu lệnh gửi xuống kho, nên sửa được cả lệnh.', 'Chặn từng chữ ở cổng thì lúc nào cũng sót. Sửa ở đâu thì chữ gì cũng vô hại?'],
  forged: ['Trang lạ mượn tay khách', 'lệnh khách không hề bấm', 'Khách lỡ mở một trang lạ, trình duyệt tự gửi lệnh kèm cookie của khách.', 'Vé là thật, khách là thật. Vậy trang lạ thiếu thứ gì?'],
  inner: ['Nhờ máy chủ vào phòng trong', 'lần vào được phòng trong', 'Kẻ xấu đưa một đường dẫn, máy chủ mở hộ và bị dắt vào cửa nội bộ.', 'Máy chủ có cần được đi khắp nơi không, hay chỉ vài chỗ quen?'],
  flood: ['Bấm ồ ạt', 'máy bấm thả cửa', 'Vài tài khoản thật, chạy bằng máy từ rất nhiều IP, chép sạch danh sách tủ.', 'IP thì họ đổi liên tục. Thứ gì họ không đổi nhanh được, và đứng ở đâu thì mới tin được thứ đó?'],
};
const over = q => Math.exp(-q / REQ); // phần khách bấm quá q lượt mỗi phút (số lượt mỗi người theo phân bố mũ)
export const doorOf = c => c.order.filter(g => c.on[g]);

export function simulate(c) {
  const w = c.w, on = c.on, more = c.more ?? 1, flows = [], why = {}, gate = {}, path = [], blind = []; let cpu = 0, known = false;
  for (const id in GOOD) if (w[id]) flows.push({ id, good: true, all: w[id], n: w[id], per: REQ, login: id === 'login' || id === 'office', one: id === 'office' });
  for (const id in BAD) if (w[id]) { const b = typeof w[id] === 'number' ? { n: w[id] } : w[id], n = Math.round(b.n * more); flows.push({ ips: n, accts: n, ...b, id, all: n, n, per: 1, login: id === 'guess' }); }
  const lose = (f, p, g) => { const lost = f.n * (1 - p); f.n -= lost; if (lost <= 0) return; if (f.good) why[g] = (why[g] || 0) + lost; if (gate[g]) gate[g][f.good ? 'good' : 'bad'] += lost; };
  const road = flows.filter(f => f.id !== 'peek'), rate = good => road.reduce((s, f) => s + (f.good === good ? f.n * f.per : 0), 0);
  const step = id => { const p = { id, good: rate(true), bad: rate(undefined) }; path.push(p); return p; };

  const run = (g, fs) => { gate[g] = { good: 0, bad: 0 }; const p = step(g); for (const f of fs) { cpu += f.n * f.per * GATES[g].cpu; lose(f, pass(g, f), g); } p.cutGood = p.good ? 1 - rate(true) / p.good : 0; p.cutBad = p.bad ? 1 - rate(undefined) / p.bad : 0; };
  // Phần được đi tiếp ở mỗi chốt
  const pass = (g, f) => {
    const q = c.q[g];
    if (g === 'limip') return f.one ? Math.min(1, q / (REQ * f.n || 1)) : f.good ? 1 - over(q) : Math.min(1, q * f.ips / (f.n || 1));
    if (g === 'limacc') return !f.login && !known ? 1 : f.good ? 1 - over(q) : Math.min(1, q * f.accts / (f.n || 1)); // vé chưa kiểm thì tên trên vé không tin được
    if (g === 'csrf') return f.id === 'forged' ? 0 : 1;
    if (g === 'check') return f.id === 'weird' ? .6 : f.id === 'inner' ? .8 : 1;
    if (g === 'waf') return f.id === 'weird' ? .3 : f.id === 'inner' ? .7 : f.id === 'odd' ? 0 : 1;
    if (g === 'auth') { if (f.login) cpu += f.n * HASH; return f.id === 'guess' ? f.hit ?? .01 : f.id === 'stale' ? f.live ?? 0 : 1; }
    if (g === 'second') return !f.login ? 1 : !known ? 0 : f.good ? .97 : .02; // chưa biết là ai thì không biết hỏi khóa của ai
    if (g === 'owner') return !known ? (f.login ? 1 : 0) : f.id === 'swap' ? 0 : 1;  // không biết là ai thì từ chối hết
    return 1;
  };
  if (on.https) { gate.https = { good: 0, bad: 0 }; step('https'); cpu += (rate(true) + rate(undefined)) * GATES.https.cpu; flows.filter(f => f.id === 'peek').forEach(f => lose(f, 0, 'https')); }
  for (const g of doorOf(c)) { if ((g === 'second' || g === 'owner') && !known) blind.push(g); run(g, road); if (g === 'auth') known = true; }

  // Tới API: phần còn lại phải sửa ở bên trong, không phải ở cửa
  const reach = rate(true) + rate(undefined), F = id => flows.find(f => f.id === id); step('server'); cpu += reach * WORK;
  for (const g of INSIDE) if (on[g]) { gate[g] = { good: 0, bad: 0 }; cpu += reach * GATES[g].cpu; }
  const inside = { weird: F('weird')?.n || 0, inner: F('inner')?.n || 0 }; // tới được bên trong, trước khi các chốt bên trong xử
  if (on.param && F('weird')) lose(F('weird'), 0, 'param');
  if (on.egress && F('inner')) lose(F('inner'), 0, 'egress');
  if (on.audit && F('stale')) lose(F('stale'), .25, 'audit');
  if (!on.idem && F('twice')) lose(F('twice'), 0, 'twice');
  if (!on.check && F('clumsy')) lose(F('clumsy'), 0, 'clumsy');
  const load = cpu / CAP / (w.cap || 1);
  if (load > 1) for (const f of flows) if (f.good) lose(f, 1 / load, 'timeout');

  const good = {}, bad = {}; let leak = 0, hurt = 0, days = 0, ms = load >= 1 ? 5000 : Math.min(5000, BASE * load ** 4 / (1 - load));
  for (const f of flows) {
    if (f.good) hurt += (good[f.id] = { n: f.all, hurt: Math.round(f.all - f.n) }).hurt;
    else leak += (bad[f.id] = f.id === 'flood' ? { n: f.bots, slip: Math.round(f.bots * f.n / f.all) } : { n: f.all, slip: Math.round(f.id === 'guess' && known ? Math.min(f.accts, f.n) : f.n) }).slip;
  }
  for (const g in on) if (on[g]) { days += GATES[g].days; ms += GATES[g].ms; }
  return { leak, hurt, ms, load, days, good, bad, why, gate, path, blind, inside, flow: Object.fromEntries(flows.map(f => [f.id, f.all])), blocked: Math.round(Object.keys(why).reduce((s, k) => s + (GATES[k] ? why[k] : 0), 0)) };
}

/* ---------- Chỗ đáng lo nhất và gợi ý ---------- */
const WHY = { // khách thật bực mình vì đâu: [tên, chuyện gì, câu hỏi]
  limip: ['Đếm theo IP bắt nhầm', 'Nhiều khách thật chung một địa chỉ mạng, nên vài người bấm là hết lượt của cả nhóm.', 'Có thứ gì phân biệt được từng người mà không dựa vào địa chỉ mạng không?'], limacc: ['Đếm quá gắt', 'Khách bấm nhanh một chút là bị mời chờ.', 'Người bình thường bấm bao nhiêu lượt mỗi phút?'],
  waf: ['Lọc chữ chặn nhầm khách', 'Tên thật của khách trông giống lệnh nên bị đuổi.', 'Nếu bên trong đã an toàn với mọi chữ thì có cần đoán mặt chữ ở cổng không?'], second: ['Khóa thứ hai làm khách kẹt', 'Vài khách để quên điện thoại nên không vào được.', 'Đợt này có ai cầm sẵn mật khẩu đúng của khách không?'],
  twice: ['Khách bị trừ tiền hai lần', 'Mạng chậm nên khách bấm lại, máy chủ tưởng là đơn mới.', 'Làm sao biết hai phiếu này là cùng một lần đặt?'], clumsy: ['Khách điền thiếu, không ai nói', 'Phiếu thiếu ô chạy thẳng vào trong rồi hỏng, khách không biết sai chỗ nào.', 'Ai nên báo cho khách là thiếu ô nào, và báo ở đâu là rẻ nhất?'],
};
const FREE = { leak: 15, hurt: 15, ms: 60, days: 99 };
export const reached = (r, g) => ({ leak: r.leak <= g.leak, hurt: r.hurt <= g.hurt, ms: r.ms <= g.ms, days: r.days <= g.days });
export const won = (r, g) => Object.values(reached(r, g)).every(Boolean);

/** Một chuyện cần xử trước: { at, name, why, q }, hoặc null khi mọi mốc đều đạt. */
export function trouble(r, goal = FREE) {
  const top = (o, f) => Object.keys(o).sort((a, b) => f(o[b]) - f(o[a]))[0], ok = reached(r, goal), num = n => n.toLocaleString('vi');
  if (r.blind.length) { const g = GATES[r.blind[0]]; return { at: r.blind[0], name: `${g.name} đang hỏi sai lúc`, why: `Chưa biết là ai nên nó từ chối hết, ${num(r.hurt)} khách thật bị đuổi.`, q: 'Muốn hỏi “được làm gì” thì phải biết trước điều gì?' }; }
  if (r.load >= .9) { const hash = r.gate.auth && r.path.find(p => p.id === 'auth'); return { at: 'server', name: 'Máy quá sức', why: `Việc đổ vào bằng ${Math.round(r.load * 100)}% sức máy, ${r.load >= 1 ? 'nhiều khách thật chờ tới hết giờ' : 'thêm chút nữa là nghẽn'}.`, q: hash && r.bad.guess && hash.bad > 500 ? 'Băm một mật khẩu tốn bằng cả nghìn lần đếm lượt. Việc nào nên làm trước?' : BAD.flood[3] }; }
  if (!ok.leak) { const id = top(r.bad, b => b.slip), [name, unit, why, q] = BAD[id]; return { at: id, name: `${name}: ${num(r.bad[id].slip)} ${unit}`, why, q }; }
  if (!ok.hurt) { const id = top(r.why, v => v); return { at: id, name: `${WHY[id][0]}: ${num(Math.round(r.why[id]))} khách`, why: WHY[id][1], q: WHY[id][2] }; }
  if (!ok.days) return { at: 'days', name: 'Quá ngân sách', why: `Đang tốn ${r.days} ngày công, chỉ có ${goal.days}.`, q: 'Bấm từng chốt xem: chốt nào đợt này không chặn được ai?' };
  if (!ok.ms) return { at: 'ms', name: 'Khách thấy chậm', why: `Mỗi lượt chậm thêm ${Math.round(r.ms)} ms, mốc là ${goal.ms} ms.`, q: 'Chốt nào tốn nhiều ms nhất mà đợt này chưa cần?' };
  return null;
}
// Còn cách đích bao xa: 0 là đạt cả bốn mốc, chỉ dùng để so các gợi ý
const lg = x => Math.log2(1 + Math.max(0, x));
const parts = (r, g) => ({ leak: r.leak > g.leak ? 1 + Object.values(r.bad).reduce((s, b) => s + lg(b.slip), 0) : 0, hurt: r.hurt > g.hurt ? 1 + lg(r.hurt - g.hurt) : 0, ms: Math.max(0, r.ms - g.ms) / 10, days: Math.max(0, r.days - g.days), load: Math.max(0, r.load - .9) * 5, blind: r.blind.length * 12 });
const gap = (r, g) => Object.values(parts(r, g)).reduce((a, b) => a + b, 0);
export const flip = (order, g) => { const o = order.filter(x => x !== g), a = o.indexOf('auth'); o.splice(order.indexOf(g) < order.indexOf('auth') ? a + 1 : a, 0, g); return o; }; // đổi chỗ một chốt sang bên kia Xem thẻ
const act = (c, m) => m.v ? { ...c, q: { ...c.q, [m.g]: m.v } } : m.t === 'on' || m.t === 'off' ? { ...c, on: { ...c.on, [m.g]: m.t === 'on' } } : { ...c, order: flip(c.order, m.g) };
const SIDE = ['limip', 'limacc', 'second', 'owner']; // đứng bên nào của Xem thẻ thì khác hẳn, các chốt khác đứng đâu cũng gần như nhau
const FIX = { peek: ['https'], guess: ['limip', 'limacc', 'second', 'auth'], stale: ['auth', 'audit'], swap: ['auth', 'owner'], weird: ['param'], forged: ['csrf'], inner: ['egress'], flood: ['auth', 'limacc', 'limip'], server: ['limip', 'limacc'], owner: ['auth', 'owner'], second: ['auth', 'second'], limip: ['limip', 'limacc'], limacc: ['limacc'], waf: ['waf'], twice: ['idem'], clumsy: ['check'] };
/** Bước đáng làm nhất ngay lúc này. Có lời giải thì chọn trong những chỗ còn khác lời giải, tự do thì thử mọi thay đổi nhỏ. Vì thế không bao giờ bảo bật thứ đang bật. */
export function hint(c, goal = FREE, sol) {
  const r = simulate(c), at = x => gap(simulate(x), goal), before = (x, g) => x.order.indexOf(g) < x.order.indexOf('auth'), out = [];
  if (won(r, goal)) return null;
  for (const g in GATES) {
    if (!c.on[g]) { if (!sol || sol.on[g]) out.push({ g, t: 'on' }); continue; }
    if (sol ? !sol.on[g] : g !== 'auth' && g !== 'https') { out.push({ g, t: 'off' }); if (sol) continue; }
    if (SIDE.includes(g) && c.on.auth && (!sol || before(c, g) !== before(sol, g))) out.push({ g, t: before(c, g) ? 'after' : 'before' });
    if (c.q[g]) for (const v of sol ? [sol.q[g]] : QUOTA) if (v !== c.q[g]) out.push({ g, v, t: v < c.q[g] ? 'less' : 'more' });
  }
  const now = gap(r, goal), fix = FIX[trouble(r, goal).at] || [], all = out.map(m => ({ ...m, gap: at(act(c, m)) })).filter(m => sol || m.gap < now - 1e-6).sort((a, b) => a.gap - b.gap);
  const m = all.find(m => fix.includes(m.g)) || all[0]; if (!m) return null;
  const G = GATES[m.g], n = Math.round(r.gate[m.g]?.good || 0);
  const text = m.t === 'on' ? `Bật ${G.name}. ${G.does}` : m.t === 'off' ? `Tắt ${G.name}. ${n > 0 ? `Nó đang chặn nhầm ${n.toLocaleString('vi')} khách.` : `Tốn ${G.days} ngày công mà đợt này không cần tới.`}`
    : m.t === 'before' ? `Đưa ${G.name} lên trước Xem thẻ. Đếm lượt gần như miễn phí, băm mật khẩu thì rất đắt.` : m.t === 'after' ? `Đưa ${G.name} ra sau Xem thẻ. ${m.g === 'limacc' ? 'Vé kiểm rồi thì mới tin được tên trên vé mà đếm.' : 'Phải biết là ai rồi mới hỏi được chuyện của người đó.'}`
      : `${m.t === 'less' ? 'Siết' : 'Nới'} ${G.name} ${m.t === 'less' ? 'xuống' : 'lên'} ${m.v} lượt mỗi phút.`;
  return { g: m.g, t: m.t, text, id: G.c, c: act(c, m) };
}

/* ---------- Nhiệm vụ ---------- */
// learn: bài học rút ra, hiện khi đạt nhiệm vụ
const cfg = (on, more = {}) => ({ on: Object.fromEntries(on.map(g => [g, true])), order: DOOR, q: { limip: 30, limacc: 30 }, more: 1, ...more });
const at = (...a) => [...a, ...DOOR.filter(g => !a.includes(g))];
export const START = { ...cfg(['auth', 'check']), w: { ok: 600, login: 40, office: 0, clumsy: 40, twice: 20, odd: 15, guess: { n: 3000, ips: 6, accts: 3000 }, swap: 120, weird: 80 } };
/** Các loại bật tắt được ở chế độ tự do. */
export const MIX = { office: 150, clumsy: 40, twice: 20, odd: 15, peek: 60, guess: START.w.guess, stale: { n: 100, live: .4 }, swap: 120, weird: 80, forged: 60, inner: 40, flood: { n: 48000, bots: 40, ips: 400, accts: 4 } };
export const MISSIONS = [
  { id: 'open', name: 'Ngày mở cửa', text: 'Chưa có chốt nào. Có người đọc trộm wifi, có người cầm vé hết hạn.', learn: 'HTTPS lo đoạn đường, Xem thẻ lo ai được vào, Soát phiếu lo phiếu thiếu. Mỗi chốt một việc, không chốt nào làm thay chốt nào.', goal: { leak: 5, hurt: 10, ms: 20, days: 7 },
    w: { ok: 300, login: 20, clumsy: 40, peek: 60, stale: 80 }, sol: cfg(['https', 'check', 'auth']),
      start: cfg([]) },
  { id: 'hash', name: 'Máy thở không ra hơi', text: 'Có kẻ thử mật khẩu hàng loạt. Đã đếm lượt rồi mà máy vẫn quá sức.', learn: 'Việc rẻ đứng trước việc đắt. Đếm lượt trước khi băm thì kẻ thử hàng loạt không bắt máy làm nặng được.', goal: { leak: 5, hurt: 10, ms: 20, days: 8 },
    w: { ok: 600, login: 40, clumsy: 30, peek: 30, stale: 30, guess: { n: 4000, ips: 4, accts: 4000 } }, sol: cfg(['https', 'limip', 'check', 'auth']),
      start: cfg(['https', 'check', 'auth', 'limip'], { order: at('csrf', 'check', 'auth', 'limip') }) },
  { id: 'office', name: 'Sáng thứ Hai ở văn phòng', text: '150 nhân viên một công ty dùng chung một IP. Kẻ xấu đang dò mật khẩu của 10 tài khoản.', learn: 'Một IP chưa chắc là một người. Đếm theo tên tài khoản bị dò thì chặn được kẻ dò mà cả văn phòng vẫn vào. Ngoài đời hay giữ cả mức theo IP, nhưng nới rộng.', goal: { leak: 3, hurt: 15, ms: 20, days: 9 },
    w: { ok: 500, login: 40, office: 150, clumsy: 30, peek: 30, stale: 30, guess: { n: 2400, ips: 4, accts: 10 } }, sol: cfg(['https', 'check', 'limacc', 'auth'], { order: at('check', 'limacc', 'auth'), q: { limip: 30, limacc: 20 } }),
      start: cfg(['https', 'limip', 'check', 'auth'], { q: { limip: 30, limacc: 60 } }) },
  { id: 'bots', name: 'Máy bấm thay người', text: '40 máy dùng 4 tài khoản thật, đổi IP liên tục. Khách thì hay bấm lại hai lần.', learn: 'IP đổi liên tục được, tài khoản thì khó hơn. Kiểm vé xong mới tin được tên trên vé mà đếm. Ngoài đời đếm cả hai chỗ: lúc đăng nhập và sau Xem thẻ.', goal: { leak: 3, hurt: 15, ms: 25, days: 11 },
    w: { ok: 600, login: 40, office: 150, clumsy: 30, twice: 40, peek: 30, stale: 30, flood: { n: 60000, bots: 40, ips: 400, accts: 4 } }, sol: cfg(['https', 'check', 'auth', 'limacc', 'idem']),
      start: cfg(['https', 'check', 'limacc', 'auth'], { order: at('csrf', 'check', 'limacc', 'auth') }) },
  { id: 'owner', name: 'Tủ của người khác', text: 'Có người đổi số tủ trên phiếu. Lại có trang lạ mượn tay khách đang đăng nhập.', learn: 'Biết là ai chưa đủ, mỗi lần mở tủ còn phải hỏi người đó có quyền với tủ này không. Lệnh từ trang lạ thì mang vé thật, nên cần một chốt riêng.', goal: { leak: 5, hurt: 15, ms: 20, days: 11 },
    w: { ok: 800, login: 60, clumsy: 40, peek: 30, stale: 30, swap: 240, forged: 90 }, sol: cfg(['https', 'csrf', 'check', 'auth', 'owner']),
      start: cfg(['https', 'check', 'auth'], { order: at('limip', 'check', 'owner', 'auth') }) },
  { id: 'words', name: 'Chữ lạ trong ô tìm', text: 'Đã mua bộ lọc chữ ở cổng mà vẫn lọt, lại đuổi nhầm khách có tên lạ. Máy chủ còn bị nhờ mở đường dẫn lạ.', learn: 'Sửa ngay chỗ ghép câu lệnh thì khỏi đoán chữ ở cổng. WAF chỉ là lớp phụ, không thay được câu lệnh có khuôn. Còn đường dẫn lạ thì chặn ở chiều đi ra.', goal: { leak: 3, hurt: 10, ms: 15, days: 10 },
    w: { ok: 800, login: 60, clumsy: 40, odd: 35, peek: 30, stale: 30, weird: 250, inner: 60 }, sol: cfg(['https', 'check', 'auth', 'param', 'egress']),
      start: cfg(['https', 'check', 'waf', 'auth']) },
  { id: 'audit', name: 'Ngày kiểm tra an ninh', text: 'Mọi trò cùng tới, mật khẩu được thử từ 3.000 IP. Ngân sách không đủ mua hết.', learn: 'Mỗi IP chỉ thử một lần thì đếm IP vô ích, khóa thứ hai mới đỡ được. Vẫn còn vé rơi lọt qua: không dãy chốt nào kín tuyệt đối, nên cần sổ nhật ký để biết mà xử.', goal: { leak: 20, hurt: 40, ms: 40, days: 23 },
    w: { cap: 4, ok: 2000, login: 150, office: 200, clumsy: 80, twice: 60, odd: 40, peek: 90, guess: { n: 3000, ips: 3000, accts: 3000 }, stale: { n: 100, live: .4 }, swap: 240, weird: 150, forged: 90, inner: 60, flood: { n: 90000, bots: 60, ips: 600, accts: 4 } },
    sol: cfg(['https', 'csrf', 'check', 'auth', 'limacc', 'second', 'owner', 'idem', 'param', 'egress', 'audit']),
      start: cfg(['https', 'limip', 'check', 'waf', 'owner', 'auth', 'param'], { order: at('limip', 'check', 'waf', 'limacc', 'owner', 'auth') }) },
];
export const missionCfg = m => structuredClone({ ...m.start, w: m.w });
