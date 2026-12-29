export default {
  real: 'Little Lockers\' drawing board',
  map: [['Customers, desk, database and every arrow', 'Data flow diagram (DFD)'], ['Mark where strangers step into your house', 'Trust boundary'], ['Six flags asking “how could this break?”', 'STRIDE'], ['Fix the taller flag first', 'Risk = likelihood × damage']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Before opening a shop, I draw it on paper. Then I visit each spot and ask: what could a thief do here? Lock the easy spots with big losses first, because there\'s only a little money.',
  kid: ['Why not just lock every spot?',
    ['Money and work days are limited, so lock first where thieves strike often and you lose a lot.', '“So the cash box first, the flower pot later!”'],
    ['Because we must prioritize with STRIDE, multiplying each risk\'s likelihood by impact.', '“What\'s stride?” Correct, but Na doesn\'t get it. Just talk about limited money and where things go missing.'],
    ['Because you only need to lock the scariest-sounding spot, thieves won\'t notice the others.', '“Didn\'t a thief climb in the tiny window?” Yes. Scary isn\'t the same as likely. Check both: how easy, and how much is lost.']],
  gaps: [
    ['How can anyone think of every way it breaks?', 'Nobody can. So keep six questions handy and ask them at each arrow, so no kind gets forgotten.', 'Pick “Draw and flag”, then press “Place next flag”.'],
    ['Who knows which spot is easier to hit?', 'The team guesses together. Spots strangers can touch are easier. A rough guess beats none.', 'Place all six flags and see which is tallest. The orange blocks are the days it costs.'],
    ['So you draw it once and you\'re done?', 'No. Add a door or a delivery person, draw that part and ask the six questions again.'],
  ],
  when: ['Before coding anything that touches money, permissions or customer data', 'A new arrow crosses the boundary: partner, webhook, file upload', 'A big customer\'s security check asks which risks you\'ve considered'],
  cost: ['An hour or two of the whole team for each big part', 'Likelihood and damage are guesses, and it\'s easy to argue over numbers', 'If the system changes without redrawing, the paper gives false comfort'],
  numbers: [['Framing questions', '4 questions'], ['Threat types in STRIDE', '6 types'], ['One session per feature (estimate)', '1 to 2 hours']],
  say: 'I threat model at design time: draw data flows, mark trust boundaries, ask STRIDE at each arrow, then rank by likelihood times damage against the fix effort. Each risk gets an owner, a treatment and a test. The cost is team hours, and redrawing when the system changes.',
  deep: [
    ['Risk scores are all guesses, so what good is ranking?', 'To compare risks with each other, not to measure real money. Three levels are enough, with the reason next to the score. The trap: rare things that lose everything, like the whole database leaking, score low but still need their own discussion.'],
    ['Once you find a risk, how can you handle it?', 'Four ways: make it less likely or less painful, drop the feature that causes it, pass it to someone else (payment gateway, insurance), or accept it. Accepting needs a signature from someone with authority and a review date, not quietly ignoring it.'],
    ['What does STRIDE tend to miss?', 'Abuse that follows the rules, like booking every locker and cancelling, and privacy (there\'s the LINDDUN framework). STRIDE is a list of reminders, not proof you\'re done. “Did we do well enough” needs automated tests and real incidents to answer.'],
  ],
  quiz: [
    { q: '3 days before launch. Risk A: likely 3, damage 3, 2 days. B: likely 2, damage 2, 1 day. C: likely 1, damage 3, 3 days, just in the news. What do you do?', a: ['Fix C, since everyone\'s talking about it', 'Fix A then B, exactly 3 days', 'Fix B, then meet again about A and C'], ok: 1, why: 'A scores 9 and B scores 4: exactly 3 days, removing 13. C scores only 3 and eats all the time, and news doesn\'t make it more likely for you. Fixing only B leaves the worst spot open.' },
    { q: 'A customer swears they never opened locker 12. The company finds nothing to check against. Which hole needs fixing?', a: ['Repudiation: no trustworthy log', 'Spoofing: someone used their phone', 'Info leak: outsiders saw the number'], ok: 0, why: 'Maybe someone posed as them or the number leaked, but without evidence that\'s guessing. First fix the lack of anything to check: record who, what, when, in a log that can\'t be edited.' },
    { q: 'The team is adding an “upload parcel photo” button. The threat model is from last year. What do you do?', a: ['Keep it, desk and database are unchanged', 'Wait for a pen test, then redraw it all', 'Draw that arrow and ask the six again'], ok: 2, why: 'A customer\'s file is a new arrow across the boundary, so there are new ways to break even though desk and database are the same. Waiting for a pen test means the code is written and fixes cost more. Just draw the new part, no need to start over.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .92, DAYS = 5, LONG = 1.9;
    // [chữ, tên, dễ, hại, ngày sửa, chỗ cắm, mũi tên, câu hỏi, cách sửa]
    const R = [
      ['S', 'Spoofing', 3, 2, 2, [-3.95, -1.85], 0, 'someone else gives An\'s phone number?', 'send a code to An\'s phone to confirm'],
      ['T', 'Tampering', 2, 2, 1, [-2.2, -.8], 0, 'the price on the slip changes from $50 to $5?', 'the desk works out the price, ignoring the slip\'s'],
      ['R', 'Repudiation', 1, 1, 1, [2.85, -1.25], 1, 'An says “I didn\'t open it”, what do we check?', 'log who opened which locker, and when'],
      ['I', 'Info leak', 2, 3, 1, [-3, 1.3], 3, 'the answer includes another customer\'s number?', 'return only the fields the app needs'],
      ['D', 'Flooding', 1, 2, 5, [.95, -1.95], 0, 'a crowd of machines sends a million slips at once?', 'build an anti-flood wall'],
      ['E', 'Privilege gain', 3, 3, 2, [1.7, 1.4], 2, 'an ordinary customer can call “open all lockers”?', 'the desk checks the role before ordering'],
    ], N = R.length, TOTAL = R.reduce((s, r) => s + r[2] * r[3], 0), HUE = [C.orange, C.yellow, C.sky, C.pink, C.purple, C.mint];
    // Cách chọn đỡ mất nhất trong 5 ngày: thử hết 64 tổ hợp
    let best = TOTAL; for (let m = 0; m < 1 << N; m++) { let d = 0, s = 0; R.forEach((r, i) => { if (m >> i & 1) d += r[4]; else s += r[2] * r[3]; }); if (d <= DAYS && s < best) best = s; }
    // Bàn vẽ và tờ bản vẽ
    const table = [[G.box(11.2, .22, 6, .06), C.wood, 0, .78, 0], [G.box(10.7, .7, 5.5, .05), C.woodDark, 0, .35, 0], [G.box(10.2, .03, 4.35, .01), '#4f7596', 0, .9, -.4]];
    for (let i = -4; i <= 4; i++) table.push([G.box(.018, .01, 4.35, .004), '#7698b5', i * 1.1, .917, -.4]); for (let i = -1; i <= 2; i++) table.push([G.box(10.2, .01, .018, .004), '#7698b5', 0, .917, i * 1.1 - .9]);
    for (const x of [-3.2, 0, 3.2]) table.push([G.box(2.8, .4, .06, .03), C.wood, x, .4, 2.76], [G.box(.6, .07, .08, .03), C.dark, x, .4, 2.81]);
    table.push([G.box(8.6, .1, .5, .03), C.woodDark, 0, .92, 2.28], [G.cyl(.05, .05, 1.3, 8), C.yellow, 4.75, .95, .6, { rx: Math.PI / 2, rz: .5 }], [G.cone(.05, .16, 8), C.white, 4.4, .95, 1.24, { rx: Math.PI / 2, rz: .5 }]);
    k.build(table);
    // Mô hình nhỏ: khách, quầy, kho, tủ
    const an = k.person(C.pink), ph = k.phone('#dff0f5'); an.scale.setScalar(.95); an.position.set(-4.55, Y, -.35); an.rotation.y = .7; ph.scale.setScalar(.7); ph.position.set(-4.35, Y, .5); ph.rotation.y = .35;
    const desk = k.build([[G.box(1.35, .5, .75, .06), C.white, 0, .25, 0], [G.box(1.5, .09, .9, .03), C.woodDark, 0, .54, 0], [G.box(.4, .26, .3, .04), C.dark, .35, .7, 0], [G.box(.07, 1.5, .07, .01), C.wood, -.72, .75, -.75], [G.box(.07, 1.5, .07, .01), C.wood, .72, .75, -.75], [G.box(1.7, .56, .08, .03), C.mint, 0, 1.55, -.75]]); desk.position.set(0, Y, .05);
    const plate = k.sign('Little Lockers', 1.6, .46, { bg: 'none', fg: '#ffffff' }); desk.add(plate); plate.position.set(0, 1.55, -.7);
    const clerk = k.person(C.yellow, { hat: 'cap', hatColor: C.blue }); clerk.scale.setScalar(.95); clerk.position.set(-.2, Y, -.36);
    const db = k.database({ r: .5 }); db.scale.setScalar(.72); db.position.set(4.1, Y, -1.45);
    const box = [[G.box(1.25, 1.05, .5, .05), C.steel, 0, .53, 0]]; for (let i = 0; i < 9; i++) box.push([G.box(.34, .27, .04, .02), [C.mint, C.yellow, C.sky, C.pink][i * 3 % 4], (i % 3 - 1) * .38, .22 + (i / 3 | 0) * .31, .25]);
    const locker = k.build(box); locker.position.set(4.1, Y, .95); locker.rotation.y = -.15;
    // Mũi tên vẽ tay và vạch ranh giới
    const A = [[-3.85, -.8, -1.15, -.8], [1, -.45, 3.35, -1.3], [1, .7, 3.25, 1.15], [-1.15, .95, -3.75, .95]], ink = [];
    for (const [a, b, c, d] of A) { const L = Math.hypot(c - a, d - b), ry = -Math.atan2(d - b, c - a), q = 1 - .15 / L; ink.push([G.box(L - .3, .03, .1, .01), '#ffffff', a + (c - a) * (.5 - .15 / L), Y + .02, b + (d - b) * (.5 - .15 / L), { ry }], [G.cone(.17, .36, 3), '#ffffff', a + (c - a) * q, Y + .02, b + (d - b) * q, { ry, rz: -Math.PI / 2, sx: .15 }]); }
    for (let i = 0; i < 9; i++) ink.push([G.box(.09, .03, .3, .01), C.yellow, -1.68, Y + .02, -2.35 + i * .48]);
    const map = k.build(ink), path = A.map(([a, b, c, d]) => k.path([[a, Y + .3, b], [c, Y + .3, d]], { lift: .5 }));
    // Hai người cùng nhóm đứng sau bàn, tiền của hãng, tường chống nghẽn, tờ báo
    const mate = [k.person(C.blue, { hair: '#5a3a2a' }), k.person(C.orange)]; mate.forEach((p, i) => { p.scale.setScalar(1.75); p.position.set(i ? 2.3 : -2.4, 0, -3.65); p.rotation.y = i ? -.35 : .35; });
    const coins = k.many(G.cyl(.17, .17, .075), TOTAL, { color: C.yellow }), spot = i => [-.1 + (i % 7) * .4 - 1.1, Y + .05 + (i / 7 | 0) * .085, 2.28];
    const wall = k.build(() => { const p = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) p.push([G.box(.2, .24, .48, .03), (r + c) % 2 ? C.orange : '#cf8a5c', 0, .13 + r * .26, -.75 + c * .5 + (r % 2) * .12 - .06]); return p; }); wall.position.set(-1.05, Y, 0);
    const news = k.sign('MORNING NEWS\nBig website\ntaken down!', 1.75, 1.2, { bg: '#fffaf0' }); news.position.set(-3.6, 1.5, 2.1); news.rotation.set(-.75, 0, 0);
    // Sáu lá cờ: cột dài, chìm dưới mặt bàn, càng nguy càng nhô cao
    const flag = R.map((r, i) => { const g = k.build([[G.cyl(.04, .04, LONG, 8), '#ffffff', 0, LONG / 2, 0], [G.sph(.07, 8), '#ffffff', 0, LONG, 0], [G.box(.68, .46, .05, .02), HUE[i], .36, LONG - .27, 0]]), s = k.sign(r[0], .4, .4, { bg: 'none' }); g.add(s); s.position.set(.36, LONG - .27, .035); return g; });
    const ring = k.many(G.cyl(.3, .3, .05), N, { color: C.mint }), brick = k.many(G.box(.21, .2, .21, .03), R.reduce((s, r) => s + r[4], 0)), top = i => Y - LONG + .7 + R[i][2] * R[i][3] * .11;
    const lens = k.build([[G.torus(.42, .07), C.dark, 0, 0, 0], [G.cyl(.4, .4, .03), '#ffffff', 0, 0, 0, { rx: Math.PI / 2, f: 'glass' }], [G.cyl(.06, .08, .7, 10), C.red, .55, -.55, 0, { rz: .79 }]]); lens.rotation.x = -.7;

    let mode = 'gut', lost = 0, left = DAYS, set = [], fix = [];
    const fixed = i => mode === 'gut' ? i === 4 : fix[i], tr = n => n * 10 + ' million', full = () => set.filter(Boolean).length === N;
    const places = [k.explain(an, 'Customers', 'everything left of the yellow line is in strangers\' hands.', { y: 1.1 }), k.explain(desk, 'Desk', 'takes slips, adds up money, opens lockers. Every arrow passes here.', { y: 1.9, z: -.7 }), k.explain(db, 'DB', 'the order book and customer phone numbers.', { y: 1.35 }), k.explain(locker, 'Lockers', 'opens on command, without asking who gave it.', { y: 1.2 })];
    const gutL = [k.explain(wall, 'Anti-flood wall', 'costs all 5 days, because this morning\'s news was scary.', { y: 1.15 }), k.explain(news, 'This morning\'s news', 'what you just read looks big, but may not be likely for you.', { y: .55 }).show(false)];
    k.explain([.1, .25, 2.95], 'Company money', 'say each coin is 10 million. When trouble hits, it drops off the table.', { y: 0 });
    k.explain(map, 'Yellow line', 'trust boundary: past this line, strangers\' words enter your house.').show(false);
    const lb = R.map((r, i) => { k.tap(flag[i], () => touch(i)); return k.label([r[5][0] + .3, 0, r[5][1]], r[1], { y: 0, onTap: () => touch(i) }).show(false); });
    const stats = (done) => { k.stat('left', left + '/' + DAYS); k.stat('lost', done || lost ? tr(lost) : 'unknown', done ? (lost <= 10 ? 'good' : 'bad') : ''); k.stat('gut', tr(TOTAL - 2)); };
    // Đặt mọi thứ về đúng chỗ (bấm giữa chừng cũng không kẹt)
    const settle = () => {
      const gut = mode === 'gut'; lost = 0; left = gut ? 0 : DAYS - R.reduce((s, r, i) => s + (fix[i] ? r[4] : 0), 0);
      map.visible = !gut; wall.visible = !!fixed(4); news.visible = gut; lens.visible = !gut && !full(); gutL[0].show(gut); places.forEach(l => l.show(gut || !set.some(Boolean)));
      R.forEach((r, i) => {
        const f = flag[i], on = !!set[i]; f.visible = !gut; f.position.set(on ? r[5][0] : -4 + i * 1.12 + (i > 2 ? 2 : 0), on ? top(i) : Y - LONG + .8, on ? r[5][1] : 2.28);
        ring.set(i, r[5][0], Y + .03, r[5][1], on && fix[i] && !gut ? 1 : 0); tag(i); pay(i, on && !gut);
      });
      for (let i = 0; i < TOTAL; i++) coins.set(i, ...spot(i)); if (lens.position.y < 1) lens.position.set(-3.3, Y + .9, -.4); k.stage.shadowFrames = 2; stats();
    };
    // Mỗi khối cạnh chân cờ là một ngày công
    const pay = (i, on) => { const r = R[i], b = R.slice(0, i).reduce((s, q) => s + q[4], 0); for (let j = 0; j < r[4]; j++) brick.set(b + j, r[5][0] + .15 + (j - (r[4] - 1) / 2) * .26, Y + .12, r[5][1] + .42, on ? 1 : 0).color(b + j, fix[i] ? C.mint : C.orange); };
    const tag = (i, t, tone) => { const r = R[i]; lb[i].target[1] = mode === 'gut' ? Y + .9 : top(i) + LONG + .1; lb[i].k = ''; lb[i].text(t || (fix[i] ? `Fix: ${r[1]}` : `${r[1]} ${r[2] * r[3]}`)).cls(tone ?? (fix[i] ? 'good' : '')).show(t ? true : mode === 'map' && !!set[i]); };
    const plant = i => k.run(async () => {
      settle(); const r = R[i], f = flag[i]; set[i] = true; places.forEach(l => l.show(false));
      k.note(`${r[1]}: ${r[7]}`);
      lens.visible = true; k.move(lens, { x: r[5][0] - .75, y: Y + .75, z: r[5][1] + .5 }, 600); await k.hop(f, { x: r[5][0], y: Y - LONG + .7, z: r[5][1] }, 1.1, 750);
      k.puff([r[5][0], Y + .1, r[5][1]], { color: C.white, n: 7 }); await k.move(f, { y: top(i) }, 380, k.ease.back); tag(i); pay(i, true);
      await k.wait(2200); k.note(`Sample scores: likelihood ${r[2]} × damage ${r[3]} = ${r[2] * r[3]}. Fixing takes ${r[4]} work days.`);
      if (full()) { await k.wait(2200); settle(); k.note('Taller flags are riskier. Orange blocks are work days. Tap a flag to fix it.'); }
    });
    const touch = i => {
      if (mode === 'gut') return; if (!set[i]) return plant(i);
      k.run(async () => {
        const r = R[i]; settle();
        if (!fix[i] && r[4] > left) return k.note(`${r[1]} needs ${r[4]} days, you only have ${left}. Drop another flag first.`, 'bad');
        fix[i] = !fix[i]; settle();
        if (fix[i]) { k.puff([r[5][0], Y + .2, r[5][1]], { color: C.mint, n: 10 }); k.note(`${r[1]}: ${r[8]}. Costs ${r[4]} days, ${left} left.`, 'good'); } else k.note(`Dropped the ${r[1].toLowerCase()} fix. ${left} days left.`);
      });
    };
    const year = () => k.run(async () => {
      settle(); lens.visible = false; places.forEach(l => l.show(false)); gutL[0].show(false); let n = TOTAL;
      k.note('Open for a year. The counts and money are just examples.'); await k.wait(700);
      for (let i = 0; i < N; i++) {
        const r = R[i], ok = fixed(i), at = [r[5][0], Y + .5, r[5][1]];
        k.note(ok ? `${r[1]}: ${r[2]} times, all blocked.` : `${r[1]}: ${r[2]} times, losing ${tr(r[3])} each.`, ok ? 'good' : 'bad');
        const hits = []; for (let j = 0; j < r[2]; j++) hits.push(k.wait(j * 200).then(() => k.send(path[r[6]], { color: C.red, speed: 5.5, size: .17 })).then(() => {
          k.puff(at, { color: ok ? C.mint : C.red, n: 8 }); if (ok) return;
          for (let q = 0; q < r[3]; q++) { const c = --n, [x, y, z] = spot(c); lost++; k.tween(520, t => coins.set(c, x + t * .5, y + Math.sin(t * Math.PI) * .9 - t * .9, z + t * 1.3, 1 - t * .5)).then(() => coins.hide(c)); } stats();
        }));
        await Promise.all(hits); tag(i, ok ? `${r[1]}: blocked` : `${r[1]} −${r[2] * r[3] * 10}`, ok ? 'good' : 'hot'); await k.wait(330);
      }
      stats(true); const miss = N - set.filter(Boolean).length;
      if (mode === 'gut') k.note(`You lose ${tr(lost)}. The wall stops one kind, nobody asked about the other five.`, 'bad');
      else if (miss) k.note(`You lose ${tr(lost)}. ${miss} threat types have no flag yet, so you couldn't fix them.`, 'bad');
      else if (lost === best) k.note(`You lose ${tr(lost)} instead of ${tr(TOTAL - 2)}. With 5 days, no choice does better.`, 'good');
      else k.note(`You lose ${tr(lost)}. With those 5 days, you could lose only ${tr(best)}. Try other flags.`, lost > 14 ? 'bad' : '');
    });
    k.run(async () => settle());

    return {
      fit: { center: [0, .95, -.1], box: [11, 1.9, 6], az: .12, pol: .82, phone: { center: [0, .95, .35], box: [10.8, 1.5, 6.2], az: .05, pol: .55 }, tall: { box: [11, 1.7, 5.8], az: .06, pol: .54 } },
      stats: [['left', 'Days left'], ['lost', 'Lost (sample)'], ['gut', 'Gut-feel loss']],
      controls: [
        { type: 'seg', id: 'mode', options: [['gut', 'Fix by gut'], ['map', 'Draw and flag']], value: 'gut' },
        { type: 'btn', id: 'year', label: 'Open for a year', main: true },
        { type: 'btn', id: 'next', label: 'Place next flag' },
      ],
      hello: 'Scared by the morning news, all 5 days go into a wall. Press “Open for a year”.',
      on(id, v) {
        if (id === 'year') return year();
        if (id === 'mode') { mode = v; k.run(async () => settle()); return k.note(v === 'map' ? 'Spread out the drawing. Press “Place next flag” to check each arrow.' : 'No drawing. Fix whatever scares you.'); }
        if (mode === 'gut') return k.note('Gut feel places no flags. Pick “Draw and flag” first.');
        const i = R.findIndex((_, j) => !set[j]); if (i < 0) k.note('All 6 flags are in. Tap a flag on the drawing to fix or drop it.'); else plant(i);
      },
      tick(dt, t) { lens.children[0].position.y = lens.children[1].position.y = Math.sin(t * 2) * .05; an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
