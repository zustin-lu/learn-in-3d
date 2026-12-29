// Mô phỏng một phút trước cửa API: vào là các chốt đang bật + đợt yêu cầu, ra là chuyện xấu lọt, khách thật bực mình, độ trễ, sức máy, công sức.
// Mọi con số là số ví dụ để học, không phải số đo thật.
const REQ = 4, HASH = 100, WORK = 4, BASE = 40, CAP = 240000; // lượt mỗi khách mỗi phút · ms CPU cho một lần băm mật khẩu, cho một lượt ở API · ms một lượt lúc rảnh · ms CPU của máy 4 nhân trong một phút
export const QUOTA = [5, 10, 20, 30, 60, 120, 300, 600];

// days: ngày công để dựng và trông · ms: độ trễ thêm mỗi lượt · cpu: ms CPU mỗi lượt đi qua
export const GATES = {
  https: { name: 'HTTPS', k: 'tls', c: 'tls', days: 1, ms: 8, cpu: .05, does: 'Seals the slip on the way, so others on the same Wi-Fi can\'t read or change it.', miss: 'Bad guys can send sealed slips too. It doesn\'t look at what\'s inside.' },
  limip: { name: 'Count calls by IP', k: 'limiter', c: 'rate-limiting', days: 1, ms: 1, cpu: .05, does: 'Each network address gets a number of calls per minute. Counting is cheap, so it stands right outside.', miss: 'A whole office on one IP counts as one person. Someone with many IPs can get around it.' },
  limacc: { name: 'Count calls by account', k: 'limiter', c: 'rate-limiting', days: 2, ms: 1, cpu: .05, does: 'Each account gets a number of calls. At login it counts by the name on the slip, after login by the ticket.', miss: 'Before the Pass check it can only count logins, since an unchecked ticket can name anyone. Bad guys failing on purpose also make the owner wait.' },
  csrf: { name: 'Was-it-you check', k: 'csrf', c: 'csrf', days: 1, ms: 0, cpu: .02, does: 'Browsers send cookies on their own, so ask for one more sign a strange page lacks, like a CSRF token. SameSite on the cookie adds another layer.', miss: 'Bad guys using their own account still pass, because they really did press. If your own page runs planted code (XSS), this check loses too.' },
  check: { name: 'Slip check', k: 'check', c: 'validation', days: 2, ms: 1, cpu: .1, does: 'Missing fields or wrong types go straight back, with the reason so the customer can fix them.', miss: 'A well-formed slip with bad intent still passes, like changing locker 12 to locker 13.' },
  waf: { name: 'Odd-text filter (WAF)', k: 'gateway', c: 'sql-injection', days: 3, ms: 6, cpu: 1, does: 'Blocks text that looks like a command. Stops the familiar tricks.', miss: 'It guesses by how text looks, so it misses some and blocks customers with unusual names. Use it only as an extra layer.' },
  auth: { name: 'Pass check', k: 'login', c: 'password-hashing', days: 4, ms: 3, cpu: .3, does: 'At login it hashes the password and compares, tuned to cost ~100 ms of CPU. With a ticket it only checks the seal, expiry and revoked list, very cheap.', miss: 'Machines check the card, not the face: a lost ticket that hasn\'t expired still gets in.' },
  second: { name: 'Second lock', k: 'second', c: 'mfa-passkey', days: 3, ms: 1, cpu: .1, does: 'Even with the right password, you need something you\'re holding.', miss: 'It\'s only asked at login, so it can\'t stop a lost ticket. Typed codes can be phished, passkeys can\'t. A few customers who forgot their phone get stuck outside.' },
  owner: { name: 'Owner check', k: 'owner', c: 'object-access', days: 3, ms: 5, cpu: .5, does: 'Every time a locker opens, it asks: may this person use this exact locker?', miss: 'It has to know who you are first. If an account is taken over, it thinks that\'s the owner.' },
  idem: { name: 'Slip code book', k: 'idem', c: 'idempotency', days: 2, ms: 4, cpu: .5, does: 'When a customer taps again, the slip keeps its old code, so they get the old result and aren\'t charged again.', miss: 'This check is for clumsy customers. A bad guy just writes a new code to make a new slip.' },
  param: { name: 'Query template', k: 'param', c: 'sql-injection', days: 1, ms: 0, cpu: 0, does: 'The command is fixed, and the customer\'s text only fills the blanks. It\'s fixed where the database is asked, so any text stays text.', miss: 'Column names and sort order can\'t be filled in this way, so pick them from a set list. A valid query to view someone else\'s locker looks fine to it.' },
  egress: { name: 'Exit check', k: 'egress', c: 'ssrf', days: 2, ms: 1, cpu: .02, does: 'The server may only call places on the list.', miss: 'It only covers outgoing calls. Addresses customers give, like webhooks, can\'t be listed ahead: block internal ones and recheck every redirect.' },
  audit: { name: 'Audit log', k: 'audit', c: 'audit-log', days: 2, ms: 2, cpu: .1, does: 'Blocks nobody. But you spot odd ticket use and revoke it, so lost tickets don\'t live as long.', miss: 'A log that nobody reads, with no alarm, only helps you look back after the loss.' },
};
export const DOOR = ['limip', 'csrf', 'check', 'waf', 'auth', 'limacc', 'second', 'owner'], INSIDE = ['idem', 'param', 'egress', 'audit'];

export const GOOD = {
  ok: ['Customers using the app', 'They have a ticket, open lockers, view orders.'], login: ['Customers logging in', 'Every login means one password hash.'],
  office: ['An office sharing one IP', 'From outside it looks like one person tapping a lot.'], clumsy: ['Customers missing fields', 'If nobody says what\'s missing, they give up.'],
  twice: ['Customers tapping twice', 'Slow network, nothing shows, so they tap again. Easy to get charged twice.'], odd: ['Unusual names', 'Real names with accents or characters that look like commands.'],
};
// [tên, đơn vị của thứ lọt qua, chuyện gì xảy ra, câu hỏi gợi ý]
export const BAD = {
  peek: ['Snooping on the way', 'slips read', 'Slips cross cafe Wi-Fi without being sealed.', 'How can someone in the middle hold a slip but not read it?'],
  guess: ['Mass password guessing', 'accounts taken over', 'Common passwords, or ones leaked elsewhere, get tried here. Try enough and some hit.', 'Do real customers log in hundreds of times a minute? And if the password is right, what else can you ask?'],
  stale: ['Lost or expired tickets', 'strangers get in', 'Tickets that aren\'t theirs, or have expired, still open the door.', 'Who checks the seal and expiry on the ticket? If a live ticket is lost, how would you know to take it back?'],
  swap: ['Changing numbers to peek', 'lockers peeked', 'Someone with a real account changes the locker number on the slip and opens another person\'s locker.', 'You know who it is, but did anyone check whose locker that is?'],
  weird: ['Odd text in the query', 'queries hijacked', 'The customer\'s text is glued straight into the database command, so it can rewrite the command.', 'Blocking words at the gate always misses some. Where can you fix it so any text is harmless?'],
  forged: ['A strange page borrows a hand', 'unwanted commands', 'A customer opens a strange page, and the browser sends a command with their cookie.', 'The ticket is real, the customer is real. So what does the strange page lack?'],
  inner: ['Server sent inside', 'times it got inside', 'A bad guy hands over a link, and the server opens it and gets led to an internal door.', 'Does the server need to go everywhere, or only a few known places?'],
  flood: ['Call flooding', 'bots tapping freely', 'A few real accounts, driven by bots from many IPs, copy the whole locker list.', 'They swap IPs nonstop. What can\'t they swap quickly, and where must you stand to trust it?'],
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
  limip: ['IP counting misfires', 'Many real customers share one network address, so a few taps use up the whole group\'s calls.', 'Is there something that tells people apart without the network address?'], limacc: ['Counting too strictly', 'Customers who tap a bit fast are told to wait.', 'How many calls does a normal person make a minute?'],
  waf: ['Filter blocks customers', 'A customer\'s real name looks like a command, so they\'re turned away.', 'If the inside is already safe with any text, do you need to guess at the gate?'], second: ['Second lock strands people', 'A few customers forgot their phone, so they can\'t get in.', 'Is anyone this round holding a customer\'s correct password?'],
  twice: ['Customers charged twice', 'The network is slow, they tap again, and the server thinks it\'s a new order.', 'How can you tell these two slips are the same order?'], clumsy: ['Missing fields, no word', 'A slip with missing fields runs inside and fails, and the customer can\'t tell what\'s wrong.', 'Who should tell the customer which field is missing, and where is that cheapest?'],
};
const FREE = { leak: 15, hurt: 15, ms: 60, days: 99 };
export const reached = (r, g) => ({ leak: r.leak <= g.leak, hurt: r.hurt <= g.hurt, ms: r.ms <= g.ms, days: r.days <= g.days });
export const won = (r, g) => Object.values(reached(r, g)).every(Boolean);

/** Một chuyện cần xử trước: { at, name, why, q }, hoặc null khi mọi mốc đều đạt. */
export function trouble(r, goal = FREE) {
  const top = (o, f) => Object.keys(o).sort((a, b) => f(o[b]) - f(o[a]))[0], ok = reached(r, goal), num = n => n.toLocaleString('en');
  if (r.blind.length) { const g = GATES[r.blind[0]]; return { at: r.blind[0], name: `${g.name} asks too early`, why: `It doesn't know who anyone is, so it refuses all. Real customers turned away: ${num(r.hurt)}.`, q: 'What must you know before you can ask “what may they do”?' }; }
  if (r.load >= .9) { const hash = r.gate.auth && r.path.find(p => p.id === 'auth'); return { at: 'server', name: 'Server overloaded', why: `Incoming work is at ${Math.round(r.load * 100)}% of the server's power, ${r.load >= 1 ? 'many real customers wait until they time out' : 'a little more and it jams'}.`, q: hash && r.bad.guess && hash.bad > 500 ? 'Hashing one password costs as much as a thousand counts. Which should go first?' : BAD.flood[3] }; }
  if (!ok.leak) { const id = top(r.bad, b => b.slip), [name, unit, why, q] = BAD[id]; return { at: id, name: `${name}: ${num(r.bad[id].slip)} ${unit}`, why, q }; }
  if (!ok.hurt) { const id = top(r.why, v => v); return { at: id, name: `${WHY[id][0]}: ${num(Math.round(r.why[id]))} customers`, why: WHY[id][1], q: WHY[id][2] }; }
  if (!ok.days) return { at: 'days', name: 'Over budget', why: `You're spending ${r.days} work days but only have ${goal.days}.`, q: 'Tap each check: which one stops nobody this round?' };
  if (!ok.ms) return { at: 'ms', name: 'Customers feel the delay', why: `Each call is ${Math.round(r.ms)} ms slower, and the target is ${goal.ms} ms.`, q: 'Which check costs the most ms but isn\'t needed this round?' };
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
  const text = m.t === 'on' ? `Turn on ${G.name}. ${G.does}` : m.t === 'off' ? `Turn off ${G.name}. ${n > 0 ? `It's wrongly blocking ${n.toLocaleString('en')} customers.` : `It costs ${G.days} work days and this round doesn't need it.`}`
    : m.t === 'before' ? `Move ${G.name} before the Pass check. Counting calls is nearly free, hashing passwords is very costly.` : m.t === 'after' ? `Move ${G.name} after the Pass check. ${m.g === 'limacc' ? 'Only a checked ticket\'s name can be trusted for counting.' : 'You need to know who someone is before asking about their things.'}`
      : `${m.t === 'less' ? 'Tighten' : 'Loosen'} ${G.name} ${m.t === 'less' ? 'to' : 'to'} ${m.v} calls a minute.`;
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
  { id: 'open', name: 'Opening day', text: 'No checks yet. Someone is snooping on Wi-Fi, and someone holds an expired ticket.', learn: 'HTTPS guards the road, the Pass check guards who gets in, the Slip check catches missing fields. Each does its own job, none does another\'s.', goal: { leak: 5, hurt: 10, ms: 20, days: 7 },
    w: { ok: 300, login: 20, clumsy: 40, peek: 60, stale: 80 }, sol: cfg(['https', 'check', 'auth']),
      start: cfg([]) },
  { id: 'hash', name: 'The server can\'t breathe', text: 'Someone is mass-guessing passwords. You\'re already counting calls, but the server is still overloaded.', learn: 'Cheap goes before costly. Count calls before hashing, so mass guessers can\'t make the server work hard.', goal: { leak: 5, hurt: 10, ms: 20, days: 8 },
    w: { ok: 600, login: 40, clumsy: 30, peek: 30, stale: 30, guess: { n: 4000, ips: 4, accts: 4000 } }, sol: cfg(['https', 'limip', 'check', 'auth']),
      start: cfg(['https', 'check', 'auth', 'limip'], { order: at('csrf', 'check', 'auth', 'limip') }) },
  { id: 'office', name: 'Monday at the office', text: '150 staff at one company share an IP. A bad guy is guessing passwords for 10 accounts.', learn: 'One IP isn\'t always one person. Counting by targeted account stops the guesser and lets the office in. In real life, keep an IP limit too, but loose.', goal: { leak: 3, hurt: 15, ms: 20, days: 9 },
    w: { ok: 500, login: 40, office: 150, clumsy: 30, peek: 30, stale: 30, guess: { n: 2400, ips: 4, accts: 10 } }, sol: cfg(['https', 'check', 'limacc', 'auth'], { order: at('check', 'limacc', 'auth'), q: { limip: 30, limacc: 20 } }),
      start: cfg(['https', 'limip', 'check', 'auth'], { q: { limip: 30, limacc: 60 } }) },
  { id: 'bots', name: 'Bots tapping for people', text: '40 bots use 4 real accounts and keep changing IP. Customers often tap twice.', learn: 'IPs are easy to change, accounts aren\'t. A ticket\'s name is only trusted once checked. In real life, count at both: at login and after the Pass check.', goal: { leak: 3, hurt: 15, ms: 25, days: 11 },
    w: { ok: 600, login: 40, office: 150, clumsy: 30, twice: 40, peek: 30, stale: 30, flood: { n: 60000, bots: 40, ips: 400, accts: 4 } }, sol: cfg(['https', 'check', 'auth', 'limacc', 'idem']),
      start: cfg(['https', 'check', 'limacc', 'auth'], { order: at('csrf', 'check', 'limacc', 'auth') }) },
  { id: 'owner', name: 'Someone else\'s locker', text: 'Someone changes the locker number on the slip. A strange page also borrows a logged-in customer\'s hand.', learn: 'Knowing who isn\'t enough: every open must ask if they own that locker. A strange page\'s command carries a real ticket, so it needs its own check.', goal: { leak: 5, hurt: 15, ms: 20, days: 11 },
    w: { ok: 800, login: 60, clumsy: 40, peek: 30, stale: 30, swap: 240, forged: 90 }, sol: cfg(['https', 'csrf', 'check', 'auth', 'owner']),
      start: cfg(['https', 'check', 'auth'], { order: at('limip', 'check', 'owner', 'auth') }) },
  { id: 'words', name: 'Odd text in the search box', text: 'You bought a text filter at the gate, yet things slip through and unusual names get blocked. The server is also asked to open odd links.', learn: 'Fix where the command is built and you needn\'t guess at the gate. WAF is only an extra layer, not a query template. Stop odd links on the way out.', goal: { leak: 3, hurt: 10, ms: 15, days: 10 },
    w: { ok: 800, login: 60, clumsy: 40, odd: 35, peek: 30, stale: 30, weird: 250, inner: 60 }, sol: cfg(['https', 'check', 'auth', 'param', 'egress']),
      start: cfg(['https', 'check', 'waf', 'auth']) },
  { id: 'audit', name: 'Security audit day', text: 'Every trick at once, with passwords tried from 3,000 IPs. The budget can\'t buy everything.', learn: 'If each IP tries once, counting IPs is useless, only a second lock helps. Lost tickets still slip through: nothing is airtight, so keep an audit log.', goal: { leak: 20, hurt: 40, ms: 40, days: 23 },
    w: { cap: 4, ok: 2000, login: 150, office: 200, clumsy: 80, twice: 60, odd: 40, peek: 90, guess: { n: 3000, ips: 3000, accts: 3000 }, stale: { n: 100, live: .4 }, swap: 240, weird: 150, forged: 90, inner: 60, flood: { n: 90000, bots: 60, ips: 600, accts: 4 } },
    sol: cfg(['https', 'csrf', 'check', 'auth', 'limacc', 'second', 'owner', 'idem', 'param', 'egress', 'audit']),
      start: cfg(['https', 'limip', 'check', 'waf', 'owner', 'auth', 'param'], { order: at('limip', 'check', 'waf', 'limacc', 'owner', 'auth') }) },
];
export const missionCfg = m => structuredClone({ ...m.start, w: m.w });
