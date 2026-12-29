export default {
  real: 'Tunneling from both ends',
  map: [['Two teams dig from memory', 'Each side reads the API its own way'], ['A drawing where everyone can see', 'OpenAPI file: paths, fields, types, errors'], ['A machine checks every dig', 'Contract tests running in CI'], ['One end moves without telling', 'A breaking change reaches production']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Two kids dig a tunnel from both sides of a hill. Going by memory, one digs high, one digs low, and they never meet. So draw it on paper, hang it where all can see, and have a machine measure every dig. Then they meet.',
  kid: ['You\'ve got the drawing. Why need a measuring machine?',
    ['Because people forget and dig off without knowing. The machine speaks up the moment it goes off.', '“The machine remembers for us!”'],
    ['Because contract tests in CI catch breaking changes before the new version gets merged.', '“Contract what?” Correct, but Na won\'t get it. Tell her about the tunnel measuring machine.'],
    ['Because the machine digs faster than people, so once you have it, the two can drop the drawing.', '“So what does the machine check against?” Only the drawing. Without it, the machine has no idea what\'s right.']],
  gaps: [
    ['What goes on that drawing?', 'Where the door is, what goes in, what comes back, and how it answers when something breaks.'],
    ['What if one of them secretly moves the door after digging?', 'The cargo cart gets halfway and hits a wall. With a machine, they\'re stopped before they can move it.', 'Pick “Add checker”, then press “Move one end”.'],
    ['What if I really do want to move the door?', 'Fix the drawing first, both agree, then dig. Leave the old path until nobody uses it.'],
  ],
  when: ['Two teams building two ends of one API', 'Outside partners like Speedy you can\'t talk to daily', 'You want clients, docs and mocks from one source'],
  cost: ['Edit the file before the code, and everyone must', 'Machines check the shape, not the meaning', 'CI takes a few more minutes, sometimes false alarms'],
  numbers: [['Latest two OpenAPI versions', '3.1, 3.2'], ['Where the contract lives', '1 file in Git'], ['Cheapest time to catch a bug', 'In the PR']],
  say: 'Both teams agree on the OpenAPI file before writing code. From it they generate clients, docs and mocks to work in parallel. CI checks two things: does the real API match the file, and does the new file break anyone using it. The price is the discipline of editing the file first, and machines check only shape, not meaning.',
  deep: [
    ['Write the file first, or generate it from code?', 'File first lets two teams work in parallel and argue early, good for partner APIs. Generating from code keeps the file true to it, but one careless code edit changes the contract with no review. Either way CI should compare the new file with the live one, and file first also checks the real API matches.'],
    ['How is it different from consumer-driven contracts like Pact?', 'OpenAPI records everything the provider promises. Pact records only the fields each caller actually uses, so you know who breaks if you delete one. It suits internal services, but you can\'t gather that from thousands of outside customers.'],
    ['CI is all green yet a partner still breaks. Why?', 'Because the machine only compares shapes. Changing hours to minutes, reordering a list or answering three times slower all pass. Those promises must be written in the file and tested separately.'],
  ],
  quiz: [
    { q: 'A PR changes “locker_no” from number to text. Where is it cheapest and surest to catch?', a: ['Speedy reports it after release', 'The PR reviewer reads closely and spots it', 'CI compares API to file, new file to old'], ok: 2, why: 'CI checks every PR without tiring: code changed without the file, or both changed, it all shows. Reviewers have good days and bad. Waiting for Speedy means customers already hit the bug.' },
    { q: 'The app team is free today, the API is two weeks out. You have the OpenAPI file. What now?', a: ['Set up a mock server that follows the file', 'Build from memory and fix it up later', 'Wait for the API before starting to connect'], ok: 0, why: 'A mock returns the right shape, so the app can be built now. Building from memory causes mismatches later, and waiting wastes two weeks.' },
    { q: 'The “duration” field is still a number, but the API team quietly switched hours to minutes. CI is green. Why?', a: ['CI ran too early to see it', 'Same shape, so the machine can\'t tell', 'OpenAPI can\'t describe number fields'], ok: 1, why: 'It\'s still a number, so the file didn\'t change. CI would say the same whenever it ran, and OpenAPI does have number types. Avoid this by putting the unit in the name, like “duration_min”.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, S = .46, NX = 14, NY = 7, ZF = .35, cx = c => (c - (NX - 1) / 2) * S, ry = r => Y + r * S;
    k.platform(11.6, 4.2, '#e6e3d2', Y);
    // Quả đồi cắt đôi, đào ô nào thì lấy ô đó đi
    const soil = ['#bb9064', '#b3885d', '#c39a6e'], top = c => c < 2 || c > 11 ? 6 : NY, hill = k.many(G.box(S * .995, S * .995, 1.5, .05), NX * NY, { shadow: false });
    for (let i = 0; i < NX * NY; i++) { const c = i % NX, r = i / NX | 0; hill.color(i, r === top(c) - 1 ? '#8bb283' : soil[(c * 5 + r * 3) % 3]); }
    k.build([[G.box(NX * S - .1, NY * S - .6, .16, .04), '#5d4632', 0, Y + (NY * S - .6) / 2, ZF - 1.55]]);
    const cut = new Array(NX).fill(-1), draw = c => { for (let r = 0; r < top(c); r++) hill.set(r * NX + c, cx(c), ry(r) + S / 2, ZF - .75, cut[c] >= 0 && (r === cut[c] || r === cut[c] + 1) ? 0 : 1); };
    k.tree(.8).position.set(-2.75, ry(6), -.1); k.tree(.6).position.set(3, ry(6), -.6);
    // Vạch sơn trên đồi theo bản vẽ
    const dash = k.many(G.box(.26, .05, .03, .01), NX * 2, { color: '#ffffff', shadow: false });
    const paint = on => { for (let i = 0; i < NX * 2; i++) dash.set(i, cx(i % NX), ry(i < NX ? 1 : 3), ZF + .02, on ? 1 : 0); };
    // Bản vẽ chung trên đỉnh đồi
    const board = k.build([[G.box(2.9, 1.16, .1, .05), C.wood, 0, .95, 0], [G.box(.1, .6, .1, .02), C.woodDark, -1.1, .3, -.02], [G.box(.1, .6, .1, .02), C.woodDark, 1.1, .3, -.02], [G.box(2.72, .98, .04, .03), '#4d7799', 0, .95, .05]]); board.position.set(-1.05, ry(NY), -.3);
    const btxt = k.sign('', 2.6, .9, { bg: 'none', fg: '#fff' }); board.add(btxt); btxt.position.set(0, .95, .08);
    // Kho Giao Lẹ bên trái, dãy tủ Tủ Nhỏ bên phải
    const depot = k.build([[G.box(1.7, 1.9, 1.2, .08), C.white, 0, .95, 0], [G.roof(2, .6, 1.5), C.orange, 0, 2.2, 0], [G.box(1.1, 1.1, .06, .03), C.dark, 0, .95, .59], ...[0, 1, 2].map(i => [G.box(1.1, .1, .05, .02), C.orange, 0, 1.44 - i * .16, .62])]); depot.position.set(-4.75, Y, -1.15);
    const lock = k.build(() => { const p = [[G.box(1.8, 2.1, .7, .08), C.white, 0, 1.05, 0], [G.box(1.9, .14, .8, .04), C.mint, 0, 2.15, 0]]; for (let i = 0; i < 9; i++) p.push([G.box(.5, .54, .06, .04), C.sky, (i % 3 - 1) * .56, .42 + (i / 3 | 0) * .62, .35], [G.box(.06, .13, .04, .01), C.dark, (i % 3 - 1) * .56 + .15, .42 + (i / 3 | 0) * .62, .39]); return p; }, 'c4lock3'); lock.position.set(4.75, Y, -1.25);
    const dock = c => k.build([[G.box(1.75, .14, 1.3, .05), C.gray, 0, -.07, 0], [G.box(1.5, 2.2, 1.05, .04), c, 0, -1.24, 0]], 'c4dock' + c), DL = dock(C.orange), DR = dock(C.mint); DL.position.set(-4.2, ry(1), .1); DR.position.set(4.2, ry(1), .1);
    // Hai đội, mỗi đội một tấm ghi thứ mình nhớ
    const team = [k.person(C.orange, { hat: 'hard' }), k.person(C.mint, { hat: 'hard' })]; team.forEach(p => p.scale.setScalar(.72));
    const say = [k.sign('', 2.1, .44), k.sign('', 2.1, .44)]; say[0].position.set(-2.1, ry(0) + .23, ZF + .03); say[1].position.set(2.1, ry(0) + .23, ZF + .03);
    const box = k.crate(C.wood, .56), lift = r => { DR.position.y = ry(r); };
    // Máy soát chạy trên đỉnh đồi, rọi vệt sáng xuống hầm
    const eye = k.build([[G.box(.9, .12, .5, .05), C.dark, 0, .14, 0], ...[-.3, .3].map(x => [G.cyl(.13, .13, .56, 16), C.steel, x, .13, 0, { rx: Math.PI / 2 }]), [G.box(.7, .56, .46, .12), C.white, 0, .48, 0], [G.cyl(.16, .16, .08, 20), C.dark, 0, .48, .24, { rx: Math.PI / 2 }], [G.cyl(.09, .09, .1, 16), C.sky, 0, .48, .25, { rx: Math.PI / 2, f: 'glow' }]]);
    const lamp = k.mesh(G.sph(.14), C.steel, { glow: .5 }); eye.add(lamp); lamp.position.set(0, .84, 0);
    const beam = k.mesh(G.box(.09, S * 6, .03, .01), C.mint, { opacity: .75, emissive: C.mint, glow: .9 }); beam.visible = false;
    const aim = x => { eye.position.set(x, ry(NY), .02); beam.position.set(x, ry(4), ZF + .05); };

    let mode = 'no', R = 3, dug = false;
    const light = c => { lamp.material.color.set(c); lamp.material.emissive.set(c); }, mid = NX / 2;
    k.explain(depot, 'Speedy', 'a partner, writes calling code based on what they understood.', { y: 2.75 });
    k.explain(lock, 'Little Lockers', 'your team, opens the door to receive what you understood.', { y: 2.45 });
    const bl = k.explain(board, 'Shared drawing', () => mode === 'no' ? 'nobody wrote it down, so each team remembers it differently.' : 'the OpenAPI file: every field spelled out, one source for both teams.', { y: 1.75 });
    const el = k.explain(eye, 'Checker', 'compares each change with the drawing and stops mismatches at once.', { y: 1.15 }); k.tap(hill.mesh, () => k.note('The hill: neither side sees what the other is doing.'));
    const talk = () => { say[0].set('sends locker_no', C.orange); say[1].set(R === 1 ? 'wants locker_no' : 'wants locker_id', R === 1 ? C.mint : C.yellow); };
    const gap = v => k.stat('gap', v == null ? '–' : v ? v + ' ô' : 'Match', v ? 'bad' : v === 0 ? 'good' : '');
    const stand = (i, c, r) => team[i].position.set(cx(c), ry(r), ZF - .55);
    const place = () => { stand(0, -1.1, 1); stand(1, NX + .1, R); team[0].rotation.y = 1.2; team[1].rotation.y = -1.2; box.position.set(-4.6, ry(1), .1); box.rotation.z = 0; k.state(box, null); };
    const fill = r => { for (let c = 0; c < NX; c++) { cut[c] = r < 0 ? -1 : c < mid ? 1 : r; draw(c); } };
    const base = () => { beam.visible = false; light(C.steel); aim(2.15); place(); talk(); };
    const reset = () => { R = mode === 'no' ? 3 : 1; dug = false; lift(R); fill(-1); base(); gap(); k.stat('box', '–'); k.stat('when', '–'); };
    const dig = (i, c, r) => { cut[c] = r; draw(c); stand(i, c, r); k.puff([cx(c), ry(r) + .4, ZF], { n: 5, color: soil, up: 1, spread: .8, size: .08, life: .6 }); k.stage.shadowFrames = 2; };
    const sweep = (a, b, ms, bad) => { const c = bad ? C.red : C.mint; beam.material.color.set(c); beam.material.emissive.set(c); beam.visible = true; return k.tween(ms, t => aim(cx(a) + (cx(b) - cx(a)) * t)); };
    // Thả một thùng qua hầm: khớp thì tới tủ, lệch thì đâm vào vách
    const ship = async () => {
      place(); team[0].position.z = team[1].position.z = .75; k.note('Send a cargo cart through the tunnel.');
      if (R === 1) {
        await k.move(box, { x: 4.4 }, 1500, k.ease.io); await k.hop(box, { x: 4.75, y: ry(2), z: -.6 }, .5, 420); k.puff([4.75, ry(3), -.4], { color: C.mint, n: 10 }); k.stat('box', 'Arrived', 'good'); gap(0); return true;
      }
      await k.move(box, { x: cx(mid - 1) - .06 }, 900, k.ease.in); k.puff([cx(mid - 1), ry(2), ZF], { color: soil, n: 14 }); k.state(box, 'hot'); await k.shake(box, 420, .08); k.stat('box', 'Stuck in hill', 'bad'); gap(Math.abs(R - 1)); return false;
    };
    const build = () => k.run(async () => {
      reset(); k.note(mode === 'no' ? 'Both teams go from memory and dig their own way.' : mode === 'spec' ? 'Both teams dig along the line on the drawing.' : 'The machine checks each dig against the drawing.');
      if (mode === 'eye') light(C.mint);
      for (let n = 0; n < mid; n++) { dig(0, n, 1); dig(1, NX - 1 - n, R); if (mode === 'eye') { beam.visible = true; aim(cx(NX - 1 - n)); } await k.wait(260); }
      beam.visible = false; dug = true; gap(Math.abs(R - 1)); await k.wait(350);
      const ok = await ship(); k.stat('when', ok ? 'No bugs' : 'Runtime', ok ? 'good' : 'bad');
      k.note(ok ? 'They meet in the right spot. One field name, understood the same way.' : 'One side sends “locker_no”, the other wants “locker_id”. Only production shows it.', ok ? 'good' : 'bad');
    });
    const shift = () => k.run(async () => {
      if (!dug || mode !== 'no') { R = mode === 'no' ? 3 : 1; dug = true; lift(R); fill(R); } base(); k.stat('box', '–'); k.stat('when', '–'); gap(Math.abs(R - 1));
      const to = mode !== 'no' || R === 2 ? 3 : 2;
      if (mode === 'eye') {
        light(C.mint); say[1].set('wants locker_id', C.yellow); k.note('Little Lockers wants to rename a field and submits the change.'); await sweep(NX - 2, mid + 3, 900, true); light(C.red); k.stat('when', 'Before release', 'good');
        k.note('Doesn\'t match the drawing: blocked at once, the live tunnel is untouched.', 'good'); await k.shake(team[1], 500); await k.wait(900); talk(); light(C.mint); beam.visible = false; aim(2.15); await ship(); k.note('The cart still arrives. To change it, fix the drawing first and both approve.', 'good'); return;
      }
      k.note(mode === 'no' ? 'Little Lockers guesses again, then digs.' : 'A month later, Little Lockers moves the door and forgets the drawing.');
      const r0 = R; R = to; talk(); k.tween(1100, t => lift(r0 + (to - r0) * t));
      for (let c = NX - 1; c >= mid; c--) { dig(1, c, to); await k.wait(170); }
      gap(Math.abs(R - 1)); await k.wait(300); await ship(); k.stat('when', 'Runtime', 'bad');
      k.note(mode === 'no' ? 'Closer, but still off. With no drawing, what\'s right?' : 'A drawing nobody checks will drift sooner or later.', 'bad');
    });
    const setMode = m => { mode = m; k.state(board, m === 'no' ? 'ghost' : null); btxt.set(m === 'no' ? '?' : 'OpenAPI\nlocker_no: num'); bl.text(m === 'no' ? 'Not drawn yet' : 'Shared drawing'); paint(m !== 'no'); eye.visible = m === 'eye'; el.show(m === 'eye'); k.run(async () => reset()); };
    setMode('no');

    return {
      fit: { center: [0, 2.1, 0], box: [11.3, 4.3, 3.4], az: .1, pol: 1.2, tall: { box: [11.2, 4.5, 3], az: .06, pol: 1.18 } },
      stats: [['gap', 'Ends miss'], ['box', 'Cargo cart'], ['when', 'Bug found']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Method', options: [['no', 'From memory'], ['spec', 'With drawing'], ['eye', 'Add checker']], value: 'no' },
        { type: 'btn', id: 'dig', label: 'Dig the tunnel', main: true },
        { type: 'btn', id: 'shift', label: 'Move one end' },
      ],
      hello: 'Speedy and Little Lockers dig from both ends. Press “Dig the tunnel” to see if they meet.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'no' ? 'Nobody wrote it down. Try digging.' : v === 'spec' ? 'One shared drawing, marked on the hill. Dig again.' : 'The machine checks every change against the drawing. Try “Move one end”.'); }
        if (id === 'dig') build(); if (id === 'shift') shift();
      },
      tick(dt, t) { for (let i = 0; i < 2; i++) team[i].children[0].position.y = Math.abs(Math.sin(t * 5 + i)) * .03; },
    };
  },
};
