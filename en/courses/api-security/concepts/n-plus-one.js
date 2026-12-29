export default {
  real: 'The courier asks for locker owners',
  map: [['A list of 20 lockers', 'The first query (the 1)'], ['Running to ask each locker\'s name', 'N queries: WHERE id = ?'], ['Load 20 questions on one cart', 'DataLoader: WHERE id IN (…)'], ['The distance to the storeroom', 'Round trip to the database']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'I have 20 lockers with unknown owners. Asking the storeroom one at a time means 20 trips, very tiring. So I write all 20 questions on paper, make one trip and bring back all 20 names.',
  kid: ['One question is quick, so why bundle them?',
    ['Because the slow part is the walk. Ask 20 times and you walk it 20 times.', '“Oh, it\'s your legs that tire, not your mouth!”'],
    ['Because each query costs a round trip, so batching them cuts latency a lot.', '“Lay ten what?” Correct, but Na doesn\'t get a word. Talk about the walk to the storeroom.'],
    ['Because ask too many and the storeroom keeper gets cross and stops answering me.', '“But he\'s nice!” The storeroom answers everything. I just walk back and forth so much that customers wait.']],
  gaps: [
    ['Why was it fast when you tried it?', 'Because there were only 5 lockers then. More lockers, more trips.', 'Drag “Lockers” up to 30, then press “Get names”.'],
    ['Do you wait for everyone to ask before bundling?', 'Only a tiny moment, just enough to put the questions needed now on one sheet.', 'Pick “One cartload”, then press “Get names”.'],
    ['20 names come back. What if one goes on the wrong locker?', 'Each name comes with a locker number. Back home, stick it by number, not by the order it came.'],
  ],
  when: ['Lists where every row needs related data', 'An ORM lazy loading relations as code touches them', 'GraphQL resolvers querying for each item'],
  cost: ['DataLoader waits one tick before sending, adding a bit of delay', 'A very long IN list is slow or hits the database limit, so batch it', 'You write batch functions and must return results in id order'],
  numbers: [['20 lockers, one by one', '21 trips'], ['20 lockers, batched', '2 trips'], ['One small query, database in same region (estimate)', '~1 to 5 ms']],
  say: 'N+1 is one query for the list, then N for the related data. Each is fast, so slow-query logs miss it. I count queries per request and write a test guarding that number. The fix is a JOIN, or collecting ids and asking once with IN or DataLoader. The cost: batching, and loaders must live only for one request.',
  deep: [
    ['How does DataLoader batch?', 'Each resolver calls load(id) and gets a promise. At the end of the current event loop tick, it calls the batch function once with all the ids. The trap: the function must return the same number of items, in id order, with null for missing ids.'],
    ['Why not one shared DataLoader for the whole server?', 'It caches results by id. Shared, one user could get data loaded under another\'s permissions, and read stale copies. Create a new loader per request.'],
    ['When JOIN, when IN?', 'Many rows pointing to one owner: JOIN is neat. One owner with many children: a JOIN repeats the owner row, LIMIT counts the multiplied rows and pagination breaks. Then fetch the page of owners first, and children with IN.'],
  ],
  quiz: [
    { q: 'The locker list gets slower as lockers grow, but the slow-query log is empty. What first?', a: ['The number of queries per request', 'The specs of the database machine', 'The maximum timeout of each query'], ok: 0, why: 'Each query is fast so the log misses them, so count queries. A bigger machine doesn\'t cut round trips, and a shorter timeout only fails sooner.' },
    { q: 'A page of 20 customers, each renting several lockers. How to get all 20 in few trips?', a: ['JOIN customers and lockers, LIMIT 20', 'Get 20 customers, then lockers with IN', 'Get 20 customers, then ask one by one'], ok: 1, why: 'With a JOIN, a customer with 3 lockers becomes 3 rows, so LIMIT 20 may give only a few customers. One by one is 21 trips. Two queries are enough and correct.' },
    { q: 'The batch function gets ids [7, 3, 9]. The database returns rows 3 and 7, no 9. What goes to DataLoader?', a: ['[3, 7], just as the database returned', '[3, 7, null], pad the end for the gap', '[7, 3, null], each id in its place'], ok: 2, why: 'DataLoader matches by position. One item short and it fails the whole batch. Padding the end gives the right count but the wrong places: locker 7 gets locker 3\'s name, and nobody is told.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, MAX = 30, MS = 5, L = -1.05, R = 2.55;
    k.platform(11.6, 5.7, '#efe5cd', Y).position.z = .45;
    // Dãy tủ 6 x 5 ngăn
    const DX = i => -5.02 + (i % 6) * .62, DY = i => Y + 2.77 - Math.floor(i / 6) * .56, DZ = -.86;
    const wall = k.build([[G.box(3.98, 3.05, .8, .06), C.blue, 0, 1.6, 0], [G.box(4.14, .14, .95, .04), C.navy, 0, 3.18, 0], [G.box(4.1, .16, .9, .04), C.dark, 0, .08, 0]]); wall.position.set(-3.47, Y, -1.32);
    const doors = k.many(G.box(.55, .49, .08, .03), MAX), slips = k.many([[G.box(.36, .32, .03, .01), '#ffffff', 0, 0, 0], [new THREE.TorusGeometry(.055, .02, 6, 14, 4.4), C.navy, 0, .045, .02, { rz: -1.2 }], [G.sph(.024, 8), C.navy, 0, -.09, .02]], MAX, { color: C.yellow });
    const tags = k.many([[G.box(.42, .3, .03, .02), '#ffffff', 0, 0, 0], [G.sph(.07, 10), C.navy, -.11, .03, .02, { sz: .4 }], [new THREE.BoxGeometry(.15, .035, .02), C.navy, .08, .05, .015], [new THREE.BoxGeometry(.15, .035, .02), C.navy, .08, -.04, .015]], MAX);
    const TINT = [C.pink, C.mint, C.sky, C.orange, C.purple];
    // Kho hồ sơ: tủ ngăn kéo, quầy, chú coi kho, bảng ghi câu đang hỏi
    const depot = k.build([[G.box(2.7, 2.5, .7, .06), C.woodDark, 0, 1.25, -.95], [G.box(2.7, .85, .55, .06), C.white, 0, .43, .35], [G.box(2.84, .1, .68, .03), C.wood, 0, .9, .35], [G.box(.1, .7, .1, .02), C.dark, -1, 2.8, -.95], [G.box(.1, .7, .1, .02), C.dark, 1, 2.8, -.95]]); depot.position.set(4.2, Y, -.95);
    const drawers = k.many([[G.box(.46, .4, .1, .03), C.wood, 0, 0, 0], [G.sph(.04, 8), C.yellow, 0, 0, .07]], 20), WX = i => 4.2 + (i % 5 - 2) * .51, WY = i => Y + 2.2 - Math.floor(i / 5) * .47, WZ = -1.53;
    const board = k.sign('', 2.75, .66, { bg: C.navy, fg: '#fff' }); board.position.set(4.2, Y + 3.05, -1.83);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.navy }); clerk.position.set(4.2, Y + .42, -1.05);
    // Người giao đồ, tờ phiếu trên tay, và xe gom
    const me = k.person(C.orange, { hat: 'cap', hatColor: C.orange }), card = k.mesh(G.box(.4, .3, .05, .02), C.yellow); me.add(card); card.position.set(0, .55, .36);
    const cart = k.build(() => { const p = [[G.box(1.7, .1, .72, .03), C.wood, 0, .32, 0], [G.box(1.7, .2, .05, .02), C.woodDark, 0, .44, .34], [G.box(1.7, .2, .05, .02), C.woodDark, 0, .44, -.34], [G.box(.05, .75, .05, .02), C.dark, -.86, .72, .3], [G.box(.05, .75, .05, .02), C.dark, -.86, .72, -.3], [G.box(.07, .07, .7, .02), C.dark, -.86, 1.1, 0]]; for (const x of [-.6, .6]) for (const z of [-.3, .3]) p.push([G.cyl(.15, .15, .09, 18), C.dark, x, .15, z, { rx: Math.PI / 2 }]); return p; }, 'xe-gom');
    // Mỗi chuyến để lại một vệt trên sàn
    const lanes = k.many(G.box(R - L + .3, .024, .086, .01), MAX + 1, { shadow: false }), LZ = i => .3 + i * .086, a = new THREE.Color(C.yellow), b = new THREE.Color(C.red), mix = new THREE.Color(), dark = new THREE.Color('#c9b48c');

    let mode = 'one', n = 20, done = 0;
    const total = () => mode === 'one' ? n + 1 : 2;
    const paint = () => { for (let i = 0; i <= MAX; i++) lanes.set(i, (L + R) / 2, Y + .012, LZ(i), i < total() ? 1 : 0).color(i, mix.set(i >= done ? '#fffdf5' : C.mint).lerp(a, i < done && i > 1 ? 1 : 0).lerp(b, i < done && i > 1 ? Math.min(1, i / 18) : 0).lerp(dark, i % 2 ? .3 : 0)); k.stat('trip', `${done} / ${total()}`, done > 8 ? 'bad' : done === total() ? 'good' : ''); k.stat('ms', done * MS + ' ms', done > 8 ? 'bad' : done === total() ? 'good' : ''); k.stat('one', MS + ' ms'); };
    const onDoor = (h, i, s = 1) => h.set(i, DX(i), DY(i), DZ + .02, s);
    const inCart = (h, i) => h.set(i, cart.position.x - .62 + i * .042, cart.position.y + .52, cart.position.z, 1, Math.PI / 2);
    const drawer = (i, ms) => k.tween(ms, t => drawers.set(i, WX(i), WY(i), WZ + Math.sin(t * Math.PI) * .32), k.ease.lin);
    const reset = () => {
      done = 0; for (let i = 0; i < MAX; i++) { doors.set(i, DX(i), DY(i), DZ - .06).color(i, i < n ? C.white : '#5f7f9d'); slips.hide(i); tags.hide(i); tags.color(i, TINT[i % 5]); }
      for (let i = 0; i < 20; i++) drawers.set(i, WX(i), WY(i), WZ);
      cart.position.set(-3.2, Y, 1.35); me.position.set(L, Y, LZ(0)); me.rotation.y = .5; card.visible = false; board.set('Storeroom is free'); ml.show(true); paint();
    };
    const wl = k.explain(wall, 'Lockers', () => `${n} lockers to deliver to, each missing its owner's name.`, { y: 3.4 });
    k.explain(depot, 'Records room', 'the database. Answers fast, but getting there is a walk.', { y: 3.6, z: -.9 });
    const ml = k.explain(me, 'Courier', () => mode === 'one' ? 'your code, querying the database in a loop.' : 'your code, collecting all the questions before going.', { y: 1.3, x: 1 });
    const cl = k.explain(cart, 'Batch cart', () => mode === 'one' ? 'not in use, so each question makes its own trip.' : 'carries every question in one trip, like DataLoader.', { y: -.12, z: 1.6 });
    const dash = async (x, ms) => { const x0 = me.position.x; me.rotation.y = x > x0 ? 1.57 : -1.57; await k.tween(ms, t => { me.position.x = x0 + (x - x0) * t; me.position.y = Y + Math.abs(Math.sin(t * 9)) * .07; }, k.ease.lin); };
    const push = async (x, h) => { const x0 = cart.position.x; me.rotation.y = x > x0 ? 1.57 : -1.57; await k.tween(950, t => { cart.position.x = x0 + (x - x0) * t; me.position.x = cart.position.x - 1.2; me.position.y = Y + Math.abs(Math.sin(t * 12)) * .05; for (let i = 0; i < n; i++) inCart(h, i); }); };
    const go = () => k.run(async () => {
      reset(); ml.show(false); k.note(`Trip 1: go get the list of ${n} lockers.`); board.set(`${n} lockers to deliver?`);
      await dash(R, 600); await k.wait(200); card.visible = true; await dash(L, 600); card.visible = false; done = 1; paint();
      for (let i = 0; i < n; i++) k.tween(260, t => onDoor(slips, i, t), k.ease.back, i * 12);
      k.note('Got the locker numbers, but every one lacks an owner name.'); await k.wait(650);
      if (mode === 'one') {
        const ms = Math.min(620, Math.max(200, 5600 / n)) / 2;
        for (let i = 0; i < n; i++) {
          if (i === 0) k.note('Running to ask one locker at a time. Say each trip takes only 5 ms.'); if (i === n >> 1) k.note('No query is slow. It\'s slow because of too many trips.', 'bad');
          me.position.z = LZ(i + 1); slips.hide(i); card.material.color.set(C.yellow); card.visible = true; board.set(`Whose is locker ${i + 1}?`); await dash(R, ms);
          drawer(i % 20, 260); card.material.color.set(TINT[i % 5]); await dash(L, ms); done++; paint(); card.visible = false; k.tween(220, t => onDoor(tags, i, t), k.ease.back);
        }
        me.rotation.y = .5; ml.show(true); board.set(`${n + 1} queries`); k.puff([L, 1.2, me.position.z], { color: C.sky, n: 8, up: 1.8 });
        k.note(`${n + 1} trips, ${done * MS} ms of waiting. Each new locker adds a trip.`, 'bad');
      } else {
        k.note(`Don't rush off. Load all ${n} questions on the cart first.`); cart.position.x = -2.2; me.position.set(-3.4, Y, 1.35); cl.show(false);
        await Promise.all(Array.from({ length: n }, (_, i) => k.tween(480, t => { const x = cart.position.x - .62 + i * .042; slips.set(i, DX(i) + (x - DX(i)) * t, DY(i) + (Y + .52 - DY(i)) * t + Math.sin(t * Math.PI) * .6, DZ + (1.35 - DZ) * t, 1, t * Math.PI / 2); }, k.ease.io, i * 16)));
        board.set(`Whose are these ${n} lockers?`); k.note(`One trip, one query: “Whose are these ${n} lockers?”`); await push(R - .2, slips);
        for (let i = 0; i < 20; i++) drawer(i, 520); await k.wait(300); for (let i = 0; i < n; i++) { slips.hide(i); inCart(tags, i); } await k.wait(260); await push(-2.2, tags); done = 2; paint();
        k.note('Back home, stick each name on by locker number.');
        await Promise.all(Array.from({ length: n }, (_, i) => { const p = tags.at[i]; return k.tween(480, t => tags.set(i, p[0] + (DX(i) - p[0]) * t, p[1] + (DY(i) - p[1]) * t + Math.sin(t * Math.PI) * .6, p[2] + (DZ + .02 - p[2]) * t, 1, (1 - t) * Math.PI / 2), k.ease.io, i * 16); }));
        me.rotation.y = .5; cl.show(true); board.set('2 queries'); k.note(`${n} lockers, 2 trips, about 10 ms. More lockers, still 2 trips.`, 'good');
      }
    });
    const setMode = m => { mode = m; k.state(cart, m === 'one' ? 'ghost' : null); cl.show(true).text(m === 'one' ? 'Cart waiting' : 'Batch cart'); wl.show(true); k.run(async () => reset()); };
    setMode('one');

    return {
      fit: { center: [0, 1.4, .4], box: [11.2, 3.9, 5], az: .1, pol: 1.04, tall: { box: [11.2, 3.8, 3.6], az: .05, pol: 1 } },
      stats: [['trip', 'Trips'], ['one', 'Per trip'], ['ms', 'Customer waits']],
      controls: [
        { type: 'seg', id: 'mode', options: [['one', 'Ask one by one'], ['batch', 'One cartload']], value: 'one' },
        { type: 'btn', id: 'go', label: 'Get names', main: true },
        { type: 'range', id: 'n', label: 'Lockers', min: 5, max: MAX, step: 5, value: 20 },
      ],
      hello: 'Say each trip takes 5 ms. Press “Get names” and watch the trails on the floor.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'one' ? 'One trip per locker. Try getting the names.' : `Same ${n} lockers, only 2 trails on the floor. Get the names again.`); }
        if (id === 'n') { n = v; k.run(async () => reset()); cl.show(true); k.note(mode === 'one' ? `${n} lockers: 1 trip for the list + ${n} trips for names = ${n + 1}.` : `Still 2 trips for ${n} lockers, just a fuller cart.`); }
        if (id === 'go') go();
      },
      tick(dt, t) { clerk.children[0].position.y = Math.abs(Math.sin(t * 2)) * .03; },
    };
  },
};
