// Kho hồ sơ: chở cả tủ về, lật từng tờ, hay bấm một nút đã có mục lục đỡ phía sau.
export default {
  real: 'The records room',
  map: [['Ready-made question buttons', 'Allowed parameter list'], ['The filing cabinet\'s index', 'Database index'], ['Copy only the boxes you need', 'Field selection (fields)'], ['Flipping every sheet in the room', 'Full table scan']],
  plain: 'You need a few yellow sheets from a big cabinet. Don\'t haul the whole cabinet to your room. You ask the keeper. The keeper checks the contents list, opens one drawer and hands you just those sheets.',
  kid: ['Why can\'t I ask you any kind of question?',
    ['Because some questions make me flip through the whole cabinet, and everyone else has to wait.', '“Oh, ask what\'s on the list and you find it fast!”'],
    ['Because with no index on a column the database scans the whole table, using up CPU and disk.', '“Scan like at a shop?” Correct, but all big names. Tell her about flipping every sheet in the cabinet.'],
    ['Because I only know a few questions by heart, so a different one leaves me lost.', '“So you just learn more?” It\'s not about memorizing. I can still answer odd questions, but I must flip through everything.']],
  gaps: [
    ['What if I take it all home and search myself?', 'You\'d still find them, but you\'d haul the whole cabinet, heavy and slow. Other people\'s papers come too.', 'Pick “Get all”, then press “Find overdue orders”.'],
    ['What if I want to ask something with no button?', 'I hand your slip back and show the buttons there are. If lots of people need it, we add a button and a lookup list for it.', 'Pick “Preset buttons”, then press “Ask an odd one”.'],
    ['Can\'t we make loads of buttons to be safe?', 'Each lookup list is one more place to write in whenever you file a paper. So only make buttons many people need.'],
  ],
  when: ['Long lists where each screen needs only part', 'An open partner API where you can\'t guess the questions', 'Customers on weak networks, where extra fields cost'],
  cost: ['Each index slows writes a bit and takes space', 'An opened filter is hard to remove, someone uses it', 'You can\'t index every filter combination, so choose'],
  numbers: [['Rows read, no index (example)', '5,000'], ['With index (example)', '~12'], ['Common max per page', '100']],
  say: 'Customers filter and sort only on fields I allow, common combinations are indexed, and each page has a cap. The server always adds “only your own orders”. An unknown field gets 400 with the usable list. No free-form queries, since one full table scan slows everyone down. The cost: new filters have to wait to be built.',
  deep: [
    ['Filter by status, then sort by date. How do you index it?', 'A composite index (status, created date, id): equality column first, sort column next, id to break ties. Date first still works but reads orders of other statuses too. Two separate indexes still leave filtering or sorting to do.'],
    ['The sort field name comes from the URL. What\'s the worry?', 'Column names can\'t be passed as query parameters, and gluing them in opens the door to SQL injection. Check an allow list that maps each name to a column you wrote. Also don\'t allow filtering on internal fields: just seeing whether results come back lets someone work out hidden values.'],
    ['There\'s an index but the list is still slow. What do you check first?', 'The query plan with EXPLAIN ANALYZE. If the filter matches most of the table, the database picks a scan, and rightly so. Other common causes: wrapping a column in a function, searching mid-text, or counting total rows every time. Drop the total or return an estimate.'],
  ],
  quiz: [
    { q: 'A screen shows just 12 overdue orders but takes 20 seconds, because the app downloads 5,000 and filters them itself. What do you fix first?', a: ['Compress the 5,000 so the app filters faster', 'Add an indexed overdue filter on the server', 'Save the 5,000 on the phone to open faster'], ok: 1, why: 'Filter where the data is and only 12 orders travel. Compression still reads and sends all 5,000. Saving on the phone is still slow the first time, goes stale, and puts every customer\'s orders on one phone.' },
    { q: 'A partner mistypes a filter name the API doesn\'t have. How should you answer?', a: ['Return 400 with the filters that work', 'Ignore the odd filter and return everything', 'Just search the column with the closest name'], ok: 0, why: 'Ignore it and the partner thinks the list is filtered, then processes all of it wrongly. Guessing a close column gives wrong results and may expose internal fields. Say it clearly and they fix it fast.' },
    { q: 'A partner wants mid-text search on the notes field. The table has 20 million orders. What do you do?', a: ['Open it up, since only one partner uses it', 'Add a plain index on notes, then open it', 'Build a separate search with a text index and limits'], ok: 2, why: 'A plain (B-tree) index can\'t help with text in the middle, so it still scans the whole table. One partner asking nonstop is enough to slow everyone. You need a text index, or say plainly it isn\'t supported.' },
  ],

  demo(k) {
    const { G, C } = k, flat = (w, h, d) => new k.THREE.BoxGeometry(w, h, d), Y = .14, NC = 6, NR = 5, N = NC * NR, DW = .86, DH = .67, CX = 2.4, FZ = -.8, HIT = 9;
    k.platform(11, 4.9, '#e8dfc6', Y);
    // Tủ hồ sơ 30 ngăn kéo
    const cab = k.build([[G.box(NC * DW + .26, NR * DH + .2, 1, .05), C.navy, 0, NR * DH / 2 + .3, 0], [G.box(NC * DW + .44, .14, 1.16, .04), C.wood, 0, NR * DH + .45, 0], [G.box(NC * DW + .3, .2, 1.04, .03), C.woodDark, 0, .1, 0]]);
    cab.position.set(CX, Y, FZ - .54);
    const dr = k.many(() => [[G.box(DW - .08, DH - .08, .08, .03), C.paper], [flat(.36, .15, .03), '#ffffff', 0, .12, .045], [G.box(.32, .07, .08, .02), C.steel, 0, -.13, .06], [flat(DW - .2, DH - .3, .72), C.wood, 0, -.06, -.4], [flat(DW - .28, .14, .62), '#ffffff', 0, DH / 2 - .17, -.4]], N, { name: 'ho-so-ngan' });
    const dx = i => CX + (i % NC - (NC - 1) / 2) * DW, dy = i => Y + .3 + (NR - .5 - (i / NC | 0)) * DH, pull = (i, o) => dr.set(i, dx(i), dy(i), FZ + o * .56);
    // Bàn của An
    const AX = -3.85, AZ = .5, desk = k.build([[G.box(2.35, .1, 1.15, .04), C.wood, 0, .8, 0], [G.box(.12, .76, .95, .03), C.woodDark, -1.02, .38, 0], [G.box(.12, .76, .95, .03), C.woodDark, 1.02, .38, 0]]);
    desk.position.set(AX, Y, AZ);
    const an = k.person(C.blue, { hair: '#4b2f2a' }); an.position.set(AX, Y + .34, AZ - .95);
    // Bảng cách hỏi: có gì trên bảng thì khách chỉ hỏi được bằng thứ đó
    const BX = -1.55, BZ = -.75, board = k.build([[G.box(1.86, 1.95, .12, .06), C.dark, 0, 1.75, 0], [G.cyl(.06, .06, .9, 10), C.steel, -.65, .42, 0], [G.cyl(.06, .06, .9, 10), C.steel, .65, .42, 0], [G.box(1.7, .1, .6, .04), C.steel, 0, .05, 0]]);
    board.position.set(BX, Y, BZ);
    const one = k.sign('', 1.6, 1.05, { bg: C.white }); board.add(one); one.position.set(0, 1.75, .075);
    const keys = ['Overdue', 'By locker', 'Newest'].map((t, i) => { const s = k.sign(t, 1.6, .5, { bg: C.yellow }); board.add(s); s.position.set(0, 2.34 - i * .59, .075); s.t = t; return s; });
    // Mục lục trên bục
    const idx = k.build([[G.cyl(.08, .1, .75, 12), C.woodDark, 0, .4, 0], [G.cyl(.34, .4, .08, 20), C.woodDark, 0, .04, 0], [G.box(1.44, .08, .86, .03), C.red, 0, .92, 0, { rx: .6 }], [G.box(1.34, .06, .78, .02), C.paper, 0, .98, .04, { rx: .6 }]]);
    idx.position.set(-.2, Y, 1.15);
    const page = k.sign('Overdue:\ndrawer 10', 1.24, .7, { bg: 'none' }); idx.add(page); page.position.set(0, 1.04, .08); page.rotation.x = -.97;
    // Người giữ kho và hàng khách khác
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.yellow }), HX = 1.1; clerk.position.set(HX, Y, .15);
    const line = k.crowd(3, [C.pink, C.orange, C.purple]), LN = [[2.3, 1.75], [3.3, 1.75], [4.3, 1.75]];
    const late = k.label([3.3, .05, 2.4], 'Others must wait', { tone: 'hot' }).show(false);
    // Giấy: 66 tờ cho cả kho, 4 tờ vàng là đơn quá hạn
    const S = 66, sheets = k.many(flat(.66, .05, .84), S), slim = k.many(flat(.4, .06, .52), 4, { color: C.yellow }), gold = i => i % 17 === 9;
    for (let i = 0; i < S; i++) sheets.color(i, gold(i) ? C.yellow : i % 3 ? '#f6f1e2' : '#ddd8c8');
    const spot = i => [AX + (i % 3 - 1) * .72 + Math.sin(i * 7.1) * .035, Y + .89 + (i / 3 | 0) * .058, AZ + Math.cos(i * 4.3) * .04, Math.sin(i * 3.7) * .12];
    const glide = (m, i, a, b, ms, delay) => k.tween(ms, t => m.set(i, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * 1.1, a[2] + (b[2] - a[2]) * t, 1, b[3] * t), k.ease.io, delay);
    const slip = k.sign('', 1.45, .52, { bg: C.yellow }), no = k.label([BX, 3.35, BZ], '400: only these 3 questions', { tone: 'hot' }).show(false); slip.visible = false;
    const road = k.path([[AX + .5, 1.95, .9], [BX, 1.95, BZ + .3]], { lift: .9 });
    const fly = (a, b, ms) => { slip.visible = true; return k.tween(ms, t => road.at(a + (b - a) * t, slip.position)); };

    let mode = 'all';
    k.explain(desk, 'An\'s desk (app)', 'needs exactly 12 overdue orders. Here each order weighs 2 KB, as an example.', { y: -.2, z: 1.05 });
    k.explain(board, 'Question board (API)', () => ({ all: 'has just one button: get everything.', free: 'takes any question at all, even ones that flip the whole room.', pick: 'three buttons, each backed by an index.' })[mode], { y: 2.95 });
    k.explain(cab, '5,000-order cabinet', 'everyone shares this cabinet, so one jam holds up the whole line.', { y: 4.1, x: .6 });
    const il = k.explain(idx, 'Index', () => mode === 'pick' ? 'already notes which drawer holds overdue orders, so no flipping every sheet.' : 'not made yet, so searching means flipping every sheet.', { y: -.12, z: .6 });
    const nf = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
    const stats = (scan, sent, kb, a, b) => { k.stat('scan', nf(scan), a); k.stat('sent', nf(sent), b); k.stat('kb', kb, b); };
    const reset = () => {
      for (let i = 0; i < N; i++) { pull(i, 0); dr.color(i, '#fff'); } for (let i = 0; i < S; i++) sheets.hide(i); for (let i = 0; i < 4; i++) slim.hide(i);
      LN.forEach((p, i) => line.set(i, p[0], p[1], -.5, .95, Y)); late.show(false); no.show(false); slip.visible = false; clerk.position.set(HX, Y, .15); clerk.rotation.y = .3;
      k.state(desk, null); desk.position.x = AX; an.position.y = Y + .34; keys.forEach(s => s.set(s.t)); page.set('Overdue:\ndrawer 10'); stats(0, 0, '0 KB');
    };
    const Q = odd => odd ? 'Which have an umbrella?' : 'Overdue orders?', ask = async t => { slip.set(t, C.yellow); await fly(0, 1, 800); slip.visible = false; };

    // Chở cả tủ về bàn
    const all = odd => k.run(async () => {
      reset(); k.note(odd ? 'Whatever you ask, there\'s only one button: “Get all”.' : 'An needs 12 overdue orders, but the board only has “Get all”.'); await ask(Q(odd));
      k.note('The keeper hauls out every drawer and sends it all to An…');
      k.tween(700, t => { for (let i = 0; i < N; i++) pull(i, Math.min(1, Math.max(0, t * 2 - (i % NC) / NC))); });
      k.tween(3300, t => stats(5000 * t, 5000 * t, t < .1 ? nf(1e4 * t) + ' KB' : nf(10 * t) + ' MB', 'bad', 'bad'), k.ease.lin);
      await Promise.all(Array.from({ length: S }, (_, i) => { const d = (i * 7 + (i / N | 0)) % N; return glide(sheets, i, [dx(d), dy(d), FZ + .5], spot(i), 720, 250 + i * 40); }));
      k.state(desk, 'hot'); k.note('An is buried in 5,000 sheets, 10 MB, to pick out 12 alone.', 'bad'); await k.shake(desk, 700, .05); k.state(desk, null);
    });
    // Lật từng ngăn vì không có mục lục
    const scan = odd => k.run(async () => {
      reset(); k.note(odd ? 'The board takes any odd question.' : 'An writes a custom question and the board takes it.'); await ask(Q(odd));
      k.note('No index yet, so it\'s drawer by drawer…', 'bad'); late.show(true); clerk.rotation.y = Math.PI * .8;
      await k.tween(4200, t => {
        const p = t * (N + 1.6); clerk.position.x = dx(0) + (NC - 1) * DW * t; clerk.position.y = Y + Math.abs(Math.sin(t * 50)) * .07;
        for (let j = 0; j < N; j++) { const i = (j % NR) * NC + (j / NR | 0), q = p - j; if (q < 0) continue; pull(i, q < 2.4 ? Math.sin(q / 2.4 * Math.PI) : 0); dr.color(i, q < 2.4 ? C.red : '#efb5a6'); }
        LN.forEach((l, i) => line.set(i, l[0] + Math.sin(t * 60 + i * 2) * .03, l[1], -.5, .95, Y)); stats(5000 * t, 0, '0 KB', 'bad');
      }, k.ease.lin);
      const from = [3, 10, 20, 25]; await Promise.all(from.map((d, i) => glide(sheets, [9, 26, 43, 60][i], [dx(d), dy(d), FZ + .4], spot([1, 4, 7, 10][i]), 700, i * 90)));
      late.show(false); stats(5000, 12, '24 KB', 'bad', 'good'); k.note('Just 12 sheets sent, but the room flipped all 5,000 and everyone had to wait.', 'bad');
    });
    // Bấm nút có mục lục
    const pick = () => k.run(async () => {
      reset(); keys[0].set('Overdue', C.mint, '#fff'); k.note('An presses the ready-made “Overdue” button on the board.'); await ask('Overdue');
      k.note('The index points straight: overdue orders are in drawer 10.'); page.set('Overdue:\ndrawer 10', C.yellow); k.puff([-.2, 1.5, 1.2], { color: C.yellow, n: 10 });
      clerk.rotation.y = 1.4; await k.move(clerk, { x: dx(HIT) - .1 }, 750); clerk.rotation.y = Math.PI * .85;
      dr.color(HIT, C.mint); await k.tween(350, t => pull(HIT, t)); stats(12, 0, '0 KB', 'good');
      k.note('Only the three boxes needed are copied: which locker, whose, days late.');
      await Promise.all([0, 1, 2, 3].map(i => glide(slim, i, [dx(HIT), dy(HIT) + .2, FZ + .5], [AX, Y + .89 + i * .07, AZ, i * .06 - .1], 900, i * 160)));
      stats(12, 12, '2.4 KB', 'good', 'good'); await k.tween(300, t => pull(HIT, 1 - t)); k.hop(an, { y: Y + .34 }, .35, 420);
      k.note('12 sheets flipped, 12 sent, each one a tenth the size.', 'good');
    });
    const refuse = () => k.run(async () => {
      reset(); k.note('An asks something that isn\'t on the board.'); await ask(Q(1)); no.show(true); keys.forEach(s => s.set(s.t, C.mint, '#fff')); slip.set(Q(1), C.red, '#fff'); k.puff([BX, 1.9, BZ + .4], { color: [C.red, C.white], n: 12 });
      k.note('The slip comes straight back with the three questions available. The room stays free.', 'good'); await fly(1, 0, 900); await k.wait(1600); no.show(false); keys.forEach(s => s.set(s.t)); slip.visible = false;
    });
    const setMode = m => {
      mode = m; const p = m === 'pick'; k.state(idx, p ? null : 'ghost'); page.visible = p; il.text(p ? 'Index' : 'No index'); keys.forEach(s => { s.visible = p; }); one.visible = !p;
      if (m === 'all') one.set('Get all', C.yellow); else one.set('Ask\nanything', C.white); k.run(async () => reset());
    };
    setMode('all');

    return {
      fit: { center: [-.05, 1.8, .1], box: [10.6, 4, 4.2], az: .1, pol: 1.1, tall: { box: [10.2, 3.9, 3], az: .06, pol: 1.08 } },
      stats: [['scan', 'Sheets flipped'], ['sent', 'Sheets sent'], ['kb', 'Size (example)']],
      controls: [
        { type: 'seg', id: 'mode', options: [['all', 'Get all'], ['free', 'Free-form'], ['pick', 'Preset buttons']], value: 'all' },
        { type: 'btn', id: 'find', label: 'Find overdue orders', main: true },
        { type: 'btn', id: 'odd', label: 'Ask an odd one' },
      ],
      hello: 'An needs 12 of 5,000 orders. Press “Find overdue orders” and see what An gets.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ all: 'The board has one button: take everything and search yourself.', free: 'Customers can ask anything. Search again and see how the room copes.', pick: 'Three ready-made questions, each backed by an index. Search again.' }[v]); }
        if (id === 'find') mode === 'all' ? all() : mode === 'free' ? scan() : pick();
        if (id === 'odd') mode === 'all' ? all(true) : mode === 'free' ? scan(true) : refuse();
      },
      tick(dt, t) { clerk.children[0].position.y = Math.abs(Math.sin(t * 2)) * .025; },
    };
  },
};
