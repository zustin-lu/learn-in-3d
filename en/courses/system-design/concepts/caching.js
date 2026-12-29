// Quầy đồ uống: món hay hỏi để sẵn trên quầy (cache), còn lại phải chạy xuống kho (database).
const ITEMS = [['Peach tea', '#ff9d4d'], ['Milk tea', '#e8bd8f'], ['Matcha', '#14b883'], ['Strawberry', '#ff6b8f'], ['Coffee', '#80502f'], ['Blueberry', '#a58bef']];
const ASK = [0, 1, 0, 2, 0, 1, 3, 0, 1, 4, 0, 5, 1, 0, 2, 0, 1, 3];

export default {
  real: 'Drinks counter',
  map: [['Counter right in front', 'Cache (Redis, in RAM)'], ['Storeroom in the back', 'Database (on disk)'], ['Ready on the counter', 'Cache hit'], ['Trip to the storeroom', 'Cache miss']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The storeroom is far, and every drink means a run. So keep a few cups of the popular ones on the counter. If it\'s there, serve it right away. If not, run to the storeroom.',
  kid: ['Why not just put every drink on the counter?',
    ['Because the counter is small and space is pricey. A few popular drinks are enough to be fast.', '“Just peach tea, everyone orders peach tea!”'],
    ['Because RAM is limited, so we need LRU eviction to keep the hit rate as high as possible.', '“What kind of drink is L-R-U?” Correct, but to Na it sounds foreign. “Small counter” is enough.'],
    ['Because putting drinks on the counter makes the storeroom in back run much slower than before.', '“Shouldn\'t the storeroom get less tired?” Right, it gets a break. The real reason is the counter has no room.']],
  gaps: [
    ['What if it\'s not on the counter?', 'Run to the storeroom for it, then leave a cup on the counter for the next person.', 'Pick “With cache”, then press “6 in a row”.'],
    ['What if the counter is full and a new drink comes in?', 'Drop the one nobody has asked for in the longest time to make room.', 'Drag “Counter slots” down to 1, then press “6 in a row”.'],
    ['If the storeroom changes a recipe, what about the cups on the counter?', 'Those cups are now stale. Set a time to toss them, or toss them as soon as you change it.'],
  ],
  when: ['More reads than writes, the same items asked again', 'Costly results: home pages, leaderboards', 'Data that\'s a few seconds or minutes old is fine'],
  cost: ['Data in the cache may be out of date', 'RAM costs more than disk, so pick what\'s worth it', 'If the cache goes down, every request hits the database'],
  numbers: [['Reading from Redis', '~1 ms'], ['Heavy query on the database', '~10–100 ms'], ['Hit rate to aim for', '~90%']],
  say: 'Product pages are read about 100 times more than written, so I put Redis in front of the database, cache-aside, 5 minute TTL, LRU when full. I watch the hit rate, and below 80% I rethink the cache keys.',
  deep: [
    ['How does cache-aside work?', 'The app asks the cache first. On a miss, it reads the database, saves to the cache with a TTL and returns it. On a write: update the database first, then delete the cache key.'],
    ['When memory is full, which one goes?', 'LRU drops what hasn\'t been used the longest and suits most cases. LFU drops the least used, good when a few items stay hot. By default, Redis drops nothing and writes fail once it\'s full, so remember to turn one on.'],
    ['Write-through vs write-back?', 'Write-through writes the cache and database together: safe, but slower writes. Write-back writes the cache first and the database later: fast, but you lose data if the cache goes down.'],
  ],
  quiz: [
    { q: 'The cache answers only 15% of requests (hit rate). What should you suspect first?', a: ['Everyone asks something different, or the TTL is too short', 'The database is too weak and needs a few more servers', 'Redis is running slowly, so switch to another cache'], ok: 0, why: 'A cache only helps when the same thing is asked again before it expires. Check your keys, TTL and size.' },
    { q: 'Which data should NOT come from the cache when making a decision?', a: ['A user\'s profile picture', 'The balance when charging', 'The list of featured posts'], ok: 1, why: 'Charging money needs the exact number right then, so read it from the database in a transaction.' },
    { q: 'Redis is out of RAM and uses LRU. What happens to a new key?', a: ['The new key is rejected as full', 'The key created first is deleted', 'The key unread longest is deleted'], ok: 2, why: 'LRU means least recently used: it goes by last use, not creation time.' },
  ],

  demo(k) {
    const { G, C } = k, SX = [-3.35, -2.65, -1.95, -1.25], WX = 4.1;
    k.platform(13, 6, '#e9d3ae', .14);
    // Quầy và tủ kính
    const counter = k.build([[G.box(3.5, .86, 1, .06), C.white, -2.3, .57, .55], [G.box(3.7, .1, 1.16, .04), C.pink, -2.3, 1.03, .55], [G.box(3.3, .5, .05, .02), '#ffc2d4', -2.3, .56, 1.06]]);
    const caseG = k.build([[G.box(2.95, .72, .72, .05), '#d8ecff', -2.3, 1.44, .55, { f: 'glass' }], [G.box(3.02, .05, .78, .02), C.steel, -2.3, 1.82, .55, { f: 'metal' }], [G.box(3.02, .05, .78, .02), C.steel, -2.3, 1.1, .55, { f: 'metal' }],
      ...[-3, -2.3, -1.6].map(x => [G.box(.03, .68, .7, .01), C.steel, x, 1.44, .55, { f: 'metal' }])]);
    const tags = SX.map(x => { const s = k.sign('empty', .64, .2, { bg: C.navy, fg: '#fff' }); s.position.set(x, .92, 1.15); return s; });
    // Kho: ba tầng kệ đầy hàng
    const rack = [[G.box(3.4, .14, 2.2, .05), C.steel, WX, .2, -1.2], [G.box(3.4, 2.7, .1, .03), '#6b7f78', WX, 1.6, -2.2], [G.box(.12, 2.7, 1, .03), '#8a9c95', WX - 1.68, 1.6, -1.75], [G.box(.12, 2.7, 1, .03), '#8a9c95', WX + 1.68, 1.6, -1.75], [G.box(3.6, .12, 1.3, .04), C.blue, WX, 3, -1.7]];
    for (let r = 0; r < 3; r++) rack.push([G.box(3.3, .08, .9, .02), '#a3b3ac', WX, .48 + r * .84, -1.75]);
    const store = k.build(rack), stock = k.many([[G.cyl(.15, .11, .34, 14), '#fff', 0, .17, 0], [G.cyl(.165, .165, .04, 14), '#fff', 0, .36, 0]], 54, { name: 'cup' });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) for (let d = 0; d < 2; d++) stock.set(r * 18 + i * 2 + d, WX - 1.4 + i * .35, .52 + r * .84, -1.95 + d * .4).color(r * 18 + i * 2 + d, ITEMS[(i + r * 2) % 6][1]);
    const dash = []; for (let i = 0; i < 9; i++) dash.push([G.box(.3, .02, .09, .008), '#ffffff', -1.2 + i * .52, .155, -.62]); k.build(dash);
    // Đồ trên quầy + ly đang cầm
    const shelf = k.many([[G.cyl(.15, .11, .34, 14), '#fff', 0, .17, 0], [G.cyl(.165, .165, .04, 14), '#fff', 0, .36, 0]], 4, { name: 'cup' });
    const cup = k.mesh(G.cyl(.15, .11, .34, 14), '#fff'); cup.add(k.mesh(G.cyl(.165, .165, .04, 14), '#fff')); cup.children[0].position.y = .19; cup.visible = false;
    const staff = k.person('#ff6b8f', { hat: 'cap', hatColor: C.white }), home = [-2.3, -.45];
    const LINE = [[-4.7, .9], [-5.35, 1.35], [-5.75, 2], [-5.5, 2.65]], guests = [C.blue, C.mint, C.orange, C.purple].map(c => k.person(c));
    const say = k.label(guests[0], '', { y: 1.5 });
    k.explain(store, 'Storeroom', 'has every drink, but it\'s far. This is the database.', { x: WX, y: 3.35, z: -1.6 });
    const caseL = k.explain(caseG, 'Quick counter', () => on ? 'a few slots, grab and go. This is the cache in RAM.' : 'empty for now, so every drink means a storeroom trip.', { x: -1.05, y: 2.1, z: .5 });

    let on = false, cap = 3, slots = [], n = 0, hit = 0, db = 0, order = [...guests], left = 0, live = false;
    const stats = () => { k.stat('hit', n ? Math.round(hit / n * 100) + '%' : '–', !n ? '' : hit / n >= .5 ? 'good' : 'bad'); k.stat('db', db); };
    const draw = () => SX.forEach((x, i) => { const s = slots.find(q => q.at === i); if (s) shelf.set(i, x, 1.14, .55).color(i, ITEMS[s.id][1]); else shelf.hide(i); tags[i].set(i >= cap && on ? 'locked' : s ? ITEMS[s.id][0] : 'empty', i >= cap && on ? '#93a39d' : C.navy, '#fff'); });
    const place = () => { order.forEach((g, i) => { g.position.set(LINE[i][0], .14, LINE[i][1]); g.rotation.y = 1.5; }); staff.position.set(home[0], .14, home[1]); staff.rotation.y = -.9; cup.visible = false; say.show(false); };
    const run = (x, z, ms) => { const p = staff.position; staff.rotation.y = Math.atan2(x - p.x, z - p.z); return k.move(staff, { x, z }, ms); };
    const hold = () => { cup.position.set(staff.position.x + .25, 1.25, staff.position.z + .25); };
    const serve = async () => {
      const id = ASK[n % ASK.length], [name, color] = ITEMS[id], g = order[0]; n++;
      say.target = g; say.text('1 ' + name.toLowerCase()).show(true); cup.material.color.set(color); cup.children[0].material.color.set(color);
      await k.wait(260);
      const s = on && slots.find(q => q.id === id);
      if (s) {
        hit++; s.t = n; k.note(`Hit: ${name} is on the counter, served right away.`, 'good'); k.stat('ms', '~1 ms', 'good');
        await run(SX[s.at], -.25, 220); cup.visible = true; cup.position.set(SX[s.at], 1.35, .55);
      } else {
        db++; k.note(on ? `Miss: no ${name} on the counter, off to the storeroom.` : `No quick counter: ${name} means a storeroom trip too.`, 'bad'); k.stat('ms', '~80 ms', 'bad');
        await run(WX - 1, -.62, 950); await k.wait(180); cup.visible = true; hold();
        staff.rotation.y = -1.57; const a = staff.position.x, bx = on ? SX[1] : home[0];
        await k.tween(950, t => { staff.position.x = a + (bx - a) * t; staff.position.z = -.62 + .2 * t; hold(); });
        if (on) {
          let at = [0, 1, 2, 3].slice(0, cap).find(i => !slots.some(q => q.at === i));
          if (at == null) { const old = slots.reduce((m, q) => q.t < m.t ? q : m); at = old.at; slots = slots.filter(q => q !== old); k.note(`Counter full: drop ${ITEMS[old.id][0]}, not asked for the longest (LRU).`); k.puff([SX[at], 1.4, .55], { color: ITEMS[old.id][1], n: 12 }); }
          slots.push({ id, at, t: n }); draw(); await k.wait(380);
        }
      }
      stats(); draw();
      await k.hop(cup, { x: g.position.x + .3, y: 1.1, z: g.position.z }, .7, 420); say.text('Thank you!'); await k.wait(160);
      cup.visible = false; say.show(false); order.push(order.shift()); g.rotation.y = -2.6;
      k.move(g, { x: LINE[3][0] - .1, z: LINE[3][1] }, 420); await Promise.all(order.slice(0, 3).map((q, i) => k.move(q, { x: LINE[i][0], z: LINE[i][1] }, 360))); g.rotation.y = 1.5;
      if (staff.position.x !== home[0]) await run(home[0], home[1], 160); staff.rotation.y = -.9;
    };
    // Bấm lúc đang phục vụ thì khách xếp hàng chờ, không hủy khách đang dở
    const many = c => { left = Math.min(left + c, 6); if (live) return; live = true; k.run(async () => { let c = 0; place(); draw(); for (; left; c++) { left--; await serve(); } live = false; if (c > 1) k.note(on ? `Hit rate ${Math.round(hit / n * 100)}%: storeroom trips for only ${db} of ${n} orders.` : `Orders: ${n}, storeroom trips: ${n}, even though most asked for the same drinks.`, on ? 'good' : 'bad'); }); };
    const reset = () => k.run(async () => { live = false; left = 0; slots = []; n = hit = db = 0; place(); draw(); stats(); k.stat('ms', '–'); k.state(caseG, on ? null : 'ghost'); caseL.text(on ? 'Quick counter' : 'Empty counter'); });
    reset();

    return {
      fit: { center: [-.1, 1.45, 0], box: [12.6, 3.7, 5.6], az: .26, pol: 1.08, tall: { box: [12.2, 3.6, 4.4], az: .12, pol: 1.02 } },
      stats: [['ms', 'This time'], ['hit', 'Hit rate'], ['db', 'Storeroom trips']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'No cache'], ['on', 'With cache']], value: 'off' },
        { type: 'btn', id: 'one', label: 'Next customer', main: true },
        { type: 'btn', id: 'six', label: '6 in a row' },
        { type: 'range', id: 'cap', label: 'Counter slots', min: 1, max: 4, value: 3 },
      ],
      hello: 'Press “Next customer” a few times, then turn on the cache and try again.',
      on(id, v) { if (id === 'mode') { on = v === 'on'; reset(); k.note(on ? 'A quick counter now sits by the customer, still empty. Order something.' : 'No counter: every drink means a trip to the storeroom.'); } if (id === 'cap' && v !== cap) { cap = v; reset(); k.note(`Counter slots: ${v}. Counting starts over.`); } if (id === 'one') many(1); if (id === 'six') many(6); },
    };
  },
};
