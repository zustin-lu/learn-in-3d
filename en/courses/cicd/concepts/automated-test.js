// Băng chuyền qua dàn robot nếm: mỗi con chỉ nếm đúng một vị. Không có robot thì khách là người nếm.
import { makeNode } from '../world/models.js';

export default {
  real: 'The cake-tasting robot',
  map: [['One robot, one flavor', 'One test checks one thing'], ['A bad cake stops the belt', 'Red test, no release'], ['A customer bites and winces', 'A bug reaches production'], ['A new robot for the new flavor', 'Write a test for the bug that slipped']],
  plain: 'Change the sugar a bit and the cake turns salty, who knew. So before any batch reaches the counter, robots taste every flavor: sweet, salty, soft. A bad one is held back, and customers never eat it.',
  kid: ['With tasting robots, will the cake never be bad again?',
    ['It still can. Robots only taste what we told them to, and skip anything else.', '“Then tell it to taste for spicy too!”'],
    ['No, a passing test only proves the written cases, not that every bug is gone.', '“What\'s a test-pass?” True, but it\'s all jargon. Tell about the robot that only tastes what it\'s told.'],
    ['Yes, once the robot nods, the cake is surely tasty and nobody needs to watch it.', '“What if it tastes weird?” The robot doesn\'t know weird. It only tastes what it was told to.']],
  gaps: [
    ['Without robots, who does the tasting?', 'The customers. And when they bite a bad cake, the shop sells nothing all evening.', 'Pick “No tests” and “Known bug”, then press “Push new version”.'],
    ['What if it\'s bad in a way nobody thought of?', 'Then it slips through. But only once: add a robot for that flavor and next time it\'s caught.', 'Pick “With tests” and “New bug”, press “Push new version”, then “Add a test”.'],
    ['Why not have a person taste it, to be sure?', 'A person tastes carefully at first, then gets bored and skips. A robot is as careful the hundredth time.'],
  ],
  when: ['Where breakage costs money: cart, payment', 'Bugs that have already happened once', 'Many people editing one app'],
  cost: ['Writing and fixing tests takes time, like code', 'If tests are slow, people find ways to skip them', 'All green still doesn\'t mean no bugs'],
  numbers: [['Results should arrive in', 'under 10 minutes'], ['Suggested test mix (Google)', '70/20/10'], ['Each bug that reaches users', 'add 1 test']],
  say: 'I test the money path first: cart and checkout. When a bug reaches customers, I write a test that reproduces it before fixing it, so it can\'t come back.',
  deep: [
    ['What does 70/20/10 mean?', 'Google suggests it as a starting point: 70% unit tests, 20% integration tests, 10% end-to-end tests. It\'s no law. The point is that small, fast tests should be the most.'],
    ['Are more tests always better?', 'Not really. DORA says a small suite you trust beats hundreds of flaky ones. If it goes red for no reason all the time, nobody looks anymore.'],
    ['An end-to-end test finds a bug the unit tests miss. Now what?', 'Add a small test at a lower level for that bug. Next time it reports faster and points closer to the problem.'],
  ],
  quiz: [
    { q: 'Binh edits the cart button and the checkout test goes red. What now?', a: ['Delete it, Binh didn\'t touch checkout', 'Release on time, look at it tonight', 'Stop and find why checkout broke too'], ok: 2, why: 'The red test is doing its job: it shows that somewhere nobody expected broke too.' },
    { q: 'All 200 tests are green, yet a customer says a cake shows a price of 0. Which is right?', a: ['No test checks the price display', 'All green, so the customer misread', 'This test suite is useless, drop it'], ok: 0, why: 'A test only catches what it was written to catch. Write one for the price display, then fix it.' },
    { q: 'You have one day to write tests for a cake shop app. Where do you start?', a: ['The About page, since it\'s the shortest', 'Ordering and paying, or orders are lost', 'One test per file, so it\'s split fairly'], ok: 1, why: 'Start where breaking hurts most. Add the rest over time: each bug that slips gets a new test.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, BY = Y + .92, CHECK = ['Log in', 'Cart', 'Checkout', 'Cake price'], RX = [-2.2, -.85, .5, 1.85], END = 2.75, CREAM = [C.pink, C.yellow, C.sky, C.purple];
    k.platform(10, 5.4, '#e9d3ae', Y);
    // Băng chuyền
    const belt = k.build([[G.box(6.8, .16, 1, .05), C.dark, 0, .78, 0], [G.box(6.8, .14, .08, .03), C.yellow, 0, .86, .52], [G.box(6.8, .14, .08, .03), C.yellow, 0, .86, -.52], ...[-3, -1, 1, 3].map(x => [G.box(.14, .72, .8, .03), C.steel, x, .36, 0])]); belt.position.set(-.15, Y, .3); k.tap(belt, () => k.note('The belt: the road from Binh\'s code to customers. Where nobody is watching, bugs go straight through.'));
    const cleats = k.many(G.box(.05, .03, .86, .01), 13, { color: C.steel });
    const dev = k.person(C.sky, { hair: '#6b4a3a' }); dev.position.set(-4.2, Y, .3); dev.rotation.y = 1.3; dev.scale.setScalar(1.25);
    k.explain(dev, 'Binh', () => bug === 'pay' ? 'only edited the cart button, and never expected checkout to break.' : bug === 'odd' ? 'changed how discounts work, and cakes now show a price of 0.' : 'edited the cart button, and nothing broke this time.', { y: 1.65 });
    // 4 robot, mỗi con giữ một bảng tên và một đèn
    const bots = CHECK.map((t, i) => {
      const b = makeNode(k, { k: 'bot' }), s = k.sign(t, 1.28, .42, { size: .25 }), l = k.mesh(G.sph(.16), C.gray), g = k.group(b); g.position.set(RX[i], Y, -1.25); b.scale.setScalar(.95); s.position.set(RX[i], Y + .36, .87); l.position.set(RX[i], Y + 2.15, -1.25);
      k.tap(g, () => k.note(`The “${t.toLowerCase()}” test: it checks just this one thing and knows nothing else.`)); return { g, b, s, l };
    });
    const botL = k.explain(bots[0].g, 'Automated tests', () => on ? 'each robot tastes only the flavor it was told. It knows no others.' : 'none written yet. The new version goes straight to customers.', { y: 2.55 });
    // Bản mới: chiếc bánh 4 vị, nhìn ngoài không thấy lỗi
    const cake = k.build([[G.cyl(.5, .5, .06, 28), C.steel, 0, .03, 0], [G.cyl(.42, .42, .3, 28), '#ffe1c2', 0, .21, 0], [G.cyl(.43, .43, .08, 28), C.pink, 0, .38, 0], ...CREAM.map((c, i) => [G.sph(.11, 12), c, Math.cos(i * 1.57 + .78) * .24, .47, Math.sin(i * 1.57 + .78) * .24])]); k.tap(cake, () => k.note('The new version looks the same as always. You only find a fault by trying it.'));
    const wrong = k.sign('', 1.5, .42, { bg: C.red, fg: '#ffffff', size: .24 });
    const guests = k.crowd(5, [C.yellow, C.pink, C.white, C.orange, C.purple]), BODY = [C.yellow, C.pink, C.white, C.orange, C.purple], spot = i => i < 3 ? [3.75, -.75 + i * .95] : [4.4, -.3 + (i - 3) * .95];
    const guestL = k.explain([4.1, Y + 1.5, -.75], 'Customers', () => on ? 'only meet the bugs that no test guards against.' : 'are doing the tests\' job, for free.');

    let on = false, bug = 'pay', extra = false, leaked = false, roll = 0;
    const lamp = (i, c) => { const m = bots[i].l.material; m.color.set(c); m.emissive.set(c === C.gray ? '#000' : c); m.emissiveIntensity = .4; if (c !== C.gray) k.pop(bots[i].l); };
    const live = i => on && (i < 3 || extra), bad = () => ({ pay: 2, odd: 3 })[bug] ?? -1, total = () => on ? (extra ? 4 : 3) : 0;
    const roster = () => { bots.forEach((b, i) => { const a = live(i), show = i < 3 || extra; b.g.visible = b.s.visible = show; b.l.visible = a; k.state(b.b, a ? null : 'dim'); b.s.material.opacity = a ? 1 : .45; }); botL.cls(on ? '' : 'off').text(on ? 'Automated tests' : 'No tests yet'); k.stat('n', on ? total() + ' tests' : 'None'); };
    const set = x => cake.position.set(x, BY, .3), slide = (x, ms) => { const a = cake.position.x; return k.tween(ms, t => { set(a + (x - a) * t); roll += .012; }, k.ease.lin); };
    const reset = () => { leaked = false; set(-3.1); cake.visible = true; cake.scale.setScalar(1.1); k.state(cake, null); wrong.visible = false; bots.forEach((b, i) => { lamp(i, C.gray); b.l.scale.setScalar(1); b.g.position.set(RX[i], Y, -1.25); }); roster(); for (let i = 0; i < 5; i++) { guests.set(i, ...spot(i), -Math.PI / 2, 1, Y); guests.color(i, BODY[i]); } guestL.text('Customers').cls(''); k.stat('hurt', '–'); k.stat('t', '–'); };
    const mark = (t, x) => { wrong.set(t); wrong.visible = true; wrong.position.set(x, BY + 1.05, .5); k.pop(wrong); };
    const go = () => k.run(async () => {
      reset(); const b = bad(); k.note(bug === 'odd' ? 'Binh changes how discounts work, then pushes a new version.' : 'Binh edits the cart button, then pushes a new version.'); k.shake(dev, 400, .04); await k.wait(500);
      if (!on) { k.note('Nobody retries it. The cake looks fine and goes straight to customers.'); await slide(END, 2600); }
      else for (let i = 0; i < 4; i++) {
        if (!live(i)) continue;
        await slide(RX[i], 520); k.move(bots[i].g, { z: -.95 }, 160); await k.wait(260); await k.hop(bots[i].g, { z: -1.25 }, .18, 260);
        if (i !== b) { lamp(i, C.mint); k.stat('n', `${i + 1}/${total()} green`, 'good'); continue; }
        lamp(i, C.red); k.stat('n', '1 red', 'bad'); k.state(cake, 'hot'); mark(i === 2 ? 'Checkout broke' : 'Price 0', RX[i]); k.puff([RX[i], 2, .3], { n: 12, color: C.red }); k.stat('hurt', '0/5', 'good'); k.stat('t', '~1 minute', 'good'); await k.wait(900);
        k.note(i === 2 ? 'Red test, the belt stops. Binh knows in ~1 minute, and customers never do.' : 'The old bug is back, but this time it\'s guarded. Customers never knew.', 'good'); return;
      }
      if (on) { k.note(`All ${total()} tests green. Off to the counter.`); await slide(END, 600); } await k.wait(700);
      if (b < 0) { for (let i = 0; i < 5; i++) guests.color(i, C.mint); guestL.text('Yum!').cls('good'); k.puff([4, 1.4, .3], { n: 18, color: [C.mint, C.yellow, C.pink] }); k.stat('hurt', '0/5', 'good'); k.stat('t', on ? '~1 minute' : 'Unknown', on ? 'good' : 'warn'); k.note(on ? 'Everything retried in ~1 minute, all green. Now you dare to release.' : 'Lucky this time, nothing broke. But before releasing, nobody could be sure.', on ? 'good' : ''); return; }
      leaked = true; k.state(cake, 'hot'); mark(b === 2 ? 'Checkout broke' : 'Price 0', END - .1); for (let i = 0; i < 5; i++) guests.color(i, C.red); k.puff([4, 1.4, .3], { n: 16, color: C.red }); guestL.text(b === 2 ? 'Can\'t pay' : 'A free cake?').cls('hot'); k.stat('hurt', '5/5', 'bad'); k.stat('t', '~1 evening', 'bad');
      k.note(!on ? 'Customers are the first testers. Not one cake sells all evening.' : 'Three green tests and the bug still got through: nothing guards the price. Press “Add a test”.', 'bad');
    });
    const write = () => {
      if (!on) return k.note('There are no robots yet. Pick “With tests” first.');
      if (extra) return k.note('The price test is in place. Press “Push new version” to see if it catches it.');
      if (!leaked || bug !== 'odd') return k.note('These three tests guard the key spots. Try “New bug” and see if it slips through.');
      k.run(async () => { extra = true; reset(); k.pop(bots[3].g); k.puff([RX[3], 1.5, -1], { n: 14, color: [C.mint, C.yellow] }); await k.wait(500); k.note('One more robot, just for the cake price. Press “Push new version” with that same bug.', 'good'); });
    };
    reset();

    return {
      fit: { center: [0, 1.25, .1], box: [9.7, 3.2, 4.8], az: .08, pol: 1.06, tall: { center: [0, 1.15, .3], box: [9.4, 3, 4.2], az: 0, pol: 1 } },
      stats: [['hurt', 'Customers hit'], ['t', 'Found after'], ['n', 'Test']],
      controls: [
        { type: 'seg', id: 'on', options: [['no', 'No tests'], ['yes', 'With tests']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Push new version', main: true },
        { type: 'seg', id: 'bug', label: 'The new bug', options: [['pay', 'Known bug'], ['odd', 'New bug'], ['none', 'No bug']], value: 'pay' },
        { type: 'btn', id: 'add', label: 'Add a test' },
      ],
      hello: 'Binh just edited the cart button. Press “Push new version” to see who finds the bug.',
      on(id, v) { if (id === 'on') { on = v === 'yes'; extra = false; k.run(async () => reset()); k.note(on ? 'Three robots, each guarding one spot.' : 'Nobody is watching the belt.'); } if (id === 'bug') { bug = v; k.run(async () => reset()); k.note({ pay: 'Fix the cart, break checkout. The team has seen this kind of bug before.', odd: 'The cake shows a price of 0. A kind of bug nobody has thought of.', none: 'This version is clean. But how would you know for sure?' }[v]); } if (id === 'go') go(); if (id === 'add') write(); },
      tick() { const s = roll % .53; for (let i = 0; i < 13; i++) cleats.set(i, -3.5 + i * .53 + s, Y + .875, .3); },
    };
  },
};
