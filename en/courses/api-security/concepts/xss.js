// Bảng lời nhắn trước tủ: rô-bốt của khách đọc bảng, thấy câu sai bảo nào cũng làm theo.
export default {
  real: 'A message board',
  map: [['A note anyone can pin up', 'Data typed in by users'], ['A robot reading the board for others', 'The victim\'s browser'], ['A clear sleeve on each note', 'Context-aware encoding on display'], ['Obey only notes with the company stamp', 'CSP with a nonce']],
  plain: 'By the lockers is a board anyone can pin notes on. A robot reads it and does whatever a note tells it. Someone pins a nasty one, so the robot opens another person\'s locker. So we sleeve each note: the robot reads, never obeys.',
  kid: ['Why not just ban nasty notes from the board?',
    ['Nasty notes come in a hundred forms. Sleeve every note and you needn\'t spot them.', '“Sleeve them all and done!” Exactly: don\'t guess which is bad, treat every note as words.'],
    ['Input filtering always misses some, so encode at HTML render time and add CSP.', '“Who\'s See-es-pee?” Correct, but it\'s all names. The clear sleeve story is enough.'],
    ['We can ban them. Tear off any note with an odd word, and the board is always clean.', '“What about a kind friend who writes oddly?” You\'d tear the kind one, and reworded nasty ones get in.']],
  gaps: [
    ['Whose robot is it, listening to strangers?', 'It belongs to whoever is looking at the board. It holds their locker key, so whoever it obeys gets in.', 'Pick “Bare”, then press “Robot reads board”.'],
    ['What if we forget to sleeve one note?', 'Add a second layer: the robot obeys only notes with the company stamp. The bare note has none, so it\'s ignored.', 'Compare “Sleeve notes” with “Add stamp”, pressing “Forget one sleeve” each time.'],
    ['Why must the stamp change every time the board opens?', 'A stamp that never changes can be copied onto a nasty note. Keep changing it and they can\'t keep up.', 'Pick “Add stamp”, press read twice and watch the number on the stamp.'],
  ],
  when: ['Showing things others wrote: names, messages, file names', 'Letting customers write formatted text with links', 'Internal pages where staff view customer data'],
  cost: ['A nonce changes on every page load, so whole pages are hard to cache. Static pages use hashes', 'Inline code and third-party tracking tags need cleaning up', 'Customer HTML needs a sanitizing library, kept up to date'],
  numbers: [['A nonce changes', 'on every page load'], ['A nonce should be', '≥ 128 bits'], ['HttpOnly only blocks', 'reading the cookie']],
  say: 'XSS is when a browser runs someone else\'s text as code, with the viewer\'s rights. I let the framework encode by context on display, sanitize customer HTML with a library, and add a CSP with a nonce as a second layer. The cost is cleaning up inline code and harder HTML caching.',
  deep: [
    ['React already encodes, so where are the holes?', 'In the side doors: dangerouslySetInnerHTML, refs writing innerHTML, libraries that build DOM themselves. Check the scheme of customer links yourself and allow only http and https: React 19 finally blocks script ones, older versions don\'t. Data put into a script tag during server rendering needs its own encoding too.'],
    ['Why not just clean it up when saving?', 'At save time you don\'t know where the text will show: HTML body, attribute, URL or email, each needing its own encoding. So keep the original and encode on display. Input validation is still needed, but it does a different job.'],
    ['With HttpOnly cookies, is XSS still scary?', 'Yes. Rogue code can\'t read the cookie, but it calls the API from that very page so the cookie still goes, and it can read a CSRF token on the page. HttpOnly only stops the session being used on another machine.'],
  ],
  quiz: [
    { q: 'A customer\'s name includes a ‹rogue script›, and it runs on the staff page. Where do you fix first?', a: ['Where names show: encode by context', 'Signup form: ban all odd characters', 'Staff cookies: turn on HttpOnly'], ok: 0, why: 'The bug is at display time. Banning odd characters blocks real names while old data and other sources still get through. HttpOnly is worth having, but the rogue code still runs and calls the API.' },
    { q: 'Customers may write descriptions with bold text and links. What\'s safest?', a: ['Write a regex removing known bad tags', 'Encode it all, then decode on display', 'Sanitize with a library\'s allowlist'], ok: 2, why: 'A sanitizer understands HTML nearly like a browser and keeps only listed items. A blocklist regex always misses something. Encoding then decoding puts you back where you started, having done nothing.' },
    { q: 'The team sets a CSP but uses one fixed nonce for every page load. What\'s true?', a: ['Still fine, a long nonce is hard to guess', 'Anyone viewing the source can copy it', 'The browser will block a reused nonce'], ok: 1, why: 'The nonce sits right in the page, so any length can be read. It only helps if it\'s new on each response. Browsers don\'t remember old nonces, so they won\'t block it for you.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14;
    k.platform(10, 5.2, '#ecdcc0', Y);
    // Bảng lời nhắn: 4 chỗ dán, tờ đầu là giấy của hãng
    const SLOT = [[-1, 2.42], [1, 2.42], [-1, 1.3], [1, 1.3]];
    const board = k.build([[G.box(4.3, 2.5, .12, .06), C.woodDark, 0, 1.86, 0], [G.box(4.06, 2.26, .06, .03), '#dcb98a', 0, 1.86, .05], [G.box(4.7, .16, .5, .05), C.mint, 0, 3.2, .05], [G.box(.16, 1, .16, .04), C.woodDark, -1.85, .5, -.05], [G.box(.16, 1, .16, .04), C.woodDark, 1.85, .5, -.05]]);
    board.position.set(-2.35, Y, -1.05); board.rotation.y = .12;
    const paper = (i, text, bg, fg) => { const s = k.sign(text, 1.8, .96, { bg, fg }); board.add(s); s.position.set(SLOT[i][0], SLOT[i][1], .1); return s; };
    const firm = paper(0, 'Company says:\ngreet guests', '#bfe0cf', C.navy); paper(1, 'So clean!\nAn', '#f6e2a8', C.navy); paper(2, 'Chi, don\'t\nforget a hat', '#cfe2ec', C.navy);
    const odd = paper(3, '‹odd\ncommand›', C.purple, '#fff'), oddHome = odd.position.clone();
    const seal = k.sign('4K', .62, .46, { bg: C.yellow, fg: C.navy }); firm.add(seal); seal.position.set(-.8, .5, .16); seal.rotation.z = .14;
    const pouch = (...ids) => { const g = k.build(ids.flatMap(i => [[G.box(1.94, 1.08, .1, .05), '#d8f1f7', SLOT[i][0], SLOT[i][1], .16, { f: 'glass' }], [G.box(1.94, .06, .12, .02), '#ffffff', SLOT[i][0], SLOT[i][1] - .52, .16], [G.box(.06, 1.08, .12, .02), '#ffffff', SLOT[i][0] - .95, SLOT[i][1], .16], [G.box(.06, 1.08, .12, .02), '#ffffff', SLOT[i][0] + .95, SLOT[i][1], .16], [G.box(1.94, .14, .16, .04), C.steel, SLOT[i][0], SLOT[i][1] + .5, .16]])); board.add(g); return g; };
    const bags = pouch(1, 2), bag = pouch(3);
    // Rô-bốt đọc bảng, quàng khăn cùng màu áo Bình
    const bot = k.build([[G.cyl(.4, .46, .2), C.dark, 0, .1, 0], [G.box(.98, .86, .74, .2), C.white, 0, .68, 0], [G.torus(.3, .1), C.pink, 0, 1.16, 0, { rx: Math.PI / 2 }], [G.box(1.06, .74, .8, .2), C.sky, 0, 1.6, 0], [G.box(.84, .46, .05, .1), C.dark, 0, 1.6, .39], [G.cyl(.03, .03, .26, 8), C.steel, 0, 2.08, 0], [G.sph(.09), C.yellow, 0, 2.24, 0], [G.cap(.1, .36), C.sky, -.6, .72, .1, { rx: -.5 }], [G.cap(.1, .36), C.sky, .6, .72, .1, { rx: -.5 }]]);
    const eyes = k.many(G.sph(.1), 2, { glow: true }); bot.add(eyes.mesh); eyes.set(0, -.19, 1.62, .41).set(1, .19, 1.62, .41);
    const chest = k.sign('4K', .6, .4, { bg: C.yellow, fg: C.navy }); bot.add(chest); chest.position.set(0, .68, .39);
    const mouth = k.sign('', 2.5, .78, { bg: C.white, fg: C.navy }); mouth.position.set(1.15, 3.2, .1); mouth.visible = false;
    const ring = k.build([[G.box(2, .07, .06, .02), C.mint, 0, .53, 0], [G.box(2, .07, .06, .02), C.mint, 0, -.53, 0], [G.box(.07, 1.13, .06, .02), C.mint, -.98, 0, 0], [G.box(.07, 1.13, .06, .02), C.mint, .98, 0, 0]]); board.add(ring);
    // Người lạ, Bình và tủ số 12 của Bình
    const thief = k.person(C.purple, { hat: 'cap', hatColor: C.dark }); thief.position.set(-4.3, Y, 1.75); thief.rotation.y = .8;
    const binh = k.person(C.pink, { hair: '#5a3a2a' }); binh.position.set(3.2, Y, 1.75); binh.rotation.y = -.5;
    const cab = k.build(() => { const p = [[G.box(2.5, .12, .9, .04), C.steel, 0, .06, 0], [G.box(2.5, 2.5, .08, .03), '#5b6d67', 0, 1.34, -.4], [G.box(2.6, .14, 1, .05), C.mint, 0, 2.62, 0]]; for (const x of [-1.22, 0, 1.22]) p.push([G.box(.1, 2.5, .86, .03), C.white, x, 1.34, 0]); for (const y of [.14, 1.34]) p.push([G.box(2.5, .1, .86, .03), C.white, 0, y, 0]); for (const [x, y] of [[.61, 1.96], [-.61, .74], [.61, .74]]) p.push([G.box(1.1, 1.1, .08, .04), C.sky, x, y, .4], [G.box(.07, .3, .1, .03), C.steel, x + .38, y, .46]); return p; });
    cab.position.set(3.55, Y, -.95); cab.rotation.y = -.16;
    const door = k.build([[G.box(1.1, 1.1, .08, .04), C.pink, .55, 0, 0], [G.box(.07, .3, .1, .03), C.steel, .93, 0, .06]]); cab.add(door); door.position.set(-1.16, 1.96, .4);
    const num = k.sign('12', .56, .46, { bg: C.white, fg: C.navy }); door.add(num); num.position.set(.45, .08, .05);
    const box = k.crate(C.orange, .6);

    let mode = 'raw', ran = 0, seen = 0, code = '4K', turn = 0;
    const inCab = cab.localToWorld(new THREE.Vector3(-.61, 1.42, .05)), HOME = [.75, Y, .1, -.62];
    k.explain(board, 'A message board', () => mode === 'raw' ? 'company orders and customer words are pinned together and look the same.' : 'customer words sit in a clear sleeve, so they\'re only words to read.', { y: 3.42 });
    const bl = k.explain(bot, 'Binh\'s robot', () => mode === 'csp' ? 'the browser. It only obeys notes whose stamp matches the one on its chest.' : 'the browser. It reads the board for Binh, and also holds Binh\'s locker key.', { y: 2.42 });
    k.explain(thief, 'Stranger', 'only needs to pin one note on the board, without touching a locker.', { y: 1.4 });
    k.explain(binh, 'Binh', 'just opens the board to look, pressing nothing.', { y: 1.35 });
    k.explain(cab, 'Binh\'s locker', 'locker 12 opens with the key the robot is holding.', { y: 2.75 });

    const stats = () => { k.stat('read', `${seen}/4`); k.stat('run', ran, ran ? 'bad' : ''); k.stat('box', ran ? 'Gone' : 'All there', ran ? 'bad' : 'good'); };
    const look = c => { eyes.color(0, c); eyes.color(1, c); };
    const wrap = () => { bags.visible = bag.visible = mode !== 'raw'; seal.visible = chest.visible = mode === 'csp'; };
    const reset = () => {
      seen = ran = 0; wrap(); look(C.mint); mute(); ring.visible = false; odd.set('‹odd\ncommand›'); odd.position.copy(oddHome); odd.scale.setScalar(1); odd.visible = false; bag.visible = false;
      bot.position.set(HOME[0], HOME[1], HOME[2]); bot.rotation.y = HOME[3]; door.rotation.y = 0; box.position.copy(inCab); box.rotation.y = 0; binh.rotation.y = -.5; stats();
    };
    const mute = () => { mouth.visible = false; bl.show(true); }, speak = (t, bg) => { mouth.visible = true; bl.show(false); mouth.set(t, bg); };
    const aim = i => { ring.visible = true; ring.position.set(SLOT[i][0], SLOT[i][1], .22); seen++; stats(); };
    const read = forget => k.run(async () => {
      reset(); code = 'KMRTX'[turn % 5] + (2 + turn * 3 % 8); turn++; seal.set(code); chest.set(code);
      k.note('A stranger pins one more note to the board.');
      const from = board.worldToLocal(new THREE.Vector3(-4, Y + 1.1, 2.1)); odd.visible = true;
      await k.tween(850, t => { odd.position.lerpVectors(from, oddHome, t); odd.position.y += Math.sin(t * Math.PI) * .5; odd.scale.setScalar(.45 + .55 * t); });
      const safe = mode !== 'raw' && !forget;
      if (safe) { bag.visible = true; bag.position.y = 1.4; await k.move(bag, { y: 0 }, 420, k.ease.out); k.note('As it goes up, every customer note goes into a clear sleeve.'); await k.wait(650); }
      else if (forget) { k.note('Someone rushed and forgot to sleeve this one.', 'bad'); await k.wait(850); }
      aim(0); speak(mode === 'csp' ? `Stamp ${code} OK
Hello!` : 'Yes, sir:\nHello!', '#bfe0cf'); k.note(mode === 'csp' ? 'The company note has the right stamp: the robot obeys.' : 'Whatever the company note says, the robot does.'); await k.hop(bot, {}, .22, 420); await k.wait(700);
      aim(1); speak('“So clean!”'); k.note('An\'s and Chi\'s words: just read aloud.'); await k.wait(620);
      aim(2); speak('“Don\'t forget a hat”'); await k.wait(620);
      aim(3);
      if (safe) { speak('“‹odd command›”'); k.note('Through the sleeve it only sees words, so it just reads them.', 'good'); await k.wait(1500); ring.visible = false; k.note(mode === 'csp' ? 'No problem. Press “Forget one sleeve” to see the second layer.' : 'All four read, and Binh\'s locker stays shut.', 'good'); return; }
      if (mode === 'csp') { speak('No stamp?\nNo!', C.yellow); k.note(`It lacks stamp ${code}, so it's ignored. If the company asks, it reports back.`, 'good'); await k.shake(bot, 700, .07); await k.wait(900); ring.visible = false; k.note('Forgot the sleeve and still safe, thanks to the second layer.', 'good'); return; }
      look(C.red); odd.set('‹odd\ncommand›', C.red, '#fff'); speak('Yes, sir!', C.red); k.note('It looks like an order, so the robot just obeys!', 'bad'); await k.shake(bot, 650, .06); ring.visible = false;
      await k.wait(350); mute(); await k.move(bot, { x: 2, z: .5, ry: 2.2 }, 620);
      ran = 1; k.note('It holds Binh\'s key, so it can open Binh\'s locker.', 'bad'); await k.move(door, { ry: -2 }, 420); stats(); binh.rotation.y = 2.9;
      await k.hop(box, { x: -3.35, y: Y, z: 1.95 }, 2.1, 1150); k.puff([-3.35, .5, 1.95], { color: C.orange, n: 10 });
      k.note('Binh only opened the board to look, and lost things.', 'bad');
    });
    const setMode = m => { mode = m; k.run(async () => reset()); };
    setMode('raw');

    return {
      fit: { center: [-.05, 1.65, .2], box: [9.7, 3.9, 4.2], az: .1, pol: 1.16, tall: { box: [9.7, 3.6, 3.6], az: .06, pol: 1.12 } },
      stats: [['read', 'Notes read'], ['run', 'Odd orders run'], ['box', 'Binh\'s things']],
      controls: [
        { type: 'seg', id: 'mode', options: [['raw', 'Bare'], ['wrap', 'Sleeve notes'], ['csp', 'Add stamp']], value: 'raw' },
        { type: 'btn', id: 'read', label: 'Robot reads board', main: true },
        { type: 'btn', id: 'forget', label: 'Forget one sleeve' },
      ],
      hello: 'Someone is about to pin an odd note. Press “Robot reads board”.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ raw: 'Bare: the robot can\'t tell words from orders.', wrap: 'Customer words now sit in clear sleeves. Let it read again.', csp: 'Sleeved, and only notes with the company stamp are obeyed.' }[v]); }
        if (id === 'read') read(false);
        if (id === 'forget') { if (mode === 'raw') k.note('Everything\'s bare now, so there\'s no sleeve to forget.'); else read(true); }
      },
      tick(dt, t) { thief.children[0].position.y = Math.abs(Math.sin(t * 2)) * .03; },
    };
  },
};
