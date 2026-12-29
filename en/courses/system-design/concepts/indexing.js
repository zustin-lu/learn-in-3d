// MẪU CHUẨN cho mọi file khái niệm: nội dung ngắn + một mô hình 3D bấm được.
const COLORS = ['#ff6b57', '#ffcf33', '#2bd9a2', '#86c8ff', '#9a7bff', '#ff9dbb', '#ff9838'];
const fmt = n => n >= 1e6 ? (n / 1e6).toLocaleString('en') + ' million' : Math.round(n).toLocaleString('en');

export default {
  real: 'Library',
  map: [['A book', 'A row of data'], ['Card catalog', 'Index'], ['Walking every shelf', 'Full table scan'], ['Shelf number on the card', 'Pointer to the row']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'A library has thousands of books, and checking every shelf takes all day. So there\'s a card catalog sorted by name. Find the card, read the shelf number, walk straight there.',
  kid: ['You still have to search the cards, so why is it faster?',
    ['Because cards are in order. Open the middle and you know which half to search.', '“Like looking up a word in the dictionary!”'],
    ['Because the index is a B-tree, it costs only O(log n), no full table scan.', '“Who\'s Bee-tree?” Correct, but Na doesn\'t see why it\'s fast. Tell how you flip through a dictionary.'],
    ['Because the card cabinet is light wood and slides much faster than shelves.', '“So make shelves of light wood?” No. It\'s fast because the cards are in order.']],
  gaps: [
    ['What happens when new books arrive?', 'You write new cards and slot them in the right place, so shelving is a bit slower.', 'Pick “With index”, then press “Add new book”.'],
    ['Is it better to make lots of card cabinets?', 'No. Each new book needs a card in every one. Only make them for searches you use.'],
    ['Cards are sorted by name, but what if you only remember the cover color?', 'Those cards are useless, so it\'s back to the shelves. Searching by color needs a color catalog.', 'Pick “No index”, then press “Find book”.'],
  ],
  when: ['Columns often in WHERE, JOIN, ORDER BY', 'Big tables that are read more than written', 'A slow query where EXPLAIN shows a full table scan'],
  cost: ['Every write must update the indexes too', 'Takes extra disk and RAM', 'A column with few values (male/female) makes an index nearly useless'],
  numbers: [['Scanning 1 million rows', '1 million checks'], ['Searching a B-tree', '3–4 reads']],
  say: 'This query filters a 10 million row table by email, so I index the email column. Reads drop from seconds to milliseconds, at the cost of slightly slower writes.',
  deep: [
    ['B-tree or hash index?', 'A B-tree also handles ranges (>, <, BETWEEN) and sorting. A hash only finds exact matches. Default to B-tree.'],
    ['How is a multi-column index ordered?', 'Exact-match columns first, range or sort columns after. An (a, b) index usually won\'t help a query on b alone, unless a has very few values (skip scan).'],
    ['There\'s an index, so why is it still slow?', 'The query wraps the column in a function, uses LIKE starting with %, or returns so many rows that the database scans instead.'],
  ],
  quiz: [
    { q: 'A log table gets 50,000 rows per second and is rarely read. Should you add 6 indexes?', a: ['No, every write gets slower', 'Yes, every write gets faster', 'Yes, the table is very big'], ok: 0, why: 'Indexes help reads but slow writes. For tables written a lot and read little, keep indexes minimal.' },
    { q: 'Index (city, age). Which query uses it best?', a: ['WHERE age > 20 AND age < 30', "WHERE city = 'Hue' AND age > 20", 'ORDER BY age, city'], ok: 1, why: 'Multi-column indexes are used left to right, so filtering city then age fits best.' },
    { q: 'With no index, how does the database find 1 email among 1 million rows?', a: ['It guesses the row\'s position', 'It errors about a missing index', 'It reads the whole table in order'], ok: 2, why: 'That\'s a full table scan, like walking past every shelf.' },
  ],

  demo(k) {
    const { G, C } = k, ROWS = 3, PER = 24, N = ROWS * PER * 2, target = 101;
    k.platform(11.6, 6.2, '#e9d3ae', .14);
    // Hai kệ sách
    const at = [];
    for (let s = 0; s < 2; s++) {
      const x0 = -2.55 + s * 4.5, parts = [[G.box(4.2, 2.9, .1, .03), C.woodDark, x0, 1.55, -1.72], [G.box(.12, 2.95, .72, .03), C.wood, x0 - 2.1, 1.55, -1.4], [G.box(.12, 2.95, .72, .03), C.wood, x0 + 2.1, 1.55, -1.4]];
      for (let r = 0; r <= ROWS; r++) parts.push([G.box(4.3, .1, .74, .03), C.wood, x0, .2 + r * .92, -1.4]);
      k.build(parts);
      const sg = k.sign(s ? 'Shelf 2' : 'Shelf 1', 1.5, .34, { bg: C.navy, fg: '#fff' }); sg.position.set(x0, 3.22, -1.3);
      for (let r = ROWS - 1; r >= 0; r--) for (let i = 0; i < PER; i++) at.push([x0 - 1.93 + i * .168, .26 + r * .92, -1.3]);
    }
    const books = k.many(G.box(.14, .66, .46, .02), N);
    at.forEach((p, i) => books.set(i, p[0], p[1] + .33, p[2]).color(i, COLORS[(i * 5 + (i >> 3)) % 7]));
    // Tủ thẻ mục lục
    const cab = [[G.box(1.5, 1.5, .8, .06), C.wood, 4.35, .9, 1.1]];
    for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) cab.push([G.box(.42, .28, .05, .02), '#fff1cf', 3.88 + x * .47, .42 + y * .34, 1.52], [G.sph(.03, 8), C.dark, 3.88 + x * .47, .42 + y * .34, 1.56]);
    const cabinet = k.build(cab), drawer = k.build([[G.box(.42, .28, .6, .02), '#ffcf33', 0, 0, 0], [G.sph(.04, 8), C.dark, 0, 0, .32]]);
    drawer.position.set(4.35, 1.1, 1.24);
    const cabL = k.explain(cabinet, 'Card catalog', () => mode === 'scan' ? 'none yet, so you walk every shelf.' : 'each card says which shelf a book is on, filed in order.', { x: 4.35, y: 1.75, z: 1.1 });
    const lib = k.person('#2f63f0', { hair: '#6b4a3a' }), home = [-4.6, .14, 1.6];
    const ray = k.mesh(G.box(.2, .8, .56, .04), '#fff', { emissive: '#ffcf33', glow: 1.6, opacity: .55 }); ray.visible = false;
    const book = k.mesh(G.box(.14, .66, .46, .02), '#ff4a36', { emissive: '#ff4a36', glow: .3 }); book.visible = false;
    const card = k.sign('Shelf 2\nslot 101', .9, .5, { bg: '#fff6df', fg: C.navy }); card.visible = false;
    const say = k.label(lib, 'Find “Systems”', { y: 1.5 });

    let mode = 'scan', rows = 1e6;
    const cost = () => mode === 'scan' ? rows : Math.max(3, Math.ceil(Math.log(rows) / Math.log(200)) + 1);
    const show = () => { k.stat('n', fmt(cost()), mode === 'scan' ? 'bad' : 'good'); k.stat('ms', mode === 'scan' ? fmt(Math.max(1, rows / 1000)) + ' ms' : '< 1 ms', mode === 'scan' ? 'bad' : 'good'); };
    const reset = () => {
      lib.position.set(...home); lib.rotation.y = 0; drawer.position.z = 1.24; ray.visible = card.visible = book.visible = false;
      const p = at[target]; books.set(target, p[0], p[1] + .33, p[2]); say.text('Find “Systems”'); k.stat('seen', 0);
    };
    const walk = (x, z, ms) => { const p = lib.position; lib.rotation.y = Math.atan2(x - p.x, z - p.z); return k.move(lib, { x, z }, ms); };
    const grab = async () => {
      const p = at[target]; books.hide(target); book.visible = true; book.position.set(p[0], p[1] + .33, p[2]); book.rotation.set(0, 0, 0);
      await k.hop(book, { x: lib.position.x, y: 1.75, z: lib.position.z + .1 }, .5, 700); lib.rotation.y = 0; say.text('Found it!'); k.puff([lib.position.x, 1.9, lib.position.z], { color: [C.yellow, C.mint], n: 14 });
    };
    const find = () => k.run(async () => {
      reset(); show();
      if (mode === 'scan') {
        k.note('No catalog: check every book, starting at the first shelf.');
        await walk(-4.5, -.4, 700); lib.rotation.y = Math.PI; ray.visible = true; say.text('Is it this one?');
        await k.tween(5200, t => {
          const i = Math.min(target, Math.floor(t * (target + 1))), p = at[i];
          ray.position.set(p[0], p[1] + .33, p[2]); lib.position.x += (p[0] - lib.position.x) * .12; k.stat('seen', i + 1);
        }, k.ease.lin);
        ray.visible = false; await grab();
        k.note(`Found after checking ${target + 1} books. In a table of ${fmt(rows)} rows, you'd check nearly all ${fmt(rows)}.`, 'bad');
      } else {
        k.note('With a catalog: open the right drawer, read the card, walk to the shelf.');
        await walk(4.35, 2.35, 900); lib.rotation.y = Math.PI; await k.move(drawer, { z: 1.62 }, 300); k.stat('seen', 1);
        card.visible = true; card.position.set(4.35, 1.4, 1.75); await k.move(card, { y: 2.6 }, 450, k.ease.back); k.stat('seen', 2); await k.wait(650);
        const p = at[target]; card.visible = false; say.text('Shelf 2, slot 101'); k.move(drawer, { z: 1.24 }, 300);
        await walk(p[0], -.4, 900); lib.rotation.y = Math.PI; ray.visible = true; ray.position.set(p[0], p[1] + .33, p[2]); k.stat('seen', 3); await k.wait(300); ray.visible = false; await grab();
        k.note(`Just 3 looks. A table 100 times bigger adds only 1 more.`, 'good');
      }
    });
    const add = () => k.run(async () => {
      reset(); say.text('New book in!'); k.note('Adding a book: it goes on the shelf…');
      const p = at[target]; books.hide(target); book.visible = true; book.position.set(home[0], 1.8, home[2]);
      await k.hop(book, { x: p[0], y: p[1] + .33, z: p[2] }, 1.4, 1000); books.set(target, p[0], p[1] + .33, p[2]); book.visible = false;
      if (mode === 'index') { k.note('…and a catalog card gets written. One write is now two jobs.', 'bad'); await k.move(drawer, { z: 1.62 }, 300); card.visible = true; card.position.set(home[0], 1.8, home[2]); await k.hop(card, { x: 4.35, y: 1.3, z: 1.7 }, 1.6, 1100); card.visible = false; await k.move(drawer, { z: 1.24 }, 300); k.note('An index makes reads fast, but every write takes one more step.'); } else k.note('With no index, a write is one quick step.', 'good');
    });
    const setMode = m => { mode = m; k.state(cabinet, m === 'scan' ? 'ghost' : null); drawer.visible = m !== 'scan'; cabL.text(m === 'scan' ? 'No catalog yet' : 'Card catalog'); k.run(async () => { reset(); show(); }); };
    setMode('scan');

    return {
      fit: { center: [0, 1.5, 0], box: [11.6, 3.6, 6], az: .28, pol: 1.12, tall: { box: [10.6, 3.4, 4], az: .12, pol: 1.05 } },
      stats: [['seen', 'Looks'], ['n', 'In a real table'], ['ms', 'Estimate']],
      controls: [
        { type: 'seg', id: 'mode', options: [['scan', 'No index'], ['index', 'With index']], value: 'scan' },
        { type: 'btn', id: 'find', label: 'Find book', main: true },
        { type: 'btn', id: 'add', label: 'Add new book' },
        { type: 'range', id: 'rows', label: 'Rows', min: 3, max: 8, step: 1, value: 6, format: v => fmt(10 ** v) },
      ],
      hello: 'Press “Find book”, then turn on the index and search again.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'index' ? 'The catalog\'s ready. Search again and count the looks.' : 'No catalog, so you check book by book.'); } if (id === 'find') find(); if (id === 'add') add(); if (id === 'rows') { rows = 10 ** v; show(); } },
      tick(dt, t) { lib.children[0].position.y = Math.abs(Math.sin(t * 2)) * .02; },
    };
  },
};
