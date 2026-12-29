export default {
  real: 'Moving money between safes',
  map: [['Take from safe A, add to safe B', 'The steps in one transaction'], ['Log written before acting', 'Write-ahead log (WAL)'], ['Signing off the book', 'COMMIT'], ['Money back to the old safe', 'ROLLBACK']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'You move three coins from one safe to another. Power cuts after you take them out, before you put them in. Luckily there\'s a rule: unsigned means never taken, so it all goes back.',
  kid: ['If the power cuts halfway, where do the coins go?',
    ['Back to the old safe. If the book isn\'t signed, it\'s as if no coin ever moved.', '“Like restarting the game!”'],
    ['It gets rolled back thanks to the write-ahead log, which is atomicity in ACID.', '“What\'s roll-back?” Correct, but Na doesn\'t know where the money is. Say it plainly: back to the old safe.'],
    ['Gone, tough luck. Next time wait for the power to be back before moving money.', '“Who pays it back?” Money is lost when steps are done separately. Bundle them and not a coin goes missing.']],
  gaps: [
    ['What if the steps are done separately?', 'Taken out but never put in, the money vanishes from both safes.', 'Pick “Separate steps” and “Cut power”, then press “Move 3 coins”.'],
    ['What if the power cuts after signing?', 'Nothing\'s lost. It\'s already in the diary, so when power returns, finish from there.'],
    ['What if two people grab the last coin?', 'The first locks the safe. The second waits, counts again, then may take.'],
  ],
  when: ['Money, stock, bookings', 'Several tables that must change together', 'Half-done data is never allowed'],
  cost: ['Holding locks makes other writes to the row wait', 'Long transactions easily deadlock', 'Hard when data lives in several databases'],
  numbers: [['How long a transaction should be', '< 100 ms'], ['Postgres default level', 'Read Committed']],
  say: 'Reducing stock and creating the order must be one transaction, so both happen or neither. I keep it short and never call outside APIs inside it.',
  deep: [
    ['What is ACID, in plain words?', 'A: all or nothing. C: data rules always hold. I: no stepping on each other. D: once committed, it survives a power cut.'],
    ['How do isolation levels differ?', 'Read Committed: never read uncommitted data. Repeatable Read: rereads look the same. Serializable: as if run one by one. Stricter means more waiting or retrying.'],
    ['How do you handle a deadlock?', 'Two sides hold locks and wait for each other. The database kills one, the app retries. Prevent it by always locking in the same order.'],
  ],
  quiz: [
    { q: 'A transaction calls an email API. Why is that bad?', a: ['Rollback can\'t take back an email', 'A database can\'t call an API', 'The email would miss content'], ok: 0, why: 'A sent email can\'t be recalled, and waiting on the API holds locks a long time. Send it after commit.' },
    { q: 'The server crashes right after the database reports COMMIT. What about the data?', a: ['Lost, you must re-enter it', 'Safe, read back from the log', 'Only half of it remains'], ok: 1, why: 'That\'s the D in ACID: the log was on disk before it reported done, and a restart rebuilds from it.' },
    { q: 'Two people buy the last shirt at once. What\'s safe?', a: ['Read the stock, then reduce it', 'Check stock in the browser', 'UPDATE minus 1 WHERE stock > 0'], ok: 2, why: 'Check and subtract in one command, so only one wins. Read then write, and both see 1 left.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, N = 10;
    k.platform(11.6, 4.8, '#ffeccb', Y);
    const safe = (x, c, n) => {
      const g = k.build([[G.box(2.1, 2.1, 1.5, .1), c, 0, 1.15, 0], [G.box(.3, .14, .3, .04), C.dark, -.8, .05, .4], [G.box(.3, .14, .3, .04), C.dark, .8, .05, .4], [G.box(1.76, 1.76, .1, .06), C.white, 0, 1.15, .74], [G.torus(.32, .05), C.steel, .1, 1.15, .86, { f: 'metal' }], [G.box(.72, .07, .07, .02), C.steel, .1, 1.15, .86, { f: 'metal' }], [G.box(.07, .72, .07, .02), C.steel, .1, 1.15, .86, { f: 'metal' }], [G.sph(.09, 12), C.dark, .1, 1.15, .9], [G.box(.12, .4, .12, .03), C.steel, -.72, 1.65, .82, { f: 'metal' }], [G.box(.12, .4, .12, .03), C.steel, -.72, .65, .82, { f: 'metal' }]]);
      g.position.set(x, Y, -.9); const s = k.sign(n, .8, .44, { bg: C.navy, fg: '#fff' }); g.add(s); s.position.set(-.3, 1.82, .81); return g;
    };
    const A = safe(-4.1, C.blue, 'Safe A'), B = safe(4.1, C.purple, 'Safe B');
    // Sổ ghi trước (WAL) giữa phòng, đèn trần
    const book = k.build([[G.box(2.5, 1.7, .12, .06), C.wood, 0, 1.75, 0], [G.cyl(.05, .06, 2, 10), C.woodDark, -1, 1, -.1], [G.cyl(.05, .06, 2, 10), C.woodDark, 1, 1, -.1]]); book.position.set(0, Y, -1.7);
    const page = k.sign('', 2.25, 1.46, { bg: '#fff6df', fg: C.navy, size: .28 }); book.add(page); page.position.set(0, 1.75, .08);
    const post = k.build([[G.cyl(.05, .07, 3.4, 12), C.steel, 0, 1.7, 0, { f: 'metal' }], [G.box(.9, .07, .07, .02), C.steel, .4, 3.36, 0, { f: 'metal' }], [G.cone(.32, .3), C.red, .8, 3.2, 0]]); post.position.set(1.65, Y, -1.5);
    const bulb = k.mesh(G.sph(.16), '#fff3b8', { emissive: '#ffdf6b', glow: 1.4 }); post.add(bulb); bulb.position.set(.8, 3.02, 0);
    const bolt = k.build([[G.box(.22, .95, .16, .02), C.yellow, .14, .42, 0, { rz: -.4, f: 'glow' }], [G.box(.62, .2, .16, .02), C.yellow, 0, 0, 0, { f: 'glow' }], [G.box(.22, .95, .16, .02), C.yellow, -.14, -.42, 0, { rz: -.4, f: 'glow' }]]); bolt.position.set(0, 2.3, .9); bolt.visible = false;
    const man = k.person(C.orange, { hat: 'cap', hatColor: C.yellow });
    const coins = k.many(G.cyl(.25, .25, .1), N, { color: C.yellow });
    const spotA = i => [-4.75 + (i % 3) * .62, Y + .05 + (i / 3 | 0) * .11, .75], spotB = i => [3.5 + (i % 3) * .62, Y + .05 + (i / 3 | 0) * .11, .75];
    k.explain(A, 'Safe A', () => `holds ${a} coins.`, { y: 2.45 }); k.explain(B, 'Safe B', () => `holds ${b} coins.`, { y: 2.45 });
    const wl = k.explain(book, 'Log', () => tx ? 'notes the plan before acting. After a crash, read it to clean up.' : 'none yet, so a crash leaves you unsure what was done.', { y: 2.8 });
    k.tap(man, () => k.note('Staff: takes money from safe A to safe B, in two steps.'));

    let tx = false, cut = true, a = 8, b = 2;
    const stats = held => { k.stat('a', a); k.stat('b', b); const s = a + b; k.stat('sum', held ? `${s} + ${held} in hand` : `${s} / 10`, s === N ? 'good' : held ? 'warn' : 'bad'); };
    const light = v => { bulb.material.emissiveIntensity = v ? 1.4 : 0; bulb.material.color.set(v ? '#fff3b8' : '#66756f'); };
    const reset = () => { a = 8; b = 2; for (let i = 0; i < N; i++) coins.set(i, ...(i < 8 ? spotA(i) : spotB(i - 8))); man.position.set(-2.6, Y, 1.1); man.rotation.set(0, .3, 0); k.state(man, null); light(true); bolt.visible = false; page.set(tx ? 'Nothing yet' : ''); stats(); };
    const T = [5, 6, 7], from = new Float32Array(9);
    // Đưa 3 đồng tới các vị trí to(i), theo nhân viên hoặc tự bay
    const shift = (to, ms, h) => { T.forEach((c, j) => { const q = coins.at[c]; from[j * 3] = q[0]; from[j * 3 + 1] = q[1]; from[j * 3 + 2] = q[2]; }); return k.tween(ms, t => T.forEach((c, j) => { const p = to(j); coins.set(c, from[j * 3] + (p[0] - from[j * 3]) * t, from[j * 3 + 1] + (p[1] - from[j * 3 + 1]) * t + Math.sin(t * Math.PI) * h, from[j * 3 + 2] + (p[2] - from[j * 3 + 2]) * t); })); };
    const hand = j => [man.position.x, Y + 1.24 + j * .11, man.position.z];
    const walk = (x, ms) => { man.rotation.y = x > man.position.x ? Math.PI / 2 : -Math.PI / 2; const x0 = man.position.x; return k.tween(ms, t => { man.position.x = x0 + (x - x0) * t; man.position.y = Y + Math.abs(Math.sin(t * ms / 110)) * .05; T.forEach((c, j) => { const p = hand(j); coins.set(c, p[0], p[1] + man.position.y - Y, p[2]); }); }, k.ease.lin); };
    const go = () => k.run(async () => {
      reset(); if (tx) { page.set('BEGIN\nA minus 3, B plus 3'); k.note('Write the plan in the log first, then touch the money.'); await k.wait(900); }
      k.note('Step 1: take 3 coins out of safe A.'); await shift(hand, 700, .5); a = 5; stats(3);
      if (cut) {
        await walk(0, 1000); bolt.visible = true; light(false); k.state(man, 'dead'); k.puff([0, 2, .9], { color: [C.yellow, C.white], n: 18, up: 2.5 }); k.note('Power cut! Step 2 never happened.', 'bad'); k.shake(post, 400, .08);
        await k.wait(260); bolt.visible = false; await k.wait(120); bolt.visible = true; await k.wait(160); bolt.visible = false; await k.wait(900);
        light(true);
        if (!tx) { T.forEach(c => coins.hide(c)); k.puff([0, 1.4, 1.1], { color: C.yellow, n: 12 }); k.state(man, null); man.rotation.y = 0; stats(); k.note('Power\'s back: A is reduced, B isn\'t increased. 3 coins gone, and nobody knows.', 'bad'); return; }
        page.set('No COMMIT seen\nROLLBACK', C.pink); k.note('Power\'s back: read the log, no COMMIT, so undo.'); await k.wait(1000); k.state(man, null);
        await shift(j => spotA(T[j]), 900, 1.4); a = 8; stats(); page.set('Undone'); k.note('As if it never moved. Still 10 coins in total.', 'good');
      } else {
        await walk(2.7, 1500); man.rotation.y = 0; k.note('Step 2: add 3 coins to safe B.'); await shift(j => spotB(2 + j), 700, .5); b = 5; stats();
        if (tx) { page.set('COMMIT', C.mint); k.note('COMMIT: book closed. From here, even a power cut loses nothing.', 'good'); } else k.note('Lucky this time, the power didn\'t cut midway.');
      }
    });
    const setTx = v => { tx = v; k.state(book, v ? null : 'ghost'); page.visible = v; wl.text(v ? 'Log' : 'No log yet'); k.run(async () => reset()); };
    setTx(false);

    return {
      fit: { center: [0, 1.7, 0], box: [11, 3.8, 4.2], az: .12, pol: 1.14, tall: { box: [11, 3.6, 3.4], az: .06, pol: 1.08 } },
      stats: [['a', 'Safe A'], ['b', 'Safe B'], ['sum', 'Total money']],
      controls: [
        { type: 'seg', id: 'tx', options: [['no', 'Separate steps'], ['yes', 'Transaction']], value: 'no' },
        { type: 'seg', id: 'cut', label: 'Power', options: [['yes', 'Cut power'], ['no', 'Power stable']], value: 'yes' },
        { type: 'btn', id: 'go', label: 'Move 3 coins', main: true },
      ],
      hello: 'Press “Move 3 coins” and watch the power cut halfway.',
      on(id, v) { if (id === 'tx') { setTx(v === 'yes'); k.note(v === 'yes' ? 'The two steps are now one. Move again and check the total.' : 'The two steps run separately. Move and check the total.'); } if (id === 'cut') { cut = v === 'yes'; k.run(async () => reset()); } if (id === 'go') go(); },
    };
  },
};
