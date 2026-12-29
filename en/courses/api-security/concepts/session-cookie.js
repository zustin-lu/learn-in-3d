// Vòng tay ở công viên: hỏi mật khẩu một lần ở quầy, rồi cửa nào cũng chỉ dò mã trong sổ.
export default {
  real: 'A theme park wristband',
  map: [['A band printed with a hard code', 'A cookie holding the session ID'], ['The “who\'s inside” book', 'Session store (Redis, Postgres)'], ['The counter crosses out a line', 'Logout: delete the session on the server'], ['Cover the band, stick to safe paths', 'HttpOnly and Secure']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'At the park, I ask you once, then put on a band with a strange code. At each ride you just hold it up, and they find the code in the book and know it\'s you. When you leave I cross it out, and the band is junk.',
  kid: ['Why not just write my name on the band?',
    ['Because anyone can write your name on a band. A strange code can\'t be guessed.', '“So the code must be super strange!” Yes, the harder to guess the better.'],
    ['Because a session ID needs enough entropy so nobody can guess your session.', '“What\'s an entro-pea?” Correct, but all big names. Say “a very hard code to guess” and she gets it.'],
    ['Because your name is too long, it\'d crowd the band and the staff couldn\'t read it fast.', '“So a short name is okay?” A short name is even easier to fake. What matters is being hard to guess, not length.']],
  gaps: [
    ['What if a stranger gets the code on my band?', 'They get in as you, since doors check the code, not your face. So cover it, and if it shows, tell me to cross it out.', 'Pick “Band showing”, then press “Thief peeks”.'],
    ['After I go home, does the band still work?', 'No. Once I cross the code out of the book, every door says no, even with the band still on.', 'Pick “Band covered”, then press “Log out”.'],
    ['What if I leave and forget to tell you?', 'Then the code stays in the book. So each line has an end time and vanishes when it\'s up.'],
  ],
  when: ['Websites with login, used through a browser', 'Logout or account lock must take effect at once', 'All your doors can ask one session store'],
  cost: ['Every request costs one session lookup', 'If the session store dies, everyone is logged out', 'Browsers send cookies on their own, so mind CSRF'],
  numbers: [['Session ID unpredictability', '≥ 64 bits, so use 128'], ['Recommended cookie prefix', '__Host-'], ['Issue a new ID', 'after login']],
  say: 'After login I issue a new random session ID in an HttpOnly, Secure, SameSite cookie, while session data and expiry stay on the server. So logout or lockout takes effect at once. The cost: every request looks up the session store, which must be fast and have a backup.',
  deep: [
    ['With HttpOnly, is XSS no longer a worry?', 'No. Injected code can\'t read the cookie to take it away, but it still runs in the page and sends commands with the victim\'s session. HttpOnly only limits the damage. The real fix is still blocking XSS.'],
    ['Why change the session ID after login?', 'Keep the old ID and an attacker can plant one they know, then wait for the victim to log in (session fixation). So issue a new one at login and on gaining privileges, and destroy the old one on the server.'],
    ['A customer changes their password. What about old sessions?', 'End all their other sessions, so the store must be searchable by user ID, not only session ID. If each machine also caches sessions in RAM, ending them lags by exactly that cache time.'],
  ],
  quiz: [
    { q: 'A customer lost a phone and wants it logged out now. What do you do?', a: ['Send a delete-cookie command to the lost phone', 'Shorten cookie expiry for every customer', 'Delete that phone\'s session from the store'], ok: 2, why: 'Every door checks the store, so with the line gone the band is useless. A lost phone that never calls gets no command, and a shorter expiry annoys everyone and still isn\'t instant.' },
    { q: 'The session cookie is __Host-sid. A blog on a subdomain is hijacked. What can the blog do to the cookie?', a: ['The blog can\'t receive it or overwrite it', 'The blog can read it, if it uses HTTPS', 'The blog can\'t read it but can overwrite it'], ok: 0, why: '__Host- requires Secure, Path=/ and no Domain, so the cookie belongs to exactly one host. With ordinary cookies, a subdomain can set a same-named one for the parent. The blog is still same-site, so you still need CSRF protection.' },
    { q: 'After adding a second server behind a load balancer, customers keep being asked to log in. Why?', a: ['The load balancer deletes the cookie', 'Sessions live in each machine\'s own RAM', 'The session ID is too long and gets cut'], ok: 1, why: 'The other machine has no line for that customer in its own book, so treats them as logged out. A shared store fixes it. A load balancer doesn\'t delete cookies, and a few dozen characters aren\'t cut.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, P = Math.PI, INK = '#4c4a5c', CODE = 'x7Qf…92', DOTS = '● ● ●';
    k.platform(11.5, 5.4, '#c9d9b4', Y);
    k.build([[G.box(10.6, .04, 1.15, .02), '#ead9b8', 0, Y + .01, 1.15]]); // lối đi
    // Quầy và cuốn sổ ai đang ở trong
    const booth = k.build([[G.box(2.5, .95, .8, .08), C.white, 0, .47, .1], [G.box(2.7, .1, .95, .04), C.wood, 0, .98, .1], [G.box(.12, 2.6, .12, .03), C.wood, -1.2, 1.3, -.35], [G.box(.12, 2.6, .12, .03), C.wood, 1.2, 1.3, -.35], ...Array.from({ length: 7 }, (_, i) => [G.box(.4, .07, 1.25, .02), i % 2 ? C.white : C.mint, -1.2 + i * .4, 2.68, .05, { rx: .2 }])]);
    booth.position.set(-4.15, Y, -1.2);
    const page = k.sign('', 2.2, 1.2, { bg: C.paper, size: .37 }); booth.add(page); page.position.set(0, 1.62, -.1);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.yellow }); clerk.position.set(-5.2, Y, -.1); clerk.rotation.y = .5;
    // Bức tường ba cửa, đu quay phía sau
    const DX = [-1.05, 1.35, 3.75], NAME = ['View lockers', 'Open locker', 'History'], COLOR = [C.sky, C.yellow, C.orange];
    const wall = k.build([[G.box(7.5, 2.5, .3, .08), C.white, 1.35, 1.25, 0], [G.box(7.7, .16, .5, .05), C.pink, 1.35, 2.56, 0], ...DX.flatMap(x => [[G.box(1.3, 1.62, .04, .02), C.dark, x, .82, .15], [G.box(.5, .44, .1, .03), C.wood, x, .3, .2], [G.cyl(.11, .11, .08, 18), C.dark, x + .92, 1.2, .18, { rx: P / 2 }]])]);
    wall.position.set(0, Y, -1.2);
    const doors = DX.map((x, i) => { const d = k.build([[G.box(1.26, 1.6, .09, .03), COLOR[i], .63, .8, 0], [G.sph(.06, 10), C.white, 1.08, .8, .07]]); d.position.set(x - .63, Y, -.99); return d; });
    const lamps = DX.map(x => { const l = k.mesh(G.sph(.15, 14), C.gray, { emissive: C.gray, glow: .3 }); l.castShadow = false; l.position.set(x + .92, Y + 1.2, -.98); return l; });
    DX.forEach((x, i) => { const s = k.sign(NAME[i], 1.5, .44, { bg: 'none', size: .32 }); s.position.set(x, Y + 2.05, -1.03); });
    const wheel = k.build([[G.torus(1.25, .05), C.pink, 0, 0, 0], [G.torus(.7, .03), C.white, 0, 0, 0], ...[0, 1, 2, 3].map(i => [G.box(2.5, .05, .05, .01), C.white, 0, 0, 0, { rz: i * P / 4 }]), ...Array.from({ length: 8 }, (_, i) => [G.sph(.17, 12), [C.yellow, C.sky, C.orange, C.mint][i % 4], Math.cos(i * P / 4) * 1.25, Math.sin(i * P / 4) * 1.25, .06])]);
    wheel.position.set(3.9, 2.75, -2.1);
    const t1 = k.tree(1.15); t1.position.set(-2.55, Y, -1.9); const t2 = k.tree(.9); t2.position.set(5.35, Y, .1);
    // Đường kín: chỉ có ở chế độ che kỹ
    const tube = k.build([[new THREE.CylinderGeometry(.74, .74, 9.4, 20, 1, true, 0, P), C.sky, -.1, Y, 1.15, { rz: P / 2, sx: 2.35, f: 'glass' }], ...Array.from({ length: 6 }, (_, i) => [G.torus(.74, .03, P), C.blue, -4.8 + i * 1.88, Y, 1.15, { ry: P / 2, sy: 2.35 }])]);
    // An đeo vòng, tay áo để che
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.scale.setScalar(1.25);
    const band = k.build([[G.torus(.235, .055), C.yellow, 0, .4, 0, { rx: P / 2 }], [G.box(.16, .12, .05, .02), C.white, 0, .4, .26]]); an.add(band);
    const sleeve = k.build([[G.lathe([[.26, .28], [.21, .52], [.19, .52], [.24, .28]]), C.blue]]); an.add(sleeve); sleeve.scale.setScalar(1.12); sleeve.position.y = -.05;
    const tag = k.sign(CODE, 1.15, .46, { bg: C.yellow, size: .26 }); 
    const thief = k.person(INK, { hat: 'cap', hatColor: INK }); thief.scale.setScalar(1.25);
    const loot = k.sign(CODE, 1.15, .46, { bg: C.red, fg: '#fff', size: .26 }), pass = k.sign('password', 1.3, .46, { bg: C.pink, size: .25 }), ask = k.sign('Password?', 1.35, .46, { bg: C.dark, fg: '#fff', size: .25 });
    // Con mắt: đoạn mã lạ lọt vào trang
    const eye = k.build([[G.cyl(.05, .08, .7, 10), C.purple, 0, .35, 0], [G.sph(.3), C.white, 0, .92, 0], [G.sph(.17, 14), C.purple, -.17, .95, .08], [G.sph(.09, 10), C.dark, -.28, .96, .12]]);

    let mode = 'no', pw = 0, row = false, bad = 0;
    k.explain(booth, 'Counter and book', () => mode === 'no' ? 'lists nobody inside yet, so every door has to ask from scratch.' : 'keeps which code is whose. Cross out a line and that band stops working.', { y: 3 });
    k.explain(wall, 'Three doors', () => mode === 'no' ? 'don\'t know you just came through the one next door.' : 'only check the band\'s code in the book, not your face.', { x: 1.35, y: 2.95 });
    k.explain(an, 'An', () => mode === 'no' ? 'must recall and type the password at every door.' : mode === 'bare' ? 'wears the band in the open, so anyone can read the code.' : 'the band is tucked in a sleeve, and the browser shows it only to the right doors.', { y: 0, z: 1.3 });
    const le = k.explain(eye, 'Strange code', () => mode === 'safe' ? 'can still be inside the page, but can\'t read the band (HttpOnly).' : 'reads anything exposed in the page, including the band\'s code.', { y: 0, z: 1.3 });
    const lt = k.explain(thief, 'Thief', 'just needs the code and the door thinks it\'s An.', { y: 0, z: .55 });

    const stats = () => { k.stat('pw', pw, pw > 1 ? 'bad' : pw ? 'good' : ''); k.stat('row', row ? 'An listed' : 'empty', row ? 'good' : ''); k.stat('bad', bad, bad ? 'bad' : ''); };
    const list = () => row ? CODE + '\nbelongs to An' : 'no name\nyet';
    const paint = () => { page.set(list(), row ? '#cfe6d2' : C.paper); stats(); };
    const lamp = (i, c) => { lamps[i].material.color.set(c); lamps[i].material.emissive.set(c); lamps[i].material.emissiveIntensity = c === C.gray ? .3 : .8; };
    const wear = on => { band.visible = tag.visible = on; sleeve.visible = on && mode === 'safe'; tube.visible = mode === 'safe'; tag.set(mode === 'safe' ? DOTS : CODE, mode === 'safe' ? C.sky : C.yellow); };
    const shut = () => DX.forEach((_, i) => { doors[i].rotation.y = 0; k.state(doors[i], null); lamp(i, C.gray); });
    const foes = (a, b) => { thief.visible = a; lt.show(a); eye.visible = b; le.show(b); };
    const reset = inside => {
      pw = bad = 0; row = inside; shut(); wear(inside); an.position.set(inside ? -2.2 : -4.1, Y, 1.15); an.rotation.y = .6; loot.visible = pass.visible = ask.visible = false; foes(false, false); thief.position.set(5.2, Y, 2.1); thief.rotation.y = -.7; if (inside) pw = 1; paint();
    };
    const pos = new THREE.Vector3(), wires = DX.map(x => k.path([[x + .92, 1.4, -.9], [-4.1, 2, -1]], { lift: 2.2 }));
    const walk = (o, x, ms = 600) => { const a = o.position.x; if (Math.abs(x - a) < .05) return k.wait(1); o.rotation.y = x > a ? 1.1 : -1.1; return k.move(o, { x }, ms).then(() => { o.rotation.y = P - .5; }); };
    const type = async () => { pw++; stats(); pass.visible = true; pos.copy(an.position); pass.position.set(pos.x, 1.9, 1.4); await k.hop(pass, { y: 1.45, z: -.5 }, .5, 420); pass.visible = false; };
    const look = async i => { k.send(wires[i], { color: C.yellow, speed: 11, size: .12 }); await k.wait(520); page.set(list(), row ? C.mint : '#f0c4bb', row ? '#fff' : C.navy); await k.wait(260); paint(); };
    const open = i => { lamp(i, C.mint); return k.move(doors[i], { ry: -1.95 }, 380, k.ease.out); };
    const enter = async () => { await walk(an, -3.5, 350); await type(); row = true; wear(true); paint(); k.puff([-3.5, 1.2, 1.2], { color: C.yellow, n: 10 }); };

    const tour = () => k.run(async () => {
      reset(false);
      if (mode !== 'no') { k.note('The counter asks for the password just once, then gives An a band.'); await enter(); await k.wait(650); }
      for (let i = 0; i < 3; i++) {
        await walk(an, DX[i] - .1, i ? 650 : 800);
        if (mode === 'no') { ask.visible = true; ask.position.set(DX[i], 1.25, -.75); k.note(['The first door asks for the password.', 'The next door asks again, since it\'s never met An.', 'And again. The password keeps getting pulled out.'][i], i ? 'bad' : ''); await k.wait(480); await type(); ask.visible = false; }
        else { if (!i) k.note('An holds up the band, and the door looks the code up.'); await look(i); }
        await open(i); await k.wait(mode === 'no' ? 420 : 180);
      }
      k.note(mode === 'no' ? 'Three doors, three password entries. More typing, more chance to leak.' : 'Three doors, password typed only once.', mode === 'no' ? 'bad' : 'good');
    });
    const leave = () => k.run(async () => {
      if (mode === 'no') { reset(false); k.note('No band issued yet, so nothing to log out of.'); return; }
      reset(true); k.note('An presses log out. The counter crosses An\'s line out of the book.'); await k.shake(clerk, 450, .05); row = false; paint(); k.puff([-4.1, 2, -.9], { color: C.red, n: 10 }); await k.wait(900);
      k.note('The band is still on the wrist. Try it at the “Open locker” door.'); await walk(an, DX[1] - .1, 1100); await look(1); lamp(1, C.red); k.shake(doors[1], 450, .04); await k.wait(350);
      k.note('The book no longer has this code: the band is junk, at once.', 'good');
    });
    const peek = () => k.run(async () => {
      if (mode === 'no') { reset(false); foes(true, false); k.note('No band to steal yet, but An types the password right in front of them.', 'bad'); an.position.x = DX[2] - .1; an.rotation.y = P - .5; await type(); return; }
      reset(true); const safe = mode === 'safe'; an.position.x = -.2; an.rotation.y = .3; foes(true, true); eye.position.set(1.55, Y, 1.25); k.pop(eye);
      k.note('Some strange code slipped into the page and stares right at An\'s band.', 'bad'); await k.wait(1300);
      if (safe) {
        k.note('HttpOnly: the band is in the sleeve, so page code can\'t read it.', 'good'); await k.shake(eye, 700, .06); await k.wait(1100);
        k.note('Secure: the band never goes on an open road, so lurkers see nothing.', 'good'); await k.shake(thief, 600, .05); await k.wait(300); return;
      }
      loot.visible = true; loot.position.set(-.2, 2, 1.3); k.note('The band shows, so the code gets read. An open road leaks it just the same.', 'bad'); await k.hop(loot, { x: 5, y: 2, z: 2.1 }, .7, 1100); await k.wait(700);
      const a = loot.position; k.note('The thief holds that code up at the “Open locker” door.', 'bad'); foes(true, false); thief.rotation.y = -1.1; const x0 = thief.position.x; await k.tween(1000, t => { thief.position.x = x0 + (2.1 - x0) * t; a.x = thief.position.x; a.y = 2; }); thief.rotation.y = P + .5;
      await look(1); k.state(doors[1], 'hot'); bad = 1; stats(); await open(1); k.puff([DX[1], 1, -.6], { color: C.red, n: 12 }); k.note('Doors check codes, not faces. The book says “An”, so it opens.', 'bad');
    });
    const setMode = m => { mode = m; k.run(async () => reset(false)); };
    setMode('no');

    return {
      fit: { center: [0, 1.55, 0], box: [11, 3.7, 4.4], az: .08, pol: 1.1, tall: { center: [0, 1.05, 0], box: [11, 4, 3.4], az: .04, pol: 1.05 } },
      stats: [['pw', 'Password entries'], ['row', 'Counter book'], ['bad', 'Thief got in']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'No band'], ['bare', 'Band showing'], ['safe', 'Band covered']], value: 'no' },
        { type: 'btn', id: 'tour', label: 'Visit three doors', main: true },
        { type: 'btn', id: 'peek', label: 'Thief peeks' },
        { type: 'btn', id: 'leave', label: 'Log out' },
      ],
      hello: 'An has no wristband. Press “Visit three doors” to see what An must do.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ no: 'No band: every door treats An as a stranger.', bare: 'An has a band, but the code is exposed. Let the thief peek.', safe: 'The band is tucked in a sleeve and takes safe paths only. Peek again.' }[v]); }
        if (id === 'tour') tour(); if (id === 'peek') peek(); if (id === 'leave') leave();
      },
      tick(dt, t) { tag.position.set(an.position.x, 2, an.position.z + .1); wheel.rotation.z += dt * .16; an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
