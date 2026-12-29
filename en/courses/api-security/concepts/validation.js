export default {
  real: 'A cutout stencil at the door',
  map: [['A board with exactly three holes', 'Schema: which fields, what types'], ['A slip that fits goes through', 'Only valid data reaches processing'], ['A strange box sticking out', 'Mass assignment: block unknown fields'], ['Slip returned, wrong box marked', '422 with a list of errors per field']],
  plain: 'By the storeroom door is a board with three holes. You lay your slip behind it. An empty hole, scribbles or a strange box sticking out, and I hand it straight back and point to the mistake. Only a perfect fit gets written down.',
  kid: ['Your app already reminds me to fill every box. Why check at the door too?',
    ['Because anyone can write their own slip without the app. So the door has to check for itself.', '“Oh, the app only reminds you to be nice!”'],
    ['Because requests can hit the endpoint directly, so the server side must validate against a schema.', '“End what?” Correct, but all hard words. Just say anyone can write their own slip.'],
    ['Because apps forget their reminders a lot. The door checks one more time just to be sure.', '“So if the app remembers well, drop the door check?” No. However good the app, a stranger can write a slip without it.']],
  gaps: [
    ['If there\'s a strange box, can\'t we ignore it and let it through?', 'One day that box says “I\'m the manager” and your records copy it. Only take the boxes you cut holes for.', 'Pick “Let all in” and “Extra field”, then press “Send slip”.'],
    ['If a slip has three mistakes, do you only tell me the first?', 'Tell them all at once. One at a time sends the customer back and forth three times.'],
    ['So if it fits, it\'s definitely right?', 'Not yet. The board only knows the boxes are filled and the right kind. Whether the locker is free, or yours, still has to be checked inside.', 'Pick “With stencil” and “All fields”, then press “Send slip”.'],
  ],
  when: ['Every slip from outside, even from your own app', 'Partner messages, webhooks and queues', 'Right at the door, before the database and money'],
  cost: ['The schema must change along with docs and apps', 'Too strict, and one new field breaks callers', 'No substitute for business rules and permission checks'],
  numbers: [['Readable, wrong fields', '422'], ['Can\'t read the slip', '400'], ['Slip too large', '413']],
  say: 'Outside data can\'t be trusted, so I check it at the door with a schema: all fields, right types, length limits. I copy only allowed fields, so nobody can give themselves a role. Errors come back all at once, field by field. Business rules and permissions are still checked inside. The cost: a new field means updating the schema.',
  deep: [
    ['An unknown field arrives. Reject it or silently ignore it?', 'Both block mass assignment, as long as you never copy the raw body into a record. Rejecting shows the caller a mistyped field name at once, which suits writes. Ignoring makes it easier to add fields when a new app calls an old server. Pick one and document it.'],
    ['You check at the door. Can you drop database constraints?', 'No. Two valid requests arriving together can still grab the same locker, and only a unique constraint, or a row lock in a transaction, stops that. A transaction alone without the lock still lets it through. Data also enters by other routes, like background jobs and migrations.'],
    ['Does checking at the door stop SQL injection and XSS?', 'Only partly. A real name can contain an apostrophe, so blocking characters both misses things and rejects innocent people. The real cure: parameterized queries when talking to the database, and context-aware encoding when displaying.'],
  ],
  quiz: [
    { q: 'The app already blocks empty fields before sending. Must the server check again?', a: ['No, checking twice just wastes time', 'Yes, anyone can call the API directly', 'Only for customers on old app versions'], ok: 1, why: 'The app is in the customer\'s hands, so it can be modified, and calling the API needs no app. Checking in the app saves waiting, but the server check is the real gate. So it applies to old and new apps alike.' },
    { q: 'A rename request includes an extra field, role: manager. What\'s the safest block?', a: ['Copy only the fields that may be edited', 'Copy the whole request, then delete the role', 'Hide the role field on the rename screen'], ok: 0, why: 'An allow list blocks even fields you haven\'t thought of. Deleting bad fields one by one means forgetting the next new column. Hiding it on screen doesn\'t stop anyone calling the API directly.' },
    { q: 'A request has both a bad phone number and bad hours. What\'s the right reply?', a: ['422, reporting only the first bad field found', '500, asking them to try again later', '422, listing both of the bad fields'], ok: 2, why: 'List them all and the customer fixes once. One at a time costs them another round. 500 blames the server, so the app resends the same thing and fails again.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X0 = -3.18, KX = 3.75, RY = [1.72, 1.12, .52], EY = 2.36;
    k.platform(11.6, 4.4, '#e3dcc8', Y);
    k.build([[G.box(6.6, .26, .8, .08), C.dark, -1.35, .27, 0], [G.box(6.4, .04, .5, .01), C.steel, -1.35, .4, 0], [G.box(6.64, .07, .07, .02), C.yellow, -1.35, .38, .4]]);
    const me = k.person(C.pink, { hair: '#4b2f2a' }); me.position.set(-5, Y, 1.05); me.rotation.y = .8; me.scale.setScalar(1.3);
    // Tờ phiếu: ba ô, thêm một ô lạ thò lên trên
    const card = k.group(k.build([[G.box(2.56, 1.92, .08, .06), C.paper, 0, 1.12, 0]])), extra = k.build([[G.box(2.56, .66, .08, .06), C.paper, 0, EY, 0]]); card.add(extra);
    const cell = (y, p) => { const s = k.sign('', 2.3, .5, { bg: '#fffaf0' }); p.add(s); s.position.set(0, y, .05); return s; };
    const rows = RY.map(y => cell(y, card)), odd = cell(EY, extra), stamp = k.sign('422', .95, .5, { bg: C.red, fg: C.white }); card.add(stamp); stamp.position.set(-1.42, 1.12, .64); stamp.rotation.z = .16;
    // Tấm khuôn đục ba lỗ, đứng ngay trước đường phiếu đi
    const bars = [2.1, 1.42, .82, .17].map((y, i) => [G.box(3.2, i % 3 ? .1 : .16, .1, .03), C.blue, 0, y, .17]), plate = k.build([...bars, [G.box(.36, 2.1, .1, .03), C.blue, -1.42, 1.13, .17], [G.box(.36, 2.1, .1, .03), C.blue, 1.42, 1.13, .17]]);
    plate.position.set(0, Y + .28, 0);
    k.build([-1.7, 1.7].flatMap(x => [[G.box(.28, 2.75, .28, .05), C.navy, x, Y + 1.37, .42], [G.sph(.17), C.yellow, x, Y + 2.86, .42]]));
    const lamp = k.many(G.sph(.12, 12), 3, { glow: true }), lit = (i, c) => lamp.set(i, 1.42, Y + .28 + RY[i], .27, mode === 'on' ? 1 : 0).color(i, c);
    // Kho: dãy tủ tám ngăn, trên nóc là cuốn sổ thuê
    const kho = k.build([[G.box(3.3, 1.36, .9, .06), C.white, 0, .68, 0], [G.box(3.1, 1.2, .04, .02), '#2b3a35', 0, .68, .45], [G.box(3.3, 2.06, .12, .05), C.wood, 0, 2.42, -.1], [G.box(3.1, 1.86, .04, .02), C.paper, 0, 2.42, -.03]]); kho.position.set(KX, Y, -.5);
    const doors = k.many([[G.box(.7, .54, .05, .02), C.sky, .35, 0, 0], [G.box(.05, .16, .06, .01), C.navy, .6, 0, .03]], 8), swing = a => { for (let i = 0; i < 8; i++) doors.set(i, KX - 1.5 + (i % 4) * .76, Y + .98 - (i >> 2) * .6, 0, 1, a); };
    const title = k.sign('Rentals', 2.9, .42, { bg: C.navy, fg: C.white }), lines = [0, 1, 2].map(() => k.sign('', 2.9, .42)); kho.add(title, ...lines); title.position.set(0, 3.1, 0); lines.forEach((s, i) => s.position.set(0, 2.62 - i * .47, 0));

    const KIND = {
      ok: { row: ['Phone: 0901…', 'Size: small', 'Hours: 2'], out: '0901…, small, 2 h', note: 'Three fields, all the right type.' },
      miss: { row: ['Phone: ……', 'Size: small', 'Hours: 2'], bad: 0, red: 'Phone: empty', out: '(empty), small, 2 h', note: 'The slip is missing a phone number.', hot: 'Send the code to whom?', end: 'A row in the records belongs to nobody. It only shows when the code has to be sent.', back: 'Turned back at the door: “Phone” is empty.' },
      type: { row: ['Phone: 0901…', 'Size: small', 'Hours: tomorrow'], bad: 2, red: 'Hours: “tomorrow”?', out: '0901…, small, “tomorrow” h', note: 'The hours box says “tomorrow” instead of a number.', hot: '$5 × “tomorrow” = ?', end: 'The billing hits “tomorrow” and stops dead. The revenue records break too.', back: 'Turned back at the door: “Hours” must be a number.' },
      odd: { row: ['Phone: 0901…', 'Size: small', 'Hours: 2'], bad: 3, red: 'Role: manager', out: '0901…, MANAGER', note: 'Someone added their own box, “Role: manager”.', hot: 'Opens every locker!', end: 'The records copy the strange box too. They made themselves manager and can open every locker.', back: 'Turned back at the door: there\'s no hole for “Role”.' },
    };
    let mode = 'off', kind = 'miss', list = [], n = { in: 0, bad: 0, back: 0 };
    const cl = k.explain(card, 'The slip', 'anyone can write one, so anything could be on it.', { y: 2.95 });
    const pl = k.explain(plate, 'The stencil', () => mode === 'off' ? 'not in use, so every slip goes straight into the database.' : 'has just three holes. Empty, wrong or extra boxes stick out.', { y: 2.75 });
    k.explain(kho, 'Database and rentals', 'believes whatever it\'s told. One bad row spoils everything after it.', { y: 3.75 });
    const hot = k.label([KX, Y + 1.42, .3], '', { tone: 'hot' }).show(false);
    k.tap(me, () => k.note('Customers: usually use the app, but can also write slips and send them straight in.'));

    const stats = () => { k.stat('in', n.in); k.stat('bad', n.bad, n.bad ? 'bad' : ''); k.stat('back', n.back, n.back ? 'good' : ''); };
    const write = () => lines.forEach((s, i) => { const e = list[i]; s.set(e ? e[0] : i || list.length ? '' : 'no rows yet', e?.[1] ? C.red : 'none', e ? e[1] ? C.white : C.navy : '#8d9c95'); });
    const ready = () => {
      const f = KIND[kind]; card.visible = true; cl.show(true); card.position.set(X0, Y + .28, 0); card.scale.setScalar(1); card.rotation.z = 0; rows.forEach((s, i) => s.set(f.row[i])); extra.visible = kind === 'odd'; odd.set('Role: manager'); stamp.visible = false;
      for (let i = 0; i < 3; i++) lit(i, '#dfe5dc'); hot.show(false); swing(0); k.state(kho, null); kho.position.x = KX; write(); stats();
    };
    const store = async f => {
      await k.hop(card, { x: KX, y: 1.9, z: .5 }, .8, 620); card.visible = false; cl.show(false);
      list = [[f.out, f.bad != null], ...list].slice(0, 3); n.in++; if (f.bad != null) n.bad++; write(); stats(); k.puff([KX, 2.6, 0], { color: f.bad != null ? C.red : C.mint, n: 12 });
    };
    const next = () => { card.position.set(X0, Y + .28, 0); card.visible = true; cl.show(true); return k.pop(card); }; // tờ kế tiếp, bấm gửi được ngay
    const send = () => k.run(async () => {
      const f = KIND[kind]; ready(); k.move(me, { rz: -.08 }, 200).then(() => k.move(me, { rz: 0 }, 300));
      if (mode === 'off') {
        k.note('The slip goes straight into the database, unchecked.'); await k.move(card, { x: 1.7 }, 1300); await store(f);
        if (f.bad == null) { k.note('Lucky this slip was right. Try a broken one.'); return next(); }
        k.note('The bad row is now in the records.', 'bad'); await k.wait(900); hot.text(f.hot).show(true);
        if (kind === 'odd') await k.tween(700, t => swing(-1.9 * t)); else { k.state(kho, 'hot'); await k.shake(kho, 600, .05); k.state(kho, null); }
        k.note(f.end, 'bad'); return next();
      }
      k.note('The slip slides behind the stencil and each box is checked.'); await k.move(card, { x: 0 }, 1000); await k.wait(150);
      for (let i = 0; i < 3; i++) { const no = i === f.bad; lit(i, no ? C.red : C.mint); if (no) { rows[i].set(f.red, C.red, C.white); await k.shake(rows[i], 380, .06); } else await k.wait(260); }
      if (f.bad === 3) { odd.set(f.red, C.red, C.white); await k.shake(extra, 480, .07); }
      if (f.bad == null) { k.note('All three holes fit. Through it goes.', 'good'); await k.wait(400); await k.move(card, { x: 1.9 }, 600); await store(f); rows.forEach((s, i) => s.set(f.row[i])); k.note('The records only take clean rows.', 'good'); return next(); }
      k.note(f.back, 'good'); stamp.visible = true; k.pop(stamp); await k.wait(1100); n.back++; stats();
      await k.move(card, { x: X0 }, 900); await k.hop(me, { y: Y }, .22, 320); k.note('The customer knows which box to fix. The database is untouched.', 'good');
    });
    const setMode = m => { mode = m; list = []; n = { in: 0, bad: 0, back: 0 }; k.state(plate, m === 'on' ? null : 'ghost'); pl.text(m === 'on' ? 'The stencil' : 'Door left open'); k.run(async () => ready()); };
    setMode('off');

    return {
      fit: { center: [.1, 1.95, 0], box: [11.2, 4, 3], az: .06, pol: 1.24, tall: { box: [11.3, 3.9, 2.2], az: .03, pol: 1.24 } },
      stats: [['in', 'Saved'], ['bad', 'Bad rows'], ['back', 'Turned back']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Let all in'], ['on', 'With stencil']], value: 'off' },
        { type: 'btn', id: 'go', label: 'Send slip', main: true },
        { type: 'seg', id: 'kind', label: 'The slip', options: [['miss', 'Missing field'], ['type', 'Wrong type'], ['odd', 'Extra field'], ['ok', 'All fields']], value: 'miss' },
      ],
      hello: 'The slip is missing a phone number. Press “Send slip” and check the records.',
      on(id, v) {
        if (id === 'go') return send();
        if (id === 'mode') { setMode(v); k.note(v === 'on' ? 'The door now has a three-hole stencil. Send the broken slip again.' : 'Nobody checks. Every slip goes straight into the records.'); return; }
        kind = v; k.run(async () => ready()); k.note(KIND[v].note);
      },
      tick(dt, t) { me.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
