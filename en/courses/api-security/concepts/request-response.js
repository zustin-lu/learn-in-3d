export default {
  real: 'The request counter',
  map: [['The slip a customer hands in', 'HTTP request'], ['Action, address, notes, content', 'Method, URL, headers, body'], ['The reply slip, number on top', 'HTTP response + status code'], ['Price list at the counter', 'Rules and data live on the server']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'To store your things, you fill in a slip: what you want, which locker, and hand it to the counter. The counter checks its own price list, does what you asked and hands back a reply. Even if you write “price 0”, the counter won\'t listen.',
  kid: ['Why can\'t I just write the price myself? It\'s faster.',
    ['Because the slip is in your hands, you can write any number. The counter has to check its own list.', '“Oh, or Na writes 0 right now!”'],
    ['Because the client is untrusted, so the server must validate the request and recalculate the price.', '“Who\'s Cly-ent?” Correct, but Na doesn\'t know that person. Just talk about the slip in her hand.'],
    ['Because your handwriting is messy, the counter might misread a number and overcharge other kids.', '“So if Na writes neatly, she can set the price?” No. However neat it is, the price comes from the counter.']],
  gaps: [
    ['What if you sneakily change the price on the slip?', 'If the counter believes the slip, it loses money. If it checks its own price list, changing the slip does nothing.', 'Pick “Price in the app”, then press “Change price, send”.'],
    ['What if I wait and wait and the counter never answers?', 'Then you don\'t know anything yet. The slip may not have arrived, or the job may be done. Ask again to be sure.'],
    ['Does the counter remember what I asked last time?', 'No. Every slip has to say everything, even who you are, as if you\'re meeting for the first time.'],
  ],
  when: ['An app, website or partner asks the server to do a job', 'An answer is needed right away: view, rent, open a locker', 'Prices, permissions, balances: rules can\'t live in the app'],
  cost: ['Each call costs a round trip, so a slow network means waiting', 'No reply means you don\'t know if it was done', 'The server can\'t message first: add webhooks, SSE or WebSocket'],
  numbers: [['Vietnam to the US West Coast and back', '~200 ms'], ['Max header size, Node.js default', '16 KB'], ['Default app timeout', 'OkHttp 10 s, iOS 60 s']],
  say: 'The client sends a method, URL, headers and body. The server does the work and returns a status and result. HTTP forgets past calls, so each request must be complete. The app is in the customer\'s hands, so the server rechecks price and permission. The cost: each action is a round trip, and a timeout doesn\'t mean it failed.',
  deep: [
    ['The app already checks the form. Should the server check again?', 'Yes. The app checks to show errors fast, the server checks to stay safe, because anyone can send requests without the app. Signing or scrambling the app\'s code doesn\'t help: it still runs on the customer\'s device and can\'t replace a check on the server.'],
    ['The app shows $20, but the server just raised the price to $25. What do you charge?', 'Don\'t quietly charge $25. Have the app send the price the customer saw, only to compare: if it differs, return 409 with the new price so they can confirm again. Or the server issues a quote with a code and expiry, and the app sends back just that code.'],
    ['HTTP remembers nothing (stateless). What\'s good about that?', 'Any machine can handle any request, so adding or replacing machines is easy. In exchange, identity must be sent every time, and state must live in shared storage. A common failure: keeping half-finished orders in one machine\'s RAM.'],
  ],
  quiz: [
    { q: 'The app sends: locker 12, 3 days, price $2. The real price is $60. What should the server do?', a: ['Work out the price from its own price list', 'Use $2, since the app is the official one', 'Accept it if it falls in an allowed range'], ok: 0, why: 'The customer sends the number, so it can be changed, and the slip may not even come from your app. With an allowed range, they\'d just pick the lowest value.' },
    { q: 'A customer taps rent and gets no reply for 10 seconds. What can the app conclude?', a: ['The server never got the slip', 'The server got it but hit an error', 'It doesn\'t know yet and must ask again'], ok: 2, why: 'The slip may have been lost on the way there, or the job was done and the reply got lost on the way back. Blindly creating a new order could rent twice, so ask again or resend with the same request code.' },
    { q: 'A happy-hour discount is coded in the app. Customers change their phone clock to get it. How do you fix this?', a: ['The app gets the time from a trusted source', 'The server uses its own clock to price it', 'The app disables the button if the clock is off'], ok: 1, why: 'Rules must live where customers can\'t reach them. Fetching trusted time or disabling a button is still code on their device: edit the app or send the slip directly and you\'re past it.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .3, FX = -2.45, QX = 1.75, N = 10;
    // Hai bờ: trong tay khách và trong tay hãng, ở giữa là mạng
    k.platform(5.1, 4.5, '#f0d3cf', Y).position.x = -3.3; k.platform(5.7, 4.5, '#cfe3d6', Y).position.x = 2.95;
    const plate = (t, x) => { const s = k.sign(t, 2.5, .44, { bg: 'none', fg: C.navy }); s.position.set(x, Y + .012, 1.93); s.rotation.x = -Math.PI / 2; s.scale.y = 1.25; };
    plate('Customer\'s hands', -3.3); plate('Company\'s hands', 2.95);
    // Tờ phiếu khổng lồ kẹp trên giá, bốn ô
    const form = k.build([[G.box(2.95, 3.05, .12, .1), C.wood, 0, 1.86, 0], [G.box(2.72, 2.78, .03, .03), '#fbf6ea', 0, 1.8, .07], [G.box(.86, .2, .2, .06), C.steel, 0, 3.34, .06, { f: 'metal' }], [G.box(.1, 3, .1, .03), C.woodDark, -1.1, 1.5, -.3, { rx: .16 }], [G.box(.1, 3, .1, .03), C.woodDark, 1.1, 1.5, -.3, { rx: .16 }]]);
    form.position.set(FX, Y - .1, -.5); form.rotation.y = .1;
    const TINT = ['#f3d995', '#c6deea', '#e6e0cf', '#cbe5d5'], ROW = ['Action: rent', 'Address: locker 12', 'Note: An\'s app', 'Content: $20'];
    const rows = ROW.map((t, i) => { const s = k.sign(t, 2.56, .58, { bg: TINT[i], fg: C.navy, size: .31 }); form.add(s); s.position.set(0, 2.83 - i * .67, .1); return s; });
    const pen = k.build([[G.cyl(.075, .075, 1.15, 8), C.yellow, 0, .78, 0], [G.cone(.075, .2, 8), '#f1d9b5', 0, .1, 0, { rx: Math.PI }], [G.cyl(.08, .08, .14, 8), C.pink, 0, 1.42, 0]]); form.add(pen);
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.position.set(-4.75, Y, .75); an.rotation.y = .75;
    // Bảng giá: đứng bên khách hay treo ở quầy là khác nhau hoàn toàn
    const HOME = { app: [-4.98, Y + 2.12, -1.3], quay: [QX, Y + 2.72, -1.05] };
    k.build([[G.box(.12, 2.1, .12, .03), C.woodDark, -4.98, Y + 1.05, -1.42], [G.box(.8, .1, .5, .04), C.woodDark, -4.98, Y + .05, -1.42], [G.box(.12, 3.3, .12, .03), C.steel, QX - 1.15, Y + 1.65, -1.2], [G.box(.12, 3.3, .12, .03), C.steel, QX + 1.15, Y + 1.65, -1.2], [G.box(2.5, .12, .16, .04), C.steel, QX, Y + 3.3, -1.2]]);
    const board = k.build([[G.box(1.42, 1.14, .1, .06), C.navy, 0, 0, 0]]), face = k.sign('', 1.3, 1.02, { bg: '#fff6df', fg: C.navy }); board.add(face); face.position.z = .06;
    // Quầy, người trực, ống đựng tiền
    const desk = k.build([[G.box(2.5, .95, .85, .08), C.white, 0, .475, 0], [G.box(2.7, .1, 1.05, .04), C.mint, 0, 1, 0]]); desk.position.set(QX, Y, .15);
    const none = k.sign('no price\nlist yet', 1.5, .9, { bg: 'none', fg: C.steel }); none.position.set(...HOME.quay);
    const staff = k.person(C.blue, { hat: 'cap', hatColor: C.mint }); staff.position.set(QX - .1, Y + .42, -.62);
    const TX = QX + .95, TY = Y + 1.08, TZ = .15, coins = k.many(G.cyl(.21, .21, .1), N, { color: C.yellow });
    const tube = k.mesh(G.cyl(.27, .27, 1.3), C.blue, { opacity: .24, rough: .05 }), mark = k.sign('$20', .56, .3, { bg: C.navy, fg: '#ffffff' }); mark.position.set(TX + .5, TY + 1.12, TZ + .1); tube.position.set(TX, TY + .65, TZ);
    k.build([[G.torus(.27, .03), C.mint, TX, TY + 1.12, TZ, { rx: Math.PI / 2 }], [G.cyl(.32, .34, .08), C.steel, TX, TY + .02, TZ]]);
    // Dãy tủ, ngăn 12 ở giữa mở được
    const parts = [[G.box(2.36, 2.9, .7, .07), C.steel, 0, 1.45, 0], [G.box(.66, .84, .1, .02), C.dark, 0, 1.45, .305], [G.box(.42, .4, .03, .015), C.orange, 0, 1.25, .35]];
    for (let i = 0; i < 9; i++) if (i !== 4) { const x = (i % 3 - 1) * .75, y = .53 + (i / 3 | 0) * .92; parts.push([G.box(.68, .84, .07, .03), '#a9cdbb', x, y, .36], [G.box(.3, .04, .02, .008), C.steel, x, y + .26, .4], [G.sph(.04, 8), C.navy, x + .24, y, .41]); }
    const wall = k.build(parts); wall.position.set(4.55, Y, -.55); wall.rotation.y = -.22;
    const door = k.build([[G.box(.68, .84, .07, .03), C.yellow, .34, 0, 0], [G.sph(.045, 8), C.navy, .58, 0, .05]]), num = k.sign('12', .5, .42, { bg: 'none', fg: C.navy }); wall.add(door); door.position.set(-.34, 1.45, .37); door.add(num); num.position.set(.3, .1, .045);
    // Phiếu đi, trả lời về
    const slip = k.sign('', 1.5, .88, { bg: C.yellow, fg: C.navy }), rep = k.sign('', 1.5, .88, { bg: C.mint, fg: '#ffffff' });
    const go = k.path([[FX + .5, 2.2, .3], [QX - .62, 1.86, .75]], { lift: 1.7 }), back = k.path([[QX - .62, 1.86, .75], [-3.35, .82, 1.45]], { lift: 2.3 }), pos = new THREE.Vector3();
    const fly = (o, p, ms) => { o.visible = true; return k.tween(ms, t => { p.at(t, pos); o.position.copy(pos); }); };

    let mode = 'app', paid = 0;
    k.explain(form, 'The slip', 'action, address, notes, content. The customer can write anything on it.', { y: 3.5 });
    k.explain(board, 'Price list', () => mode === 'app' ? 'inside the app, so in the customer\'s hands. They can change it anytime.' : 'posted at the counter. Customers can\'t reach it.', { y: .66 });
    k.explain(desk, 'Counter (server)', () => mode === 'app' ? 'charges whatever price the slip says.' : 'reads only the action and locker number, and looks up the price itself.', { y: .28, z: .5 });
    k.explain(wall, 'Lockers', 'what the customer really wants. Locker 12 opens only when the counter says so.', { y: 3 });
    k.explain(an, 'An', 'a customer. An holds the phone, so An can change anything in it.', { y: 1.2 });
    const stats = (p, bad) => { k.stat('p', p, bad ? 'bad' : ''); k.stat('real', '$20'); k.stat('got', paid ? paid * 2 + 'k' : '$0', paid === N ? 'good' : paid ? 'bad' : ''); };
    const price = (v, bad) => face.set('1 day\n' + v, bad ? C.red : '#fff6df', bad ? '#ffffff' : C.navy);
    const rest = () => { pen.position.set(1.62, .62, .3); pen.rotation.set(0, 0, -.12); };
    const reset = () => { paid = 0; rows[3].set(ROW[3], TINT[3]); price('$20'); rest(); k.state(board, null); board.position.set(...HOME[mode]); none.visible = mode === 'app'; for (let i = 0; i < N; i++) coins.hide(i); door.rotation.y = 0; slip.visible = rep.visible = false; stats('$20'); };
    const pay = async n => { await Promise.all(Array.from({ length: n }, (_, i) => k.tween(700, t => coins.set(i, -4.3 + (TX + 4.3) * t, 1.4 + (TY + .12 + i * .105 - 1.4) * t + Math.sin(t * Math.PI) * 1.9, 1.1 + (TZ - 1.1) * t), k.ease.io, i * 95).then(() => { paid = i + 1; }))); };
    const send = cheat => k.run(async () => {
      reset(); const v = cheat ? '$2' : '$20', n = mode === 'app' && cheat ? 1 : N;
      k.note(cheat ? mode === 'app' ? 'The price list is on the phone, so An changes $20 to $2.' : 'The price list is at the counter now. An still writes $2 on the slip.' : 'An fills in a slip: rent locker 12, one day, $20.');
      await k.wait(350); if (cheat && mode === 'app') { price('$2', true); k.puff(board.position, { color: C.red, n: 10 }); await k.wait(750); }
      await k.tween(850, t => { pen.position.set(-.9 + t * 1.7, .78 + Math.sin(t * 34) * .05, .16); pen.rotation.set(.35, 0, -.45); }, k.ease.lin);
      if (cheat) rows[3].set('Content: $2', C.red, '#ffffff'); stats(v, cheat); rest(); await k.wait(300);
      slip.set('Rent locker 12\n' + v, cheat ? C.red : C.yellow, cheat ? '#ffffff' : C.navy); k.note('The app sends the slip over the network to the counter.'); await fly(slip, go, 1100); await k.wait(200);
      if (mode === 'app') k.note(cheat ? 'The counter reads the price on the slip and just believes it.' : 'The counter reads the slip, sees $20 and charges $20.', cheat ? 'bad' : '');
      else { k.note('The counter ignores the customer\'s price and checks its list: $20.', 'good'); k.state(board, 'good'); k.puff([QX, Y + 2.7, -.8], { color: C.mint, n: 12 }); await k.wait(800); }
      await k.wait(300); await pay(n); stats(v, cheat); slip.visible = false;
      k.move(door, { ry: -1.9 }, 600); k.stage.shadowFrames = 2; rep.set('201 Rented\ncharged ' + n * 2 + 'k', C.mint, '#ffffff'); await fly(rep, back, 1200); k.state(board, null);
      if (n < N) k.note('The locker opens, but the company got only $2 instead of $20.', 'bad'); else k.note(cheat ? 'Whatever An writes, the company still charges exactly $20.' : 'One slip out, one reply back. Locker 12 opens.', 'good');
    });
    const setMode = m => { const from = HOME[mode]; mode = m; k.run(async () => { reset(); board.position.set(...from); await k.hop(board, { x: HOME[m][0], y: HOME[m][1], z: HOME[m][2] }, 1, 800); }); };
    reset();

    return {
      fit: { center: [.02, 1.78, 0], box: [11.3, 3.7, 4.2], az: .1, pol: 1.14, tall: { box: [11.4, 3.6, 3.6], az: .06, pol: 1.1 } },
      stats: [['p', 'Slip price'], ['real', 'Real price'], ['got', 'Collected']],
      controls: [
        { type: 'seg', id: 'mode', options: [['app', 'Price in the app'], ['quay', 'Price at counter']], value: 'app' },
        { type: 'btn', id: 'cheat', label: 'Change price, send', main: true },
        { type: 'btn', id: 'fair', label: 'Send real price' },
      ],
      hello: 'The price sits inside the app. Press “Change price, send” to see what the company collects.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'app' ? 'The price list is in the app, so it\'s in the customer\'s hands.' : 'Price list moved to the counter. Press “Change price, send” again.'); } if (id === 'cheat') send(true); if (id === 'fair') send(false); },
      tick(dt, t) { an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; staff.children[0].position.y = Math.abs(Math.sin(t * 1.8 + 1)) * .02; },
    };
  },
};
