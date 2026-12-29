// Ra bản mới: đổi hết một lần, canary (cho 5% thử trước), hoặc blue-green (gạt công tắc).
const N = 20;

export default {
  real: 'A shop changes its recipe',
  map: [['Old shop, new shop', 'Version v1 and v2'], ['Invite 1 customer to taste', 'Canary 5%'], ['A lever that reroutes', 'Blue-green via load balancer'], ['Send customers back', 'Rollback']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The shop is changing its tea recipe. Don\'t switch all at once, let one friend taste first. If they make a face, go back to the old one, and nobody else has to drink a bad cup.',
  kid: ['You already tasted it in the kitchen. Why ask customers too?',
    ['Because real customers differ, and some have allergies. The kitchen can\'t test everything.', '“I hate cilantro but everyone in the kitchen loves it!”'],
    ['Because staging differs from production, you canary to limit the blast radius of bugs.', '“Is a canary a bird?” Correct, but Na doesn\'t see why you test. Tell about the customer with an allergy.'],
    ['Because the kitchen is never allowed to taste its own food, only customers may.', '“Then who knows if it\'s too sweet?” The kitchen must taste first. That just isn\'t enough.']],
  gaps: [
    ['How many tasters are enough?', 'Start very small and grow if it goes well. But too few makes bugs hard to spot.', 'Pick “Canary” and “v2 has a bug”, then press “Release”.'],
    ['Why keep the old shop open?', 'So if the new shop is bad, one flip sends customers back right away.', 'Pick “Blue-green”, then press “Release”.'],
    ['What if you pour out the old pot, then find the new one is bad?', 'No way back. So throw out the old stuff last, once the new one runs fine.'],
  ],
  when: ['Canary: risky changes, enough users to measure', 'Blue-green: you need to switch and undo fast', 'Rolling: the default, one server at a time'],
  cost: ['Blue-green costs double the servers during the switch', 'Two versions run side by side, so APIs must be compatible', 'Database schema changes can\'t be flipped back'],
  numbers: [['First canary step', '~1–5%'], ['Watch time per step', '~5–15 minutes'], ['Blue-green rollback', '~a few seconds']],
  say: 'I release as a canary: 5% of traffic first, compare error rate and p95 with the old version, and auto rollback past a threshold. For database changes, add first, remove later.',
  deep: [
    ['How do you rename a column with no downtime?', 'Add a new column, write to both, copy old data over, switch reads to the new one, then drop the old column in a later deploy (expand and contract).'],
    ['How is a feature flag different from a canary?', 'A canary splits by which servers run the new version. A feature flag turns features on for user groups within one version, with no redeploy.'],
    ['What is a rolling update?', 'Replace servers in groups: take them off the load balancer, install, pass health checks, add them back. No double servers, but slower to undo.'],
  ],
  quiz: [
    { q: 'A 5% canary has a 4% error rate, the old version 0.2%. What now?', a: ['Roll back now, find the bug later', 'Raise it to 25% to get more data', 'Wait one more day'], ok: 0, why: '20 times more errors is clear enough. Undo first to save users, investigate later.' },
    { q: 'After a blue-green switch, you find v2 deleted a database column. What if you flip back to v1?', a: ['v1 runs as normal', 'v1 fails, its column is gone', 'The database restores the column'], ok: 1, why: 'The switch only changes code, not data. That\'s why you add first and remove later.' },
    { q: 'A site gets just 50 visits a day. Is a 5% canary useful?', a: ['Yes, every site should canary 5%', 'Not much, 2 or 3 visits prove nothing', 'Yes, but drop to 1% to be safe'], ok: 1, why: 'A canary needs enough traffic to show a difference. With few users, test well and undo fast instead.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SX = [-2.9, 2.9];
    k.platform(11.2, 7, '#f1e2c8', .14);
    const shops = [k.shop(C.pink), k.shop(C.yellow)]; shops.forEach((s, i) => s.position.set(SX[i], Y, -1.7));
    const tag = [k.explain(shops[0], 'Old version v1', 'running fine. Don\'t remove it until you trust the new one.', { y: 3.3 }), k.explain(shops[1], 'New version v2', 'tested, but real users always bring surprises.', { y: 3.3 })];
    // Công tắc chia đường
    const base = k.build([[G.box(1, .3, .8, .06), C.navy, 0, .15, 0], [G.box(.72, .1, .5, .03), C.steel, 0, .33, 0, { f: 'metal' }]]); base.position.set(0, Y, -.6);
    const lever = k.build([[G.cyl(.06, .06, .8, 12), C.gray, 0, .4, 0, { f: 'metal' }], [G.sph(.16), C.yellow, 0, .84, 0]]); lever.position.set(0, Y + .32, -.6);
    k.explain(base, 'The switch', 'that\'s the load balancer, deciding what share of customers goes to which version.', { y: -.1, z: 1.1 });
    const people = k.crowd(N), side = new Array(N).fill(0), spot = (i, s) => [SX[s] - 1.3 + (i % 5) * .65, .95 + (i / 5 | 0) * .62];
    const put = (i, x, z, y = 0) => people.set(i, x, z, Math.PI, .82, Y + y);
    const go = (list, s, ms = 800) => { const a = list.map(i => { const h = people.at[i]; return [h[0], h[2], ...spot(i, s)]; }); list.forEach(i => { side[i] = s; }); return k.tween(ms, t => list.forEach((i, j) => { const [x, z, X, Z] = a[j]; put(i, x + (X - x) * t, z + (Z - z) * t, Math.abs(Math.sin(t * Math.PI * 4)) * .13); })); };
    const all = [...Array(N).keys()], paint = (list, c) => list.forEach(i => people.color(i, c)), boom = list => list.slice(0, 6).forEach(i => { const [x, z] = spot(i, 1); k.puff([x, 1.2, z], { n: 5, color: C.red }); });

    let mode = 'big', bug = true;
    const share = n => k.stat('new', Math.round(n / N * 100) + '%', n ? 'warn' : '');
    const reset = () => { all.forEach(i => { side[i] = 0; put(i, ...spot(i, 0)); people.color(i, C.pink); }); lever.rotation.z = .5; shops.forEach(s => k.state(s, null)); if (mode === 'big') k.state(shops[1], 'dim'); tag[0].text('Old version v1').cls(''); tag[1].text(mode === 'big' ? 'v2, closed' : 'New version v2').cls(mode === 'big' ? 'off' : ''); share(0); k.stat('hurt', 0); k.stat('back', '–'); };
    const flip = s => k.move(lever, { rz: s ? -.5 : .5 }, 350, k.ease.back);
    const win = () => { k.stat('new', '100%', 'good'); tag[1].text('v2 runs fine').cls('good'); tag[0].text('v1 retired').cls('off'); k.puff([SX[1], 3, -1.2], { n: 24, color: [C.mint, C.yellow, C.pink] }); };
    const release = () => k.run(async () => {
      reset();
      if (mode === 'big') {
        k.note('Closing the old shop to set up the new one. Customers wait outside.', 'bad'); k.state(shops[0], 'dead'); tag[0].text('Closed').cls('off'); paint(all, C.gray); await k.wait(1500); k.state(shops[1], null); tag[1].text('New version v2').cls(''); flip(1); await go(all, 1); share(N); paint(all, C.yellow); await k.wait(500);
        if (!bug) { win(); k.stat('hurt', 0, 'good'); k.note('Lucky this time, no bugs. But customers still waited while you were closed.'); return; }
        k.state(shops[1], 'hot'); tag[1].text('v2 error!').cls('hot'); paint(all, C.red); boom(all); k.stat('hurt', '20/20', 'bad'); k.note('The new version is broken, and all 20 customers got hit. To go back, rebuild the old shop.', 'bad'); await k.wait(2200);
        k.stat('back', '~15 minutes', 'bad'); k.state(shops[1], 'dead'); await k.wait(900); k.state(shops[0], null); tag[0].text('Old version v1').cls(''); flip(0); await go(all, 0); share(0); paint(all, C.pink); k.note('All at once: there\'s downtime, and a bug hits everyone.', 'bad'); return;
      }
      if (mode === 'canary') {
        k.note('Sending just 1 in 20 customers (5%) to taste at the new shop.'); await go([4], 1, 1000); people.color(4, C.yellow); share(1); await k.wait(700);
        if (bug) { k.state(shops[1], 'hot'); tag[1].text('v2 error!').cls('hot'); people.color(4, C.red); boom([4]); k.shake(shops[1]); k.stat('hurt', '1/20', 'warn'); k.note('Errors shot up in the test group. Stop now, invite no one else.'); await k.wait(1300); await go([4], 0, 800); people.color(4, C.pink); share(0); k.state(shops[1], 'dead'); k.stat('back', '~1 minute', 'good'); k.note('The other 19 never knew anything happened. Fix it and try again.', 'good'); return; }
        for (const [to, p] of [[5, 25], [10, 50], [20, 100]]) { k.note(`Numbers look good, raising to ${p}%.`); const add = all.filter(i => !side[i]).slice(0, to - side.filter(Boolean).length); await go(add, 1); paint(add, C.yellow); share(to); await k.wait(450); }
        win(); k.stat('hurt', 0, 'good'); k.note('Each step checks errors and latency before moving on.', 'good'); return;
      }
      k.note('Both shops are open. One flip moves the whole line over.'); await k.wait(500); await flip(1); await go(all, 1, 700); share(N); paint(all, C.yellow); await k.wait(500);
      if (!bug) { win(); k.stat('hurt', 0, 'good'); k.note('No downtime. Keep the old shop a while in case you need to flip back.', 'good'); return; }
      k.state(shops[1], 'hot'); tag[1].text('v2 error!').cls('hot'); paint(all, C.red); boom(all); k.stat('hurt', '20/20', 'bad'); k.note('The whole line got the bug, but the old shop is still open. Flip back!'); await k.wait(1000); await flip(0); await go(all, 0, 600); paint(all, C.pink); share(0); k.stat('back', '~a few seconds', 'good'); k.note('Very fast to undo, but you pay for double the servers during the switch.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.5, -.1], box: [10.6, 3.9, 6.2], az: .14, pol: 1.02, tall: { box: [10.2, 3.5, 5.8], az: 0, pol: .92 } },
      stats: [['new', 'On new version'], ['hurt', 'Hit by bug'], ['back', 'Time to undo']],
      controls: [
        { type: 'seg', id: 'mode', options: [['big', 'All at once'], ['canary', 'Canary'], ['bg', 'Blue-green']], value: 'big' },
        { type: 'btn', id: 'go', label: 'Release', main: true },
        { type: 'seg', id: 'bug', label: 'New version quality', options: [['yes', 'v2 has a bug'], ['no', 'v2 is good']], value: 'yes' },
      ],
      hello: 'v2 has a bug nobody knows about. Press “Release” and see how many get hit.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ big: 'Close the old shop, open the new one, everyone moves at once.', canary: 'Let a small group try first, then grow if it\'s good.', bg: 'Two versions run side by side, and one lever switches.' }[v]); } if (id === 'bug') { bug = v === 'yes'; k.run(async () => reset()); k.note(bug ? 'v2 has a bug the tests didn\'t catch.' : 'v2 really is good. But nobody can be sure before release.'); } if (id === 'go') release(); },
    };
  },
};
