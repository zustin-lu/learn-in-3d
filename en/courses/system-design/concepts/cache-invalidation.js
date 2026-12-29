// Bảng giá trước quán (cache) và sổ giá ở quầy thu ngân (database).
export default {
  real: 'A shop\'s price sign',
  map: [['Price sign out front', 'Cache'], ['Price book at the counter', 'Database'], ['When to wipe the sign', 'TTL (time to live)'], ['Everyone rushes in to ask', 'Cache stampede']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The shop writes its price on a sign out front for everyone to see. If you change the price book and forget the sign, everyone sees the old price. So change the book, wipe the sign.',
  kid: ['What if you just wiped the sign and everyone rushes in to ask?',
    ['Let one kid go in, ask and write it on the sign. The others wait and read the sign.', '“So the shop only has to answer once!”'],
    ['Use a single-flight lock so one request fetches and the rest wait on the cache.', '“Flight? Like flying?” Right idea, but all jargon. Tell a story about one kid asking for the whole group.'],
    ['Let everyone go in and ask at once. The more people ask, the sooner it gets done.', '“Ask the same question a hundred times?” That\'s exactly what crashes the shop.']],
  gaps: [
    ['What if you forget to wipe the sign at all?', 'Customers see the old price forever. So add an expiry time, and the sign wipes itself.', 'Compare “Leave it” and “With TTL”, pressing “Change price” each time.'],
    ['Why not wipe the sign nonstop, to be safe?', 'Then everyone has to go ask at the price book, and the sign is useless.'],
    ['What if a hundred signs expire at once?', 'A hundred people run in together. So give each sign a slightly different expiry.', 'Compare “Expire” and “Expire + lock” to see the rush.'],
  ],
  when: ['Cached data can get changed', 'A very hot key that many requests ask for at once', 'Keys loaded together also expire together'],
  cost: ['A short TTL stays fresh but misses more', 'Delete on write means covering every place that writes', 'With a lock, latecomers have to wait a bit'],
  numbers: [['Common TTL', '~1–10 minutes'], ['Expiry jitter', '±10–20%'], ['DB trips with a lock', '1']],
  say: 'On a write, I update the database, delete the cache key and still set a TTL as a safety net. For a hot key, one request fetches while others wait or use the old copy, so the database isn\'t swamped.',
  deep: [
    ['Why delete the cache instead of writing the new price?', 'Two close writes can reach the cache in the wrong order and leave the old price. Delete, and the next read reloads from the database. A small gap remains when reads and writes overlap, so keep a TTL too.'],
    ['What if many keys expire at once?', 'Add random time (jitter) to the TTL so expiries spread out. Refresh very hot keys early, before they expire.'],
    ['What if people keep asking for a key that doesn\'t exist?', 'That\'s cache penetration. Cache the “not found” result with a short TTL, or block it up front with a bloom filter.'],
  ],
  quiz: [
    { q: 'An admin changes a price, but customers see the old one for 10 minutes. What\'s the cleanest fix?', a: ['Add more RAM to Redis so it updates faster', 'Delete the price key when writing to the database', 'Drop the cache and read the database on every page'], ok: 1, why: 'Deleting on write makes the next read get the new value. The TTL is just a safety net.' },
    { q: 'At midnight, 10,000 keys expire together and the database crashes. What should you do?', a: ['Let every key live forever with no expiry', 'Set the TTL to 0 so nothing can expire', 'Add some random time to each key\'s TTL'], ok: 2, why: 'Jitter spreads out the expiry times, so the database doesn\'t take them all in one second.' },
    { q: 'A very hot key just expired and 5,000 requests arrive at once. What keeps the database safe?', a: ['One request locks and fetches, the rest wait', 'Send all 5,000 to the database to be fair', 'Restart the cache to clear the waiting line'], ok: 0, why: 'Only one trip goes to the database. The others use that fresh result, or the old copy for now.' },
  ],

  demo(k) {
    const { G, C } = k, N = 14, OLD = '$3', NEW = '$4', DX = 3.3;
    k.platform(12.4, 6.2, '#e9d3ae', .14);
    // Bảng giá đứng trước cửa
    const board = k.build([[G.box(2.3, 1.7, .1, .05), C.woodDark, 0, 1.55, 0], [G.box(2.1, 1.5, .06, .03), '#23403a', 0, 1.55, .04], [G.box(.1, 1.9, .1, .03), C.wood, -.95, .85, -.12, { rx: .1 }], [G.box(.1, 1.9, .1, .03), C.wood, .95, .85, -.12, { rx: .1 }], [G.box(.5, .07, .16, .02), C.wood, .6, .78, .12]]);
    board.position.set(-2.9, .1, -1.1); board.rotation.y = .16;
    const face = k.sign('', 1.9, 1.1, { bg: 'none', fg: '#fff' }), ttlBar = k.mesh(G.box(1.9, .1, .04, .02), C.yellow, { emissive: C.yellow, glow: .4 });
    board.add(face, ttlBar); face.position.set(0, 1.62, .09); ttlBar.position.set(0, .95, .09); ttlBar.visible = false;
    // Quầy thu ngân và cuốn sổ giá
    const desk = k.build([[G.box(2, 1, 1, .06), C.white, DX, .62, -.9], [G.box(2.2, .1, 1.2, .04), C.blue, DX, 1.15, -.9], [G.box(.5, .06, .62, .02), C.red, DX - .28, 1.24, -.75, { rx: .1 }], [G.box(.5, .06, .62, .02), C.red, DX + .24, 1.24, -.75, { rx: .1 }], [G.box(.46, .05, .56, .01), C.paper, DX - .26, 1.28, -.74, { rx: .1 }], [G.box(.46, .05, .56, .01), C.paper, DX + .22, 1.28, -.74, { rx: .1 }]]);
    const cashier = k.person('#ff6b57', { hair: '#5a3a2a' }); cashier.position.set(DX, .14, -1.9);
    const price = k.sign(OLD, .9, .42, { bg: C.yellow, fg: C.navy }); price.position.set(DX + .62, 1.7, -.6);
    // Khách
    const crowd = k.crowd(N), seat = Array.from({ length: N }, (_, i) => [-4.9 + (i % 7) * .72 + (i > 6 ? .3 : 0), .85 + (i / 7 | 0) * .8]);
    const near = Array.from({ length: N }, (_, i) => { const a = .25 + (i % 7) / 6 * 2.6, r = 1.45 + (i / 7 | 0) * .62; return [DX + Math.cos(a) * r, -.75 + Math.sin(a) * r]; });
    const at = seat.map(p => [...p]);
    const put = (i, x, z, ry) => { at[i][0] = x; at[i][1] = z; crowd.set(i, x, z, ry, .92, .14); };
    const home = () => seat.forEach((p, i) => put(i, p[0], p[1], Math.PI + .1));
    const go = (i, x, z, ms, delay = 0) => { const a = at[i][0], b = at[i][1], ry = Math.atan2(x - a, z - b); return k.tween(ms, t => put(i, a + (x - a) * t, b + (z - b) * t, ry), k.ease.io, delay); };
    const slip = k.mesh(G.box(.5, .02, .34, .008), C.paper); slip.visible = false;
    const bl = k.explain(board, 'Price sign (cache)', () => mode === 'off' ? 'written once and left there, nobody erases it.' : mode === 'ttl' ? 'wipes itself after a few seconds, then gets rewritten.' : 'wiped as soon as the book changes.', { x: 0, y: 2.65 });
    const dl = k.explain(desk, 'Price book (database)', 'always right, but only one person can answer.', { x: DX, y: 2.45, z: -1.2 });

    let mode = 'off', shown = OLD, real = OLD, db = 0;
    const paint = v => { shown = v; face.set(v ? 'Peach tea\n' + v : 'empty', 'none', !v ? '#8fb3a8' : v === real ? '#ffffff' : '#ff8f80'); k.stat('board', v || 'empty', !v ? 'warn' : v === real ? 'good' : 'bad'); };
    const reset = () => { k.state(desk, null); desk.position.x = 0; real = OLD; db = 0; price.set(real); home(); slip.visible = false; ttlBar.visible = mode === 'ttl'; ttlBar.scale.x = 1; paint(OLD); k.stat('real', real); k.stat('db', 0); dl.cls(''); };
    const ask = c => { db += c; k.stat('db', db, db > 3 ? 'bad' : ''); };
    const carry = async i => { slip.visible = true; const a = at[i][0], b = at[i][1], ry = Math.atan2(-2.2 - a, .1 - b); await k.tween(900, t => { put(i, a + (-2.2 - a) * t, b + (.1 - b) * t, ry); slip.position.set(at[i][0], 1.35, at[i][1]); }); slip.visible = false; paint(real); k.puff([-2.8, 1.7, -.6], { color: C.mint, n: 12 }); await go(i, ...seat[i], 420); put(i, ...seat[i], Math.PI + .1); };
    const fetchOne = async () => { await go(3, DX - .2, .35, 900); ask(1); await k.wait(300); await carry(3); };

    const change = () => k.run(async () => {
      reset(); k.note('The owner edits the book: $3 becomes $4…'); await k.shake(cashier, 500, .05); real = NEW; price.set(real); k.stat('real', real); k.puff([DX, 1.6, -.7], { color: C.yellow, n: 10 }); paint(OLD); await k.wait(500);
      if (mode === 'off') { await k.wait(500); k.note('The sign still says $3. Customers pay the old price forever and nobody knows.', 'bad'); await k.shake(board, 600, .05); return; }
      if (mode === 'ttl') { k.note('The sign stays wrong until it expires…', 'bad'); await k.tween(3600, t => { ttlBar.scale.x = Math.max(.001, 1 - t); k.stat('board', `${OLD}, ${Math.max(1, Math.ceil((1 - t) * 4))}s left`, 'bad'); }, k.ease.lin); paint(''); k.note('Expired: the sign clears itself, and the next customer checks the book.'); await fetchOne(); ttlBar.scale.x = 1; k.note('TTL: wrong only for a short while, then right again.', 'good'); return; }
      k.note('Book updated, so wipe the sign right away.'); paint(''); k.puff([-2.8, 1.7, -.6], { n: 12 }); await k.wait(500); await fetchOne(); k.note('Delete on write: almost nobody sees the old price.', 'good');
    });
    const expire = lock => k.run(async () => {
      reset(); paint(''); ttlBar.visible = false; await k.wait(350);
      if (lock) { k.note('One person takes the lock and asks, while everyone waits.'); await fetchOne(); k.note(`Customers: ${N}, database trips: just 1.`, 'good'); return; }
      k.note(`The sign just went blank, and ${N} customers rush in to ask!`, 'bad');
      await Promise.all(near.map((p, i) => go(i, p[0], p[1], 700, i * 35).then(() => { ask(1); put(i, p[0], p[1], Math.atan2(DX - p[0], -.9 - p[1])); })));
      k.state(desk, 'hot'); dl.cls('hot'); k.puff([DX, 1.5, -.7], { color: ['#ffffff', '#ffb3a8'], n: 18, up: 2.2, g: -.6, life: 1.4, grow: true }); await k.shake(desk, 900, .07);
      k.note('Cache stampede: the database has to answer the same question 14 times.', 'bad');
    });
    k.run(async () => reset());

    return {
      fit: { center: [-.1, 1.35, .1], box: [12, 3.5, 5.8], az: .22, pol: 1.02, tall: { box: [11.4, 3.3, 4.6], az: .1, pol: .98 } },
      stats: [['board', 'Sign shows'], ['real', 'Real price'], ['db', 'DB queries']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Leave it'], ['ttl', 'With TTL'], ['del', 'Delete on write']], value: 'off' },
        { type: 'btn', id: 'price', label: 'Change price', main: true },
        { type: 'btn', id: 'burst', label: 'Expire' },
        { type: 'btn', id: 'lock', label: 'Expire + lock' },
      ],
      hello: 'Press “Change price” and see if the sign out front changes too.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ off: 'Change the price, forget the sign: it keeps showing the old one.', ttl: 'The sign clears after a while, so old prices don\'t live forever.', del: 'Book updated, so wipe the sign right away.' }[v]); } if (id === 'price') change(); if (id === 'burst') expire(false); if (id === 'lock') expire(true); },
    };
  },
};
