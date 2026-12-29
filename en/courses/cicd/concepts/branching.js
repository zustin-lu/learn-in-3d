// Hai người sửa một tờ công thức: ghi đè lên nhau, hay tách hai cành rồi gộp về thân cây. Trùng dòng thì người phải chọn.
export default {
  real: 'A draft page each',
  map: [['The shared notebook', 'Main branch (main)'], ['An\'s draft and Binh\'s draft', 'Your own branch'], ['Copy the draft in', 'Merge the branch'], ['Two people edit the same line', 'Merge conflict']],
  plain: 'When two kids write on one sheet, the second one writes over the first. So each takes a draft page and copies it into the shared notebook when done. Where the two drafts differ, they sit down and choose.',
  kid: ['Why not let one finish before the other one starts?',
    ['You can, but then one just sits and waits. With a draft each, both can work at once.', '“Waiting in line for the slide takes forever!”'],
    ['You can, but with a branch both work in parallel and merge later, so conflicts are rare.', '“What\'s a con-flict?” True, but Na doesn\'t know the word. Tell the story about the two drafts.'],
    ['You can\'t, a sheet of paper only lets one kid write, and if the other one does, it tears.', '“Is paper that weak?” It won\'t tear. Taking turns still works, it\'s just slow.']],
  gaps: [
    ['If they edit two different spots, is joining them hard?', 'No. The machine stitches them together itself, and both people\'s parts stay whole.', 'Pick “Branch out” and “Different lines”, then press “Edit at once”.'],
    ['If both edit one line, can the machine choose for them?', 'No. It points at that line and stops. How many grams of sugar is something the two have to talk about.', 'Pick “Branch out” and “Same line”, then press “Edit at once”.'],
    ['Can you keep a draft for three weeks before copying it in?', 'Yes, but it\'s painful. The notebook has changed a lot and you clash everywhere. Copy in daily and it\'s a few lines.'],
  ],
  when: ['Two or more people edit the same code repo', 'You\'re trying an idea you might not keep', 'You want a machine and a teammate to check first'],
  cost: ['The longer a branch lives, the harder the merge', 'No clashing lines can still mean a broken merge', 'Too many branches and nobody knows who does what'],
  numbers: [['A branch should live', 'hours to ~2 days'], ['Open branches (DORA)', '3 at most'], ['Merge into main', 'at least once a day']],
  say: 'I open a short branch for each task and merge it into main within a day or two. Short branches mean fewer conflicts, only a few lines each, and the two people who wrote them talk it over and pick.',
  deep: [
    ['How can a merge break if no lines clash?', 'An renames a function and Binh\'s branch still calls the old name. Different lines, so Git merges it, but the app fails. So build and test again after merging.'],
    ['What is trunk-based development?', 'The whole team merges into the main branch (trunk) at least daily. DORA advises 3 open branches at most, each usually living just hours.'],
    ['A two-week job: how can you merge it daily?', 'Split it up and hide unfinished parts behind a feature flag. The code is in main, but customers don\'t see it until you flip the flag.'],
  ],
  quiz: [
    { q: 'An edits a price and Binh a photo, in one file but far apart, each on a branch. What happens on merge?', a: ['The later merge wipes out the earlier one', 'Git joins both, nobody picks by hand', 'Git makes one delete the branch and redo it'], ok: 1, why: 'Different spots, so Git can join them. Still, build and test again after merging.' },
    { q: 'Binh\'s branch is three weeks old and merging took all day. What should Binh do next time?', a: ['Split the work and merge in a day or two', 'Wait one more week to be safe, then merge', 'Copy Binh\'s whole folder on top of main'], ok: 0, why: 'The longer and bigger, the harder to untangle. Copying on top wipes out other people\'s work.' },
    { q: 'Git flags a conflict on the cake price: An wrote $39, Binh wrote $42. Who decides?', a: ['Git, since it knows which one is newer', 'Whoever merges last keeps their number', 'An and Binh talk and then pick a price'], ok: 2, why: 'The machine knows where they clash, not what the shop wants to charge. Ask the right people, then merge.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, OLD = ['Flour 500g', 'Sugar 200g', 'Price $35'], NONE = ['#fffdf7', '#fffdf7', '#fffdf7'], AN = C.orange, BI = C.sky;
    k.platform(10, 6.8, '#e6dcbc', Y);
    // Thân cây = nhánh chính, hai cành = hai nhánh
    const trunk = k.build([[G.cyl(.24, .28, 9.2, 18), C.woodDark, 0, .3, 0, { rz: Math.PI / 2 }], [G.cyl(.2, .2, .04, 18), C.wood, 4.61, .3, 0, { rz: Math.PI / 2 }], ...[-3.9, -.6, .9, 4.2].map((x, i) => [G.sph(.17, 12), i % 2 ? '#86bf92' : '#6aa77c', x, .56, i % 2 ? .1 : -.12])]); trunk.position.set(0, Y, 0);
    const way = (z, y, h = 0) => k.path([[-3.4, y + h, 0], [-1.9, y, z * .75], [0, y, z], [1.9, y, z * .75], [3.4, y + h, 0]]);
    const twig = [-2.35, 2.35].map((z, i) => { const p = k.pipe(way(z, Y + .3), { color: i ? BI : AN, r: .09 }); k.tap(p, () => k.note(i ? 'Binh\'s branch: changes here don\'t touch anyone else.' : 'An\'s branch: a separate copy, split off from the main branch.')); return p; });
    const bead = [1.75, 2.35].map((x, i) => { const b = k.mesh(G.sph(.26), i ? BI : AN); b.position.set(x, Y + .5, 0); k.tap(b, () => k.note(`The merge point: ${i ? 'Binh' : 'An'}'s part enters the main branch here.`)); return b; });
    // Tờ công thức: 3 dòng, dòng nào ai sửa thì mang màu người đó
    const card = () => { const b = k.build([[G.box(1.8, 1.5, .08, .05), C.wood, 0, 0, 0], [G.box(1.68, 1.38, .03, .02), C.paper, 0, 0, .04], [G.box(.5, .12, .12, .03), C.navy, 0, .76, .02]], 'to3dong'), ln = [0, 1, 2].map(i => { const s = k.sign('', 1.56, .38, { size: .26 }); s.position.set(0, .42 - i * .43, .065); return s; }), g = k.group(b, ...ln); g.body = b; g.put = (t, c = NONE) => ln.forEach((s, i) => s.set(t[i], c[i], c[i] === C.red ? '#ffffff' : C.navy)); return g; };
    const base = card(), mainC = card(), cards = [card(), card()], paths = [way(-2.35, Y + 1.05, .45), way(2.35, Y + 1.05, .45)];
    base.position.set(-3.4, Y + 1.5, 0); base.scale.setScalar(1.15); base.put(OLD); mainC.position.set(3.35, Y + 1.62, 0);
    const an = k.person(AN), bi = k.person(BI, { hair: '#6b4a3a' }), HOME = [[-1.75, -2.2], [-1.75, 2.5]]; an.scale.setScalar(1.2); bi.scale.setScalar(1.2);
    k.explain(an, 'An', 'thinks the cake is too sweet, so cuts the sugar.', { y: 1.6 }); k.explain(bi, 'Binh', () => clash ? 'hears customers say it\'s bland, so adds sugar. The very line An is editing.' : 'updates the price from the new list and leaves the sugar line alone.', { y: 1.6 });
    const baseL = k.explain(base, 'Main branch', 'also called main, the copy the whole team trusts. Every branch starts here.', { y: 1.15 });
    const mainL = k.explain(mainC, 'Shared file', () => split ? 'the main branch after merging. Everyone will carry on from this one.' : 'there\'s only one copy. Whoever saves last overwrites the one before.', { y: 1.25 });

    let split = false, clash = false, stuck = false;
    const mineA = ['Flour 500g', 'Sugar 150g', 'Price $35'], mineB = () => clash ? ['Flour 500g', 'Sugar 250g', 'Price $35'] : ['Flour 500g', 'Sugar 200g', 'Price $39'], hueA = [NONE[0], AN, NONE[0]], hueB = () => clash ? [NONE[0], BI, NONE[0]] : [NONE[0], NONE[0], BI];
    const along = (i, a, b, ms) => k.tween(ms, t => paths[i].at(a + (b - a) * t, cards[i].position));
    const reset = () => { stuck = false; [an, bi].forEach((p, i) => { p.position.set(HOME[i][0], Y, HOME[i][1]); p.rotation.y = 1; }); twig.forEach(p => { p.visible = split; }); bead.forEach(b => { b.visible = false; }); trunk.visible = split; base.visible = split; baseL.show(split); cards.forEach((c, i) => { paths[i].at(.5, c.position); c.visible = false; c.scale.setScalar(1.2); c.put(OLD); }); mainC.visible = !split; mainC.scale.setScalar(1.35); mainC.put(OLD); mainL.show(!split).text(split ? 'Merged copy' : 'Shared file').cls(''); k.state(mainC.body, null); k.stat('a', '–'); k.stat('b', '–'); k.stat('c', '–'); };
    const save = async i => { await along(i, .5, 1, 850); cards[i].visible = false; if (split) { bead[i].visible = true; k.pop(bead[i]); } mainC.visible = true; k.pop(mainC, 0, 1.35); };
    const go = () => k.run(async () => {
      reset(); const from = split ? 0 : 1; k.note(split ? 'An and Binh each split a branch off the main branch.' : 'An and Binh open the same file, and each copies it to their laptop.');
      cards.forEach(c => { c.visible = true; }); await Promise.all([along(0, from, .5, 900), along(1, from, .5, 900)]); await k.wait(300);
      k.note(clash ? 'An cuts the sugar, Binh adds some. Same line.' : 'An cuts the sugar, Binh changes the price. Two different lines.'); k.shake(an, 700, .04); await k.wait(350); cards[0].put(mineA, hueA); k.shake(bi, 700, .04); await k.wait(450); cards[1].put(mineB(), hueB()); await k.wait(900);
      k.note(split ? 'An merges first.' : 'An saves first.'); await save(0); mainC.put(mineA, hueA); mainL.show(true); k.stat('a', 'Kept', 'good'); await k.wait(700);
      if (!split) { k.note('Binh saves later. Binh\'s copy doesn\'t have the line An just changed…'); await save(1); mainC.put(mineB(), hueB()); k.state(mainC.body, 'hot'); k.puff([3.4, 2, .4], { n: 16, color: AN }); k.shake(an, 700, .06); mainL.text('An\'s part is gone').cls('hot'); k.stat('a', 'Lost', 'bad'); k.stat('b', 'Kept'); k.stat('c', 'No warning', 'bad'); await k.wait(700); k.note(clash ? 'Binh overwrote An, and nothing told either of them.' : 'Different lines, still lost, because Binh saved over the whole file. Nobody was told.', 'bad'); return; }
      k.note('Binh\'s turn to merge.'); await save(1);
      if (clash) { stuck = true; mainC.put(['Flour 500g', '150g or 250g?', 'Price $35'], [NONE[0], C.red, NONE[0]]); k.state(mainC.body, 'hot'); k.shake(mainC, 500, .05); mainL.text('1-line conflict').cls('hot'); k.stat('a', 'Must pick', 'warn'); k.stat('b', 'Must pick', 'warn'); k.stat('c', '1 line', 'bad'); await k.wait(500); k.note('Git doesn\'t guess. It stops and points at the line both changed. Press “Talk and pick”.', 'bad'); return; }
      mainC.put(['Flour 500g', 'Sugar 150g', 'Price $39'], [NONE[0], AN, BI]); k.state(mainC.body, 'good'); mainL.text('Got both').cls('good'); k.puff([3.4, 2.4, .4], { n: 18, color: [C.mint, AN, BI] }); k.stat('b', 'Kept', 'good'); k.stat('c', '0 lines', 'good'); await k.wait(400); k.note('Git joined both: An\'s sugar and Binh\'s price. Nobody lost anything.', 'good');
    });
    const talk = () => {
      if (!stuck) return k.note(split ? 'Nothing to talk about yet. Pick “Same line”, then press “Edit at once”.' : 'Nothing to talk about: no warning, and neither one knows. Try “Branch out”.');
      k.run(async () => {
        k.note('An: “too sweet”. Binh: “customers say bland”. They taste it again and settle.'); const to = [[.7, 1.5], [1.75, 1.9]];
        await Promise.all([an, bi].map((p, i) => k.hop(p, { x: to[i][0], y: Y, z: to[i][1] }, .5, 800))); an.rotation.y = 1.3; bi.rotation.y = -1.3; for (let i = 0; i < 3; i++) await k.hop([an, bi][i % 2], {}, .18, 300); an.rotation.y = bi.rotation.y = 2.6;
        mainC.put(['Flour 500g', 'Sugar 180g', 'Price $35'], [NONE[0], '#a9d8c0', NONE[0]]); k.state(mainC.body, 'good'); k.pop(mainC, 0, 1.35); mainL.text('Settled: 180g').cls('good'); k.puff([3.4, 2.4, .4], { n: 18, color: [C.mint, AN, BI] }); stuck = false; k.stat('a', 'Talked', 'good'); k.stat('b', 'Talked', 'good'); k.stat('c', '0 lines', 'good');
        k.note('The machine finds the clash, people choose what goes in. Short branches mean only a few lines to discuss.', 'good');
      });
    };
    reset();

    return {
      fit: { center: [0, 1, .2], box: [9.4, 2.9, 6], az: .1, pol: .98, tall: { center: [0, .9, .3], box: [9.3, 2.7, 5.6], az: 0, pol: .92 } },
      stats: [['a', 'An\'s part'], ['b', 'Binh\'s part'], ['c', 'Clash alert']],
      controls: [
        { type: 'seg', id: 'mode', options: [['one', 'One file'], ['split', 'Branch out']], value: 'one' },
        { type: 'btn', id: 'go', label: 'Edit at once', main: true },
        { type: 'seg', id: 'clash', label: 'They edit', options: [['no', 'Different lines'], ['yes', 'Same line']], value: 'no' },
        { type: 'btn', id: 'talk', label: 'Talk and pick' },
      ],
      hello: 'An and Binh both edit one recipe page. Press “Edit at once” to see whose part survives.',
      on(id, v) { if (id === 'mode') { split = v === 'split'; k.run(async () => reset()); k.note(split ? 'The trunk is the main branch. Each person gets their own limb, then merges it back into the trunk.' : 'There\'s only one shared file, and everyone saves straight into it.'); } if (id === 'clash') { clash = v === 'yes'; k.run(async () => reset()); k.note(clash ? 'Both want to change the “Sugar” line.' : 'An edits the “Sugar” line, Binh edits the “Price” line.'); } if (id === 'go') go(); if (id === 'talk') talk(); },
    };
  },
};
