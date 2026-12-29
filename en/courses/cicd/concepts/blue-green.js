// Lối đi hai nhánh: một dàn thì lùi phải thay từng máy, hai dàn thì gạt cần một cái là khách về dàn cũ.
export default {
  real: 'Two counters side by side',
  map: [['Old counter and new counter', 'Blue set and green set'], ['A lever that switches the path', 'Load balancer (router)'], ['Tasting where no customers are yet', 'Testing on the set with no traffic'], ['Calling customers back to the old one', 'Rollback in seconds']],
  plain: 'The shop sets up a new counter next to the old. Taste from it well, then move the whole line over. If the cake is bad, send everyone straight back, since the old counter still stands.',
  kid: ['With a new counter, can we clear out the old one right away?',
    ['Not yet. If the new one has trouble, customers still have somewhere to go back to.', '“Oh, keep it to be safe and clear it later!”'],
    ['Not yet, keep the blue set for rollback via the load balancer if green fails.', '“What\'s a blue grin?” True, but Na is lost. Tell how customers walk back to the old counter.'],
    ['Sure. The new counter has been tasted, so nothing can ever go wrong with it now.', '“Really for sure?” No. Real customers often hit things you never thought of.']],
  gaps: [
    ['Is building two counters expensive?', 'Yes, you pay double while switching. Once it\'s calm, remove the old one or keep it for next time.', 'Pick “Two sets”, then press “Release v62”.'],
    ['If customers bought at the new counter and go back, are their orders still there?', 'Yes, both counters write in one book, as long as the new one doesn\'t change how it\'s written.'],
    ['If it breaks after the switch, how many are hit?', 'Everyone buying, but only until you switch back. To hit fewer, invite a few customers first.', 'Pick “Two sets”, press “Release v62”, then “Flip the lever”.'],
  ],
  when: ['Rollback must take seconds, like for payments', 'You want to test the whole new set before customers arrive', 'You have spare machines, or can rent some for a while'],
  cost: ['You pay for twice the machines while switching', 'One flip moves 100% of customers at once', 'Shared database, so schema changes must suit both'],
  numbers: [['Machines while switching', 'double'], ['Switch over or back', '~a few seconds'], ['Customers moved to the new version', '100% at once'], ['Number of databases', '1, shared']],
  say: 'I build a green set identical to blue, deploy and test there with no customers, then switch the router. If it fails, I switch back in seconds. It costs double while switching, and database changes must work with both.',
  deep: [
    ['If both sets share a database, how do you change its structure?', 'Split it in two: change the structure so old and new apps both work, then release the new app. Drop what the old app needed only once you won\'t go back.'],
    ['How does it differ from a rolling update?', 'Rolling swaps machines one at a time in one set: cheap, but rollback is machine by machine too. Blue-green moves the whole set at once: double cost, rollback is one router switch.'],
    ['How long do you keep the old set?', 'Until real customer numbers look steady, usually past a busy period. Then turn it off, or keep it as the place for the next version: the two sets swap roles.'],
  ],
  quiz: [
    { q: 'You\'ve just moved everyone to the new set and it charges wrong amounts. The old set still runs. What first?', a: ['Fix the math right on the new set', 'Switch back to the old set, debug later', 'Turn both sets off to stop more harm'], ok: 1, why: 'The old set is there for exactly this. In seconds, customers stop being overcharged.' },
    { q: 'The new version dropped a column in the shared database. What if you switch back to the old set?', a: ['The old set runs as if nothing happened', 'The column comes back when you switch', 'The old set fails without the column'], ok: 2, why: 'The lever only changes where customers go, not the data. So add first and delete last.' },
    { q: 'The bug only shows on 1 in 50 phone models. Does blue-green mean fewer customers are hit?', a: ['No, because 100% of customers move at once', 'Yes, because only half of them move over', 'Yes, the new set has been tested thoroughly'], ok: 0, why: 'Blue-green rolls back fast, but the switch moves everyone. To hit fewer, send a small share first (canary).' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, ZB = -1.9, ZG = 1.9, SX = [.5, 1.7, 2.9];
    k.platform(10.2, 7.2, '#dfe5d2', .14);
    // Hai dàn máy: xanh dương phía sau, xanh lá phía trước
    const bay = (z, c) => { const g = k.build([[G.box(3.9, .14, 1.7, .06), c, 1.7, .07, z], [G.box(3.9, .2, .1, .03), '#ffffff', 1.7, .14, z + .84]]); g.position.y = Y; return g; };
    const bayB = bay(ZB, C.blue), bayG = bay(ZG, C.mint);
    const row = (z, c) => SX.map(x => { const s = k.server({ h: 1.25, w: .85, color: c }); s.position.set(x, Y + .14, z - .1); return s; });
    const blue = row(ZB, '#d5e2ef'), green = row(ZG, '#d9ecdc');
    const infoB = () => two ? 'the old set, still on so customers can go back any time.' : 'the only set. To change or roll back, you swap machine by machine.';
    const tB = k.explain([1.7, 1.95, ZB], 'Old set: v61', infoB, { y: 0 }), tG = k.explain([1.7, 1.95, ZG], 'New set: v62', 'build it, test it, then let customers in.', { y: 0 });
    blue.forEach(s => k.tap(s, () => k.note('Blue set: ' + infoB()))); green.forEach(s => k.tap(s, () => k.note('Green set: machines identical to the other, running v62.')));
    // Ray: một đường vào, tách hai, rồi cùng tới cuốn sổ
    const rail = (pts) => k.pipe(k.path(pts, { tension: .3 }), { color: C.woodDark, r: .05 }), y = Y + .1, FORK = [-2.1, y, 0];
    rail([[-4.7, y, 0], FORK]);
    const via = z => [FORK, [-1.4, y, z * .5], [-.7, y, z + (z > 0 ? .62 : .5)], [1.7, y + .1, z + .66], [3.7, y, z * .82 + .2], [4.3, y + .5, 0]];
    rail(via(ZB)); const railG = rail(via(ZG));
    const lane = [ZB, ZG].map(z => k.path([[-4.7, y + .16, 0], [-3.2, y + .16, 0], ...via(z).map(([a, b, c]) => [a, b + .16, c])], { tension: .3 }));
    const db = k.database({ r: .62, n: 3, band: C.yellow }); db.position.set(4.35, Y, 0); k.explain(db, 'Shared order book', 'both sets write here. The lever can\'t undo the book.', { y: 1.8 });
    // Cần gạt
    const base = k.build([[G.box(.95, .26, .7, .06), C.navy, 0, .13, 0], [G.box(.62, .08, .42, .03), C.steel, 0, .28, 0, { f: 'metal' }]]); base.position.set(-2.35, Y, 1.5);
    const lever = k.build([[G.cyl(.06, .06, 1, 12), C.gray, 0, .5, 0, { f: 'metal' }], [G.sph(.17), C.yellow, 0, 1.04, 0]]); lever.position.set(-2.35, Y + .28, 1.5);
    const sw = k.build([[G.box(1.15, .09, .2, .03), C.yellow, .5, 0, 0], [G.cone(.17, .3, 3), C.yellow, 1.12, 0, 0, { rz: -Math.PI / 2, sy: 1, sz: .5 }]]); sw.position.set(-2.3, Y + .26, 0);
    const leverL = k.explain(base, 'The lever', 'the load balancer itself, deciding which set customers use.', { y: -.1, z: .55 });
    // Khách là những viên tròn chạy trên ray
    const flow = lane.map(p => k.stream(p, { rate: 0, speed: 3.2, size: .15, color: C.yellow })), crowd = k.crowd(6), CC = [C.yellow, C.pink, C.sky, C.orange, C.purple, C.mint];
    for (let i = 0; i < 6; i++) crowd.set(i, -4.5 + (i % 3) * .58, i < 3 ? -1 : 1.05, i < 3 ? .5 : 2.2, .85, Y);
    const mood = k.label([-3.95, 1.35, -1], 'Customers', {});

    let two = false, side = 0, built = false, bad = false, hurt = 0, n = 0;
    const count = () => k.stat('hurt', hurt ? '~' + hurt.toLocaleString('en') : 0, hurt > 100 ? 'bad' : hurt ? 'warn' : 'good');
    const flows = err => { flow.forEach((f, i) => { f.rate = i === side ? 3.4 : 0; f.color = err ? C.red : C.yellow; }); for (let i = 0; i < 6; i++) crowd.color(i, err ? C.red : CC[i]); mood.text(err ? 'Charged wrong!' : 'Customers').cls(err ? 'hot' : ''); };
    const throwTo = (s, ms = 320) => { side = s; k.move(sw, { ry: s ? -.75 : .75 }, ms, k.ease.back); return k.move(lever, { rx: s ? .5 : -.5 }, ms, k.ease.back); };
    const names = () => { tB.text(side ? 'Old set: v61, standing by' : 'Old set: v61').cls(side ? 'off' : 'good'); tG.text(!built ? 'New set: not built' : bad && side ? 'v62 charges wrong' : bad ? 'v62 broken, no traffic' : 'New set: v62').cls(!built ? 'off' : bad && side ? 'hot' : side ? 'good' : bad ? 'off' : 'yel'); green.forEach(s => k.state(s, !built ? 'ghost' : bad && side ? 'hot' : null)); };
    const reset = () => {
      built = bad = false; hurt = n = 0; side = 0; blue.forEach(s => { k.state(s, null); s.scale.setScalar(1); s.position.y = Y + .14; }); green.forEach(s => { s.scale.setScalar(1); s.position.y = Y + .14; s.visible = two; });
      bayG.visible = two; tG.show(two); [base, lever, sw, railG].forEach(o => { o.visible = two; }); leverL.show(two); sw.rotation.y = .75; lever.rotation.x = -.5; flows(false); if (two) names(); else tB.text('Only set: v61').cls('');
      k.stat('n', '3 machines'); k.stat('back', '–'); count();
    };
    const swap = async (i, st) => { await k.move(blue[i], { s: .01 }, 240, k.ease.in); k.state(blue[i], st); await k.move(blue[i], { s: 1 }, 300, k.ease.back); };
    const run = () => k.run(async () => {
      reset(); await k.wait(200);
      if (!two) {
        k.note('Only one set: install v62 over it, machine by machine.'); for (let i = 0; i < 3; i++) await swap(i, null);
        tB.text('v62 charges wrong').cls('hot'); blue.forEach(s => k.state(s, 'hot')); flows(true); k.note('v62 overcharges. Rolling back means swapping machine by machine again.', 'bad');
        for (let m = 1; m <= 12; m++) { hurt = Math.round(m * 8.34) * 10; count(); k.stat('back', m + ' min', 'bad'); if (m % 4 === 1) swap((m - 1) / 4, 'dim').then(() => 0); if (m % 4 === 0) k.state(blue[m / 4 - 1], null); await k.wait(330); }
        flows(false); tB.text('Only set: v61').cls(''); k.stat('back', '12 min', 'bad'); k.note('Rollback took 12 minutes. Meanwhile about a thousand customers were charged wrong.', 'bad'); return;
      }
      k.note('Build a second set alongside. Customers keep buying at the old one, none the wiser.'); k.stat('n', '6 machines', 'warn');
      for (let i = 0; i < 3; i++) { k.state(green[i], null); green[i].scale.setScalar(.01); k.move(green[i], { s: 1 }, 420, k.ease.back, i * 170); } await k.wait(900); tG.text('Testing').cls('yel'); await k.wait(700);
      built = true; k.note('Tests pass. Flip the lever: the whole line moves to the new set.'); await throwTo(1); flows(false); names(); await k.wait(1300);
      bad = true; names(); flows(true); k.shake(green[1]); for (let i = 1; i <= 3; i++) { hurt = i * 10; count(); await k.wait(260); } k.note('Real customers exposed a billing bug. The old set still stands, switch back!', 'bad'); await k.wait(700);
      await throwTo(0, 260); flows(false); names(); k.stat('back', '~a few seconds', 'good'); k.puff([-2.35, 1.6, 1.4], { n: 14, color: [C.mint, C.yellow] });
      k.note('Back on the old set in seconds. The price: 6 machines instead of 3 while switching. Try “Flip the lever”.', 'good');
    });
    const flip = () => {
      if (!two) return k.note('With only one set there\'s no other track to switch to. Pick “Two sets”.');
      if (!built) return k.note('The new set isn\'t built. Switch now and customers land on nothing. Press “Release v62” first.', 'bad');
      k.run(async () => {
        green.forEach(s => s.scale.setScalar(1)); const s = side ? 0 : 1; await throwTo(s, 280); flows(bad && s === 1); names();
        if (!s) { k.stat('back', '~a few seconds', 'good'); k.note('Customers are back on the old set and the errors stop. Nothing to reinstall.', 'good'); return; }
        k.note('The switch sends 100% of customers to the new set at once, so everyone hits the bug.', 'bad'); while (side === 1 && hurt < 900) { await k.wait(300); hurt += 10; count(); }
      });
    };
    k.tap(lever, flip); reset();

    return {
      fit: { center: [-.05, .95, 0], box: [9.8, 2.5, 6], az: .1, pol: .9, tall: { box: [9.4, 2.4, 6], az: 0, pol: .72 } },
      stats: [['n', 'Paying for'], ['hurt', 'Charged wrong'], ['back', 'Rollback time']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Sets of machines', options: [['one', 'One set'], ['two', 'Two sets']], value: 'one' },
        { type: 'btn', id: 'go', label: 'Release v62', main: true },
        { type: 'btn', id: 'flip', label: 'Flip the lever' },
      ],
      hello: 'v62 has a billing bug nobody knows about. Press “Release v62” and see how long rollback takes.',
      on(id, v) { if (id === 'mode') { two = v === 'two'; k.run(async () => reset()); k.note(two ? 'Room for a second set, and a lever to redirect customers.' : 'One set of machines. The new version installs over the old.'); } if (id === 'go') run(); if (id === 'flip') flip(); },
    };
  },
};
