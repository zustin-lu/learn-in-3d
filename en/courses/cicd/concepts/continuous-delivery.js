// Ai bấm nút, và mỗi lần ra bao nhiêu: gom 80 thay đổi ra giữa đêm, vài thay đổi chờ sẵn sau nút (delivery), hay không còn nút nào (deployment).
import { makeNode } from '../world/models.js';

export default {
  real: 'Cakes always ready in the case',
  map: [['One big batch a month', 'Monthly release'], ['Cakes tasted, waiting in the case', 'Main branch always releasable'], ['The owner says “serve”', 'A person presses release'], ['Good cakes go straight out', 'Continuous deployment']],
  plain: 'Putting out a hundred cakes in one night is exhausting, and you can\'t tell which one is bad. Do a few a day, taste them, keep them in the case. The owner can serve any time.',
  kid: ['Isn\'t doing it all at once less work?',
    ['With a big pile, one bad cake means searching the lot. With a few, you spot it fast.', '“Like tidying my room daily, not once a month!”'],
    ['No, small releases make bugs easy to find, and a rollback hurts less than a huge one.', '“Who\'s Roll Back?” True, but Na can\'t picture the pile. Tell the one about tidying a room.'],
    ['Because a month-old cake changes its own recipe, so serve it as soon as you can.', '“Cakes can change by themselves?” No. Waiting piles things up, so the bad one is hard to find.']],
  gaps: [
    ['So do we have to put cakes out every day?', 'Not at all. What matters is that you always could. Today or tomorrow is the owner\'s choice.', 'Pick “Wait for a press”, then press “Release”.'],
    ['What if the cakes are ready but the owner forgets?', 'Then they pile up like before. Once they\'re ready, serve them steadily.', 'Pick “Wait for a press”, then press “Merge more code” a few times.'],
    ['Can the machine just serve them by itself?', 'Yes, once you trust the tasting. Then nobody presses, and every good one goes right out.', 'Pick “Ship by itself”.'],
  ],
  when: ['You release monthly and dread it every time', 'You want to pick the hour: dodge the rush, wait for a campaign', 'A rule says someone must approve before a release'],
  cost: ['A red main branch means the whole team stops to fix it', 'Build, test and deploy all have to be automatic', 'Unfinished work has to hide behind feature flags'],
  numbers: [['DORA 2024: the fastest teams release', 'many times a day'], ['The slowest teams', 'once every 1 to 6 months'], ['Each batch of changes should take', 'a few hours to a few days']],
  say: 'Continuous delivery means the main branch can always be released, and people decide when. I split changes small and automate build to staging, so production is one button. Remove it and you have continuous deployment.',
  deep: [
    ['How is continuous delivery different from continuous deployment?', 'Delivery: a change that passes every check waits, and a person picks the time. Deployment: it goes out by itself, nobody presses. You need the first before the second.'],
    ['A feature takes two weeks. How does the main branch stay ready?', 'Merge it in small pieces, hidden behind a feature flag. The code is in production but customers don\'t see it. Flip it on when done.'],
    ['If you release more often, doesn\'t more break?', 'DORA 2024 shows the opposite: teams releasing many times a day fail 5% of the time, teams releasing every 1 to 6 months 40%. Small releases are easy to debug and undo.'],
  ],
  quiz: [
    { q: 'A team releases quarterly, and every time it breaks and they stay up all night. What first?', a: ['Stretch it to every six months to check more', 'Release less at a time, more often, automated', 'Ban merging for a week before each release'], ok: 1, why: 'The bigger the pile, the harder the hunt. Make each release small and release day becomes a normal day.' },
    { q: 'Every change passes all checks and could ship now, but the lead only presses on Mondays. What is this?', a: ['Continuous delivery', 'Continuous deployment', 'Not either of them yet'], ok: 0, why: 'Always ready is enough to call it delivery, and people set the pace. In deployment nobody presses.' },
    { q: 'You ship 80 changes at once and it breaks. Why is the bug so slow to find?', a: ['Because slow tests report it too late', 'Because the database keeps no history', 'Because any of the 80 could be the one'], ok: 2, why: 'When many things change at once, you have to rule them out one by one. With 4, there are only 4 places to look.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, MAX = 96, DAY = '#ecdcc0', NIGHT = '#98a3aa', SHOP = [4.1, -1.35], BX = 1.35, MIX = [C.yellow, C.sky, C.orange, C.purple, C.pink, C.wood];
    const floor = k.mesh(G.box(11.8, Y, 6.2, .07), DAY); floor.position.y = Y / 2;
    const ci = makeNode(k, { k: 'ci' }), btn = makeNode(k, { k: 'button' }), bot = makeNode(k, { k: 'bot' }), shop = k.shop(C.pink, 'cake'), boss = k.person(C.navy); ci.position.set(-4.7, Y, -.5); btn.position.set(BX, Y, .75); bot.position.set(BX, Y, .75); shop.position.set(SHOP[0], Y, SHOP[1]); shop.scale.setScalar(.88); boss.position.set(BX - .95, Y, 1.75); boss.rotation.y = .9;
    const tray = k.build([[G.box(2.5, .1, 2.2, .04), C.wood, 0, .34, 0], ...[[-1.1, -.95], [1.1, -.95], [-1.1, .95], [1.1, .95]].map(([x, z]) => [G.box(.12, .32, .12, .02), C.woodDark, x, .16, z])]); tray.position.set(-1.6, Y, .1);
    // Mặt trời hay mặt trăng: ra bản lúc nào trong ngày
    const pole = k.build([[G.box(.1, 1.9, .1, .03), C.woodDark, 0, .95, 0], [G.box(1.9, .62, .1, .06), C.wood, 0, 2.05, 0]]); pole.position.set(-1.6, Y, -2.35); const clock = k.sign('', 1.74, .48, { bg: C.navy }); clock.position.set(-1.6, Y + 2.05, -2.28);
    const sun = k.mesh(G.sph(.3), C.yellow, { emissive: C.yellow, glow: .5 }); sun.position.set(-.2, Y + 2.1, -2.35);
    const box = k.many(G.box(.34, .3, .34, .04), MAX), crowd = k.crowd(8), face = c => { for (let i = 0; i < 8; i++) crowd.color(i, c || MIX[i % 6]); }; for (let i = 0; i < 8; i++) crowd.set(i, 2.75 + (i % 4) * .8 + (i > 3 ? .3 : 0), 1.2 + (i >> 2) * .8, Math.PI - .2, .82, Y);
    const spot = i => mode === 'month' ? [-2.55 + (i % 5) * .47, Y + .54 + (i / 20 | 0) * .31, -.65 + ((i / 5 | 0) % 4) * .5] : [-2.5 + (i % 4) * .6, Y + .54 + (i / 16 | 0) * .31, -.65 + ((i >> 2) % 4) * .5];
    k.explain(ci, 'Pipeline', 'builds and tests each change as soon as it\'s merged into the main branch.', { y: 2.15 });
    const trayL = k.explain(tray, 'Waiting', () => mode === 'month' ? 'a whole month of changes piled in one heap.' : mode === 'ready' ? 'passed every check, ready to go any time.' : 'nothing ever waits here.', { y: 1.2, x: -.5 });
    const btnL = k.explain(btn, 'Release button', () => mode === 'month' ? 'only pressed once a month, nervously.' : 'goes out whenever a person presses. This is continuous delivery.', { y: 1.65 }), botL = k.explain(bot, 'No button', 'pass every check and the robot ships it. This is continuous deployment.', { y: 2.3 }), shopL = k.explain(shop, 'Real shop', 'production, where customers are buying cakes.', { y: 2.55 });

    let mode = 'month', w = 80, bad = true;
    const tick = (m, night) => clock.set(`${!night ? '' : m < 60 ? 'Day 30, ' : 'Next day, '}${String(((night ? 23 : 14) + (m / 60 | 0)) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, C.navy, night ? '#cfe0ee' : '#ffe9a8'), dur = m => m < 60 ? `~${m} min` : `~${Math.round(m / 60)} h`;
    const lay = (n, color) => { for (let i = 0; i < MAX; i++) i < n ? box.set(i, ...spot(i)).color(i, color || MIX[i * 7 % 6]) : box.hide(i); };
    const calm = () => { k.state(shop, null); shop.position.x = SHOP[0]; shopL.text('Real shop').cls(''); face(); };
    const wait = n => { k.stat('wait', n, n > 11 ? 'bad' : n ? '' : 'good'); trayL.text(mode === 'auto' ? 'No waiting' : `Waiting: ${n}`).cls(n > 11 ? 'hot' : mode === 'month' ? '' : 'good'); };
    const sky = night => { floor.material.color.set(night ? NIGHT : DAY); sun.material.color.set(night ? '#eef0e2' : C.yellow); sun.material.emissive.set(night ? '#8f9aa3' : C.yellow); };
    const base = (n = w) => { const night = mode === 'month', auto = mode === 'auto'; calm(); lay(n); sky(night); btn.position.y = Y; btn.visible = boss.visible = !auto; bot.visible = auto; btnL.show(!auto); botL.show(auto); tick(0, night); wait(n); k.stat('size', '–'); k.stat('find', '–'); };
    // Bay từ khay (hoặc dây chuyền) tới đích, lệch nhau một chút
    const fly = (ids, from, to, ms, lift = 1.6, gone) => k.tween(ms, t => ids.forEach((i, j) => { const q = Math.min(1, Math.max(0, t * 1.5 - j / ids.length * .5)), a = from(i), b = to(i); box.set(i, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + Math.sin(q * Math.PI) * lift, a[2] + (b[2] - a[2]) * q, gone && q >= 1 ? 0 : 1); }), k.ease.lin);
    const door = () => [SHOP[0] - .3, 1.1, SHOP[1] + .6], range = n => [...Array(n).keys()];
    const broke = () => { k.state(shop, 'hot'); k.shake(shop); shopL.text('Shop is down!').cls('hot'); face(C.red); k.puff([SHOP[0], 2.2, -.6], { n: 16, color: C.red }); };
    const release = () => {
      if (mode === 'auto') return flow('That press did nothing, there\'s no button here. Whatever passes ships itself.');
      if (mode === 'month') { w = 80; bad = true; } const n = w, night = mode === 'month', fail = bad; w = night ? 80 : 4; if (!night) bad = !bad;
      return k.run(async () => {
        base(n); k.note(night ? '80 changes piled up all month, shipped nervously at midnight.' : `${n} changes passed every check. Press the button mid-afternoon.`); k.shake(boss, 300, .04); await k.move(btn, { y: Y - .07 }, 130); await k.move(btn, { y: Y }, 180);
        await fly(range(n), spot, door, night ? 1500 : 900, 1.6, true); wait(0); k.stat('size', n, n > 11 ? 'bad' : 'good'); await k.wait(300);
        if (fail) {
          broke(); const culprit = Math.round(n * .7), cost = n * 6; k.note(night ? 'The shop is down. Which of the 80 did it?' : `The shop is down. Changes to suspect: ${n}.`, 'bad'); await k.wait(700); lay(n, C.red); trayL.text(`Suspects: ${n}`).cls('hot'); await k.wait(400);
          let last = 0; await k.tween(600 + n * 17, t => { const j = Math.min(culprit, Math.floor(t * culprit + .001)); while (last < j) box.color(last++, C.steel); tick(Math.round(cost * t), night); k.stat('find', dur(Math.round(cost * t))); }, k.ease.lin);
          for (let i = culprit + 1; i < n; i++) box.color(i, C.steel); const [x, y, z] = spot(culprit); box.set(culprit, x, y + .3, z, 1.5); k.puff([x, y + .4, z], { n: 10, color: C.red }); k.stat('find', dur(cost), night ? 'bad' : n > 11 ? 'warn' : 'good'); trayL.text('It\'s this one!').cls('hot'); await k.wait(900); calm();
          if (night) { sky(false); k.note('Found it only at sunrise. Next month, another 80.', 'bad'); return; } k.note(`Found in ${dur(cost)}, rolled back just that one. Everyone still went home on time.`, 'good'); await k.wait(1100);
        } else { shopL.text('Running fine').cls('good'); k.stat('find', 'no bugs', 'good'); k.puff([SHOP[0], 2.6, -.6], { n: 18, color: [C.mint, C.yellow, C.pink] }); k.note(n > 11 ? 'Smooth this time. But with a pile that big, a break is very hard to trace.' : 'Smooth. A release is now just a normal afternoon.', 'good'); await k.wait(900); }
        lay(4); await fly(range(4), () => [-4, 1.3, .2], spot, 700, .7); wait(4); trayL.text('4 more ready').cls('good');
      });
    };
    const add = () => {
      if (mode === 'auto') return flow('Merged, and straight to the shop.');
      const from = Math.min(w, mode === 'month' ? 92 : 28), n = w = from + 4;
      return k.run(async () => { base(from); await fly(range(n).slice(from), () => [-4, 1.3, .2], spot, 750, .8); for (let i = from; i < n; i++) box.color(i, MIX[i * 7 % 6]); wait(n); if (n > 80 && mode === 'month') k.note(`More piled on, now ${n}. Release night looks even scarier.`, 'bad'); else k.note(n > 11 ? `Ready but not released still piles up: ${n} now. Press “Release”.` : `Passed the checks, into the waiting tray. Now ${n}, release whenever you like.`, n > 11 ? 'bad' : 'good'); });
    };
    const flow = first => k.run(async () => {
      base(0); k.note(first);
      for (let i = 0; i < 5; i++) { box.color(i, MIX[i]); await fly([i], () => [-4, 1.3, .2], () => [BX, 2.35, .75], 520, .7); k.shake(bot, 200, .04); await fly([i], () => [BX, 2.35, .75], door, 480, .8, true); k.stat('size', 1, 'good'); tick(i * 9, false);
        if (i === 2) { broke(); k.note('The third one broke. Only one just went out, so no hunting.', 'bad'); await k.wait(1000); k.stat('find', '~6 min', 'good'); calm(); } else { shopL.text('New version out').cls('good'); await k.wait(180); } }
      k.note('Nobody pressed: that\'s deployment. Delivery stays ready and waits for a press.', 'good');
    });
    base();

    return {
      fit: { center: [-.1, 1.05, -.15], box: [11.6, 2.9, 5.6], az: .1, pol: 1, tall: { box: [11.6, 2.8, 5.4], az: 0, pol: .88 } },
      stats: [['wait', 'Waiting to ship'], ['size', 'Per release'], ['find', 'Time to find bug']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Release rhythm', options: [['month', 'Monthly batch'], ['ready', 'Wait for a press'], ['auto', 'Ship by itself']], value: 'month' },
        { type: 'btn', id: 'go', label: 'Release', main: true },
        { type: 'btn', id: 'add', label: 'Merge more code' },
      ],
      hello: '80 changes piled up this month, all shipping tonight. Press “Release”.',
      on(id, v) { if (id === 'go') return release(); if (id === 'add') return add(); mode = v; w = { month: 80, ready: 4, auto: 0 }[v]; bad = true; if (v === 'auto') return flow('No button. Any change that passes the checks ships itself.'); k.run(async () => base()); k.note(v === 'month' ? 'Piling up all month, waiting for day 30.' : 'Delivery: every change passed its checks and is just waiting for your press.'); },
    };
  },
};
