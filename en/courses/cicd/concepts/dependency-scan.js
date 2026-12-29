// Ba xe chở đồ mua ngoài. Hộp nào cũng đẹp, nhưng trong hộp còn hộp nhỏ, và một hộp nhỏ bị hỏng.
import { makeNode } from '../world/models.js';
const BOX = ['Fresh cream', 'Chocolate', 'Sugar flowers'], BAD = 4, NEWS = 7; // BAD: cacao trong sô-cô-la, NEWS: men nở trong đường hoa

export default {
  real: 'Checking flour and eggs',
  map: [['Flour, eggs and milk you buy in', 'Outside libraries'], ['There\'s cocoa inside the chocolate', 'Libraries of libraries (transitive)'], ['A list of batches reported bad', 'Known vulnerabilities (CVE)'], ['The ingredient list on the cake', 'SBOM']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The shop buys flour and chocolate from others. Each delivery, it opens and checks them, even what\'s inside. Bad batches go back. Then it all goes on a list, so bad news is easy to trace.',
  kid: ['We buy from a place we know. Why check at all?',
    ['Because they buy from others too, and they don\'t know who might have spoiled it.', '“Oh, my friend\'s friend\'s friend is a stranger!”'],
    ['Because dependencies can be transitive, a CVE slips straight into the artifact at build.', '“Is see-vee-ee an illness?” True, but Na is lost. Tell about the chocolate with cocoa inside.'],
    ['Because every familiar seller sneaks bad stuff into the box, so nobody can be trusted.', '“So we grow our own wheat?” No. Still buy from them, just open it and check.']],
  gaps: [
    ['It all passed today. Do we need to check again tomorrow?', 'Yes. Something fine today may be found bad tomorrow. With an ingredient list you trace it fast.', 'Pick “With scanner”, then press “Breaking news”.'],
    ['Can we just keep the old kind forever, never change, to be safe?', 'No. Bad people can read about the old one\'s flaws too. Keep updating, a little at a time.'],
    ['The bad thing is deep inside. How would you even see it?', 'The machine opens each box, then the small boxes inside. From outside you\'d never see it.', 'Pick “With scanner”, then press “Take delivery”.'],
  ],
  when: ['Any app using outside libraries, which is nearly all', 'Every build, plus a daily rescan even if code hasn\'t changed', 'A big customer wants an ingredient list (SBOM)'],
  cost: ['Flags lots that doesn\'t affect you, so you filter', 'Only catches what\'s been reported, brand-new malware slips by', 'Libraries need regular upgrades, each one a test run'],
  numbers: [['The shop\'s app uses', '1,200 libraries'], ['Checking news, with SBOM', '~a few seconds'], ['Checking news, without one', '~2 days'], ['The tj-actions attack, March 2025', 'over 23,000 code repos']],
  say: 'I pin versions with a lockfile, scan libraries every build and every day, and let a robot open pull requests for patches. Each build ships with an SBOM, so when a new hole appears I know at once if we\'re hit.',
  deep: [
    ['How does a lockfile help, and why should CI run npm ci?', 'A lockfile records the exact version of every library, even libraries of libraries. npm ci installs exactly that: a missing or mismatched lockfile errors, it won\'t fix it. So strange versions can\'t sneak in.'],
    ['What does Dependabot do?', 'Three things: alerts when a library has a known hole, opens pull requests to patch it (security updates), and opens pull requests to keep things from going stale (version updates).'],
    ['What is an SBOM, and in what format?', 'The US NTIA calls it a list of software ingredients, nested inside one another. Common formats are SPDX and CycloneDX. Generate it at build and keep it with the artifact.'],
  ],
  quiz: [
    { q: 'News says library X 2.3 has a serious hole. Your package.json has no X. Verdict?', a: ['We don\'t call X, so we\'re surely safe', 'Check the lockfile, X may hide in another', 'Delete all libraries and reinstall latest'], ok: 1, why: 'package.json lists only what you call directly. Most libraries are pulled in by other libraries.' },
    { q: 'Overnight a library shipped a malicious version. Which team is most exposed this morning?', a: ['One pinning versions with a lockfile', 'One that hasn\'t upgraded since last week', 'One whose CI grabs the latest itself'], ok: 2, why: 'Scanners don\'t know brand-new malware yet. A lockfile blocks it by not jumping to unknown versions.' },
    { q: 'The scanner reports 140 holes. Which first?', a: ['Severe ones in code customers reach, with fixes out', 'Alphabetically, top to bottom, so none is missed', 'Turn off the scanner, nobody reads that much'], ok: 0, why: 'Not all are equally dangerous. Severe, reachable and fixable now go first.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SX = c => 1.35 + c * 1.5, COL = [C.pink, C.woodDark, C.sky], TOP = Y + .5;
    k.platform(11, 6.4, '#f1e2c8', .14);
    const trucks = [-1.95, 0, 1.95].map((z, i) => { const t = k.truck([C.yellow, C.orange, C.mint][i]); t.userData.z = z; return t; }), crates = COL.map(c => k.crate(c, .62));
    const scan = makeNode(k, { k: 'scan' }); scan.position.set(-1.35, Y, 0);
    const table = k.build([[G.box(4.7, .42, 2.2, .06), C.wood, 0, .25, 0], [G.box(4.8, .08, 2.3, .03), C.woodDark, 0, .46, 0]]); table.position.set(2.85, Y, .75);
    const stand = k.build([[G.cyl(.8, .95, .7, 32), C.white, 0, .35, 0], [G.cyl(.88, .88, .08, 32), C.yellow, 0, .72, 0]]); stand.position.set(2.85, Y, -1.75); const cake = k.cake(C.pink); cake.scale.setScalar(1.75); cake.position.set(2.85, Y + .76, -1.75);
    // Tờ thành phần: 3 dòng lớn, mỗi dòng có 3 dòng con
    const sheet = k.build([[G.box(1.5, 2.1, .08, .05), C.paper, 0, 1.45, 0], [G.box(.6, .16, .14, .05), C.woodDark, 0, 2.5, .02], [G.box(.12, .5, .12, .03), C.steel, 0, .25, -.02]]); sheet.position.set(.35, Y, -2.1);
    const rows = [...Array(12).keys()].map(i => { const big = i % 4 === 0, m = k.mesh(G.box(big ? 1.1 : .8, .1, .03, .02), C.steel); m.position.set(.35 + (big ? -.05 : .1), Y + 2.28 - i * .152, -2.04); return m; });
    const small = k.many(G.box(.34, .34, .34, .05), 9), at = i => [SX(i / 3 | 0) + (i % 3 - 1) * .43, TOP + .19, 1.4], up = i => [-1.35 + (i % 3 - 1) * .5, Y + 1.95, .3], tint = (i, c) => small.color(i, c);
    const fly = (i, a, b, ms = 380, h = .5) => k.tween(ms, t => small.set(i, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t, .3 + .7 * t));
    const you = k.person(C.blue, { hat: 'chef' }), spot = k.group();

    let on = false;
    const crateL = crates.map((c, i) => k.explain(c, BOX[i], ['bought from a farm, with butter, milk and eggs inside.', 'bought from a factory, with sugar, cocoa and vanilla inside.', 'bought from another shop, with flour, yeast and coloring inside.'][i], { y: .95 }));
    const scanL = k.explain(scan, 'Scanner', 'opens each box and checks every item against the list of reported bad goods.', { y: -.1, z: 1.2 }), cakeL = k.explain(cake, 'The shop\'s cake', 'your app. Most of its filling was made by other people.', { y: 1.35 }), sheetL = k.explain(sheet, 'Ingredient list', 'SBOM: lists everything in the cake, even things inside things.', { y: 2.7 }), spotL = k.label(spot, '', { y: .35, tone: 'hot' });
    const paint = (c, col) => { for (let i = c * 4; i < c * 4 + 4; i++) rows[i].material.color.set(col); };
    const reset = () => {
      trucks.forEach((t, i) => t.position.set(-4.35, Y, t.userData.z)); crates.forEach((c, i) => { c.position.set(-4.6, Y + 1.13, trucks[i].userData.z); c.rotation.z = 0; crateL[i].text(BOX[i]).cls('').show(true); k.state(c, null); }); for (let i = 0; i < 9; i++) { small.hide(i); tint(i, C.paper); } [0, 1, 2].forEach(c => paint(c, '#dccfb0'));
      k.state(scan, on ? null : 'dim'); scanL.text(on ? 'Scanner' : 'No scanner yet').cls(on ? '' : 'off'); sheet.visible = on; rows.forEach(r => { r.visible = on; }); sheetL.show(on); k.state(cake, 'dim'); cakeL.text('The shop\'s cake').cls(''); spotL.show(false); you.visible = false;
      k.stat('bad', 0); k.stat('seen', '0/12'); k.stat('ask', '–');
    };
    const mark = (i, t, tone, p = at(i)) => { spot.position.set(...p); spotL.text(t).cls(tone).show(true); };
    const settle = () => { crates.forEach((c, i) => { crateL[i].show(false); c.position.set(SX(i), TOP, .45); if (on) paint(i, C.mint); }); k.state(cake, null); if (on) { for (let i = 0; i < 9; i++) { small.set(i, ...at(i)); tint(i, C.mint); } k.stat('seen', '12/12', 'good'); } };
    const bake = async () => { crates.forEach((c, i) => k.send(k.path([[SX(i), TOP + .6, .3], [2.85, Y + 1.4, -1.6]], { lift: .8 }), { color: COL[i], speed: 5, size: .15 })); await k.wait(650); k.state(cake, null); k.puff([2.85, 2.2, -1.5], { n: 14, color: [C.pink, C.yellow] }); };
    const receive = () => k.run(async () => {
      reset(); let seen = 0; k.note(on ? 'Everything goes through the scanner. It opens the boxes, even the small ones inside.' : 'Three trucks arrive and unload straight onto the table. Every box looks great outside.');
      for (let c = 0; c < 3; c++) {
        const z = trucks[c].userData.z, bed = { x: -3.95, y: Y + 1.13, z }; k.move(trucks[c], { x: -3.7 }, 260); await k.move(crates[c], { x: -3.95 }, 260);
        if (!on) { await k.hop(crates[c], { x: SX(c), y: TOP, z: .45 }, 1.5, 700); crateL[c].show(false); continue; }
        for (let fixed = c !== 1; ; fixed = true) {
          await k.hop(crates[c], { x: -2.45, y: Y + .57, z: 0 }, .7, 340); await k.move(crates[c], { x: -1.35 }, 220); const L = [c * 3, c * 3 + 1, c * 3 + 2]; L.forEach(i => tint(i, C.paper)); await Promise.all(L.map(i => fly(i, [-1.35, Y + 1.2, 0], up(i), 260, 0)));
          let bad = false; for (const i of L) { await k.wait(130); bad = i === BAD && !fixed; tint(i, bad ? C.red : C.mint); if (bad) break; seen = Math.min(12, seen + 1); k.stat('seen', `${seen}/12`); }
          if (!bad) { seen = c * 4 + 4; k.stat('seen', `${seen}/12`, seen === 12 ? 'good' : ''); break; }
          k.state(scan, 'hot'); k.shake(scan, 400, .05); mark(BAD, 'Cocoa lot 7: bad', 'hot', up(BAD)); crateL[1].text('Send back').cls('hot'); k.note('The chocolate box looks clean, but the cocoa inside is on the bad list.', 'bad'); await k.wait(1300);
          k.state(scan, null); spotL.show(false); L.forEach(i => small.hide(i)); await k.move(crates[c], { x: -2.45 }, 200); await k.hop(crates[c], bed, .7, 340); crateL[1].text('Patched batch').cls('good'); k.note('Send it back, take the patched batch, then check again from scratch.'); await k.wait(350);
        }
        await k.move(crates[c], { x: -.2 }, 240); await Promise.all([k.hop(crates[c], { x: SX(c), y: TOP, z: .45 }, .8, 420), ...[0, 1, 2].map(j => fly(c * 3 + j, up(c * 3 + j), at(c * 3 + j), 420))]); paint(c, C.mint); crateL[c].show(false);
      }
      await bake(); if (on) { k.stat('bad', 0, 'good'); cakeL.cls('good'); k.note('All 12 items checked, the bad batch stopped at the door. The ingredient list is written too.', 'good'); return; }
      await k.wait(500); k.state(cake, 'hot'); k.shake(cake); cakeL.text('Bad stuff in cake').cls('hot'); k.stat('bad', 1, 'bad'); await Promise.all([3, 4, 5].map(i => { tint(i, i === BAD ? C.red : C.paper); return fly(i, [SX(1), TOP + .4, .45], at(i)); })); mark(BAD, 'Cocoa lot 7: bad', 'hot'); crateL[1].show(true);
      k.note('The bad item was inside the chocolate box. Nobody opened it, so it went into the cake.', 'bad');
    });
    const news = () => k.run(async () => {
      reset(); settle(); k.note('News: yeast 2.3 has a hole. Yesterday everyone thought it was fine.', 'bad'); await k.wait(1300);
      if (on) {
        const hit = rows[10]; hit.material.color.set(C.red); rows[8].material.color.set(C.orange); k.shake(sheet, 300, .03); await k.wait(350); tint(NEWS, C.red); mark(NEWS, 'Yeast 2.3: here', 'hot'); crateL[2].show(true).cls('hot'); k.stat('ask', '~a few seconds', 'good'); k.note('Check the list: yeast is in the sugar flowers, and the sugar flowers are on the cake.'); await k.wait(2000);
        tint(NEWS, C.mint); hit.material.color.set(C.mint); rows[8].material.color.set(C.mint); mark(NEWS, 'Yeast 2.4: patched', 'good'); crateL[2].cls(''); k.puff([at(NEWS)[0], 1.3, 1.4], { n: 10, color: C.mint }); k.note('You know exactly where each item sits, so you swap only that one.', 'good'); return;
      }
      you.visible = true; you.rotation.y = Math.PI; k.note('Do we use it? With no list, you open every box to find out.');
      for (let i = 0; i <= NEWS; i++) { const p = at(i); you.position.set(p[0], Y, 2.45); tint(i, i === NEWS ? C.red : C.paper); await fly(i, [SX(i / 3 | 0), TOP + .4, .45], p, 330); k.stat('ask', i < NEWS ? `${(i + 1) * 6} h` : '~2 days', 'bad'); if (i < NEWS) mark(i, 'Not this', 'off'); await k.wait(200); }
      mark(NEWS, 'Here it is!', 'hot'); crateL[2].show(true).cls('hot'); k.state(cake, 'hot'); cakeL.text('We\'re hit!').cls('hot'); k.stat('bad', 1, 'bad'); k.note('Two days to answer “are we hit?”. Bad people don\'t wait.', 'bad');
    });
    reset();

    return {
      fit: { center: [0, 1.2, .1], box: [10.2, 2.9, 4.7], az: .14, pol: 1, tall: { center: [0, 1.1, .2], box: [10, 3, 5.2], az: 0, pol: .9 } },
      stats: [['bad', 'Bad goods in'], ['seen', 'Items checked'], ['ask', 'Check the news']],
      controls: [
        { type: 'seg', id: 'on', options: [['no', 'No scan'], ['yes', 'With scanner']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Take delivery', main: true },
        { type: 'btn', id: 'news', label: 'Breaking news' },
      ],
      hello: 'Three trucks of bought-in goods just arrived. Press “Take delivery” and see what gets into the cake.',
      on(id, v) { if (id === 'on') { on = v === 'yes'; k.run(async () => reset()); k.note(on ? 'A scanner at the door. It writes the ingredient list as it checks.' : 'Use it as it arrives, trust the seller.'); } if (id === 'go') receive(); if (id === 'news') news(); },
    };
  },
};
