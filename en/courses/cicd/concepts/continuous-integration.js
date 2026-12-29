// Ba người, 15 thay đổi, một lỗi của An hôm thứ Tư: gộp dồn hay gộp mỗi ngày, có máy CI hay không.
import { makeNode } from '../world/models.js';
const WHO = ['An', 'Binh', 'You'], DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], N = 15, BUG = 6;

export default {
  real: 'Three bakers, one notebook',
  map: [['The shared recipe notebook', 'Main branch (main)'], ['Copy your part into the notebook', 'Push, then merge into main'], ['A machine bakes and tastes', 'Automated build and tests'], ['A red light with a name', 'CI goes red at one exact commit']],
  plain: 'Three bakers write one notebook. Each day everyone copies in their changes right away, and a machine test-bakes at once. If a cake burns, you know it\'s the line just added, with no need to check the whole book.',
  kid: ['Why not copy it all once at the end of the week, to save effort?',
    ['Pile it up and you can\'t tell which line burned the cake. Copy daily and you only check one.', '“Like toys left out all week, too much to tidy!”'],
    ['Because small daily merges mean fewer conflicts, and CI names the exact commit that broke things.', '“What kind of animal is a con-flict?” True, but Na is lost. Tell about checking the notebook line by line.'],
    ['Because ink left until the weekend dries up, and what gets copied into the notebook fades away.', '“So just buy a new pen?” It isn\'t the ink. With too much piled up, you can\'t tell which line is wrong.']],
  gaps: [
    ['With a machine, can you copy it in at the end of the week?', 'No. The machine will complain, but with a whole pile arriving at once you still can\'t tell which line.', 'Pick “With CI”, keep “Merge Fridays”, then press “Run a week”.'],
    ['What if you copy daily but nobody test-bakes?', 'The bad line sits quietly while others write on top. When it surfaces, you have to check it all again.', 'Pick “Merge daily” and “No machine”, then press “Run a week”.'],
    ['What if the light goes red while everyone\'s busy?', 'Drop other work and fix the notebook first. If it\'s slow to fix, cross out the new line so it\'s as before.'],
  ],
  when: ['Two or more people editing one app', 'You already have automated builds and some tests', 'You want to hear of breaks in minutes, not Friday'],
  cost: ['You need decent tests, or green means nothing', 'You must split work so you can merge every day', 'Red main stops the whole team until fixed'],
  numbers: [['Each person merges to main', 'at least once a day'], ['Push to result', '~10 minutes at most'], ['Open branches at once', '3 at most']],
  say: 'To me CI is a habit first and a tool second: the whole team merges into main daily, and every push builds and tests in about 10 minutes. If main is red, fix or revert before any other work.',
  deep: [
    ['A CI machine but three-week branches: is that CI?', 'No. The machine only tries your own branch, so clashes with others show on merge day. CI means merging into main at least daily.'],
    ['Main is red. What first?', 'If it\'s a few minutes to fix, fix it. If not, revert the commit just merged and find the bug later. Meanwhile nobody should push on top of the broken one.'],
    ['What if the build takes 40 minutes?', 'That slow and people avoid pushing, then batch work up. Run the fast parts (build, small tests) first for early news, and slow parts in parallel or later.'],
  ],
  quiz: [
    { q: 'The team has a CI machine, but everyone keeps a branch for two weeks. Every merge breaks. What to fix first?', a: ['Buy a stronger CI machine to run more tests', 'Split the work smaller and merge daily', 'Put one person in charge of merging branches'], ok: 1, why: 'It breaks because they only meet every two weeks. A stronger machine just reports it sooner, and the mess stays.' },
    { q: 'Main goes red right after An\'s push, and An is in a meeting for another hour. What do you do?', a: ['Revert that commit so main is green again', 'Wait for An, who understands it best', 'Keep pushing, since your own part is fine'], ok: 0, why: 'A red main blocks everyone. Reverting takes minutes, and An can merge again after fixing it.' },
    { q: 'CI is always green, yet customers report payment errors every week. What\'s the likeliest cause?', a: ['The CI machine runs so fast that it skips', 'The team merges its code far too often', 'There are no tests for the payment part'], ok: 2, why: 'The machine only tries what you teach it. When a bug slips through, add a test for that exact bug.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [-3.75, -4.35, -4.95], Z = [-1.95, 0, 1.95], HUE = [C.pink, C.sky, C.yellow], TX = .35, TZ = 0, TOP = Y + .47;
    k.platform(11.4, 6.2, '#f1e2c8', .14);
    const folk = WHO.map((n, p) => { const g = k.person(HUE[p]), l = k.laptop(); g.position.set(X[p], Y, Z[p]); g.rotation.y = 1.15; l.scale.setScalar(.62); l.position.set(X[p] + .7, Y, Z[p] + .1); l.rotation.y = -1.9; return g; });
    const tag = [k.explain(folk[0], 'An', 'on Wednesday An wrote one line wrong, and nobody knows yet.', { y: 1.3 }), k.explain(folk[1], 'Binh', 'the sky-blue blocks are Binh\'s changes.', { y: 1.3 }), k.explain(folk[2], 'You', 'the yellow blocks are your changes.', { y: 1.3 })];
    // Nhánh chính: tháp khối trên cuốn sổ chung, mỗi tầng một ngày
    const book = k.build([[G.box(2.8, .3, 1.5, .05), C.navy, 0, .16, 0], [G.box(2.7, .2, 1.46, .02), C.paper, .06, .16, .04], [G.box(2.8, .05, 1.5, .02), C.navy, 0, .3, 0]]); book.position.set(TX, Y, TZ);
    const mainL = k.explain(book, 'Main branch', 'the shared notebook. Each block is a change, each floor is a day.', { y: -.12, z: 1.3 });
    const ci = makeNode(k, { k: 'ci' }), gear = ci.userData.spin; ci.position.set(4.15, Y, TZ);
    const ciL = k.explain(ci, 'CI machine', () => bot ? 'builds and tests as soon as there\'s a new change.' : 'not installed. To know it still works you have to try it by hand.', { y: 2.05 });
    // Bảng ngày và đèn của nhánh chính
    k.build([[G.box(.1, 3.1, .1, .03), C.woodDark, TX - 1.25, 1.65, -1.9], [G.box(.1, 3.1, .1, .03), C.woodDark, TX + 1.25, 1.65, -1.9], [G.box(3, .8, .12, .06), C.wood, TX, 3.3, -1.9]]);
    const day = k.sign('', 1.9, .58, { bg: '#fff6df' }); day.position.set(TX - .35, 3.3, -1.82);
    const lamp = k.mesh(G.sph(.25), C.steel, { emissive: '#000000', glow: .5 }); lamp.position.set(TX + 1.05, 3.3, -1.75);
    const light = c => { lamp.material.color.set(c || C.steel); lamp.material.emissive.set(c || '#000000'); };
    const knot = k.build(() => [0, .7, 1.4, 2.1, 2.8].map((a, i) => [G.torus(1.05 + i * .05, .045), i % 2 ? C.woodDark : C.orange, 0, 0, 0, { rx: a, ry: a * 1.7 }]), 'ci-knot'); knot.position.set(TX, TOP + .62, TZ);
    const wire = k.path([[TX + 1.1, 1.5, TZ], [3.3, 1, TZ]], { lift: .5 });

    const block = k.many(G.box(.66, .33, .66, .06), N), P = [], own = i => HUE[i % 3], d = i => i / 3 | 0;
    const put = (i, [x, y, z, r = 0]) => { P[i] = [x, y, z, r]; block.set(i, x, y, z, 1, r); };
    const HOME = i => [X[i % 3] + .7, Y + .5, Z[i % 3]], PILE = i => [X[i % 3] + 1.75, Y + .18 + d(i) * .35, Z[i % 3], .1], TOWER = i => [TX + (i % 3 - 1) * .74, TOP + d(i) * .36, TZ];
    const HEAP = i => { const a = i * 2.4, r = i < 8 ? .95 : i < 13 ? .55 : .15; return [TX + Math.cos(a) * r * 1.25, TOP + (i < 8 ? 0 : i < 13 ? .36 : .74), TZ + Math.sin(a) * r * .8, i * 1.3]; };
    const fly = (i, to, ms = 420, delay = 0) => { let a; return k.tween(ms, t => { a ||= P[i].slice(); put(i, a.map((v, q) => v + ((to[q] || 0) - v) * t + (q === 1 ? Math.sin(t * Math.PI) * .6 : 0))); }, k.ease.io, delay); };
    const paint = c => { for (let i = 0; i < N; i++) block.color(i, c || own(i)); };

    let daily = false, bot = false, busy = 0;
    const reset = () => {
      busy = 0; for (let i = 0; i < N; i++) { put(i, HOME(i)); block.hide(i); } paint(); light(); day.set('Week start'); knot.scale.setScalar(1e-4); knot.rotation.y = 0; k.state(ci, bot ? null : 'ghost'); k.state(book, null);
      tag.forEach((l, p) => l.text(WHO[p]).cls('')); mainL.text('Main branch').cls(''); ciL.text(bot ? 'CI machine' : 'No machine').cls(bot ? '' : 'off'); k.stat('sus', '–'); k.stat('late', '–'); k.stat('fix', '–');
    };
    const result = (n, late, fix, tone) => { k.stat('sus', n, tone); k.stat('late', late, tone); k.stat('fix', fix, tone); };
    const test = async ok => { busy = 1; for (let i = 0; i < 3; i++) k.send(wire, { color: C.yellow, speed: 7 + i * 2 }); await k.wait(480); busy = 0; light(ok ? C.mint : C.red); k.state(ci, ok ? null : 'hot'); ciL.text(ok ? 'CI green' : 'CI red').cls(ok ? 'good' : 'hot'); };
    const lost = async () => { paint(C.orange); light(C.red); k.puff([TX, 2, TZ], { color: [C.red, C.orange], n: 18 }); tag.forEach(l => l.text('Whose fault?').cls('yel')); result(15, '~2 days', daily ? 'all afternoon' : 'till midnight', 'bad'); folk.forEach(f => k.shake(f, 700)); };

    const week = () => k.run(async () => {
      reset();
      k.note(!daily ? 'Since Monday everyone has been on their own branch. Nobody has seen anyone else\'s part.' : bot ? 'Each finished piece goes straight in, and the machine builds and tests it at once.' : 'Merged daily, the notebook stays tidy. But nobody checks whether it still works.');
      for (let q = 0; q < 5; q++) {
        day.set(DAYS[q]); if (q === 2 && !(daily && bot)) k.note('On Wednesday An writes a line wrong. Nobody knows, not even An.'); if (q === 4 && daily) k.note(bot ? 'Thursday and Friday, merges keep coming, all still green.' : 'For two days everyone has been stacking new work on that broken line.'); await Promise.all([0, 1, 2].map(p => fly(q * 3 + p, (daily ? TOWER : PILE)(q * 3 + p), 480, p * 110))); await k.wait(daily && !bot ? 260 : 80);
        if (!daily || !bot) continue;
        await test(q !== 2); if (q !== 2) continue;
        block.color(BUG, C.red); mainL.text('Red: 1 change').cls('hot'); tag[0].text('An\'s new line').cls('hot'); result(1, '~minutes', '5 minutes', 'good');
        k.note('Wednesday goes red, minutes after An pushed. Just one change to suspect.', 'bad'); await k.wait(1500);
        k.note('An still remembers the edit. The team waits for main to go green before pushing again.'); await fly(BUG, HOME(BUG), 450); k.shake(folk[0], 400); await k.wait(450); block.color(BUG, C.pink); await fly(BUG, TOWER(BUG), 450); await test(true); mainL.text('Main branch').cls(''); tag[0].text('An').cls(''); await k.wait(350);
      }
      if (daily && bot) { mainL.text('Main is green').cls('good'); k.puff([TX, 2.6, TZ], { n: 22, color: HUE }); k.note('Same 15 changes, same bug, sorted in 5 minutes. Everyone\'s home on time Friday.', 'good'); return; }
      if (!daily) { k.note('Friday afternoon, 15 changes pour in at once.'); await Promise.all(P.map((_, i) => fly(i, HEAP(i), 700, i * 35))); mainL.text('40 clashes').cls('hot'); k.move(knot, { s: 1, ry: 2 }, 600, k.ease.back); await k.wait(900); }
      if (bot) { await test(false); k.note('The machine goes red at once. But which of the 15 caused it?', 'bad'); } else { k.note('The team tries it by hand. It\'s broken! But whose fault?', 'bad'); }
      await k.wait(700); await lost(); mainL.text(daily ? 'Broken since Wed' : '40 clashes').cls('hot'); await k.wait(1700);
      k.note(daily ? 'Merge often with no test machine, and the bug sits quietly while new work piles on top.' : bot ? 'A machine but weekly merges is still blind: it says it\'s broken, it won\'t untangle it for you.' : 'The bug started Wednesday and showed up Friday, buried in a tangle.', 'bad');
    });
    reset();

    return {
      fit: { center: [-.1, 1.55, 0], box: [11, 3.7, 5], az: .22, pol: 1.05, tall: { box: [11, 3.4, 4.6], az: .1, pol: .98 } },
      stats: [['sus', 'Suspects'], ['late', 'Found after'], ['fix', 'Fixed in']],
      controls: [
        { type: 'seg', id: 'mode', options: [['week', 'Merge Fridays'], ['day', 'Merge daily']], value: 'week' },
        { type: 'btn', id: 'go', label: 'Run a week', main: true },
        { type: 'seg', id: 'bot', label: 'CI machine', options: [['no', 'No machine'], ['yes', 'With CI']], value: 'no' },
      ],
      hello: 'On Wednesday An will write one line wrong. Press “Run a week” to see how long the team takes to notice.',
      on(id, v) {
        if (id === 'go') return week();
        if (id === 'mode') daily = v === 'day'; else bot = v === 'yes';
        k.run(async () => reset()); k.note(id === 'mode' ? (daily ? 'Each finished piece gets merged the same day.' : 'Everyone holds on to their part until Friday afternoon.') : bot ? 'Install a machine: whenever the main branch changes, it builds and tests.' : 'Without a machine, you wait for someone to sit down and try it.');
      },
      tick(dt) { gear.rotation.y += dt * (bot ? busy ? 9 : .5 : 0); },
    };
  },
};
