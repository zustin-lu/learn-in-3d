export default {
  real: 'The receipt room',
  map: [['Handing out stacks of 20', 'Page size (limit)'], ['Bookmark on the last sheet read', 'Cursor: marks the last record'], ['Counting again from the first sheet', 'OFFSET: walk past, then discard'], ['A new sheet lands on top', 'New records shift the pages']],
  plain: 'The room has heaps of paper. Haul it all at once and the cart breaks. So I hand you a small stack and clip a bow where you stopped. Next time I open right at the bow, with no counting from the start.',
  kid: ['Why don\'t you just remember how many you gave me and count on?',
    ['Because a new sheet on top throws the count off. A bow clipped to a sheet doesn\'t drift.', '“The bow goes wherever the paper goes!”'],
    ['Because offset drifts when new records arrive, while a cursor sticks to the last record.', '“Off-what?” Correct, but you\'ve lost her. Just mention the bow clipped to the paper.'],
    ['Because I often lose count. With a bow clipped on, I don\'t have to tire my head counting.', '“So someone good at counting needs no bow?” No. A correct count still drifts, since the pile just got a new sheet.']],
  gaps: [
    ['With the bow clipped, can we jump straight to stack 100?', 'No. You flip through one stack after another. To see something far off, ask by date instead.'],
    ['What if the sheet with the bow gets pulled out?', 'The bow notes that sheet\'s number, so we still know to read on from the next one.', 'Pick “Bookmark”, press “Get receipts”, then “Pull a sheet”, then get more.'],
    ['What if a customer demands a thousand sheets at once?', 'I set a maximum per stack. Ask for more and you still only get that many.', 'Pick “Give all”, then press “Get receipts” and watch the cart.'],
  ],
  when: ['Long, growing lists: receipts, logs', 'Endless-scroll screens, or partners pulling data', 'Lists where items are constantly added or removed'],
  cost: ['No jumping to page 50, and total pages are hard to get', 'Needs a fixed order and an index matching it', 'Change the filter or sort and you start over'],
  numbers: [['One stack', '20 sheets'], ['Common max per stack', '100 sheets'], ['Counting from start, stack 250', 'flips 5,000 sheets']],
  say: 'Long lists always come in pages with a maximum size. I use a cursor: fetch rows after the last row\'s (created date, id) pair, which is indexed, so every page is equally fast and new rows don\'t cause repeats. The cost: you can\'t jump pages. For a small admin table, offset is still fine.',
  deep: [
    ['There\'s an index, so why is a large offset still slow?', 'OFFSET 100000 means the database still walks past 100,000 entries and throws them away. The index only saves re-sorting. The bookmark method (keyset) uses a comparison, so it jumps straight there, and the cost is roughly just the page size.'],
    ['What should a cursor contain, and should it be hidden?', 'The sort column values, plus a unique column like id to break ties on time. Pack it into an opaque string so you can change the insides later without breaking anyone. A cursor isn\'t a permit: check permissions on every call, and still validate its contents.'],
    ['With a cursor, can rows still repeat or go missing?', 'Yes, if the sort column changes: sort by updated_at and a row can move to another page. Two rows written together but saved out of order can also be missed. If it must be exact, re-read a short stretch back and dedupe by id.'],
  ],
  quiz: [
    { q: 'A partner pulls 2 million receipts. Deeper pages get slower, then time out. What\'s the most common cause?', a: ['OFFSET walks past every earlier row', 'Later pages hold more rows than earlier ones', 'The connection weakens from downloading so long'], ok: 0, why: 'Page 50,000 at 20 rows walks past nearly 1 million rows and discards them. Page size stays the same, so the load per page does too, and a connection doesn\'t slow down with page numbers.' },
    { q: 'Sorted by created date, many sheets share the same second. What if the cursor holds only the date?', a: ['No problem, the database remembers the sheet order', 'A bit slower, but still every sheet', 'Sheets may be missed or repeated at page edges'], ok: 2, why: 'Sheets with the same time get split at a page edge: “less than” misses some, “less than or equal” repeats some. The database promises no order among equal rows. Add id to the ordering and the cursor and it\'s fixed.' },
    { q: 'An admin page lists 300 locker rows, and staff often jump straight to page 7. What do you pick?', a: ['Cursor, since it\'s always faster', 'Offset: small table, page jumps needed', 'Return all 300 rows with every detail'], ok: 1, why: 'On a small table, counting from the start costs little, and you can jump pages. A cursor can\'t jump to page 7. Returning everything works today, but lockers keep growing with no cap.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, D = .086, X0 = -4.5, N = 100, P = 20, MAX = 108, TZ = -.5, CY = Y + .34, CART = [2.55, 1.75];
    k.platform(11.2, 6, '#e6dabf', Y);
    // Vách ngăn kéo phía sau: phần còn lại của kho
    const wall = [[G.box(10.2, 2.7, .7, .06), C.woodDark, 0, 1.35, 0]];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) wall.push([G.box(1.32, .66, .08, .03), C.wood, -4.2 + c * 1.4, .5 + r * .78, .36], [G.box(.4, .1, .05, .02), C.paper, -4.2 + c * 1.4, .52 + r * .78, .41]);
    const shelf = k.build(wall); shelf.position.set(0, Y, -2.3);
    [['5,000 receipts', 4.6, 0, C.navy, C.white], ['Newest', 1.9, -4.1, C.orange, C.navy], ['Older', 1.9, 4.1, C.wood, C.navy]].forEach(([t, w, x, bg, fg]) => { const s = k.sign(t, w, .58, { bg, fg }); shelf.add(s); s.position.set(x, 3.04, .2); });
    // Khay đang mở: 100 tờ mới nhất, xếp từ trái sang phải
    const tray = k.build([[G.box(9.7, .3, 1.15, .05), C.blue, 0, .15, 0], [G.box(9.7, .5, .06, .02), C.blue, 0, .25, .58], [G.box(.1, .75, 1.15, .03), C.navy, -4.83, .37, 0], [G.box(.1, .75, 1.15, .03), C.navy, 4.83, .37, 0]]); tray.position.set(0, Y, TZ);
    const cards = k.many(new THREE.BoxGeometry(.055, .85, .92).translate(0, .42, 0), MAX, { color: C.paper });
    // Thủ kho đứng sau khay
    const step = k.build([[G.box(9.7, .4, .5, .04), C.steel, 0, .2, 0]]); step.position.set(0, Y, -1.55);
    const man = k.person(C.mint, { hat: 'cap', hatColor: C.blue }), MX = X0 - .1; man.position.set(MX, Y + .4, -1.45);
    // Vạch đếm (offset) hoặc kẹp sách (cursor)
    const flag = k.build([[G.box(.07, 1.75, .07, .02), C.navy, 0, .87, 0]]), tag = k.sign('', 1.6, .56); flag.add(tag); tag.position.set(.84, 1.66, .02);
    // Tờ phiếu xin và xe đẩy của kế toán
    const ask = k.group(k.build([[G.box(2.9, 1.3, .08, .06), C.woodDark, 0, .85, -.05], [G.box(.12, .5, .4, .03), C.woodDark, -1, .2, -.1], [G.box(.12, .5, .4, .03), C.woodDark, 1, .2, -.1]])); ask.position.set(-3.2, Y, 1.75); ask.rotation.x = -.12;
    const want = k.sign('', 2.7, 1.12, { bg: C.paper }); ask.add(want); want.position.set(0, .85, .01);
    const cart = k.build(() => { const p = [[G.box(1.9, .12, 1.2, .04), C.yellow, 0, .36, 0], [G.box(.08, 1.1, .08, .02), C.steel, .95, .85, .5], [G.box(.08, 1.1, .08, .02), C.steel, .95, .85, -.5], [G.box(.1, .1, 1.1, .03), C.navy, .95, 1.4, 0]]; for (const x of [-.65, .65]) for (const z of [-.5, .5]) p.push([G.cyl(.17, .17, .1, 18), C.dark, x, .17, z, { rx: Math.PI / 2 }]); return p; }); cart.position.set(CART[0], Y, CART[1]);
    const acc = k.person(C.purple, { hair: '#5a3a2a' }); acc.position.set(CART[0] + 1.75, Y, CART[1]); acc.rotation.y = -Math.PI / 2 + .5;
    const stack = [[G.box(.95, .2, .66, .02), C.paper, 0, .1, 0], [G.box(.16, .21, .67, .01), C.mint, 0, .1, 0]], xap = k.many(stack, 5), fly = k.build(stack); fly.visible = false;
    const HEAP = 150, heap = k.many(new THREE.BoxGeometry(.6, .05, .44), HEAP), spot = Array.from({ length: HEAP }, (_, i) => { const h = i / HEAP, r = (1 - h) * 1.05 + .08, a = i * 2.4; return [CART[0] + Math.cos(a) * r * (.35 + (i * 37 % 65) / 100), Y + .45 + h * 2.1 * (.75 + (i * 53 % 25) / 100), CART[1] + Math.sin(a) * r * .75 * (.35 + (i * 37 % 65) / 100), i * 1.7]; });
    for (let i = 0; i < HEAP; i++) heap.color(i, [C.paper, C.white, '#e8dcc0'][i % 3]);

    let mode = 'all', ml, ord, spare, page, cur, top1, miss, scan; // ord: các tờ theo thứ tự; cur: số của tờ đang kẹp
    const vi = n => n.toLocaleString('en'), X = i => X0 + i * D, tint = c => c.dup ? C.red : c.got ? C.mint : c.fresh ? C.orange : c.id % 2 ? C.paper : '#e9dcc0';
    const put = (i, dx = 0, dy = 0, s = 1, ry = 0) => cards.set(ord[i].k, X(i) + dx, CY + dy, TZ, s, ry);
    const startAt = () => mode === 'cur' ? (cur == null ? 0 : ord.findIndex(c => c.id < cur)) : page * P;
    const place = () => {
      const on = mode !== 'all' && page > 0; cards.at.forEach((_, i) => cards.hide(i)); ord.forEach((c, i) => { put(i); cards.color(c.k, tint(c)); }); fly.visible = false; ml?.show(true).text('Clerk'); hot.show(false);
      for (let i = 0; i < 5; i++) xap.set(i, CART[0] - .2, Y + .42 + i * .21, CART[1], i < page ? 1 : 0, (i % 2 - .5) * .16); for (let i = 0; i < HEAP; i++) heap.hide(i);
      flag.visible = on; if (on) { flag.position.set(X(startAt()) - D / 2, Y + .3, TZ + .72); tag.set(mode === 'cur' ? 'after ' + vi(cur) : `count ${page * P}`, mode === 'cur' ? C.yellow : C.gray, C.navy); }
      k.state(cart, null); cart.position.set(CART[0], Y, CART[1]); man.position.set(MX, Y + .4, -1.45);
      want.set(mode === 'all' ? 'Give me\neverything' : mode === 'cur' ? (cur == null ? 'Give me the\nfirst 20' : `20 sheets
after no. ${vi(cur)}`) : `Skip ${page * P},
take 20`);
    };
    const stats = () => { k.stat('scan', scan ? vi(scan) : '…', scan > 60 ? 'bad' : scan ? 'good' : ''); k.stat('miss', miss, miss ? 'bad' : ''); };
    const fresh = () => { ord = Array.from({ length: N }, (_, i) => ({ k: i, id: 5000 - i })); spare = Array.from({ length: MAX - N }, (_, i) => N + i); page = miss = scan = 0; cur = null; top1 = 5000; };
    const hot = k.label([0, 0, 0], '', { tone: 'hot' }).show(false);
    const bump = async (list, txt) => { hot.target = [X(list[0]), CY + 1.95, TZ]; hot.text(txt).show(true); ml.show(false); await k.tween(450, t => list.forEach(i => put(i, 0, .85 * t, 1 + .3 * t, -1.45 * t)), k.ease.back); k.stage.shadowFrames = 2; await k.wait(700); };

    const dump = async () => {
      fresh(); place(); stats(); k.note('The accountant asks for all 5,000 sheets at once.'); const last = new Int8Array(HEAP);
      await k.tween(2600, t => {
        for (let i = 0; i < N; i++) if (t * N > i) cards.hide(ord[i].k);
        for (let i = 0; i < HEAP; i++) { const q = Math.min(1, Math.max(0, (t * 1.25 - i / HEAP) * 4)); if (q <= 0 || last[i]) continue; const [x, y, z, r] = spot[i], a = X0 + (i / HEAP) * 9; heap.set(i, a + (x - a) * q, y + Math.sin(q * Math.PI) * 1.3 + (1 - q) * .8, TZ + (z - TZ) * q, 1, r * q); if (q === 1) last[i] = 1; }
      }, k.ease.lin);
      scan = 5000; stats(); k.state(cart, 'hot'); hot.target = [CART[0], Y + 3.05, CART[1]]; hot.text('Stuck!').show(true); k.puff([CART[0], .5, CART[1] + .6], { color: [C.steel, C.white], n: 16, g: -.5, up: .7, size: .15, life: 1.3, grow: true });
      k.note('The cart is stuck. The database strains, the line jams, the phone freezes.', 'bad'); await k.shake(cart, 900, .05); await k.wait(500); k.note('And the accountant only views one screen, about 20 sheets.', 'bad');
    };
    const take = async () => {
      if (page >= 5 || startAt() < 0 || startAt() >= ord.length) fresh();
      place(); const s = startAt(), n = page + 1, xs = X(s);
      if (mode === 'off' && s) {
        k.note(`Stack ${n}: count from the first sheet again, past ${s} sheets before taking any.`); let c0 = 0;
        await k.tween(300 + s * 24, t => { const c = Math.min(s, t * s | 0); for (let i = Math.max(0, c0 - 3); i < Math.min(s, c + 1); i++) put(i, 0, i > c - 3 && t < 1 ? .3 : 0); c0 = c; ml.text('count ' + c); k.stat('scan', c, c > 60 ? 'bad' : ''); man.position.x = MX + (xs - MX) * t; }, k.ease.lin);
      } else { k.note(s ? `Stack ${n}: go straight to the bookmark, no counting.` : 'Stack 1: take the first 20 sheets.'); await k.move(man, { x: xs + .1 }, 500); }
      const got = ord.slice(s, s + P), dup = got.filter(c => c.got), skip = ord.slice(0, s).filter(c => !c.got && !c.fresh && !c.dup);
      scan = mode === 'off' ? s + got.length : got.length; page = n; cur = got[got.length - 1].id; miss += dup.length + skip.length; [...dup, ...skip].forEach(c => { c.dup = 1; }); got.forEach(c => { c.got = 1; }); stats();
      ml.text('Clerk'); got.forEach(c => cards.color(c.k, tint(c))); await k.tween(320, t => { for (let i = 0; i < got.length; i++) put(s + i, 0, .32 * Math.sin(t * Math.PI)); });
      const at = [...dup, ...skip].map(c => ord.indexOf(c));
      fly.visible = true; fly.position.set(xs + P * D / 2, CY + .95, TZ); await k.hop(fly, { x: CART[0] - .2, y: Y + .42 + (n - 1) * .21, z: CART[1] }, 1.1, 750); fly.visible = false;
      place(); man.position.x = xs + .1;
      if (at.length) { const w = dup.length ? `${dup.length} repeated` : `${skip.length} missed`; k.note(dup.length ? 'The pile got pushed back, so handed-out sheets are handed out again.' : 'The pile moved up, so a sheet got skipped and nobody noticed.', 'bad'); await bump(at, w); return; }
      if (mode === 'off') k.note(n < 3 ? `Stack ${n} done after flipping ${scan} sheets. Get a few more.` : `Flipped ${scan} sheets to take 20. By stack 250 that's 5,000.`, n < 3 ? '' : 'bad');
      else k.note(n < 2 ? 'Bookmark on the last sheet handed out. Get more and see.' : `Stack ${n} still flips just 20 sheets. Stack 250 will too.`, n < 2 ? '' : 'good');
    };
    const insert = () => k.run(async () => {
      if (!spare.length) fresh(); const c = { k: spare.shift(), id: ++top1, fresh: 1 }; ord.unshift(c); place(); cards.color(c.k, C.orange); const f0 = X(startAt()) - D / 2;
      k.note(`New receipt no. ${vi(c.id)} lands on top of the pile.`); if (mode === 'cur' && page) flag.position.x = f0 - D;
      await k.tween(700, t => { put(0, 0, (1 - t) * 1.7, 1 + (1 - t) * .5, -1.45 * (1 - t)); const q = Math.min(1, t * 1.6); for (let i = 1; i < ord.length; i++) put(i, -D * (1 - q)); if (mode === 'cur' && page) flag.position.x = f0 - D * (1 - q); }); k.puff([X0, CY + .9, TZ], { color: C.orange, n: 8 });
      k.note(mode === 'all' ? 'The pile grows thicker every day.' : !page ? 'Get one stack first, then add a new sheet to see the difference.' : mode === 'off' ? 'Every sheet moved down a spot, but the count line stayed. Get more.' : 'The clip holds its sheet, so it moved down too. Get more.');
    });
    const pull = () => k.run(async () => {
      const s = Math.max(0, startAt()), i = Math.max(0, s - 1); if (ord.length < P * 2) fresh(); place(); const c = ord[i], fx = X(s) - D / 2;
      k.note(`A customer asks to delete, so sheet ${vi(c.id)} leaves the pile.`); cards.color(c.k, C.orange); ord.splice(i, 1); spare.push(c.k); const x = X(i);
      await k.tween(600, t => cards.set(c.k, x, CY + t * 1.5, TZ, 1 + t * .4, -1.45 * t)); k.puff([x, CY + 1.9, TZ], { color: C.paper, n: 8 }); cards.hide(c.k);
      await k.tween(400, t => { for (let j = i; j < ord.length; j++) put(j, D * (1 - t)); if (mode === 'cur' && page) flag.position.x = fx - D * t; });
      k.note(mode === 'all' || !page ? 'Get one stack first, then pull a sheet to see the difference.' : mode === 'off' ? 'Every sheet moved up a spot, but the count line stayed. Get more.' : 'The clip notes the sheet number, so it knows where to go on.');
    });
    k.explain(ask, 'Request slip', () => ({ all: 'asks for everything at once, with no limit.', off: 'only says how many sheets to skip, so the database must count again.', cur: 'says exactly which sheet to read on from.' })[mode], { y: -.12, z: .5 });
    k.explain(cart, 'Cart', 'can only carry so much: network and phone memory are limited.', { y: -.12, z: .75 });
    k.explain(tray, 'Open tray', 'the 100 newest sheets. Green means handed out, paper color means not yet.', { y: -.1, z: .8, x: -.1 });
    ml = k.explain(man, 'Clerk', () => mode === 'off' ? 'remembers nothing, so counts from the first sheet every time.' : 'goes to find the sheets named on the request slip.', { y: 1.3 });
    k.tap(flag, () => k.note(mode === 'cur' ? 'Bookmark: sticks to one sheet and goes wherever it goes.' : 'Count line: just a number, with no idea which sheet it points at.')); k.tap(shelf, () => k.note('Drawers in the back: nearly 5,000 older sheets.'));
    const again = () => k.run(async () => { fresh(); place(); stats(); });
    again();

    return {
      fit: { center: [0, 1.35, .1], box: [10.8, 3.5, 5], az: .08, pol: 1.02, tall: { box: [10.6, 3.6, 4.4], az: .04, pol: 1 } },
      stats: [['scan', 'Flipped'], ['miss', 'Dupes or gaps']],
      controls: [
        { type: 'seg', id: 'mode', options: [['all', 'Give all'], ['off', 'Count from start'], ['cur', 'Bookmark']], value: 'all' },
        { type: 'btn', id: 'go', label: 'Get receipts', main: true },
        { type: 'btn', id: 'new', label: 'Add a new sheet' },
        { type: 'btn', id: 'del', label: 'Pull a sheet' },
      ],
      hello: 'Month end, and the accountant wants the receipts. Press “Get receipts”.',
      on(id, v) {
        if (id === 'mode') { mode = v; again(); k.note({ all: 'You get as much as you ask for, with no limit.', off: '20 sheets at a time. The database only takes a “skip how many” number.', cur: '20 sheets at a time. A bookmark on the last sheet handed out.' }[v]); }
        if (id === 'go') k.run(mode === 'all' ? dump : take); if (id === 'new') insert(); if (id === 'del') pull();
      },
      tick(dt, t) { acc.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
