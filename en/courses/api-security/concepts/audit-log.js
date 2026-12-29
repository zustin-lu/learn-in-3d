// Tủ 12 bị mở lúc 2 giờ sáng: không ghi gì, sổ bút chì tẩy được, và sổ chỉ viết thêm có bản cất nhà khác.
export default {
  real: 'The locker duty book',
  map: [['Who, what, which locker, when, result', 'Actor, action, target, time, outcome'], ['An add-only book with line numbers', 'Append-only, each line hash-chained'], ['A copy kept next door', 'Separate log store, delete-locked (WORM)'], ['The mechanic\'s scratch paper', 'Debug log']],
  plain: 'Locker 12 was opened at two at night and nobody remembers. So keep a book: who opened what, when, and if it worked. Written in ink, numbered lines, with a copy next door. Erase something and it shows.',
  kid: ['What if someone erases a line from the book?',
    ['Every line has a number. A missing number shows, so we open the book next door and look.', '“So with two books, erasing one can\'t hide it!”'],
    ['An append-only log chains hashes, so a missing line breaks them, checked against the WORM copy.', '“What\'s a hash?” Correct, but just mention line numbers and the book next door.'],
    ['No worry. The person on duty remembers it all, so ask them and write the line back in.', '“Who\'s awake at two to remember?” That\'s why we need the book. Memory can\'t be a witness.']],
  gaps: [
    ['Should we write the locker code in the book too, to be complete?', 'No. Anyone reading could open the locker. Write only right or wrong, never the code typed.'],
    ['What if the book keeper is a bad person?', 'Whoever opens lockers mustn\'t keep the book. The second book is next door, out of reach from inside.', 'Pick “Add-only”, then press “Erase a line”.'],
    ['Can we write down everything, to be safe?', 'Too much and nobody reads it. Write what matters: openings, rights changes, viewing others\' things, and refusals.'],
  ],
  when: ['Opening for customers, rights changes, data exports, logins', 'Support staff can view customer data', 'Big customers or auditors ask who did what'],
  cost: ['Storage for many months, sometimes years', 'The log is sensitive yet undeletable: record customer IDs not names, limit who reads it', 'If logging fails you must choose: block the job or let it through'],
  numbers: [['PCI DSS requires keeping at least', '12 months'], ['Of which instantly searchable', '3 months'], ['Each line per PCI DSS (the 5 above, plus “from where”)', '6 ô']],
  say: 'An audit log answers who did what, to what, when, from where and with what result. I write it on the server in the same transaction as the change, then ship it to an add-only store, so a hijacked app can\'t erase shipped lines. No passwords or tokens in it. The cost is storage, and someone must watch alerts.',
  deep: [
    ['How is it different from a debug log?', 'A debug log is for fixing things: it can be sampled, reformatted and deleted after weeks. An audit log is evidence: complete, fixed format, kept long, read by few. Share one pipe and one day it gets trimmed to save money and loses the very line you need.'],
    ['An admin has full database rights. Can the log still be trusted?', 'Not if it\'s within their reach. Ship it to another account and lock deletion for a set time, such as S3 Object Lock in compliance mode. Hash chaining only helps detect, and a full admin can still cut the tail or recompute the chain, unless hash checkpoints are sent out regularly.'],
    ['If writing the log fails, do you carry on?', 'It depends. Opening for a customer or changing rights should stop. Ordinary work writes to an outbox table in the same transaction and ships later. The usual mistake is committing and then sending straight out: if the app dies right then, the line is lost and nobody knows.'],
  ],
  quiz: [
    { q: 'A customer sues because a locker was opened at 2 a.m. Which line helps most?', a: ['02:00, staff T07 opened locker 12, OK', '02:00, POST /mo-tu, status 200, 35 ms', '02:00, a locker opened, code used ‹code›'], ok: 0, why: 'The first line has who, what, which, when and the result. The second is a debug log that doesn\'t say who or which locker. The third lacks who and also leaks the locker code.' },
    { q: 'The whole support team shares one “support” account. The log records every opening. What\'s missing?', a: ['Line numbers, so it\'s easy to erase', 'Times, as many people log in at once', 'The real person, so there\'s nobody to ask'], ok: 2, why: 'A log only records the account. Shared, every line says “support”. Line numbers and times still work, but they don\'t say who was behind the account.' },
    { q: 'A thief takes over the app server and wants to wipe their tracks. What saves the log?', a: ['Same database, a hard-to-guess table name', 'Ship at once to an add-only store', 'Copy it to another disk at day\'s end'], ok: 1, why: 'The app can\'t delete in the other store, so shipped lines stay, though the thief can still add fake ones. A hard table name is still within the app\'s reach, and with a nightly copy the thief has all day to erase first.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, NIGHT = '#33415c';
    k.platform(8.05, 4, '#e6dcc2', Y).position.set(-1.1, 0, -.15); k.platform(1.95, 4, '#d5e2d6', Y).position.set(4.2, 0, -.15);
    // Dãy 12 tủ, tủ 12 ở góc dưới bên phải, cửa mở được
    const wall = k.build(() => { const p = [[G.box(2.3, 2.7, .9, .06), C.steel, 0, 1.35, 0], [G.box(2.45, .1, 1.05, .04), C.dark, 0, .05, 0]]; for (let i = 0; i < 12; i++) { const x = -.72 + (i % 3) * .72, y = 2.32 - (i / 3 | 0) * .64; p.push([G.box(.64, .56, .05, .03), i === 11 ? '#3b4745' : ['#dfe6dc', C.sky, '#f0dcc0'][(i + (i / 3 | 0)) % 3], x, y, .46]); if (i < 11) p.push([G.box(.05, .16, .05, .015), C.dark, x + .22, y, .5]); } return p; });
    wall.position.set(-3.85, Y, -.95);
    const door = k.build([[G.box(.66, .58, .07, .03), C.yellow, -.33, 0, 0], [G.box(.05, .16, .06, .015), C.dark, -.56, 0, .05]]), no = k.sign('12', .4, .4, { bg: 'none' }); door.add(no); no.position.set(-.27, 0, .042); wall.add(door); door.position.set(1.05, .4, .52);
    const cam = k.build([[G.box(.1, .3, .1, .02), C.dark, 0, .15, 0], [G.box(.3, .24, .5, .05), C.white, 0, .36, .1], [G.cyl(.1, .1, .12, 16), C.dark, 0, .36, .38, { rx: Math.PI / 2 }], [G.sph(.04, 8), C.red, .1, .43, .36, { f: 'glow' }]]); wall.add(cam); cam.position.set(.85, 2.68, .1); cam.rotation.set(0, .5, 0);
    const clock = k.sign('', 1.3, .52), moon = k.mesh(G.sph(.24, 20), '#f6ecc6', { emissive: '#f6ecc6', glow: .5 }); wall.add(clock, moon); clock.position.set(-.2, 3.05, .3); moon.position.set(-1.12, 3.05, .3);
    const box = k.crate(C.orange, .4);
    // Cuốn sổ lớn, tự kẻ chữ theo cột lên một tấm vải vẽ
    const BW = 4.7, book = k.build(() => { const p = [[G.box(5, 2.75, .14, .06), '#b46a52', 0, 1.78, 0], [G.box(BW + .06, 2.5, .05, .02), '#fbf4e2', 0, 1.74, .07], [G.box(.14, 1, .5, .04), C.woodDark, -1.9, .4, -.2], [G.box(.14, 1, .5, .04), C.woodDark, 1.9, .4, -.2]]; for (let i = 0; i < 9; i++) p.push([G.torus(.09, .025), C.dark, -2 + i * .5, 3.1, .04, { ry: Math.PI / 2 }]); return p; });
    book.position.set(.2, Y, -1); book.rotation.x = -.08;
    const page = k.sign('', BW, 2.4, { bg: 'none' }); book.add(page); page.position.set(0, 1.74, .105);
    const glass = k.mesh(G.box(BW + .1, 2.52, .05, .02), '#bfe0ea', { opacity: .2, rough: .1 }); book.add(glass); glass.position.set(0, 1.74, .17);
    const lamp = k.mesh(G.sph(.13, 14), C.mint, { emissive: C.mint, glow: .6 }); book.add(lamp); lamp.position.set(2.2, 3.3, 0);
    const pencil = k.build([[G.cyl(.09, .09, 1.7, 6), C.yellow, 0, .95, 0], [G.cone(.09, .24, 6), '#f1d9b5', 0, .0, 0, { rx: Math.PI }], [G.cyl(.095, .095, .16, 12), C.steel, 0, 1.86, 0], [G.cyl(.09, .09, .16, 12), C.pink, 0, 2, 0]]); book.add(pencil); pencil.position.set(2.62, .2, .35); pencil.rotation.z = -.12;
    // Nhà bên giữ cuốn chép, và giấy nháp của thợ
    const hut = k.build(() => [[G.box(1.55, 1.5, 1.3, .06), C.white, 0, .75, 0], [G.roof(2, .7, 1.75), C.blue, 0, 1.84, 0], [G.box(1.24, 1.02, .05, .03), '#b46a52', 0, .82, .65]]), copy = k.sign('', 1.12, .9, { bg: '#fbf4e2' }); hut.add(copy); copy.position.set(0, .82, .69); hut.position.set(4.2, Y, -1);
    const junk = k.build(() => { const p = []; for (let i = 0; i < 6; i++) p.push([G.box(.52, .02, .68, .008), i % 2 ? '#ffffff' : '#ece7d8', (i * 37 % 5 - 2) * .11, .02 + i * .03, (i * 23 % 5 - 2) * .08, { ry: i * 1.3 }]); p.push([G.box(.3, .02, .02, .005), C.steel, 0, .2, .05, { ry: .3 }], [G.box(.36, .02, .02, .005), C.steel, 0, .2, .15, { ry: .3 }]); return p; }); junk.position.set(2.35, Y, 1.25);
    // Ba nhân viên trực và An
    const HOME = [[-.65, 1.3], [.3, 1.3], [1.2, 1.3]], staff = [C.blue, C.mint, C.purple].map((c, i) => k.person(c, { hair: ['#2b2233', '#7a4a2f', '#5b5f66'][i] })), an = k.person(C.pink, { hair: '#4b2f2a' });
    // Ban đêm Tài chỉ là một cái bóng có dấu hỏi: người xem cũng không biết là ai
    const shade = k.build([[G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), '#5a6680', 0, 0, 0], [G.sph(.235), '#5a6680', 0, .88, 0]]), what = k.sign('?', .4, .4, { bg: 'none', fg: '#fff' }), tai = k.group(staff[0], shade); shade.add(what); what.position.set(0, .9, -.25); what.rotation.y = Math.PI; staff[0] = tai;
    const hide = b => { tai.children[0].visible = !b; shade.visible = b; };
    const rub = k.build([[G.box(.3, .2, .16, .04), C.pink, 0, 0, 0], [G.box(.16, .21, .17, .03), C.white, .1, 0, 0]]);
    const says = [[-.65, 'Not me'], [1.2, 'Forgot']].map(([x, t]) => k.label([x, Y + 1.35, 1.3], t).show(false));

    let mode = 'none', rows = []; const OLD = [['21:10', 'An', 'open 5', 'OK'], ['23:45', 'Binh', 'open 9', 'wrong code']], HIT = ['02:00', 'Tai', 'open 12', 'OK'], TRY = ['02:05', 'Tai', 'erase book', 'blocked'], LATE = ['07:30', 'Chi', 'open 3', 'OK'];
    const paint = (hot = -1, fade = -1, a = 1) => {
      const tex = page.material.map, cv = tex.image, c = cv.getContext('2d'), ink = mode === 'ink', X = [10, 85, 234, 356, 574], f = s => { c.font = `700 ${s}px "Be Vietnam Pro", system-ui, sans-serif`; };
      c.clearRect(0, 0, cv.width, cv.height); if (mode !== 'none') {
        c.textBaseline = 'middle'; c.textAlign = 'left'; f(25); c.fillStyle = '#a0764f'; ['No.', 'Time', 'Who', 'Action', 'Result'].forEach((t, j) => { if (j || ink) c.fillText(t, X[j], 28); });
        for (let i = 0; i < 4; i++) { const y = 92 + i * 82, r = rows[i]; if (i === hot && r) { c.fillStyle = '#f7d98d'; c.beginPath(); c.roundRect(4, y - 37, cv.width - 8, 72, 14); c.fill(); } c.fillStyle = '#d9c9a4'; c.fillRect(8, y + 38, cv.width - 16, 3); if (!r) continue; c.globalAlpha = i === fade ? a : 1; f(43); [ink ? 40 + i : '', ...r].forEach((t, j) => { c.fillStyle = j === 4 && t !== 'OK' ? '#b5402c' : j === 0 ? '#2f7d60' : ink ? '#2c3f37' : '#7e837b'; c.fillText(t, X[j], y); }); c.globalAlpha = 1; }
      } tex.needsUpdate = true;
    };
    const write = r => { rows.push(r); k.stat('n', mode === 'none' ? 'no book yet' : rows.length); paint(); if (mode === 'ink') copy.set(`${rows.length} lines
40 to ${39 + rows.length}`); };
    const time = (t, day) => { clock.set(t, day ? '#f7e3a6' : NIGHT, day ? C.navy : '#ffe9a8'); moon.material.color.set(day ? C.yellow : '#f6ecc6'); moon.material.emissive.set(day ? C.yellow : '#f6ecc6'); };
    const who = (t, tone) => k.stat('who', t, tone), light = c => { lamp.material.color.set(c); lamp.material.emissive.set(c); };
    const reset = () => {
      [wall, book, hut, junk, box, an, ...staff].forEach(o => o.scale.setScalar(1)); staff.forEach((s, i) => { s.position.set(HOME[i][0], Y, HOME[i][1]); s.rotation.y = 0; k.state(s, null); }); hide(false); an.position.set(-4.1, Y, 1.05); an.rotation.y = 1; an.visible = false; book.position.x = .2;
      door.rotation.y = 0; box.visible = rub.visible = false; says.forEach(l => l.show(false)); light(C.mint); rows = []; paint(); if (mode !== 'none') OLD.forEach(write); else k.stat('n', 'none yet', 'warn');
      time('02:00'); who('unknown'); k.stat('gone', '0');
    };
    const line = k.path([[-2.9, 2.9, -.3], [-.4, 2.3, -.7]], { lift: .8 }), over = k.path([[2.4, 2.3, -.7], [4.2, 1.1, -.2]], { lift: .9 });
    const log = async r => { if (mode === 'none') return; await k.send(line, { color: C.yellow, speed: 6, size: .15 }); write(r); if (mode === 'ink') await k.send(over, { color: C.mint, speed: 6, size: .15 }); };
    const back = () => k.move(tai, { x: HOME[0][0], z: HOME[0][1], ry: 0 }, 650);
    const morning = async () => { time('08:00', true); hide(false); an.visible = true; await k.pop(an); };

    const open = () => k.run(async () => {
      reset(); k.note('At two at night, someone opened locker 12 and took the things.'); hide(true); await k.move(tai, { x: -2.1, z: .3, ry: -2.3 }, 800);
      await k.tween(380, t => { door.rotation.y = 1.9 * t; }); box.visible = true; box.position.set(-3.1, Y + .2, -.4); const w = log(HIT); await k.hop(box, { x: -2.1, y: Y + 1.15, z: .3 }, .5, 520); await w;
      await k.move(box, { s: .01 }, 260); box.visible = false; box.scale.setScalar(1); await back();
      k.note('In the morning An asks: “Who opened my locker?”'); await morning(); await k.wait(800);
      if (mode === 'none') { says.forEach(l => l.show(true)); who('no idea', 'bad'); k.note('Nobody remembers, and there\'s nothing to check.', 'bad'); return; }
      who('Tai', 'good'); k.state(tai, 'hot'); if (rows.length < 4) write(LATE); paint(2);
      if (mode === 'ink') { k.note('Line 42: Tai opened locker 12 at 02:00. The book next door agrees.', 'good'); return; }
      k.note('The book is clear: Tai opened locker 12 at 02:00. We know who to ask.', 'good'); await k.wait(2400); k.note('But pencil can be erased. Press “Erase a line”.');
    });
    const erase = () => k.run(async () => {
      reset(); if (mode === 'none') { k.note('With no book, the bad guy has nothing to erase.', 'bad'); return; }
      write(HIT); door.rotation.y = 1.9; time('02:05'); hide(true); k.note('Tai comes back to erase the line with that name on it.'); await k.move(tai, { x: -1.2, z: -.15, ry: Math.PI }, 800);
      const y0 = Y + 1.5; rub.visible = true; rub.position.set(-1.2, y0, -.7); const wipe = k.tween(950, t => { rub.position.x = -1.2 + Math.sin(t * 22) * .5; if (mode === 'pencil') paint(-1, 2, 1 - t); }, k.ease.lin);
      if (mode === 'pencil') {
        await wipe; rows.splice(2, 1); k.stat('n', rows.length); paint(); k.puff([-.8, 1.6, -.6], { color: C.pink, n: 10 }); k.stat('gone', '1', 'bad'); k.note('One rub and it\'s gone. No line numbers, so no trace.', 'bad'); rub.visible = false; await back(); await k.wait(500);
        write(LATE); k.note('In the morning An asks: “Who opened my locker?”'); await morning(); await k.wait(700); who('no idea', 'bad'); k.note('The book still looks unbroken. Nobody knows a line is missing.', 'bad'); return;
      }
      light(C.red); await wipe; k.note('This book only lets you add, never edit or erase.', 'good'); await k.shake(tai, 500, .05); rub.visible = false; await log(TRY); paint(3); k.note('The failed erase becomes line 43 too, and the red light comes on.', 'good'); await back();
      await morning(); who('Tai', 'good'); k.state(tai, 'hot'); await k.wait(700); k.note('Even if this book is taken, the one next door has every line.', 'good'); await k.tween(420, t => hut.scale.setScalar(1 + Math.sin(t * Math.PI) * .09), k.ease.lin);
    });

    k.explain(wall, 'Lockers', () => mode === 'none' ? 'someone opened locker 12 and nothing recorded it.' : 'every opening writes a line by itself, wrong codes included.', { y: 3.5 });
    const bl = k.explain(book, 'Locker book', () => mode === 'none' ? 'none yet. Whatever happens just happens.' : mode === 'pencil' ? 'complete, but anyone who gets into the app can erase it.' : 'records who, what, which locker, when and the result. No locker codes.', { y: 3.3 });
    k.explain(hut, 'Next door', () => mode === 'ink' ? 'held by another account. The app can add, never delete.' : 'no copy kept here yet.', { y: 2.35 });
    k.explain(junk, 'Scratch paper', 'the mechanic\'s debug log, for fixing. Tossed in weeks, no evidence.', { y: -.5, z: .4 });
    staff.forEach(s => k.tap(s, () => k.note('Duty staff: anyone can open for customers, all the more reason to record it.')));
    const setMode = m => { mode = m; k.state(book, m === 'none' ? 'ghost' : null); k.state(cam, m === 'none' ? 'ghost' : null); k.state(hut, m === 'ink' ? null : 'ghost'); copy.visible = glass.visible = lamp.visible = m === 'ink'; pencil.visible = m === 'pencil'; bl.text(m === 'none' ? 'No book' : 'Locker book'); k.run(async () => reset()); };
    setMode('none');

    return {
      fit: { center: [.05, 1.65, .1], box: [10.1, 3.7, 3.8], az: .06, pol: 1.16, tall: { center: [0, 1.45, .1], box: [9.7, 3.5, 2.6], az: .03, pol: 1.14 } },
      stats: [['n', 'Lines in book'], ['who', 'Who opened 12'], ['gone', 'Lines erased']],
      controls: [
        { type: 'seg', id: 'mode', options: [['none', 'No record'], ['pencil', 'Pencil book'], ['ink', 'Add-only']], value: 'none' },
        { type: 'btn', id: 'open', label: 'Open at 2 a.m.', main: true },
        { type: 'btn', id: 'erase', label: 'Erase a line' },
      ],
      hello: 'Tonight something happens to An\'s locker 12. Press “Open at 2 a.m.”.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note({ none: 'Nothing is written down. If something happens, you can only ask around.', pencil: 'There\'s a book now, but it\'s written in pencil.', ink: 'Written in ink, numbered lines, with a copy next door.' }[v]); } if (id === 'open') open(); if (id === 'erase') erase(); },
      tick(dt, t) { cam.rotation.y = .5 + Math.sin(t * .8) * .35; },
    };
  },
};
