// Bốn máy sau bộ chia khách: tắt hết một lượt, thay từng máy mà không hỏi thăm, hay hỏi thăm rồi mới đi tiếp.
import { makeNode } from '../world/models.js';
const N = 4, SX = [-4.05, -1.35, 1.35, 4.05];

export default {
  real: 'Changing the shop\'s light bulbs',
  map: [['One bulb at a time', 'Rolling update'], ['Switch it on, then do the next', 'Health check (readiness)'], ['Sending customers to the lit spot', 'Load balancer'], ['Stop if a new bulb stays dark', 'The rollout halts']],
  plain: 'The shop has four counters. For a new batch, don\'t close all four. Switch one, check it\'s healthy, then do the next. Customers always have somewhere to buy.',
  kid: ['One counter at a time is slow. Why not all at once?',
    ['Switch all and customers wait outside. If the new cake is bad, every counter is bad.', '“Oh, keep some old counters open to be safe!”'],
    ['Because a rolling update with health checks means no downtime during the rollout.', '“What\'s down thyme?” True, but Na is lost. Say whether customers have to wait outside.'],
    ['Because people are only allowed to switch one counter a day. That\'s the law.', '“Who made that law?” Nobody. Going one by one keeps a place to buy and lets you stop in time.']],
  gaps: [
    ['What if a new counter opens and can\'t sell?', 'Ask it and you\'ll know. If it doesn\'t answer, stop. The other three still sell the old cakes.', 'Pick “Swap + ask” and “New one broken”, then press “Release it”.'],
    ['Can we skip asking?', 'Sure, until a bad batch shows up. Then you keep swapping until all four counters are broken.', 'Pick “One by one” and “New one broken”, then press “Release it”.'],
    ['Mid-swap, do customers get the old cake or the new one?', 'Both, depending on the counter. So old and new cakes have to go well together.'],
  ],
  when: ['The default for apps running on two or more machines', 'Old and new versions can run side by side', 'You\'d rather not pay for twice the machines'],
  cost: ['Rolling back also goes machine by machine, so it\'s slow', 'For a while two versions run side by side', 'A weak health check still lets a broken version through'],
  numbers: [['Kubernetes: extra allowed (maxSurge)', '25%'], ['Most allowed missing (maxUnavailable)', '25%'], ['No progress counts as failed after', '600 seconds'], ['Old versions kept for rollback', '10']],
  say: 'I replace machines one by one behind a load balancer. A new one gets traffic only after its readiness check, else the rollout stops and old ones keep serving. Two versions run at once, so API and database must suit both.',
  deep: [
    ['What do maxSurge and maxUnavailable do?', 'maxSurge is how many extra machines you may create, maxUnavailable how many may be missing. Both default to 25%, surge rounds up, unavailable rounds down. With 4 pods: 1 extra, 1 missing.'],
    ['How do readiness and liveness differ?', 'Readiness asks “ready for traffic?” and if not, pulls it from the list. Liveness asks “still alive?” and if not, restarts it. For slow starts, add a startup probe.'],
    ['How do you stop an old machine that\'s mid-request?', 'Kubernetes sends SIGTERM and waits 30 seconds by default before SIGKILL. On SIGTERM the app takes no new work and finishes what it has. To go back, use kubectl rollout undo.'],
  ],
  quiz: [
    { q: 'An app runs on 4 machines. The new version can\'t start, yet all 4 get replaced anyway. What\'s missing?', a: ['A health check before the next swap', 'A few more machines, so it takes longer', 'Someone pressing to swap each machine'], ok: 0, why: 'Without asking, the pipeline assumes the new machine is fine and carries on. More machines only slow the damage.' },
    { q: '2 of 4 machines are swapped. The new version renamed an API field, and some customers suddenly get errors. Why?', a: ['The load balancer splits them unevenly', 'Two versions run at once and don\'t match', 'The old machines are slow from age'], ok: 1, why: 'A page from the new version can call a machine still on the old one. Swapping gradually, both must understand each other.' },
    { q: 'An app runs on one machine, with no room for a second copy. What does a rolling update do for it?', a: ['Customers notice nothing, the swap is fast', 'Releases get faster with fewer machines', 'Not much: there is still a service gap'], ok: 2, why: 'Swapping without closing needs one healthy machine at all times. You need at least two, or room for one extra.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, Z = -1.35, GOOD = C.mint, BADC = C.red;
    k.platform(11, 7, '#e6e3cf', .14);
    // Mỗi ô có hai máy: bản cũ màu trắng, bản mới màu vàng
    k.build(SX.map(x => [G.box(1.75, .1, 1.5, .05), '#fffdf7', x, Y + .05, Z]));
    const old = SX.map(x => { const s = k.server({ h: 1.75, w: 1.15 }); s.position.set(x, Y + .1, Z); return s; });
    const neu = SX.map(x => { const s = k.server({ h: 1.75, w: 1.15, color: C.yellow }); s.position.set(x, Y + .1, Z); return s; });
    const lamp = SX.map(x => { const m = k.mesh(G.sph(.15), C.steel, { emissive: '#000' }); m.position.set(x, Y + 2.25, Z); return m; }), light = (i, c) => { lamp[i].material.color.set(c || C.steel); lamp[i].material.emissive.set(c || '#000'); lamp[i].material.emissiveIntensity = c ? .55 : 0; };
    k.build(SX.map(x => [G.cyl(.035, .035, .4, 8), C.steel, x, Y + 2.02, Z]));
    const lb = makeNode(k, { k: 'lb', bare: 1 }); lb.position.set(0, Y, 1.35); lb.scale.setScalar(.9);
    k.explain(lb, 'Traffic splitter', 'only sends customers to healthy machines. It skips one that\'s installing.', { y: -.12, z: 1.15 });
    const crowd = k.crowd(8), CC = [C.pink, C.sky, C.mint, C.orange, C.purple, C.yellow]; for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, j = i % 4; crowd.set(i, s * (2.35 + (j % 2) * .72 + (j / 2 | 0) * .3), 2.05 + (j / 2 | 0) * .7, Math.PI * .5 * s * -1, .85, Y); }
    const mood = k.label([-2.9, 1.5, 2.3], 'Customers', {}), say = (t, c = '') => mood.text(t).cls(c);
    const road = SX.map(x => k.path([[0, .75, 1.3], [x * .55, .72, .45], [x, .8, Z + .6]])); road.forEach(p => k.pipe(p, { color: C.steel, r: .035 }));
    const flow = road.map(p => k.stream(p, { rate: 2, speed: 4, color: C.mint, size: .1 })), inn = [-1, 1].map(s => k.stream(k.path([[s * 2.3, .7, 2.1], [0, .75, 1.35]], { lift: .3 }), { rate: 4, speed: 4, color: C.mint, size: .1 }));
    const info = i => ver[i] === 'old' ? 'running the old v60, serving as normal.' : ver[i] === 'new' ? (good ? 'new v61, taking customers.' : 'new v61 won\'t start, customers get errors.') : 'installing, not taking customers for now.';
    const tag = SX.map((x, i) => { for (const s of [old[i], neu[i]]) k.tap(s, () => k.note(`Machine ${i + 1}: ${info(i)}`)); return k.explain([x, Y + 2.5, Z], 'Machine ' + (i + 1), () => info(i), { y: 0 }); });

    let mode = 'all', good = true; const ver = new Array(N).fill('old');
    // Mỗi máy: old | off (đang cài) | new. Khách chỉ bị lỗi khi vào máy có bản hỏng hoặc không còn máy nào.
    const paint = () => {
      const on = ver.filter(v => v !== 'off' && v !== 'out').length, ok = ver.filter(v => v === 'old' || (v === 'new' && good)).length, bad = on - ok;
      ver.forEach((v, i) => { const serve = v === 'old' || v === 'new'; flow[i].rate = serve ? 8 / Math.max(on, 1) : 0; flow[i].color = v === 'new' && !good ? BADC : GOOD; tag[i].text(v === 'old' ? 'v60' : v === 'off' ? 'Installing' : v === 'out' ? 'Not healthy' : good ? 'v61' : 'v61 broken').cls(v === 'off' ? 'off' : v === 'out' || (v === 'new' && !good) ? 'hot' : v === 'new' ? 'good' : ''); });
      inn.forEach(s => { s.rate = on ? 4 : 0; }); const err = on ? Math.round(bad / on * 100) : 100, sad = Math.round(err / 100 * 8);
      for (let i = 0; i < 8; i++) crowd.color(i, !on ? C.gray : (i * 3) % 8 < sad ? C.red : CC[i % 6]);
      k.stat('up', ok + '/4', ok === 4 ? 'good' : ok ? 'warn' : 'bad'); k.stat('err', !on ? 'Closed' : err ? `${err}% errors` : 'Fine', err ? 'bad' : 'good'); k.stat('done', ver.filter(v => v === 'new').length + '/4');
      say(!on ? 'Shop is closed' : err ? `${err}% of customers see errors` : 'Customers buying fine', err ? 'hot' : 'good');
    };
    const reset = () => { for (let i = 0; i < N; i++) { ver[i] = 'old'; old[i].visible = true; neu[i].visible = false; for (const s of [old[i], neu[i]]) { k.state(s, null); s.scale.setScalar(1); s.position.set(SX[i], Y + .1, Z); } light(i, mode === 'ask' ? C.mint : null); } paint(); k.stat('done', '0/4'); say('Customers'); };
    const off = async (i, ms = 420) => { ver[i] = 'off'; light(i, null); paint(); k.state(old[i], 'dead'); await k.move(old[i], { y: -2 }, ms, k.ease.in); old[i].visible = false; neu[i].visible = true; neu[i].position.y = 3.4; k.state(neu[i], 'dead'); await k.move(neu[i], { y: Y + .1 }, ms + 120, k.ease.bounce); };
    const on = i => { ver[i] = 'new'; k.state(neu[i], good ? null : 'hot'); paint(); if (good) k.puff([SX[i], 2, Z + .4], { n: 8, color: [C.mint, C.yellow] }); else { k.puff([SX[i], 1.8, Z + .5], { n: 10, color: C.red }); k.shake(neu[i]); } };
    const ask = async i => { light(i, C.yellow); tag[i].text('Healthy?').cls('yel'); await k.send(road[i], { color: C.yellow, speed: 7, size: .19 }); await k.wait(180); await k.send(road[i], { color: good ? C.mint : C.red, speed: 7, size: .19, rev: true }); light(i, good ? C.mint : C.red); return good; };
    const run = () => k.run(async () => {
      reset(); await k.wait(250);
      if (mode === 'all') {
        k.note('Turn all four off to install the new version. The shop closes.', 'bad'); await Promise.all(SX.map((_, i) => off(i, 800))); await k.wait(1500); SX.forEach((_, i) => on(i)); await k.wait(800);
        k.note(good ? 'Done, the new version works. But customers waited outside about 2 minutes, as with every release.' : 'Reopened, and all four are broken. No old machine is left to cover.', 'bad'); return;
      }
      if (mode === 'blind') {
        k.note('Swap one, then move straight on, never asking if the new one works.');
        for (let i = 0; i < N; i++) { await off(i, 340); on(i); if (!good && i === 1) k.note('Two are broken and it keeps swapping, because nobody checks.', 'bad'); await k.wait(520); }
        await k.wait(300); k.note(good ? 'Lucky: the new version is good, so nobody noticed. What if it\'s broken?' : 'All four got the broken version. Gradual swapping without asking is just breaking slowly.', good ? '' : 'bad'); return;
      }
      k.note('Swap one, ask “healthy?”, and only then give it customers and move on.');
      for (let i = 0; i < N; i++) {
        await off(i, 340); if (await ask(i)) { on(i); await k.wait(260); continue; }
        ver[i] = 'out'; paint(); k.state(neu[i], 'hot'); k.shake(neu[i]); k.note('Machine 1 didn\'t answer. Stop here, swap no more.'); await k.wait(1900);
        k.note('No customer saw an error: the three old ones still sell. Fix it and release again.', 'good'); return;
      }
      await k.wait(300); k.note('All four swapped, with at least three serving the whole time.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.15, .3], box: [10.4, 3, 5.6], az: 0, pol: 1.05, tall: { box: [10, 2.8, 5.8], az: 0, pol: .86 } },
      stats: [['up', 'Healthy machines'], ['err', 'Customers see'], ['done', 'Swapped']],
      controls: [
        { type: 'seg', id: 'mode', label: 'How to swap', options: [['all', 'All off'], ['blind', 'One by one'], ['ask', 'Swap + ask']], value: 'all' },
        { type: 'seg', id: 'good', label: 'New version', options: [['yes', 'New one good'], ['no', 'New one broken']], value: 'yes' },
        { type: 'btn', id: 'go', label: 'Release it', main: true },
      ],
      hello: 'Four machines are serving v60. Press “Release it” and see if customers have to wait.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ all: 'Turn all four off, install, then turn them on.', blind: 'Swap one at a time, without checking the new ones.', ask: 'Swap one at a time, and only move on once the new one answers “healthy”.' }[v]); } if (id === 'good') { good = v === 'yes'; k.run(async () => reset()); k.note(good ? 'v61 works fine.' : 'v61 won\'t start. Nobody knows that yet.'); } if (id === 'go') run(); },
    };
  },
};
