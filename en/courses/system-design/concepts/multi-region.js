// Nhiều vùng: một vùng, có vùng dự phòng (active-passive), hoặc cùng phục vụ (active-active).
export default {
  real: 'Two islands',
  map: [['A warehouse on each island', 'A full region'], ['Cable between islands', 'Data sync between regions'], ['Road signs for customers', 'GeoDNS, anycast'], ['An island loses power', 'A whole region goes down']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The shop opens on two islands, each with the full menu. Customers go to whichever is closer, so it\'s faster. If one loses power, row over to the other.',
  kid: ['If the power cuts right after I order here, does the other island know?',
    ['Maybe not yet, because the message is still on its way across the sea.', '“The mail boat hasn\'t arrived!”'],
    ['It depends on synchronous replication. If not, the RPO equals the replication lag.', '“What\'s R-P-O?” Correct, but Na only asked whether it knows. Answer plainly: maybe not yet.'],
    ['Of course. The two islands are always exactly the same, never a second apart.', '“News crosses the sea that fast?” No. The copy is always a beat behind.']],
  gaps: [
    ['Isn\'t it wasteful for the other island to just wait?', 'Yes, it costs money. In return it\'s simpler, since only one place writes in the book.', 'Compare “Standby” and “Both live”.'],
    ['What if both islands change the same order?', 'The two books differ. You need a rule to pick one, or let only one island edit each order.'],
    ['When the power\'s out, how long to move to the other island?', 'You must be sure it\'s out, then turn the signs. Practicing ahead makes it fast.', 'Press “Cut Singapore”.'],
  ],
  when: ['Users on many continents who need speed', 'You must stay up even if a whole region goes down', 'The law says data must stay in the country'],
  cost: ['Nearly double the server and bandwidth bill', 'Data in the other region always lags a bit', 'Two places editing one row need a referee'],
  numbers: [['Within one region', '~1 ms'], ['Singapore to Frankfurt', '~160 ms'], ['Failing over to standby', '~1–5 minutes']],
  say: 'I\'d start active-passive: the main region writes, the second gets async copies. If the main one goes down, switch DNS and accept losing the last few seconds.',
  deep: [
    ['What are RTO and RPO?', 'RTO: how long to get back up. RPO: how much data you may lose. Async copying gives an RPO of seconds, sync gives RPO 0 but slow writes.'],
    ['Active-active: two regions edit the same row?', 'Give each user a home region to avoid clashes. Otherwise use last-write-wins, CRDTs, or a database like Spanner.'],
    ['Why not write synchronously across two continents?', 'Every write must wait for a round trip, about 160 ms. A payment can take that, a like isn\'t worth it.'],
  ],
  quiz: [
    { q: 'All users are in Vietnam, on an internal app that may stop for 1 hour. Do you need several regions?', a: ['No, one region is enough', 'Go active-active to be safe', 'You need at least 3 regions'], ok: 0, why: 'A region has several separate data centers (zones), so losing one is fine. Much cheaper and simpler.' },
    { q: 'Active-passive, async copy 5 seconds behind. The main region burns. What\'s lost?', a: ['Nothing, since there\'s a copy', 'Up to about 5 seconds of writes', 'All of that day\'s data'], ok: 1, why: 'Whatever hadn\'t been copied over is lost. That\'s the RPO.' },
    { q: 'Why practice failover regularly?', a: ['So standby machines aren\'t idle and wasted', 'So both regions always hold identical data', 'Untested backup paths often fail when needed'], ok: 2, why: 'Drifted settings, missing permissions, old DNS: these only show in a real switch. Practice first.' },
  ],

  demo(k) {
    const { G, C } = k, X = [-3.6, 3.6], Y = .34, NAME = ['Singapore', 'Frankfurt'];
    const island = c => k.build(() => [[G.cyl(2.55, 2.75, .2, 40), '#ffe9b8', 0, .1, 0], [G.cyl(2.3, 2.42, .16, 40), c, 0, .26, 0]], 'isle' + c);
    const isles = ['#8fe0ad', '#a8d8f0'].map((c, i) => { const g = island(c); g.position.x = X[i]; return g; });
    const house = (x, z, c, s = 1) => { const g = k.build(() => [[G.box(.7, .55, .6, .04), '#fff6e6', 0, .28, 0], [G.cone(.6, .42, 4), c, 0, .75, 0, { ry: Math.PI / 4 }], [G.box(.16, .3, .03, .01), C.woodDark, .1, .15, .31], [G.box(.16, .16, .03, .01), '#ffe28a', -.16, .32, .31, { f: 'glow' }]], 'hut' + c); g.position.set(x, Y, z); g.scale.setScalar(s); return g; };
    house(-5.3, .1, C.red); house(-4.9, -1.2, C.orange, .85); house(5.3, .1, C.blue); house(5, -1.2, C.purple, .85);
    [[-2, .95], [-5.35, .95], [1.95, .9], [5.4, .95]].forEach(([x, z]) => k.tree(.75).position.set(x, Y, z));
    const dc = X.map((x, i) => { const s = i ? -1 : 1, a = k.server({ h: 1.7, w: .9 }), b = k.server({ h: 1.7, w: .9 }), d = k.database({ r: .52, n: 2 }); a.position.set(-.75, 0, -.55); b.position.set(.25, 0, -.55); d.position.set(s * 1.25, 0, .15); const g = k.group(a, b, d); g.position.set(x, Y, 0); return g; });
    const tag = dc.map((g, i) => k.explain(g, NAME[i], () => mode === 'one' && i ? 'no servers here yet, so users in Europe call all the way to Singapore.' : ['main region: full servers and database.', 'another full copy, half the world away.'][i], { y: 2.35 }));
    const crowd = k.crowd(10); for (let i = 0; i < 10; i++) { const s = i / 5 | 0; crowd.set(i, X[s] - 1.24 + (i % 5) * .62, 1.55 - Math.abs(i % 5 - 2) * .1, Math.PI, .8, Y); }
    const lag = X.map((x, i) => k.label([x, .2, 2.55], '', {}));
    // Đường đi: khách → máy chủ gần, khách → máy chủ xa, đồng bộ
    const from = X.map(x => [x, .9, 1.4]), srv = X.map(x => [x - .2, 1.2, -.05]), near = X.map((x, i) => k.path([from[i], srv[i]], { lift: .3 })), far = X.map((x, i) => k.path([from[i], [0, 2.6, 1.2], srv[1 - i]], { tension: .5 }));
    const db = [[X[0] + 1.25, 1, .15], [X[1] - 1.25, 1, .15]], sync = k.path([db[0], [0, .35, .15], db[1]], { tension: .5 }), cable = k.pipe(sync, { color: C.navy, r: .06 });
    const col = [C.yellow, C.pink], sNear = near.map((p, i) => k.stream(p, { rate: 0, speed: 3, color: col[i], size: .11 })), sFar = far.map((p, i) => k.stream(p, { rate: 0, speed: 3.2, color: col[i], size: .11 })), sSync = k.stream(sync, { rate: 0, speed: 3, color: C.yellow, size: .12 });
    const cableL = k.explain(k.group(), 'Sync', 'copies data over the cable, always a beat behind.', { y: -.05, z: .75 });

    let mode = 'one', down = false;
    // to[i]: vùng đang phục vụ nhóm khách i, -1 là không ai
    const route = to => {
      const c = n => n < 0 ? ['Unreachable', 'hot'] : null; let ok = 0;
      to.forEach((t, i) => { sNear[i].rate = t === i ? 4 : 0; sFar[i].rate = t === 1 - i ? 4 : 0; if (t >= 0) ok++; const ms = t === i ? 'Lag ~20 ms' : 'Lag ~180 ms'; const [txt, tone] = c(t) || [ms, t === i ? 'good' : 'yel']; lag[i].text(txt).cls(tone); k.stat(i ? 'eu' : 'as', t < 0 ? 'offline' : t === i ? '~20 ms' : '~180 ms', t < 0 ? 'bad' : t === i ? 'good' : 'warn'); for (let j = 0; j < 5; j++) crowd.color(i * 5 + j, t < 0 ? C.red : [C.yellow, C.orange, C.sky, C.pink, C.purple][j]); });
      k.stat('ok', ok * 50 + '%', ok === 2 ? 'good' : 'bad');
    };
    const reset = () => {
      down = false; k.state(dc[0], null); k.state(dc[1], mode === 'one' ? 'ghost' : null); tag[0].text(mode === 'one' ? 'Singapore' : mode === 'pas' ? 'Singapore, main' : 'Singapore').cls(''); tag[1].text(mode === 'one' ? 'No servers yet' : mode === 'pas' ? 'Frankfurt, standby' : 'Frankfurt').cls(mode === 'one' ? 'off' : '');
      cable.visible = mode !== 'one'; cableL.show(mode !== 'one'); sSync.rate = mode === 'one' ? 0 : 2.5; route(mode === 'act' ? [0, 1] : [0, 0]);
    };
    const boom = () => { down = true; k.state(dc[0], 'dead'); tag[0].text('Power\'s out!').cls('hot'); sSync.rate = 0; k.puff([X[0], 2, 0], { n: 26, color: [C.orange, C.red, '#7d7a74'] }); k.shake(isles[0], 600, .06); };
    const rescue = async () => {
      if (mode === 'one') { route([-1, -1]); k.note('Only one region. When it\'s off, the whole world is locked out.', 'bad'); return; }
      if (mode === 'pas') { route([-1, -1]); k.note('The main region is down. Bringing Frankfurt up, waiting for DNS to switch…', 'bad'); tag[1].text('Taking over…').cls('yel'); await k.wait(2600); tag[1].text('Frankfurt, main').cls('good'); route([1, 1]); k.note('Back after ~1–5 minutes. Users in Asia get slower service, but can still buy.', 'good'); return; }
      route([-1, 1]); k.note('Users in Europe never notice. Users in Asia are being rerouted.'); await k.wait(1200); route([1, 1]); k.note('About a minute: Frankfurt was already running, just waiting for DNS. Leave room to carry both.', 'good');
    };
    const kill = () => k.run(async () => { if (down) { reset(); k.note('Power\'s back. The data catches up and everything returns to normal.'); return; } reset(); boom(); await k.wait(600); await rescue(); });
    const write = () => k.run(async () => {
      reset(); sSync.rate = 0; k.note('A customer just placed order #99 in Singapore. It\'s copying over the cable…'); await k.send(near[0], { color: '#ffffff', size: .22, speed: 3 }); k.puff([db[0][0], 1.6, .15], { n: 10, color: C.mint });
      if (mode === 'one') { await k.wait(500); boom(); route([-1, -1]); k.note('Power cut. Order #99 is in only one place, and a broken disk loses it for good.', 'bad'); return; }
      k.send(sync, { color: C.orange, size: .24, speed: 2 }); await k.wait(1100); boom(); route(mode === 'act' ? [-1, 1] : [-1, -1]); k.pk.a = k.pk.a.filter(p => p.path !== sync); k.puff([-.6, .6, .15], { n: 16, color: [C.orange, C.red] }); await k.wait(1300);
      k.note('Order #99 got lost on the way: the customer sees “ordered”, Frankfurt doesn\'t know. That\'s RPO.', 'bad'); await k.wait(2600); await rescue();
    });
    reset();

    return {
      fit: { center: [0, 1.1, .1], box: [12.2, 3, 4.8], az: .1, pol: 1, tall: { box: [12, 3.2, 4.8], az: 0, pol: .92 } },
      stats: [['as', 'Users in Asia'], ['eu', 'Users in Europe'], ['ok', 'Still served']],
      controls: [
        { type: 'seg', id: 'mode', options: [['one', '1 region'], ['pas', 'Standby'], ['act', 'Both live']], value: 'one' },
        { type: 'btn', id: 'kill', label: 'Cut Singapore', main: true },
        { type: 'btn', id: 'write', label: 'Order, then cut' },
      ],
      hello: 'Users in Europe wait ages. Press “Cut Singapore” and see what still works.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ one: 'Everything\'s in Singapore. Users in Europe are far away, so it\'s slow for them.', pas: 'Active-passive: Frankfurt copies the data and waits, serving nobody yet.', act: 'Active-active: everyone goes to the nearest one.' }[v]); } if (id === 'kill') kill(); if (id === 'write') write(); },
    };
  },
};
