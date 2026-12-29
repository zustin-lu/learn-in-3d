export default {
  real: 'The pickup counter',
  map: [['Three doors, a fixed tray each', 'REST: /customers/7, /lockers/12, /orders/88'], ['An order slip listing just the fields', 'A query picking each field'], ['One counter takes every slip', 'One endpoint: POST /graphql'], ['No slips nested too deep', 'Query depth and cost limits']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The canteen sells by the tray. You only like the egg but must carry a whole tray, and line up at three doors. Now you write it on paper: egg, rice, water. I gather just those three and hand them over once.',
  kid: ['So can I write loads of dishes on the paper?',
    ['You can, but there\'s a limit. Too long and I hand the paper back and fetch nothing.', '“So I\'ll just write what I can eat!”'],
    ['Because queries go through depth and cost limits, and past them the resolvers don\'t run.', '“What dish is a resolver?” Correct, but for her just say the paper has a limit.'],
    ['Sure you can, since however many dishes you write, I still only make one trip.', '“Are you that strong?” You make one trip, but I run all over the storeroom. Longer paper, more tired.']],
  gaps: [
    ['Why not set out a custom tray for each kid?', 'For a few kids, sure, even tidier. For a hundred with a hundred wishes, I can\'t set them all.', 'Pick “Fixed doors”, press “Phone” then “Big screen”, and compare “Unused”.'],
    ['What if I write dishes inside dishes inside dishes?', 'Each dish pulls in three more: three, nine, twenty-seven. So I count first, and too deep goes back.', 'Press “Deep nesting” under “Order slip”, then try again under “With limit”.'],
    ['If I write another kid\'s dish, will you hand it over?', 'No. I check every dish is yours, not just once at the door.'],
  ],
  when: ['Many screen types, each needing part of the data', 'Data linked in layers: customers, lockers, orders', 'App teams changing screens weekly without waiting for new APIs'],
  cost: ['You must block queries too deep or costly', 'One POST address, so CDN caching is harder than GET', 'Easy to hit N+1, and you must check permissions on every path to data'],
  numbers: [['Addresses to call', '1'], ['Common max depth, varies by API', '10 to 20 levels'], ['Usual code for partial errors', '200 + errors']],
  say: 'GraphQL lets each screen choose its fields and fetch linked data in one call. The cost: limit depth and cost, batch queries to avoid N+1, check permissions in the data layer, and caching is harder. With only a few screen types, I pick REST plus one aggregating endpoint (BFF).',
  deep: [
    ['Is a depth limit enough?', 'No. A shallow query asking for 10,000 rows, or hundreds packed into one call (alias, batch), still chokes the database. Score by rows requested, force pagination and set timeouts. For an API only your own app uses, safest is to accept only pre-registered queries (trusted documents). APQ is different: it sends a hash instead of a long query, and unknown ones still run.'],
    ['Where do permission checks go?', 'In the data or business layer, which every path must pass. One customer record can be reached via the customer field, a locker\'s owner or an order\'s placer. Check only at the first door and those side routes get through.'],
    ['The 5xx chart is flat but customers see blank screens?', 'GraphQL can return partial data plus an errors array, usually still with HTTP 200 (a newer draft spec suggests 294). So app and monitoring must read errors. If a non-null field fails, its whole parent becomes null.'],
  ],
  quiz: [
    { q: 'Just moved to GraphQL, and a page of 50 orders with customer names is slow. What first?', a: ['Database queries per request', 'Length of the query the browser sends', 'HTTP version the browser is using'], ok: 0, why: 'Very common: 1 query for orders then 50 for each customer (N+1). The query is just a few hundred bytes and there\'s one trip, so changing HTTP version barely helps.' },
    { q: 'One app, 6 screens, one team builds both ends and wants to move fully to GraphQL. Your advice?', a: ['Move, since one trip is always faster', 'Keep REST, add aggregating endpoints', 'Move, then open it to partners too'], ok: 1, why: 'GraphQL pays off with many callers wanting different things. For one app, an aggregating endpoint is enough. One trip is still slow if the back fetches badly, and outsiders add costly-query worries.' },
    { q: 'A public GraphQL API chokes though call volume is low. Which guard fits best?', a: ['Lower the calls allowed per minute', 'Add more servers and keep watching', 'Score the cost of each query'], ok: 2, why: 'Low volume yet choking means a few very costly queries, which counting calls misses. More machines don\'t make them cheaper. Score by depth and rows, and reject over the limit before touching the database.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, X = [-2.15, 0, 2.15], HUE = [C.pink, C.yellow, C.sky], M = 120, S = .34;
    k.platform(11.4, 5, '#e6dfe6', Y);
    // Ba tủ dữ liệu, mỗi tủ bốn ô
    const shelf = X.map((x, g) => {
      const p = [[G.box(2, 2.3, .8, .06), C.white, 0, 1.15, 0], [G.box(2.1, .46, .9, .05), HUE[g], 0, 2.45, 0]];
      for (let i = 0; i < 4; i++) p.push([G.box(.84, .84, .04, .03), '#5d6b66', -.46 + i % 2 * .92, .62 + (i >> 1) * .96, .4], [G.box(.5, .5, .4, .06), HUE[g], -.46 + i % 2 * .92, .5 + (i >> 1) * .96, .5]);
      const b = k.build(p); b.position.set(x, Y, -1.6); const s = k.sign(['Customers', 'Lockers', 'Orders'][g], 1.5, .4, { bg: 'none', fg: C.navy }); b.add(s); s.position.set(0, 2.45, .47); return b;
    });
    // Điện thoại nhỏ ba ô, màn hình lớn chín ô
    const phP = [[G.box(1.25, 2.3, .16, .14), C.dark, 0, 1.2, 0], [G.box(1.08, 2.06, .03, .06), C.white, 0, 1.2, .08, { f: 'glow' }]], tvP = [[G.box(2.5, 2, .14, .08), C.dark, 0, 1.5, 0], [G.box(2.32, 1.82, .03, .03), C.white, 0, 1.5, .07, { f: 'glow' }], [G.box(.2, .6, .12, .03), C.steel, 0, .3, -.04], [G.box(1.2, .08, .6, .03), C.steel, 0, .04, 0]];
    const pL = [0, 1, 2].map(i => [-.26, 1.72 - i * .52]), tL = Array.from({ length: 9 }, (_, i) => [-.7 + (i / 3 | 0) * .7, 2.06 - i % 3 * .56]);
    for (const [x, y] of pL) phP.push([G.box(.4, .4, .02, .04), '#cfd6cd', x, y, .1], [G.box(.4, .08, .02, .01), '#cfd6cd', .24, y, .1]);
    for (const [x, y] of tL) tvP.push([G.box(.42, .42, .02, .04), '#cfd6cd', x, y, .09]);
    const ph = k.build(phP), tv = k.build(tvP); ph.position.set(-4.7, Y, .35); ph.rotation.y = .42; tv.position.set(4.35, Y, .2); tv.rotation.y = -.4;
    const bin = k.build([-3.55, 2.75].flatMap(x => [[G.box(1.15, .1, .8, .03), C.woodDark, x, Y + .05, 1.85], [G.box(1.15, .3, .06, .02), C.wood, x, Y + .15, 2.25], [G.box(.06, .3, .8, .02), C.wood, x - .56, Y + .15, 1.85], [G.box(.06, .3, .8, .02), C.wood, x + .56, Y + .15, 1.85]]));
    const spot = (o, L) => { o.updateMatrixWorld(true); return L.map(([x, y]) => [...o.localToWorld(new THREE.Vector3(x, y, .24)).toArray(), o.rotation.y]); };
    const DEV = { ph: { at: [-3.35, .75], slot: spot(ph, pL), need: 1, bin: -3.55, name: 'Phone', list: 'name, locker,\nopen time' }, tv: { at: [2.75, .75], slot: spot(tv, tL), need: 3, bin: 2.75, name: 'Big screen', list: '9 fields: customer,\nlocker and order' } };
    // Quầy gọi món, người đội mâm chạy đi chạy về
    const desk = k.build([[G.box(2.3, .8, .7, .06), C.white, 0, .4, 0], [G.box(2.5, .1, .85, .04), C.wood, 0, .84, 0], [G.box(1.9, .34, .03, .02), C.mint, 0, .42, .36]]); desk.position.set(0, Y, .1);
    const cook = k.person(C.mint, { hat: 'chef' }); cook.position.set(-.75, Y + .1, -.62);
    const boy = k.person(C.orange, { hat: 'cap', hatColor: C.yellow }), mam = k.build([[G.cyl(.58, .52, .07), C.wood, 0, 1.3, 0]]); boy.add(mam);
    const guest = k.person(C.purple), paper = k.sign('', 1.25, .85, { bg: '#fffaf0', fg: C.navy }), cube = k.many(G.box(S, S, S, .04), M);
    const big = k.label([0, 3.1, -1.6], '', { tone: 'hot' }).show(false), warn = t => { big.text(t).show(true); kl.show(false); };

    let mode = 'rest', trip = 0, take = 0, waste = 0;
    const kl = k.explain(shelf[1], 'Database', 'three cabinets: customer, locker and order info.', { y: 2.95 });
    k.explain(ph, 'Needs 3', 'a small phone screen showing only name, locker number and open time.', { y: 2.55 });
    k.explain(tv, 'Needs 9', 'the lobby screen shows more: three fields from each cabinet.', { y: 2.75 });
    k.explain(bin, 'Leftover spot', 'fields fetched but not shown: wasted data and battery.', { x: -3.55, y: -.5, z: 2.4 });
    const dl = k.explain(desk, 'Order counter', () => mode === 'max' ? 'first counts how deep the slip goes, and past 5 levels fetches nothing.' : 'reads the slip and gathers only the listed fields.', { y: -.3, z: .5 });
    const stats = () => { k.stat('trip', trip, trip > 1 ? 'bad' : trip ? 'good' : ''); k.stat('take', take, take > 99 ? 'bad' : ''); k.stat('waste', waste, waste ? 'bad' : trip ? 'good' : ''); };
    const put = (i, x, y, z, ry = 0) => cube.set(i, x, y, z, 1, ry);
    const hop = (i, [x, y, z, ry = 0], h, ms, delay = 0) => { const a = cube.at[i]; return k.tween(ms, t => put(i, a[0] + (x - a[0]) * t, a[1] + (y - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (z - a[2]) * t, ry * t), k.ease.io, delay); };
    const mamAt = (j, n) => { const c = n > 4 ? 3 : n > 3 ? 2 : n; return [boy.position.x + (j % c - (c - 1) / 2) * .37, Y + 1.52, boy.position.z + ((j / c | 0) - (Math.ceil(n / c) - 1) / 2) * .37]; };
    const walk = (x, z, ms, b = 0, n = 0, sheet) => { const a = boy.position.x, c = boy.position.z; boy.rotation.y = Math.atan2(x - a, z - c); return k.tween(ms, t => { boy.position.set(a + (x - a) * t, Y, c + (z - c) * t); for (let j = 0; j < n; j++) put(b + j, ...mamAt(j, n)); if (sheet) paper.position.set(boy.position.x, Y + 1.85, boy.position.z); }); };
    const fromShelf = (i, g, j) => { cube.color(i, HUE[g]); put(i, X[g] - .46 + j % 2 * .92, Y + .5 + (j >> 1) * .96, -1.05); };
    const reset = () => { trip = take = waste = 0; for (let i = 0; i < M; i++) cube.hide(i); shelf.forEach(s => k.state(s, null)); boy.position.set(-2.6, Y, 1.5); boy.rotation.y = .3; paper.visible = guest.visible = false; boy.visible = true; paper.scale.setScalar(1); big.show(false); kl.show(true); stats(); };

    const ask = id => k.run(async () => {
      reset(); const d = DEV[id], n = d.need; boy.position.set(d.at[0], Y, d.at[1]);
      if (mode === 'rest') {
        for (let g = 0; g < 3; g++) {
          const b = g * 4; k.note([`${d.name} needs ${n} from Customers. This door only hands out the whole tray of 4.`, `Still missing Locker fields: another trip.`, 'Still missing Order fields: a third trip.'][g], g ? 'bad' : '');
          await walk(X[g], -.45, 520); for (let j = 0; j < 4; j++) fromShelf(b + j, g, j); await Promise.all([0, 1, 2, 3].map(j => hop(b + j, mamAt(j, 4), .4, 300, j * 40)));
          await walk(...d.at, 520, b, 4); trip++; take += 4; waste += 4 - n;
          await Promise.all([0, 1, 2, 3].map(j => { const w = b - g * n + j - n; return hop(b + j, j < n ? d.slot[g * n + j] : [d.bin - .37 + w % 3 * .37, Y + .27 + (w / 3 | 0) * .35, 1.85], .6, 420); })); stats();
        }
        k.note(`Three trips, 12 fields brought back, ${n * 3} used, ${12 - n * 3} unused.`, 'bad'); return;
      }
      const N = n * 3; paper.set(d.list); paper.visible = true; k.note(`${d.name} writes exactly the ${N} fields needed and hands it over.`); await walk(id === 'ph' ? -.5 : .5, 1.05, 800, 0, 0, true);
      if (mode === 'max') { k.note('The counter counts: 2 levels, within the limit.', 'good'); await k.wait(700); }
      await k.move(paper, { x: 0, y: Y + 1.5, z: .3 }, 300); k.note('The counter runs to all three cabinets and gathers the listed fields.');
      for (let i = 0; i < N; i++) fromShelf(i, i / n | 0, i % n); await Promise.all(Array.from({ length: N }, (_, i) => hop(i, mamAt(i, N), .9, 700, i * 70))); paper.visible = false;
      await walk(...d.at, 800, 0, N); trip = 1; take = N; await Promise.all(d.slot.map((s, i) => hop(i, s, .6, 420, i * 30))); stats(); k.puff(d.slot[1].slice(0, 3), { color: C.mint, n: 10 });
      k.note(`One trip, ${N} fields, none unused.`, 'good');
    });
    const deep = () => k.run(async () => {
      reset(); boy.visible = false; paper.scale.setScalar(1.35); guest.visible = true; guest.position.set(-1.7, Y, 1.75); guest.rotation.y = 2.6; k.pop(guest);
      paper.set('customer › locker › order\n› customer › locker › order\n› customer › locker…'); paper.visible = true; paper.position.set(-1.5, Y + 1.6, 1.6); k.note('Someone orders nested: customer, their lockers, locker orders, customer again…'); await k.wait(1000); await k.move(paper, { x: 0, y: Y + 1.75, z: .55 }, 500);
      if (mode === 'max') { k.note('The counter counts first: 8 levels deep, but the limit is 5.'); await k.wait(900); warn('Too deep, refused'); await k.shake(paper, 500); await k.hop(paper, { x: -1.5, y: Y + 1.5, z: 1.7 }, .7, 500); k.note('Slip handed back. The database opens nothing.', 'good'); return; }
      paper.position.z = 1; paper.visible = false; let i = 0, L = 0, W = 7, base = 0;
      for (let lv = 1, n = 3; lv < 5; lv++, n *= 3) {
        const job = []; for (let j = 0; j < n; j++, i++) { if (i - base >= W * W) { base += W * W; W--; L++; } const q = i - base; fromShelf(i, j % 3, j % 4); job.push(hop(i, [(q % W - (W - 1) / 2) * .36, Y + 1.06 + L * .35, .15 + ((q / W | 0) - (W - 1) / 2) * .36], .8, 480, j / n * 500)); }
        warn(`Level ${lv}: ${n} more`); k.note(lv > 2 ? `Level ${lv}: each one pulls in three more!` : 'The counter just follows the slip…', lv > 2 ? 'bad' : ''); if (lv > 2) shelf.forEach(s => k.state(s, 'hot')); await Promise.all(job); take = i; trip = 1; stats();
      }
      k.shake(desk, 700, .05); k.note('Only four levels and the database has fetched 120 items. Four levels to go!', 'bad');
    });
    const setMode = m => { mode = m; desk.visible = cook.visible = m !== 'rest'; dl.text(m === 'max' ? 'Max 5 levels' : 'Order counter').show(m !== 'rest'); k.run(async () => reset()); };
    setMode('rest');

    return {
      fit: { center: [-.05, 1.35, .1], box: [11.2, 3.3, 4.6], az: .06, pol: 1.08, tall: { box: [11.2, 3.2, 3.8], az: .04, pol: 1.05 } },
      stats: [['trip', 'Trips'], ['take', 'Fields fetched'], ['waste', 'Unused']],
      controls: [
        { type: 'seg', id: 'mode', options: [['rest', 'Fixed doors'], ['gql', 'Order slip'], ['max', 'With limit']], value: 'rest' },
        { type: 'btn', id: 'ph', label: 'Phone', main: true },
        { type: 'btn', id: 'tv', label: 'Big screen' },
        { type: 'btn', id: 'deep', label: 'Deep nesting' },
      ],
      hello: 'The phone needs just 3 fields. Press “Phone” to see what it has to carry back.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ rest: 'One door per cabinet, each handing out a full tray of 4.', gql: 'One shared counter. Write down only the fields you need.', max: 'The counter counts depth before fetching. Press “Deep nesting”.' }[v]); }
        if (id === 'ph' || id === 'tv') ask(id);
        if (id === 'deep') { if (mode === 'rest') k.note('Fixed doors can\'t nest. Pick “Order slip” and press again.'); else deep(); }
      },
    };
  },
};
