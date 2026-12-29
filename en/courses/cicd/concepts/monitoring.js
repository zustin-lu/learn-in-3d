// Canh quầy sau khi bày mẻ mới: ai thấy chuyện trước, khách gọi điện, người trực hay cái máy.
const PRE = 10, N = 60, LINE = { ok: 400, tight: 260 }; // số phút trước lúc ra bản, số phút trên màn, vạch báo động (ms)
const ms = (i, slow) => { const r = Math.abs(Math.sin(i * 12.99) * 437.5) % 1; return slow ? 740 + r * 90 : (i < 10 ? i % 3 === 1 : i === 13 || i === 20) ? 292 : 180 + r * 50; };

export default {
  real: 'Watching people taste',
  map: [['A timer: how long customers wait', 'Metrics (latency, error rate)'], ['A “new batch now” line', 'A release marker on the chart'], ['A red line set ahead of time', 'Alert threshold'], ['The old batch comes back by itself', 'Auto rollback']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'A new batch is out, and the owner doesn\'t leave yet. She watches for frowning faces and a growing line. If something\'s odd, she swaps the old batch back without waiting for an angry call.',
  kid: ['You tasted it carefully in the kitchen, so why stand and watch?',
    ['Because only I tasted it in there. At the counter it meets hundreds of people, all different.', '“One friend even dips cake in fish sauce!”'],
    ['Because we compare post-deploy metrics to the old version and auto rollback past the alert.', '“What\'s a lert?” True, but Na can\'t picture the counter. Tell how the owner watches the line.'],
    ['Because cake changes its taste once it\'s on the counter, so tasting in the kitchen is useless.', '“So we can skip tasting?” No, you still taste. It\'s just that the kitchen taste isn\'t enough.']],
  gaps: [
    ['Watching all day is so tiring. Who can do that?', 'Let a machine watch. Set a line ahead. If waits go past it, the machine swaps the old batch back.', 'Pick “Auto rollback”, then press “Release it”.'],
    ['Can we set the line really tight to be safe?', 'No. A slight rush would ring the bell. After a few false rings, nobody comes running anymore.', 'Pick “Line too tight”, then press “Release it”.'],
    ['How do you know it\'s the new batch, not the rain?', 'Look at when it got worse. Right after the swap, while the old-batch counter is fine? New batch.'],
  ],
  when: ['After every release, especially if you release many times a day', 'Running a canary: compare new group with old', 'You want to roll back at once, not wait for someone to wake'],
  cost: ['Pick a few measures close to customers, not everything', 'Too tight gives false alarms, too loose warns late', 'With few customers the numbers can\'t settle it'],
  numbers: [['Outages that come from changes', '~70% (Google SRE)'], ['5% canary, 20% broken', 'whole shop sees 1% errors'], ['Learn from calls', '50 minutes'], ['Machine compares, rolls back', '~2 minutes']],
  say: 'To me, installing a new version isn\'t the end. I compare its error rate, latency and order count with the old one, limits set ahead, auto rollback past them, then look for the cause.',
  deep: [
    ['Why compare with the old version, not watch the whole shop\'s numbers?', 'Google SRE\'s example: a new version fails 20% of requests but gets only 5% of customers, so the shop sees 1% errors, easy to miss. Compare canary with control and it shows at once.'],
    ['Which numbers should you watch?', 'What customers feel: error rate, latency of the slowest group (p95), and one business number like orders per minute. High CPU with happy customers doesn\'t call for a rollback.'],
    ['Does auto rollback on worse numbers have a name?', 'In the canary article, Martin Fowler mentions “cluster immune system”: if metrics get worse, the system moves customers back to the old version, like a body fighting illness.'],
  ],
  quiz: [
    { q: 'You release at 14:00. From 14:01 the error rate jumps from 0.2% to 3%. What first?', a: ['Read the logs for the bad line of code', 'Roll back to the old version', 'Add servers to ease the load'], ok: 1, why: 'If it breaks right after a release, suspect that release first. Roll back to save customers, then find the bug calmly.' },
    { q: 'The new version gets 5% of customers and breaks 20% of their requests. How far does the shop\'s overall error chart rise?', a: ['About 1%', 'About 20%', 'About 5%'], ok: 0, why: '20% of 5% is 1%. Overall you\'d see almost nothing, so watch the new-version group on its own.' },
    { q: 'The alarm rings 15 times a day, 14 times for nothing. What should you do?', a: ['Add more people to listen for it', 'Turn it off, customers will call', 'Loosen it: ring after a few minutes'], ok: 2, why: 'Too many false rings and nobody comes to a real fire. The line must sit above normal ups and downs.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, px = i => -3.86 + i * .131, B = 1.56, hy = v => v / 800 * 1.75, M = new k.THREE.Matrix4();
    k.platform(11, 6.4, '#f1e2c8', .14);
    const board = k.build([[G.box(8.8, 2.75, .16, .08), C.wood, 0, 2.56, 0], [G.box(8.5, 2.45, .04, .05), C.navy, 0, 2.56, .08], [G.box(7.9, .03, .02, .01), C.steel, 0, 1.52, .11], ...[-3.6, 3.6].map(x => [G.box(.2, 1.4, .2, .04), C.woodDark, x, .7, -.05])]); board.position.set(0, Y, -2.1);
    const bars = k.many(G.box(.1, 1, .05, .02), N, { glow: true }), bar = (i, v, c) => { M.makeScale(1, Math.max(v, .001), 1).setPosition(px(i), Y + B + v / 2, -1.96); bars.mesh.setMatrixAt(i, M); bars.mesh.instanceMatrix.needsUpdate = true; if (c) bars.color(i, c); };
    const line = k.mesh(G.box(8, .035, .03, .01), C.red, { emissive: C.red, glow: .6 }), mark = k.mesh(G.box(.045, 2.2, .03, .01), C.yellow, { emissive: C.yellow, glow: .6 }); mark.position.set(px(PRE) - .065, Y + 2.61, -1.92);
    // Quầy thật và khách
    const till = k.build([[G.box(3.4, .8, .9, .06), C.wood, 0, .4, 0], [G.box(3.6, .1, 1.05, .04), C.woodDark, 0, .84, 0]]); till.position.set(2.7, Y, .1);
    const cakes = [[C.pink, 1.6], [C.pink, 2.7], [C.pink, 3.8]].map(([c, x]) => { const a = k.cake(c), b = k.cake(C.yellow); a.position.set(x, Y + .89, .1); b.position.copy(a.position); return [a, b]; });
    const n = 8, folk = k.crowd(n), COL = [C.sky, C.mint, C.purple, C.yellow, C.sky, C.mint, C.purple, C.yellow]; for (let i = 0; i < n; i++) folk.set(i, 1.15 + (i % 4) * 1.02 + (i > 3 ? .3 : 0), i > 3 ? 1.95 : 1.15, Math.PI, .92, Y);
    // Góc người canh
    const desk = k.build([[G.box(1.3, .72, .8, .05), C.white, 0, .36, 0], [G.box(1.4, .08, .9, .03), C.blue, 0, .76, 0]]); desk.position.set(-1.7, Y, 1); const phone = k.phone(C.sky); phone.scale.setScalar(.7); phone.position.set(-1.95, Y + .8, 1.05);
    const bell = k.build([[G.cyl(.24, .26, .06), C.woodDark, 0, .03, 0], [G.dome(.21), C.yellow, 0, .06, 0, { f: 'metal' }], [G.sph(.05), C.red, 0, .29, 0]]); bell.position.set(-1.35, Y + .8, 1.05);
    const guard = k.person(C.orange, { hat: 'cap' }); guard.scale.setScalar(1.1); guard.position.set(-3.3, Y, .9);
    const robot = k.build(() => [[G.cyl(.34, .42, .16, 24), C.steel, 0, .08, 0], [G.box(.9, .72, .62, .14), C.sky, 0, .56, 0], [G.box(.84, .56, .58, .14), C.white, 0, 1.3, 0], [G.box(.64, .3, .04, .08), C.dark, 0, 1.3, .29], [G.sph(.06, 10), C.mint, -.15, 1.31, .32, { f: 'glow' }], [G.sph(.06, 10), C.mint, .15, 1.31, .32, { f: 'glow' }], [G.sph(.08, 12), C.red, 0, 1.68, 0], [G.cyl(.09, .09, .12, 12), C.steel, 0, .97, 0]], 'watchbot'); robot.position.set(-3.3, Y, .9); robot.rotation.y = .5;

    let who = 'none', lv = 'ok';
    k.explain(board, 'Customer wait', 'each bar is one minute. A tall one means the cake page loads slowly.', { y: 4.1, x: -2.6 });
    const markL = k.label(mark, 'v42 released', { y: 1.15, tone: 'yel' }), lineL = k.explain(line, 'Alarm line', 'set ahead: crossing it means trouble, no arguing mid-fire.', { x: 3.3, y: .1, tone: 'hot' });
    const shopL = k.explain(till, 'Real counter', 'where customers use the app daily. It can break here even after green tests.', { y: 1.95 }), guardL = k.explain(guard, 'On watch', 'glances at the screen when free. Twelve releases a day wears them out.', { y: 1.5 }), botL = k.explain(robot, 'Watch machine', 'compares each minute with before the release, and rolls back after two minutes over.', { y: 1.95 }), telL = k.label(phone, '“So slow!”', { y: .8, tone: 'hot' });
    k.explain(bell, 'Alarm bell', 'rings true and someone runs. Rings false too often and everyone switches it off.', { y: .5 }).show(false);
    const cake = v => { cakes.forEach(([a, b]) => { a.visible = !v; b.visible = v; }); };
    const mood = m => { for (let i = 0; i < n; i++) folk.color(i, i < m ? C.red : COL[i]); shopL.text(m ? 'v42: 4x slower' : `Selling ${cakes[0][1].visible ? 'v42' : 'v41'}`).cls(m ? 'hot' : ''); };
    const reset = () => {
      const on = who !== 'none', y = Y + B + hy(LINE[lv]); for (let i = 0; i < N; i++) bar(i, .001, C.mint); line.visible = on; line.position.set(0, y, -1.9); lineL.show(on); mark.visible = false; markL.show(false).text('v42 released').cls('yel');
      guard.visible = who === 'eye'; guardL.show(who === 'eye').text('On watch').cls(''); guard.rotation.set(0, 2.7, 0); robot.visible = who === 'bot'; botL.show(who === 'bot').text('Watch machine').cls(''); bell.visible = on; bell.position.x = -1.35; telL.show(false); phone.rotation.z = 0; phone.position.x = -1.95; cake(false); mood(0); k.stat('t', '–'); k.stat('hurt', 0); k.stat('fake', 0);
      for (let i = 0; i < PRE; i++) bar(i, hy(ms(i)), C.mint);
    };
    const ring = () => { k.shake(bell, 300, .07); k.puff([-1.35, 1.35, 1.05], { n: 6, color: C.yellow }); };
    const ship = () => k.run(async () => {
      reset(); const top = LINE[lv], tight = lv === 'tight' && who !== 'none', slow = !(tight && who === 'bot'), eye = tight ? 35 : 10; let fake = 0, over = 0, back = 0, hurt = 0; for (let i = 0; i < PRE; i++) bar(i, .001);
      const alarm = () => { fake++; ring(); k.stat('fake', fake, 'bad'); };
      k.note(tight ? 'The line is very tight. A slight rush already rang the bell.' : 'The shop runs the old version, and the cake page loads fast.', tight ? 'bad' : '');
      for (let i = 0; i < N; i++) {
        const m = i - PRE, bad = slow && m >= 0 && !back, v = ms(i, bad), red = v > (who === 'none' ? 400 : top); bar(i, hy(v), red ? C.red : C.mint);
        if (!m) { mark.visible = true; markL.show(true); cake(true); mood(0); k.puff([2.7, 1.6, .3], { n: 12, color: C.yellow }); k.note(slow ? 'Release v42. Tests green, machines up, but the page loads 4x slower.' : 'Release v42. This time the new version is really good.'); }
        if (bad) { hurt += 4; k.stat('hurt', hurt, hurt > 60 ? 'bad' : 'warn'); mood(Math.min(n, 1 + (m / 6 | 0))); }
        if (red && !bad && who !== 'none' && !back) alarm();
        over = red ? over + 1 : 0;
        if (tight && who === 'eye' && m === 3) { guardL.text('Bell off').cls('off'); guard.rotation.y = .4; k.note('The bell kept crying wolf, so the watcher turned it off. This one\'s real, and nobody hears.', 'bad'); }
        if (who === 'bot' && !back && m > 0 && over >= (tight ? 1 : 2)) { back = m; k.stat('t', tight ? 'false alarm' : `${m + 1} min`, tight ? 'bad' : 'good'); ring(); k.shake(robot, 300, .05); botL.text(tight ? 'Wrong rollback' : 'Rolled back to v41').cls(tight ? 'hot' : 'good'); k.note(tight ? 'One busy blip touched the line, and the machine rolled back a good version.' : 'Two minutes over the line. The machine puts the old version back, waiting for nobody.', tight ? 'bad' : ''); await k.wait(900); }
        if (who === 'eye' && m === eye) { k.stat('t', `${eye} min`, tight ? 'bad' : 'warn'); guardL.text('Uh, red bars!').cls('hot'); guard.rotation.y = 2.7; k.shake(guard, 400, .05); k.note(`At minute ${eye}, the watcher looks up and sees red bars since the release.`); await k.wait(1000); }
        if (who === 'eye' && m === eye + 3) { back = m; guardL.text('Rolled back to v41').cls('good'); }
        if (back === m && m > 0) { cake(false); mood(0); markL.text(tight && who === 'bot' ? 'v42 wrongly undone' : 'v42 rolled back').cls('off'); k.puff([2.7, 1.6, .3], { n: 10, color: C.mint }); }
        if (back && m > back + 8) break; await k.wait(who === 'bot' ? 120 : 80);
      }
      if (who === 'none') { telL.show(true); k.shake(phone, 900, .08); k.stat('t', '50 minutes', 'bad'); k.note(`50 minutes later an angry call tells you. The red bars sat there unseen.`, 'bad'); return; }
      k.note(tight ? (who === 'bot' ? 'A good version got rolled back. The line must sit above normal ups and downs.' : 'A false alarm is worse than no alarm. Set the line at the right height.') : who === 'bot' ? `Only ${hurt} customers had to wait. The old version was back before anyone called.` : 'Better than waiting for a call, but someone has to look at the right moment.', tight ? 'bad' : who === 'bot' ? 'good' : '');
    });
    reset();

    return {
      fit: { center: [0, 1.9, 0], box: [9.7, 4, 4.4], az: .13, pol: 1.13, tall: { center: [0, 1.75, .2], box: [9.2, 4, 4.4], az: 0, pol: 1.06 } },
      stats: [['t', 'Noticed after'], ['hurt', 'Slow for'], ['fake', 'False alarms']],
      controls: [
        { type: 'seg', id: 'who', options: [['none', 'No watch'], ['eye', 'A person'], ['bot', 'Auto rollback']], value: 'none' },
        { type: 'btn', id: 'go', label: 'Release it', main: true },
        { type: 'seg', id: 'lv', label: 'Alarm line', options: [['ok', 'Sensible line'], ['tight', 'Line too tight']], value: 'ok' },
      ],
      hello: 'v42 is slow and nobody knows yet. Press “Release it” and see how long until someone notices.',
      on(id, v) {
        if (id === 'who') { who = v; k.run(async () => reset()); k.note({ none: 'Release and go home. Customers will call.', eye: 'Someone watches the screen and looks up when the bell rings.', bot: 'A machine compares each minute with before the release and rolls back if worse.' }[v]); }
        if (id === 'lv') { lv = v; k.run(async () => reset()); k.note(who === 'none' ? 'With nobody watching, the line\'s height doesn\'t matter. Pick a person or a machine first.' : v === 'ok' ? 'The line sits above the normal rhythm and is only touched by real trouble.' : 'The line hugs the normal rhythm. Release and count the rings.'); }
        if (id === 'go') ship();
      },
    };
  },
};
