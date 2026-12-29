export default {
  real: 'Asking someone to open a locker',
  map: [['An asks, the Speedy company does it', 'Resource owner and client'], ['Permission desk, lockers', 'Authorization server, resource server'], ['Slip: locker 12, today, can be torn up', 'Access token with a scope and expiry'], ['A one-time code, plus half a ticket', 'Authorization code + PKCE']],
  plain: 'You ask a delivery man to fetch things from locker 12. Give him your house key and he can open everything. So you get a slip at the desk: locker 12 only, today only, and you can tear it up.',
  kid: ['Why not just give him the key? It\'s quicker.',
    ['Because the key opens every locker, forever. The slip opens one locker, for one day.', '“So I hand over the slip and keep the key!”'],
    ['Because OAuth gives an access token with narrow scope and expiry, and hides the password.', '“What\'s an oh-auth?” Correct, but too long. Just compare the key with the slip.'],
    ['Because the delivery man is bad, so we give him a slip to stop him stealing things.', '“Can a nice one have the key?” Still no. Even nice people lose keys, so everyone only gets a slip.']],
  gaps: [
    ['What if a thief grabs the code on the way?', 'Swapping the code needs half a ticket that matches the half at the desk. The thief lacks it, so gets nothing.', 'Pick “Permission slip”, then press “Thief strikes”.'],
    ['What if I change my mind and don\'t want him opening it?', 'Go to the desk and tear up his slip. Your house key and other people\'s slips work as usual.', 'Press “Revoke” in both modes and compare.'],
    ['Does the desk give him my password?', 'No. You tell your password only to the desk. He just gets a code, then swaps it for the slip.'],
  ],
  when: ['Another company\'s app needs to do one job for a customer', 'Several of your own apps share one login and one API', 'Customers need to see and remove each app they\'ve allowed'],
  cost: ['A many-step flow, open if one step is wrong: use a ready-made product', 'A leaked token works for anyone until it expires, unless sender-constrained (DPoP, mTLS)', 'A self-checked token (JWT) keeps working after revocation until it expires'],
  numbers: [['Authorization code life, per RFC 6749', '10 minutes at most'], ['Each code can be used', '1 time'], ['PKCE hash method', 'S256']],
  say: 'Giving another app your password gives it full power you can\'t remove on its own. With OAuth the customer consents at the authorization server, and the app gets a one-time code to swap for a narrow, short-lived access token. PKCE makes a stolen code useless. The cost is more steps and an exactly matching redirect_uri.',
  deep: [
    ['What does PKCE stop, and what doesn\'t it?', 'The app makes a random code_verifier, sends its SHA-256 hash first, and shows the original only when swapping the code. Whoever grabs the code without the original can\'t swap it. It doesn\'t help if the app itself is taken over, or the access token has leaked.'],
    ['Why not return the access token straight to the browser?', 'That\'s the implicit flow, which RFC 9700 says to drop. A token in the address bar easily ends up in history, logs and other pages, and nothing checks that whoever receives it is who asked. A code works once and needs the verifier, and the token goes directly between the app and the authorization server.'],
    ['The app has a valid token with the right scope. Can it open locker 12?', 'Not yet. A scope only says what kind of action the app may do. The system must still check that locker 12 belongs to whoever consented. The app may only do what is both in scope and allowed to the customer. To write “locker 12 only” into the grant, use authorization_details (RFC 9396). And don\'t treat an access token as proof of login: that\'s OIDC\'s job.'],
  ],
  quiz: [
    { q: 'Speedy\'s phone app has a client secret hard-coded in the install. What should they do?', a: ['Obfuscate the code to hide the secret', 'Change the secret on every new release', 'Drop the secret, use code flow + PKCE'], ok: 2, why: 'The app sits in customers\' hands, so anything hidden can be dug out. Obfuscating or rotating only slows it down. A public client has no secret, and PKCE ensures only whoever asked for the code can swap it.' },
    { q: 'A partner wants to register a redirect_uri as “any page on my domain”. What\'s the risk?', a: ['The code gets sent to a leaky page', 'Customers must log in many times', 'The access token gets far too long'], ok: 0, why: 'One page on that domain with an open redirect lets the code slip out. So redirect_uri must match exactly. Login counts and token length have nothing to do with it.' },
    { q: 'A partner wants customers to type their Little Lockers password right in the partner\'s app. Why refuse?', a: ['Customers often mistype it', 'They get full power, hard to undo', 'Their app would run more slowly'], ok: 1, why: 'That\'s the password grant, which RFC 9700 forbids. A partner holding the password holds every right, if they leak you pay too, and removing them means the customer changes password. Typos and slowness are minor.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, AZ = .16, KX = 3.2, KZ = -1.75, QX = -.75;
    k.platform(10.2, 5.3, '#eadfd2', Y);
    // Kho: 12 ngăn có số, ngăn 12 tách riêng để gắn bảng số lớn
    const box = [[G.box(3.6, 2.5, .8, .06), C.blue, 0, 1.25, 0], [G.box(3.8, .16, 1.3, .05), C.navy, 0, 2.56, .1], [G.box(3.44, 2.34, .04, .02), C.dark, 0, 1.24, .4], [G.box(.1, 2.5, .34, .03), C.blue, -1.75, 1.25, .5], [G.box(.1, 2.5, .34, .03), C.blue, 1.75, 1.25, .5], [G.box(3.6, .1, .34, .03), C.blue, 0, .05, .5]];
    for (let i = 0; i < 11; i++) box.push([G.box(.3 + i * 7 % 3 * .1, .26 + i * 5 % 3 * .07, .14, .03), [C.orange, C.sky, C.pink, C.mint][i * 3 % 4], -1.29 + (i % 4) * .85, 1.87 - (i / 4 | 0) * .74, .5]);
    const store = k.build(box); store.position.set(KX, Y, KZ);
    const leaf = [[G.box(.78, .6, .06, .03), '#ffffff', .39, 0, 0], [G.box(.05, .16, .05, .02), C.dark, .68, 0, .05]], doors = k.many(leaf, 11), d12 = k.build([[G.box(.78, .6, .06, .03), C.yellow, .39, 0, 0]]);
    const D = i => [KX - 1.68 + (i % 4) * .85, Y + 2 - (i / 4 | 0) * .74, KZ + .66], n12 = k.sign('12', .6, .42, { bg: 'none' }); d12.position.set(...D(11)); d12.add(n12); n12.position.set(.37, 0, .04);
    const open = new Float32Array(12), door = (i, a) => { open[i] = a; if (i < 11) doors.set(i, ...D(i), 1, -a); else d12.rotation.y = -a; };
    const swing = (i, a, ms = 260, delay = 0) => { let b; return k.tween(ms, t => { b ??= open[i]; door(i, b + (a - b) * t); }, k.ease.out, delay); };
    const paint = () => { for (let i = 0; i < 11; i++) doors.color(i, C.white); };
    // Quầy cấp phép: chòi mái dốc, con dấu lớn trên bàn
    const booth = k.build(() => { const p = [[G.box(2.3, .85, .8, .06), C.white, 0, .43, .35], [G.box(2.5, .1, .95, .04), C.wood, 0, .9, .35], [G.box(2.3, 2, .12, .04), C.paper, 0, 1, -.65], [G.roof(2.7, .75, 1.9), C.mint, 0, 2.45, 0]]; for (const x of [-1.08, 1.08]) p.push([G.box(.12, 2.1, .12, .03), C.woodDark, x, 1.05, .6]); return p; }); booth.position.set(QX, Y, -1.65);
    const plate = k.sign('', 1.75, .42, { bg: C.navy, fg: C.white }); plate.position.set(QX + .1, Y + .44, -.86);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.navy }); clerk.position.set(QX - .3, Y + .4, -1.85);
    const seal = k.build([[G.cyl(.2, .22, .12, 24), C.red, 0, .06, 0], [G.cyl(.05, .07, .3, 12), C.woodDark, 0, .26, 0], [G.sph(.12), C.woodDark, 0, .46, 0]]); seal.position.set(QX + .72, Y + .95, -1.2);
    // Người, xe, bụi cây
    const an = k.person(C.pink, { hair: '#4b2f2a' }), truck = k.truck(C.orange), ship = k.person(C.orange, { hat: 'cap', hatColor: C.yellow }); truck.position.set(.35, Y, 1.75); truck.rotation.y = .12; const logo = k.sign('Speedy', 1, .36, { bg: 'none', fg: C.white }); truck.add(logo); logo.position.set(-.25, .74, .41);
    const bad = k.person(C.dark, { hat: 'cap', hatColor: C.dark }); bad.add(k.build([[G.cyl(.218, .218, .1, 20), '#20282a', 0, .88, 0], [G.sph(.034, 8), '#ffffff', -.075, .885, .205], [G.sph(.034, 8), '#ffffff', .075, .885, .205]]));
    const tree = k.tree(1.75); tree.position.set(-3.7, Y, -1.5);
    const loot = k.crate(C.wood, .42);
    // Giấy tờ bám theo người cầm
    const chain = () => { const g = k.build(() => [[G.torus(.15, .05), C.yellow, 0, .28, 0], [G.cyl(.045, .045, .5, 12), C.yellow, 0, -.05, 0], [G.box(.18, .07, .06, .02), C.yellow, .09, -.24, 0], [G.box(.14, .07, .06, .02), C.yellow, .07, -.12, 0]], 'oauth-chia-nha'), t = k.sign('Password', .82, .32, { bg: C.yellow }); g.add(t); t.position.set(0, .66, 0); return g; };
    const half = dir => { const s = new THREE.Shape(); s.moveTo(dir * .42, -.25); for (const [x, y] of [[0, -.25], [.08, -.15], [-.06, -.05], [.08, .05], [-.06, .15], [0, .25]]) s.lineTo(x, y); s.lineTo(dir * .42, .25); return k.mesh(new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: false }), C.purple); };
    const item = (s, x, y) => { s.rotation.y = AZ; return { s, x, y, who: null }; };
    const key = item(chain(), -.62, .7), key2 = item(chain(), -.62, .7), ha = item(half(-1), 0, 0), hb = item(half(1), .62, .55), code = item(k.sign('Code X7', .84, .42, { bg: C.sky }), .72, 1.02), code2 = item(k.sign('Code X7', .84, .42, { bg: C.orange }), .72, .9), paper = item(k.sign('', 1.3, .72), .92, 1.12);
    const held = [key, key2, ha, hb, code, code2, paper], spot = (x, y, z) => ({ position: new THREE.Vector3(x, y, z) }), DESK = spot(QX - .1, Y + .45, -1.05), SLOT = spot(QX + .1, Y + 1.32, -1);
    const sit = h => { const p = h.who.position; h.s.position.set(p.x + h.x, p.y + h.y, p.z + .32); };
    const hold = (h, who) => { h.who = who; h.s.visible = !!who; if (who) sit(h); };
    const give = async (h, who, ms = 520, x = h.x, y = h.y) => { h.who = null; const a = h.s.position.clone(), b = new THREE.Vector3(who.position.x + x, who.position.y + y, who.position.z + .32); await k.tween(ms, t => { h.s.position.lerpVectors(a, b, t); h.s.position.y += Math.sin(t * Math.PI) * .55; }); if (x === h.x) h.who = who; };
    const walk = (o, x, z, ms = 560, ry = 0) => { let a; return k.tween(ms, t => { if (!a) { a = [o.position.x, o.position.z]; o.rotation.y = Math.atan2(x - a[0], z - a[1]); } o.position.set(a[0] + (x - a[0]) * t, Y + Math.abs(Math.sin(t * ms / 75)) * .07, a[1] + (z - a[1]) * t); if (t === 1) o.rotation.y = ry; }); };

    let mode = 'pw';
    k.explain(an, 'An, the owner', () => mode === 'pw' ? 'once An hands Speedy the house key, there\'s no getting it back.' : 'keeps the key, tells the password only to the desk, and is the one who approves.', { y: 1.35, x: .1 });
    k.explain(ship, 'Speedy', () => mode === 'pw' ? 'another company\'s app, holding a key that opens all of An\'s things.' : 'another company\'s app, holding only a slip that says what it may do.', { y: 1.35 });
    const bl = k.explain(booth, 'Permission desk', () => mode === 'pw' ? 'not there yet, so An has to hand over the password.' : 'asks if An agrees, and only then issues a code and permission slip.', { y: 3 });
    k.explain(store, 'Lockers', () => mode === 'pw' ? 'opens for the right key, without knowing who holds it.' : 'reads the slip and opens only if the locker matches, in date and not torn up.', { y: 2.95 });
    const badL = k.explain(bad, 'Thief', 'waits for the key or code to pass by.', { y: 1.35 });
    const stats = (can, until, got) => { const s = (id, [v, t]) => k.stat(id, v, t); s('can', can); s('until', until); if (got) s('got', got); };
    const NONE = ['nothing yet', ''], ALL = ['all lockers', 'bad'], ONE = ['locker 12', 'good'], EVER = ['forever', 'bad'], DAY = ['end of today', 'good'], ZERO = ['0 lockers', ''];
    const reset = () => {
      paint(); for (let i = 0; i < 12; i++) door(i, 0); for (const h of held) hold(h); loot.visible = false; seal.position.y = Y + .95;
      an.position.set(-3.35, Y, 1.35); an.rotation.y = .3; ship.position.set(1.75, Y, 1.5); ship.rotation.y = -.2; bad.position.set(-3.9, Y, -2.15); bad.rotation.y = .3; badL.show(false); hold(key, an); paper.s.set('Locker 12 only\ntoday only', C.mint, C.white); paper.s.rotation.z = 0; plate.set('Get consent here');
      stats(NONE, ['none yet', ''], ZERO);
    };
    const stamp = async () => { await k.move(seal, { y: Y + 1.4 }, 200); await k.move(seal, { y: Y + .95 }, 130, k.ease.in); k.puff(seal, { n: 7, color: C.red, up: .8 }); };
    const all = async () => { await Promise.all(Array.from({ length: 12 }, (_, i) => swing(i, 1.7, 260, i * 45))); };
    const fetch12 = async who => { await walk(who, D(11)[0] - .45, .2, 620, Math.PI); await swing(11, 1.8); loot.visible = true; loot.position.set(D(11)[0] + .4, D(11)[1] - .25, KZ + .55); await k.hop(loot, { x: D(11)[0] + .35, y: Y, z: .35 }, .5, 420); };
    const go = () => k.run(async () => {
      reset();
      if (mode === 'pw') {
        k.note('An just gives Speedy the password to save time.'); await k.wait(400); await give(key, ship, 900); stats(ALL, EVER); k.note('Speedy fetches from locker 12. Job done, it seems.'); await fetch12(ship); await k.wait(800);
        k.note('But that key opens all of An\'s lockers, and has no expiry date.', 'bad'); await all(); return;
      }
      k.note('Speedy tears a ticket in two, keeps half and sends the desk the other.'); ha.x = .62; ha.y = .55; hold(ha, ship); hold(hb, ship); await k.wait(350); await give(ha, SLOT, 650, 0, 0); await k.wait(200);
      k.note('An logs in at the desk and agrees: locker 12 only, today only.'); plate.set('Locker 12, today?'); await walk(an, QX - 1.15, -.2, 700, Math.PI); await stamp(); plate.set('An agrees', C.mint); await k.wait(300);
      k.note('The desk issues a one-time code, and An passes it to Speedy.'); hold(code, DESK); await give(code, an, 380); walk(an, -2.6, 1.35, 600, .3); await give(code, ship, 650); await k.wait(150);
      k.note('Speedy sends the code with its half ticket. The halves match.'); give(code, DESK, 650); await give(hb, SLOT, 650, 0, 0); code.s.visible = false; k.puff(ha.s, { n: 9, color: C.purple }); await k.wait(350);
      k.note('The desk stamps it and issues a permission slip.', 'good'); await stamp(); hold(paper, DESK); await give(paper, ship, 600); stats(ONE, DAY); await fetch12(ship);
      k.note('Other lockers aren\'t on the slip, so they refuse. An still has the key.', 'good'); doors.color(5, C.red); const [x, y, z] = D(5); await k.tween(520, t => doors.set(5, x + Math.sin(t * 40) * .04 * (1 - t), y, z), k.ease.lin);
    });
    const revoke = () => k.run(async () => {
      reset();
      if (mode === 'pw') {
        hold(key, ship); stats(ALL, EVER); k.note('An changes their mind. But a handed-over key can\'t be torn up.'); await k.wait(900); await fetch12(ship); k.note('To block it, An has to change password, and every other app gets kicked out.', 'bad'); return;
      }
      hold(paper, ship); stats(ONE, DAY); k.note('An asks the desk to tear up Speedy\'s slip.'); await walk(an, QX - 1.15, -.2, 800, Math.PI); await stamp(); plate.set('Slip torn up', C.gray, C.dark);
      paper.s.set('Torn up', C.gray, C.dark); paper.who = null; k.puff(paper.s, { n: 10, color: C.mint }); k.move(paper.s, { rz: .5 }, 400); await k.move(paper.s, { y: Y + .35 }, 520, k.ease.bounce); stats(['0 lockers', ''], ['torn up', 'good']);
      await walk(ship, D(11)[0] - .45, .2, 620, Math.PI); await k.shake(d12, 480, .04); k.note('Speedy can\'t open it now. The password and other apps are untouched.', 'good');
    });
    const thief = () => k.run(async () => {
      reset(); badL.show(true);
      if (mode === 'pw') {
        hold(key, ship); stats(ALL, EVER); k.note('Speedy got hacked. An\'s house key was in there.', 'bad'); await walk(bad, -.95, 1.3, 900, 1.4); hold(key2, ship); await give(key2, bad, 520); await k.wait(300);
        await walk(bad, KX - .4, .1, 900, Math.PI); await all(); stats(ALL, EVER, ALL); k.note('A leak at Speedy loses everything at Little Lockers.', 'bad'); return;
      }
      hold(ha, SLOT); ha.who = null; ha.s.position.copy(SLOT.position); ha.s.position.z += .32; hold(hb, ship); an.position.set(QX - 1.15, Y, -.2); an.rotation.y = Math.PI; plate.set('An agrees', C.mint); k.note('An has agreed. The code is on its way to Speedy.'); walk(bad, -2.3, 1.1, 900, 1.2); hold(code, DESK); await give(code, an, 600); await k.wait(300);
      walk(an, -3.35, 1.35, 700, .3); give(code, ship, 900); await k.wait(350); hold(code2, spot(code.s.position.x - code2.x, code.s.position.y - code2.y, code.s.position.z - .32)); k.note('A thief copies the code on the way.', 'bad'); await give(code2, bad, 520); await k.wait(500);
      await walk(bad, QX - .3, -.15, 700, Math.PI); k.note('The desk asks: where\'s the half that matches this one?'); await give(code2, DESK, 320); await k.tween(620, t => { ha.s.position.y = SLOT.position.y + Math.abs(Math.sin(t * 9.42)) * .22; }, k.ease.lin); await k.shake(bad, 480, .07); code2.s.visible = false; stats(NONE, ['none yet', ''], ['0 lockers', 'good']);
      k.note('A code without the half ticket gets nothing. The code is junk.', 'good'); await walk(bad, -2.55, -1.3, 700, .3);
    });
    const setMode = m => { mode = m; const g = m === 'pw' ? 'ghost' : null; for (const o of [booth, clerk, seal]) k.state(o, g); plate.visible = !g; bl.text(g ? 'No permission desk yet' : 'Permission desk'); k.run(async () => reset()); };
    setMode('pw');

    return {
      fit: { center: [0, 1.4, -.1], box: [9.8, 3.2, 4.2], az: AZ, pol: 1.08, tall: { box: [9.8, 3, 3.6], pol: 1 } },
      stats: [['can', 'Speedy can open'], ['until', 'Valid until'], ['got', 'Thief can open']],
      controls: [
        { type: 'seg', id: 'mode', options: [['pw', 'Give password'], ['oauth', 'Permission slip']], value: 'pw' },
        { type: 'btn', id: 'go', label: 'Ask for locker 12', main: true },
        { type: 'btn', id: 'revoke', label: 'Revoke' },
        { type: 'btn', id: 'thief', label: 'Thief strikes' },
      ],
      hello: 'An is busy and needs Speedy to fetch from locker 12. Press “Ask for locker 12”.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'pw' ? 'An hands Speedy the password.' : 'Now a permission desk stands in between. Press all three buttons to compare.'); } if (id === 'go') go(); if (id === 'revoke') revoke(); if (id === 'thief') thief(); },
      tick(dt, t) { for (let i = 0; i < held.length; i++) if (held[i].who) sit(held[i]); clerk.children[0].position.y = Math.abs(Math.sin(t * 1.9)) * .02; },
    };
  },
};
