// Tờ lệnh cho thủ kho: chữ khách dán nối vào lệnh thì khách sửa được lệnh.
export default {
  real: 'An order slip for the storekeeper',
  map: [['The storekeeper does what it says', 'Database'], ['Customer text pasted into the command', 'SQL built by joining strings'], ['A printed form with boxes', 'Parameterized (prepared) query'], ['Keys for just the job', 'Least-privilege database account']],
  plain: 'I write a note to the storekeeper: “Open the locker of…”, and you add a name. Someone adds half a sentence too, and he opens every locker. So I print a form with a box: whatever goes in the box is only a name.',
  kid: ['Why can\'t the storekeeper tell someone else wrote the second half?',
    ['Because both parts are stuck together in the same ink. He only sees one long sentence.', '“Oh, once it\'s stuck on, who knows who wrote it!” Exactly the sore spot.'],
    ['Because a concatenated query leaves the database unable to split SQL from data.', '“What\'s a queery?” All correct, but Na is lost. Mention the ink color and Na gets it.'],
    ['Because he\'s just reading too fast. Tell him to read slowly and carefully and he\'ll spot it.', '“Does the ink change color if he reads slowly?” He isn\'t lazy. The note has lost the trace.']],
  gaps: [
    ['What if a whole long sentence goes in the box?', 'He looks for someone with exactly that long name. Nobody has it, so no locker opens.', 'Pick “Printed form”, then press “Send odd slip”.'],
    ['With a printed form, why also take keys from him?', 'If one pasted note is missed, he can still only open the lockers, not the records room.', 'Compare “Pasted in” with “Pasted, fewer keys”.'],
    ['What if a customer wants to sort by name or by date?', 'That can\'t be a blank box. We print a few versions ahead, and customers only pick one.'],
  ],
  when: ['Every command with outside text in it, including text read back from the database', 'Search boxes, filters, sorting, reports with chosen columns', 'Hand-written SQL sitting next to an ORM'],
  cost: ['Column names, table names and ASC/DESC can\'t be parameters, so check an allowlist', 'The database reuses one plan for all values, so uneven data can be slow at times', 'One database account per service and one for migrations: more to manage'],
  numbers: [['Can be a parameter', 'values'], ['Needs an allowlist', 'column, table names'], ['Postgres considers a generic plan', 'after 5 runs']],
  say: 'SQL injection is when customer text is joined into a command and read as part of it. I use parameterized queries: the structure is fixed first and values travel separately. Column names and sort order come from an allowlist. The database account gets least privilege, so a missed spot does little damage.',
  deep: [
    ['With an ORM there\'s nothing to worry about, right?', 'Mostly, since an ORM parameterizes values itself. The holes are raw SQL functions and column names taken straight from the request. I have lint flag string joining into those functions and check them closely in review.'],
    ['How is escaping different from parameterizing?', 'Escaping is still joining strings: the charset and context must be right, and one miss is a hole. Parameterizing fixes the structure first, so a value can\'t become a command. Note some drivers only fake prepared statements in the app and escape for you: PDO with MySQL does that by default.'],
    ['Can you trust text read from your own database?', 'No. Odd text may be saved correctly today, then next month a report pulls it out and joins it into another command (second-order injection). Parameterize every query, whatever the source.'],
  ],
  quiz: [
    { q: 'An API lets customers choose a column to sort the locker list by. How do you make it safe?', a: ['Pass the column name in as a parameter', 'Check it against an allowlist, then join', 'Strip odd characters, then join it in'], ok: 1, why: 'A parameter only replaces a value: pass a column name and the database sorts by a fixed string, so nothing is sorted, and some databases error. Stripping characters still lets customers reach columns they shouldn\'t see. An allowlist has only the few choices.' },
    { q: 'An old report still joins strings in many places, and the fix lands next week. What cuts damage now?', a: ['Hide SQL error messages from the screen', 'Move the database to a different port', 'Give it read-only rights on a few tables'], ok: 2, why: 'With narrow rights, a changed command can\'t reach other tables or delete anything. Hiding errors is worth doing but the command still runs. A new port changes nothing, since the app itself sends it.' },
    { q: 'Someone says: turn on a web firewall (WAF) and there\'s no need to change code. Your reply?', a: ['A WAF is only an extra, still fix the code', 'Agreed, a WAF spots every odd command', 'Don\'t use a WAF, it blocks nothing'], ok: 0, why: 'A WAF guesses from patterns, so it can be bypassed and can block real people. It\'s worth having to buy time. The root bug is string joining, and only parameterized queries end it.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, NAMES = ['An', 'Binh', 'Chi', 'Dung', 'Ha', 'Lan'];
    k.platform(10.4, 6, '#e3d8c6', Y);
    // Dãy tủ 6 ngăn, mỗi ngăn một chủ
    const CX = .75, CZ = -1.45, cell = i => [CX - 1.86 + (i % 3) * 1.24, Y + 1.94 - (i / 3 | 0) * 1.2];
    const cab = k.build(() => { const p = [[G.box(3.9, 2.56, .08, .03), '#5b6d67', 0, 1.36, -.4], [G.box(4, .14, 1, .05), C.blue, 0, 2.66, 0], [G.box(3.9, .14, .9, .04), C.steel, 0, .07, 0]]; for (const x of [-1.86, -.62, .62, 1.86]) p.push([G.box(.1, 2.5, .86, .03), C.white, x, 1.36, 0]); p.push([G.box(3.8, .1, .86, .03), C.white, 0, 1.34, 0]); [C.orange, C.mint, C.pink, C.yellow, C.purple, C.wood].forEach((c, i) => p.push([G.box(.58, .52, .5, .05), c, -1.24 + (i % 3) * 1.24, 1.66 - (i / 3 | 0) * 1.26, -.05])); return p; });
    cab.position.set(CX, Y, CZ);
    const doors = NAMES.map((n, i) => { const d = k.build([[G.box(1.12, 1.1, .08, .04), C.sky, .56, 0, 0], [G.box(.07, .28, .1, .03), C.steel, .98, 0, .06]], 'ngan-ten'), s = k.sign(n, .74, .44, { bg: C.white, fg: C.navy }); d.add(s); s.position.set(.47, .14, .05); const [x, y] = cell(i); d.position.set(x + .06, y, CZ + .44); return d; });
    // Phòng sổ: chỗ lệnh này không bao giờ cần vào
    const room = k.build([[G.box(1.7, 2.9, .1, .04), '#5b6d67', 0, 1.45, -.5], [G.box(.16, 2.9, 1.1, .04), C.white, -.82, 1.45, 0], [G.box(.16, 2.9, 1.1, .04), C.white, .82, 1.45, 0], [G.box(1.9, .2, 1.25, .06), C.purple, 0, 2.95, 0], [G.box(1.5, .1, .7, .03), C.wood, 0, 1.2, -.1], ...[[-.42, C.red], [-.2, C.yellow], [.02, C.mint], [.26, C.blue]].map(([x, c]) => [G.box(.18, .66, .46, .02), c, x, 1.58, -.1]), [G.box(.6, .5, .5, .04), C.wood, .2, .27, -.05]]);
    room.position.set(4.05, Y, -1.35);
    const vault = k.build([[G.box(1.46, 2.72, .1, .05), C.purple, -.73, 0, 0], [G.torus(.2, .05), C.yellow, -1.02, 0, .1], [G.cyl(.07, .07, .12, 12), C.yellow, -1.02, 0, .09, { rx: Math.PI / 2 }]]); room.add(vault); vault.position.set(.74, 1.46, .5);
    // Tờ lệnh khổ lớn trên giá gỗ
    const strip = k.build([[G.box(7.3, 1.12, .1, .05), C.wood, 0, .62, 0], [G.box(.14, .9, .5, .04), C.woodDark, -2.9, .4, -.25], [G.box(.14, .9, .5, .04), C.woodDark, 2.9, .4, -.25]]);
    strip.position.set(0, Y, 2.2); strip.rotation.x = -.22;
    const cmd = k.sign('Open the locker of', 2.4, .86, { bg: C.paper, fg: C.navy, size: .4 }); strip.add(cmd); cmd.position.set(-2.38, .62, .06);
    const frame = k.build([[G.box(4.62, .1, .12, .03), C.mint, 0, .5, 0], [G.box(4.62, .1, .12, .03), C.mint, 0, -.5, 0], [G.box(.1, 1.1, .12, .03), C.mint, -2.27, 0, 0], [G.box(.1, 1.1, .12, .03), C.mint, 2.27, 0, 0]]); strip.add(frame); frame.position.set(1.25, .62, .08);
    const blank = k.sign('customer name', 4.3, .86, { bg: '#f7f0de', fg: '#a99f8a', size: .34 }); strip.add(blank); blank.position.set(1.25, .62, .06);
    const long = k.sign('', 4.4, .86, { bg: C.orange }), short = k.sign('', 1.3, .86, { bg: C.orange }); strip.add(long, short);
    const tape = k.build([[G.box(.34, 1.02, .03, .01), '#dfe6c8', 0, 0, 0, { rz: .12 }]]); strip.add(tape); tape.position.set(-1.18, .62, .08);
    // Khách và thủ kho với chùm chìa
    const guest = k.person(C.orange, { hair: '#4b2f2a' }); guest.position.set(-4.5, Y, .75); guest.rotation.y = .7;
    const man = k.person(C.mint, { hat: 'cap', hatColor: C.navy });
    const key = c => k.build([[G.torus(.13, .045), c, 0, 0, 0], [G.box(.07, .4, .06, .02), c, 0, -.32, 0], [G.box(.14, .06, .06, .02), c, .08, -.42, 0], [G.box(.12, .06, .06, .02), c, .07, -.3, 0]]), kA = key(C.yellow), kB = key(C.purple); man.add(kA, kB); kA.position.set(.36, .62, .2); kB.position.set(.58, .62, .16); kB.rotation.z = .25;
    const talk = k.sign('', 2.3, .8, { bg: C.white, fg: C.navy });

    let mode = 'glue', open = 0, room1 = false; const HOME = [-2.1, Y, -.35];
    k.explain(cab, 'Lockers', 'a table in the database. A correct command opens only one person\'s locker.', { y: 2.85 });
    k.explain(room, 'Customer records', 'another table. Opening a locker never needs to come in here.', { y: 3.2 });
    const ml = k.explain(man, 'Storekeeper', () => mode === 'few' ? 'the database. Now it holds only the locker keys.' : 'the database. It does exactly what the note says.', { y: 1.42 });
    k.explain(guest, 'Customer', 'asked to fill in a name, but what goes in is up to them.', { y: 1.4 });
    const sl = k.explain(strip, 'Order slip', () => mode === 'form' ? 'printed ahead, customer text stays inside the box.' : 'customer text is pasted onto the end of the command.', { y: -.1, z: 1.25 });

    const stats = () => { k.stat('open', `${open}/6`, open > 1 ? 'bad' : 'good'); k.stat('room', room1 ? 'Opened' : 'Still locked', room1 ? 'bad' : 'good'); };
    const say = (t, bg) => { talk.visible = !!t; ml.show(!t); if (t) talk.set(t, bg); };
    const put = (dx = 0) => { talk.position.set(man.position.x + dx, Y + 2.2, .5); };
    const reset = () => {
      open = 0; room1 = false; doors.forEach(d => { d.rotation.y = 0; }); vault.rotation.y = 0; vault.position.x = .74; man.position.set(...HOME); man.rotation.y = .25; kB.visible = mode !== 'few'; put(); say('');
      tape.visible = false; frame.visible = blank.visible = mode === 'form'; long.visible = short.visible = false; cmd.set('Open the locker of'); sl.text(mode === 'form' ? 'Printed form' : 'Pasted slip'); stats();
    };
    const walk = async (x, z, ms) => { man.rotation.y = Math.atan2(x - man.position.x, z - man.position.z); await k.move(man, { x, z }, ms); };
    const swing = async i => { await k.move(doors[i], { ry: -1.95 }, 300, k.ease.out); open++; stats(); };
    const send = odd => k.run(async () => {
      reset(); const o = odd ? long : short, txt = odd ? 'An ‹odd condition›' : 'An', X = mode === 'form' ? 1.25 : odd ? 1.03 : -.52;
      if (mode === 'form') { k.note('The printed form arrives first, so the job is already clear.'); say('Find one\nname', '#bfe0cf'); await k.wait(1200); say(''); }
      k.note(odd ? 'A name was asked for, but half a sentence got added.' : 'The customer filled in just a name.'); ml.show(false); o.set(txt); o.visible = true; o.position.set(odd ? -2.7 : -3.9, 2.6, -1.2); o.scale.setScalar(.3);
      await k.move(o, { s: .7 }, 420, k.ease.out); await k.wait(650);
      await Promise.all([k.hop(o, { x: X, y: .62, z: .065 }, .9, 800), k.move(o, { s: mode === 'form' ? .94 : 1 }, 800)]); blank.visible = false;
      if (mode === 'form') { k.puff([1.2, 1.1, 2.4], { color: C.mint, n: 8 }); k.note('Inside the box, the whole line is only a name.'); await k.wait(1100); }
      else { o.set(txt, C.paper, C.navy); tape.visible = true; k.puff([-1.2, 1.1, 2.4], { n: 10 }); k.note('Once pasted it\'s all one ink, and nobody knows who wrote what.', odd ? 'bad' : ''); await k.wait(1250); }
      if (!odd) { say('Open An\'s\nlocker'); await walk(-.75, -.35, 600); put(-1.5); await swing(0); k.note(mode === 'form' ? 'Opens just An\'s one locker.' : 'It works, so testing never shows the bug.', mode === 'form' ? 'good' : ''); return; }
      if (mode === 'form') { say('Nobody has\nthat name', '#bfe0cf'); await k.shake(man, 600, .05); await k.wait(500); k.note('Nobody has that long name, so no locker opens.', 'good'); return; }
      say('It says to\nopen all?', C.red); await k.wait(850); k.note('The storekeeper reads the line as one order and opens everything!', 'bad');
      const go = walk(2.3, -.25, 1500), step = (async () => { for (const i of [0, 3, 1, 4, 2, 5]) await swing(i); })(), follow = k.tween(1500, () => put(), k.ease.lin); await Promise.all([go, step, follow]);
      await walk(3.55, -.05, 350); put();
      if (mode === 'few') { say('I don\'t have\nthat key', C.yellow); await k.shake(vault, 600, .05); k.note('The lockers are still exposed, only the records room stays locked.'); return; }
      say('I have a key,\nin I go!', C.red); await k.move(vault, { ry: 1.9 }, 600); room1 = true; stats(); k.note('One name box exposed every locker and the records room.', 'bad');
    });
    const setMode = m => { mode = m; k.run(async () => reset()); };
    setMode('glue');

    return {
      fit: { center: [.1, 1.45, .1], box: [10, 3.7, 4.6], az: .08, pol: 1.12, tall: { box: [10, 3.5, 4], az: .04, pol: 1.08 } },
      stats: [['open', 'Lockers opened'], ['room', 'Customer records']],
      controls: [
        { type: 'seg', id: 'mode', options: [['glue', 'Pasted in'], ['few', 'Pasted, fewer keys'], ['form', 'Printed form']], value: 'glue' },
        { type: 'btn', id: 'odd', label: 'Send odd slip', main: true },
        { type: 'btn', id: 'ok', label: 'Send normal slip' },
      ],
      hello: 'The slip asks for a name. Press “Send odd slip” and see.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ glue: 'Customer text is pasted onto the end of the command.', few: 'Still pasted in, but the storekeeper has fewer keys.', form: 'The command is printed, and customer text stays inside the box.' }[v]); }
        if (id === 'odd') send(true); if (id === 'ok') send(false);
      },
      tick(dt, t) { guest.children[0].position.y = Math.abs(Math.sin(t * 2)) * .03; },
    };
  },
};
