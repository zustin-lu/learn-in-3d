export default {
  real: 'Uniforms and key rings',
  map: [['Maintenance and support vests', 'Vai (role)'], ['The key ring goes with the vest', 'Permissions given to roles'], ['With no vest, every door is shut', 'Deny by default'], ['Right building, right shift', 'ABAC: check attributes too']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'I used to hand each of you a fistful of keys, then forget to get them back when you left. Now the keys hang on a vest: the cleaning vest opens the broom cupboard, the library vest opens the books. No vest, nothing opens.',
  kid: ['Why not just give each child keys? Isn\'t that faster?',
    ['With so many children, I can\'t remember who holds which key, or to ask for them back.', '“I forget to give toys back too!”'],
    ['Because RBAC gives permissions to roles, so removing a role removes all its rights.', '“What\'s an R-back?” Correct, but Na only needs to picture a vest with a key ring on it.'],
    ['Because loose keys snap easily, and keys on a vest last longer so we buy fewer.', '“So buy better keys and we\'re done?” Keys don\'t break. The hard part is knowing who has what.']],
  gaps: [
    ['What if a new door is built and nobody says who can enter?', 'Then it\'s shut to everyone, and whoever needs it will ask. Leave it open and nobody tells you there\'s a hole.'],
    ['Does the maintenance vest open every building?', 'If you only look at the vest, yes. To be stricter, also ask: do you look after this building, and are you on shift?', 'Press “Go to building B” under “By role”, then under “Add conditions”.'],
    ['So can we just make lots of vests, one for every job?', 'Don\'t. Too many vests get as messy as loose keys. Keep a few, and ask extra conditions where things differ.'],
  ],
  when: ['Lots of staff, with work clearly split into groups', 'Admin pages: refunds, price changes, opening lockers for customers', 'Company customers who split managers and staff themselves'],
  cost: ['If each exception becomes a new role, you end up with hundreds (role explosion)', 'Changing a role\'s rights changes it for everyone with that role', 'More conditions make it harder to answer: who can open this door?'],
  numbers: [['30 people, 8 loose rights each', '240 lines'], ['Same, using 4 roles', '62 lines'], ['Review who holds which role, usually', 'every 3 to 6 months']],
  say: 'I give permissions to roles, roles to people, and deny by default. Code asks “may they refund”, not the role name, so new roles need no code change. For right building and shift I add conditions (ABAC) rather than more roles. The cost is regular role reviews, and more rules are harder to audit.',
  deep: [
    ['Should code check the role or the permission?', 'The permission, such as “can refund”, and let the role table answer. Scatter “if manager” everywhere and adding a role means fixing them all, and one miss is a hole. And check on the server, because hiding a button only tidies the screen.'],
    ['When is RBAC not enough?', 'When the answer depends on the item or the moment: which building the locker is in, whether you\'re on shift, how big the refund is. Then add attributes (ABAC) or relationships between people and things (ReBAC). Usually keep RBAC as the coarse layer plus a few conditions, since a forest of ABAC rules is very hard to audit.'],
    ['The role was removed, so why can they still do it?', 'Usually the role is stored in a JWT or a cache, so it holds until that expires. For sensitive actions like refunds, look up the permission at the moment, and keep tokens short-lived. Also check for rights given one by one outside any role.'],
  ],
  quiz: [
    { q: 'The accountant needs to see orders but not refund. Only the “manager” role sees orders now. What do you do?', a: ['Lend the manager role, say no refunds', 'Add an accountant role that only views', 'Grant each accountant the view right'], ok: 1, why: 'The new role does exactly one job, and the next hire just gets the role. The manager role gives too much, and a warning stops nobody. Loose grants are easy to forget when people change jobs.' },
    { q: 'You add an “export customer list” API and forget to say who may call it. What should the system do?', a: ['Refuse everyone until it\'s declared', 'Let anyone who\'s logged in call it', 'Allow it and log it to review later'], ok: 0, why: 'Forget with it closed and someone asks, then a few minutes fixes it. Forget with it open and the customer list leaks with nobody telling you. A log only says so afterwards.' },
    { q: 'A maintenance worker may only open lockers in their own building. There are 40 buildings. What\'s neatest?', a: ['Make 40 roles, one for each building', 'One maintenance role for all 40', 'One role, plus a right-building rule'], ok: 2, why: 'The building is an attribute of both person and locker, so compare them. With 40 roles, one rights change means 40 edits. One role for all 40 means one leaked account exposes everything.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, N = 7, BINH = 0, TU = 1, VY = 6, FZ = 1.15, DX = [-1.95, .05, 2.05, 4.45], DZ = -1.42, RED = C.red;
    const JOB = [C.mint, C.mint, C.sky, C.sky, C.sky, C.purple, C.mint], sx = i => -4.75 + i * 1.32;
    k.platform(11.4, 4.7, '#f0dcc4', Y);
    // Tòa A: tường ba cửa. Tòa B: ban đêm, có trăng
    const frame = x => [G.box(1.46, 2.16, .1, .03), C.wood, x, 1.08, 0];
    k.build([[G.box(6.1, 2.75, .3, .05), C.white, .05, 1.38, -.2], [G.box(6.3, .16, .62, .04), C.orange, .05, 2.8, -.12], ...DX.slice(0, 3).map(frame), [G.box(2.05, 3.05, .7, .06), '#566a8c', 4.45, 1.53, -.4], [G.box(2.2, .14, .84, .04), C.navy, 4.45, 3.1, -.4], [G.box(1.46, 2.16, .1, .03), C.navy, 4.45, 1.08, 0],
      ...[-.6, 0, .6].map(x => [G.box(.34, .34, .03, .02), x ? '#3d4d69' : C.yellow, 4.45 + x, 2.62, -.03, { f: x ? 'soft' : 'glow' }])]).position.set(0, Y, DZ);
    const inside = k.many(G.box(1.2, 1.94, .03, .01), 4, { glow: true }), DARK = '#33433f';
    const doors = DX.map((x, i) => { const g = k.build([[G.box(1.2, 1.94, .08, .03), i < 3 ? '#e6cfa9' : '#7f93b5', .6, .97, 0], [G.box(.9, .7, .03, .02), i < 3 ? '#d9bd92' : '#6d82a6', .6, .5, .04], [G.sph(.075, 12), C.yellow, 1.04, .95, .07]], 'rdoor' + (i < 3 ? 'a' : 'b')); g.position.set(x - .6, Y + .02, DZ + .1); return g; });
    // Chấm màu trên khung cửa: vai nào được vào
    const dots = k.build([[0, C.mint, -.2], [0, C.purple, .2], [1, C.sky, -.2], [1, C.purple, .2], [2, C.purple, 0], [3, C.mint, -.2], [3, C.purple, .2]].map(([d, c, x]) => [G.cyl(.13, .13, .06, 20), c, DX[d] + x, 2.33, DZ, { rx: Math.PI / 2 }])); dots.position.y = Y;
    // Móc áo: ba áo, mỗi áo một chùm chìa
    const ring = x => [[G.torus(.13, .035), C.yellow, x, .62, .3], ...[-.5, 0, .5].map(a => [G.box(.06, .28, .04, .015), C.yellow, x + Math.sin(a) * .2, .45 - Math.cos(a) * .07, .3, { rz: a }])];
    const cloth = G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), rack = k.build([[G.cyl(.05, .05, 1.9, 10), C.woodDark, -.98, .95, 0], [G.cyl(.05, .05, 1.9, 10), C.woodDark, .98, .95, 0], [G.cyl(.05, .05, 2.05, 10), C.woodDark, 0, 1.86, 0, { rz: Math.PI / 2 }], ...[C.mint, C.sky, C.purple].flatMap((c, i) => { const x = (i - 1) * .64; return [[cloth, c, x, .78, 0, { s: 1.08 }], [G.torus(.1, .025), C.steel, x, 1.66, 0], ...ring(x)]; })]);
    const RX = -4.35, RZ = -1.15; rack.position.set(RX, Y, RZ);
    const coat = k.build([[cloth, C.mint, 0, 0, 0, { s: 1.08 }], ...ring(0).map(p => [p[0], p[1], p[2], p[3] - .3, p[4], p[5]])]); coat.visible = false;
    // Người và chìa lẻ
    const crew = k.crowd(N), P = Array.from({ length: N }, () => ({ x: 0, z: 0, y: 0 })), has = Array.from({ length: N }, () => Array(5).fill(false));
    const keys = k.many([[new THREE.TorusGeometry(.1, .036, 6, 16), C.yellow, 0, .16, 0], [G.box(.055, .28, .05, .015), C.yellow, 0, -.06, 0], [new THREE.BoxGeometry(.1, .045, .045), C.yellow, .05, -.17, 0]], N * 5);
    const spot = (i, j) => [P[i].x + (j - 2) * .235, Y + 1.42 - Math.abs(j - 2) * .07, P[i].z + .05];
    const put = i => { crew.set(i, P[i].x, P[i].z, P[i].ry || 0, P[i].s, Y + (P[i].y || 0)); for (let j = 0; j < 5; j++) has[i][j] ? keys.set(i * 5 + j, ...spot(i, j), .95) : keys.hide(i * 5 + j); };
    const walk = (i, x, z, ms) => { const p = P[i], a = p.x, b = p.z; p.ry = x > a ? 1.35 : -1.35; return k.tween(ms, t => { p.x = a + (x - a) * t; p.z = b + (z - b) * t; p.y = Math.abs(Math.sin(t * ms / 90)) * .06 * (t < 1); if (t === 1) p.ry = 0; put(i); anc[i]?.position.set(p.x, 0, p.z); }); };
    const anc = { [BINH]: k.group(), [TU]: k.group(), [VY]: k.group() };
    const panel = k.sign('', 2.5, 1.62, { bg: '#fffaf0' }); panel.position.set(2.2, 2.1, .7);

    let mode = 'key', nk = 0, left = 0, bad = 0;
    k.explain(rack, 'Coat rack', () => mode === 'key' ? 'not used yet. Whoever needs a door gets that door\'s key.' : 'three roles, three vests. Each vest comes with a ring of keys.', { y: 2.3 });
    [['Open lockers', 'opens a stuck locker for a customer. Maintenance and managers may.'], ['View orders', 'sees a customer\'s rentals. Support and managers.'], ['Refunds', 'gives the customer money back. Managers only.'], ['Building B, night', 'another building\'s lockers. Binh doesn\'t look after it, and the shift is over.']].forEach(([n, t], i) => k.explain(doors[i], n, t, { x: .6, y: i < 3 ? 2.98 : 3.3 }));
    const lT = k.explain(anc[TU], 'Tu', () => mode === 'key' ? 'holds 5 loose keys. When leaving, you must remember to get all 5.' : 'wears the maintenance vest. Hand back the vest and the whole ring goes too.', { y: 1.9, tone: 'yel' });
    const lB = k.explain(anc[BINH], 'Binh', 'maintenance, looks after building A, day shift.', { y: 1.35 }).show(false), lV = k.label(anc[VY], 'Vy', { y: 1.9, tone: 'yel' }).show(false), deny = k.label([DX[0], 1.72, DZ + .3], 'No role', { tone: 'good' }).show(false);
    const stats = () => { k.stat('keys', mode === 'key' ? nk + ' keys' : '3 rings', mode === 'key' ? '' : 'good'); k.stat('left', left, left ? 'bad' : ''); k.stat('bad', bad, bad ? 'bad' : ''); };
    const reset = () => {
      nk = 30; left = bad = 0; coat.visible = panel.visible = false; lB.show(false).text('Binh, building A'); lV.show(false); lT.show(true); deny.show(false);
      for (let i = 0; i < N; i++) { Object.assign(P[i], { x: sx(i), z: FZ, y: 0, ry: 0, s: i === VY ? 0 : 1 }); has[i].fill(mode === 'key' && i !== VY); put(i); crew.color(i, mode === 'key' ? C.gray : JOB[i]); anc[i]?.position.set(P[i].x, 0, FZ); }
      doors.forEach((d, i) => { d.rotation.y = 0; inside.set(i, DX[i], Y + .99, DZ + .04).color(i, DARK); }); stats();
    };
    const open = async (i, c) => { inside.color(i, c); if (c === RED) { bad++; stats(); } await k.move(doors[i], { ry: -1.8 }, 520, k.ease.out); };
    const rattle = i => k.tween(520, t => { doors[i].rotation.y = -Math.abs(Math.sin(t * 12.5)) * .07 * (t < 1); }, k.ease.lin);
    const fly = (i, a, b, ms, s = .95) => k.tween(ms, t => keys.set(i, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * .7, a[2] + (b[2] - a[2]) * t, s));
    const quit = () => k.run(async () => {
      reset();
      if (mode === 'key') {
        k.note('Tu quits. You have to collect the keys one by one.'); await k.wait(350);
        for (const j of [4, 3, 1]) { has[TU][j] = false; await fly(TU * 5 + j, spot(TU, j), [RX + .3, Y + 1.2, RZ + .4], 430); keys.hide(TU * 5 + j); nk--; stats(); }
        left = 2; stats(); k.note('2 keys left, and nobody remembers Tu has them.'); await walk(TU, -5, 2, 600); await k.wait(900);
        k.note('A month later, Tu comes back.'); await walk(TU, DX[0] + .5, -.5, 1000); await open(0, RED); k.note('Tu can still open customers\' lockers, all over two missed keys.', 'bad'); return;
      }
      k.note('Tu quits, hands back the vest, and the key ring goes with it.'); await k.wait(300); crew.color(TU, '#e9e4d8'); coat.visible = true; coat.position.set(P[TU].x, Y, FZ); coat.scale.setScalar(1);
      await k.hop(coat, { x: RX - .64, y: Y + .78, z: RZ + .1 }, .9, 800); coat.visible = false; await walk(TU, -5, 2, 600); await k.wait(500);
      k.note('A month later, Tu comes back.'); await walk(TU, DX[0] + .5, -.5, 1000); await rattle(0); deny.show(true); k.note('No role means closed by default. Nothing to remember.', 'good');
    });
    const join = () => k.run(async () => {
      reset(); P[VY].s = 1; P[VY].x = 5.3; put(VY); anc[VY].position.x = 5.3; lV.show(true); crew.color(VY, '#e9e4d8'); await walk(VY, sx(VY), FZ, 600);
      if (mode === 'key') {
        k.note('Vy joins maintenance. “Just give the same as the person next door.”'); await k.wait(500);
        for (let j = 0; j < 5; j++) { await fly(VY * 5 + j, spot(5, j), spot(VY, j), 330); has[VY][j] = true; put(VY); nk++; stats(); }
        k.note('The person next door is a manager, so Vy gets the refund key too.', 'bad'); await walk(VY, DX[2] + .46, -.5, 800); await open(2, RED); return;
      }
      k.note('Vy joins maintenance and just puts on a vest.'); coat.visible = true; coat.position.set(RX - .64, Y + .78, RZ + .1); await k.hop(coat, { x: sx(VY), y: Y, z: FZ }, 1.6, 1000); coat.visible = false; crew.color(VY, C.mint);
      await walk(VY, DX[2] + .46, -.5, 700); await rattle(2); k.note('One vest gives all the keys for the job, and no refund key.', 'good');
    });
    const away = () => k.run(async () => {
      reset(); lT.show(false); lB.show(true); k.note('At midnight, Binh from building A goes to open a locker in B.'); await walk(BINH, DX[3] - .1, -.3, 1500); await k.wait(250);
      if (mode === 'key') { await open(3, RED); k.note('Every key works at any hour. A key can\'t tell the time.', 'bad'); return; }
      if (mode === 'role') { k.note('Right vest, so the door opens.'); await open(3, RED); await k.wait(500); k.note('Right role, still wrong: not Binh\'s building, and the shift is over.', 'bad'); return; }
      const L = ['Role: maintenance', 'Building: looks after A', 'Time: off shift'], m = ['✓ ', '✗ ', '✗ ']; lB.text('Binh'); panel.visible = true; panel.set(L.join('\n')); await k.move(panel, { s: 1 }, 1); k.note('The door also asks: which building, what time?');
      for (let i = 0; i < 3; i++) { await k.wait(480); panel.set(L.map((s, q) => (q <= i ? m[q] : '') + s).join('\n'), i ? '#f6d5cc' : '#fffaf0'); }
      await rattle(3); k.note('Right role, wrong building and shift. The door stays shut.', 'good');
    });
    const setup = () => { const g = mode === 'key'; k.state(rack, g ? 'ghost' : null); dots.visible = !g; k.run(async () => reset()); lT.y = lV.y = lB.y = g ? 1.9 : 1.35; };
    setup();

    return {
      fit: { center: [0, 1.6, 0], box: [10.9, 3.7, 3.6], az: 0, pol: 1.1, tall: { box: [10.9, 3.6, 3], az: 0, pol: 1.06 } },
      stats: [['keys', 'To manage'], ['left', 'Unreturned keys'], ['bad', 'Wrong opens']],
      controls: [
        { type: 'seg', id: 'mode', options: [['key', 'Loose keys'], ['role', 'By role'], ['abac', 'Add conditions']], value: 'key' },
        { type: 'btn', id: 'quit', label: 'Tu quits', main: true },
        { type: 'btn', id: 'join', label: 'New hire' },
        { type: 'btn', id: 'away', label: 'Go to building B' },
      ],
      hello: '6 people with 5 loose keys each. Press “Tu quits” and see.',
      on(id, v) {
        if (id === 'mode') { mode = v; setup(); k.note(v === 'key' ? 'Everyone gets the keys they need. Let Tu quit and watch.' : v === 'role' ? 'Keys hang on vests, given by job. Let Tu quit again.' : 'Even the right vest is asked which building and time. Try going to B.'); }
        if (id === 'quit') quit(); if (id === 'join') join(); if (id === 'away') away();
      },
    };
  },
};
