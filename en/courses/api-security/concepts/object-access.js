export default {
  real: 'Numbered lockers',
  map: [['The wristband of a logged-in person', 'Knowing who you are (authentication)'], ['The locker number on the slip', 'An ID in the path or the request body'], ['A book of who owns which locker', 'The owner_id column in the database'], ['Check the book on every opening', 'Object-level authorization (stops BOLA)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'You leave your bag in locker 12. Someone changes their slip to 12 to take it. So every time a locker opens, I check the book to see whose it is. If it isn\'t your name, I don\'t open it.',
  kid: ['Their wristband is real, so why won\'t you open it?',
    ['The wristband only says who they are. This locker has your name, so they can\'t open it.', '“Right, everyone only takes their own things!”'],
    ['Because authentication passes, but authorization on that exact object fails.', '“Who\'s Authen?” Correct, but Na only needs this: knowing your name, I still check whose locker.'],
    ['Because their wristband is a fake, and if I look closely I can see the color is different.', '“But they came in properly?” The wristband is real. The wrong part is the locker number.']],
  gaps: [
    ['If locker numbers are very long and hard to guess, are we safe?', 'No. Guessing gets harder, but numbers still leak in photos or messages. Without checking the book, anyone with it can open.', 'Pick “Check wristband” and “Hard to guess”, then press “Change slip number”.'],
    ['Why say “no such locker” and not “that\'s someone else\'s”?', 'That tells them the locker has things in it. Just say not found and they learn nothing.', 'Pick “Check the book”, then press “Change slip number”.'],
    ['Can\'t you just check the book once at the door?', 'No. The next slip may carry another number. Every opening asks again: whose locker is this?'],
  ],
  when: ['Every API that takes an ID from outside: view, edit, delete', 'Downloads, invoices and photos are owned things too', 'IDs sent in the request body, or a whole list of IDs'],
  cost: ['Every query gets an owner condition, so index the right column', 'Easy to miss one spot, so put it in one shared layer', 'Test every API: A asking for B\'s things is refused'],
  numbers: [['Rank in OWASP API Top 10', 'Number 1 (2023)'], ['Answer when not the owner', '404 or 403'], ['Random part of a UUIDv4', '122 bits']],
  say: 'Login only says who\'s calling. For every outside ID, I filter by owner right in the query (id and owner_id), and return 404 if no row comes back. I put this in one shared layer, with an “A asks for B\'s things” test. UUIDs only make guessing harder, they don\'t replace the check.',
  deep: [
    ['Return 403 or 404?', '404 also hides whether the item exists, good when that fact alone is information. 403 is clearer when the caller already knows it exists, like a colleague who can view but not edit. If you pick 404, the body and timing must match a truly missing item, or it can still be probed.'],
    ['Is switching everything to UUIDs enough?', 'No. UUIDs leak through logs, screenshots, shared links, or another list API that returns them. They only slow down bulk probing. UUIDv7 even holds the creation time, so it\'s even less of a secret.'],
    ['If ownership is checked and there\'s still a hole, where is it usually?', 'In nested things: you check who owns the order but not that the attachment belongs to it. Or you check in one query and edit in another, and the owner changes in between. The safe way is to put the owner condition into the UPDATE itself and see how many rows changed.'],
  ],
  quiz: [
    { q: 'A logged-in customer views order 1042. Changing it to 1043 shows someone else\'s order. What\'s the fix?', a: ['Require a new login before viewing', 'Filter by owner right in the query', 'Hide the order number in the app'], ok: 1, why: 'Login was right. What\'s missing is asking whose order this is. Logging in again gives the same person. With the number hidden on screen, customers can still edit the request.' },
    { q: 'The team switches IDs to UUIDs and drops the owner check. An invoice link is forwarded by mistake. What happens?', a: ['Anyone logged in with the link sees it', 'It breaks, as UUIDs are tied to a user', 'Only the owner sees it, UUIDs are safe'], ok: 0, why: 'Hard to guess doesn\'t mean allowed. A UUID is just a long number that says nothing about the owner and isn\'t tied to any account. With no check, having the number is enough.' },
    { q: 'An open-many API gets lockers 12, 13, 14. The caller only owns 12. What\'s the right check?', a: ['Check the first, and if it\'s right, open all', 'Check the customer role, then open all', 'Check each locker, never open others\''], ok: 2, why: 'Each ID is an item with its own owner, so check each. Checking the first lets the other two slip through. Everyone has the “customer” role, and it says nothing about whose locker is whose.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, W = 1.24, H = 1.42, LX = .1, LZ = -1.3, F = LZ + .45;
    k.platform(11, 4.6, '#f6e2c4', Y);
    // Dãy tủ 2 hàng 4 cột, rỗng thật bên trong
    const at = i => [LX + (i % 4 + .5) * W, Y + .14 + (i < 4 ? 1.5 : .5) * H], shell = [[G.box(W * 4 + .16, H * 2 + .2, .08, .03), C.navy, LX + W * 2, Y + H + .12, LZ - .42], [G.box(W * 4 + .3, .14, 1.08, .04), C.mint, LX + W * 2, Y + H * 2 + .24, LZ]];
    for (let i = 0; i < 5; i++) shell.push([G.box(.09, H * 2 + .2, .9, .02), C.blue, LX + i * W, Y + H + .12, LZ]);
    for (let i = 0; i < 3; i++) shell.push([G.box(W * 4 + .1, .09, .9, .02), C.blue, LX + W * 2, Y + .14 + i * H, LZ]);
    const door = (c, x = 0, y = 0, z = 0) => [[G.box(W - .1, H - .1, .07, .04), c, x, y, z], [G.box(.07, .26, .06, .02), C.dark, x + W * .36, y - .24, z + .05]];
    for (let i = 0; i < 8; i++) if (i !== 1 && i !== 2) shell.push(...door(C.white, at(i)[0], at(i)[1], F));
    k.build(shell);
    const SEQ = [11, 12, 13, 14, 15, 16, 17, 18], RND = ['t4Wm', 'k7Qz', 'x9Fe', 'b2Ra', 'h5Tn', 'v8Lc', 'n3Yd', 'q6Pj'];
    const nums = SEQ.map((n, i) => { const s = k.sign(n, 1.06, .7, { bg: 'none' }); s.position.set(at(i)[0], at(i)[1] + .16, F + .045); return s; });
    // Cửa tủ An (vàng) và tủ Chi (hồng) có bản lề
    const hinged = (i, c) => { const g = k.build(door(c, W / 2 - .05)); g.position.set(at(i)[0] - W / 2 + .05, at(i)[1], F); g.add(nums[i]); nums[i].position.set(W / 2 - .05, .16, .045); return g; };
    const dA = hinged(1, C.yellow), dB = hinged(2, C.pink);
    const bag = k.build([[G.box(.56, .64, .34, .14), C.yellow, 0, .32, 0], [G.box(.4, .28, .12, .06), C.orange, 0, .22, .2], [G.torus(.12, .035), C.woodDark, 0, .68, 0]]);
    const bear = k.build([[G.sph(.27), C.woodDark, 0, .26, 0], [G.sph(.16), C.wood, 0, .26, .15], [G.sph(.22), C.woodDark, 0, .63, 0], [G.sph(.09), C.woodDark, -.16, .81, 0], [G.sph(.09), C.woodDark, .16, .81, 0], [G.sph(.09), C.wood, 0, .59, .17], [G.sph(.032, 8), C.dark, -.08, .69, .19], [G.sph(.032, 8), C.dark, .08, .69, .19], [G.sph(.1), C.woodDark, -.25, .32, .1], [G.sph(.1), C.woodDark, .25, .32, .1], [G.box(.2, .09, .06, .03), C.pink, 0, .45, .2]]);
    const inA = [at(1)[0], at(1)[1] - .56, LZ], inB = [at(2)[0], at(2)[1] - .56, LZ];
    // Quầy của máy chủ và cuốn sổ chủ tủ
    const desk = k.build([[G.box(1.5, .86, .8, .08), C.white, 0, .43, 0], [G.box(1.66, .1, .94, .04), C.wood, 0, .9, 0], [G.box(1.2, .4, .03, .02), C.mint, 0, .43, .41]]); desk.position.set(-1.25, Y, .3);
    const guard = k.person(C.mint, { hat: 'cap', hatColor: C.navy }); guard.position.set(-1.25, Y + .5, -.4);
    const book = k.build([[G.box(1.95, 1.72, .1, .05), C.wood, 0, 2.12, 0], [G.cyl(.05, .05, 2.4, 10), C.woodDark, -.8, 1.2, -.07], [G.cyl(.05, .05, 2.4, 10), C.woodDark, .8, 1.2, -.07]]); book.position.set(-3, Y, -1.5); book.rotation.y = .12;
    const page = k.sign('', 1.74, 1.5, { bg: '#fff6df' }); book.add(page); page.position.set(0, 2.12, .07);
    // An, phiếu và câu trả lời
    const an = k.person(C.yellow, { hair: '#4b2f2a' }); an.position.set(-4.65, Y, .5); an.rotation.y = .8;
    k.build([[G.torus(.27, .05), C.mint, -4.65, Y + .34, .5, { rx: Math.PI / 2 }]]);
    const slip = k.sign('', 1.5, 1.2, { bg: C.yellow }), res = k.sign('', 1.5, 1.05, { bg: C.white }), SL = [-3.45, .95, 1.5], DK = [-1.25, .98, 1.2];
    const eq = k.label(book, 'Chi isn\'t An', { y: 3.5, tone: 'hot' }).show(false), stolen = k.label(bear, 'Chi\'s things', { y: 1, tone: 'hot' }).show(false), wire = k.path([[-1.25, 1.5, .3], [at(2)[0], at(2)[1], F + .2]], { lift: .9 }), wireA = k.path([[-1.25, 1.5, .3], [at(1)[0], at(1)[1], F + .2]], { lift: .9 });

    let mode = 'no', id = 'seq', open = 0, wrong = 0, look = 0;
    const own = () => id === 'seq' ? 12 : 'k7Qz', his = () => id === 'seq' ? 13 : 'x9Fe';
    k.explain(an, 'An logged in', 'a real wristband. The server knows for sure this is An.', { y: 1.36, tone: 'good' });
    k.explain(desk, 'Server', () => mode === 'no' ? 'opens on seeing a real wristband, without asking whose locker.' : 'checks the wristband, then the book to see whose locker this is.', { y: -.45, z: .9 });
    const bl = k.explain(book, 'Owner book', () => mode === 'no' ? 'it\'s there, but nobody opens it to look.' : 'each locker has one owner. Every opening checks it.', { y: 3.08 });
    k.explain(dA, 'An\'s', () => `number ${own()}. An rents this locker, so can open it.`, { x: W / 2 - .45, y: 1.05, tone: 'yel' });
    k.explain(dB, 'Chi\'s', () => `number ${his()}. Chi keeps a teddy bear in here.`, { x: W / 2 + .5, y: 1.05 });
    const stats = () => { k.stat('open', open, open > wrong ? 'good' : ''); k.stat('look', look); k.stat('bad', wrong, wrong ? 'bad' : ''); };
    const list = (mark = '') => page.set([[own(), 'An'], [his(), 'Chi'], [id === 'seq' ? 14 : 'b2Ra', 'Binh']].map(r => (r[1] === mark ? '▸ ' : '') + r.join(': ')).join('\n'), mark ? C.yellow : '#fff6df');
    const put = (o, p, s = 1) => { o.position.set(...p); o.scale.setScalar(s); };
    const reset = () => {
      open = wrong = look = 0; dA.rotation.y = dB.rotation.y = guard.rotation.y = 0; put(bag, inA, .95); put(bear, inB, .95); put(slip, SL); put(res, DK); res.visible = false; slip.visible = true;
      slip.set('Open\n' + own()); list(); eq.show(false); stolen.show(false); nums.forEach((s, i) => s.set((id === 'seq' ? SEQ : RND)[i])); k.state(dB, null); stats();
    };
    const rewrite = async (n, bg) => { await k.tween(220, t => slip.scale.set(1 - t, 1, 1)); slip.set('Open\n' + n, bg); await k.tween(260, t => slip.scale.set(Math.max(t, .01), 1, 1)); await k.wait(350); };
    const go = async () => { slip.visible = true; put(slip, SL); await k.hop(slip, { x: DK[0], y: DK[1], z: DK[2] }, .7, 700); };
    const back = async t => { slip.visible = false; res.set(t); res.visible = true; put(res, DK); await k.hop(res, { x: SL[0], y: SL[1], z: SL[2] }, .7, 700); };
    const check = async (who, ok) => { look++; stats(); list(who); guard.rotation.y = -1.1; if (!ok) eq.show(true); await k.wait(1100); eq.show(false); guard.rotation.y = 0; list(); };
    const unlock = async (d, w) => { slip.visible = false; await k.send(w, { color: d === dB ? C.red : C.mint, speed: 9, size: .16 }); open++; await k.move(d, { ry: -1.85 }, 550, k.ease.back); };
    const mine = () => k.run(async () => {
      reset(); k.note('An sends a slip to open the locker An rents.'); await go();
      if (mode === 'own') { k.note(`The book says locker ${own()} is An's. Match.`); await check('An', true); }
      await unlock(dA, wireA); stats(); k.note(mode === 'own' ? 'Right owner, so it opens. Real customers notice nothing.' : 'It opens. But nobody has asked whose locker it is.', mode === 'own' ? 'good' : '');
    });
    const swap = () => k.run(async () => {
      reset();
      if (id === 'rnd') { k.note('An guesses another number at random. No such locker.'); await rewrite('a1Bc'); await go(); await back('404\nnot found'); await k.wait(400); res.visible = false; slip.visible = true; put(slip, SL); }
      k.note(id === 'seq' ? 'An changes 12 to 13 right on the slip.' : 'Chi sends a photo showing the locker number. An copies it.'); await rewrite(his(), C.pink); await go();
      if (mode === 'own') {
        k.note(`The wristband is An's. The book says locker ${his()} is Chi's.`); await check('Chi', false); await back('404\nnot found');
        k.note(id === 'seq' ? 'It stays shut, without even hinting that locker 13 exists.' : 'The number leaked and it still stays shut: An isn\'t the owner.', 'good'); return;
      }
      k.note('Real wristband, really An. The server opens it right away.'); await k.wait(500); k.state(dB, 'hot'); await unlock(dB, wire); wrong++; stats(); stolen.show(true);
      await k.hop(bear, { x: -3.05, y: Y, z: 1.95 }, 1.6, 900); k.note(id === 'seq' ? 'An is holding Chi\'s teddy bear, all from changing one number.' : 'A hard number only slows things down. Leak it and it\'s gone.', 'bad');
    });
    const setup = () => { const g = mode === 'no' ? 'ghost' : null; k.state(book, g); page.visible = !g; bl.text(g ? 'Nobody reads the book' : 'Owner book'); k.run(async () => reset()); };
    setup();

    return {
      fit: { center: [0, 1.5, 0], box: [10.5, 3.7, 3.6], az: .1, pol: 1.12, tall: { box: [10.6, 3.5, 2.6], az: .06, pol: 1.1 } },
      stats: [['open', 'Lockers opened'], ['look', 'Book checks'], ['bad', 'Others\' lockers']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Check wristband'], ['own', 'Check the book']], value: 'no' },
        { type: 'btn', id: 'swap', label: 'Change slip number', main: true },
        { type: 'btn', id: 'mine', label: 'Open my locker' },
        { type: 'seg', id: 'id', label: 'Locker numbers', options: [['seq', 'In order'], ['rnd', 'Hard to guess']], value: 'seq' },
      ],
      hello: 'An rents locker 12. Press “Change slip number” and see.',
      on(i, v) {
        if (i === 'mode') { mode = v; setup(); k.note(v === 'own' ? 'Now every opening checks the book. Change the number again.' : 'Logging in is enough to open. Change the number on the slip.'); }
        if (i === 'id') { id = v; setup(); k.note(v === 'rnd' ? 'Numbers are now random codes (shortened here), very hard to guess.' : 'Lockers are numbered in order, so anyone can guess the next one.'); }
        if (i === 'swap') swap(); if (i === 'mine') mine();
      },
      tick(dt, t) { an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
