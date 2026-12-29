export default {
  real: 'A ticket to the lockers',
  map: [['Entry ticket, lasts a few minutes', 'Access token'], ['Exchange slip in a zipped pocket', 'Refresh token (cookie HttpOnly, Keychain)'], ['Trade it and get a new slip too', 'Refresh token rotation'], ['An old slip returns: lock the family', 'Reuse detection, revoke the token family']],
  plain: 'A fun park ticket works for only a few minutes. When it runs out, you hand in your swap slip and get a new ticket and a new slip. If someone hands in an old slip again, somebody picked it up, so I lock them all.',
  kid: ['Why not give me a ticket that lasts a whole month?',
    ['Because anyone who finds a dropped ticket can get in. A few-minute ticket is soon used up.', '“Oh, so whoever finds it can\'t play for long!”'],
    ['Because an access token is hard to revoke, keep it short and renew it with a refresh token.', '“What\'s a re-fresh?” Correct, but all jargon. Just talk about the ticket and the swap slip.'],
    ['Because a short ticket can\'t be stolen at all, so you don\'t need to keep it safe.', '“So I can leave it anywhere?” A short ticket can still be stolen. It just won\'t work for long.']],
  gaps: [
    ['What if a thief gets the swap slip too?', 'Each slip can be traded only once. If a used slip comes back, the desk locks the whole set, and everyone has to sign in from the start.', 'Pick “Short ticket + slip”, then press “Leak the slip” twice, so each side trades first once.'],
    ['Why not just catch the thief instead of locking me out too?', 'The desk only sees one slip handed in twice, not who\'s real. So it locks everything, and whoever knows the password signs in again.'],
    ['If the network drops mid-trade, am I locked out unfairly?', 'The desk allows a few seconds of grace for a just-traded slip and issues another. Only after that does it count as theft.', 'Pick “Short ticket + slip”, then press “Network drops”.'],
  ],
  when: ['A phone app or website that keeps you signed in for days', 'Self-checked tickets (JWT) are hard to revoke midway', 'Public OAuth clients: RFC 9700 requires rotation, or sender-constrained tokens'],
  cost: ['You must store each slip (hashed) and know which family it belongs to', 'Two tabs trading at once, or a dropped network, can lock out honest users', 'After the lock, short tickets already issued still work until they expire'],
  numbers: [['Short ticket (access token), usually', '5 to 15 minutes'], ['Exchange slip (refresh token), usually', '7 to 30 days'], ['Grace for duplicate trades, in Okta', '0 to 60 seconds']],
  say: 'A self-verified access token is fast but hard to revoke, so I give it 5 to 15 minutes. The refresh token sits in an HttpOnly cookie, the server stores only its hash, and each use issues a new one. If an old one comes back, I revoke the family. The catch is two tabs refreshing at once, or a network drop mid-refresh.',
  deep: [
    ['How do you know a refresh token has been stolen?', 'Each token is used once and belongs to a family born from one login. If a used token shows up again, assume two parties hold it, and since you can\'t tell which is real, revoke the whole family. If the thief refreshes first and the owner never opens the app again, no alarm rings, so a family still needs an absolute expiry.'],
    ['What if two tabs refresh at once, or the network drops mid-refresh?', 'On the client, let only one place refresh, for example with Web Locks, while other tabs wait and share the result. On the server, mark the token used in one atomic step and allow a few seconds of grace: if a just-used token returns, issue a new one in the same family. The longer that window, the easier it is for a thief.'],
    ['Where do you keep the refresh token in a browser?', 'In an HttpOnly, Secure, SameSite cookie sent only to the refresh path, or keep it in a BFF. Not in localStorage: one XSS bug and it\'s copied away. HttpOnly doesn\'t make XSS harmless, since it can still borrow the open session, but it can\'t take the token home to use later.'],
  ],
  quiz: [
    { q: 'Token R1 was traded for R2 yesterday. Today some machine sends R1 again. What should you do?', a: ['Reject R1 and let R2 keep working', 'Revoke the family and force a login', 'Issue R3 to whoever just sent R1'], ok: 1, why: 'R1 was traded yesterday, far outside the grace window, so treat it as leaked. Only rejecting R1 won\'t do, because the thief may be the one holding R2. Issuing R3 hands a stranger one more ticket.' },
    { q: 'A customer opens three tabs, all three tickets expire, and they\'re often logged out for no reason. What do you fix first?', a: ['Make the ticket last a whole day', 'Turn off the reuse detection', 'Let only one tab do the refresh'], ok: 2, why: 'Three tabs send the same token, so it looks like reuse. One tab refreshes and the others wait for the result. A longer life only makes the bug rarer while a leaked ticket lives longer. Turning detection off removes the burglar alarm.' },
    { q: 'A customer logs out and the refresh token is deleted. What about the 10-minute JWT still in hand?', a: ['It still works until it expires', 'Every service blocks it at once', 'Its signature breaks, so it fails'], ok: 0, why: 'Services check the signature and expiry themselves and ask nobody. Deleting the refresh token doesn\'t break the signature or tell any service. For sensitive actions you also need to check a revocation list or the session state.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, AZ = .16, GX = 3.1, BX = -2.95;
    k.platform(9.9, 5.3, '#ece2cb', Y);
    // Khu tủ phía sau cổng: 4 x 3 ngăn, bản lề ở mép trái
    const hall = k.build([[G.box(3.6, 2.12, .7, .06), C.steel, 0, 1.06, 0], [G.box(3.76, .14, .86, .04), C.navy, 0, 2.18, 0]]); hall.position.set(GX, Y, -2);
    const doors = k.many([[G.box(.78, .58, .06, .03), '#ffffff', .39, 0, 0], [G.box(.05, .16, .05, .02), C.dark, .68, 0, .05]], 12), D = i => [GX - 1.7 + (i % 4) * .86, Y + 1.72 - (i / 4 | 0) * .66, -1.62];
    const door = (i, a) => doors.set(i, ...D(i), 1, -a);
    for (let i = 0; i < 12; i++) doors.color(i, [C.white, C.sky, C.white, C.mint][(i + (i / 4 | 0)) % 4]);
    const clock = k.sign('Day 1', 1.7, .56, { bg: C.navy, fg: C.white }); clock.position.set(GX, Y + 2.56, -1.7); clock.rotation.y = AZ;
    // Cổng có thanh chắn sọc
    const gate = k.build([[G.box(.3, 1.15, .4, .06), C.navy, -1, .58, 0], [G.box(.3, 1.15, .4, .06), C.navy, 1, .58, 0], [G.box(.18, .1, .03, .01), C.yellow, -1, .9, .21, { f: 'glow' }], [G.box(.18, .1, .03, .01), C.yellow, 1, .9, .21, { f: 'glow' }]]); gate.position.set(GX, Y, .35);
    const arm = k.build(Array.from({ length: 6 }, (_, i) => [G.box(.31, .13, .1, .02), i % 2 ? C.white : C.orange, .3 + i * .31, 0, 0])); arm.position.set(GX - 1, Y + .82, .35);
    // Đồng hồ cát: tâm ở eo để lật được
    const ped = k.build([[G.cyl(.8, .9, .5, 36), C.white, 0, .25, 0], [G.cyl(.84, .84, .06, 36), C.wood, 0, .52, 0]]); ped.position.set(.1, Y, -1.2);
    const hg = k.build(() => { const p = [[G.cyl(.72, .72, .12, 36), C.wood, 0, 1.06, 0], [G.cyl(.72, .72, .12, 36), C.wood, 0, -1.06, 0], [G.lathe([[.6, -1], [.6, -.6], [.42, -.3], [.07, 0], [.42, .3], [.6, .6], [.6, 1]], 32), '#ffffff', 0, 0, 0, { f: 'glass' }]]; for (let i = 0; i < 3; i++) p.push([G.cyl(.045, .045, 2.1, 10), C.woodDark, Math.cos(i * 2.09 + .5) * .66, 0, Math.sin(i * 2.09 + .5) * .66]); return p; });
    hg.position.set(.1, Y + 1.68, -1.2);
    const top = k.build([[G.lathe([[0, 0], [.05, .02], [.38, .3], [.54, .6], [.54, .82], [0, .86]], 28), C.yellow]]), bot = k.build([[G.lathe([[.54, 0], [.54, .2], [.3, .46], [0, .72]], 28), C.yellow]]), thread = k.build([[G.cyl(.022, .022, .9, 6), C.yellow, 0, -.45, 0]]);
    hg.add(top, bot, thread); bot.position.y = -1;
    let level = 1; const sand = v => { level = v; top.scale.setScalar(Math.max(Math.cbrt(v), 1e-3)); bot.scale.set(.5 + .5 * Math.sqrt(1 - v), Math.max(1 - v, .02), .5 + .5 * Math.sqrt(1 - v)); thread.visible = v > 0 && v < 1; };
    const pour = (to, ms) => { let a; return k.tween(ms, t => { a ??= level; sand(a + (to - a) * t); }, k.ease.lin); };
    const flip = async () => { await k.move(hg, { rz: Math.PI }, 520); hg.rotation.z = 0; sand(1); };
    // Quầy đổi vé, trên sào treo chùm phiếu
    const booth = k.build(() => { const p = [[G.box(2.7, .85, .75, .06), C.white, 0, .43, .3], [G.box(2.9, .1, .9, .04), C.wood, 0, .9, .3], [G.box(2.3, .4, .03, .02), C.blue, 0, .42, .69]]; for (const x of [-1.3, 1.3]) p.push([G.cyl(.05, .05, 2.6, 10), C.woodDark, x, 1.3, -.4]); p.push([G.cyl(.05, .05, 2.8, 10), C.woodDark, 0, 2.5, -.4, { rz: Math.PI / 2 }]); for (const x of [-.85, 0, .85]) p.push([G.cyl(.015, .015, .16, 6), C.dark, x, 2.41, -.38]); return p; });
    booth.position.set(BX, Y, -1.7);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.mint }); clerk.position.set(BX, Y + .42, -1.8);
    const tags = [0, 1, 2].map(i => { const s = k.sign('', .78, .74); s.position.set(BX + (i - 1) * .85, Y + 1.97, -2.06); return s; });
    const tag = (i, t, bg, fg) => { tags[i].visible = true; tags[i].set(`no. ${i + 1}
${t}`, bg, fg); };
    const lock = k.build([[G.box(.62, .5, .2, .08), C.red, 0, 0, 0], [G.torus(.19, .05, Math.PI), C.gray, 0, .24, 0, { f: 'metal' }], [G.cyl(.06, .06, .04, 14), C.white, 0, .03, .1, { rx: Math.PI / 2 }]]), lamp = k.mesh(G.sph(.15), C.red, { emissive: C.red, glow: 0 }); lamp.position.set(BX + 1.3, Y + 2.68, -2.1);
    for (const o of [lock, lamp, thread]) o.traverse(m => { m.castShadow = false; }); // bớt lượt vẽ bóng
    // Người
    const an = k.person(C.pink, { hair: '#4b2f2a' }), bag = k.build([[G.box(.3, .26, .14, .05), C.woodDark, 0, .38, .3], [G.box(.31, .1, .15, .03), C.wood, 0, .47, .3]]); an.add(bag);
    const bad = k.person(C.dark, { hat: 'cap', hatColor: C.dark }), mask = k.build([[G.cyl(.218, .218, .1, 20), '#20282a', 0, .88, 0], [G.sph(.034, 8), '#ffffff', -.075, .885, .205], [G.sph(.034, 8), '#ffffff', .075, .885, .205]]); bad.add(mask);
    const loot = k.crate(C.wood, .4);
    // Giấy tờ bám theo người cầm. who: người hoặc một điểm có position
    const card = (w, h, x, y) => { const s = k.sign('', w, h); s.rotation.y = AZ; return { s, x, y, who: null }; };
    const ve = card(.98, .52, .72, .95), p1 = card(.86, .4, -.62, .42), p2 = card(.86, .4, -.66, .72), copy = card(.86, .4, -.62, .42), DESK = { position: new THREE.Vector3(BX + .2, Y + .5, -.9) }, held = [ve, p1, p2, copy];
    const sit = h => { const p = h.who.position; h.s.position.set(p.x + h.x, p.y + h.y, p.z + .32); };
    const hold = (h, who, t, bg, fg) => { h.who = who; h.s.visible = !!who; if (who) { h.s.set(t, bg, fg); sit(h); } };
    const give = async (h, who, ms = 480, stop = 1) => { h.who = null; const a = h.s.position.clone(), b = new THREE.Vector3(who.position.x + h.x, who.position.y + h.y, who.position.z + .32); await k.tween(ms, t => { const q = t * stop; h.s.position.lerpVectors(a, b, q); h.s.position.y += Math.sin(q * Math.PI) * .6; }); if (stop === 1) h.who = who; };
    const walk = (o, x, z, ms = 480, ry = 0) => { let a; return k.tween(ms, t => { if (!a) { a = [o.position.x, o.position.z]; o.rotation.y = Math.atan2(x - a[0], z - a[1]); } o.position.set(a[0] + (x - a[0]) * t, Y + Math.abs(Math.sin(t * ms / 75)) * .07, a[1] + (z - a[1]) * t); if (t === 1) o.rotation.y = ry; }); };

    let mode = 'long', ins = 0, turn = 0, alarm = false;
    const cut = k.label([BX + .1, 1.75, .5], 'Network drop', { tone: 'hot' }).show(false);
    k.explain(an, 'An', () => mode === 'long' ? 'holds a single ticket and uses it for 30 days.' : 'holds a few-minute ticket and keeps the exchange slip in a zipped pocket.', { y: 1.3 });
    k.explain(bad, 'Thief', 'uses whatever paper turns up. The gate doesn\'t look at faces.', { y: 1.3 });
    const hl = k.explain(hg, '30-day ticket', () => mode === 'long' ? 'the sand takes 30 days to run out. Drop the ticket and a thief has a whole month.' : 'the sand runs out in minutes. Then the ticket is useless.', { y: 1.35 });
    k.explain(gate, 'Ticket gate', 'only checks the ticket is in date, and asks nobody.', { y: 1.35, x: 1 });
    const bl = k.explain(booth, 'Exchange desk', () => mode === 'long' ? 'not there yet. A ticket is issued once and that\'s it.' : 'takes the slip, issues a new ticket and slip, and notes which slips are used.', { y: 2.9 });
    const stats = () => { k.stat('life', mode === 'long' ? '30 days' : '5 minutes', mode === 'long' ? 'bad' : 'good'); k.stat('ins', ins + ' ×', ins > 1 ? 'bad' : ''); k.stat('fam', mode === 'long' ? 'none yet' : alarm ? 'locked' : 'in use', alarm ? 'bad' : ''); };
    const reset = () => {
      const s = mode === 'short'; ins = 0; alarm = false; sand(1); hg.rotation.z = 0; arm.rotation.z = 0; lock.visible = loot.visible = false; cut.show(false);
      an.position.set(-3.3, Y, 1.55); bad.position.set(1.5, Y, 2.1); an.rotation.y = .25; bad.rotation.y = -.5; for (let i = 0; i < 12; i++) door(i, 0);
      clock.set(s ? '10:00' : 'Day 1'); hl.text(s ? '5-minute ticket' : '30-day ticket'); hold(ve, an, s ? '5-min ticket' : '30-day ticket', C.yellow); hold(p1, s && an, 'Slip 1', C.sky); hold(p2); hold(copy); tags.forEach(t => { t.visible = false; }); if (s) tag(0, 'unused', C.sky); stats();
    };
    const bar = (a, ms = 170) => k.move(arm, { rz: a }, ms, k.ease.out);
    const swing = (i, a, b) => k.tween(200, t => door(i, a + (b - a) * t));
    const steal = async i => { // vào cổng, mở một ngăn, ôm đồ ra
      await walk(bad, GX, 1.15, 430, Math.PI); await bar(1.35); await walk(bad, D(i)[0] + .4, -.95, 380, Math.PI); await swing(i, 0, 1.9);
      loot.visible = true; loot.position.set(D(i)[0] + .4, Y + .9, -1.3); ins++; stats(); await k.hop(loot, { x: bad.position.x, y: Y + 1.12, z: -.95 }, .3, 200); k.move(loot, { x: GX, z: 1.15 }, 380); await walk(bad, GX, 1.15, 380); bar(0); await k.wait(120); loot.visible = false;
    };
    const drop = async () => { ve.who = null; const p = ve.s.position; await k.move(ve.s, { x: p.x + .9, y: Y + .3, z: 1.9 }, 520, k.ease.bounce); await walk(bad, p.x + .75, 1.75, 520, .2); await give(ve, bad, 220); };
    const lose = () => k.run(async () => {
      reset(); k.note('An drops the ticket without noticing.'); await drop();
      if (mode === 'long') {
        for (const [n, d] of [1, 12, 29].entries()) { clock.set('Day ' + d); k.note(n ? `Day ${d}: ticket still in date, the gate opens again.` : 'Day 1: the gate sees a valid ticket and lets the thief in.', 'bad'); pour(1 - d / 30, 700); await steal([1, 6, 3][n]); }
        k.note('While the ticket lives, the gate stays open. The thief has a whole month.', 'bad');
      } else {
        clock.set('10:01'); k.note('The ticket is still in date, so the thief gets in once.', 'bad'); pour(.45, 1700); await steal(1);
        await pour(0, 500); clock.set('10:05'); ve.s.set('Expired', C.gray, C.dark); k.note('Out of sand. The ticket is scrap paper and the gate stays shut.', 'good'); await walk(bad, GX, .95, 260, Math.PI); await k.shake(bad, 420, .08); await k.wait(350);
        await swap(an, p1, 'An hands in slip 1 and gets a new ticket and slip 2.'); await k.wait(300); k.note('The thief only had a few minutes. An carries on as normal.', 'good');
      }
    });
    const traded = () => { tag(0, 'used', C.gray, C.dark); tag(1, 'unused', C.sky); k.puff(tags[1], { n: 6, color: C.sky }); };
    const bring = async (who, h, x = BX) => { await walk(who, x, -.45, 520, Math.PI); await give(h, DESK, 260); h.s.visible = false; };
    // Mang phiếu tới quầy, đổi được thì cầm vé mới và phiếu mới
    const swap = async (who, h, text) => {
      k.note(text); await bring(who, h); traded();
      flip(); hold(ve, DESK, '5-min ticket', C.yellow); give(ve, who, 420); hold(p2, DESK, 'Slip 2', C.sky); await give(p2, who, 420); await walk(who, ...(who === an ? [-3.3, 1.55] : [-.7, 1.6]), 420);
    };
    const siren = async who => { k.note('Slip 1 was already used, yet someone handed it in. Alarm!', 'bad'); alarm = true; stats(); k.shake(who, 500, .07); tag(0, 'locked', C.red, C.white); tag(1, 'locked', C.red, C.white); if (p2.who) p2.s.set('Locked', C.red, C.white); lock.visible = true; lock.position.set(BX + .85, Y + 1.86, -1.95); await k.pop(lock); await k.wait(700); };
    const leak = () => k.run(async () => {
      reset(); hold(ve); sand(0); const first = turn++ % 2; k.note('An\'s ticket just expired. The thief has copied slip 1.');
      hold(copy, an, 'Slip 1', C.orange); await give(copy, bad, 700); await k.wait(250);
      if (!first) {
        await swap(an, p1, 'An trades first: slip 1 is dead, An holds slip 2.'); k.note('The thief brings the copy of slip 1 to the desk.'); await bring(bad, copy); await siren(bad);
        k.note('No telling who\'s real, so all are locked. An logs in again, the thief gets nothing.', 'good');
      } else {
        await swap(bad, copy, 'This time the thief trades first and gets slip 2.'); k.note('An brings slip 1 to trade, not knowing it\'s been used.'); await bring(an, p1); await siren(an);
        k.note('The thief\'s slip 2 dies too, and their ticket has only minutes left. An logs in again.', 'good');
      }
    });
    const net = () => k.run(async () => {
      reset(); hold(ve); sand(0); k.note('The ticket expired, so An sends slip 1 to trade.'); await give(p1, DESK, 700); p1.s.visible = false; traded();
      k.note('The desk made the trade, but slip 2 got lost on the way.', 'bad'); hold(p2, DESK, 'Slip 2', C.sky); await give(p2, an, 520, .5); cut.show(true); k.puff(p2.s, { color: [C.red, C.white], n: 12 }); p2.s.visible = false; await k.wait(900); cut.show(false);
      k.note('An got nothing, so slip 1 is sent again.'); hold(p1, an, 'Slip 1', C.sky); await k.wait(300); await give(p1, DESK, 700); p1.s.visible = false;
      k.note('Slip 1 was traded just 2 seconds ago: the desk allows it and issues slip 3.', 'good'); tag(1, 'dropped', C.gray, C.dark); tag(2, 'unused', C.sky); k.puff(tags[2], { n: 6, color: C.sky }); flip(); hold(ve, DESK, '5-min ticket', C.yellow); give(ve, an, 700); hold(p2, DESK, 'Slip 3', C.sky); await give(p2, an, 700); await k.wait(1100);
      k.note('The grace is only a few seconds. Any later and the whole set is locked.');
    });
    const setMode = m => { mode = m; const g = m === 'long' ? 'ghost' : null; k.state(booth, g); k.state(clerk, g); lamp.visible = !g; bl.text(g ? 'No exchange desk yet' : 'Exchange desk'); k.run(async () => reset()); };
    const need = fn => mode === 'short' ? fn() : k.note('A 30-day ticket has no exchange slip. Pick “Short ticket + slip” first.');
    setMode('long');

    return {
      fit: { center: [0, 1.3, -.1], box: [9.5, 3.2, 4.2], az: AZ, pol: 1.08, tall: { box: [9.6, 3, 3.6], pol: 1 } },
      stats: [['life', 'Leaked ticket lives'], ['ins', 'Thief got in'], ['fam', 'Slip family']],
      controls: [
        { type: 'seg', id: 'mode', options: [['long', 'One 30-day ticket'], ['short', 'Short ticket + slip']], value: 'long' },
        { type: 'btn', id: 'lose', label: 'Drop ticket', main: true },
        { type: 'btn', id: 'leak', label: 'Leak the slip' },
        { type: 'btn', id: 'net', label: 'Network drops' },
      ],
      hello: 'An has a 30-day ticket. Press “Drop ticket” and count how often the thief gets in.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'short' ? 'The ticket lasts only 5 minutes and comes with a slip. Press “Drop ticket” again.' : 'One ticket used for 30 days. Press “Drop ticket” and see.'); } if (id === 'lose') lose(); if (id === 'leak') need(leak); if (id === 'net') need(net); },
      tick(dt, t) { for (let i = 0; i < held.length; i++) if (held[i].who) sit(held[i]); an.children[0].position.y = Math.abs(Math.sin(t * 2.1)) * .025; lamp.material.emissiveIntensity = alarm ? .9 + Math.sin(t * 9) * .6 : 0; },
    };
  },
};
