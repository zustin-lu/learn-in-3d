// Inverted index: bảng từ → số trang. Tìm nhiều từ là lấy giao của các danh sách.
const WORDS = ['tea', 'milk', 'cake', 'coffee', 'ice'];
const LIST = { 'tea': [3, 12, 17, 29, 34], 'milk': [8, 12, 22, 29, 37], 'cake': [5, 17, 26, 34], 'coffee': [1, 8, 19, 33], 'ice': [12, 19, 25, 33] };
const Q = [['tea', 'milk'], ['coffee', 'ice'], ['cake', 'tea']], N = 40;
const fmt = n => n >= 1e9 ? '1 billion' : n >= 1e6 ? n / 1e6 + ' million' : n.toLocaleString('en');

export default {
  real: 'A thick book',
  map: [['Each page of the book', 'Document'], ['The index at the back', 'Inverted index'], ['Word → page numbers', 'Posting list'], ['Best pages go first', 'Ranking (BM25)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'In a thousand-page book, reading every page to find “tea” takes ages. So the back has a list: “tea: pages 4, 19, 52”. Open it and you know at once.',
  kid: ['But writing that list takes ages too?',
    ['It does, but only once. After that, a thousand searches are all fast.', '“Tired once, happy a thousand times!”'],
    ['Right, indexing costs work at write time but makes queries extremely fast.', '“What\'s in-dexing?” Correct, but the benefit is unclear. Say write once, used by a thousand.'],
    ['Not long, the list just appears on the paper, nobody has to write anything.', '“Magic paper?” No. A machine has to read the whole book once to write the list.']],
  gaps: [
    ['If you edit a page, is the list still right?', 'The list must be updated too. Until it is, results are slightly stale.', 'Press “Edit a page”.'],
    ['What about searching “milk tea”, two words?', 'Look up each word, then keep the pages that have both.', 'Pick “With index”, then press “Search keyword”.'],
    ['A hundred pages match. Which one do you read first?', 'Pages that mention it a lot, with a word rare elsewhere, go on top.'],
  ],
  when: ['Searching text in names, descriptions, posts', 'You need typo tolerance, suggestions, filters by group', "LIKE '%keyword%' starts scanning the whole table"],
  cost: ['One more system to run and keep in sync', 'New data shows up about a second late', 'Extra disk and RAM for the word list'],
  numbers: [['New data is searchable after', '~1 second'], ['Time per search', '~10–100 ms']],
  say: 'I keep PostgreSQL as the source and push changes through a queue to Elasticsearch. Searches read the inverted index, and about a second of lag is fine.',
  deep: [
    ["Why is LIKE '%tea%' slow?", 'A leading % stops the B-tree from helping, so every row is read. LIKE that starts with text (tea%) can still use the index.'],
    ['How do you sync the database and search?', 'Write to the database, then publish an event via outbox or CDC, and a consumer updates search. Don\'t write both in one request, they can drift.'],
    ['How are results ranked?', 'BM25: rare words score higher, and so do frequent ones in short texts. Then mix in sales, freshness and distance.'],
  ],
  quiz: [
    { q: 'Searching “milk tea” with an inverted index, what happens?', a: ['Read every document, then filter', 'Take two lists and find the overlap', 'Re-sort every document'], ok: 1, why: 'Each word already has a list of documents containing it. The overlap has both words.' },
    { q: 'Why not use Elasticsearch as the main store?', a: ['Because it stores text but not numbers', 'Because it\'s built for search, not transactions', 'Because it can\'t run on many machines'], ok: 1, why: 'Keep the database as the truth. If the index breaks, you can rebuild it from there.' },
    { q: 'A 5,000 product table, only search by name. Where do you start?', a: ['PostgreSQL\'s built-in full-text search', 'A 5-server Elasticsearch cluster to be safe', 'Write your own search engine'], ok: 0, why: 'For small data, built-in tools are enough. Add a system when you truly need it.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, at = [];
    k.platform(11.6, 6.6, '#e9d3ae', .14);
    // 40 trang sách dựng thành 4 hàng
    const line = (y, w, x = 0) => [G.plane(w, .035), '#c3cdc6', x, y, .027];
    const pages = k.many(() => [[G.box(.46, .62, .05, .02), '#ffffff', 0, .31, 0], [G.plane(.3, .05), '#6b7a72', 0, .52, .027], line(.42, .34), line(.35, .34), line(.28, .34), line(.21, .24, -.05), line(.14, .3, -.02)], N, { name: 'page' });
    for (let r = 0; r < 4; r++) { k.build([[G.box(5.9, .14 + r * .42, .56, .04), r % 2 ? '#c98f58' : C.wood, 0, (.14 + r * .42) / 2, 0]]).position.set(-2.5, Y, .85 - r * .58); for (let c = 0; c < 10; c++) at.push([-5.08 + c * .573, Y + .14 + r * .42, .85 - r * .58]); }
    at.forEach((p, i) => pages.set(i, ...p));
    const anchor = k.group(); anchor.position.set(-2.5, 0, 0); k.explain(anchor, `${N} book pages`, 'each page is a document: a product, a post.', { y: 3, z: -.9 });
    // Bảng tra từ
    const board = k.build([[G.box(3.9, 3, .14, .06), C.navy, 0, 1.75, 0], [G.box(4.06, .12, .3, .04), C.wood, 0, .22, .04], [G.box(4.06, .12, .2, .04), C.wood, 0, 3.28, 0], [G.box(.12, 3.1, .2, .04), C.wood, -2, 1.75, 0], [G.box(.12, 3.1, .2, .04), C.wood, 2, 1.75, 0], [G.box(.14, .3, .7, .04), C.woodDark, -1.6, .15, 0], [G.box(.14, .3, .7, .04), C.woodDark, 1.6, .15, 0]]);
    board.position.set(3.45, Y, -.7); board.rotation.y = -.12;
    const rows = WORDS.map((w, i) => { const a = k.sign(w, 1.05, .44, { bg: C.yellow }), b = k.sign(LIST[w].join('  '), 2.45, .44, { bg: '#fff6df', size: .24 }); a.position.set(-1.3, 2.86 - i * .55, .09); b.position.set(.56, 2.86 - i * .55, .09); board.add(a, b); return [a, b]; });
    const boardL = k.explain(board, 'Word index', () => idx ? 'written ahead: which words are on which pages.' : 'none yet. To search, you flip page by page.', { y: 3.65 });
    const seeker = k.person(C.blue, { hair: '#7a4b2a' }), home = [-.2, Y, 1.7]; const say = k.label(seeker, '', { y: -.1, z: 1.05, tone: 'yel' });
    const cam = k.mesh(G.box(.56, .74, .14, .04), '#fff', { emissive: '#e8b95a', glow: 1.5, opacity: .45 }); cam.visible = false;
    const nums = Array.from({ length: 2 }, () => { const s = k.sign('0', .5, .4, { bg: C.mint }); s.visible = false; return s; });

    let idx = false, qi = 0, docs = 1e6;
    const cost = () => { k.stat('big', idx ? '~20 ms' : docs >= 1e9 ? '~many hours' : `~${fmt(Math.max(.1, docs / 1e5))} s`, idx ? 'good' : 'bad'); };
    const reset = () => { seeker.position.set(...home); seeker.rotation.y = Math.PI; cam.visible = false; nums.forEach(n => { n.visible = false; }); at.forEach((p, i) => pages.set(i, ...p).color(i, '#ffffff')); rows.forEach(([a, b], i) => { a.set(WORDS[i]); b.set(LIST[WORDS[i]].join('  ')); }); k.state(board, idx ? null : 'ghost'); rows.flat().forEach(s => { s.visible = idx; }); boardL.text(idx ? 'Word index' : 'No index yet'); say.text(`Find “${Q[qi].join(' ')}”`).cls('yel'); k.stat('read', 0); k.stat('hit', '–'); cost(); };
    const lift = p => { pages.set(p - 1, at[p - 1][0], at[p - 1][1] + .3, at[p - 1][2], 1.25).color(p - 1, C.mint); k.puff([at[p - 1][0], at[p - 1][1] + .8, at[p - 1][2]], { n: 8, color: [C.mint, C.yellow] }); };
    const find = () => k.run(async () => {
      reset(); const [a, b] = Q[qi], both = LIST[a].filter(x => LIST[b].includes(x));
      if (!idx) {
        k.note('No index: flip each page, read every word.'); cam.visible = true; let last = -1;
        await k.tween(5200, t => { const i = Math.min(N - 1, Math.floor(t * N)); if (i === last) return; for (let j = last + 1; j <= i; j++) if (both.includes(j + 1)) lift(j + 1); else pages.color(j, '#d9c9a8'); last = i; cam.position.set(at[i][0], at[i][1] + .32, at[i][2] + .02); k.stat('read', i + 1); }, k.ease.lin);
        cam.visible = false; k.stat('read', N, 'bad'); k.stat('hit', 'page ' + both.join(', '), 'good'); say.text('My eyes hurt'); k.note(`You read all ${N} pages to be sure. At ${fmt(docs)} pages, the user is long gone.`, 'bad'); return;
      }
      k.note(`Checking the index: where is “${a}”, and where is “${b}”?`); seeker.rotation.y = 2.2; await k.move(seeker, { x: .9, z: 1.7 }, 700); seeker.rotation.y = Math.PI - .9;
      for (const w of [a, b]) { const r = rows[WORDS.indexOf(w)]; r[0].set(w, C.mint); await k.wait(260); r[1].set(LIST[w].map(x => both.includes(x) ? `[${x}]` : x).join('  '), '#c9f7e6'); await k.wait(500); }
      k.note(`Take the overlap of the two lists: page ${both.join(' and ')}.`); await k.wait(500);
      await Promise.all(both.map(async (p, i) => { const s = nums[i]; s.set(p); s.visible = true; s.position.set(3.2 + i * .6, 2.4, -.2); await k.hop(s, { x: at[p - 1][0], y: at[p - 1][1] + 1.25, z: at[p - 1][2] + .1 }, 1, 900, i * 120); lift(p); }));
      k.stat('read', both.length, 'good'); k.stat('hit', 'page ' + both.join(', '), 'good'); say.text('Instant!').cls('good'); k.note('Not one extra page opened. The index was written when the books came in.', 'good');
    });
    const add = () => k.run(async () => {
      reset(); say.text('New page'); const p = N; k.note(`Page ${p} was just edited and now has the word “cake”.`); pages.color(p - 1, C.yellow); k.puff([at[p - 1][0], at[p - 1][1] + .8, at[p - 1][2]], { color: C.yellow }); await k.wait(700);
      if (!idx) { k.note('With no index, writing is all there is. The pain is at search time.'); return; }
      const s = nums[0]; s.set(p, C.yellow); s.visible = true; s.position.set(at[p - 1][0], at[p - 1][1] + 1, at[p - 1][2] + .1); k.note('Split the page into words, then add the page number to each word\'s line.');
      await k.hop(s, { x: 4.2, y: 1.95, z: -.35 }, 1.4, 1100); s.visible = false; rows[2][1].set([...LIST['cake'], p].join('  '), C.yellow); k.stat('hit', 'add page ' + p); k.note('Writes are slower and new text shows up a beat late. In return, search is very fast.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.5, .1], box: [11.2, 3.9, 5.6], az: .1, pol: 1.08, tall: { box: [10.9, 4, 5], az: 0, pol: .98 } },
      stats: [['read', 'Pages opened'], ['hit', 'Found'], ['big', 'At real size']],
      controls: [
        { type: 'seg', id: 'mode', options: [['scan', 'Read it all'], ['idx', 'With index']], value: 'scan' },
        { type: 'btn', id: 'go', label: 'Search keyword', main: true },
        { type: 'btn', id: 'add', label: 'Edit a page' },
        { type: 'range', id: 'n', label: 'Store has', min: 5, max: 9, value: 6, format: v => fmt(10 ** v) + ' pages' },
      ],
      hello: 'Press “Search keyword”, then turn on the index and search again.',
      on(id, v) { if (id === 'mode') { idx = v === 'idx'; k.run(async () => reset()); k.note(idx ? 'The index lists which word is on which page. Search again.' : 'Nothing prepared, so it reads as it goes.'); } if (id === 'n') { docs = 10 ** v; cost(); } if (id === 'go') { find(); qi = (qi + 1) % Q.length; } if (id === 'add') add(); },
      tick(dt, t) { seeker.children[0].position.y = Math.abs(Math.sin(t * 2)) * .02; },
    };
  },
};
