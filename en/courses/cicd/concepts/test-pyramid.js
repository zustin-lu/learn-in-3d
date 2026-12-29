// Tháp test và cây kem lộn ngược: cùng một lỗi, bên nào báo sớm hơn và chỉ đúng chỗ hơn.
const LAY = [7, 6, 5, 4, 2, 1], CELL = 24;
// Mỗi tầng: [số bài, phút]. Thứ tự: test nhỏ, test ghép, test cả app
const PLAN = { cone: [[10, 0], [30, 1], [200, 45]], pyr: [[700, 1], [200, 6], [35, 8]] };

export default {
  real: 'Taste the batter, taste the cake',
  map: [['Taste a pinch of batter', 'Small test (unit test)'], ['Taste cream and sponge together', 'Joined test (integration test)'], ['Eat a whole cake', 'Whole-app test (end-to-end)'], ['Many small tastes, few big ones', 'Test pyramid: wide base, sharp tip']],
  plain: 'Tasting a pinch of batter is quick, you know at once if it\'s off. Taste only the finished cake and it takes ages, and you can\'t tell if the batter or the cream is bad. So taste lots of pinches, few whole cakes.',
  kid: ['So can we just skip tasting the whole cake?',
    ['No. Good batter and good cream can still be bad together, so you still try a few slices.', '“Like melon and fish sauce, fine apart!”'],
    ['No. Green unit tests can still fail at integration, so keep a few end to end for main flows.', '“What\'s in-ta-gray?” True, but Na can\'t follow. Say good batter and good cream can clash.'],
    ['Sure. If each thing is tasty, any mix of them is tasty, so why taste the whole cake at all.', '“So melon dipped in fish sauce is yummy?” No. Where things join needs tasting too, just a little.']],
  gaps: [
    ['The whole cake is the surest test, so why not only that?', 'It takes too long and nobody likes waiting. And when it tastes bad you don\'t know where, so you hunt it all.', 'Pick “Ice cream cone” and press “Run all tests”.'],
    ['Every pinch is fine but the cake is still bad?', 'The problem is where they join. Once found, add a small taste right there so you know sooner next time.', 'Pick “Test pyramid” and “Parts mismatch”, then press “Run all tests”.'],
    ['Must it be exactly seven small, two medium, one big?', 'No, that\'s only a first guess. Just have many small ones, few big ones, and a very quick finish.'],
  ],
  when: ['You have more tests and CI keeps getting slower', 'A red test takes hours to pin down', 'You\'re unsure which layer a new test belongs in'],
  cost: ['All small tests green can still fail at the joins', 'Code must be split neatly to write small tests', 'Prune evenly: drop top tests that repeat lower ones'],
  numbers: [['First guess at the mix (Google)', '70/20/10'], ['One small test', '~a few milliseconds'], ['One whole-app test', '~10 seconds to 1 minute'], ['Results should come in', '~10 minutes']],
  say: 'I push tests as low as I can: unit tests for calculations, integration tests for joins, and only a few end-to-end for the money path. If a bug gets past them, I add a test lower down.',
  deep: [
    ['Is 70/20/10 a rule?', 'No. Google calls it a first guess. An app with little math and many joins can fairly have a bigger middle. What to keep is fewer the higher you go.'],
    ['The whole-app test is red, lower ones green. Now?', 'Reproduce that bug with a small test first, then fix it. Next time it shows in the first minute and points right at the problem.'],
    ['Why are whole-app tests often flaky?', 'They touch network, browser, data and time: much that isn\'t your code. Google measured (2017) that 14% of large tests were flaky in a week, but only 0.5% of small ones.'],
  ],
  quiz: [
    { q: 'A discount function has 12 cases. How to test it?', a: ['12 whole-app tests, each placing one order', '12 unit tests, plus 1 end-to-end order test', 'Click through by hand, formulas rarely change'], ok: 1, why: 'Unit tests check math in a flash and point at the failing case. The end-to-end test only checks that ordering works.' },
    { q: 'All 300 tests open a real browser and CI takes 50 minutes. Where do you start?', a: ['Delete all browser tests to speed it up', 'Move all of them to a midnight run', 'Gradually move the logic into unit tests'], ok: 2, why: 'You keep the guarding, just in a faster form. Delete them and you\'re blind, run at night and you learn tomorrow.' },
    { q: 'Both sides\' unit tests are green, but one sends “cost” and the other reads “price”. Which layer is missing?', a: ['An integration test between them', 'More unit tests for each side', 'Nothing, it was just bad luck'], ok: 0, why: 'Each side is right on its own. The mismatch only shows when the two actually talk to each other.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, CX = -2.35, S = .56, HL = .47, TINT = [C.sky, C.yellow, C.orange], TEN = ['Unit tests', 'Integration', 'End-to-end'];
    k.platform(11.4, 6.2, '#f1e2c8', .14);
    // Mỗi tầng là một nhóm khối riêng; tháp và cây kem chỉ khác nhau chỗ xếp
    const lay = (cone, t) => { const out = []; for (const l of [t * 2, t * 2 + 1]) { const n = LAY[cone ? 5 - l : l], o = (n - 1) / 2; for (let i = 0; i < n * n; i++) out.push([(i % n - o) * S, (l + .5) * HL, ((i / n | 0) - o) * S]); } return out.sort((a, b) => b[2] - a[2] || a[0] - b[0]); };
    const SPOT = { cone: [0, 1, 2].map(t => lay(true, t)), pyr: [0, 1, 2].map(t => lay(false, t)) };
    const tier = [0, 1, 2].map(t => { const m = k.many(G.box(S * .93, HL * .93, S * .93, .05), 85); m.mesh.position.set(CX, Y + .1, 0); return m; });
    k.build([[G.cyl(1.5, 1.7, .12, 40), C.wood, 0, .05, 0]]).position.set(CX, Y, 0);
    const ABOUT = ['tries one small function in milliseconds. Red tells you exactly which one is wrong.', 'checks that two or three parts fit when they talk to each other.', 'opens the real app and clicks through like a customer. Thorough but slow.'];
    const name = tier.map((m, t) => k.explain(m.mesh, TEN[t], ABOUT[t]));
    // App của tiệm: 24 phần, phần nào sáng đỏ là phần bị nghi
    const base = k.build([[G.box(4, .2, 2.9, .08), C.wood, 0, .1, 0], [G.box(3.8, .05, 2.7, .04), C.woodDark, 0, .2, 0]]); base.position.set(3.05, Y, .75);
    const part = k.many(G.box(.52, .22, .54, .06), CELL), cell = (i, up = 0) => part.set(i, 3.05 + (i % 6 - 2.5) * .61, Y + .33 + up, .75 + ((i / 6 | 0) - 1.5) * .64);
    const appL = k.explain(base, 'App: 24 parts', 'when a test goes red, every part that could be to blame lights up.', { y: -.1, z: 1.75 });
    // Đồng hồ
    k.build([[G.box(.1, 2.3, .1, .03), C.woodDark, 2, 1.15, 0], [G.box(.1, 2.3, .1, .03), C.woodDark, 4.1, 1.15, 0], [G.box(2.7, .95, .12, .07), C.navy, 3.05, 2.55, 0]]).position.set(0, Y, -1.7);
    const clock = k.sign('', 2.4, .75, { bg: 'none', fg: '#ffffff' }); clock.position.set(3.05, Y + 2.55, -1.62);

    let kind = 'cone', join = false, sway = 0;
    const paint = t => { const n = SPOT[kind][t].length; for (let i = 0; i < n; i++) tier[t].color(i, TINT[t]); };
    const stack = f => tier.forEach((m, t) => { const p = SPOT[kind][t]; for (let i = 0; i < 85; i++) i < p.length ? m.set(i, p[i][0], p[i][1] + (1 - f) * (1 + t), p[i][2], Math.max(f, .01)) : m.hide(i); });
    const time = m => clock.set(!m ? '0 minutes' : m < 1 ? '< 1 minute' : Math.round(m) + ' minutes');
    const reset = () => {
      sway = 0; stack(1); for (let t = 0; t < 3; t++) { paint(t); tier[t].mesh.rotation.z = 0; const l = name[t]; l.text(`${['Unit', 'Joined', 'Whole app'][t]}: ${PLAN[kind][t][0]}`).cls(''); l.x = (kind === 'cone' ? [1.45, 2.2, 2.75] : [2.75, 2.2, 1.55])[t]; l.y = [.5, 1.45, 2.45][t]; l.z = .6; l.k = ''; }
      for (let i = 0; i < CELL; i++) { cell(i); part.color(i, C.white); } appL.text('App: 24 parts').cls(''); time(0); k.stat('red', '–'); k.stat('sus', '–'); k.stat('all', kind === 'cone' ? '46 minutes' : '15 minutes');
    };
    const build = () => k.run(async () => { reset(); await k.tween(650, stack, k.ease.out); });
    const run = () => k.run(async () => {
      reset(); const plan = PLAN[kind], hit = kind === 'cone' ? 2 : join ? 1 : 0; let clockAt = 0;
      k.note(kind === 'cone' ? '10 unit tests and 30 integration tests. Everything else is crammed into end-to-end tests.' : '700 unit tests run first, each done in a flash.');
      for (let t = 0; t < 3; t++) {
        const n = SPOT[kind][t].length, len = plan[t][1], stop = t === hit ? [32.1 / n, 13.1 / n, .66][t] : 1, from = clockAt; let done = 0;
        if (t === 2 && kind === 'cone') k.note('Each one opens a browser, logs in, picks a cake, pays… Just wait.'); if (t === 1 && kind === 'pyr') k.note('All unit tests green. Now see how the parts fit together.');
        await k.tween((kind === 'cone' ? [350, 550, 3600] : [1100, 1300, 1300])[t] * stop, f => { for (const to = Math.floor(f * n * stop); done < to; done++) tier[t].color(done, C.mint); time(clockAt = from + len * stop * f); }, k.ease.lin);
        if (t !== hit) { name[t].cls('good'); continue; }
        tier[t].color(done, C.red); const p = SPOT[kind][t][done]; k.puff([CX + p[0], Y + p[1] + .4, p[2]], { color: C.red, n: 14 }); name[t].text(['Wrong: 100 − 10 = 80', 'Cart and wallet clash', '“Order failed”'][t]).cls('hot'); name[t].x -= 1.1; name[t].k = ''; break;
      }
      const mins = Math.max(1, Math.round(clockAt)); k.stat('red', kind === 'pyr' && !join ? '< 1 minute' : `~${mins} minutes`, kind === 'cone' ? 'bad' : 'good'); await k.wait(700);
      const list = kind === 'cone' ? [...Array(CELL).keys()] : join ? [8, 9] : [15];
      await k.tween(500, t => list.forEach(i => cell(i, t * .16))); list.forEach(i => part.color(i, kind === 'cone' ? C.orange : C.red)); k.stat('sus', `${list.length}/${CELL}`, kind === 'cone' ? 'bad' : 'good');
      appL.text(kind === 'cone' ? 'All 24 suspects' : join ? 'This exact join' : 'This exact part').cls(kind === 'cone' ? 'hot' : 'good'); if (kind === 'cone') sway = 1; await k.wait(300);
      k.note(kind === 'cone' ? `Half an hour of waiting to learn “order failed”. You still have to hunt for which part broke.` : join ? 'Unit tests miss it because each part is right. An integration test sees it and points at the join.' : 'Red in the first minute, pointing right at the wrong math. No need to wait for the two layers above.', kind === 'cone' ? 'bad' : 'good');
    });
    reset();

    return {
      fit: { center: [.1, 1.4, .1], box: [10, 3.5, 5], az: .3, pol: 1.02, tall: { box: [10.2, 3.3, 4.6], az: .1, pol: .98 } },
      stats: [['red', 'Red after'], ['sus', 'Suspects'], ['all', 'Full run']],
      controls: [
        { type: 'seg', id: 'kind', options: [['cone', 'Ice cream cone'], ['pyr', 'Test pyramid']], value: 'cone' },
        { type: 'btn', id: 'go', label: 'Run all tests', main: true },
        { type: 'seg', id: 'bug', label: 'Bug in the app', options: [['calc', 'Wrong math'], ['join', 'Parts mismatch']], value: 'calc' },
      ],
      hello: 'The app has one wrong calculation. Press “Run all tests” to see how soon and how clearly it shows.',
      on(id, v) {
        if (id === 'go') return run();
        if (id === 'kind') { kind = v; build(); k.note(v === 'cone' ? 'Ice cream cone: almost all end-to-end tests, only a few unit tests.' : 'Pyramid: 700 unit tests at the base, just 35 end-to-end tests at the top.'); return; }
        join = v === 'join'; k.run(async () => reset()); k.note(join ? 'The cart sends one format, the wallet reads another. Each part alone is right.' : 'A discount is miscalculated: 100 minus 10 comes out as 80.');
      },
      tick(dt, t) { if (sway) tier.forEach(m => { m.mesh.rotation.z = Math.sin(t * 2.4) * .025; }); },
    };
  },
};
