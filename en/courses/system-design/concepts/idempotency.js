export default {
  real: 'Checkout counter',
  map: [['Impatient customer hands the slip again', 'Client resends (retry)'], ['Code printed on the slip', 'Idempotency key'], ['The cashier\'s log', 'Table of keys + results'], ['Hand back the old receipt', 'Return the old response']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'You pay for candy, wait too long and hand the slip over again. The cashier checks its number, says “I already rang this up” and hands back the old receipt, without charging twice.',
  kid: ['How does she know it\'s the old slip and not another purchase?',
    ['Because it has the same old number. Buying more needs a new number.', '“One look at the number and she knows!”'],
    ['Because the request has the same idempotency key, it returns the saved response.', '“What\'s eye-dem-what?” Correct, but too long. Just talk about the number printed on the slip.'],
    ['Because she remembers every face and spots at once who just bought something.', '“If I buy more candy, she won\'t sell it?” That\'s why you can\'t go by faces. Go by the slip\'s number.']],
  gaps: [
    ['What if the slip has no number?', 'She thinks it\'s a new purchase and takes the money twice.', 'Pick “No code”, then press “Pay” a few times in a row.'],
    ['What if two slips with the same number arrive at once?', 'Whichever writes its number in the book first counts. The book won\'t take a number twice.', 'Pick “With code”, then press “Pay” really fast.'],
    ['Who writes that number?', 'Your device writes it the moment you tap buy. A resend keeps the same number.'],
  ],
  when: ['Payments, orders, money transfers', 'Clients that auto retry when the network fails', 'Reading a queue: a message can arrive twice'],
  cost: ['You must store keys and results, usually for about 24 hours', 'Every write costs one extra key lookup', 'Wallet in the same database: save the key and charge in one transaction'],
  numbers: [['How long keys are kept', '~24 hours'], ['Size of one key (UUID)', '16 bytes'], ['HTTP methods that need a key', 'POST, PATCH']],
  say: 'The network can drop after money is taken, so the client sends an idempotency key. If the wallet is in my database, I save the key with a unique index, in the same transaction as the charge. A repeated key gets the old result.',
  deep: [
    ['Who creates the key?', 'The client creates one per action, usually a UUID, and reuses it on retry. A server-made key can\'t spot a repeat send.'],
    ['What if two requests with the same key arrive at once?', 'A unique index lets only one write. The other waits and reads the result, or gets a 409 to retry later.'],
    ['What if money is taken at an outside payment gateway?', 'One transaction can\'t cover both. Save a “pending” order with the key, call the gateway with that key, then update. On timeout, ask the gateway before deciding.'],
  ],
  quiz: [
    { q: 'Which command gives the same result whether you run it once or 5 times?', a: ['Set the balance to 100', 'Add 100 to the balance', 'Send a notification email'], ok: 0, why: 'Setting a fixed value is idempotent, like GET, PUT and DELETE. Adding up and sending email take effect again on every call.' },
    { q: 'A charge request gets no reply after 10 seconds. What should the client do?', a: ['Make a new key and resend', 'Resend with the same key', 'Treat it as failed, tell the user'], ok: 1, why: 'You don\'t know if the server charged. The old key lets the server recognize it and not charge twice.' },
    { q: 'Keys live in Redis, money is charged in Postgres. What\'s the risk?', a: ['Redis can\'t store a UUID', 'Postgres will reject odd keys', 'One succeeds, one fails'], ok: 2, why: 'The two stores don\'t share a transaction. If the key saves but the charge fails, the retry is wrongly skipped. The other way around, the customer is charged twice.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14;
    k.platform(11.4, 4.8, '#ffeccb', Y);
    // Điện thoại khổng lồ của khách
    const ph = k.build([[G.box(1.5, 2.7, .2, .16), C.dark, 0, 1.45, 0], [G.box(1.32, 2.44, .03, .08), C.white, 0, 1.45, .1, { f: 'glow' }], [G.box(1.0, .2, .02, .01), C.pink, 0, 2.35, .125, { f: 'glow' }]]);
    ph.position.set(-3.3, Y, -.5); ph.rotation.y = .3;
    const scr = k.sign('Peach tea\n$5', 1.15, .8, { bg: 'none', fg: C.navy }); ph.add(scr); scr.position.set(0, 1.72, .13);
    const btn = k.sign('Pay', 1.08, .42, { bg: C.yellow, fg: C.navy }); ph.add(btn); btn.position.set(0, .72, .14);
    const me = k.person(C.pink, { hair: '#4b2f2a' }); me.position.set(-4.95, Y, .5); me.rotation.y = .9;
    // Quầy thu ngân và cuốn sổ mã
    const desk = k.build([[G.box(2.2, .9, .9, .08), C.white, 0, .45, 0], [G.box(2.4, .1, 1.05, .04), C.wood, 0, .93, 0], [G.box(.62, .34, .46, .05), C.dark, -.62, 1.14, -.05], [G.box(.5, .24, .02, .01), C.mint, -.62, 1.18, .19, { f: 'glow' }], [G.box(1.9, .5, .03, .02), C.blue, 0, .45, .46]]);
    desk.position.set(2.7, Y, .35);
    const cash = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); cash.position.set(3.15, Y + .55, -.45);
    const board = k.build([[G.box(1.7, 1.35, .1, .05), C.wood, 0, 1.75, 0], [G.cyl(.05, .05, 2, 10), C.woodDark, -.7, 1, -.06], [G.cyl(.05, .05, 2, 10), C.woodDark, .7, 1, -.06]]);
    board.position.set(4.5, Y, -1.1); board.rotation.y = -.15;
    const page = k.sign('Code log\nempty', 1.5, 1.14, { bg: '#fff6df', fg: C.navy }); board.add(page); page.position.set(0, 1.75, .07);
    // Tiền: 6 đồng của khách, chuyển dần sang quầy
    const N = 6, coins = k.many(G.cyl(.27, .27, .11), N, { color: C.yellow });
    const L = [-1.75, 1.35], R = [1.15, 1.35], home = i => [L[0], Y + .06 + i * .125, L[1]];
    k.build([[G.cyl(.42, .46, .06), C.pink, L[0], Y + .03, L[1]], [G.cyl(.42, .46, .06), C.mint, R[0], Y + .03, R[1]]]);
    // Phiếu bay
    const req = k.sign('Pay $5', .95, .5, { bg: C.yellow, fg: C.navy }), res = k.sign('Charged', .8, .38, { bg: C.mint, fg: C.navy }); req.visible = res.visible = false;
    const out = k.path([[-2.3, 1.9, .2], [1.9, 1.7, .5]], { lift: 1.5 }), cut = k.label([-.2, 2.9, .3], 'Network drop', { tone: 'hot' }).show(false);
    const pos = new THREE.Vector3();
    const fly = (o, from, to, ms) => { o.visible = true; return k.tween(ms, t => { out.at(from + (to - from) * t, pos); o.position.copy(pos); }, k.ease.io); };

    let mode = 'no', taken = 0, taps = 0;
    k.explain(ph, 'Customer\'s app', 'each tap sends a request to the server.', { y: 2.95 });
    k.explain(desk, 'Server', () => mode === 'no' ? 'charges for every slip it receives.' : 'checks the log first, and if the code is there, doesn\'t charge.', { y: 2.15 });
    const bl = k.explain(board, 'Code log', () => mode === 'no' ? 'none yet, so repeat slips go unnoticed.' : 'saves each slip\'s code with the first result.', { y: 2.6, x: -.25 });
    const stats = () => { k.stat('tap', taps); k.stat('cut', taken ? `$${taken * 5}` : '$0', taken > 1 ? 'bad' : taken ? 'good' : ''); };
    const stack = () => { for (let i = 0; i < N; i++) if (i < N - taken) coins.set(i, ...home(i)); else coins.set(i, R[0], Y + .06 + (N - 1 - i) * .125, R[1]); };
    const reset = () => { taken = taps = 0; stack(); req.visible = res.visible = false; cut.show(false); scr.set('Peach tea\n$5'); page.set('Code log\nempty'); btn.scale.setScalar(1); stats(); };
    const charge = async () => { const i = N - 1 - taken, a = home(i), y = Y + .06 + taken * .125; await k.tween(620, t => coins.set(i, a[0] + (R[0] - a[0]) * t, a[1] + (y - a[1]) * t + Math.sin(t * Math.PI) * 1.1, a[2])); taken++; stats(); };
    const press = async code => { taps++; stats(); k.tween(260, t => btn.scale.setScalar(1 - Math.sin(t * Math.PI) * .18), k.ease.lin); scr.set('Paying…'); req.set(mode === 'no' ? 'Pay $5' : 'Pay $5\ncode ' + code); await fly(req, 0, 1, 850); req.visible = false; };
    const pay = () => k.run(async () => {
      reset();
      for (let i = 1; i <= 3; i++) {
        k.note(i === 1 ? 'The customer presses “Pay”, and the request flies to the server.' : `No reply, so the customer presses again, try ${i}.`);
        await press('A1');
        if (mode === 'no') { k.note(i === 1 ? 'The server charges and reports back.' : `The server thinks it's a new order and charges again, try ${i}!`, i > 1 ? 'bad' : ''); await charge(); }
        else if (i === 1) { page.set('Code A1\ncharged $5'); k.note('Code A1 isn\'t in the log: save the code and charge together.'); await charge(); }
        else { k.note('The log has code A1: no charge, just return the old result.', 'good'); page.set('Code A1\ncharged $5', C.mint); k.puff([4.5, 2.2, -.8], { color: C.mint, n: 8 }); await k.wait(750); page.set('Code A1\ncharged $5'); }
        if (i < 3) { await fly(res, 1, .52, 480); res.visible = false; cut.show(true); k.puff(res.position, { color: [C.red, C.white], n: 12 }); await k.wait(620); cut.show(false); }
        else await fly(res, 1, 0, 800);
      }
      res.visible = false; scr.set('All\npaid');
      if (mode === 'no') k.note('Bought one cup, paid three times.', 'bad'); else k.note('Pressed three times, charged only once.', 'good');
    });
    const other = () => k.run(async () => {
      reset(); scr.set('Milk tea\n$5'); k.note('A second order is a different one, so the app makes a new code.'); await press('B7');
      if (mode === 'key') page.set('Code A1\nCode B7'); await charge(); await fly(res, 1, 0, 800); res.visible = false; scr.set('All\npaid');
      k.note(mode === 'key' ? 'Code B7 isn\'t in the log, so it\'s charged as normal.' : 'On a good network it\'s fine. A dropped one exposes the bug.', mode === 'key' ? 'good' : '');
    });
    const setMode = m => { mode = m; const g = m === 'no' ? 'ghost' : null; k.state(board, g); page.visible = m !== 'no'; bl.text(m === 'no' ? 'No code log yet' : 'Code log'); k.run(async () => reset()); };
    k.tap(btn, pay); setMode('no');

    return {
      fit: { center: [0, 1.5, 0], box: [11, 3.4, 4.4], az: .16, pol: 1.15, tall: { box: [11.4, 3.2, 3.4], az: .1, pol: 1.1 } },
      stats: [['tap', 'Button presses'], ['cut', 'Charged']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'No code'], ['key', 'With code']], value: 'no' },
        { type: 'btn', id: 'pay', label: 'Pay', main: true },
        { type: 'btn', id: 'new', label: 'New order' },
      ],
      hello: 'The network is flaky. Press “Pay” and see how often you\'re charged.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'key' ? 'Each order now has its own code. Pay again.' : 'No code. Pay and see how often you\'re charged.'); } if (id === 'pay') pay(); if (id === 'new') other(); },
      tick(dt, t) { me.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
