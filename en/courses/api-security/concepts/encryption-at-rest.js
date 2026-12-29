// Trộm bê luôn ổ đĩa sao lưu. Hộp khóa thì chỉ thấy chữ rối; chìa con nằm trong phong bì, chìa mẹ ở nhà khác (KMS).
export default {
  real: 'The backup tape store',
  map: [['Locked boxes, only scramble inside', 'Data encrypted with AES-256-GCM'], ['Child keys, one per box', 'Data key'], ['The master key never leaves home', 'Master key in KMS'], ['Child key in an envelope, stuck to its box', 'Envelope encryption']],
  plain: 'If a thief carries off the whole crate, your front door lock is no help. So lock every box in the crate and keep the key in another house. Back home, the thief opens up and finds only scrambled letters.',
  kid: ['With every box locked, the thief has to give up, right?',
    ['Not quite. If a thief fools the desk keeper, the keeper opens boxes for them.', '“So we must guard the desk keeper too!”'],
    ['Not quite. If the app is taken over, KMS still unlocks its data key as usual.', '“Who\'s Kay-em-ess?” Correct, but you only need this: trick whoever can open, and the lock loses.'],
    ['Right. With the box locked tight, a thief can\'t win whichever way they get in.', '“But the desk lady can still open it?” Exactly: whoever can order the key holder can read it all.']],
  gaps: [
    ['Why not keep the key right by the box, where it\'s handy?', 'A thief taking the crate would take the key too. Keep it elsewhere and they\'d need two houses.', 'Pick “Locked boxes”, then press “Thief takes disk”.'],
    ['With a master key, why have child keys?', 'The master only opens the envelope holding a child key, so it stays home. Lose one child key, lose one box.', 'Pick “Locked boxes”, press “An views order” and watch the envelope make its trip.'],
    ['What if the master key gets lost?', 'Then nobody can open anything, us included. So destroying it takes days of waiting, in case of a slip.'],
  ],
  when: ['Disks, backups and snapshots can leave the building', 'Holding ID papers, phone numbers, health data', 'Erasing one customer in every copy by destroying their own key'],
  cost: ['No help if the app is taken over, since it still may decrypt', 'Columns encrypted in the app are hard to search, sort and index', 'Lose the master key, lose the data. If KMS is down the app stalls once cached data keys run out'],
  numbers: [['AES-256 data key', '32 bytes'], ['AWS KMS encrypts directly, at most', '4 KB'], ['AWS waits before destroying a master key', '7 to 30 days']],
  say: 'Encryption at rest guards against lost disks and backups. Each chunk of data has its own AES-256-GCM key, locked by a master key in KMS and stored beside it. Anyone who can query the database still reads it, so I encrypt sensitive columns in the app. A hijacked app still leaks, so tighten rights and log every KMS call.',
  deep: [
    ['How does disk encryption differ from column encryption?', 'Disk encryption only stops whoever holds the disk: on a running database anyone who can query sees plain text, and so do dumps. Encrypting columns in the app keeps even database admins out. The price is searching by HMAC with its own key: exact matches only, and it reveals which rows are equal.'],
    ['Does rotating the master key mean re-encrypting all data?', 'No, only the data keys need relocking. AWS KMS automatic rotation also keeps old key versions to open old envelopes. But if a data key leaked, rotating the master doesn\'t help, so re-encrypt that data.'],
    ['Where is AES-GCM easy to get wrong?', 'Reusing a nonce with the same key: attackers may recover the plaintext and forge messages. With random 96-bit nonces, one key must not encrypt more than 2^32 times (NIST SP 800-38D). Bind customer ID and column name in the AAD (not hidden, but changes show) so nobody can swap two encrypted cells.'],
  ],
  quiz: [
    { q: 'The database disk is encrypted. A thief has the app\'s account and queries the customer table. What do they see?', a: ['Scramble, the data on disk is encrypted', 'Plain text, the database has unlocked it', 'An error, they lack the master key'], ok: 1, why: 'Disk encryption unlocks underneath, so any valid query sees plain text. Scramble only shows to someone who carries off the disk, and the database fetches the key itself without asking who\'s querying.' },
    { q: 'The backup is encrypted and the key is in a file in the same folder. What if the folder is copied?', a: ['The thief has key and data, and opens it', 'Still secret, nobody has broken AES-256', 'The copy breaks once it leaves the machine'], ok: 0, why: 'However strong AES-256 is, it\'s no use with the key next to the lock. A copy doesn\'t break either, it\'s just a file, readable wherever it goes.' },
    { q: 'A 50 TB store uses envelope encryption. The master key is due for rotation, nothing has leaked. What do you do?', a: ['Re-encrypt all 50 TB with the new one', 'Stop service, the master key is fixed', 'Relock the data keys with the new one'], ok: 2, why: 'The master key only locks data keys, a few dozen bytes each, so it\'s far lighter than re-encrypting 50 TB and needs no downtime. Only a leaked data key forces re-encrypting data.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, BX = [-1.12, 0, 1.12], REAL = ['An, locker 12', 'Binh, locker 7', 'Chi, locker 31'], MESS = ['q9#Zx7&Lk', 'M2@v%w4!d', 'T8$hRc0^y'];
    const LOW = k.stage.w < 600 ? -.95 : -.6; // nhãn nằm dưới chân: chữ trên điện thoại to hơn so với cảnh
    k.platform(7.7, 3.2, '#e6dcc2', Y).position.set(-1.45, 0, -.75); k.platform(2.5, 3.2, '#d5e2d6', Y).position.set(4.25, 0, -.75);
    const key = (x, y, z, s = 1, c = C.yellow) => [[G.torus(.17, .055), c, x, y + .2 * s, z, { s }], [G.box(.09, .46, .08, .02), c, x, y - .19 * s, z, { s }], [G.box(.16, .08, .08, .02), c, x + .1 * s, y - .36 * s, z, { s }], [G.box(.12, .08, .08, .02), c, x + .08 * s, y - .22 * s, z, { s }]];
    // Ổ đĩa sao lưu: đế có đèn, ba hộp hồ sơ, nắp mở riêng
    k.build([[G.box(3.7, .03, 1.35, .01), '#cfc2a2', -3.2, Y + .015, -1.05]]);
    const disk = k.build(() => { const p = [[G.box(3.6, .3, 1.2, .07), C.dark, 0, .15, 0], [G.box(.1, .12, .5, .03), C.steel, -1.86, .2, 0], [G.box(.1, .12, .5, .03), C.steel, 1.86, .2, 0]]; BX.forEach((x, i) => { p.push([G.box(.98, .06, .86, .02), C.woodDark, x, .33, 0]); for (const z of [-.4, .4]) p.push([G.box(.98, .66, .06, .02), C.wood, x, .66, z]); for (const a of [-.46, .46]) p.push([G.box(.06, .66, .86, .02), C.wood, x + a, .66, 0]); p.push([G.box(.8, .1, .64, .02), C.paper, x, .75, 0], [G.sph(.04, 8), C.mint, x - .3, .15, .61, { f: 'glow' }], [G.box(.4, .04, .02, .008), C.steel, x + .1, .15, .605]); }); return p; });
    const lids = BX.map(x => { const l = k.build([[G.box(1.02, .13, .92, .04), C.woodDark, 0, .06, .45], [G.box(.16, .02, .94, .008), C.yellow, 0, .13, .45]], 'c12lid'); l.position.set(x, .99, -.45); disk.add(l); return l; });
    const pad = k.many([[G.box(.32, .28, .14, .05), C.mint, 0, 0, 0], [G.torus(.1, .032, Math.PI), C.dark, 0, .14, 0], [G.box(.05, .1, .03, .01), C.dark, 0, -.02, .07]], 3), envP = [[G.box(.56, .38, .05, .02), '#fffaf0', 0, 0, 0], [G.torus(.05, .018), C.yellow, -.13, 0, .035], [G.box(.2, .03, .03, .01), C.yellow, .03, 0, .035], [G.sph(.05, 10), C.red, .2, -.1, .025]], env = k.many(envP, 3); disk.add(pad.mesh, env.mesh);
    const letter = k.build(envP), child = k.build(key(0, 0, 0, .8));
    // Quầy app và người giữ quầy
    const desk = k.build([[G.box(1.9, .9, .8, .08), C.white, 0, .45, 0], [G.box(2.1, .1, .95, .04), C.wood, 0, .93, 0], [G.box(1.66, .5, .03, .02), C.mint, 0, .45, .41]]); desk.position.set(.85, Y, -.55);
    const plate = k.sign('APP DESK', 1.5, .42, { bg: 'none', fg: '#fff' }); desk.add(plate); plate.position.set(0, .45, .43);
    const clerk = k.person(C.mint, { hair: '#7a4a2f' }), CK = [.85, Y, -1.4]; clerk.position.set(...CK);
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.position.set(1.95, Y, .45); an.rotation.y = -.7;
    // Nhà giữ chìa
    const home = k.build(() => [[G.box(1.95, 1.75, 1.4, .06), C.white, 0, .9, 0], [G.roof(2.5, .85, 1.95), C.blue, 0, 2.18, 0], [G.box(1.3, 1.36, .06, .04), C.dark, 0, .84, .7], [G.box(1.45, .1, .16, .03), C.wood, 0, .12, .74]]), mom = k.build(key(0, 0, 0, 1.5, C.orange)); home.position.set(4.25, Y, -1.05); home.add(mom); mom.position.set(-.04, .86, .8);
    // Kẻ trộm và tờ giấy nó đọc được
    const thief = k.build([[G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), '#4c5058', 0, 0, 0], [G.sph(.21), '#ffd2ab', 0, .87, 0], [G.dome(.235), '#2c3036', 0, .92, 0], [G.cyl(.216, .216, .1), '#2c3036', 0, .87, 0], [G.sph(.034, 8), '#ffffff', -.08, .875, .205], [G.sph(.034, 8), '#ffffff', .08, .875, .205]]);
    const page = k.sign('', 2.7, 1.6, { bg: C.paper });

    let mode = 'open', read = 0; const D = [-3.2, Y, -1.05], OUT = [-2.75, 0, 1.75], T0 = [-5, 0, 1.6];
    const locked = () => mode === 'lock', at = i => [disk.position.x + BX[i], disk.position.y + .62, disk.position.z + .5];
    const count = (n, bad) => { read = n; k.stat('read', n + ' / 3 boxes', bad ? 'bad' : n ? '' : 'good'); };
    const show = (lines, tone) => page.set([0, 1, 2].slice(0, Math.max(1, lines.length)).map(i => lines[i] || '').join('\n'), tone === 'bad' ? '#f6d9d2' : C.paper, tone === 'bad' ? '#8c2f1e' : C.navy);
    const hold = (x, y, z) => { page.visible = true; page.position.set(x, y, z); return k.pop(page); };
    const reset = () => {
      [disk, desk, home, thief, an, mom, page].forEach(o => o.scale.setScalar(1)); disk.position.set(...D); thief.position.set(...T0); thief.rotation.set(0, .5, 0); clerk.position.set(...CK); lids.forEach(l => { l.rotation.x = 0; });
      dl.show(true); al.show(true); page.visible = letter.visible = child.visible = false; k.state(clerk, null);
      BX.forEach((x, i) => { pad.set(i, x, 1.0, .5, locked() ? 1 : 0); env.set(i, x, .6, .47, locked() ? 1 : 0); });
      count(0); k.stat('disk', 'in storage'); k.stat('mom', locked() ? 'other house' : 'none yet', locked() ? 'good' : 'warn');
    };
    const lift = (i, ms = 420) => k.tween(ms, t => { lids[i].rotation.x = -1.75 * t; });
    // Một vòng phong bì: hộp → quầy → nhà giữ chìa → chìa con về mở hộp
    const unwrap = async (i, ms = 620) => {
      const a = at(i); env.hide(i); letter.visible = true; letter.position.set(...a); await k.hop(letter, { x: .85, y: 1.45, z: -.2 }, .7, ms); await k.hop(letter, { x: 4.2, y: 1.1, z: -.05 }, .9, ms); letter.visible = false;
      await k.tween(420, t => mom.scale.setScalar(1 + Math.sin(t * Math.PI) * .22), k.ease.lin); child.visible = true; child.position.set(4.2, 1.1, -.05); await k.hop(child, { x: a[0], y: a[1] + .5, z: a[2] }, 1.6, ms * 1.35); child.visible = false; pad.hide(i); k.puff([a[0], a[1] + .4, a[2]], { color: C.mint, n: 8 });
    };

    const steal = () => k.run(async () => {
      reset(); k.note('The thief needn\'t open anything here, just carries the disk off.'); await k.move(thief, { x: -3.2, y: Y, z: -.1, ry: Math.PI }, 750);
      dl.show(false); await k.move(disk, { y: 1.25 }, 380); thief.position.z = -.9; thief.rotation.y = 0; k.stat('disk', 'carried off', 'bad');
      await Promise.all([k.move(disk, { x: OUT[0], z: OUT[2] }, 1050), k.move(thief, { x: OUT[0], y: 0, z: OUT[2] + .05 }, 1050)]);
      k.move(thief, { x: -5.1, z: 1.75, ry: .6 }, 420); await k.move(disk, { y: 0 }, 420, k.ease.bounce);
      k.note(locked() ? 'They pry the lid open…' : 'Back home, they open each box.'); show([], ''); hold(OUT[0], 3, 1.1); const src = locked() ? MESS : REAL, got = [];
      for (let i = 0; i < 3; i++) { pad.hide(i); await lift(i, 330); got.push(src[i]); show(got, locked() ? '' : 'bad'); if (!locked()) count(i + 1, true); await k.wait(180); }
      if (!locked()) { k.note('Plain box: all readable, no password needed.', 'bad'); return; }
      k.note('…but inside is nothing but scramble.', 'good'); await k.wait(1100);
      k.note('The child key is in an envelope only the master key opens.'); await k.tween(900, t => BX.forEach((x, i) => env.set(i, x, .6, .47 + Math.sin(t * Math.PI) * .12, 1 + Math.sin(t * Math.PI) * .35)));
      k.note('And the master is in another house. The disk is useless to them.', 'good'); await k.tween(900, t => mom.scale.setScalar(1 + Math.abs(Math.sin(t * Math.PI * 2)) * .2), k.ease.lin);
    });
    const viaApp = () => k.run(async () => {
      reset(); al.show(false); k.note('This time nothing is carried off. The thief tricks the app desk.'); await k.move(thief, { x: .5, y: Y, z: .45, ry: Math.PI - .15 }, 1100); k.state(clerk, 'hot'); await k.shake(clerk, 350, .04);
      if (locked()) { k.note('The app asks to open the envelope. The key house sees it\'s the app.'); await unwrap(0, 480); } else k.note('The app may open every box, so it opens them for the thief.');
      show([], ''); hold(.9, 3.3, -.8); const got = [];
      for (let i = 0; i < 3; i++) { if (i && locked()) { env.hide(i); pad.hide(i); } await lift(i, 300); got.push(REAL[i]); show(got, 'bad'); count(i + 1, true); await k.wait(160); }
      k.note(locked() ? 'Locks and still all leaked: what the app reads, the thief reads.' : 'Whatever the app can read, the thief can.', 'bad'); if (!locked()) return;
      await k.wait(2000); k.note('Disk locks don\'t block this path. You must guard the app itself.', 'bad');
    });
    const own = () => k.run(async () => {
      reset(); k.note('An asks for their own order.'); await k.shake(an, 380, .05);
      if (locked()) { k.note('The app sends box 1\'s envelope to the key house…'); await unwrap(0, 760); k.note('…gets back the child key and opens just box 1.'); }
      await lift(0); show([REAL[0]]); hold(.9, 3.3, -.8); if (!locked()) { k.note('Opens and reads at once, since there\'s no lock. Any holder can.'); return; }
      await k.wait(900); k.note('Done, the app drops the child key. The master never left home.', 'good');
    });

    const dl = k.explain(disk, 'Backup disk', () => locked() ? 'every box locked, its child key attached in a sealed envelope.' : 'just lids on, readable by anyone holding it.', { y: LOW, z: .8 });
    k.explain(desk, 'App desk', () => locked() ? 'may ask to open envelopes, so taking it over leaks everything.' : 'reads boxes for customers and can open any of them.', {}).show(false); // mặt quầy đã có chữ
    k.explain(home, 'Key house', () => locked() ? 'KMS. The master key goes nowhere, just opens envelopes and notes who asked.' : 'not used yet, since no box is locked.', { y: 2.75 });
    k.explain(thief, 'Thief', 'has two ways: carry off the disk, or trick the app into reading.', { y: LOW, z: .2 });
    const al = k.explain(an, 'An', 'a company customer, sees only their own orders through the app.', { y: LOW, z: .2 });
    const setMode = m => { mode = m; k.state(home, m === 'lock' ? null : 'ghost'); k.run(async () => reset()); };
    setMode('open');

    return {
      fit: { center: [.05, 1.35, .15], box: [11, 3.2, 4.3], az: .08, pol: 1.08, tall: { center: [.05, 1.05, .2], box: [10.9, 3, 3.8], az: .04, pol: 1.04 } },
      stats: [['read', 'Thief read'], ['disk', 'Disk'], ['mom', 'Master key']],
      controls: [
        { type: 'seg', id: 'mode', options: [['open', 'Plain boxes'], ['lock', 'Locked boxes']], value: 'open' },
        { type: 'btn', id: 'steal', label: 'Thief takes disk', main: true },
        { type: 'btn', id: 'app', label: 'Thief uses app' },
        { type: 'btn', id: 'own', label: 'An views order' },
      ],
      hello: 'The backup sits quietly in the store. Press “Thief takes disk”.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'lock' ? 'Every box is locked and the master key is elsewhere. Try again.' : 'Boxes just have lids. Whoever carries one off can read it.'); } if (id === 'steal') steal(); if (id === 'app') viaApp(); if (id === 'own') own(); },
      tick(dt, t) { clerk.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .025; },
    };
  },
};
