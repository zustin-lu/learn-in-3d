// 100 khách thật: chọn mời bao nhiêu người sang bản mới, rồi so tỉ lệ lỗi hai bên trước khi mời thêm.
const FAIL = .2;

export default {
  real: 'Inviting a few to taste',
  map: [['A few customers try the new cake', 'Canary group, say 5%'], ['Everyone else', 'Control group, old version'], ['Comparing who frowns more', 'Comparing error rate and latency'], ['Inviting more in waves', 'Ramping 5%, 25%, 100%']],
  plain: 'With a new cake, don\'t have the whole shop taste it. Invite a few first and watch if they frown more than the old-cake people. Fine? Invite more. Bad? Only a few are hit.',
  kid: ['We\'ve tasted it carefully, so why invite customers too?',
    ['Because real customers are all different, and we can\'t think of everything from the kitchen.', '“Like my friend Bi who can\'t eat peanuts!”'],
    ['Because canary limits the blast radius when a bug only shows up in production.', '“Isn\'t a canary a bird?” True, but Na isn\'t there yet. Tell about a customer who can\'t eat nuts.'],
    ['Because everyone who tastes will say it\'s yummy, so the shop invites them to hear praise.', '“What if they don\'t like it?” You invite them to find that out, not to hear nice things.']],
  gaps: [
    ['So the safest is to invite just one person, right?', 'One person tells you little. They may love it, and the next one may frown.', 'Pick “Quiet shop”, then press “Open new version”.'],
    ['Why compare with people eating the old cake?', 'If it\'s a hot day and everyone\'s frowning, two groups show whether the new cake is to blame.'],
    ['If it\'s bad, how many are hit?', 'Only those invited, and not even all of them. Everyone else still eats the old cake.', 'Drag down to 5%, pick “New: 20% errors”, then press “Open new version”.'],
  ],
  when: ['Enough customers for a real difference to show', 'Risky changes that tests struggle to cover', 'You already have numbers split by version'],
  cost: ['Two versions run side by side and must get along', 'Releases take longer, each step waits for data', 'With little traffic you wait long before deciding'],
  numbers: [['Common first step', '~1 to 5%'], ['5% canary, new one fails 20%', '1% errors overall'], ['Straight to 100%', '20% errors overall'], ['Watch each step for', '~minutes to hours']],
  say: 'I send 5% of traffic to the new version, compare its errors and latency with the old, roll back past a limit, else ramp up. A new version failing 20% means 1% overall. With little traffic I wait longer or do something else.',
  deep: [
    ['Why watch the canary group on its own, not the whole system?', 'Google SRE warns that service-wide averages hide a broken canary. 20% errors on 5% of customers looks like 1% overall, easy to take as normal.'],
    ['Who decides to roll back or carry on?', 'Let the machine: set limits first. If the new numbers drift far from the control group, stop and move people back. Martin Fowler calls this auto rollback a cluster immune system.'],
    ['How is it different from blue-green and feature flags?', 'Blue-green moves 100% at once, with fast rollback. Canary moves customers over bit by bit. A feature flag keeps one version and switches one feature on or off per group.'],
  ],
  quiz: [
    { q: 'Canary takes 5% of customers. The new version fails 20% of the time. What error rate does the whole system see?', a: ['About 20%', 'About 5%', 'About 1%'], ok: 2, why: '5% × 20% = 1%. Overall it looks tiny, so you have to look at the canary group\'s numbers alone.' },
    { q: 'An internal page gets 40 visits a day. A 5% canary ran for an hour with no errors. Verdict?', a: ['Too early to say, hardly anyone used it', 'The new one is good, open it to everyone', 'New beats old, since it had no errors'], ok: 0, why: '5% of 40 visits is 2 a day. No errors may just mean nobody ran into them yet.' },
    { q: 'The canary has 3% errors, the old group also has 3%, and yesterday both had 0.2%. First thought?', a: ['New version broken, roll back right now', 'Something hits both sides, look there', 'The canary passed, ramp up to 25%'], ok: 1, why: 'If both groups got worse alike, the new version isn\'t the cause. Don\'t expand while something\'s wrong.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, M = 100, OX = -2.15, NX = 3.2, CC = [C.yellow, C.sky, C.mint, C.purple, C.orange];
    k.platform(11, 7, '#ece3cb', .14);
    k.build([[G.box(5.7, .06, 4.3, .05), '#fffdf7', OX, Y + .03, .95], [G.box(4, .06, 4.3, .05), '#fbecc4', NX, Y + .03, .95]]);
    // Hai quầy phía sau, cạnh mỗi quầy là một cây thước đo tỉ lệ lỗi
    const stall = (x, c, cake) => { const g = k.build([[G.box(2.2, .8, .7, .06), C.wood, 0, .4, 0], [G.box(2.4, .1, .9, .04), C.woodDark, 0, .84, 0], [G.box(.09, 1.25, .09, .02), C.steel, -1.05, 1.45, -.3], [G.box(.09, 1.25, .09, .02), C.steel, 1.05, 1.45, -.3], [G.box(2.5, .1, .95, .04), c, 0, 2.1, -.05]]); const ck = k.cake(cake); ck.scale.setScalar(.85); const h = k.group(g, ck); ck.position.set(-.1, .88, .05); h.position.set(x - .1, Y, -2.15); return h; };
    const oldS = stall(OX, C.pink, C.pink), newS = stall(NX, C.yellow, C.yellow);
    const oL = k.explain(oldS, 'Old version', 'the rest of the customers. They give you something to compare with.', { y: 2.45 }), nL = k.explain(newS, 'New version', 'only gets the invited customers. If it breaks, only they feel it.', { y: 2.45 });
    const gauge = (x, t) => { const p = [[G.box(.62, .16, .5, .04), C.navy, 0, .08, 0], [G.box(.56, 2.3, .1, .05), C.navy, 0, 1.2, -.1], [G.box(.38, 2.1, .06, .03), '#fffdf7', 0, 1.24, -.04]]; for (let i = 1; i < 5; i++) p.push([G.box(.12, .025, .03, .005), C.steel, .13, .24 + i * .42, 0]); k.tap(k.build(p), () => k.note(t)).position.set(x, Y, -2); const m = k.mesh(G.box(.2, 1, .08, .03), C.mint, { emissive: C.mint, glow: .3 }); m.position.set(x - .05, 0, -1.98); return v => { const h = .1 + v * 7.8, c = v > .02 ? C.red : C.mint; m.scale.y = h; m.position.y = Y + .22 + h / 2; m.material.color.set(c); m.material.emissive.set(c); }; };
    const gO = gauge(OX + 1.7, 'Left gauge: error rate for customers on the old version.'), gN = gauge(NX + 1.6, 'Right gauge: error rate for customers on the new version only.');
    // Mỗi người là 1% khách (tiệm đông) hoặc 1 trong 20 khách (tiệm vắng)
    const people = k.crowd(M, CC), side = new Array(M).fill(0), order = Array.from({ length: M }, (_, i) => (i * 37 + 11) % M);
    const oldAt = i => [OX - 2.45 + (i % 12) * .445, -.75 + (i / 12 | 0) * .42], newAt = (j, n) => cnt > 50 ? [NX - (Math.min(n, 10) - 1) * .195 + (j % 10) * .39, -.75 + (j / 10 | 0) * .42] : [NX - 1.5 + (j % 5) * .75, -.45 + (j / 5 | 0) * .66];
    const few = [[-1.6, 0], [-.55, 0], [.5, 0], [1.55, 0]];
    let share = 100, busyShop = true, good = false, cnt = 100, inNew = [];
    const spot = i => busyShop ? oldAt(i) : [OX + few[i % 4][0], -.5 + (i / 4 | 0) * .72], sz = () => busyShop ? .56 : .8, skin = i => CC[i % 5];
    const all = () => [...Array(busyShop ? M : 20).keys()], put = (i, x, z, y = 0) => people.set(i, x, z, Math.PI, sz(), Y + .06 + y);
    const go = (list, to, ms = 800) => { const a = list.map((i, j) => { const h = people.at[i]; return [h[0], h[2], ...to(i, j)]; }); return k.tween(ms, t => list.forEach((i, j) => { const [x, z, X, Z] = a[j]; put(i, x + (X - x) * t, z + (Z - z) * t, Math.abs(Math.sin(t * Math.PI * 4)) * .1); })); };
    const pct = v => (Math.round(v * 1000) / 10).toLocaleString('en') + '%';
    // Cứ 5 người dùng bản mới thì 1 người gặp lỗi (20%), tính theo thứ tự được mời
    const sick = () => good ? [] : inNew.filter((_, j) => j % 5 === 4);
    const reset = () => {
      cnt = busyShop ? 100 : 20; inNew = []; for (let i = 0; i < M; i++) { side[i] = 0; if (i < cnt) { put(i, ...spot(i)); people.color(i, skin(i)); } else people.hide(i); }
      gO(0); gN(0); k.state(newS.children[0], null); oL.text('Old: 100%').cls(''); nL.text('New: 0%').cls('off'); k.stat('new', '0 invited'); k.stat('rate', '–'); k.stat('hurt', '0/' + cnt);
    };
    const invite = async n => { const add = order.filter(i => i < cnt && !side[i]).slice(0, n - inNew.length); add.forEach(i => { side[i] = 1; }); inNew.push(...add); await go(inNew, (_, j) => newAt(j, n), 850); const p = Math.round(n / cnt * 100); oL.text(p === 100 ? 'Old: nobody left' : `Old: ${100 - p}%`).cls(p === 100 ? 'off' : ''); nL.text(`New: ${p}%`).cls('yel'); k.stat('new', n + ' invited'); };
    const measure = async () => { const s = sick(), r = s.length / inNew.length; await k.tween(500, t => gN(r * t)); s.forEach(i => people.color(i, C.red)); s.slice(0, 6).forEach(i => { const h = people.at[i]; k.puff([h[0], .9, h[2]], { n: 5, color: C.red, size: .06 }); }); k.stat('rate', pct(r), r ? 'bad' : 'good'); k.stat('hurt', `${s.length}/${cnt}`, s.length > cnt * .1 ? 'bad' : s.length ? 'warn' : 'good'); return [s.length, r]; };
    const back = async () => { const l = inNew; inNew = []; l.forEach(i => { side[i] = 0; }); await go(l, i => spot(i), 800); l.forEach(i => people.color(i, skin(i))); oL.text('Old: 100%').cls('good'); nL.text('Pulled, being fixed').cls('off'); k.stat('new', '0 invited'); };
    const run = () => k.run(async () => {
      reset(); const n = Math.max(1, Math.round(share / 100 * cnt)); await k.wait(200);
      if (share === 100) {
        k.note(`Open the new version to all ${cnt} customers at once.`); await invite(cnt); await k.wait(300); const [s] = await measure(); await k.wait(400);
        if (!s) { nL.text('New: 100%').cls('good'); k.note('Lucky, the new version is good. If it were broken, the whole shop would\'ve felt it.'); return; }
        k.state(newS.children[0], 'hot'); nL.text('New one broken').cls('hot'); k.note(`${s} of ${cnt} customers hit errors. And nobody is left on the old one to compare. Try 5%.`, 'bad'); return;
      }
      k.note(`Invite ${n} of ${cnt} customers to the new version. The rest stay on the old one.`); await invite(n); await k.wait(300); const [s, r] = await measure(); await k.wait(700);
      if (s) {
        k.state(newS.children[0], 'hot'); nL.text(`New: ${pct(r)} errors`).cls('hot'); oL.text('Old: 0% errors').cls('good'); k.note(`Side by side: new fails ${pct(r)}, old 0%. A clear gap, so stop.`, 'bad'); await k.wait(1700); await back(); k.state(newS.children[0], 'dead');
        k.note(`Only ${s} of ${cnt} customers hit errors, or ${pct(s / cnt)} of the shop. Everyone is back on the old one.`, 'good'); return;
      }
      if (n < 5) { k.note(`${n} invited, no complaints. So it's good? Not sure, ${n} is too few. Let's open it all anyway.`); await k.wait(2200); await invite(cnt); await k.wait(200); const [q] = await measure(); if (q) { k.state(newS.children[0], 'hot'); nL.text('New one broken').cls('hot'); } else nL.text('New: 100%').cls('good'); k.note(q ? `It was broken: ${q} customers hit. With too small a group, “no errors” doesn't mean good.` : 'The new version really is good this time. But you didn\'t have the data to know that yet.', q ? 'bad' : ''); return; }
      for (const p of [25, 100].filter(p => p > share)) { k.note(`Both sides match. Ramp up to ${p}%.`, 'good'); await invite(Math.round(p / 100 * cnt)); await measure(); await k.wait(500); }
      nL.text('New: 100%').cls('good'); k.puff([NX, 2.6, -1.6], { n: 20, color: [C.mint, C.yellow] }); k.note('Each step was compared with the old one before going on. Now everyone\'s on the new version.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.05, .3], box: [10.4, 2.9, 5.6], az: 0, pol: .94, tall: { box: [10, 2.8, 5.8], az: 0, pol: .78 } },
      stats: [['new', 'On new version'], ['rate', 'New errors'], ['hurt', 'Customers hit']],
      controls: [
        { type: 'range', id: 'share', label: 'Invite', min: 5, max: 100, step: 5, value: 100, format: v => v + '% of customers' },
        { type: 'seg', id: 'shop', label: 'Customers', options: [['many', 'Busy shop'], ['few', 'Quiet shop']], value: 'many' },
        { type: 'seg', id: 'good', label: 'New version', options: [['no', 'New: 20% errors'], ['yes', 'New one good']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Open new version', main: true },
      ],
      hello: 'The new version has a bug nobody knows about, set to go to 100%. Press “Open new version”.',
      on(id, v) {
        if (id === 'share') { if (v === share) return; share = v; k.run(async () => reset()); k.note(v === 100 ? 'Open to everyone at once.' : `Invite ${Math.max(1, Math.round(v / 100 * cnt))} of ${cnt} customers first. Press “Open new version”.`); }
        if (id === 'shop') { busyShop = v === 'many'; k.run(async () => reset()); k.note(busyShop ? 'Busy shop: 100 customers, so each person on screen is 1%.' : 'Quiet shop: only 20 customers. Inviting 5% means exactly one person.'); }
        if (id === 'good') { good = v === 'yes'; k.run(async () => reset()); k.note(good ? 'The new version really is good. But before release nobody can be sure.' : '1 in 5 people on the new version hits an error.'); }
        if (id === 'go') run();
      },
    };
  },
};
