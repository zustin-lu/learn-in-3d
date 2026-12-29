export default {
  real: 'One storeroom, three companies',
  map: [['Company colors stuck on the boxes', 'A tenant_id column on every table'], ['Walls that lock by card', 'Row-level security in the database'], ['A company card on the pickup cart', 'Tenant taken from the login session'], ['One room each, or one house', 'Own schema, or own database']],
  plain: 'Three households share a storeroom. The man fetching boxes forgot to check colors, so one home\'s box went to another. Now there are walls, and a card opens only its own color. Even if he forgets, he can\'t take the wrong one.',
  kid: ['Why not just tell the man to check the colors carefully?',
    ['Because everyone forgets sometimes. A wall doesn\'t: wrong card, no opening.', '“So it\'s fine if he forgets!”'],
    ['Because row-level security filters by tenant in the database, without relying on queries.', '“What\'s a row thing?” Correct, but Na doesn\'t get it. Say: walls lock themselves, a card opens its own.'],
    ['Because this man is very forgetful. Swap in a more careful one and the mix-ups stop.', '“What if the new man forgets too?” Anyone can forget. The storeroom has to block it itself.']],
  gaps: [
    ['One man fetches for all three homes, so which card does he wear?', 'One card per trip, for whoever is asking. He gives it back after. Keep it, and the next trip opens the wrong wall.', 'Pick “With walls”, then press “Fetch for Sen”.'],
    ['Why not build each home its own storeroom?', 'You can, and it\'s safer. But three cost money to look after, and changing a shelf means three visits.', 'Pick “Own houses” and look at the two numbers above.'],
    ['With walls, are mix-ups gone for good?', 'Not yet. A copy left on a table has no wall around it. Each sheet needs the home\'s name on it.', 'Press “Ready-made report”.'],
  ],
  when: ['One product sold to many companies, with their data together', 'A big customer asks: if another one has a bug, could mine leak?', 'Data is read many ways: APIs, reports, background jobs, admin pages'],
  cost: ['Shared walled tables: cheapest, but one heavy user slows the others', 'Own schema: each change runs per company, hopeless at a few thousand', 'Own database: fully apart, but cost and care grow with customers'],
  numbers: [['Forgetting to set the tenant must give', '0 rows, or an error'], ['Column usually first in the index', 'tenant_id'], ['Table change with 100 customers on own schemas', '100 times']],
  say: 'With shared tables, one query missing a condition leaks across. I put tenant_id on every table and turn on row-level security, with the tenant taken from the session and set per transaction. Cache keys, files and reports carry it too. Customers who need full separation get their own database, at more running cost.',
  deep: [
    ['Row-level security is on, but the app still reads another company\'s rows. Why?', 'Usually the app connects as the table owner or a superuser, and both bypass the rules. Give it its own role without BYPASSRLS. FORCE ROW LEVEL SECURITY binds the owner, not a superuser. Views slip through too, as they use the view owner\'s rights by default (change with security_invoker). Then test: log in as A and try reading and writing B\'s rows.'],
    ['With a connection pool, where do you set the tenant?', 'Use SET LOCAL inside a transaction, so it vanishes when the transaction ends. A plain SET sticks to the connection, and the next request to borrow it carries the previous company\'s card. Write the policy so a missing tenant gives 0 rows or an error, since Postgres won\'t do that for you.'],
    ['When do you give a company its own database?', 'When the contract demands its own encryption key, data region or restore, or they\'re so heavy they slow others. Most common is a mix: most share with walls, a few big ones sit apart. For that, keep a lookup early on of which company is in which database.'],
  ],
  quiz: [
    { q: 'Company B opens the monthly report and sees A\'s numbers. Row-level security is set up right. What do you suspect first?', a: ['The index lacks a leading tenant_id', 'The cache key is just the report name', 'B\'s login session is out of date'], ok: 1, why: 'The walls only guard inside the database. A cached copy under a shared key is handed to whoever asks. A missing index only slows things, and a stale session just asks B to log in again.' },
    { q: 'An API filters data by the company ID the app sends in the request. How do you fix it?', a: ['Take the company ID from the session', 'Switch company IDs to hard UUIDs', 'Check the company ID is well formed'], ok: 0, why: 'Customers can change anything in the request. A hard ID still leaks via links or screenshots, and well formed doesn\'t mean theirs. For people in several companies, let them pick, then check they belong.' },
    { q: 'There are 3,000 small companies and one bank that wants its own data restored within 1 hour. What do you choose?', a: ['Give every company its own database', 'Keep all in shared tables with RLS', 'Most share, the bank gets its own'], ok: 2, why: 'Restoring one customer from shared tables means picking rows out of a backup, hard to do in 1 hour. And with 3,000 databases, backups, upgrades and table changes all multiply by 3,000, usually too much for small customers.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, W = 2.2, Z = -1.35, NAME = ['Sen', 'Thong', 'Bien'], COL = [C.pink, C.mint, C.blue], N = 24;
    const GAP = { mix: 2.21, rls: 2.28, room: 2.28, house: 2.74 }, RUN = { mix: [1, 1], rls: [1, 1], room: [1, 3], house: [3, 3] };
    k.platform(8.6, 5.3, '#e6d5b4', Y);
    // Ba gian kho giống nhau. Vách kính, tường, mái chỉ hiện theo mức đang chọn
    const bays = NAME.map((n, b) => {
      const g = k.group(k.build([[G.box(W, .1, 2, .03), '#f3e7cd', 0, .05, 0], [G.box(W, 1.62, .08, .02), '#efe6d2', 0, .86, -.96], ...[.2, .9].map(y => [G.box(2.05, .07, .58, .02), C.wood, 0, y, -.52]), ...[-1.02, 1.02].map(x => [G.box(.07, 1.5, .58, .02), C.woodDark, x, .8, -.52])], 'c10-gian'));
      const bar = [G.box(W, .14, .16, .03), COL[b], 0, 1.58, .94], glass = k.build([bar, ...[-1.09, 1.09].flatMap(x => [[G.box(.05, 1.4, 1.95, .02), '#ffffff', x, .8, 0, { f: 'glass' }], [G.box(.08, .08, 1.98, .02), COL[b], x, 1.52, 0]])]);
      const wall = k.build([bar, ...[-1.07, 1.07].map(x => [G.box(.1, 1.5, 1.95, .02), C.paper, x, .82, 0])]);
      const roof = k.build([[G.roof(W + .3, .72, 1.25), COL[b], 0, 2.02, -.5], [G.box(W + .24, .12, 2.3, .03), C.steel, 0, .02, 0]]);
      // Cửa cuốn: gốc ở mép trên nên thu theo chiều dọc là cuốn lên
      const bars = [[G.box(2, .07, .06, .02), COL[b], 0, -.42, 0], [G.box(2, .07, .06, .02), COL[b], 0, -1.3, 0], [G.box(.46, .4, .12, .05), COL[b], 0, -.86, .03], [G.cyl(.075, .075, .04, 14), C.dark, 0, -.8, .1, { rx: Math.PI / 2 }], [G.box(.05, .15, .04, .01), C.dark, 0, -.9, .1]];
      for (let i = 0; i < 6; i++) bars.push([G.box(.055, 1.36, .05, .02), COL[b], -.95 + i * .38, -.7, 0]);
      const gate = k.build(bars), name = k.sign(n, 1.05, .36, { bg: COL[b], fg: C.navy });
      gate.position.set(0, 1.5, .94); name.position.set(0, 1.62, 1.05); g.add(glass, wall, roof, gate, name);
      g.position.set((b - 1) * GAP.mix, Y, Z); return Object.assign(g, { glass, wall, roof, gate, tag: name });
    });
    // 24 hộp, mỗi công ty 8 hộp. Kho chung thì xếp lẫn (nhân 7 cộng 3), có vách thì hộp nào về gian nấy
    const box = k.many([[G.box(.42, .44, .42, .04), '#ffffff', 0, .22, 0], [G.box(.1, .445, .43, .01), '#d6d6d6', 0, .22, 0]], N), own = i => i / 8 | 0;
    for (let i = 0; i < N; i++) box.color(i, COL[own(i)]);
    const slot = i => mode === 'mix' ? (i * 7 + 3) % N : i;
    const home = i => { const s = slot(i), b = s / 8 | 0; return [(b - 1) * GAP[mode] + (s % 4 - 1.5) * .485, Y + (s % 8 > 3 ? .94 : .24), Z - .5]; };
    const hopBox = (i, to, ms = 420, h = .5) => { const [x, y, z] = box.at[i]; return k.tween(ms, t => box.set(i, x + (to[0] - x) * t, y + (to[1] - y) * t + Math.sin(t * Math.PI) * h, z + (to[2] - z) * t)); };
    // Người lấy hàng và xe đẩy, thẻ công ty gắn trên xe
    const cart = k.build([[G.box(1.15, .09, .8, .04), C.steel, 0, .3, 0], [G.box(.06, .62, .7, .02), C.dark, .57, .6, 0], ...[-.42, .42].flatMap(x => [-.3, .3].map(z => [G.cyl(.12, .12, .08, 14), C.dark, x, .13, z, { rx: Math.PI / 2 }]))]);
    const man = k.person(C.orange, { hat: 'hard' }), card = k.sign('Sen card', .92, .32, { bg: C.pink, fg: C.navy }), car = k.group(cart, man, card);
    man.position.set(.92, 0, 0); man.rotation.y = -.55; card.position.set(-.05, .3, .43);
    const load = [], seat = j => [car.position.x - .3 + (j % 2) * .5, Y + .35 + (j / 2 | 0) * .45, car.position.z];
    const drive = (x, z, ms) => { const a = car.position.x, b = car.position.z; return k.tween(ms, t => { car.position.set(a + (x - a) * t, Y, b + (z - b) * t); load.forEach((i, j) => box.set(i, ...seat(j))); }); };
    // Ba công ty đứng chờ, chiếu nhận đồ của Sen, bàn để sẵn
    const P = [[-3.85, 1.75, .5], [1.2, 1.9, -.3], [3.85, 1.75, -.5]], who = P.map(([x, z, ry], b) => { const p = k.person(COL[b], { hair: ['#4b2f2a', '#2b2233', '#6b4a33'][b] }); p.position.set(x, Y, z); p.rotation.y = ry; return p; });
    const mat = k.build([[G.box(2.2, .05, .95, .02), C.pink, 0, .03, 0], [G.box(2, .055, .75, .02), '#f6e3e0', 0, .035, 0]]); mat.position.set(-2.4, Y, 1.75);
    const desk = k.build([[G.box(1.6, .1, .85, .04), C.wood, 0, .72, 0], ...[-.67, .67].flatMap(x => [-.3, .3].map(z => [G.box(.09, .7, .09, .02), C.woodDark, x, .35, z]))]); desk.position.set(2.5, Y, 1.75);
    const sheet = [0, 1].map(b => { const s = k.sign('May\nreport', 1.25, .8, { bg: COL[b], fg: C.navy }); s.visible = false; return s; });
    const onDesk = b => ({ x: 2.15 + b * 1.25, y: Y + 1.2, z: 1.8 }), inBay = b => [bays[b].position.x, 1.3, Z + 1.2];
    const cry = [1, 2].map(b => k.label(who[b], 'Hey, my box!', { y: 1.55, tone: 'hot' }).show(false));

    let mode = 'mix';
    const TEXT = { mix: 'three companies\' boxes are mixed, and it all rests on the fetcher\'s memory.', rls: 'still one storeroom, but the walls read the cart\'s card before opening.', room: 'one building, with a room and shelves for each company.', house: 'a storeroom per company. Safest and also priciest.' };
    // Màn hẹp: bỏ bớt nhãn người cho thoáng, bấm vào vẫn giải thích
    const wide = innerWidth > 600, kl = k.explain(bays[1], 'Shared', () => TEXT[mode], { y: 2.25 });
    k.explain(car, 'Box fetcher', () => mode === 'mix' ? 'the cart has Sen\'s card, but nothing in the storeroom looks at it.' : 'the desk clips the card on after Sen logs in. Sen can\'t write one.', { y: 1.3, x: .95 }).show(wide);
    k.explain(who[0], 'Sen Co.', 'may only receive pink boxes. Any other color is someone else\'s stuff leaking.', { y: 1.4 }).show(wide);
    k.explain(desk, wide ? 'Ready table (cache)' : 'Ready table', 'copies kept for quick pickup. The storeroom walls don\'t reach here.', { y: -.34, z: .3, x: wide ? 0 : .15 });
    const leak = (n, tone) => k.stat('leak', n, tone);
    const reset = () => {
      load.length = 0; car.position.set(-.75, Y, 1.6); cry.forEach(l => l.show(false)); leak('0', '');
      bays.forEach((g, b) => { g.gate.scale.y = 1; g.gate.position.x = 0; g.position.x = (b - 1) * GAP[mode]; }); who.forEach((p, b) => p.position.set(P[b][0], Y, P[b][1]));
      sheet.forEach(s => { s.visible = false; s.set('May\nreport'); }); for (let i = 0; i < N; i++) box.set(i, ...home(i));
    };
    const pick = async i => { load.push(i); const to = seat(load.length - 1); await hopBox(i, to); };
    const fetch = () => k.run(async () => {
      reset(); k.note('Sen asks for boxes. The fetcher forgets the colors and grabs what\'s there.');
      for (const b of [2, 1, 0]) {
        await drive(bays[b].position.x - .1, .3, b === 2 ? 900 : 620);
        if (mode === 'mix') { if (b) await pick(b === 2 ? 19 : 11); else { await pick(3); await pick(0); } continue; }
        if (b) { k.note(`Still forgets. But the cart wears Sen's card, so door ${NAME[b]} stays shut.`); await k.shake(bays[b].gate, 460, .07); continue; }
        k.note('Right card: Sen\'s door rolls up.', 'good'); await k.tween(420, t => { bays[0].gate.scale.y = 1 - t * .93; });
        for (let i = 0; i < 4; i++) pick(i); await k.wait(520); k.tween(420, t => { bays[0].gate.scale.y = .07 + t * .93; });
      }
      await drive(-2.2, .72, 620); const mine = load.splice(0);
      await Promise.all(mine.map((i, j) => hopBox(i, [-3.15 + j * .5, Y + .06, 1.75], 460 + j * 60)));
      if (mode !== 'mix') { k.puff([-2.4, .9, 1.75], { color: C.pink, n: 12 }); k.note({ rls: 'No filtering, yet the right goods. One storeroom, one shelf change.', room: 'Right goods. But each shelf change is done room by room: 3 times.', house: 'Fully apart. But now you run 3 storerooms and change shelves 3 times.' }[mode], 'good'); return; }
      leak('2 boxes', 'bad'); cry.forEach(l => l.show(true)); k.puff([-2.4, .9, 1.75], { color: C.red, n: 14 }); k.note('One slip and Sen is holding Thong\'s and Bien\'s boxes too.', 'bad');
      await Promise.all([1, 2].map(b => k.shake(who[b], 700, .07)));
    });
    const give = async (s, to, ms) => { s.visible = true; await k.hop(s, to, .7, ms); };
    const report = () => k.run(async () => {
      reset(); const [a, b] = sheet, T = { x: P[1][0] - .25, y: Y + .42, z: P[1][1] + .5 };
      k.note('Sen asks for the May report. It\'s made, and a copy is left on the table.'); a.position.set(...inBay(0)); await give(a, onDesk(0), 1100); await k.wait(900);
      k.note('Thong asks for “the May report” too. It\'s on the table, so it\'s handed over.'); await k.wait(700); await give(a, T, 700);
      leak('1 sheet', 'bad'); k.puff([T.x, T.y, T.z], { color: C.red, n: 10 }); k.shake(who[1], 700, .06); k.note(mode === 'mix' ? 'Thong has Sen\'s numbers!' : 'Thong has Sen\'s numbers! The walls don\'t cover this table.', 'bad'); await k.wait(1700);
      k.note('Fix: every sheet left out carries the company name.'); a.set('Sen\nMay'); await give(a, onDesk(0), 520); b.set('Thong\nMay'); b.position.set(...inBay(1)); await give(b, onDesk(1), 800); await k.wait(250); await give(b, T, 520);
      leak('0', 'good'); k.puff([T.x, T.y, T.z], { color: C.mint, n: 10 }); k.note('Asking for “Thong, May” only brings out Thong\'s sheet.', 'good');
    });
    const setMode = m => {
      const from = bays.map(b => b.position.x); mode = m; const cut = m !== 'mix';
      bays.forEach(g => { g.gate.visible = g.tag.visible = cut; g.glass.visible = m === 'rls'; g.wall.visible = m === 'room' || m === 'house'; g.roof.visible = m === 'house'; });
      kl.text({ mix: 'Shared', rls: 'Shared, walled', room: 'Three rooms', house: 'Three houses' }[m]); k.stat('own', RUN[m][0] + ' kho', RUN[m][0] > 1 ? 'warn' : ''); k.stat('mig', RUN[m][1] + ' ×', RUN[m][1] > 1 ? 'warn' : '');
      return k.run(async () => { const at = box.at.map(p => [...p]); reset(); const to = bays.map(b => b.position.x), fin = box.at.map(p => [...p]); if (!at[0][3]) return; await k.tween(800, t => { bays.forEach((g, b) => { g.position.x = from[b] + (to[b] - from[b]) * t; }); for (let i = 0; i < N; i++) { const a = at[i], f = fin[i]; box.set(i, a[0] + (f[0] - a[0]) * t, a[1] + (f[1] - a[1]) * t + Math.sin(t * Math.PI) * .25, a[2] + (f[2] - a[2]) * t); } }); });
    };
    k.tap(cart, fetch); setMode('mix');

    return {
      fit: { center: [0, 1.05, .1], box: [8.6, 2.6, 4.8], az: .1, pol: 1.02, tall: { box: [8.3, 2.6, 4.4], az: .03, pol: 1 } },
      stats: [['leak', 'Mix-ups'], ['own', 'Storerooms run'], ['mig', 'Per shelf change']],
      controls: [
        { type: 'seg', id: 'mode', options: [['mix', 'Shared'], ['rls', 'With walls'], ['room', 'Own rooms'], ['house', 'Own houses']], value: 'mix' },
        { type: 'btn', id: 'go', label: 'Fetch for Sen', main: true },
        { type: 'btn', id: 'rep', label: 'Ready-made report' },
      ],
      hello: 'Three companies share a storeroom. Press “Fetch for Sen” and see what comes out.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note({ mix: 'Boxes are mixed. It all rests on the fetcher\'s memory.', rls: 'Boxes go behind their walls. Fetch again and see what forgetting does.', room: 'One room per company, in one building.', house: 'One storeroom per company.' }[v]); } if (id === 'go') fetch(); if (id === 'rep') report(); },
      tick(dt, t) { for (let b = 0; b < 3; b++) who[b].children[0].position.y = Math.abs(Math.sin(t * 2 + b)) * .025; },
    };
  },
};
