export default {
  real: 'A door with two locks',
  map: [['Lock one: something An remembers', 'Password'], ['Lock two: 6 digits, new every 30 seconds', 'TOTP (RFC 6238)'], ['A fake door set up by the roadside', 'A phishing page, built to trick you'], ['A key in the phone that fits one door', 'Passkey (WebAuthn), tied to the domain']],
  plain: 'A thief who knows your password still lacks the second thing you\'re holding. But if a fake door gets you to read out the numbers, they\'re gone. A key in your phone fits only the real door and won\'t turn in a fake one.',
  kid: ['The fake door looks just the same, so how can the key tell?',
    ['It ignores paint. It only fits the lock on the real door and won\'t move at a strange one.', '“So if I get tricked, my key doesn\'t!”'],
    ['A passkey is bound to the exact domain, so a phishing page can\'t get any signature.', '“What\'s fishing got to do with it?” Correct, but Na only needs this: each key fits its own lock.'],
    ['Because the phone photographs the door, checks every line and tells you if it differs.', '“What if the thief paints it exactly the same?” Any look can be copied. So the key checks the door\'s address, not its looks.']],
  gaps: [
    ['The code changes every 30 seconds, so how does the thief still get in?', 'You read the code to the fake door, and the thief runs to the real door and types it while it still works.', 'Pick “Add 6-digit code”, then press “Meet fake page”.'],
    ['If I lose my phone, is the key gone?', 'Usually a locked spare copy is kept, so a new phone can get it back. Even safer: make two keys ahead and keep them in two places.'],
    ['What if a thief gets hold of my phone?', 'The phone still asks for your fingerprint, face or unlock code before it hands over the key.', 'Pick “Passkey”, press “Meet fake page” and watch the key stay still at the fake door.'],
  ],
  when: ['Admin and staff accounts: required, no skipping', 'Customers with money in a wallet or valuables stored', 'Before sensitive actions: changing email, withdrawing money, adding a device'],
  cost: ['You need a way to recover, and it\'s often the weakest spot', 'The extra step means some customers give up at login', 'Running passkeys alongside the old way for a long time'],
  numbers: [['TOTP codes change every', '30 seconds'], ['A 6-digit code has', '1 million possibilities'], ['With passkeys, the server keeps only', 'the public key']],
  say: 'People reuse passwords, so sooner or later they leak. TOTP stops a leaked password, but a fake page can still get the code. A passkey signs for the domain, so a fake page gets nothing, and the server keeps only the public key. In return, recovery must be very tight, because attackers move there.',
  deep: [
    ['Why can a fake page fool TOTP but not a passkey?', 'A TOTP code is something a person can read out, so a fake page in the middle just passes it on while it\'s valid. With a passkey, the browser adds the current origin to what gets signed and only uses the key with the right RP ID. A fake page has no matching key, so there\'s nothing to pass on.'],
    ['What must the server check on a passkey login?', 'The challenge is the one just issued and unused, origin and RP ID match, the user verification flag is set if the passkey counts as both factors, then the signature against the stored public key. The common misses are not comparing the origin or letting a challenge be reused.'],
    ['With passkeys on, what\'s still open?', 'The fallback: a fake page talks the customer into the old login, or a thief takes over the SIM when “forgot password” only needs a text. Recovery must be as strict as login, notify the owner and delay sensitive actions for a while. A passkey also can\'t help if the session is stolen after login.'],
  ],
  quiz: [
    { q: 'Another site leaked its passwords, and many customers reused them at Little Lockers. What stops it?', a: ['Make everyone change monthly', 'Ask for a 6-digit code at login', 'Hide emails on profile pages'], ok: 1, why: 'The thief has the password but no code, so they\'re stuck. With monthly changes people just add a number, and it still works within that month. Hiding emails does nothing because the leaked list already has them.' },
    { q: 'An employee types their password and TOTP code into a fake page. What most likely happens?', a: ['The code expires before it\'s used', 'The server spots the fake source', 'The thief relays it and gets in'], ok: 2, why: 'The fake page forwards it to the real one within seconds, so the code is still valid. The server just sees the right password and code, not who typed them. Stopping this needs a passkey or security key.' },
    { q: 'A customer has a passkey, but “forgot password” only needs a texted code. Where will a thief go?', a: ['Take over the SIM and use recovery', 'Dig the private key out of the server', 'Build a fake page to get the passkey'], ok: 0, why: 'If the front door is solid, they use the back. The server has only the public key, so there\'s nothing to dig out. A fake page has the wrong domain, so the passkey won\'t sign. Recovery must be as tight as login.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, AZ = .2, RX = 2.2, FX = -2.3, DZ = -.55;
    k.platform(9.2, 5, '#e3e6d6', Y);
    // Mặt tiền giống hệt nhau. Cửa thật là cả căn nhà, cửa giả chỉ là tấm phông có cây chống
    const face = [[G.box(.9, 2.3, .2, .04), C.white, -1.1, 1.15, 0], [G.box(.9, 2.3, .2, .04), C.white, 1.1, 1.15, 0], [G.box(1.4, .36, .2, .04), C.white, 0, 2.12, 0], [G.box(3.4, .2, .5, .05), C.mint, 0, 2.38, .04], [G.box(.09, 1.96, .26, .02), C.navy, -.69, .98, 0], [G.box(.09, 1.96, .26, .02), C.navy, .69, .98, 0], [G.box(1.46, .09, .26, .02), C.navy, 0, 1.96, 0]];
    const house = [[G.box(.18, 2.3, 1.6, .04), C.white, -1.46, 1.15, -.86], [G.box(.18, 2.3, 1.6, .04), C.white, 1.46, 1.15, -.86], [G.box(3.4, .16, 2, .05), C.mint, 0, 2.4, -.8], [G.box(2.9, 2.2, .1, .03), C.navy, 0, 1.1, -1.6], [G.box(2.7, .06, 1.5, .02), C.wood, 0, .03, -.8]];
    for (let i = 0; i < 6; i++) house.push([G.box(.4, .52, .06, .03), i % 2 ? C.sky : C.yellow, -.44 + (i % 3) * .44, .5 + (i / 3 | 0) * .6, -1.52, { f: 'glow' }]);
    const props = [[G.box(1.34, 1.94, .04, .01), '#26332f', 0, .97, -.06], ...[-1.3, 1.44].flatMap(x => [[G.box(.1, 2.35, .1, .02), C.woodDark, x, .98, -.72, { rx: .6 }], [G.box(.12, .08, 1.5, .02), C.woodDark, x, .05, -.72], [G.box(.36, .2, .3, .08), C.wood, x, .18, -1.36]])];
    const leafGeo = () => [[G.box(1.26, 1.88, .09, .03), C.wood, .63, .96, 0], [G.box(.96, .62, .03, .02), C.woodDark, .63, 1.42, .05], [G.box(.96, .72, .03, .02), C.woodDark, .63, .55, .05], [G.sph(.055, 10), C.yellow, 1.12, .96, .1]];
    const mats = Object.fromEntries([['idle', C.blue], ['good', C.mint], ['bad', C.red]].map(([n, c]) => [n, new THREE.MeshStandardMaterial({ color: c, roughness: .45 })]));
    // Hai ổ khóa cạnh cửa: khóa một nhận mật khẩu, khóa hai nhận mã. Ổ passkey: cửa thật lỗ tròn, cửa giả lỗ tam giác
    const site = (x, ry, extra, title, tri) => {
      const g = k.build([...face, ...extra]), leaf = k.build(leafGeo, 'mfa-canh-cua'), name = k.sign(title, 1.7, .46, { bg: C.navy, fg: C.white }), c = tri ? C.orange : C.mint;
      const hole = k.build([[G.cyl(.34, .34, .1, 32), C.navy, 0, 0, 0, { rx: Math.PI / 2 }], [G.torus(.28, .045), c, 0, 0, .06, { f: 'glow' }], [G.cyl(.16, .16, .04, tri ? 3 : 28), c, 0, 0, .06, { rx: Math.PI / 2, f: 'glow' }]]);
      const locks = [0, 1].map(() => { const body = k.mesh(G.box(.5, .42, .18, .07)), bow = k.build([[G.torus(.15, .042, Math.PI), C.gray, 0, .2, 0, { f: 'metal' }]]), t = k.sign('', .42, .24, { bg: 'none', fg: C.white }), l = k.group(body, bow, t); l.traverse(m => { m.castShadow = false; }); t.position.set(0, -.01, .1); l.position.set(1.08, 0, .2); g.add(l); return { g: l, bow, t, body }; });
      g.add(leaf, name, hole); leaf.position.x = -.63; name.position.set(0, 2.72, .3); hole.position.set(1.08, 1.2, .16); g.position.set(x, Y, DZ); g.rotation.y = ry; return { g, leaf, hole, locks };
    };
    const real = site(RX, 0, house, 'Little Lockers'), sham = site(FX, -.22, props, 'Littie Lockers', true), L = real.locks, leaf = real.leaf;
    const HOLE = [real, sham].map(q => { q.g.updateWorldMatrix(true, true); return q.hole.getWorldPosition(new THREE.Vector3()); });
    // Người
    const an = k.person(C.pink, { hair: '#4b2f2a' }), bad = k.person(C.dark, { hat: 'cap', hatColor: C.dark });
    bad.add(k.build([[G.cyl(.218, .218, .1, 20), '#20282a', 0, .88, 0], [G.sph(.034, 8), '#ffffff', -.075, .885, .205], [G.sph(.034, 8), '#ffffff', .075, .885, .205]]));
    const phone = k.build([[G.box(.62, 1.02, .08, .07), C.dark, 0, 0, 0], [G.box(.54, .9, .02, .04), C.white, 0, 0, .04, { f: 'glow' }]]), scr = k.sign('', .5, .6, { bg: 'none', fg: C.navy }), left = k.mesh(G.box(.42, .06, .02, .01), C.mint, { emissive: C.mint, glow: .4 }); phone.add(scr, left); scr.position.set(0, .06, .06); left.position.set(0, -.32, .06);
    const key = k.build([[G.torus(.2, .065), C.yellow, 0, .42, 0], [G.cyl(.06, .06, .7, 12), C.yellow, 0, -.08, 0], [G.cyl(.14, .14, .14, 20), C.yellow, 0, -.45, 0]]);
    // Giấy tờ bám theo người cầm
    const card = (w, h, x, y) => { const s = k.sign('', w, h); s.rotation.y = AZ; return { s, x, y, who: null }; };
    const pw = card(1, .42, -.72, .8), pw2 = card(1, .42, -.72, .95), code = card(1, .42, -.72, .45), hand = { s: phone, x: .62, y: .85, who: an }, held = [pw, pw2, code, hand]; phone.rotation.y = AZ;
    const sit = h => { const p = h.who.position; h.s.position.set(p.x + h.x, p.y + h.y, p.z + .3); };
    const hold = (h, who, t, bg) => { h.who = who; h.s.visible = !!who; if (who) { h.s.set(t, bg); sit(h); } };
    const give = async (h, who, ms = 500) => { h.who = null; const a = h.s.position.clone(), b = new THREE.Vector3(who.position.x + h.x, who.position.y + h.y, who.position.z + .3); await k.tween(ms, t => { h.s.position.lerpVectors(a, b, t); h.s.position.y += Math.sin(t * Math.PI) * .5; }); h.who = who; };
    const walk = (o, x, z, ms = 600, ry = 0) => { let a; return k.tween(ms, t => { if (!a) { a = [o.position.x, o.position.z]; o.rotation.y = Math.atan2(x - a[0], z - a[1]); } o.position.set(a[0] + (x - a[0]) * t, Y + Math.abs(Math.sin(t * ms / 75)) * .07, a[1] + (z - a[1]) * t); if (t === 1) o.rotation.y = ry; }); };

    let mode = 'pw', digits = '482 913', clock = 0, still = false; const res = {};
    k.explain(real.g, 'Real door', () => mode === 'pw' ? 'opens for the right password, no matter who types it.' : mode === 'otp' ? 'asks for the password, then the 6-digit code now showing on the phone.' : 'accepts only the key registered for this very door.', { y: 3.2 });
    k.explain(sham.g, 'Fake door', 'a backdrop painted to look the same, put up to collect passwords and codes.', { y: 3.2 });
    k.explain(an, 'An', 'you can\'t tell the two doors apart by looking.', { y: 1.3 });
    k.explain(bad, 'Thief', 'hides behind the fake door, waiting for people to read out their secrets.', { y: 1.3 });
    k.tap(phone, () => k.note('Phone: ' + (mode === 'pw' ? 'only used for browsing so far, no help with logging in yet.' : mode === 'otp' ? 'works out a new code every 30 seconds by itself, no network needed.' : 'holds the key and hands it over only for the right door address and fingerprint.')));
    const stats = () => { for (const s of ['leak', 'fake']) { const v = res[mode + s]; k.stat(s, v ? v === 'in' ? 'got in' : 'blocked' : 'not tried', v ? v === 'in' ? 'bad' : 'good' : ''); } };
    const done = (s, v) => { res[mode + s] = v; stats(); };
    const setLock = (l, open, c) => { l.g.position.x = 1.08; l.bow.position.y = open ? .1 : 0; l.bow.rotation.y = open ? .7 : 0; l.body.material = mats[c || (open ? 'good' : 'idle')]; };
    const reset = () => {
      still = false; const two = mode === 'otp', pk = mode === 'key'; real.hole.visible = sham.hole.visible = pk; leaf.rotation.y = 0;
      for (const q of [real, sham]) q.locks.forEach((l, i) => { l.g.visible = !pk && (!i || two); l.g.position.y = two ? i ? .78 : 1.5 : 1.15; l.t.set(i ? '6 digits' : '••••'); setLock(l, false); });
      an.position.set(-.55, Y, 1.75); bad.position.set(0, Y, -1.35); an.rotation.y = 0; bad.rotation.y = .4; hold(pw, !pk && an, 'Password', C.yellow); hold(pw2); hold(code);
      key.visible = pk; key.rotation.set(0, 0, 0); keyHome(); left.visible = two; scr.set(two ? 'Code\n' + digits.replace(' ', '\n') : pk ? 'Lockers\nkey' : 'Little Lockers'); stats();
    };
    const keyHome = () => key.position.set(an.position.x + 1.35, Y + .88, an.position.z + .3);
    const walkIn = async () => { await k.move(leaf, { ry: -1.75 }, 420, k.ease.out); await walk(bad, RX, DZ - .75, 520, 0); };
    const nope = async l => { setLock(l, false, 'bad'); await k.shake(l.g, 480, .06); };
    const open1 = async () => { await give(pw2, { position: new THREE.Vector3(RX + 1.8, Y + .55, DZ + .2) }, 320); pw2.s.visible = false; setLock(L[0], true); await k.wait(260); };
    const leak = () => k.run(async () => {
      reset(); still = true; k.note('Another site leaked its database, including a password An often uses.'); hold(pw2, { position: new THREE.Vector3(-3.6, 2, .9) }, 'Password', C.orange); await k.wait(500); await give(pw2, bad, 800); await k.wait(300);
      await walk(bad, RX, .75, 900, Math.PI);
      if (mode === 'key') { await give(pw2, { position: new THREE.Vector3(RX + 1.8, Y + .4, DZ + .2) }, 320); k.shake(pw2.s, 500, .08); k.note('This door has nowhere to type a password. The paper is useless.', 'good'); await k.wait(700); pw2.s.visible = false; done('leak', 'no'); await walk(bad, 3.9, 1.75, 500); k.note('With no password, there\'s nothing left to leak.', 'good'); return; }
      await open1();
      if (mode === 'pw') { k.note('Right password, door opens. The door can\'t tell who it is.', 'bad'); await walkIn(); done('leak', 'in'); k.note('Just one lock: leak the password and you lose the house.', 'bad'); return; }
      k.note('Lock one opens. Lock two wants the 6-digit code that\'s on An\'s phone.'); await k.wait(700); await nope(L[1]); done('leak', 'no'); k.note('No code, so the thief stays out, even with the right password.', 'good'); await walk(bad, 3.9, 1.75, 500);
    });
    const fake = () => k.run(async () => {
      reset(); still = true; k.note('An taps a wrong link and arrives at an identical door.');
      if (mode === 'key') k.tween(850, keyHome); await walk(an, FX - .35, 1, 850, Math.PI);
      if (mode === 'key') {
        // Chìa ngả đầu tròn vào ổ, xoay quanh trục của chính nó (ry)
        const at = (h, gap, ms) => k.move(key, { x: h.x, y: h.y + .32, z: h.z + .48 + gap, rx: .9 }, ms); k.note('An puts the key into the fake door\'s lock.'); await at(HOLE[1], .12, 560);
        await k.tween(800, t => { key.rotation.y = Math.sin(t * 38) * .3 * (1 - t); }, k.ease.lin); k.note('Strange lock: the key won\'t turn. Nothing reaches the thief.', 'good'); done('fake', 'no'); await k.wait(1000);
        k.note('At the real door, the key fits right away.'); walk(an, RX - .45, 1, 1000, Math.PI); await at(HOLE[0], 0, 1000);
        await k.tween(420, t => { key.rotation.y = 1.5 * t; }); k.puff(HOLE[0], { n: 8, color: C.mint }); await k.move(leaf, { ry: -1.75 }, 420, k.ease.out); k.note('An was fooled, the key wasn\'t: it only fits the door with the right name.', 'good'); return;
      }
      k.note(mode === 'pw' ? 'The fake door asks for the password, and An types it in.' : 'The fake door asks for the password, then the 6-digit code. An types both.', 'bad'); await walk(bad, .05, -.1, 400, .2); hold(pw2, an, 'Password', C.orange); if (mode === 'otp') { hold(code, an, 'Code ' + digits, C.sky); give(code, bad, 950); } await give(pw2, bad, 850); await k.wait(350);
      k.note(mode === 'pw' ? 'The thief takes the password to the real door.' : 'The code works for 20 more seconds. The thief rushes to the real door.'); await walk(bad, RX, .75, 800, Math.PI); await open1();
      if (mode === 'otp') { await give(code, { position: new THREE.Vector3(RX + 1.8, Y + .3, DZ + .2) }, 320); code.s.visible = false; setLock(L[1], true); await k.wait(260); }
      await walkIn(); done('fake', 'in'); k.note(mode === 'pw' ? 'A password you can read out is one a fake page can take.' : 'Both locks open. A code you can read out, a fake page can take too.', 'bad');
    });
    const setMode = m => { mode = m; k.run(async () => reset()); };
    setMode('pw');

    return {
      fit: { center: [0, 1.45, -.2], box: [8.6, 3.4, 4], az: AZ, pol: 1.13, tall: { box: [8.6, 3.2, 3.4], pol: 1.05 } },
      stats: [['leak', 'Leak password'], ['fake', 'Meet fake page']],
      controls: [
        { type: 'seg', id: 'mode', options: [['pw', 'Password'], ['otp', 'Add 6-digit code'], ['key', 'Passkey']], value: 'pw' },
        { type: 'btn', id: 'leak', label: 'Leak password', main: true },
        { type: 'btn', id: 'fake', label: 'Meet fake page' },
      ],
      hello: 'The door has one lock. Press “Leak password” and see what happens.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note({ pw: 'One lock: the password is all it takes.', otp: 'Lock two added: a 6-digit code on the phone. Try both buttons again.', key: 'No password now, just the key in the phone. Try both buttons again.' }[v]); } if (id === 'leak') leak(); if (id === 'fake') fake(); },
      tick(dt, t) {
        for (let i = 0; i < held.length; i++) if (held[i].who) sit(held[i]);
        if (mode === 'otp' && !still) { clock += dt; if (clock > 6) { clock = 0; digits = String(100 + Math.random() * 900 | 0) + ' ' + String(100 + Math.random() * 900 | 0); scr.set('Code\n' + digits.replace(' ', '\n')); } left.scale.x = 1 - clock / 6; }
      },
    };
  },
};
