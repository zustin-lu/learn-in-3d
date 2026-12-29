export default {
  real: 'The Little Lockers building',
  map: [['Strong front gate, every inner door open', 'Trusting the internal network (perimeter)'], ['At every door, both sides check badges', 'mTLS: both sides show certificates'], ['Label badge only opens Rentals', 'Least privilege for each service'], ['From one taken room, how far can they go', 'Blast radius']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'A house has a big gate, but every room inside is open. A thief who slips into one room walks everywhere. So every room stays shut and asks for a badge, and a badge opens only the doors it needs.',
  kid: ['Everyone inside is family, so why ask for badges?',
    ['A thief posing as someone inside still only gets into the few rooms that badge allows.', '“Oh, so they get in and are still stuck!”'],
    ['Because zero trust puts every internal request through mTLS and authorization at each place.', '“Zero what?” Correct, but Na can\'t picture it. Tell of a thief walking around inside the house.'],
    ['Because once badges are checked, a thief can never get into the house again, so no worries.', '“So can we remove the front gate?” No. A thief will still get into some room one day. Badges stop them going on.']],
  gaps: [
    ['What if the thief also takes that room\'s badge?', 'They can open only the doors that room usually visits. Knock elsewhere and nothing opens, plus an alarm.', 'Pick “Badge + rules”, then press “Take a room”.'],
    ['If everyone has a badge, doesn\'t every door open?', 'A badge only says who you are. The door still checks whether that name is on its allowed list.', 'Take a room under “Two-way badges”, then again under “Badge + rules”.'],
    ['What if a badge expires in the middle of the night?', 'Then the door stays shut even to the right one, and all wait. So let a machine renew badges, not memory.', 'Pick “Badge + rules”, then press “Badge expires”.'],
  ],
  when: ['Many services calling each other, many teams releasing', 'Precious data shares a network with parts few watch', 'Remote staff: judge the person and device, not the network'],
  cost: ['Something must issue, renew and revoke certificates for each service', 'The “who may call whom” rules need an owner, and one missing line blocks a new service', 'A sidecar adds a checkpoint beside each service: more RAM, more delay, harder debugging'],
  numbers: [['Reference document', 'NIST SP 800-207'], ['Service certificate, Istio default', '24 hours'], ['12 services, call directions to judge', '12 × 11 = 132']],
  say: 'Zero trust means trusting nobody just for being on the internal network. On every service call I check identity with mTLS, then permissions, blocking by default. A hijacked service only reaches the few places it needs. The cost is automating certificate issue and renewal, and someone owning the rules.',
  deep: [
    ['Is turning on mTLS everywhere all of zero trust?', 'No. mTLS only proves which service is calling and encrypts the road. A hijacked service still holds a real certificate, so you need rules for who may call what. Easy to miss in Istio: mTLS defaults to PERMISSIVE, still accepting plain connections, and with no rules anyone may call.'],
    ['Rentals calls Payments on An\'s behalf. What should Payments trust?', 'Both identities: the service (mTLS) and the customer (a token with aud of Payments, usually exchanged via RFC 8693). Trust only the service and whoever fools Rentals can do anything for any customer: the confused deputy.'],
    ['How do you bring zero trust into a running system?', 'Don\'t block all at once. Record who calls whom, write rules from that, run them in log-only mode, then enforce service by service, starting where the most precious data lives. Keep the front gate, this is an extra layer inside.'],
  ],
  quiz: [
    { q: 'Every service uses mTLS with certificates from one issuer. The label service is taken over. Can it call Payments?', a: ['No, the internal traffic is encrypted', 'Yes, if Payments checks no permissions', 'No, its certificate is revoked by itself'], ok: 1, why: 'It still holds a real certificate, so the handshake works. Encryption only stops eavesdroppers. Revoking needs someone to notice first. You need the rule “Labels may not call Payments”.' },
    { q: 'Joining the company VPN opens the admin page with no further check. What do you fix first?', a: ['Add login and permission checks there', 'Switch to a VPN with stronger encryption', 'Open the VPN only during office hours'], ok: 0, why: 'A VPN only says a machine is on the network. A laptop with malware walks right in. Stronger encryption or set hours don\'t answer “who is clicking, and may they”.' },
    { q: 'At 3 a.m. every call to Payments fails at once. Nobody released anything, the change log is empty. First suspect?', a: ['A bad guy guessing customer passwords', 'Someone just removed some access rules', 'The Payments certificate expired'], ok: 2, why: 'Everything failing at one moment with no change is usually an expired certificate. Password guessing hits the login. Removing rules is a change the log would show. Prevent it with early auto-renewal and expiry warnings.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, AZ = .2, W = .55, D = .75;
    const NAME = ['Labels', 'Rentals', 'Profiles', 'Messages', 'Payments', 'Unlock'].map(n => n.replace(' ', '\u00a0')), X = [-2, 1, 4, -2, 1, 4], S = i => i < 3 ? -1 : 1;
    const WHAT = ['prints labels for parcels. A small room few watch.', 'keeps the record of who rents which locker. Many rooms need it.', 'every customer\'s name and phone number. What thieves want most.', 'texts customers their locker codes.', 'collects the locker rent.', 'tells the locker\'s lock to open.'];
    const CAN = [[1], [3, 4, 5], [], [2], [1], [1]], RULES = CAN.flat().length; // phòng nào được gọi phòng nào
    const FLOOR = '#f1e3c4', TAKEN = C.red, TOUCH = C.yellow;
    k.platform(11.4, 6.5, '#dfe6d6', Y);
    // Nhà cắt nóc: tường ngoài dày, vách trong thấp, khung cửa ở giữa mỗi phòng
    const wall = [[G.box(9.3, 1.25, .26), C.navy, 1, Y + .62, -2.98], [G.box(.26, 1.25, 2.2), C.navy, -3.62, Y + .62, -1.9], [G.box(.26, .8, 2.2), C.navy, -3.62, Y + .4, 1.9], [G.box(.26, .5, 6.2), C.navy, 5.62, Y + .25, 0], [G.box(9.3, .3, .26), C.navy, 1, Y + .15, 2.98], [G.box(9, .03, 1.44, .01), '#e2d3b0', 1, Y + .02, 0]];
    for (const s of [-1, 1]) {
      for (const x of [-.5, 2.5]) wall.push([G.box(.12, W, 2.15, .03), C.white, x, Y + W / 2, s * 1.85]);
      for (const x of [-2, 1, 4]) wall.push([G.box(1, W, .12, .03), C.white, x - 1, Y + W / 2, s * D], [G.box(1, W, .12, .03), C.white, x + 1, Y + W / 2, s * D], [G.box(.1, 1.12, .16, .03), C.wood, x - .5, Y + .56, s * D], [G.box(.1, 1.12, .16, .03), C.wood, x + .5, Y + .56, s * D], [G.box(1.1, .1, .16, .03), C.wood, x, Y + 1.14, s * D]);
    }
    k.build(wall);
    const floor = k.many(G.box(2.9, .05, 2.1, .02), 6, { shadow: false }); for (let i = 0; i < 6; i++) floor.set(i, X[i], Y + .02, S(i) * 1.85);
    // Đồ nghề từng phòng
    const P = [[G.box(.95, .5, .6, .06), C.dark, -1.5, .3, -2.3], [G.cyl(.2, .2, .5), C.white, -1.5, .68, -2.38, { rz: Math.PI / 2 }], [G.box(.5, .02, .6, .01), '#ffffff', -1.5, .42, -1.8, { rx: .5 }], [G.box(.3, .03, .2, .01), C.dark, -1.5, .4, -1.72, { rx: .5 }],
      [G.box(1.1, .45, .55, .04), C.wood, 1.45, .25, -2.25], [G.box(.42, .16, .34, .01), '#ffffff', 1.25, .55, -2.25], [G.box(.34, .06, .28, .01), C.mint, 1.75, .5, -2.2], [G.box(.42, .16, .34, .01), C.sky, 1.27, .7, -2.25, { ry: .3 }],
      [G.box(1.5, 1.1, .4, .03), C.woodDark, 4.4, .56, -2.6],
      [G.box(.8, .6, .55, .08), C.blue, -1.45, .32, 2.1], [G.box(.5, .32, .05, .01), '#ffffff', -1.45, .72, 2.12, { rx: -.5 }], [G.cone(.18, .02, 3), C.orange, -1.45, .77, 2.14, { rx: 1.07, ry: Math.PI }],
      [G.box(.9, .4, .6, .05), C.white, 1.5, .22, 2.1], [G.box(.55, .3, .3, .04), C.dark, 1.35, .55, 2.05, { rx: -.2 }], [G.cyl(.13, .13, .24), C.yellow, 1.8, .55, 2.15],
      [G.box(1.4, .85, .45, .04), C.steel, 4.4, .44, 2.05]];
    for (let i = 0; i < 9; i++) P.push([G.box(.12, .26, .3, .01), [C.sky, C.pink, C.yellow, C.mint, C.white][i * 3 % 5], 3.82 + i * .145, i % 2 ? .78 : .76, -2.5], [G.box(.12, .26, .3, .01), [C.mint, C.orange, C.white, C.sky, C.pink][i * 2 % 5], 3.82 + i * .145, .32, -2.5]);
    for (let i = 0; i < 8; i++) P.push([G.box(.29, .34, .04, .02), [C.mint, C.sky, C.white, C.orange][(i * 3 + (i >> 2)) % 4], 3.9 + (i % 4) * .33, .25 + (i >> 2) * .38, 2.29], [G.sph(.03, 6), C.dark, 4 + (i % 4) * .33, .25 + (i >> 2) * .38, 2.32]);
    k.build(P).position.y = Y;
    const staff = k.crowd(6), seat = i => [X[i] - 1.02, S(i) * 2.05];
    // Cửa trong, đèn đầu đọc thẻ, cổng ngoài
    const doors = k.many([[G.box(.88, 1.02, .08, .03), C.sky, .44, .53, 0], [G.sph(.05, 8), C.navy, .76, .52, .06], [G.sph(.05, 8), C.navy, .76, .52, -.06]], 6), ang = [0, 0, 0, 0, 0, 0];
    const lamp = k.many(G.box(.2, .26, .1, .03), 6, { glow: true });
    const setDoor = (i, a) => { ang[i] = a; doors.set(i, X[i] - .44, Y, S(i) * D, 1, a); }, OPEN = i => -S(i) * 1.72;
    const swing = (i, to, ms = 240) => { const a = ang[i]; return k.tween(ms, t => setDoor(i, a + (to - a) * t)); };
    const gate = k.build([[G.box(.5, 1.6, .46, .06), C.steel, 0, .8, -1.02], [G.box(.5, 1.6, .46, .06), C.steel, 0, .8, 1.02], [G.box(.62, .36, 2.6, .08), C.dark, 0, 1.7, 0], [G.box(.04, .12, 1.7, .02), C.yellow, -.32, 1.7, 0, { f: 'glow' }]]); gate.position.set(-3.65, Y, 0);
    const leaf = k.build([[G.box(.24, 1.5, 1.62, .05), '#6d7f7a', 0, .75, 0], [G.box(.3, .14, 1.62, .03), C.dark, 0, .3, 0], [G.box(.3, .14, 1.62, .03), C.dark, 0, 1.2, 0], [G.torus(.26, .05), C.yellow, -.17, .75, 0, { ry: Math.PI / 2 }], [G.box(.06, .05, .5, .01), C.yellow, -.17, .75, 0]]); leaf.position.set(-3.65, Y, 0);
    const guard = k.person(C.blue, { hat: 'cap', hatColor: C.navy }); guard.position.set(-4.35, Y, 1.35); guard.rotation.y = -1; guard.scale.setScalar(1.05);
    // Kẻ trộm, gói hàng nó nấp, và hai tấm thẻ giơ lên ở mỗi cửa
    const thief = k.build([[G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), '#3c3a44', 0, 0, 0], [G.sph(.21), '#ffd2ab', 0, .87, 0], [G.dome(.23), C.red, 0, .92, -.01, { rx: -.12 }], [G.sph(.07, 8), C.red, 0, 1.16, 0], [G.box(.36, .11, .2, .04), '#26252c', 0, .87, .11], [G.sph(.03, 8), '#ffffff', -.08, .88, .21], [G.sph(.03, 8), '#ffffff', .08, .88, .21]]); thief.scale.setScalar(1.12);
    const crate = k.crate(C.wood, .72), card = c => { const g = k.build([[G.box(.78, .52, .05, .04), '#ffffff', 0, 0, 0], [G.box(.78, .15, .06, .02), c, 0, .185, 0], [G.box(.2, .25, .06, .02), C.dark, -.21, -.07, 0], [G.box(.3, .05, .06, .01), C.steel, .14, -.01, 0], [G.box(.3, .05, .06, .01), C.steel, .14, -.13, 0]]); g.rotation.set(-.5, AZ, 0); g.visible = false; return g; };
    const mine = card(C.yellow), theirs = card(C.mint), old = card(C.steel);

    let mode = 'open', sel = 0, hit = 0;
    const lb = NAME.map((n, i) => k.explain([X[i], i < 3 ? 1.3 : .1, i < 3 ? -2.98 : 3.15], n, () => mode === 'right' ? `its badge opens ${CAN[i].map(j => NAME[j]).join(', ') || 'only its own room, no other door'}.` : WHAT[i], { y: 0 }));
    k.explain(gate, 'Front gate', () => mode === 'open' ? 'very strong, but the only checkpoint. Past it, you can go anywhere.' : 'still here. It\'s just no longer the only checkpoint.', { y: 2.05 });
    const tl = k.explain(thief, 'Thief', () => mode === 'open' ? 'once inside, is trusted and never questioned.' : 'holds the real badge of the taken room, not a fake.', { y: 1.45, tone: 'hot' });
    k.explain(guard, 'Guard', 'only checks at the front gate, sees nothing inside.', { y: 1.5 }).show(false);
    const stats = () => { k.stat('hit', hit + '/5', hit > 3 ? 'bad' : ''); k.stat('card', mode === 'open' ? 0 : 6); k.stat('rule', mode === 'right' ? RULES : 0); };
    const show = (o, on) => { o.visible = on; if (o === thief) tl.show(on); };
    const reset = () => {
      hit = 0;
      for (let i = 0; i < 6; i++) { floor.color(i, FLOOR); staff.set(i, ...seat(i), S(i) < 0 ? .35 : 2.6, .92, Y + .03); staff.color(i, [C.pink, C.mint, C.purple, C.sky, C.yellow, C.orange][i]); setDoor(i, mode === 'open' ? OPEN(i) : 0); lamp.set(i, X[i] + .7, Y + .72, S(i) * D + .1, mode === 'open' ? 0 : 1).color(i, C.yellow); lb[i].cls(i === sel ? 'yel' : ''); }
      leaf.position.y = Y; crate.visible = mine.visible = theirs.visible = old.visible = false; show(thief, false); stats();
    };
    const v = new THREE.Vector3();
    const walk = (o, pts, ms) => { const p = k.path(pts.filter((a, i) => !i || Math.hypot(a[0] - pts[i - 1][0], a[1] - pts[i - 1][1]) > .05).map(a => [a[0], Y + .05, a[1]])); return k.tween(ms, t => { p.at(t, v); const dx = v.x - o.position.x, dz = v.z - o.position.z; if (o !== crate && dx * dx + dz * dz > 1e-5) o.rotation.y = Math.atan2(dx, dz); o.position.copy(v); }, k.ease.lin); };
    const take = (i, c = TAKEN) => { floor.color(i, c); lb[i].cls(c === TAKEN ? 'hot' : 'yel'); if (c === TAKEN) staff.color(i, C.red); k.puff([X[i], .5, S(i) * 1.6], { color: c, n: 9 }); };
    // Hai bên cùng giơ thẻ trước cửa i
    const check = async (i, a = mine) => { a.visible = theirs.visible = true; await k.tween(260, t => { a.position.set(X[i] - .44, Y + 1 + t * .75, S(i) * D + .2); theirs.position.set(X[i] + .44, Y + 1 + t * .75, S(i) * D + .2); a.scale.setScalar(t * 1.05 + .01); theirs.scale.setScalar(t * 1.05 + .01); }, k.ease.back); await k.wait(130); };
    const lower = () => { mine.visible = theirs.visible = old.visible = false; };
    const attack = () => k.run(async () => {
      const me = NAME[sel], home = [X[sel], S(sel) * 1.45];
      reset(); thief.position.set(-5.5, Y, 0); show(thief, true);
      k.note('The thief pushes the front gate. It\'s very strong, no way in.');
      await walk(thief, [[-5.5, .1], [-4.6, .1]], 420); k.puff([-4, 1, 0], { color: [C.yellow, C.white], n: 9 }); await k.shake(leaf, 420, .05); await k.wait(150);
      k.note(`They hide in a parcel sent to ${me}. The papers are fine, so the gate lets it in.`);
      show(thief, false); crate.position.set(-4.7, Y, 0); crate.visible = true; k.puff([-4.7, .8, 0], { color: C.wood, n: 8 });
      await k.move(leaf, { y: Y + 1.45 }, 260); if (mode !== 'open') swing(sel, OPEN(sel));
      await walk(crate, [[-4.7, 0], [X[sel] - .4, 0], home], 850); k.move(leaf, { y: Y }, 300);
      thief.position.set(...[home[0], Y, home[1]]); show(thief, true); crate.position.set(X[sel] + .9, Y + .04, S(sel) * 1.25); take(sel); await k.wait(380);
      k.note(mode === 'open' ? 'Inside, every door is wide open. Nobody asks who this is.' : mode === 'card' ? `Every door checks badges. But they hold the real badge of ${me}.` : `The door checks the badge, then asks: may ${me} come in here?`);
      let at = [X[sel], 0], in0 = true;
      for (const j of [0, 1, 2, 3, 4, 5].filter(j => j !== sel).sort((a, b) => Math.abs(X[a] - X[sel]) - Math.abs(X[b] - X[sel]) || X[a] - X[b])) {
        const z = S(j), from = [thief.position.x, thief.position.z], hop = [from, ...(in0 ? [at] : []), [X[j], 0]];
        if (mode === 'open') await walk(thief, [...hop, [X[j], z * 1.4]], 760);
        else {
          await walk(thief, [...hop, [X[j], z * .22]], 400); await check(j);
          const ok = mode === 'card' || CAN[sel].includes(j); lamp.color(j, ok ? C.mint : C.red);
          if (!ok) { k.puff([X[j], 1, z * D], { color: C.red, n: 5, up: .8 }); lb[j].cls('good'); await k.wait(200); lower(); in0 = false; continue; }
          await swing(j, OPEN(j), 160); lower(); await walk(thief, [[X[j], z * .22], [X[j], z * 1.4]], 160);
        }
        hit++; take(j, mode === 'right' ? TOUCH : TAKEN); stats(); at = [X[j], 0]; in0 = true; await k.wait(90);
      }
      if (mode === 'open') k.note('All 5 other rooms are lost. No front gate can help now.', 'bad');
      else if (mode === 'card') k.note('Still all lost. A badge says who\'s calling, not what they may do.', 'bad');
      else if (hit > 1) k.note(`${me} must call ${hit} rooms, so it spreads to ${hit}, one job each. Guard this room harder.`);
      else if (hit) k.note(`It only reaches ${NAME[CAN[sel][0]]}, for one job. The other four doors stay shut and alarm.`, 'good');
      else k.note('It goes nowhere. But this room\'s records leaked, and badges can\'t help.');
    });
    const expire = () => k.run(async () => {
      reset(); if (mode === 'open') return k.note('No badges in use, so nothing expires. But anyone can enter any room.');
      const go = (z0, z1, ms) => k.tween(ms, t => staff.set(1, 1, z0 + (z1 - z0) * t, 0, .92, Y + .03));
      k.note('A customer pays. Rentals calls Payments as on any day.'); await swing(1, OPEN(1)); await go(-1.8, .1, 700);
      await check(4, old); lamp.color(4, C.red); floor.color(4, '#a9aca4'); lb[4].cls('hot'); lb[4].text('Door stays shut'); k.puff([1, 1, D], { color: C.steel, n: 8 });
      k.note('The badge expired last night. Right caller, door still shut, no payments.', 'bad'); await k.wait(2300); lower();
      k.note('With a machine renewing badges early, nobody has to remember.', 'good'); await check(4); lamp.color(4, C.mint); lb[4].cls('good'); lb[4].text(NAME[4]); floor.color(4, FLOOR); k.puff(mine.position, { color: C.mint, n: 10 });
      await swing(4, OPEN(4)); lower(); await go(.1, 1.3, 420);
    });
    const clear = () => { lb[4].text(NAME[4]); }, start = f => { clear(); f(); };
    k.run(async () => reset());

    return {
      fit: { center: [0, .55, .05], box: [11.2, 1.7, 6.2], az: AZ, pol: .74, phone: { center: [0, .55, .35], box: [11, 1.5, 6.4], az: .1, pol: .58 }, tall: { box: [11.2, 1.5, 6], az: .1, pol: .54 } },
      stats: [['hit', 'Rooms reached'], ['card', 'Badges to renew'], ['rule', 'Rules to keep']],
      controls: [
        { type: 'seg', id: 'mode', options: [['open', 'Gate only'], ['card', 'Two-way badges'], ['right', 'Badge + rules']], value: 'open' },
        { type: 'btn', id: 'go', label: 'Take a room', main: true },
        { type: 'btn', id: 'sel', label: 'Change room' },
        { type: 'btn', id: 'old', label: 'Badge expires' },
      ],
      hello: 'The front gate is strong. Press “Take a room” and see what one room gives.',
      on(id, x) {
        if (id === 'go') return start(attack); if (id === 'old') return start(expire);
        if (id === 'mode') mode = x; else sel = (sel + 1) % 6;
        start(() => k.run(async () => reset()));
        k.note(id === 'sel' ? `This time the thief will slip into the ${NAME[sel]} room.` : mode === 'open' ? 'One checkpoint at the gate. Inside, everyone trusts everyone.' : mode === 'card' ? 'Every room has a badge. When they call, both sides check.' : 'After the badge, check the list: which doors may this badge open.');
      },
      tick(dt, t) { thief.children[0].position.y = Math.abs(Math.sin(t * 7)) * .05; guard.children[0].position.y = Math.abs(Math.sin(t * 2)) * .02; },
    };
  },
};
