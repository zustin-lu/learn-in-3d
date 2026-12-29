// Bảng kẻ ô (SQL) đứng cạnh các thùng tài liệu (NoSQL); mỗi nút chạy cùng một việc ở cả hai bên.
export default {
  real: 'Ledger and cardboard boxes',
  map: [['A grid with column headings', 'SQL, fixed schema'], ['A string linking two tables', 'Foreign key and JOIN'], ['A box, any sheet goes in', 'NoSQL (document)'], ['Add a box in another room', 'Splitting across many machines']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'In a ledger every row has all the columns, so adding up is easy. In boxes, sheets can say anything and you add boxes when full, but to total you must open them all.',
  kid: ['So which one is better?',
    ['Depends on the job. To get money right, use the ledger. To write a huge amount, use boxes.', '“Like shoes and sandals, pick by where you go!”'],
    ['It depends. SQL is strong at ACID and JOINs, NoSQL is schemaless and scales far more easily.', '“What\'s skee-ma?” Correct, but Na still can\'t choose. Say which job suits which.'],
    ['The box is always better: it\'s newer, so it does everything faster than a ledger.', '“So why do banks still use ledgers?” Ledgers keep money safer. Newer doesn\'t mean better suited.']],
  gaps: [
    ['What if you suddenly want to record cup size?', 'The ledger needs a new column for every row. In boxes, new sheets just add it.', 'Press “Add size column”.'],
    ['What if you want this month\'s total sales?', 'The ledger sums one column. With boxes you open them all and combine.', 'Press “Total sales”.'],
    ['What if there\'s ten times more paper?', 'With boxes, buy more boxes. The ledger needs a bigger book, or a painful split.', 'Press “10x load”.'],
  ],
  when: ['SQL: money, orders, data with many relationships', 'NoSQL: huge write volume, always accessed by key', 'NoSQL: each record has a different shape'],
  cost: ['SQL: harder to split across machines', 'NoSQL: weak JOINs, so data gets copied', 'NoSQL: you must know your queries ahead'],
  numbers: [['Default choice', 'SQL'], ['Familiar SQL', 'PostgreSQL'], ['Familiar NoSQL', 'MongoDB']],
  say: 'Orders and payments need transactions and clear relationships, so I pick PostgreSQL. View history is written heavily and always read by user, so it goes in a key-value store like DynamoDB.',
  deep: [
    ['What kinds of NoSQL are there?', 'Key-value (Redis, DynamoDB), document (MongoDB), wide-column (Cassandra), graph (Neo4j). Pick by how you read data, not by trends.'],
    ['Can SQL scale?', 'Yes: indexes, cache, replicas, then sharding. Most products never outgrow one well-tuned PostgreSQL.'],
    ['What if NoSQL lacks JOINs and transactions?', 'For JOINs, copy data into one document (denormalize), at the cost of updating many places. MongoDB and DynamoDB have transactions, but limited or pricier than SQL.'],
  ],
  quiz: [
    { q: 'A system moving money between accounts. What\'s the main store?', a: ['A key-value store with no transactions', 'A relational database with transactions', 'JSON files in object storage'], ok: 1, why: 'Taking from one and adding to another must both succeed. SQL transactions exist for that.' },
    { q: 'Sensors write 300,000 times a second, always read by device ID and time. What fits?', a: ['Wide-column like Cassandra', 'One SQL table with ten JOINs', 'A spreadsheet shared by the team'], ok: 0, why: 'Heavy writes, fixed reads by key, no JOINs: exactly what wide-column is good at.' },
    { q: 'New product, and you don\'t know yet what you\'ll query. What\'s a safe start?', a: ['Use four kinds of NoSQL at once', 'Write your own database to fit', 'PostgreSQL, with a JSON column for flexibility'], ok: 2, why: 'SQL answers questions you haven\'t thought of yet, and a JSON column covers free-form data.' },
  ],

  demo(k) {
    const { G, C } = k, ROW = 5, TX = -3.1, BZ = -1.3, CW = .92, X0 = TX - 1.5, YT = 2.62;
    k.platform(12.4, 5.4, '#e9d3ae', .14);
    // Bảng đơn hàng (đứng) và bảng khách (đứng thấp hơn phía trước)
    const cx = c => X0 + c * CW, ry = r => YT - .46 - r * .42;
    const panel = k.build([[G.box(4.9, 2.85, .12, .05), C.white, TX + .35, 1.68, BZ - .1], [G.box(4.98, .1, .5, .03), C.steel, TX + .35, .2, BZ - .1]]);
    const heads = ['ID', 'customer', 'item', 'size'].map((t, c) => { const s = k.sign(t, .84, .32, { bg: C.blue, fg: '#fff' }); s.position.set(cx(c), YT + .06, BZ + .02); return s; });
    const cells = k.many(G.box(.84, .33, .1, .03), ROW * 4), HUE = [C.orange, C.mint, C.orange, C.purple, C.mint];
    const cell = (r, c, s = 1) => cells.set(r * 4 + c, cx(c), ry(r), BZ + .02, s);
    for (let r = 0; r < ROW; r++) for (let c = 0; c < 4; c++) { cell(r, c, c < 3 ? 1 : 0); cells.color(r * 4 + c, c === 1 ? HUE[r] : c === 3 ? C.yellow : '#bcd6ee'); }
    const small = k.build([[G.box(1.5, 1.35, .12, .05), C.white, TX + 2.55, .92, .95], [G.box(1.56, .1, .45, .03), C.steel, TX + 2.55, .2, .95], [G.box(1.34, .26, .08, .03), C.blue, TX + 2.55, 1.42, 1], ...[C.orange, C.mint, C.purple].map((c, i) => [G.box(1.3, .24, .09, .03), c, TX + 2.55, 1.12 - i * .3, 1])]);
    const wires = [0, 1, 3].map((r, i) => { const m = k.pipe(k.path([[cx(1), ry(r), BZ + .1], [TX + 1.2, 1.9 - i * .3, 0], [TX + 1.95, 1.12 - i * .3, 1.02]], { tension: .5 }), { color: HUE[r], r: .035 }); m.visible = false; return m; });
    // Thùng tài liệu
    const CR = [[1.75, -1.55], [3.3, -1.55], [4.85, -1.55], [1.95, .85], [3.5, .85], [5.05, .85]], DOC = ['ID, peach tea', 'ID, matcha, ice', 'ID, peach tea', 'ID, topping', 'ID, note', 'ID, size L'], CC = [C.orange, C.mint, C.orange, C.purple, C.mint, C.yellow];
    const crates = CR.map(([x, z], i) => {
      const g = k.build([[G.box(1.05, .08, .85, .02), C.woodDark, 0, .04, 0], [G.box(1.05, .62, .08, .02), C.wood, 0, .35, .39], [G.box(1.05, .62, .08, .02), C.wood, 0, .35, -.39], [G.box(.08, .62, .85, .02), C.wood, .49, .35, 0], [G.box(.08, .62, .85, .02), C.wood, -.49, .35, 0], [G.box(.4, .1, .03, .01), '#fff6df', 0, .4, .44]]);
      const papers = k.build([-.2, -.04, .12, .24].map((z2, j) => [G.box(.74 - j * .06, .8 + ((i + j) % 3) * .1, .025, .008), j === 3 ? CC[i] : ['#ffffff', '#fff6df', '#f1eee4'][(i + j) % 3], (j - 1.5) * .05, .5, z2, { rz: ((i * 3 + j * 5) % 5 - 2) * .05 }]));
      g.add(papers); g.papers = papers; const s = k.sign('{ ' + DOC[i] + ' }', 1.3, .27, { bg: C.navy, fg: '#fff' }); g.add(s); s.position.set(0, .18, .47); g.position.set(x, .14, z); return g;
    });
    const sqlL = k.explain(panel, 'SQL', 'every row has the same columns, joined to other tables by keys.', { x: TX + .35, y: 3.4, z: BZ }), noL = k.explain(crates[1], 'NoSQL', 'each document carries all it needs, and no two look alike.', { y: 1.7 });
    k.explain(small, 'Customers', 'its own table. Orders keep only the customer ID, not the name again.', { x: TX + 2.55, y: 1.85, z: 1 });
    const extra = crates.slice(0, 3).map((_, i) => { const g = k.build([[G.box(1.05, .7, .85, .05), C.wood, 0, .35, 0], [G.box(.2, .72, .87, .02), '#fff6df', 0, .35, 0]]); g.position.set(CR[i][0], .85, CR[i][1]); g.visible = false; return g; });
    const scan = k.mesh(G.box(3, .4, .14, .04), '#fff', { emissive: C.yellow, glow: 1.4, opacity: .4 }); scan.visible = false;

    const reset = () => {
      for (let r = 0; r < ROW; r++) cell(r, 3, 0); heads[3].visible = scan.visible = false; wires.forEach(w => { w.visible = false; }); crates[5].visible = false; extra.forEach(g => { g.visible = false; });
      crates.forEach((g, i) => { g.position.set(CR[i][0], .14, CR[i][1]); g.papers.position.y = 0; }); panel.scale.setScalar(1); k.state(panel, null); k.stat('sql', '–'); k.stat('no', '–'); sqlL.cls(''); noL.cls('');
    };
    const field = () => k.run(async () => {
      reset(); k.note('The boss wants new orders to include “size”.'); await k.wait(700);
      k.note('SQL: add a column for the whole table. NoSQL: only new sheets get size.');
      const g = crates[5]; g.visible = true; g.position.y = 2.6; const drop = k.move(g, { y: .14 }, 650, k.ease.bounce).then(() => { k.puff(g, { n: 12 }); k.stat('no', '1 document', 'good'); });
      heads[3].visible = true; heads[3].scale.setScalar(.01); await k.move(heads[3], { s: 1 }, 350, k.ease.back);
      for (let r = 0; r < ROW; r++) { await k.tween(260, t => cell(r, 3, Math.max(.01, t)), k.ease.back); k.stat('sql', 'whole table changes', 'bad'); }
      await drop; k.note('SQL runs ALTER TABLE, the whole table gets the column, old rows stay empty. In NoSQL, only new documents have size.');
    });
    const report = () => k.run(async () => {
      reset(); k.note('How much has each customer bought?'); await k.wait(700); let n = 0;
      const no = (async () => { for (let i = 0; i < 5; i++) { await k.move(crates[i].papers, { y: .5 }, 260, k.ease.back); k.stat('no', `open ${i + 1} boxes`, 'bad'); await k.move(crates[i].papers, { y: 0 }, 200); } })();
      for (const w of wires) { w.visible = true; k.stat('sql', '1 JOIN query', 'good'); await k.wait(280); }
      scan.visible = true; await k.tween(900, t => { n = Math.min(ROW - 1, Math.floor(t * ROW)); scan.position.set(TX - .35 - .23, ry(n), BZ + .06); }, k.ease.lin); scan.visible = false; await no;
      k.note('SQL joins two tables in one query. NoSQL can total too, but must open every box and combine.');
    });
    const grow = () => k.run(async () => {
      reset(); k.note('Data and writes grow 10x…'); await k.wait(600);
      const no = Promise.all(extra.map(async (g, i) => { await k.wait(i * 260); g.visible = true; g.position.y = 3; await k.move(g, { y: .86 }, 520, k.ease.bounce); k.puff([CR[i][0], 1, CR[i][1]], { n: 8 }); })).then(() => k.stat('no', 'more machines', 'good'));
      await k.move(panel, { s: 1.07 }, 900); k.state(panel, 'hot'); sqlL.cls('hot'); k.stat('sql', 'bigger machine', 'bad'); await k.shake(panel, 700, .05); await no;
      k.note('NoSQL just stacks more boxes. SQL usually moves to a bigger machine, since splitting is harder.');
    });
    k.run(async () => reset());

    return {
      fit: { center: [.1, 1.6, -.2], box: [12, 3.7, 4.6], az: .16, pol: 1.12, tall: { box: [11.9, 3.6, 3.6], az: .06, pol: 1.08 } },
      stats: [['sql', 'SQL'], ['no', 'NoSQL']],
      controls: [{ type: 'btn', id: 'field', label: 'Add size column', main: true }, { type: 'btn', id: 'report', label: 'Total sales' }, { type: 'btn', id: 'grow', label: '10x load' }],
      hello: 'Same job, two ways to store data. Press each button and compare.',
      on(id) { if (id === 'field') field(); if (id === 'report') report(); if (id === 'grow') grow(); },
    };
  },
};
