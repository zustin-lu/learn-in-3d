// Xe đi chợ xa hay lấy trên kệ cạnh lò: kệ dán nhãn theo lockfile, và chuyện gì xảy ra khi nhãn không đổi theo.
import { makeNode } from '../world/models.js';
const TAG = ['a91f', 'c07b', '5e2d', 'b84c']; // mã của lockfile qua từng lần đổi thư viện

export default {
  real: 'The shelf by the oven',
  map: [['The faraway market', 'Online library store (npm…)'], ['A shelf right by the oven', 'CI cache'], ['The label on the jar', 'Cache key: a hash of the lockfile'], ['Old label, different contents needed', 'Stale cache']],
  plain: 'Walking to the faraway market daily for the same flour is a waste. Buy once, put it on a shelf by the oven, label what\'s inside. If the list hasn\'t changed, take it off the shelf. Only shop again if it has.',
  kid: ['What if there\'s an old flour jar on the shelf and we don\'t know?',
    ['Check the label. It has to match today\'s list, and one item off means buying a fresh jar.', '“So read the label before opening the jar!”'],
    ['The cache key is a hash of the lockfile. If the lockfile changes, you get a miss, not stale stuff.', '“What song is lock-file?” True, but Na is lost. Tell about the label stuck on the jar.'],
    ['No worries, a warm shelf by the oven keeps flour as good as freshly bought, however long.', '“Flour never goes bad?” It does. That\'s why each jar needs a label, to show when it\'s old.']],
  gaps: [
    ['Can I just stick a label saying “baking stuff”?', 'Then the list changes but the label doesn\'t. You grab the old stuff from the shelf, thinking it\'s new.', 'Pick “Fixed label” and “New library”, then press “Run CI”.'],
    ['A new list means shopping again, so why a shelf?', 'You shop again just once. After that, the list is the same and it\'s on the shelf.', 'Pick “By lockfile” and “New library”, press “Run CI”, then switch to “Code only” and press again.'],
    ['What if the shelf fills up?', 'Throw out jars nobody has touched in a while. No harm done, at worst one more trip to the market.'],
  ],
  when: ['CI downloads the same libraries every single run', 'Downloads rarely change, but code changes daily', 'Images have layers, and lower ones rarely change'],
  cost: ['A wrong key runs on old stuff while CI stays green', 'Anyone who can open a PR can read it: no secrets', 'Cache bugs are hard to guess, try clearing it'],
  numbers: [['Download 1,200 packages', '~4 minutes'], ['Take from cache', '~10 seconds'], ['GitHub\'s default per repo', '10 GB'], ['Unused entries are removed after', '7 days']],
  say: 'I cache libraries by the lockfile hash: unchanged means reuse, changed means download. The cache is only for speed, CI must still work with it wiped, and secrets never go in it.',
  deep: [
    ['One package changes in the lockfile. Do you download all 1,200 again?', 'Not necessarily. restore-keys lets you borrow the closest cache, then npm ci fetches only what\'s missing. Since npm ci follows the lockfile exactly, the result is still right.'],
    ['Why can\'t my new branch see the next branch\'s cache?', 'GitHub only lets you read the cache of your own branch, the default branch and a pull request\'s base branch. So run CI on main to fill a cache every branch can use.'],
    ['Docker caches too. How do you hit it?', 'If a layer changes, every layer after it is rebuilt. So copy package.json and the lockfile first, install libraries, then copy the code. Code edits then skip the install.'],
  ],
  quiz: [
    { q: 'The cache key is fixed as “deps”. Libraries changed, but CI still runs the old ones. Fix?', a: ['Put the lockfile hash in the key', 'Turn off the cache to be safe', 'Clear the cache every morning'], ok: 0, why: 'The key must change when the contents do. No cache is right but slow, and a daily wipe can still be wrong all day.' },
    { q: 'The Dockerfile copies all code, then installs libraries. What if you change one word of code?', a: ['Only the code layer rebuilds, fast', 'Libraries get installed all over again', 'Docker errors on mismatched layers'], ok: 1, why: 'The code layer comes first, so changing it redoes all after it. Copy the lockfile and install first, code last.' },
    { q: 'A teammate keys the cache by commit hash to be safe. What happens?', a: ['It works, and faster than before', 'Now and then it grabs another branch\'s', 'It misses the cache almost every time'], ok: 2, why: 'Every commit differs, so no old label matches. Base the key on what decides the contents: the lockfile.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SH = [1.35, -1.35], OV = [3.75, -1.1];
    k.platform(11.6, 6.4, '#f1e2c8', .14);
    // Đường ra chợ
    k.build([[G.box(7.4, .03, 1.15, .01), C.gray, -1.2, .02, 0], ...Array.from({ length: 8 }, (_, i) => [G.box(.45, .035, .08, .01), '#ffffff', -4.4 + i * .92, .025, 0])]).position.set(0, Y, 1.55);
    const shop = makeNode(k, { k: 'registry' }); shop.position.set(-4.3, Y, -.95); shop.scale.setScalar(1.05);
    const shopL = k.explain(shop, 'Online store', 'holds every library. Far away, and slow when busy.', { y: 2.35 });
    const truck = k.truck(C.sky), A = -3.9, B = 1.5; truck.position.set(A, Y, 1.55);
    const oven = makeNode(k, { k: 'build' }); oven.position.set(OV[0], Y, OV[1]); oven.scale.setScalar(1.15); const ovenL = k.explain(oven, 'CI machine', 'each run gets a spotless machine with no libraries at all.', { y: 2.45 });
    // Kệ và các hũ
    const shelf = k.build([[G.box(.12, 2, .8, .03), C.woodDark, -1.05, 1, 0], [G.box(.12, 2, .8, .03), C.woodDark, 1.05, 1, 0], ...[.12, 1.05, 1.94].map(y => [G.box(2.2, .1, .85, .03), C.wood, 0, y, 0])]); shelf.position.set(SH[0], Y, SH[1]);
    const shelfL = k.explain(shelf, 'Shelf (cache)', () => mode === 1 ? 'jars labeled with the lockfile hash. Only a matching label gets taken.' : mode === 2 ? 'the label always says “deps”, so nobody knows if the contents are old.' : 'not in use. Every run goes to the market.', { y: 2.35 });
    const jars = TAG.map((_, i) => { const j = k.build([[G.cyl(.27, .29, .5, 24), [C.yellow, C.mint, C.purple, C.orange][i], 0, .25, 0], [G.cyl(.21, .21, .12, 20), C.woodDark, 0, .55, 0]]), s = k.sign('', .5, .25, { bg: C.paper, size: .19 }), g = k.group(j, s); s.position.set(0, .26, .3); g.userData.s = s; g.userData.j = j; return g; });
    const at = i => [SH[0] + (i % 2 ? .5 : -.5), Y + (i > 1 ? 1.1 : .17), SH[1] + .05];
    // Danh sách cần mua hôm nay
    const board = k.build([[G.box(.1, 1, .1, .03), C.woodDark, 0, .5, 0], [G.box(1.75, .95, .1, .06), C.paper, 0, 1.3, 0]]), list = k.sign('', 1.6, .8, { bg: 'none', fg: C.navy }), lock = k.group(board, list); list.position.set(0, 1.3, .07); lock.position.set(-1.5, Y, -1.35);
    k.explain(lock, 'Lockfile', 'records each package\'s exact name and version. Change one and the hash changes.', { y: 2 });
    const cake = k.cake(C.pink); cake.scale.setScalar(.9);

    let mode = 0, change = false, ver = 0, have = -1, spin = 0; // have: hũ đang nằm trên kệ (mới nhất)
    const show = () => jars.forEach((j, i) => { j.visible = mode === 1 ? i <= have && i > have - 4 && kept.has(i) : mode === 2 && i === have; if (j.visible) { j.position.set(...at(mode === 1 ? i : 0)); j.scale.setScalar(1); j.userData.s.set(mode === 1 ? TAG[i] : 'deps'); k.state(j.userData.j, null); } });
    const kept = new Set(), paper = () => list.set(`Need 1,200 packs
code ${TAG[ver]}`);
    const idle = () => { truck.position.set(A, Y, 1.55); truck.rotation.y = 0; cake.visible = false; k.state(cake, null); k.state(oven, null); k.state(shelf, mode ? null : 'ghost'); shelfL.text(mode ? 'Shelf (cache)' : 'No shelf yet').cls(mode ? '' : 'off'); shopL.cls(''); ovenL.text('CI machine').cls(''); spin = 0; paper(); show(); k.stat('get', '–'); k.stat('all', '–'); k.stat('hit', '–'); };
    const wipe = () => { ver = 0; have = mode === 2 ? 0 : -1; kept.clear(); idle(); };
    const clock = async (ms, from, to) => k.tween(ms, f => ovenL.text(`${(from + (to - from) * f).toLocaleString('en', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} min`), k.ease.lin);

    const run = () => k.run(async () => {
      idle(); if (change) { if (ver === TAG.length - 1) { ver = 1; have = 0; kept.clear(); kept.add(0); show(); } else ver++; paper(); k.shake(lock, 400); k.note(`A new package is added. The lockfile changes, so the hash does too: ${TAG[ver]}.`); await k.wait(900); }
      const hit = mode === 1 ? kept.has(ver) : mode === 2 && have >= 0, stale = hit && mode === 2 && have !== ver;
      if (mode) { k.shake(shelf, 350, .04); shelfL.text(hit ? mode === 1 ? `Jar ${TAG[ver]} found` : 'Jar “deps” found' : `No jar ${TAG[ver]}`).cls(hit ? 'good' : 'yel'); k.stat('hit', hit ? 'hit' : 'miss', hit ? 'good' : 'warn'); await k.wait(800); }
      if (hit) {
        const j = jars[mode === 1 ? ver : have]; k.note(mode === 2 && change ? 'The label is still “deps”, same as ever. The machine thinks it\'s right and takes it.' : 'Label matches, take it off the shelf. No market trip.'); await k.hop(j, { x: OV[0] - .2, y: Y + 1.1, z: OV[1] + 1 }, .8, 650); k.stat('get', '~10 seconds', 'good'); await k.wait(250); await k.hop(j, { x: at(mode === 1 ? ver : 0)[0], y: at(mode === 1 ? ver : 0)[1], z: at(0)[2] }, .7, 500);
      } else {
        shopL.cls('yel'); k.note(mode ? 'The shelf doesn\'t have this jar. Off to the market.' : 'Spotless machine, so off to the market again for all 1,200 packages.'); const run = clock(2600, 0, 4); await k.move(truck, { x: B }, 2500, k.ease.io); await run; k.stat('get', '4 minutes', mode ? '' : 'bad'); shopL.cls('');
        if (mode) { have = ver; kept.add(ver); show(); const j = jars[ver], p = j.position.clone(); j.position.set(B, Y + .9, 1.5); k.note('Bring it home, label it, shelve it for next time.'); await k.hop(j, p, 1.2, 700); shelfL.text(`Jar ${TAG[ver]} stored`).cls('good'); }
      }
      spin = 1; const base = hit ? .2 : 4; await clock(900, base, base + 2); spin = 0; const total = hit ? '~2 minutes' : '6 minutes'; ovenL.text(total).cls(hit ? 'good' : ''); k.stat('all', total, hit ? 'good' : mode ? '' : 'bad');
      cake.visible = true; cake.position.set(OV[0], Y + .6, OV[1] + .7); await k.hop(cake, { x: OV[0], y: Y, z: 1.2 }, .6, 500);
      if (stale) { k.stat('hit', 'stale', 'bad'); k.state(jars[have].userData.j, 'hot'); shelfL.text(`Old stuff: ${TAG[have]}`).cls('hot'); k.state(cake, 'hot'); ovenL.text('Fake green CI').cls('hot'); k.note(`Needed ${TAG[ver]} but the jar holds ${TAG[have]}. CI is green thanks to old packages, and it'll break live.`, 'bad'); return; }
      k.puff([OV[0], .9, 1.2], { n: 10, color: C.mint });
      k.note(!mode ? 'Of 6 minutes, 4 are shopping. Next run is the same, though no library changed.' : hit && mode === 2 ? 'Fine so far, since the list hasn\'t changed. Now pick “New library” and run again.' : hit ? 'From 6 minutes down to ~2. Code changes daily, libraries only now and then.' : change ? 'Things changed, so downloading is right. Pick “Code only” and run again: a hit.' : 'The first run pays the full 6 minutes. Press run once more and see.', mode ? 'good' : 'bad');
    });
    wipe();

    return {
      fit: { center: [-.1, 1.15, .2], box: [11, 3.1, 5], az: .16, pol: .98, tall: { box: [10.8, 2.9, 4.6], az: .04, pol: .92 } },
      stats: [['get', 'Library fetch'], ['all', 'Whole CI run'], ['hit', 'Cache']],
      controls: [
        { type: 'seg', id: 'mode', options: [['0', 'No cache'], ['1', 'By lockfile'], ['2', 'Fixed label']], value: '0' },
        { type: 'btn', id: 'go', label: 'Run CI', main: true },
        { type: 'seg', id: 'chg', label: 'This time', options: [['code', 'Code only'], ['lib', 'New library']], value: 'code' },
      ],
      hello: 'Press “Run CI” twice and see if it goes to the faraway market every time.',
      on(id, v) {
        if (id === 'go') return run();
        if (id === 'chg') { change = v === 'lib'; k.run(async () => idle()); k.note(change ? 'Next run, someone adds a library.' : 'Next run only the code changes, the library list stays the same.'); return; }
        mode = +v; k.run(async () => wipe()); k.note(['Nothing is kept, so every run downloads from scratch.', 'The shelf is empty. Each jar will be labeled with the lockfile hash.', 'A jar from last week sits on the shelf. Its label always says “deps”.'][mode]);
      },
      tick(dt, t) { oven.rotation.z = spin ? Math.sin(t * 22) * .012 : 0; },
    };
  },
};
