// Bản v58 làm hỏng nút trả tiền: đồng hồ chạy, đơn mất theo từng phút. Ngồi vá hay lấy hộp v57 còn trong kho ra?
const PM = 200, FMT = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');

export default {
  real: 'Put yesterday\'s batch back',
  map: [['The new batch is bad', 'A broken version in production'], ['The old batch\'s box is in the case', 'Previous artifact in the registry'], ['Set the old batch out again', 'Rollback'], ['The order book already uses the new style', 'Database changed, hard to go back']],
  plain: 'The new batch is bad and customers are frowning. Don\'t stand there working out why. Take the old batch\'s box from the case and serve it, so people can eat now. Hunt for the bug later.',
  kid: ['If the new cake is bad, shouldn\'t we fix the new cake?',
    ['Fixing takes ages while people wait. Serve the old batch first, then fix it in peace.', '“Customers get cake right away!”'],
    ['Because a rollback to the old artifact beats waiting for the pipeline to rebuild a patch.', '“What\'s a roll bag?” True, but Na is lost. Tell about the old box of cakes still in the case.'],
    ['Because old cakes always taste better than new ones, so just sell old cakes to be safe.', '“So why bake new ones?” Not so. The old batch is just the one we know is good to eat.']],
  gaps: [
    ['Where do we get an old batch to put back?', 'Keep a numbered box of every batch that reaches the counter. Don\'t throw out the latest ones.'],
    ['Can putting the old batch back still fail?', 'Yes. If the order book switched to a new style, the old batch can\'t read it. Leave a way back.', 'Pick “Restore old batch” and “Book changed”, then press “Release v58”.'],
    ['Once we\'re back on the old batch, do we forget the bug?', 'No. With customers happy, track it down. Once fixed, put it out again as a new batch.'],
  ],
  when: ['Customers hit errors right after a release', 'You know the previous version worked', 'You don\'t know the cause yet, or a patch would take long'],
  cost: ['You also lose the good changes in that release', 'You must keep old versions and practice rolling back', 'After a database change you may not be able to go back'],
  numbers: [['Outages caused by a recent change (Google SRE)', '~70%'], ['Elite teams recover from a bad release in (DORA 2024)', 'under 1 hour'], ['Kubernetes keeps ready for rollback', '10 revisions'], ['In this story: rollback vs patch', '~5 vs 40 minutes']],
  say: 'When trouble hits right after a release, I roll back first and find the cause later. The old artifact is stored, so it\'s a redeploy, no rebuild. Database changes must suit the previous version, and we practice in calm times.',
  deep: [
    ['How is rolling back different from rolling forward?', 'Rolling back puts the last good version back, fast and predictable. Rolling forward ships a newer fix. It suits a changed database, or a small bug with a very fast pipeline.'],
    ['What command do you roll back with?', 'Kubernetes: kubectl rollout undo deployment/<name>, add --to-revision=N to pick one, 10 old ones kept by default. Elsewhere, rerun the deploy step with the previous version number.'],
    ['Can the machine roll back by itself?', 'Yes. The pipeline watches the error rate after a release and, past a threshold, redeploys the previous version. With canary, only a few customers are hit before it reverts.'],
  ],
  quiz: [
    { q: 'You need to get back to v57 fast. What\'s the most reliable way?', a: ['Redeploy that exact v57 artifact from storage', 'Check out the old code and rebuild from zero', 'Hand-edit a few files on the server to match'], ok: 0, why: 'The v57 box is what actually ran well. Rebuilding is slow and may differ, and hand edits leave no trace.' },
    { q: 'Why practice rolling back while all is calm?', a: ['So customers get used to the app changing often', 'To clear out some old versions from storage', 'To make sure it works and see how long it takes'], ok: 2, why: 'An untested rollback button may not work. Losing 200 orders a minute is no time to find out.' },
    { q: 'v58 renamed a database column as it shipped, then a bug showed up. What happens if you go back to v57?', a: ['Fine, since the v57 box is still in storage', 'v57 can\'t find the old column, so it breaks', 'The database renames the column back for v57'], ok: 1, why: 'Rolling back code doesn\'t roll back the database. Add the new column first, drop the old one a release later.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, CC = [C.yellow, C.sky, C.mint, C.orange, C.purple], M = 12;
    k.platform(11, 7, '#e8dfcb', .14);
    // Kho: kệ hai tầng, mỗi hộp một số
    const SX = -4.05, SZ = -1.5, slot = i => [SX - .55 + (i % 2) * 1.1, i < 2 ? 1.5 : .42, SZ + .1];
    const shelf = k.build([[G.box(2.4, .1, 1, .03), C.wood, SX, .37, SZ], [G.box(2.4, .1, 1, .03), C.wood, SX, 1.45, SZ], [G.box(2.4, .1, 1, .03), C.woodDark, SX, 2.5, SZ], [G.box(2.4, 2.4, .06, .02), '#d8b48c', SX, 1.35, SZ - .48], ...[-1.2, 1.2].map(x => [G.box(.1, 2.45, 1, .03), C.woodDark, SX + x, 1.35, SZ])]);
    const box = (n, c) => { const s = k.sign('v' + n, .72, .36, { bg: 'none', size: .32 }), g = k.group(k.build([[G.box(.86, .74, .74, .05), c, 0, .37, 0], [G.box(.88, .1, .76, .02), C.white, 0, .69, 0]]), s); s.position.set(0, .33, .38); return g; };
    const B = { 55: box(55, '#e6cfae'), 56: box(56, '#e6cfae'), 57: box(57, C.mint), 58: box(58, C.yellow), 59: box(59, C.sky) }, HOME = { 55: slot(0), 56: slot(1), 57: slot(2), 58: slot(3) };
    k.explain(shelf, 'Old box storage', 'every version that reached the counter has a box here, clearly numbered.', { x: SX, y: 2.72, z: SZ });
    // Quầy
    const SHOP = [-.35, 1.02, -.95], stall = k.build([[G.box(2.3, .84, 1.05, .06), C.wood, 0, .42, 0], [G.box(2.5, .1, 1.2, .04), C.woodDark, 0, .88, 0], [G.box(2.6, .1, 1.1, .04), C.pink, 0, 2.5, -.1], ...[-1.15, 1.15].map(x => [G.box(.09, 1.6, .09, .02), C.steel, x, 1.7, -.4])]); stall.position.set(SHOP[0], Y, SHOP[2]);
    const stallL = k.explain(stall, 'Counter', () => `now serving v${on}. ${sick ? 'Customers get an error when they pay.' : 'Customers are paying fine.'}`, { y: 2.75 });
    // Sổ đơn
    const db = k.database({ r: .62, n: 3 }); db.position.set(2, Y, -1.5); const dbS = k.sign('tel', .98, .4, { size: .34 }); dbS.position.set(2, 1.0, -.82);
    const dbL = k.explain(db, 'Order book', () => changed ? 'v58 renames the “tel” slot to “phone”. The old version only knows “tel”.' : 'v58 leaves the book alone, so the old version can still read it.', { y: 1.8 });
    // Đội
    k.build([[G.box(1.7, .09, .9, .03), C.wood, 4.35, .8, .35], ...[-.72, .72].flatMap(x => [-.32, .32].map(z => [G.box(.08, .66, .08, .02), C.woodDark, 4.35 + x, .46, .35 + z]))]);
    const lap = k.laptop(); lap.scale.setScalar(.75); lap.rotation.y = Math.PI; lap.position.set(4.35, .84, .4); const devs = [C.purple, C.orange].map((c, i) => { const p = k.person(c); p.position.set(3.95 + i * .8, Y, -.42); return p; });
    const devL = k.explain([4.35, 1.65, -.42], 'Your team', 'find the bug, fix it, then wait for the pipeline to bake and taste again.', { y: 0 }); devs.forEach(d => k.tap(d, () => k.note('Your team: find the bug, fix it, then wait for the pipeline to bake and taste again.')));
    // Đồng hồ treo sau quầy
    const face = k.build([[G.cyl(.06, .06, 2.3, 10), C.steel, 0, -1.3, -.1], [G.cyl(.68, .68, .1, 36), C.navy, 0, 0, 0, { rx: Math.PI / 2 }], [G.cyl(.59, .59, .12, 36), C.white, 0, 0, .01, { rx: Math.PI / 2 }], ...[...Array(12).keys()].map(i => [G.box(.05, .1, .02, .005), C.navy, Math.sin(i * Math.PI / 6) * .49, Math.cos(i * Math.PI / 6) * .49, .08, { rz: -i * Math.PI / 6 }])]);
    const wedge = k.mesh(G.box(.07, .46, .03, .01), C.red, { emissive: C.red, glow: .3 }), hand = k.group(wedge); wedge.position.y = .2; hand.position.z = .11; const clock = k.group(face, hand); clock.position.set(-2.2, 2.75, -2.5);
    k.tap(clock, () => k.note(`Customers have had errors for ${Math.round(min)} min. Each minute loses ~200 orders.`));
    const crowd = k.crowd(M), at = i => [-2.25 + (i % 6) * .82 + (i > 5 ? .4 : 0), 1.15 + (i / 6 | 0) * .85]; for (let i = 0; i < M; i++) crowd.set(i, ...at(i), Math.PI, .95, Y);
    const crowdL = k.label([-.35, .55, 3.05], 'Customers paying fine', { tone: 'good' });

    let mode = 'fix', changed = false, on = 57, sick = false, min = 0;
    const time = m => { min = m; hand.rotation.z = -m / 60 * Math.PI * 2; const red = sick ? Math.min(M, Math.ceil(m * .8) + 1) : 0; for (let i = 0; i < M; i++) crowd.color(i, (i * 7) % M < red ? C.red : CC[i % 5]); k.stat('min', Math.round(m) + ' min', !m ? '' : m > 10 ? 'bad' : 'warn'); k.stat('lost', FMT(Math.round(m) * PM), !m ? '' : m > 10 ? 'bad' : 'warn'); };
    const live = (n, bad) => { on = n; sick = bad; k.state(stall, bad ? 'hot' : null); stallL.text(bad ? `v${n} broken` : `Counter: v${n}`).cls(bad ? 'hot' : 'good'); crowdL.text(bad ? 'Customers can\'t pay' : 'Customers paying fine').cls(bad ? 'hot' : 'good'); k.stat('ver', 'v' + n, bad ? 'bad' : 'good'); time(min); };
    const ledger = nu => { dbS.set(nu ? 'phone' : 'tel', nu ? C.yellow : '#fffdf7'); k.state(db, null); dbL.text(nu ? 'Book changed' : 'Order book').cls(nu ? 'yel' : ''); };
    const put = (n, p) => { B[n].visible = !!p; if (p) B[n].position.set(...p); B[n].scale.setScalar(1); };
    const go = (n, p, h = 1.3, ms = 700) => k.hop(B[n], { x: p[0], y: p[1], z: p[2] }, h, ms);
    const reset = () => { for (const n of [55, 56, 57, 58]) put(n, HOME[n]); put(57, SHOP); put(59); k.state(B[58], null); min = 0; ledger(false); devs.forEach(d => { d.position.y = Y; }); devL.text('Your team').cls(''); live(57, false); };
    const bleed = (to, ms) => { const a = min; return k.tween(ms, t => time(a + (to - a) * t), k.ease.lin); };
    const patch = async (from, mid, to) => { devL.text('Reading code').cls('yel'); const jig = Promise.all(devs.map((d, i) => k.hop(d, { y: Y }, .22, 340, i * 170))); await Promise.all([jig, bleed(mid, 2300)]); k.note('Found it. After the fix it still has to be baked and tasted from scratch.'); devL.text('Waiting on pipeline'); await bleed(to, 1700); put(59, [4.35, .9, .4]); go(58, HOME[58], 1.6); await go(59, SHOP, 1.7, 800); live(59, false); devL.text('Your team').cls(''); };
    const run = () => k.run(async () => {
      reset(); await k.wait(250); k.note(changed ? 'Release v58. It also renames the “tel” slot in the book.' : 'Release v58. v57 goes back into storage.');
      go(57, HOME[57], 1.6); await go(58, SHOP, 1); if (changed) { ledger(true); await k.shake(db, 260, .04); } await k.wait(500); k.state(B[58], 'hot'); live(58, true); k.note('The pay button is broken. ~200 orders lost per minute.', 'bad'); await bleed(3, 1200);
      if (mode === 'fix') { k.note('The whole team reads code to find it. Customers are still stuck.'); await patch(3, 25, 40); k.note(changed ? 'With the book changed, patching is the faster road, yet it took 40 minutes. The book needed a way back.' : 'Customers can pay after 40 minutes, 8,000 orders lost. The v57 box sat in storage all along.', 'bad'); return; }
      k.note('Skip the bug hunt. The v57 box is in storage, serve it first.'); go(58, HOME[58], 1.6, 900); await Promise.all([go(57, SHOP, 1.2, 900), bleed(5, 900)]);
      if (!changed) { live(57, false); k.puff([SHOP[0], 2, -.3], { n: 14, color: C.mint }); k.note('v57 is back in ~5 minutes. 1,000 orders lost instead of 8,000.', 'good'); await k.wait(1700); devL.text('Find the v58 bug').cls('good'); k.note('Now hunt the v58 bug, with no one shouting. Save customers first, debug after.', 'good'); return; }
      live(57, true); k.state(db, 'hot'); dbL.text('No “tel”').cls('hot'); await k.shake(db, 350, .05); k.note('v57 can\'t find the “tel” slot, because v58 renamed it. Still broken, so patch it.', 'bad'); await k.wait(1500);
      put(58, HOME[58]); await patch(5, 28, 45); ledger(true); k.note('With the book changed, the old box is useless: 45 minutes. Leave old versions a way back.', 'bad');
    });
    reset();

    return {
      fit: { center: [-.1, 1.2, .1], box: [10.6, 3.2, 6], az: 0, pol: 1.02, tall: { box: [10.2, 3, 6.2], az: 0, pol: .88 } },
      stats: [['ver', 'Serving'], ['min', 'Errors for'], ['lost', 'Orders lost']],
      controls: [
        { type: 'seg', id: 'mode', label: 'When it breaks', options: [['fix', 'Find bug, patch'], ['back', 'Restore old batch']], value: 'fix' },
        { type: 'seg', id: 'db', label: 'Order book', options: [['same', 'Book unchanged'], ['new', 'Book changed']], value: 'same' },
        { type: 'btn', id: 'go', label: 'Release v58', main: true },
      ],
      hello: 'v58 has a bug nobody knows about. Press “Release v58” and watch the clock.',
      on(id, v) { if (id === 'go') return run(); if (id === 'mode') mode = v; if (id === 'db') changed = v === 'new'; k.run(async () => reset()); k.note(id === 'mode' ? (v === 'fix' ? 'If it breaks, find the bug, fix it and ship v59.' : 'If it breaks, take the v57 box from storage and serve it.') : changed ? 'This time v58 also changes how the order book is written.' : 'This time v58 leaves the order book alone.'); },
    };
  },
};
