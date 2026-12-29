export default {
  real: 'A record book',
  map: [['The staff\'s memory', 'Server RAM'], ['A book in the cabinet', 'Database on disk'], ['Power cut, all forgotten', 'Server restarts'], ['Open the cabinet, read back', 'Query the data']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The seller keeps orders in their head, and one nap wipes them. So they write everything in a book kept in the cabinet. Power cut or new staff, the book is still there.',
  kid: ['If they have a great memory, why write it down?',
    ['However good their memory, they forget after sleeping. In a book, it\'s still there tomorrow.', '“Like when I write down my homework!”'],
    ['Because RAM is volatile, you must persist to disk to get durability.', '“What\'s vo-la-tile?” Correct, but Na only hears the words. A story about forgetting after a nap is easier.'],
    ['Because writing in a book is much faster than remembering it in your head.', '“How is writing faster than remembering?” It\'s the reverse: writing is slower, but it lasts.']],
  gaps: [
    ['What if the power goes out mid-write?', 'The half-written line is thrown away, and finished lines stay safe.', 'Pick “Use cabinet”, press “Take 3 orders”, then “Cut power”.'],
    ['Why not write everything down?', 'Writing to the cabinet takes longer than remembering. Skip anything you can afford to lose.'],
    ['What if the cabinet burns down?', 'All lost. So keep a copy somewhere else.'],
  ],
  when: ['Data must survive a shutdown', 'Several servers need to see the same data', 'You need to search, filter and total by conditions'],
  cost: ['Reading an SSD is about a thousand times slower than RAM', 'Usually the first bottleneck when users pile in', 'You have to handle backups and table changes'],
  numbers: [['Reading from RAM', '~0.1 µs'], ['Reading from an SSD', '~100 µs'], ['A simple query', '~1–5 ms']],
  say: 'Servers hold no data, and every order goes into PostgreSQL. So restarting or adding servers loses nothing. It\'s the single source of truth.',
  deep: [
    ['Why not just write to a file, to keep it simple?', 'Two writers overwrite each other, searching reads the whole file, and a power cut can corrupt it. A database already handles all three.'],
    ['What if the database dies mid-write?', 'It writes a log (WAL) before changing data. On restart it reads the log to finish or discard the half-done part.'],
    ['Can the database share a machine with the web app?', 'Early on, yes. When busy, split them: they fight over CPU and RAM, and it\'s easier to add web servers.'],
  ],
  quiz: [
    { q: 'Carts are kept in a server variable. After a deploy, users say their carts vanished. Why?', a: ['The users\' browsers are too old', 'Restarting wipes the RAM', 'The database ran out of space'], ok: 1, why: 'A deploy restarts the server, and everything in RAM is gone. Keep carts in a database or shared store.' },
    { q: 'Which data is OK to keep in server RAM?', a: ['A temporary copy of the menu', 'An order a customer just paid for', 'Users\' passwords and balances'], ok: 0, why: 'A lost copy can be reread from the database. What you can\'t rebuild must be written to the database.' },
    { q: 'The site is slow, server CPU 20%, database CPU 95%. What first?', a: ['Add a few more web servers', 'Switch programming languages', 'Find slow queries, add indexes'], ok: 2, why: 'The bottleneck is the database. More servers only send more queries to the jammed spot.' },
  ],

  demo(k) {
    const { G, C } = k, MAX = 9;
    k.platform(11.2, 5.8, '#ecdcc4', .14);
    // Bàn nhận đơn (server) và đèn bàn
    const desk = k.build([[G.box(2.4, .84, .8, .05), C.blue, 0, .42, 0], [G.box(2.6, .09, 1, .04), C.wood, 0, .88, 0], [G.box(.7, .46, .06, .03), C.dark, .7, 1.2, -.1, { rx: -.12 }], [G.box(.6, .36, .02, .01), C.sky, .7, 1.2, -.06, { rx: -.12, f: 'glow' }], [G.box(.12, .14, .1, .02), C.dark, .7, .97, -.12]]);
    const girl = k.person(C.pink, { hair: '#40322b' }); girl.position.set(-.35, .34, -.78);
    const srv = k.group(desk, girl); srv.position.set(-2.2, .14, .5);
    // Bong bóng trí nhớ
    const cloud = k.build([[G.sph(.62, 20), '#ffffff', 0, 0, 0, { sz: .35 }], [G.sph(.5, 18), '#ffffff', -.66, -.05, 0, { sz: .4 }], [G.sph(.5, 18), '#ffffff', .66, -.05, 0, { sz: .4 }], [G.sph(.42, 16), '#ffffff', -.35, .38, 0, { sz: .45 }], [G.sph(.42, 16), '#ffffff', .38, .36, 0, { sz: .45 }], [G.sph(.13, 12), '#ffffff', -.12, -.82, .05], [G.sph(.085, 10), '#ffffff', -.05, -1.04, .1]]);
    cloud.position.set(-2.4, 3.25, -.35);
    // Tủ hồ sơ (database)
    const cp = [[G.box(2.1, 2.5, 1.1, .06), C.steel, 0, 1.25, 0], [G.box(2.2, .1, 1.2, .04), C.navy, 0, 2.54, 0]];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) if (r !== 1 || c !== 0) cp.push([G.box(.94, .7, .06, .03), C.white, -.5 + c, .5 + r * .77, .56], [G.box(.34, .06, .08, .02), C.dark, -.5 + c, .44 + r * .77, .61], [G.box(.36, .15, .02, .01), C.yellow, -.5 + c, .68 + r * .77, .595]);
    const cab = k.build(cp), drawer = k.build([[G.box(.94, .7, .06, .03), C.white, 0, 0, 0], [G.box(.34, .06, .08, .02), C.dark, 0, -.06, .05], [G.box(.36, .15, .02, .01), C.mint, 0, .18, .035], [G.box(.86, .06, .8, .02), C.gray, 0, -.28, -.42], [G.box(.04, .5, .8, .01), C.gray, -.42, -.05, -.42], [G.box(.04, .5, .8, .01), C.gray, .42, -.05, -.42]]);
    drawer.position.set(-.5, 1.27, .56); const db = k.group(cab, drawer); db.position.set(3, .14, -.5);
    const lamp = k.build([[G.cyl(.05, .05, 3.3, 10), C.dark, 0, 1.65, 0], [G.cone(.4, .32, 22), C.yellow, 0, 3.3, 0], [G.sph(.13, 12), '#fff2b8', 0, 3.12, 0, { f: 'glow' }]]); lamp.position.set(.5, .14, -2);
    // Phiếu đơn
    const parts = [[G.box(.36, .44, .03, .02), C.paper, 0, 0, 0], [G.box(.24, .05, .01, .004), C.red, 0, .1, .02], [G.box(.24, .03, .01, .004), C.steel, 0, 0, .02], [G.box(.18, .03, .01, .004), C.steel, -.03, -.08, .02]];
    const slips = Array.from({ length: MAX }, () => k.build(parts, 'dbslip'));
    const fly = k.build(parts, 'dbslip'); fly.visible = false;
    k.tap(lamp, () => k.note('Power: cut it and the server goes off, and the RAM goes blank.'));
    const mem = i => ({ x: -3.28 + (i % 5) * .43, y: 3.42 - (i / 5 | 0) * .42, z: -.05 });
    let mode = 'ram', ram = 3, disk = 0, lost = 0, off = false;
    const dl = k.explain(db, 'Filing cabinet', () => mode === 'ram' ? 'not bought yet, orders live only in the staff\'s head.' : `holds orders on paper: ${disk}. Safe without power.`, { y: 2.95 });
    k.explain(srv, 'Staff (server)', () => off ? 'just passed out, woke up with no memory.' : `remembering orders: ${ram}.`, { x: -1.5, y: 1.4, z: .4 });
    k.explain(cloud, 'Memory (RAM)', 'very fast, but blank once the power goes.', { y: .95 });
    const show = () => { k.stat('ram', ram + ' orders', off ? 'bad' : ''); k.stat('disk', mode === 'ram' ? 'none' : disk + ' orders', mode === 'ram' ? 'warn' : 'good'); k.stat('lost', lost + ' orders', lost ? 'bad' : 'good'); };
    const settle = () => { slips.forEach((s, i) => { const m = mem(i); s.position.set(m.x, m.y, m.z); s.rotation.set(0, 0, 0); s.visible = i < ram; s.scale.setScalar(1); }); cloud.visible = true; cloud.scale.setScalar(1); fly.visible = false; drawer.position.z = .56; girl.rotation.set(0, 0, 0); girl.position.y = .34; off = false; [srv, lamp].forEach(g => k.state(g, null)); show(); };
    const save = async i => { fly.visible = true; const m = mem(i); fly.position.set(m.x, m.y, .3); await k.hop(fly, { x: 2.5, y: 1.75, z: .55 }, .7, 520); fly.visible = false; disk++; show(); };
    const take = () => k.run(async () => {
      if (off) ram = mode === 'ram' ? 0 : Math.min(disk, MAX);
      settle(); if (ram >= MAX) { ram = 0; disk = 0; lost = 0; settle(); }
      k.note('Customers place 3 more orders…'); if (mode === 'db') await k.move(drawer, { z: 1.05 }, 250);
      for (let n = 0; n < 3 && ram < MAX; n++) { const s = slips[ram], m = mem(ram); s.visible = true; s.position.set(-5, 1.2, 1.8); await k.hop(s, m, .8, 420); ram++; show(); if (mode === 'db') await save(ram - 1); }
      if (mode === 'db') await k.move(drawer, { z: .56 }, 250);
      k.note(mode === 'db' ? 'Remembered and also written to the cabinet. A beat slower, but safe.' : 'Orders live only in the head. Fast, and very fragile.', mode === 'db' ? 'good' : '');
    });
    const cut = () => k.run(async () => {
      if (off) ram = mode === 'ram' ? 0 : Math.min(disk, MAX);
      settle(); if (!ram && mode === 'ram') { ram = 3; lost = 0; settle(); }
      const had = ram; off = true; [srv, lamp].forEach(g => k.state(g, 'dead')); k.note('Power cut! The server restarts.', 'bad'); k.puff([-2.4, 3.2, 0], { n: 22, color: ['#ffffff', C.sky], up: 1.2, g: 1.5 }); k.puff([.5, 3.2, -2], { n: 10, color: C.yellow });
      k.move(cloud, { s: .001 }, 350, k.ease.in); k.move(girl, { rz: .5 }, 400);
      await Promise.all(slips.slice(0, had).map((s, i) => k.move(s, { y: .2, x: s.position.x + (i % 3 - 1) * .5, z: 1.6 + (i % 2) * .5, rx: -1.45 }, 750, k.ease.bounce, i * 50))); cloud.visible = false;
      ram = 0; if (mode === 'ram') lost += had; show(); await k.wait(500);
      await Promise.all(slips.slice(0, had).map(s => k.move(s, { s: .001 }, 300))); [srv, lamp].forEach(g => k.state(g, null)); off = false; await k.move(girl, { rz: 0 }, 350);
      cloud.visible = true; await k.move(cloud, { s: 1 }, 350, k.ease.back);
      if (mode === 'ram') { show(); return k.note(`Power's back, but paid orders are gone: ${had}.`, 'bad'); }
      k.note('Opening the cabinet to read the orders…'); await k.move(drawer, { z: 1.05 }, 250);
      for (let i = 0; i < Math.min(disk, MAX); i++) { const s = slips[i]; s.scale.setScalar(1); s.rotation.set(0, 0, 0); s.visible = true; s.position.set(2.5, 1.75, .55); await k.hop(s, mem(i), .7, 260); ram++; show(); }
      await k.move(drawer, { z: .56 }, 250); show(); k.note('No orders lost. The data lives in the database, not in the server.', 'good');
    });
    const setMode = m => { mode = m; k.state(db, m === 'ram' ? 'ghost' : null); dl.text(m === 'ram' ? 'No cabinet yet' : 'Filing cabinet (database)').cls(m === 'ram' ? 'off' : 'yel'); k.run(async () => { ram = 3; lost = 0; disk = m === 'db' ? 3 : 0; settle(); }); };
    setMode('ram');
    return {
      fit: { center: [-.2, 2, 0], box: [10.4, 4.2, 4.8], az: .16, pol: 1.12, tall: { az: .1, pol: 1.08 } },
      stats: [['ram', 'In head (RAM)'], ['disk', 'In cabinet (disk)'], ['lost', 'Lost']],
      controls: [
        { type: 'seg', id: 'mode', options: [['ram', 'Memory only'], ['db', 'Use cabinet']], value: 'ram' },
        { type: 'btn', id: 'cut', label: 'Cut power', main: true },
        { type: 'btn', id: 'take', label: 'Take 3 orders' },
      ],
      hello: 'The staff is holding 3 orders in their head. Press “Cut power”.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'db' ? 'Every order now goes in the cabinet. Cut the power again.' : 'Cabinet removed, memory only.'); } if (id === 'cut') cut(); if (id === 'take') take(); },
      tick(dt, t) { if (!off) cloud.position.y = 3.25 + Math.sin(t * 1.6) * .03; },
    };
  },
};
