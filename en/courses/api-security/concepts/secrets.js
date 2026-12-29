// Xưởng làm tủ: chìa kho dán trên bản vẽ (mã nguồn), so với két phát chìa cho đúng xe (secrets manager).
export default {
  real: 'The locker workshop',
  map: [['A key taped to drawings copied for all', 'Password written in the source code'], ['A pile of old copies nobody throws out', 'Git history'], ['A safe that checks cards, then gives keys', 'Secrets manager + machine identity'], ['Two locks both open during the switch', 'Overlapping key rotation']],
  plain: 'The store key is taped on the drawing, and every builder has one. Drop a sheet and a stranger can open the store. So put the key in a safe that hands it to the truck that needs it, and it soon stops working.',
  kid: ['If I drop the sheet with the key, do I just rub the key off and done?',
    ['Not done. The finder still has the old sheet, so change the lock right away.', '“Oh, then the old key is just scrap metal!”'],
    ['Not done. Git still keeps old commits, so rotate the secret first, then clean up.', '“What\'s a come-it?” All correct, but you only need this: the old sheet exists, so change the lock.'],
    ['Done. Rub it off the original and the key vanishes from all the copied sheets too.', '“Does it vanish from the one in my pocket?” Grown-ups trip here: copies gone out can\'t be erased from afar.']],
  gaps: [
    ['How does the safe know which truck may take a key?', 'Every company truck has its own card. The safe checks it, gives only to the right one and notes who took it.', 'Pick “Key in safe”, press “Drop a copy” and wait for the truck to reach the safe.'],
    ['When changing the lock, do running trucks get locked out?', 'Yes, if you remove the old one first. So fit the new lock beside it, either opens. Switch every key, then remove the old one.', 'Press “Change the lock” in both modes and compare.'],
    ['Keys that expire quickly sound like a nuisance. Why bother?', 'If someone finds one, it only works for a while. And trucks fetch new keys themselves, so nobody has to remember.'],
  ],
  when: ['Database passwords, partner API keys, ticket signing keys', 'Many people and machines can read the source code', 'Someone leaves, or you suspect a key leaked'],
  cost: ['If the vault is down just as the app starts, it won\'t start', 'Practice rotating ahead, don\'t let a leak be your first time', 'One more place to set permissions: which service gets which key'],
  numbers: [['AWS temporary keys (AssumeRole), default', '1 hour'], ['Keys alive during a switch', '2'], ['Test key dropped on GitHub, bot uses it in', 'under 5 minutes']],
  say: 'I keep no keys in source code, because git remembers forever and anyone who clones has them. Services fetch keys from a secrets manager using machine identity, and keys are short-lived. To rotate, two keys run together before the old one goes. The cost is the vault must stay up, so the app holds keys in memory until near expiry.',
  deep: [
    ['A key got into git. What first?', 'Revoke it and issue a new one first, even if a service breaks for minutes, then check logs for what the old key was used for. Cleaning git history comes last, since clones, forks and CI caches remain. Deleting the file and committing again leaves the old commit as it was.'],
    ['How do you rotate a database password with no downtime?', 'Use two accounts with equal rights: change the idle one\'s password, move the app over, confirm no connections still use the old one, then lock it. The usual mistake is pulling the old one too soon while the connection pool still holds it.'],
    ['The app gets keys from the vault, so where\'s the key to the vault?', 'Don\'t make yet another key to hide. Use the identity the platform gives the machine: IAM role, Kubernetes service account, CI OIDC. Environment variables will do for a while, but leak easily into error reports and child processes.'],
  ],
  quiz: [
    { q: 'An API key was pushed to a public repository 10 minutes ago. First step?', a: ['Rewrite git history to remove the key', 'Revoke that key and issue a new one', 'Switch the repository to private'], ok: 1, why: 'Assume someone has copied the key. Cleaning history or closing the repository can\'t take back a copy, only revoking makes the key useless.' },
    { q: '20 services share one database password, which must change without downtime. Which order is right?', a: ['Add new, move over, drop old', 'Drop old, add new, move over', 'Move to the new one, then add it'], ok: 0, why: 'There must be a time when both work. Drop the old first and services not yet moved break, and move before adding and the new password opens nothing.' },
    { q: 'A cloud service must prove itself to the vault. Where does that proof live?', a: ['In a config file, encoded in base64', 'In a container image only your team pulls', 'Nowhere, use the machine\'s identity'], ok: 2, why: 'The platform gives the right machine a short-lived identity, so there\'s no long-lived key to leak. Base64 reverses instantly, and anyone who can pull an image can open and read it.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, LINE = '#dce8f0', INK = '#5f88b2';
    const LOW = k.stage.w < 600 ? -.95 : -.6; // nhãn nằm dưới chân: chữ trên điện thoại to hơn so với cảnh
    k.platform(10.9, 4, '#e6dcc2', Y).position.z = -.35;
    // Chìa: vòng ở trên, răng ở dưới. Vàng hợp ổ vàng, xanh hợp ổ xanh
    const key = (x, y, z, s = 1, c = C.yellow) => [[G.torus(.17, .055), c, x, y + .2 * s, z, { s }], [G.box(.09, .46, .08, .02), c, x, y - .19 * s, z, { s }], [G.box(.16, .08, .08, .02), c, x + .1 * s, y - .36 * s, z, { s }], [G.box(.12, .08, .08, .02), c, x + .08 * s, y - .22 * s, z, { s }]];
    // Bản vẽ: hình cái tủ bằng nét trắng, bên phải là chỗ dán chìa
    const plan = (w, h, y, on) => { const p = [[G.box(w, h, .04, .02), INK, 0, y, 0]], a = -w * .43, b = w * .13, t = h * .36; for (let i = 0; i < 4; i++) p.push([G.box(.014 * w + .01, t * 2, .012, .004), LINE, a + (b - a) * i / 3, y, .024]); for (let i = 0; i < 3; i++) p.push([G.box(b - a, .014 * w + .01, .012, .004), LINE, (a + b) / 2, y - t + t * i, .024]); if (on) p.push(...key(w * .31, y, .05, h * .78)); else p.push([G.box(w * .25, h * .34, .014, .004), LINE, w * .31, y, .024]); return p; };
    const easel = k.build([[G.box(2.5, 2.1, .1, .05), C.wood, 0, 1.65, -.06], [G.box(.1, 2.6, .1, .03), C.woodDark, -.9, 1.3, -.18, { rx: .1 }], [G.box(.1, 2.6, .1, .03), C.woodDark, .9, 1.3, -.18, { rx: .1 }]]);
    const page = k.build(plan(2.3, 1.9, 1.65, false)), bigKey = k.build(key(.72, 1.65, .09, 1.45)), hint = k.sign('ask\nsafe', .54, .6, { bg: LINE }); page.add(bigKey, hint); hint.position.set(.713, 1.65, .05); easel.add(page); easel.position.set(-4.05, Y, -1.35); easel.rotation.y = .22;
    // Chồng bản cũ (lịch sử git)
    const old = k.build(() => { const p = []; for (let i = 0; i < 6; i++) p.push([G.box(1.05, .07, .78, .02), i % 2 ? INK : '#7fa3c6', (i % 3 - 1) * .04, .04 + i * .075, (i % 2) * .05, { ry: (i % 3 - 1) * .09 }]); return p; }), oldKey = k.build([[G.torus(.17, .055), C.yellow, .2, .51, 0, { rx: Math.PI / 2 }], [G.box(.46, .07, .09, .02), C.yellow, -.18, .51, 0], [G.box(.08, .07, .16, .02), C.yellow, -.34, .51, .09]]); old.add(oldKey); old.position.set(-4.6, Y, .8); old.rotation.y = .2;
    // Ba thợ, mỗi người một bản chép
    const WX = [-2.75, -1.85, -.95], WZ = .3, crew = k.crowd(3, [C.orange, C.sky, C.pink]), dirty = k.many(plan(.86, .64, 0, true), 3), clean = k.many(plan(.86, .64, 0, false), 3);
    WX.forEach((x, i) => crew.set(i, x, WZ, .1, 1, Y));
    const hand = n => WX.forEach((x, i) => { for (const m of [dirty, clean]) if (i === n) m.hide(i); else m.set(i, x + .03, Y + .42, WZ + .34, 1, .1); });
    const fall = k.group(k.build(plan(.86, .64, 0, true)), k.build(plan(.86, .64, 0, false)));
    // Két
    const safe = k.build([[G.box(1.35, 1.5, 1, .1), C.steel, 0, .8, 0], [G.box(1.1, 1.2, .08, .05), C.dark, 0, .82, .5], [G.torus(.24, .05), C.white, -.12, .82, .58], [G.box(.5, .06, .06, .02), C.white, -.12, .82, .58], [G.box(.06, .5, .06, .02), C.white, -.12, .82, .58], [G.box(.16, .3, .06, .02), C.yellow, .38, .82, .55], [G.box(.2, .1, .6, .03), C.dark, -.45, .05, 0], [G.box(.2, .1, .6, .03), C.dark, .45, .05, 0]]); safe.position.set(.95, Y, -1.45);
    const lamp = k.mesh(G.sph(.12, 12), C.mint, { emissive: C.mint, glow: .6 }); safe.add(lamp); lamp.position.set(0, 1.62, .2);
    // Kho đồ của khách: cửa cuốn, đồ bên trong, trụ gắn ổ khóa
    const HX = 3.75, HZ = -1.05, barn = k.build(() => { const p = [[G.box(2.9, .12, 1.7, .03), C.steel, 0, .06, 0], [G.box(2.9, 2.2, .12, .03), '#66756f', 0, 1.2, -.8], [G.box(.24, 2.2, 1.7, .04), C.white, -1.33, 1.2, 0], [G.box(.24, 2.2, 1.7, .04), C.white, 1.33, 1.2, 0], [G.box(3.2, .5, 1.95, .06), C.mint, 0, 2.5, 0], [G.box(2.4, .07, .9, .02), C.wood, 0, 1.18, -.3]]; [C.orange, C.pink, C.sky, C.yellow, C.wood, C.purple].forEach((c, i) => p.push([G.box(.56, .56, .56, .04), c, -.75 + (i % 3) * .75, i < 3 ? .41 : 1.5, -.25], [G.box(.12, .57, .57, .02), '#fff8e6', -.75 + (i % 3) * .75, i < 3 ? .41 : 1.5, -.25])); return p; });
    barn.position.set(HX, Y, HZ);
    const sign = k.sign('STORE', 1.3, .42, { bg: 'none', fg: '#ffffff' }); barn.add(sign); sign.position.set(0, 2.5, .99);
    const door = k.build(() => { const p = []; for (let i = 0; i < 8; i++) p.push([G.box(2.42, .25, .08, .03), i % 2 ? '#aebbb8' : '#c2ccc6', 0, -.13 - i * .262, 0]); return p; }); door.position.set(0, 2.24, .8); barn.add(door);
    const lock = c => k.build([[G.box(.52, .46, .22, .08), c, 0, .23, 0], [G.torus(.16, .05, Math.PI), C.dark, 0, .46, 0], [G.cyl(.06, .06, .04, 14), C.dark, 0, .27, .11, { rx: Math.PI / 2 }], [G.box(.05, .14, .04, .01), C.dark, 0, .17, .11]]);
    const post = k.build([[G.box(.62, 1.75, .16, .05), C.woodDark, 0, .88, 0], [G.box(.8, .1, .4, .03), C.dark, 0, .05, 0]]); post.position.set(HX - 1.78, Y, .1);
    const L1 = lock(C.yellow), L2 = lock(C.mint); post.add(L1, L2);
    // Xe hàng và kẻ gian
    const van = k.truck(C.sky), vk1 = k.build(key(.05, 1.62, 0, 1)), vk2 = k.build(key(.05, 1.62, 0, 1, C.mint)), load = k.crate(C.orange, .46); van.add(vk1, vk2, load); load.position.set(-.55, 1.12, 0);
    const thief = k.build([[G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), '#4c5058', 0, 0, 0], [G.sph(.21), '#ffd2ab', 0, .87, 0], [G.dome(.235), '#2c3036', 0, .92, 0], [G.cyl(.216, .216, .1), '#2c3036', 0, .87, 0], [G.sph(.034, 8), '#ffffff', -.08, .875, .205], [G.sph(.034, 8), '#ffffff', .08, .875, .205]]), tk = k.build(key(.42, .66, .2, 1)), loot = k.crate(C.pink, .46); thief.add(tk, loot); loot.position.set(0, .22, .42);

    let mode = 'paper'; const V = { x: .75, z: .6 }, T = { x: -1.4, z: 1.75 }, AT = { x: 3.3, z: .62 };
    const shut = v => { door.scale.y = v; };
    const roll = up => k.tween(520, t => shut(up ? 1 - t * .9 : .1 + t * .9));
    const has = (p1, p2, t) => { vk1.visible = p1; vk2.visible = p2; tk.visible = t; };
    const kho = (t, tone) => k.stat('kho', t, tone);
    const light = c => { lamp.material.color.set(c); lamp.material.emissive.set(c); };
    const reset = () => {
      vl.show(true);
      const p = mode === 'paper';
      [van, thief, easel, safe, post, old, bigKey, vk1, vk2, L1].forEach(o => { o.scale.setScalar(1); }); vk1.position.set(0, 0, 0); vk2.position.set(0, 0, 0); old.position.x = -4.6; k.state(van, null); k.state(thief, null);
      van.position.set(V.x, Y, V.z); van.rotation.y = 0; thief.position.set(T.x, 0, T.z); thief.rotation.y = 0; safe.position.x = .95;
      has(p, false, false); load.visible = loot.visible = fall.visible = false; shut(1); light(C.mint); hand(-1);
      bigKey.visible = oldKey.visible = dirty.mesh.visible = p; hint.visible = clean.mesh.visible = !p; fall.children[0].visible = p; fall.children[1].visible = !p;
      L1.visible = true; L1.position.set(0, 1.02, .16); L1.rotation.z = 0; L2.visible = false; L2.position.set(0, .32, .16);
      k.stat('n', p ? '5 places' : '1 place', p ? 'bad' : 'good'); k.stat('ttl', p ? 'forever' : '1 hour', p ? 'bad' : 'good'); kho('safe', '');
    };
    const drift = () => { hand(1); fall.visible = true; fall.position.set(WX[1], Y + .7, WZ + .4); return k.tween(1100, t => { fall.position.set(WX[1] + (T.x - WX[1]) * t, Y + .7 + Math.sin(t * Math.PI) * 1.3 - t * .15, WZ + .4 + (T.z + .36 - WZ - .4) * t); fall.rotation.set(Math.sin(t * 9) * .4 * (1 - t), t * 6.28, Math.sin(t * 7) * .5 * (1 - t)); }); };
    const drive = (to, ms = 900) => k.move(van, to, ms);
    const fetch = async (o, wait = 200) => { light(C.yellow); await k.wait(wait); o.visible = true; o.position.set(.95 - van.position.x + .25, .1, -1.45 - van.position.z + .7); light(C.mint); await k.hop(o, { x: 0, y: 0, z: 0 }, .7, 620); };
    const goIn = async () => { await drive(AT, 850); await roll(true); load.visible = true; await k.pop(load); await roll(false); };

    const drop = () => k.run(async () => {
      reset(); k.note('The wind blows one copy out into the street.'); await drift();
      if (mode === 'paper') {
        k.note('The key is right there on the paper. A thief picks it up.', 'bad'); tk.visible = true; await k.pop(tk); await k.wait(350);
        k.note('The boss hurries to erase the key on the original…'); await k.move(bigKey, { s: .01 }, 420); bigKey.visible = false; k.puff([-3.4, 1.9, -1], { n: 10 }); k.stat('n', '4 places', 'bad'); await k.wait(650);
        k.note('…but the dropped sheet and the old pile still have the key.', 'bad'); await Promise.all([k.shake(old, 700, .05), k.shake(fall, 700, .05)]); fall.visible = false;
        vl.show(false); await k.move(thief, { x: 2.75, y: Y, z: .95, ry: -2.6 }, 850); await k.shake(L1, 260, .04); await roll(true); kho('opened', 'bad'); loot.visible = true; await k.pop(loot); thief.rotation.y = 0;
        k.note('The old key still opens the store. Once leaked, change the lock.', 'bad'); return;
      }
      k.note('The sheet only says “ask the safe”, with no key on it.', 'good'); await k.wait(700); fall.visible = false;
      await k.move(van, { x: 2.3 }, 450); await k.move(thief, { x: .95, y: Y, z: -.35, ry: Math.PI }, 800); light(C.red); k.note('The safe checks the card: not a company truck, no key.', 'good'); await k.shake(safe, 550, .05);
      await k.move(thief, { x: T.x, y: 0, z: T.z, ry: 0 }, 550); light(C.mint);
      k.note('The truck shows its card and the safe gives a 1-hour key.'); await drive({ x: V.x }, 500); await fetch(vk1); await goIn(); kho('right truck in', 'good');
      k.note('When time\'s up the key dies, nobody has to collect it.', 'good'); await k.move(vk1, { s: .01 }, 500); vk1.visible = false; vk1.scale.setScalar(1);
    });
    const dropLock = async () => { k.move(L1, { x: -.45, rz: 1.2 }, 450); await k.move(L1, { y: 0, z: .5 }, 450, k.ease.in); k.puff([HX - 2.2, .3, .6], { n: 8 }); await k.move(L1, { s: .01 }, 300); L1.visible = false; };
    const swap = () => k.run(async () => {
      reset();
      if (mode === 'paper') {
        k.note('Gold lock off at once, blue one on. The leaked key is useless.'); await dropLock(); L2.visible = true; L2.position.y = 1.02; await k.pop(L2); await k.wait(500);
        k.note('But the delivery truck is also holding the gold key…'); await drive(AT, 900); k.state(van, 'hot'); kho('truck stuck', 'bad'); await k.shake(van, 700, .06); k.state(van, null);
        k.note('All 5 sheets must be reprinted and handed out. Closed for half a day.', 'bad'); return;
      }
      vk1.visible = true; k.note('Fit the blue lock alongside. Now either key opens.'); L2.visible = true; await k.pop(L2); await goIn(); load.visible = false; kho('no downtime', 'good');
      k.note('The safe starts handing blue keys to trucks that ask.'); await drive(V, 700); await k.move(vk1, { s: .01 }, 260); vk1.visible = false; vk1.scale.setScalar(1); await fetch(vk2);
      k.note('Nobody uses the gold key now: remove the old lock.'); await dropLock(); await goIn(); k.note('Keys changed and the store door never stopped for a minute.', 'good');
    });
    const P = () => mode === 'paper';
    k.explain(easel, 'Original drawing', () => P() ? 'source code. Tape a key here and every copy of the drawing has it.' : 'source code. It only names the key to ask for, not the key.', { y: 2.85 });
    k.explain(old, 'Old copies', () => P() ? 'git history. Erase the key from the new one, the old still has it.' : 'git history. No key was ever on it, so nothing to leak.', { y: .75 });
    const sl = k.explain(safe, 'Key safe', () => P() ? 'not there yet, so keys lie everywhere.' : 'checks each machine\'s card, gives short-lived keys and notes who took them.', { y: 1.95 });
    k.explain(barn, 'Customer store', 'the database. The lock on the left: only a same-color key opens it.', { y: 3 });
    const vl = k.explain(van, 'Delivery truck', () => P() ? 'a service that needs the store. Holds a key copied off the drawing, for good.' : 'a service that needs the store. It asks the safe with its machine card.', { y: LOW, z: .45 });
    k.explain(thief, 'Thief', 'only needs to pick up one copy, no lock to break.', { y: LOW, z: .2 });
    const setMode = m => { mode = m; k.state(safe, m === 'paper' ? 'ghost' : null); lamp.visible = m !== 'paper'; sl.text(m === 'paper' ? 'No safe yet' : 'Key safe'); k.run(async () => reset()); };
    setMode('paper');

    return {
      fit: { center: [0, 1.3, .1], box: [10.8, 3.1, 4.6], az: .1, pol: 1.08, tall: { center: [0, .95, .1], box: [10.6, 2.8, 3.8], az: .06, pol: 1.02 } },
      stats: [['n', 'Places with key'], ['ttl', 'Working keys'], ['kho', 'Store']],
      controls: [
        { type: 'seg', id: 'mode', options: [['paper', 'Key on drawing'], ['safe', 'Key in safe']], value: 'paper' },
        { type: 'btn', id: 'drop', label: 'Drop a copy', main: true },
        { type: 'btn', id: 'swap', label: 'Change the lock' },
      ],
      hello: 'Every drawing has the store key. Press “Drop a copy” and see.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'paper' ? 'Every worker has a drawing, so every worker has the key.' : 'The key is only in the safe now. Press “Drop a copy” again.'); } if (id === 'drop') drop(); if (id === 'swap') swap(); },
      tick(dt, t) { thief.children[0].position.y = Math.abs(Math.sin(t * 2.4)) * .025; },
    };
  },
};
