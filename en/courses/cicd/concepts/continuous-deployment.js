// Băng chuyền vòng tròn: sáu thay đổi nhỏ tự chạy ra quầy, cái hỏng tự quay về. Bật tắt từng lớp lưới để thấy vì sao cần lưới.
import { makeNode } from '../world/models.js';
const N = 6, BUG = { 1: 'test', 3: 'live' }, CX = -.55, RX = 3.35, RZ = 2.1, CZ = .1, A = { an: Math.PI, test: 1.3 * Math.PI, gate: 1.7 * Math.PI, shop: 2 * Math.PI, home: 3 * Math.PI };

export default {
  real: 'Belt to the counter',
  map: [['Once tasted, cakes go straight out', 'Continuous deployment'], ['Waits for a person to press', 'Continuous delivery'], ['The taster', 'Automated tests'], ['Counter watcher pulls bad ones back', 'Monitoring + rollback']],
  plain: 'Every cake that passes the tasting goes to the counter by itself, with nobody pressing a button. Cakes go out one at a time, so if one is bad you know which, and pull just that one.',
  kid: ['Nobody presses a button, so what if a bad cake gets out?',
    ['One person tastes first, one watches the counter. Bad ones get pulled back.', '“Just one, so it\'s easy to find!”'],
    ['Automated tests, monitoring and auto rollback keep the change fail rate low.', '“What\'s a mon-eater?” True, but Na is lost. Tell about the taster and the counter watcher.'],
    ['Machines never get it wrong. Only people pressing buttons make mistakes.', '“Do machines really never slip?” They do. They only catch what they know to taste for, so someone watches the counter.']],
  gaps: [
    ['So just remove the button presser and we\'re done?', 'Not yet. Taste well and watch the counter first. Without those, bad cakes get out just as fast.', 'Pick “Ship by itself” and “No net”, then press “Merge 6 changes”.'],
    ['Why not save up several and put them out together?', 'Then one bad cake means pulling the whole tray, and you don\'t even know which one it was.', 'Pick “Wait for a press” and “Taste + watch”, then press “Merge 6 changes”.'],
    ['Should anything still need a person\'s nod?', 'Yes. Keep a second look for things touching money or the law. Let the rest go straight out.'],
  ],
  when: ['Tests are trusted enough that nobody needs a second look', 'Monitoring and automatic rollback are in place', 'You want small changes out the same day'],
  cost: ['Weak tests mean bugs reach customers just as fast', 'Half-done work must hide behind a flag', 'Wrong fit where the law demands approval each time'],
  numbers: [['Times someone presses at the last step', '0'], ['In this story: from merge to customer', '2 days down to ~2 hours'], ['Elite teams (DORA 2024): merge to customers', 'under 1 day'], ['Same group: releases that fail', '~5%']],
  say: 'Delivery means you can always release, but a person presses. Deployment drops the button: pass the pipeline, reach customers. I switch it on only with trusted tests, monitoring and auto rollback. Money or legal changes still get an approver.',
  deep: [
    ['Where exactly do delivery and deployment differ?', 'At the last step. Per Martin Fowler, deployment means every change that passes the pipeline goes to production. Delivery means you could, but may release slower for business reasons.'],
    ['What do you need before you remove the button?', 'Fast, trusted tests, small changes, unfinished work behind feature flags, a gradual rollout to a few customers, and auto rollback when errors rise. Missing one? Keep the button and build it first.'],
    ['What if two changes are merged back to back?', 'Queue the releases so only one runs at a time, so an older one never overwrites a newer one. In GitHub Actions, use a concurrency group.'],
  ],
  quiz: [
    { q: 'A team with a green pipeline can release any time, but someone always presses a button. What is that?', a: ['Continuous deployment', 'Continuous delivery', 'Continuous integration'], ok: 1, why: 'A person pressing means delivery. Drop the button so green goes straight to customers, and it\'s deployment.' },
    { q: 'Tests are thin and there\'s no monitoring. The boss wants the button gone for speed. What now?', a: ['Drop it, customers will report any bugs', 'Have two more people press, to be safe', 'Keep it, build tests and monitoring first'], ok: 2, why: 'Drop it now and bugs reach customers automatically. With a safety net in place, the button becomes pointless.' },
    { q: 'Why are bugs easier to find with small releases than with 14 at once?', a: ['Something breaks, you check the one just out', 'Small changes never have bugs in them', 'Every release, the machine fixes the bugs'], ok: 0, why: 'Small ones can still break, but there\'s only one suspect, and rolling back loses only one thing.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, H = Y + .32, CC = [C.yellow, C.sky, C.mint, C.orange, C.purple];
    const P = a => [CX + RX * Math.cos(a), CZ + RZ * Math.sin(a)];
    k.platform(11, 7, '#e4e2cd', .14);
    // Vòng băng chuyền: nửa sau đi ra quầy, nửa trước là đường quay về
    const ring = (a0, a1, c) => k.build(Array.from({ length: 24 }, (_, i) => { const a = a0 + (a1 - a0) * (i + .5) / 24, [x, z] = P(a), t = Math.atan2(RZ * Math.cos(a), -RX * Math.sin(a)); return [[G.box(.52, .2, .72, .03), C.steel, x, Y + .1, z, { ry: -t }], [G.box(.46, .06, .56, .02), c, x, Y + .22, z, { ry: -t }]]; }).flat());
    ring(A.an, A.shop, C.navy); const back = ring(A.shop, A.home, C.yellow);
    const backL = k.explain([CX, .55, CZ + RZ + .5], 'Rollback lane', 'a bad one at the counter rides back here, without waiting for a press.', { y: 0 });
    const an = k.person(C.purple); an.position.set(-4.75, Y, .1); an.rotation.y = .5; an.scale.setScalar(1.15);
    const anL = k.explain(an, 'An', 'merges each thing as soon as it\'s done, all of them small.', { y: 1.35 });
    const node = (kind, a, s, dz) => { const g = makeNode(k, { k: kind }), [x, z] = P(a); g.scale.setScalar(s); g.position.set(x, Y, z + dz); return g; };
    const test = node('test', A.test, .85, -1.05), btn = node('button', A.gate, .8, -1.05), mon = makeNode(k, { k: 'monitor' }); mon.scale.setScalar(.95); mon.position.set(CX, Y, .2);
    const testL = k.explain(test, 'Tasting table', 'automated tests, catching the bugs they know how to try for.', { y: 1.95 }), btnL = k.explain(btn, 'Release button', () => auto ? 'nobody presses it now. Pass the tasting and go straight on.' : 'every build waits here until someone is free to press.', { y: 1.7 }), monL = k.explain(mon, 'Counter watch', 'watches how many customers hit errors. If it climbs, pulls the newest one back.', { y: 2.15 });
    // Thanh chắn trước nút: hạ xuống khi phải chờ người
    const bar = k.build([[G.box(.12, .12, 1.1, .03), C.red, 0, .62, 0], [G.box(.13, .13, .26, .03), C.white, 0, .62, .1], [G.cyl(.06, .06, .7, 10), C.steel, 0, .35, -.55]]), [bx, bz] = P(A.gate - .06); bar.position.set(bx, Y, bz); bar.rotation.y = -.55;
    const stall = k.build([[G.box(1.5, .8, .95, .05), C.wood, 0, .4, 0], [G.box(1.65, .09, 1.1, .03), C.woodDark, 0, .84, 0], [G.box(1.8, .1, 1.1, .03), C.pink, 0, 2.15, -.05], ...[-.75, .75].map(x => [G.box(.08, 1.3, .08, .02), C.steel, x, 1.5, -.35])]); stall.position.set(4.3, Y, -.75);
    const stallL = k.explain(stall, 'Real counter', 'customers use whatever just came out.', { y: 2.4 }), cake = k.cake(C.pink); cake.position.set(4.72, 1.03, -.8);
    const crowd = k.crowd(9); for (let i = 0; i < 9; i++) crowd.set(i, 3.55 + (i % 3) * .72, .75 + (i / 3 | 0) * .78, Math.PI, .9, Y);
    const crates = Array.from({ length: N }, (_, i) => k.group(k.crate([C.yellow, C.pink, C.mint, C.orange, C.purple, C.sky][i], .46))), HOME = i => [-5.1 + (i % 3) * .49, Y + (i / 3 | 0) * .47, 1.55];
    crates.forEach((c, i) => k.tap(c, () => k.note(`Change number ${i + 1}: tiny, like fixing one word or tweaking one button.`)));

    let auto = false, net = 'test'; const T = () => net !== 'none', W = () => net === 'both';
    const ride = (i, a, b, ms) => k.tween(ms, t => { const [x, z] = P(a + (b - a) * t); crates[i].position.set(x, H, z); crates[i].rotation.y = -(a + (b - a) * t) + Math.PI / 2; }, k.ease.lin);
    const sad = n => { for (let i = 0; i < 9; i++) crowd.color(i, (i * 4) % 9 < n ? C.red : CC[i % 5]); k.state(stall, n ? 'hot' : null); stallL.text(n ? 'Customers hit errors' : 'Real counter').cls(n ? 'hot' : ''); };
    const reset = () => { crates.forEach((c, i) => { c.visible = true; c.position.set(...HOME(i)); c.rotation.set(0, 0, 0); c.scale.setScalar(1); k.state(c, null); }); sad(0); bar.visible = !auto; k.state(btn, auto ? 'ghost' : null); btnL.text(auto ? 'No press needed' : 'Wait for a press').cls(auto ? 'off' : 'yel'); k.state(test, T() ? null : 'ghost'); testL.text(T() ? 'Tasting table' : 'No tasting').cls(T() ? '' : 'off'); k.state(mon, null); mon.visible = W(); monL.show(W()); back.visible = W(); backL.show(W()); anL.text('An').cls(''); k.stat('t', '–'); k.stat('slip', 0); k.stat('hurt', '–'); };
    const home = (i, from) => { k.state(crates[i], 'hot'); return from === 'test' ? k.hop(crates[i], { x: HOME(i)[0], y: HOME(i)[1], z: HOME(i)[2] }, 1.6, 850) : ride(i, A.shop, A.home, 1300).then(() => k.hop(crates[i], { x: HOME(i)[0], y: HOME(i)[1], z: HOME(i)[2] }, .5, 350)); };
    // Qua bàn nếm; trả về false nếu bị chặn
    const taste = async i => { await ride(i, A.an, A.test, 700); if (!T()) return true; if (BUG[i] !== 'test') { k.puff([P(A.test)[0], 1, P(A.test)[1]], { n: 5, color: C.mint, size: .06 }); return true; } k.note('The tasting table caught a bad one and sent it back to An.'); await home(i, 'test'); return false; };
    const sell = async i => { await k.hop(crates[i], { x: 3.92, y: 1.04, z: -.6 }, .8, 380); crates[i].visible = false; };
    let slip = 0; const broke = i => { slip++; k.stat('slip', slip, W() ? 'warn' : 'bad'); sad(slip * 4); k.puff([4.1, 1.6, .2], { n: 12, color: C.red }); };
    const run = () => k.run(async () => {
      reset(); slip = 0; await k.wait(200); k.note('An merges six small changes. One only fixes a single word.');
      if (auto) {
        await Promise.all(crates.map(async (_, i) => {
          await k.wait(i * 720); if (!await taste(i)) return; await ride(i, A.test, A.shop, 1100); if (!i) k.stat('t', '~2 h', 'good'); await sell(i); if (!BUG[i]) return; broke(i);
          if (!W()) { k.note(BUG[i] === 'test' ? 'A taste would\'ve caught this one, but nobody tasted. Customers got it.' : 'This bug only shows with real customers. Nobody was watching, so nobody knows.', 'bad'); return; }
          k.note('Customers just hit an error. The watcher pulls back only the newest one.', 'bad'); k.state(mon, 'hot'); await k.wait(450); crates[i].visible = true; sad(0); k.stat('hurt', '~5 min', 'good'); k.state(mon, null); await home(i, 'shop');
        }));
        await k.wait(500); if (!W()) k.stat('hurt', '~half a day', 'bad');
        k.note({ none: 'Fast, but bugs reach customers just as fast. No net yet, so keep the button.', test: 'Good tasting stopped one, but one slipped by. Someone needs to watch the counter.', both: 'Nobody pressed: four good ones went out, two bad ones came back by themselves.' }[net], W() ? 'good' : 'bad'); return;
      }
      const wait = []; await Promise.all(crates.map(async (_, i) => { await k.wait(i * 330); if (!await taste(i)) return; const n = wait.push(i) - 1; await ride(i, A.test, A.gate - .16 - n * .165, 700); }));
      k.note('All done, but stuck until someone is free to press.'); for (const t of ['half a day', '1 day', '2 days']) { await k.wait(520); k.stat('t', t, t === '2 days' ? 'bad' : 'warn'); anL.text('Waited ' + t).cls('hot'); }
      k.note(`Someone pressed. All ${wait.length} changes go out together.`); bar.visible = false; await k.shake(btn, 250, .04); await Promise.all(wait.map(async (i, n) => { await k.wait(n * 130); await ride(i, A.gate - .16 - n * .165, A.shop, 700); await sell(i); if (BUG[i]) broke(i); })); anL.text('An').cls(''); await k.wait(700);
      if (W()) { k.state(mon, 'hot'); k.note('Errors. But five went out together, so which one? Pull them all back.', 'bad'); await k.wait(900); sad(0); k.stat('hurt', '~5 min', 'good'); k.state(mon, null); await Promise.all(wait.map(async (i, n) => { await k.wait(n * 190); crates[i].visible = true; await home(i, 'shop'); })); k.note('The four good ones had to come back too. Ship one by one and you pull just one.', 'bad'); return; }
      k.stat('hurt', '~half a day', 'bad'); k.note(T() ? 'Two days waiting for a press, and a bug still got out. The button tasted nothing.' : 'Two days of waiting and both bugs got out. The person pressing didn\'t taste each one.', 'bad');
    });
    reset();

    return {
      fit: { center: [0, .95, 0], box: [10.6, 2.6, 6.2], az: 0, pol: .95, tall: { box: [10.4, 2.6, 6.2], az: 0, pol: .8 } },
      stats: [['t', 'Time to customer'], ['slip', 'Bugs out'], ['hurt', 'Customers hurt']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Last step', options: [['wait', 'Wait for a press'], ['auto', 'Ship by itself']], value: 'wait' },
        { type: 'btn', id: 'go', label: 'Merge 6 changes', main: true },
        { type: 'seg', id: 'net', label: 'Net', options: [['none', 'No net'], ['test', 'Taste well'], ['both', 'Taste + watch']], value: 'test' },
      ],
      hello: 'Six small changes are done. Press “Merge 6 changes” and see how long they take.',
      on(id, v) { if (id === 'go') return run(); if (id === 'mode') auto = v === 'auto'; if (id === 'net') net = v; k.run(async () => reset()); k.note(id === 'mode' ? (auto ? 'Pass the tasting and it goes straight out. Nobody presses.' : 'Every build stops at the button and waits for a person.') : { none: 'No tasting, no watching. Out they go.', test: 'A machine tastes each one before it moves on.', both: 'Taste before release, watch after, and roll back if it breaks.' }[net]); },
    };
  },
};
