// Bản v42 giấu ba lỗi, mỗi lỗi chỉ lộ ra khi chỗ thử giống tiệm thật ở đúng điểm đó. Kéo cho tiệm thử giống dần mà xem.
export default {
  real: 'A practice opening',
  map: [['Tasting at home', 'Running on your laptop'], ['A practice shop, family only', 'Staging'], ['The real shop', 'Production'], ['Same cake box, new address', 'Same artifact, different config']],
  plain: 'Before opening day, we set up a shop just like the real one and invite family to eat. Anything too salty gets fixed. Customers aren\'t in yet, so nobody has had to eat a bad dish.',
  kid: ['It tastes good at home, so just open the doors?',
    ['At home two people eat. In a shop a hundred order at once, and lots of new things show up.', '“Right, nobody queues up at home!”'],
    ['Local differs from production in data, config and instance count, so go through staging.', '“Who\'s low-cal?” True, but Na doesn\'t see the difference. Picture a hundred people ordering.'],
    ['Because food cooked at home is always bad, and only tastes good once it\'s served in a shop.', '“Mom\'s food is good!” Tasting at home still matters. Home just lacks things the real shop has.']],
  gaps: [
    ['Isn\'t a roughly similar practice shop enough?', 'Wherever it differs, bugs slip through right there. The closer it is, the more you catch.', 'Pick “With staging” and drag “Like real shop”.'],
    ['Shall we copy the real customer book over too?', 'Not as is. Remove names and phone numbers first, since lots of people go in the practice shop.'],
    ['Pass the practice shop and it can\'t break?', 'Not for sure. Real customers do surprising things, so keep watching after opening.'],
  ],
  when: ['The app calls outside services: bank, email, maps', 'Config or database changes that small tests miss', 'Someone else must see it before customers do'],
  cost: ['Costs another set of machines and someone to mind it', 'Untended it drifts: green but not trustworthy', 'Teams sharing one staging must wait for each other'],
  numbers: [['From finished code to release', 'hours, not weeks'], ['Builds for the two places', '1, shared'], ['What may differ', 'config']],
  say: 'I keep staging like production: same artifact, same kind of database, same way of deploying, only config differs. Data is big enough but scrubbed of personal info. What staging can\'t mimic I catch with a canary.',
  deep: [
    ['Where must staging match production?', 'Same type and version of database (not SQLite here and Postgres there), same deploy method, data near real size. Twelve-factor calls this dev/prod parity.'],
    ['With staging, why still need a canary?', 'Staging has no real customers, so no real traffic or odd habits. A canary catches what\'s left while only a few people feel it.'],
    ['What if many people need to test at once?', 'Give each pull request its own copy, removed after merging (a preview environment). That needs infrastructure written as files so it builds fast.'],
  ],
  quiz: [
    { q: 'Staging has 100 orders, production 2 million. Order history works in staging but hangs live. Fix?', a: ['Load real-size data, names and phones removed', 'Copy the customers\' whole database, to match', 'Drop staging, since it can\'t catch this bug'], ok: 0, why: 'The bug only shows with enough data. But copying customer info where many people go is leaking it yourself.' },
    { q: 'Staging uses SQLite to stay light, production uses Postgres. Biggest risk?', a: ['Staging runs slower, so testing takes hours', 'A query works in staging, fails in production', 'None, since SQL is SQL and runs the same'], ok: 1, why: 'The two databases read some queries differently. Wherever they differ, bugs slip through.' },
    { q: 'Version v42 passed staging. What goes to production?', a: ['A rebuild from the same commit', 'A rebuild in production mode', 'That same v42 artifact, new config'], ok: 2, why: 'A rebuild is something nobody has tried. Keep the box and change only the config outside it.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SX = [-1.15, 3.55], PX = [-1.12, 0, 1.12], ZP = .4;
    k.platform(12, 6.4, '#ecdcc0', Y);
    const shops = [k.shop(C.sky, 'cake'), k.shop(C.pink, 'cake')]; shops.forEach((s, i) => { s.position.set(SX[i], Y, -1.8); s.scale.setScalar(.92); });
    const you = k.group(k.laptop(), k.person(C.mint)); you.children[1].position.set(-.72, 0, .1); you.children[1].rotation.y = 1.1; you.children[0].position.set(.2, .02, 0); you.position.set(-4.5, Y, -.3); you.rotation.y = .25;
    // Ba chỗ hay khác nhau: cổng ngân hàng, sổ đơn, số máy. Tiệm thật có đủ, tiệm thử thì tùy bạn dựng
    const bank = () => k.build([[G.box(.86, .1, .7, .03), C.steel, 0, .05, 0], [G.box(.7, .5, .5, .04), C.white, 0, .35, 0], [G.roof(.92, .28, .72), C.yellow, 0, .74, 0], ...[-.24, 0, .24].map(x => [G.cyl(.05, .05, .5, 10), C.gray, x, .35, .29])], 'stg-bank');
    const book = n => k.database({ r: .4, n }), rack = n => { const g = k.group(); for (let i = 0; i < n; i++) { const s = k.server({ h: .95, w: .5 }); s.scale.setScalar(.72); s.position.set((i - (n - 1) / 2) * .37, 0, (i % 2) * .12); g.add(s); } return g; };
    const at = (o, s, i) => { o.position.set(SX[s] + PX[i], Y, ZP); return o; };
    [bank(), book(3), rack(3)].forEach((o, i) => { at(o, 1, i); if (i === 1) o.scale.setScalar(.66); });
    const real = [bank(), book(3), rack(3)].map((o, i) => at(o, 0, i)), poor = [bank(), book(1), rack(1)].map((o, i) => at(o, 0, i)); real[1].scale.setScalar(.66); poor[1].scale.setScalar(.66); k.state(poor[0], 'ghost');
    const PART = ['Bank', 'Order book', 'Machines'], WHY = ['wrong bank address, customers can\'t pay', 'two million orders in the book, history page hangs', 'customer lands on another machine, cart is empty'];
    [[real, 'complete, just like the real shop.'], [poor, 'rougher than the real shop, so bugs slip through.']].forEach(([l, t]) => l.forEach((o, i) => k.tap(o, () => k.note(`${PART[i]} in the practice shop: ${t}`, l === poor ? 'bad' : ''))));
    const parcel = k.build([[G.box(.62, .56, .6, .04), C.wood, 0, .28, 0], [G.box(.14, .57, .61, .02), C.paper, 0, .28, 0]]), num = k.sign('v42', .5, .26, { bg: C.white }); num.position.set(0, .3, .32); parcel.add(num);
    const bug = [0, 1, 2].map(() => k.build([[G.sph(.2, 16), C.red, 0, .2, 0, { sz: 1.25 }], [G.sph(.12, 12), C.dark, 0, .2, .27], ...[[-.1, .36, .06], [.1, .36, .06], [-.12, .34, -.12], [.12, .34, -.12]].map(p => [G.sph(.05, 8), C.dark, ...p]), ...[-.14, .02, .16].flatMap(z => [-1, 1].map(s => [G.box(.1, .04, .04, .01), C.dark, s * .2, .05, z]))], 'stg-bug'));
    const crowd = k.crowd(8), stand = i => [SX[1] - 1.35 + (i % 4) * .9, 2 + (i >> 2) * .62], face = c => { for (let i = 0; i < 8; i++) crowd.color(i, c || [C.yellow, C.pink, C.mint, C.sky, C.orange][i % 5]); };
    for (let i = 0; i < 8; i++) crowd.set(i, ...stand(i), Math.PI, .8, Y);
    const taster = k.person(C.navy, { hat: 'cap' });
    const youL = k.explain(you, 'Laptop', 'runs fine, but there\'s no bank, no two million orders and no three machines.', { y: 1.75 });
    const shopL = [k.explain(shops[0], 'Staging', () => staged ? 'staging: customers can\'t get in, so a failure here hurts nobody.' : 'not set up. Customers are the first testers.', { y: 2.75 }), k.explain(shops[1], 'The real shop', 'production: customers are buying cakes. A bug here happens in front of them.', { y: 2.75 })];
    const tag = k.label(parcel, 'Version v42', { y: .95, onTap: () => k.note('Version v42: all tests green, yet three unknown bugs inside.') });

    let staged = false, like = 1;
    const reset = () => {
      k.state(shops[0], staged ? null : 'ghost'); k.state(shops[1], null); shops.forEach((s, i) => { s.position.x = SX[i]; }); shopL[0].text(staged ? 'Staging' : 'No staging yet').cls(staged ? '' : 'off'); shopL[1].text('The real shop').cls('');
      real.forEach((o, i) => { o.visible = staged && i < like; poor[i].visible = staged && i >= like; }); bug.forEach(b => { b.visible = false; }); taster.visible = false; face(); parcel.position.set(-3.75, Y, 1.7); parcel.rotation.y = 0; tag.text('Version v42').cls(''); num.set('v42', C.white); youL.text('Laptop');
      k.stat('like', staged ? like + '/3' : '0/3', staged && like > 2 ? 'good' : ''); k.stat('got', staged ? '0' : '–'); k.stat('hit', '–');
    };
    const pop = (i, s) => { const b = bug[i]; b.position.set(SX[s] + PX[i], Y + 1.02, ZP + .25); b.visible = true; k.pop(b, 0, 1.15); k.puff([SX[s] + PX[i], 1.6, ZP], { n: 8, color: s ? C.red : C.yellow }); };
    const release = () => k.run(async () => {
      reset(); const n = staged ? like : 0;
      k.note('All tests green, runs fine on the laptop. Release it.'); youL.text('It works!'); await k.wait(700); youL.text('Laptop');
      if (staged) {
        await k.hop(parcel, { x: SX[0], z: 2.1 }, 1.3, 800); taster.position.set(SX[0] - 1.7, Y, 1.35); taster.visible = true; k.pop(taster); k.note('Put it in the practice shop and family tries every corner.');
        for (let i = 0; i < 3; i++) { await k.move(taster, { x: SX[0] + PX[i] - .1, z: 1.4 }, 380); if (i < like) { pop(i, 0); k.stat('got', i + 1, 'good'); k.note(`Caught: ${WHY[i]}.`, 'good'); await k.wait(850); await k.move(bug[i], { s: 1e-3 }, 250); bug[i].visible = false; } else { k.note(`${PART[i]} here differs from the real shop, so nothing looks odd.`); await k.wait(650); } }
        k.move(taster, { x: SX[0] - 1.7 }, 400); if (n) { num.set('v43', C.white); tag.text(`Version v43, ${n} fixes`).cls('good'); k.pop(parcel); k.note('Fixed, so box it anew as v43 and run it through the practice shop again.'); await k.wait(1000); }
      }
      await k.hop(parcel, { x: SX[1] - 2.2, z: 1.7 }, 1.3, 850); await k.wait(200);
      for (let i = n; i < 3; i++) { pop(i, 1); k.stat('hit', `Bugs: ${i - n + 1}`, 'bad'); k.state(shops[1], 'hot'); k.shake(shops[1], 350, .04); shopL[1].text('Customer hit a bug').cls('hot'); face(C.red); k.note(`A customer hit it: ${WHY[i]}.`, 'bad'); await k.wait(950); }
      if (n > 2) { k.state(shops[1], 'good'); shopL[1].text('Running fine').cls('good'); k.stat('hit', '0 bugs', 'good'); k.puff([SX[1], 3, -1], { n: 22, color: [C.mint, C.yellow, C.pink] }); k.note('All three bugs showed up in staging, none reached customers. Still watch the numbers after release.', 'good'); return; }
      k.note(!staged ? 'Customers became the first testers. Pick “With staging” and release again.' : n ? `Staging caught ${n}, missed ${3 - n}. The misses are exactly where it differs from the real shop.` : 'A staging nothing like the real shop is as good as none. Drag “Like real shop” up.', 'bad');
    });
    reset();

    return {
      fit: { center: [0, 1.15, .1], box: [11.5, 3, 5.8], az: .06, pol: 1.02, tall: { box: [11.6, 2.8, 5.4], az: 0, pol: .9 } },
      stats: [['like', 'Matches real'], ['got', 'Caught early'], ['hit', 'Customers hit']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Test where', options: [['no', 'Laptop only'], ['yes', 'With staging']], value: 'no' },
        { type: 'range', id: 'like', label: 'Like real shop', min: 0, max: 3, value: 1, format: v => v + '/3' },
        { type: 'btn', id: 'go', label: 'Release v42', main: true },
      ],
      hello: 'Version v42 has three unknown bugs. Press “Release v42” to see who meets them first.',
      on(id, v) { if (id === 'go') return release(); if (id === 'like') like = v; else staged = v === 'yes'; k.run(async () => reset()); k.note(!staged ? id === 'like' ? 'There\'s no staging to match yet. Pick “With staging” first.' : 'Tested on the laptop, then straight to the real shop.' : ['Staging set up just for show, nothing like the real thing.', 'Staging has a bank gateway to test payments.', 'Add a real-size order book, customer names removed.', 'The bank, the order book and three machines, like the real shop.'][like]); },
    };
  },
};
