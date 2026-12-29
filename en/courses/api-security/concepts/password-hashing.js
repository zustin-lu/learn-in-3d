// Cuốn sổ mật khẩu bị chép mất, và cái máy xay chỉ đi một chiều. Mọi con số tốc độ chỉ minh họa thứ tự độ lớn.
export default {
  real: 'The book at the counter',
  map: [['The book gets copied', 'The users table in the database'], ['A one-way grinder', 'Password hash (Argon2id)'], ['A personal pinch of salt', 'Random salt, stored with the hash'], ['Grinding slowly on purpose', 'Cost settings: RAM and rounds']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'I don\'t write your password in my book. I put it in a grinder, turn it into a strange mark and write only the mark. A thief with the book can\'t read it. Next time you say it, I grind again and compare.',
  kid: ['What if the thief has the very same grinder?',
    ['Then they must guess whole passwords and grind each. It is slow, so that takes ages.', '“Guessing till they\'re old!” Yes, as long as the password isn\'t too easy.'],
    ['Then they can brute force it, but Argon2id has a high cost, so each try is pricey.', '“Is Argon a gas?” Correct, but she can\'t follow. Just tell her about the slow grinder.'],
    ['No worry, my grinder is a secret one, so no thief can ever have one just like it.', '“What if the thief finds out?” Everyone knows how it grinds. Safety comes from slowness and hard passwords, not hiding.']],
  gaps: [
    ['What if two kids pick the same password?', 'They grind to the same mark, so one leak is two. So each kid gets their own pinch of salt before grinding.', 'Pick “Fast grind” and look at An\'s and Binh\'s lines.'],
    ['If it grinds slowly, do I wait long?', 'You grind once, less than a blink. The thief has to grind billions of times, so the thief suffers.', 'Pick “Salt + slow grind” and press “An logs in”.'],
    ['If I forget my password, will you read it back?', 'I can\'t, because I don\'t know it either. I help you set a new one. A place that can read it back stores it wrong.'],
  ],
  when: ['Apps that keep customers\' passwords themselves', 'PINs and recovery codes (with try limits)', 'Old tables with plain MD5 or SHA-256 needing upgrade'],
  cost: ['Each login costs CPU and RAM, and floods can jam it', 'As hardware gets faster you must raise the cost', 'For very easy passwords, slow hashing only buys time'],
  numbers: [['Argon2id per OWASP', '19 MiB, 2 rounds'], ['bcrypt only takes', '72 bytes'], ['Minimum length with no second factor', '15 characters']],
  say: 'I assume the database will leak one day, so I keep no passwords, only Argon2id hashes with a salt per person. It\'s slow and RAM-hungry on purpose so every guess is costly. The cost is heavier logins, so I limit attempts and block known leaked passwords.',
  deep: [
    ['Why not just use SHA-256?', 'SHA-256 is built to run really fast, and a graphics card does billions a second. A password function must be slow and RAM-hungry. But for long random API keys SHA-256 is fine, since nobody can guess them.'],
    ['Must the salt be hidden? How is pepper different?', 'Salt sits right beside the hash and needs no hiding: it makes identical passwords give different marks and makes precomputed tables useless. Pepper is one shared key kept outside the database, so a database leak alone isn\'t enough to guess. The catch: changing a pepper is a pain.'],
    ['An old table holds MD5. How do you migrate?', 'Don\'t wait for each login. Wrap Argon2id over the MD5 values for the whole table and mark them as old, then rehash straight from the password at the next correct login. Remember to delete the MD5 column, in old backups too.'],
  ],
  quiz: [
    { q: 'Your team uses bcrypt, and customers like long sentences with accented letters. What to watch?', a: ['bcrypt only reads the first 72 bytes', 'bcrypt doesn\'t make its own salt', 'bcrypt rejects accented characters'], ok: 0, why: 'Accented letters take 2 to 3 bytes, so long sentences hit 72 early and the rest is dropped or the library errors. bcrypt makes the salt itself and stores it in the output, and accented letters are just bytes.' },
    { q: 'The hash table leaked. All use per-user salts and Argon2id. What now?', a: ['Nothing, since hashes can\'t be reversed', 'Tell customers, force resets, end sessions', 'Replace all salts, keep the same passwords'], ok: 1, why: 'Slow hashing only buys time, and easy passwords will still be guessed. Changing salts needs the original password to rehash, which you don\'t keep.' },
    { q: 'At rush hour, Argon2id on the login page maxes out the CPU. What first?', a: ['Switch to salted SHA-256 to lighten the load', 'Cache correct passwords in Redis for an hour', 'Limit attempts and concurrent hashes'], ok: 2, why: 'Blocking junk tries at the door and queuing the hashing lets the machine breathe while passwords stay safe. Salted SHA-256 is still too fast, and passwords in Redis just rebuild the old book.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, P = Math.PI, INK = '#4c4a5c';
    k.platform(11.5, 5.2, '#e2d6bf', Y);
    const WHO = [['An', C.pink], ['Binh', C.sky], ['Cuc', C.orange]];
    const BOOK = { plain: ['kitten', 'kitten', 'rain on a tin roof'], fast: ['7f3a…c1', '7f3a…c1', 'e905…4d'], slow: ['k9 + 1d8e…', 'x4 + b07c…', 'm2 + 63fa…'] };
    // Máy xay: bỏ chữ vào phễu, ra dấu vân tay ở đế
    const mill = (c, x, z, s) => {
      const g = k.build([[G.box(1.3, .8, 1.05, .14), c, 0, .4, 0], [G.cyl(.36, .46, .16), C.steel, 0, .86, 0, { f: 'metal' }], [G.lathe([[.34, .92], [.52, 1.9], [.49, 1.9], [.31, .92]]), C.sky, 0, 0, 0, { f: 'glass' }], [G.torus(.51, .05), c, 0, 1.92, 0, { rx: P / 2 }],
        [G.cyl(.34, .34, .05, 32), C.paper, 0, .42, .52, { rx: P / 2 }], ...[.07, .14, .21].map(r => [G.torus(r, .02, P), INK, 0, .42, .56]), ...[-.21, -.14, -.07, .07, .14, .21].map(a => [G.box(.04, .15 - Math.abs(a) * .3, .03, .01), INK, a, .42 - (.15 - Math.abs(a) * .3) / 2, .56])]);
      const bits = k.build([[G.box(.5, .04, .1, .01), C.steel, 0, .02, 0], ...Array.from({ length: 9 }, (_, i) => [G.box(.13, .13, .13, .02), [C.yellow, C.pink, C.mint][i % 3], Math.cos(i * 2.1) * (.12 + i * .025), .1 + i * .07, Math.sin(i * 2.1) * (.12 + i * .025), { rx: i, rz: i * 2 }])]);
      g.add(bits); bits.position.y = .98; g.position.set(x, Y, z); g.scale.setScalar(s); return { g, bits, v: 0 };
    };
    const own = mill(C.mint, -3.35, -.35, 1.12), his = mill(INK, 3.1, 1.75, .8);
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.position.set(-5, Y, 1); an.rotation.y = .9; an.scale.setScalar(1.15);
    const thief = k.person(INK, { hat: 'cap', hatColor: INK }); thief.scale.setScalar(1.15);
    // Lọ muối
    const salt = k.build([[G.cyl(.24, .3, .62, 20), C.white, 0, .31, 0], [G.dome(.25), C.steel, 0, .62, 0], [G.box(.3, .2, .03, .01), C.sky, 0, .32, .28]]);
    // Cuốn sổ mở trên giá, ba dòng
    const book = k.build([[G.box(3.7, 2.45, .12, .06), C.woodDark, 0, 1.75, 0], [G.box(3.5, 2.27, .06, .03), C.paper, 0, 1.75, .06], [G.box(.12, 1.2, .12, .03), C.wood, -1.4, .6, -.1], [G.box(.12, 1.2, .12, .03), C.wood, 1.4, .6, -.1], [G.box(3.3, .14, .5, .04), C.wood, 0, .5, .12]]);
    book.position.set(-.3, Y, -1.35);
    const rows = WHO.map(([n, c], i) => { const y = 2.47 - i * .72, a = k.sign(n, .9, .6, { bg: c, size: .36 }), v = k.sign('', 2.35, .6, { size: .4 }); book.add(a, v); a.position.set(-1.2, y, .1); v.position.set(.5, y, .1); return v; });
    // Ba tủ của ba người
    const bank = k.build([[G.box(3, 2.1, .9, .06), C.white, 0, 1.05, 0], ...[0, 1, 2].flatMap(i => [[G.box(.82, 1.72, .04, .02), C.dark, -.94 + i * .94, 1.05, .45], [G.box(.42, .36, .2, .03), C.wood, -.94 + i * .94, .42, .5]])]);
    bank.position.set(3.95, Y, -1.45);
    const doors = WHO.map(([n, c], i) => { const d = k.build([[G.box(.84, 1.74, .07, .03), c, .42, .87, 0], [G.box(.06, .26, .1, .02), C.white, .72, .8, .05]]), s = k.sign(n, .7, .4, { bg: 'none', size: .34 }); d.add(s); s.position.set(.42, 1.42, .045); bank.add(d); d.position.set(-1.36 + i * .94, .18, .66); return d; });
    // Thứ bay đi bay lại
    const tag = k.sign('kitten', 1.25, .5, { bg: C.pink }), copy = k.sign('', 2.05, 1.2, { bg: C.paper }), guess = k.sign('', 1.5, .5, { bg: C.dark, fg: '#fff' });
    const N = 14, cards = k.many(G.box(.46, .3, .04, .01), N, { color: C.yellow }), feed = k.path([[5, .5, 2.1], [4.6, 2.5, 2], [3.1, 1.85, 1.75]], { tension: .5 });

    let mode = 'plain', opened = 0;
    const RATE = { plain: 'no guessing', fast: 'billions', slow: 'a few thousand' }, GRIND = { plain: 'no grinding', fast: 'almost 0', slow: '~0.05 s' };
    k.explain(own.g, 'Grinder', () => mode === 'plain' ? 'sits unused, so passwords go into the book as written.' : 'put words in and a mark comes out. A mark can\'t turn back into words.', { y: 2.75 });
    k.explain(book, 'The book at the counter', () => ({ plain: 'writes the password as is. Anyone flipping the book can read it.', fast: 'only marks. But An and Binh share a password, so their marks match.', slow: 'the salt is written next to the mark. No need to hide it, just make each one different.' })[mode], { y: 3.2 });
    k.explain(bank, 'Customers\' lockers', () => mode === 'fast' ? 'Cuc picked a long, unusual password, so it\'s far harder to guess than the other two.' : 'whoever says the right password gets that locker.', { y: 2.35 });
    k.explain(thief, 'Thief', () => mode === 'plain' ? 'just copying the book finishes the job.' : 'even with the book, must guess whole passwords and grind each. Guesses per second are estimates.', { y: 1.5 });
    const sl = k.explain(salt, 'Salt', 'a different pinch for each person, so the same password gives a different mark.', { y: 1.15 });

    const stats = () => { k.stat('grind', GRIND[mode]); k.stat('rate', RATE[mode], mode === 'slow' ? 'good' : 'bad'); k.stat('open', opened + '/3', opened ? 'bad' : ''); };
    const paint = () => rows.forEach((r, i) => r.set(BOOK[mode][i], mode === 'fast' && i < 2 ? C.yellow : C.white));
    const reset = () => {
      opened = 0; own.v = his.v = 0; own.bits.visible = his.bits.visible = false; tag.visible = copy.visible = guess.visible = false; for (let i = 0; i < N; i++) cards.hide(i);
      doors.forEach(d => { d.rotation.y = 0; k.state(d, null); }); thief.position.set(1.3, Y, 1.75); thief.rotation.y = -.3; salt.position.set(-4.75, Y, -1.2); salt.rotation.z = 0; paint(); stats();
    };
    const grind = (m, on) => { m.v = on ? (mode === 'slow' ? 3.2 : 24) : 0; m.bits.visible = on; };
    const swing = (i, bad) => { if (bad) { opened++; stats(); k.state(doors[i], 'hot'); rows[i].set(BOOK[mode][i], C.red, '#fff'); } return k.move(doors[i], { ry: -1.9 }, 520, k.ease.out); };

    const steal = () => k.run(async () => {
      reset(); k.note('At midnight a thief copies the whole book.', 'bad');
      copy.set(BOOK[mode].map((v, i) => WHO[i][0] + ': ' + v).join('\n')); copy.visible = true; copy.position.set(-.3, 1.9, -1.1); copy.scale.setScalar(1.6);
      await Promise.all([k.move(copy, { s: 1 }, 900), k.hop(copy, { x: -.4, y: .88, z: 1.9 }, .7, 900)]); await k.wait(450);
      if (mode === 'plain') {
        k.note('Passwords are written in plain text, so one look is enough.', 'bad'); await k.wait(700);
        for (let i = 0; i < 3; i++) { k.puff([3 + i * .94, 1.6, -.7], { color: C.red, n: 7 }); await swing(i, true); }
        k.note('All three lockers are lost. So is anywhere else using the same password.', 'bad'); return;
      }
      guess.visible = true; guess.position.set(3.25, 2.05, 1.95); grind(his, true);
      if (mode === 'fast') {
        k.note('Marks can\'t be reversed, so the thief guesses and grinds.');
        const W = ['hoa', 'blue sea', 'goldfish', 'oh dear', 'bread', 'summer', 'fish', 'bicycle']; let last = -1;
        await k.tween(2600, t => { for (let i = 0; i < N; i++) { const p = (t * 7 + i / N) % 1; feed.at(p, tag.position); cards.set(i, tag.position.x, tag.position.y, tag.position.z, Math.min(1, (1 - p) * 6), p * 9); } const j = t * 34 | 0; if (j !== last) { last = j; guess.set(W[j % 8]); } }, k.ease.lin);
        for (let i = 0; i < N; i++) cards.hide(i); grind(his, false); guess.set('kitten', C.red, '#fff'); k.puff([3.1, 2, 1.75], { color: C.yellow, n: 12 });
        k.note('Fast grinding allows billions of tries a second. “kitten” hits!', 'bad'); await k.wait(900);
        k.note('Two identical marks: guess one, open two lockers.', 'bad'); await swing(0, true); await swing(1, true); return;
      }
      k.note('Still guessable, but each grind is slow and costly.');
      for (const [i, w] of ['hoa', 'goldfish'].entries()) {
        guess.set(w); await k.tween(420, t => { feed.at(t, tag.position); cards.set(0, tag.position.x, tag.position.y, tag.position.z, Math.min(1, (1 - t) * 6), t * 3); }); cards.hide(0);
        await k.wait(1000); guess.set('no match'); k.puff([3.1, 1.9, 1.75], { color: C.gray, n: 6, grow: true, g: -.4 }); await k.wait(450);
        if (!i) k.note('Everyone\'s salt differs, so each person must be guessed separately.');
      }
      grind(his, false); k.note('About a million times slower: time to tell customers to change. Easy passwords still fall.', 'good');
    });

    const login = () => k.run(async () => {
      reset(); tag.set('kitten', C.pink); tag.visible = true; tag.position.set(-4.8, 1.7, 1.2); k.note('An types a password to open the locker.'); await k.wait(400);
      const to = { x: .2, y: 2.62, z: -1 };
      if (mode === 'plain') { await k.hop(tag, to, .8, 1000); tag.visible = false; rows[0].set(BOOK.plain[0], C.mint, '#fff'); k.note('Compared straight with the text in the book. Handy for An, and for thieves.'); await swing(0); return; }
      if (mode === 'slow') { k.note('Take An\'s own pinch of salt and sprinkle it in.'); k.hop(salt, { x: -3.95, y: 2.75, z: -.3 }, .4, 650); await k.tween(650, t => { salt.rotation.z = -2.1 * t; }); k.puff([-3.4, 2.7, -.3], { color: '#ffffff', n: 16, up: .3, spread: .4, size: .05 }); await k.wait(300); }
      await k.hop(tag, { x: -3.35, y: 2.3, z: -.3 }, .8, 750); tag.visible = false; grind(own, true); if (mode === 'slow') { k.move(salt, { x: -4.75, y: Y, z: -1.2, rz: 0 }, 700); k.note('The grinder runs a bit slowly. An doesn\'t notice.'); }
      await k.wait(mode === 'slow' ? 1300 : 350); grind(own, false);
      tag.set(BOOK[mode][0], C.yellow); tag.visible = true; tag.position.set(-3.35, .7, .6); await k.hop(tag, to, .9, 950); tag.visible = false;
      rows[0].set(BOOK[mode][0], C.mint, '#fff'); k.puff([.2, 2.6, -1], { color: C.mint, n: 10 }); await swing(0); k.note('The marks match: it\'s An. The book never holds the password.', 'good');
    });
    const setMode = m => { mode = m; k.state(own.g, m === 'plain' ? 'dim' : null); k.state(salt, m === 'slow' ? null : 'ghost'); his.g.visible = m !== 'plain'; sl.show(m === 'slow'); k.run(async () => reset()); };
    setMode('plain');

    return {
      fit: { center: [0, 1.45, 0], box: [11, 3.5, 4.4], az: .1, pol: 1.04, tall: { center: [0, 1.1, 0], box: [11, 3.7, 3.6], az: .06, pol: 1 } },
      stats: [['grind', 'One grind'], ['rate', 'Guesses per second'], ['open', 'Lockers broken']],
      controls: [
        { type: 'seg', id: 'mode', options: [['plain', 'Plain text'], ['fast', 'Fast grind'], ['slow', 'Salt + slow grind']], value: 'plain' },
        { type: 'btn', id: 'steal', label: 'Book gets copied', main: true },
        { type: 'btn', id: 'login', label: 'An logs in' },
      ],
      hello: 'The book stores passwords as written. Press “Book gets copied” to see what\'s lost.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ plain: 'Plain text: anyone flipping the book can read it.', fast: 'The book has only marks. Look at An and Binh: identical.', slow: 'Own salt and slow grinding added. The numbers are estimates. Copy the book again.' }[v]); }
        if (id === 'steal') steal(); if (id === 'login') login();
      },
      tick(dt, t) { own.bits.rotation.y += dt * own.v; his.bits.rotation.y += dt * his.v; an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
