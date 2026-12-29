// Bảng năm đồng hồ của DORA. Đổi cách làm rồi chạy một tháng xem kim nào nhích, và xem kim đẹp giả khi đem số ra thưởng.
const START = { lead: 6, freq: 4, fail: .2, back: 300, redo: .15 };
const HOW = { none: {}, small: { lead: 2, freq: 20, fail: .08, back: 60, redo: .06 }, ci: { lead: 4, freq: 8, back: 180 }, undo: { back: 3 } }; // số minh họa
const EMPTY = 36; // số bản rỗng cả đội bấm thêm để lấy thưởng

export default {
  real: 'A car\'s dashboard',
  map: [['Speedometer', 'Shipping fast and often (throughput)'], ['Engine temperature light', 'Bad releases and emergency fixes'], ['Read the whole dash, then drive', 'Read the five numbers together'], ['Rewarding the fastest one', 'Turn a measure into a target, it gets gamed']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'When driving, you watch the whole dash: speed and the engine light. Same for the shop: how long until a new item reaches customers, how often, how many bad batches, how fast you clean up.',
  kid: ['So whoever goes fastest wins?',
    ['No. Go fast with a hot engine and the car breaks, so you have to watch the whole dash.', '“Drive fast, break the car, then walk!”'],
    ['No. DORA measures both throughput and instability, so tuning one metric skews it.', '“What\'s in-stuh-billy-tee?” True, but Na is lost. Ask: what if a fast car starts smoking?'],
    ['Right, whoever ships the most items this month gets a prize and goes on the honor board.', '“Then I\'ll split one cake onto ten empty plates!” See, everyone will do just what Na did.']],
  gaps: [
    ['Why not count how much work each person does?', 'Counting people makes everyone guard their own number. These gauges measure the shop, not anyone.'],
    ['Surely going faster means breaking more?', 'Not quite. Small items are easy to try and spot mistakes in, so they\'re faster and break less.', 'Pick “Slice small”, then press “Run a month”.'],
    ['A prize makes people try harder, so why is it bad?', 'People try to make the number look good. The needle moves, but customers get nothing extra.', 'Pick “For rewards”, then press “Run a month”.'],
  ],
  when: ['The whole team argues about what to fix first', 'You just changed how you work and want to know if it helped', 'Compare a team with itself last month'],
  cost: ['You have to record every release and every failure', 'Use it to rank and numbers look nice while work stays put', 'It doesn\'t say why you\'re slow, only where'],
  numbers: [['DORA metrics', '5, since 2024'], ['Top teams release', 'many times a day'], ['Commit to customer', 'under 1 day'], ['Recovering a bad release', 'under 1 hour']],
  say: 'I track DORA\'s five numbers: three on speed, two on breakage. I compare the team with itself month by month to pick the next fix, never to rank people, since measuring for rewards gets gamed.',
  deep: [
    ['What are the five numbers?', 'Speed: commit-to-production time, deploy frequency, recovery time for a failed deploy. Breakage: share of deploys causing failures, and share of unplanned deploys due to incidents (added in 2024).'],
    ['Where did MTTR go?', 'In 2023 DORA changed it to failed deployment recovery time. It only counts failures your deploy caused, not power cuts or broken cables, so it fits how the team works.'],
    ['Do you have to reach the top group?', 'DORA says steady improvement beats hitting a level. In 2024 the medium group even failed less than the high one (10% vs 20%), so tiers aren\'t ranks. The 2025 report swaps tiers for seven team types.'],
  ],
  quiz: [
    { q: 'You only add auto rollback. Which needle moves most?', a: ['Failure rate', 'Time to recover a bad release', 'Time from commit to customer'], ok: 1, why: 'A bad release rolled back fast still counts as a failure. To fail less, slice smaller and test better.' },
    { q: 'The boss rewards the team with the most deploys. Next month?', a: ['Customers get far more new features', 'Nobody changes how they work at all', 'Many empty releases, nice numbers, no gain'], ok: 2, why: 'Make a measure the goal and people optimize the number. Empty releases even dilute the failure rate.' },
    { q: 'What\'s the best use of these five numbers?', a: ['Choosing what to fix next', 'Ranking teams against each other', 'Scoring each person at year\'s end'], ok: 0, why: 'Teams do different kinds of work, so comparing them is lopsided. Comparing with your own last month helps.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, BZ = 1.6, N = 40, BAD = '#d9705a', NONE = '#d9d2c3', clamp = v => Math.max(.04, Math.min(.96, v)), lg = (a, b) => Math.log(a) / Math.log(b), nice = v => String(Math.round(v * 10) / 10).replace('.', ',');
    k.platform(9.6, 5, '#f1e2c8', .14).position.x = -1.1;
    // Mỗi đồng hồ: [tên, chỗ đứng, điểm 0..1 để quay kim, chữ trên nhãn, lời giải thích]
    const DIAL = {
      lead: ['Lead time', -4.05, 3.4, v => 1 - lg(v / .3, 100), v => `${nice(v)} days`, 'from commit until customers can use it (change lead time).'], freq: ['Releases', -1.1, 3.4, v => lg(v, 60), v => `${Math.round(v)} releases`, 'how often you release (deployment frequency).'], back: ['Recovering a bad release', 1.85, 3.4, v => 1 - lg(v / 2, 600), v => v < 60 ? `${Math.round(v)} min fix` : `${nice(v / 60)} h fix`, 'when a release breaks, how long until customers are back (recovery time).'],
      fail: ['Failure rate', -4.05, 1.3, v => 1 - v / .3, v => `${Math.round(v * 100)}% fail`, 'share of releases that need rescuing (change fail rate).'], redo: ['Hotfixes', -1.1, 1.3, v => 1 - v / .25, v => `${Math.round(v * 100)}% hotfix`, 'unplanned releases because of incidents (deployment rework rate).'],
    };
    const wall = k.build([[G.box(8.8, 4.5, .16, .1), '#fbf5e8', -1.1, 2.4, 0], [G.box(9, .14, .3, .05), C.wood, -1.1, 4.7, 0], [G.box(9, .3, .4, .06), C.wood, -1.1, .15, 0]]); wall.position.set(0, Y, -1.1);
    const face = Object.entries(DIAL).map(([id, [name, x, y, score, text, what]]) => {
      const o = k.build([[G.cyl(.86, .86, .06, 36), C.white, 0, 0, 0, { rx: Math.PI / 2 }], ...[[0, C.mint], [1.06, C.yellow], [2.11, C.red]].map(([a, c]) => [G.torus(.68, .1, 1), c, 0, 0, .06, { rz: a + .02 }]), [G.sph(.1), C.dark, 0, 0, .12]]); o.position.set(x, Y + y - .15, -.98);
      const hand = k.group(k.mesh(G.box(.62, .07, .05, .02), C.dark)); hand.children[0].position.x = .3; hand.position.set(x, Y + y - .15, -.84);
      return { id, hand, score, text, l: k.explain(o, name, what, { y: .95 }) };
    });
    const belt = k.build([[G.box(6.3, .14, .85, .05), C.dark, -2.35, .3, 0], [G.box(6.3, .1, .07, .03), C.yellow, -2.35, .36, .44], ...[-5, -3.2, -1.4, .4].map(x => [G.box(.12, .26, .7, .03), C.steel, x, .13, 0])]); belt.position.set(0, Y, BZ);
    const shop = k.shop(C.pink, 'cake'); shop.scale.setScalar(.72); shop.position.set(2.1, Y, .55); shop.rotation.y = -.2; const shopL = k.explain(shop, 'Customers get', 'what matters most: real items reaching customers.', { y: 2.75 });
    const box = k.many(G.box(.5, .42, .5, .05), N), top = k.many(G.sph(.13, 12), N);

    let how = 'none', prize = false;
    // Bản rỗng kéo mọi tỷ lệ xuống dù số bản hỏng thật không đổi
    const aim = () => { const v = { ...START, ...HOW[how] }; if (!prize) return v; const f = v.freq, q = f / (f + EMPTY); return { ...v, freq: f + EMPTY, lead: v.lead * q, fail: v.fail * q, redo: v.redo * q }; };
    const show = v => { face.forEach(d => { d.hand.rotation.z = Math.PI * (1 - clamp(d.score(v[d.id]))); d.l.text(d.text(v[d.id])); }); };
    const hide = () => { for (let i = 0; i < N; i++) { box.hide(i); top.hide(i); } };
    const reset = () => { show({ ...START }); hide(); face.forEach(d => d.l.cls('')); shopL.text('Customers get').cls(''); k.state(shop, null); k.stat('real', '–'); k.stat('pain', '–'); };
    const go = () => k.run(async () => {
      reset(); const to = aim(), real = HOW[how].freq || START.freq, n = Math.min(N, to.freq), broken = Math.round((HOW[how].fail || START.fail) * real), small = n > 10 ? .62 : n > 5 ? .85 : 1.15, from = { ...START };
      k.note(prize ? `Prize for release count. The team clicks out ${EMPTY} extra empty releases.` : { none: 'Same as ever this month: big batches, one release a week.', small: 'Cut work tiny, release each piece when done.', ci: 'CI answers faster, less waiting, twice the releases.', undo: 'A bad release gets swapped back by the machine.' }[how]);
      const isReal = i => Math.floor(i * real / n) !== Math.floor((i - 1) * real / n), kinds = []; let r = 0, b = 0; for (let i = 0; i < n; i++) { const ok = isReal(i); if (ok) r++; const bad = ok && b < broken && r >= (b + .6) * real / Math.max(broken, 1); if (bad) b++; kinds.push(ok ? bad ? 2 : 1 : 0); }
      let got = 0; const arrived = new Set();
      await k.tween(5600, t => {
        for (let i = 0; i < n; i++) { const p = t * 1.32 - i / n, x = -5.2 + p / .32 * 6.2; if (p < 0) continue; if (x > .85) { if (!arrived.has(i)) { arrived.add(i); if (kinds[i]) got++; box.hide(i); top.hide(i); k.stat('real', `${got}/${arrived.size}`, got < arrived.size ? 'bad' : ''); } continue; } const y = Y + .37 + .21 * small; box.set(i, x, y, BZ, small).color(i, [NONE, C.wood, BAD][kinds[i]]); if (kinds[i]) top.set(i, x, y + .28 * small, BZ, small).color(i, C.pink); }
        const e = Math.min(1, t * 1.15), v = {}; for (const id in from) v[id] = from[id] + (to[id] - from[id]) * e; show(v);
      }, k.ease.lin);
      hide(); show(to); const pain = (HOW[how].fail || START.fail) * real * to.back; k.stat('real', `${real}/${to.freq}`, prize ? 'bad' : 'good'); k.stat('pain', pain < 60 ? `~${Math.max(1, Math.round(pain))} min` : `~${nice(pain / 60)} h`, pain < 120 ? 'good' : pain > 200 ? 'bad' : 'warn');
      face.forEach(d => { const a = d.score(from[d.id]), c = d.score(to[d.id]); d.l.cls(c - a > .03 ? prize && d.id !== 'back' ? 'yel' : 'good' : ''); });
      if (prize) { shopL.text(`Still ${real} items`).cls('hot'); k.note(`Needles look great, yet customers still got ${real} items. Measure for rewards and numbers lie.`, 'bad'); return; }
      shopL.text(`${real} real items`).cls('good'); if (how === 'none') face.find(d => d.id === 'back').l.cls('hot');
      k.note({ none: 'Now everyone sees one board. Recovery is the weakest needle, so start there.', small: 'All five needles move. Small releases go out fast, easy to test and debug.', ci: 'The top three move. Failure rate stays put, and twice the releases means a bit more customer pain.', undo: 'Only recovery moves, but a long way. A rolled-back release still counts as a failure.' }[how], how === 'none' || how === 'ci' ? '' : 'good');
    });
    reset();

    return {
      fit: { center: [-1.1, 2.4, 0], box: [9.2, 5, 3.6], az: .08, pol: 1.2, tall: { center: [-1.1, 2.35, .2], box: [8.9, 5, 3], az: 0, pol: 1.24 } },
      stats: [['real', 'Real releases'], ['pain', 'Customer downtime']],
      controls: [
        { type: 'seg', id: 'how', options: [['none', 'As before'], ['small', 'Slice small'], ['ci', 'Fast CI'], ['undo', 'Auto rollback']], value: 'none' },
        { type: 'btn', id: 'go', label: 'Run a month', main: true },
        { type: 'seg', id: 'use', label: 'Why measure', options: [['learn', 'To learn'], ['prize', 'For rewards']], value: 'learn' },
      ],
      hello: 'Five gauges for the whole shop. Press “Run a month” and find the weakest.',
      on(id, v) { if (id === 'how') { how = v; k.run(async () => reset()); k.note({ none: 'Change nothing, just measure where you are.', small: 'Each release carries only one small change.', ci: 'From button press to result is just minutes.', undo: 'A machine watches new releases and rolls back.' }[v]); } if (id === 'use') { prize = v === 'prize'; k.run(async () => reset()); k.note(prize ? 'The team with the most releases gets a prize. Guess what happens.' : 'Just for the team to pick the next fix, no scoring people.'); } if (id === 'go') go(); },
    };
  },
};
