// Tấm vé trong suốt có con dấu ở ga tàu: nơi soát vé tự xem dấu, không gọi về quầy.
export default {
  real: 'A ticket with a seal',
  map: [['Words written on the ticket', 'Claims: sub, role, exp'], ['A seal stamped over every letter', 'Digital signature'], ['The sample seal at the checker\'s desk', 'The issuer\'s public key'], ['A see-through ticket', 'Payload in base64url, anyone can read it']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Your ticket has your name and end time written on it, with a seal stamped on top. The ticket checker looks at the seal and knows it\'s real, without asking the desk. If anyone changes a letter, the seal won\'t match.',
  kid: ['If I find your ticket, can I get in with it?',
    ['Yes, the checker looks at the seal, not your face. So a ticket lasts only minutes.', '“So I have to look after my ticket!” Yes, and the shorter it lasts, the less you have to worry.'],
    ['Yes, a JWT is a bearer token, so whoever holds it can use it until its exp passes.', '“Is a bear token from a bear?” Correct, but hard going. “Whoever holds the ticket gets in” is enough.'],
    ['No, you can\'t, because the seal can tell by itself who the ticket truly belongs to.', '“Does the seal have eyes?” No. It only says the ticket wasn\'t changed, not who\'s holding it.']],
  gaps: [
    ['What if I change the words on the ticket?', 'The seal is stamped to fit those exact letters. New words with the old seal don\'t match, and the checker says no right away.', 'Pick “Sealed ticket”, then press “Edit ticket”.'],
    ['Can I write a secret on the ticket?', 'Don\'t. The ticket is see-through, so whoever holds it can read it. The seal stops changes, not reading.', 'Press “Show real ticket”, then watch the passer-by.'],
    ['Once a ticket is given out, how do you take it back?', 'That\'s hard, because the checker never asks the desk. So a ticket only lasts a few minutes, then you ask for a new one.', 'Press “Desk takes it back”.'],
  ],
  when: ['Many services all need to know who\'s calling', 'Short-lived OAuth access tokens, OIDC ID tokens', 'Tickets are issued in one place and checked in another'],
  cost: ['Hard to revoke: a ticket lives right up to its expiry', 'Bigger than a session ID, and sent with every request', 'You have to rotate signing keys and publish the new ones'],
  numbers: [['Usual ticket lifetime', '5 to 15 minutes'], ['Besides the signature, also check', 'iss, aud, exp'], ['Standards to read', 'RFC 7519, 8725']],
  say: 'A JWT carries the identity and is signed, so each service checks it with the public key and asks no central place. The price is that an issued token is hard to revoke, so I give it 5 to 15 minutes, plus a refresh token. When verifying, I pin the algorithm and check iss, aud and exp.',
  deep: [
    ['Why pin the algorithm when verifying?', 'The alg field sits inside the token, so whoever hands it over wrote it. Trust it and a token can claim it needs no signature, or make you use the public key as a secret key. So fix the algorithm up front and refuse anything else. If many places verify, don\'t use a shared key like HS256, because anyone who can verify can also sign.'],
    ['What if you have to lock an account right now?', 'The signature is still valid, so you need somewhere extra to ask: a denylist by jti, or a version number per user. Asking loses some of the benefit of self-checking, so usually only sensitive doors ask, and elsewhere you accept a few minutes of delay.'],
    ['On the web, do you keep the JWT in localStorage or a cookie?', 'In localStorage, a rogue script on the page can read it and take it away. It can\'t read an HttpOnly cookie, but cookies are sent automatically, so you must block CSRF. I lean to the cookie, or keep the token on a backend server (BFF). With XSS, you get hurt either way.'],
  ],
  quiz: [
    { q: 'An employee leaves at 9:00, and their JWT expires at 9:15. What happens in those 15 minutes?', a: ['The ticket still gets in, unless there\'s a denylist', 'The ticket dies at once, since the account is locked', 'The ticket is in date, but the signature will fail'], ok: 0, why: 'The checker only looks at the signature and expiry and never asks the desk, so it doesn\'t know the account is locked. The signature is still valid because nobody changed the ticket. To cut it off at once you need a denylist.' },
    { q: 'A token issued for the reporting service can also call the payment service. Which check is missing?', a: ['Check exp, to see if it\'s still in date', 'Check aud, to see who the token is for', 'Check iat, to see when it was issued'], ok: 1, why: 'The token is real, in date and from the right issuer, but it says it\'s meant for somewhere else. Without checking aud, a ticket for one door opens another. exp and iat are only about time.' },
    { q: 'The delivery service needs the customer\'s national ID number. The JWT passes through many places. What do you do?', a: ['Write it in the token, since it\'s signed', 'Encode it in base64, then put it in', 'Put only a customer ID, let them look up'], ok: 2, why: 'A signature stops changes but hides nothing, and anyone can reverse base64. Tokens often linger in logs and browsers, so put in only an ID and look up the rest where permissions are checked. To truly hide it, you must encrypt the token (JWE).' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, P = Math.PI, SEAL = C.purple;
    k.platform(11.5, 5.2, '#d5d8d6', Y);
    k.build([[G.box(9.4, .04, 1.1, .02), '#ebe3cf', .6, Y + .01, .75], ...Array.from({ length: 12 }, (_, i) => [G.box(.5, .05, .12, .02), C.yellow, -5.1 + i * .93, Y + .01, 2.35])]); // sân ga
    // Quầy phát vé và máy ép dấu
    const booth = k.build([[G.box(2, 1, .9, .08), C.white, 0, .5, 0], [G.box(2.2, .1, 1.05, .04), C.wood, 0, 1.04, 0], [G.box(.1, 1.5, .1, .03), C.wood, -.95, 1.8, -.4], [G.box(.1, 1.5, .1, .03), C.wood, .95, 1.8, -.4], [G.box(2.3, .16, 1.3, .06), C.blue, 0, 2.6, 0],
      [G.box(.62, .1, .55, .03), C.dark, .5, 1.14, .1], [G.box(.1, .85, .1, .02), C.steel, .5, 1.5, -.12], [G.box(.12, .1, .4, .02), C.steel, .5, 1.88, .04], [G.box(1.6, .5, .04, .02), C.sky, 0, .5, .45]]);
    booth.position.set(-4.55, Y, -1.15);
    const press = k.build([[G.cyl(.05, .05, .34, 10), C.steel, 0, .2, 0], [G.cyl(.21, .21, .12, 20), SEAL, 0, 0, 0]]); booth.add(press); press.position.set(.5, 1.58, .14);
    const bs = k.sign('Ticket desk', 1.4, .42, { bg: 'none', size: .28 }); booth.add(bs); bs.position.set(0, .5, .48);
    const seller = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); seller.position.set(-4.95, Y + .35, -1.85); seller.scale.setScalar(1.1);
    // Nơi soát vé: bác soát vé, kính lúp, mẫu dấu
    const guard = k.person(C.blue, { hat: 'cap', hatColor: C.navy }); guard.scale.setScalar(1.25); guard.position.set(3.3, Y, .2); guard.rotation.y = -.5;
    const desk = k.build([[G.box(1.35, .8, .5, .06), C.wood, 0, .4, 0], [G.box(1.45, .08, .6, .03), C.woodDark, 0, .82, 0], [G.box(1.15, .62, .04, .02), C.paper, 0, .42, .26], [G.cyl(.2, .2, .05, 24), SEAL, 0, .42, .29, { rx: P / 2 }], [G.torus(.12, .02), C.white, 0, .42, .32], [G.box(.11, .06, .04, .01), C.white, 0, .42, .31]]);
    desk.position.set(3.2, Y, 1.35);
    const lens = k.build([[G.torus(.42, .06), C.dark], [G.cyl(.4, .4, .02, 28), C.white, 0, 0, 0, { rx: P / 2, f: 'glass' }], [G.box(.1, .55, .1, .03), C.woodDark, .42, -.5, 0, { rz: .7 }]]);
    const lamp = k.mesh(G.sph(.17, 16), C.gray, { emissive: C.gray, glow: .3 }); lamp.castShadow = false; lamp.position.set(3.78, Y + 1, 1.4);
    // Hai cánh cửa và đồng hồ ga
    const bank = k.build([[G.box(2.55, 2.3, .9, .06), C.white, 0, 1.15, 0], [G.box(.84, 1.7, .04, .02), C.dark, -.75, 1, .45], [G.box(.4, .34, .16, .03), C.wood, -.75, .36, .5], [G.box(1.3, 1.95, .04, .02), C.dark, .45, 1.08, .45], ...[0, 1, 2, 3, 4, 5].map(i => [G.box(.32, .3, .16, .03), [C.wood, C.yellow, C.sky][i % 3], .1 + (i % 3) * .36, .3 + (i / 3 | 0) * .34, .5])]);
    bank.position.set(4.4, Y, -1.4);
    const door = (w, h, c, x, t) => { const d = k.build([[G.box(w, h, .07, .03), c, w / 2, h / 2, 0], [G.box(.06, .28, .1, .02), C.white, w - .13, h * .45, .05]]), s = k.sign(t, w * .95, .5, { bg: 'none', size: .24 }); d.add(s); s.position.set(w / 2, h - .42, .045); bank.add(d); d.position.set(x, .13, .5); return d; };
    const mine = door(.86, 1.74, C.pink, -1.18, 'An\'s\nlocker'), vault = door(1.32, 1.98, C.orange, -.21, 'Manager\'s\nstoreroom');
    const clock = k.build([[G.box(.12, .3, .12, .03), C.steel, 0, 2.4, 0], [G.cyl(.5, .5, .16, 36), C.navy, 0, 3, 0, { rx: P / 2 }], [G.cyl(.43, .43, .02, 36), C.paper, 0, 3, .09, { rx: P / 2 }], ...[0, 1, 2, 3].map(i => [G.box(.04, .1, .02, .005), C.navy, Math.sin(i * P / 2) * .36, 3 + Math.cos(i * P / 2) * .36, .105, { rz: i * P / 2 }]), [G.box(.05, .24, .02, .005), C.navy, -.09, 3.05, .11, { rz: P / 3 }]]); bank.add(clock);
    const hand = k.build([[G.box(.035, .36, .02, .005), C.red, 0, .16, 0]]); clock.add(hand); hand.position.set(0, 3, .13);
    // An cầm tấm vé trong suốt giơ lên cao
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.scale.setScalar(1.15);
    const ticket = k.build([[G.box(3.5, 2.15, .07, .05), C.sky, 0, 0, 0, { f: 'glass' }], [G.box(3.56, .07, .11, .03), C.blue, 0, 1.07, 0], [G.box(3.56, .07, .11, .03), C.blue, 0, -1.07, 0], [G.box(.07, 2.2, .11, .03), C.blue, -1.75, 0, 0], [G.box(.07, 2.2, .11, .03), C.blue, 1.75, 0, 0], [G.box(.09, .5, .09, .03), C.woodDark, -1.2, -1.3, 0]]);
    const SEE = 'rgba(255,252,240,.62)', line = (y, w, x) => { const s = k.sign('', w, .58, { bg: SEE, size: .37 }); ticket.add(s); s.position.set(x, y, .07); return s; };
    const lName = line(.66, 3.2, 0), lRole = line(0, 3.2, 0), lExp = line(-.66, 2.3, -.45);
    lName.set('Name: An');
    const half = new THREE.CylinderGeometry(.42, .42, .1, 20, 1, false, 0, P), wax = (d) => { const g = k.build([[half, SEAL, 0, 0, 0, { rx: P / 2, rz: d > 0 ? 0 : P }], [G.box(.04, .84, .1, .01), SEAL, d * .02, 0, 0], [G.torus(.25, .03, P), C.white, 0, 0, .055, { rz: -d * P / 2 }], [G.box(.12, .12, .04, .01), C.white, d * .06, 0, .05]]); ticket.add(g); return g; }, wr = wax(1), wl = wax(-1);
    const pencil = k.build([[G.box(.13, .8, .13, .03), C.yellow, 0, .62, 0], [G.cone(.09, .22, 6), C.wood, 0, .12, 0, { rx: P }], [G.box(.14, .14, .14, .03), C.pink, 0, 1.06, 0]]); pencil.rotation.z = -.5;
    // Người đi ngang đọc được hết
    const passer = k.person(C.orange, { hair: '#6b4a3a' }); passer.scale.setScalar(1.1);
    const bubble = k.sign('“An, customer…”', 1.7, .5, { bg: C.dark, fg: '#fff', size: .26 });

    let mode = 'bare', broken = false, left = 15;
    k.explain(booth, 'Ticket desk', () => mode === 'seal' ? 'only this desk has the seal press (the private key).' : 'hands out plain tickets, with nothing to prove they\'re real.', { y: 2.85 });
    k.explain(ticket, 'The ticket', () => mode === 'seal' ? 'see-through, so anyone can read it. The seal only stops changes, it doesn\'t hide words.' : 'whoever holds it can read it, and change it without leaving a mark.', { y: 1.2 });
    k.explain(guard, 'Ticket checker', () => mode === 'seal' ? 'compares the seal with the sample on the desk, without asking the ticket desk.' : 'believes whatever the ticket says, since there\'s no seal to compare.', { y: 0, z: 2.35, x: -.1 });
    k.explain(desk, 'Sample seal', 'is the public key: good for checking a seal, never for stamping a new one.', { y: 1 }).show(false);
    k.explain(bank, 'Locker and storeroom', 'a customer can open their own locker, a manager can open the whole storeroom.', { y: 3.6 });
    k.explain(passer, 'Passer-by', 'can read everything on the ticket. So never write a secret on it.', { y: 0, z: 1.05 });

    const stats = () => { k.stat('call', '0', 'good'); k.stat('seal', mode === 'bare' ? 'none' : broken ? 'no match' : 'intact', mode === 'bare' || broken ? 'bad' : 'good'); k.stat('left', left > 0 ? left + ' min' : 'expired', left > 0 ? '' : 'bad'); };
    const light = c => { lamp.material.color.set(c); lamp.material.emissive.set(c); lamp.material.emissiveIntensity = c === C.gray ? .3 : .85; };
    const crack = on => { broken = on; wr.position.set(1.42 + (on ? .1 : 0), -.72 - (on ? .1 : 0), .1); wl.position.set(1.42 - (on ? .06 : 0), -.72, .1); wr.rotation.z = on ? -.28 : 0; wl.rotation.z = on ? .14 : 0; k.state(wr, on ? 'hot' : null); k.state(wl, on ? 'hot' : null); stats(); };
    const place = x => { ticket.position.set(x, 2.55, .6); an.position.set(x - 1.2, Y, .75); };
    const role = (t, bg = SEE, fg = C.navy) => lRole.set('Role: ' + t, bg, fg), exp = (t, bg = SEE, fg = C.navy) => lExp.set('Expires: ' + t, bg, fg);
    const reset = () => {
      left = 15; place(-1.15); an.rotation.y = .5; crack(false); wr.visible = wl.visible = mode === 'seal'; role('customer'); exp('10:15'); hand.rotation.z = 0; light(C.gray); pencil.visible = bubble.visible = false; press.position.y = 1.58;
      for (const d of [mine, vault]) { d.rotation.y = 0; k.state(d, null); } passer.position.set(-4.1, Y, 2); passer.rotation.y = 1.9; lens.position.set(2.45, 1.2, .95); lens.scale.setScalar(1);
    };
    const go = async (ms = 1100) => { const a = ticket.position.x; await k.tween(ms, t => place(a + (.75 - a) * t)); };
    const scan = async () => { await k.move(lens, { x: 2.17, y: 1.83, z: 1.05, s: 1.35 }, 420); await k.move(lens, { x: 1.9, y: 2.55 }, 380); await k.move(lens, { x: 2.17, y: 1.83 }, 380); };
    const verdict = async (ok, d, bad) => { light(ok ? C.mint : C.red); k.move(lens, { x: 2.45, y: 1.2, z: .95, s: 1 }, 400); if (ok) { if (bad) k.state(d, 'hot'); k.puff([4.4 + (d === mine ? -.75 : .45), 1.3, -.6], { color: bad ? C.red : C.mint, n: 12 }); await k.move(d, { ry: -1.9 }, 520, k.ease.out); } else await k.shake(ticket, 520, .07); };
    const write = async (y, fn) => { pencil.visible = true; const x = ticket.position.x; pencil.position.set(x - .7, 2.45 + y, .8); await k.tween(950, t => { pencil.position.x = x - .7 + t * 1.9 + Math.sin(t * 40) * .06; if (t > .5) fn(); }, k.ease.lin); pencil.visible = false; };

    const forge = () => k.run(async () => {
      reset(); k.note('An grabs a pencil and changes “customer” to “manager”.'); let done = false;
      await write(0, () => { if (!done) { done = true; role('manager', C.yellow); } });
      if (mode === 'seal') { crack(true); k.puff([.27, 1.85, .9], { color: [SEAL, C.white], n: 14 }); k.note('The seal fits each exact letter. Change the words and it no longer matches.'); await k.wait(1100); }
      await go(); await scan();
      if (mode === 'bare') { k.note('All the checker can do is read what\'s on the ticket…'); await k.wait(350); await verdict(true, vault, true); k.note('The ticket says “manager”, so it\'s believed. An gets the whole storeroom.', 'bad'); }
      else { await verdict(false); k.note('The seal doesn\'t match the words: refused at once, no need to ask the desk.', 'good'); }
    });
    const real = () => k.run(async () => {
      reset(); if (mode === 'seal') { k.note('The desk stamps a seal on the ticket, fitted to every letter.'); await k.tween(520, t => { press.position.y = 1.58 - Math.sin(t * P) * .28; }); k.puff([.27, 1.85, .9], { color: SEAL, n: 10 }); await k.wait(400); }
      k.note('An hands the real ticket to the checker.'); await go(); await scan(); await verdict(true, mine);
      if (mode === 'bare') { k.note('A real ticket gets through. But an edited one does too, and nobody can tell.', 'bad'); return; }
      k.note('Seal matches, still in date: An\'s locker opens, no call to the desk.', 'good'); await k.wait(1500);
      k.note('The seal stops changes but doesn\'t hide words: a passer-by can read it all.'); await k.move(passer, { x: -1.9 }, 900); passer.rotation.y = 2.5; bubble.visible = true; bubble.position.set(-1.9, 1.62, 2.1); k.pop(bubble);
    });
    const recall = () => k.run(async () => {
      reset(); k.note('10:00, the desk locks An\'s account. But the ticket is already in An\'s hand.'); await k.shake(seller, 700, .06); await k.wait(700);
      if (mode === 'bare') { k.note('With no seal, An just changes the end time too.', 'bad'); let d = false; await write(-.66, () => { if (!d) { d = true; exp('23:59', C.yellow); } }); await go(); await scan(); await verdict(true, mine, true); k.note('It now works for as long as An likes. The desk is helpless.', 'bad'); return; }
      await go(900); await scan(); await verdict(true, mine, true); k.note('The seal is still right, the time isn\'t up: the checker has no idea.', 'bad'); await k.wait(1500);
      await k.tween(1500, t => { hand.rotation.z = -t * P / 2; const l = Math.ceil(15 * (1 - t)); if (l !== left) { left = l; stats(); } mine.rotation.y = -1.9 * Math.max(0, 1 - t * 2.5); }, k.ease.lin); k.state(mine, null);
      exp('10:15', C.red, '#fff'); await verdict(false); k.note('Only at 10:15 does the ticket run out. That\'s why it lives just a few minutes.', 'good');
    });
    const setMode = m => { mode = m; k.state(press, m === 'seal' ? null : 'ghost'); k.state(desk, m === 'seal' ? null : 'dim'); k.run(async () => reset()); };
    setMode('bare');

    return {
      fit: { center: [0, 1.7, 0], box: [11, 3.9, 4.2], az: .08, pol: 1.13, tall: { center: [0, 1.15, 0], box: [11, 4.1, 3.4], az: .04, pol: 1.08 } },
      stats: [['call', 'Calls to desk'], ['seal', 'Seal'], ['left', 'Time left']],
      controls: [
        { type: 'seg', id: 'mode', options: [['bare', 'Unsealed ticket'], ['seal', 'Sealed ticket']], value: 'bare' },
        { type: 'btn', id: 'forge', label: 'Edit ticket', main: true },
        { type: 'btn', id: 'real', label: 'Show real ticket' },
        { type: 'btn', id: 'recall', label: 'Desk takes it back' },
      ],
      hello: 'An wants into the manager\'s storeroom. Press “Edit ticket” and see if it works.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'seal' ? 'This ticket has a seal fitted to every letter. Try editing it again.' : 'A plain ticket, with no way to tell if it\'s real.'); }
        if (id === 'forge') forge(); if (id === 'real') real(); if (id === 'recall') recall();
      },
      tick(dt, t) { an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; passer.children[0].position.y = Math.abs(Math.sin(t * 1.7 + 1)) * .03; },
    };
  },
};
