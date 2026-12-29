// Dây treo trang công thức: mỗi lần sửa là một trang có ngày và tên. Không có Git thì chỉ còn một đống file “cuối”, “cuối thật”.
export default {
  real: 'The recipe book in ink',
  map: [['One page of recipes', 'Commit'], ['Date and name in the corner', 'Who changed what, and when'], ['Turning back to yesterday\'s page', 'Getting an old commit back'], ['The shop\'s notebook', 'Code repo (repository)']],
  plain: 'Every time a recipe changes, copy it onto a new page with the date and the name, and never tear out the old one. If today\'s cakes flop, turn back to yesterday\'s page, follow it, and they\'re tasty again.',
  kid: ['Isn\'t it quicker to just remember it?',
    ['You can for one or two changes. By the tenth, nobody can remember them all.', '“I can\'t even remember yesterday\'s lunch!”'],
    ['Git keeps every commit, so any version you need to roll back to is right there.', '“What kind of animal is a com-mit?” True, but it\'s all jargon. Tell the story of the dated notebook.'],
    ['Once it\'s in the notebook, the recipe fixes itself and the cakes never flop again.', '“Can the notebook cook?” No. It can\'t stop a cake flopping. It takes you back to before it did.']],
  gaps: [
    ['Keeping sheets named final and really final is saving them too, isn\'t it?', 'It\'s saved, but you can\'t tell which sheet is good, who changed it or what. You\'d have to try each one.', 'Pick “Without Git”, press “Break it”, then “Find old one”.'],
    ['Should you tear out the bad page?', 'Don\'t. Keep it so you can see why it went wrong. Just add a new page, copied from the last good one.', 'Pick “With Git”, press “Break it”, then “Find old one”.'],
    ['Can I change ten things and then write one page?', 'You can, but if it breaks you won\'t know which change did it. One change per page is easier to trace.'],
  ],
  when: ['Every project, even if you work alone', 'You need to know who changed this line and why', 'It\'s the base for scripts, CI and all that follows'],
  cost: ['You need the habit of small commits with reasons', 'Commit a password by mistake and you must change it', 'It keeps code, not the data in your database'],
  numbers: [['Back to yesterday, with Git', '~20 minutes'], ['Without Git', '~2 days from memory'], ['Each commit', '1 small thing']],
  say: 'All my changes go through Git, one job per commit with a clear reason. When something breaks, I check which commit just went in, revert it first, then look for the cause.',
  deep: [
    ['How small should a commit be?', 'One commit, one idea, clear from its title. Small commits are easy to read, easy to trace and revert without dragging other work along.'],
    ['What goes into Git besides code?', 'Deploy scripts, pipeline files, infrastructure files (Terraform), even database change scripts. That way the whole system has a history, not just the code.'],
    ['When the main branch breaks, fix forward or go back?', 'Martin Fowler says treat it as the most urgent job, and usually revert the bad commit first. Get the main branch working, then fix it properly.'],
  ],
  quiz: [
    { q: 'The app is blank after this morning\'s change. You use Git. What do you do first?', a: ['Rewrite the broken file from memory', 'Delete the repository and start over', 'Restore the last commit that worked'], ok: 2, why: 'Rescue customers first. The bad commit stays in the history so you can study it later.' },
    { q: 'Someone reads this in three months. Which commit message helps them most?', a: ['“Raise cream cake price to $39, per new list”', '“Update several things and tidy a few bits”', '“Final version, it works, please don\'t touch”'], ok: 0, why: 'It says what changed and why. Git already records the date and the author.' },
    { q: 'An says: “I work alone, why would I need Git?” What do you tell them?', a: ['Right, Git is only for sharing work in a team', 'You do, next week you\'ll forget today\'s edits', 'You do, because with Git code has no more bugs'], ok: 1, why: 'The person who needs old versions most is usually you. Git doesn\'t prevent bugs, it lets you go back.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = i => -3.45 + i * 1.38, PY = 2.1, PZ = -1.55;
    const P = [['T2', 'You', 'built the menu page'], ['T3', 'An', 'added cake photos'], ['T4', 'You', 'added the cart'], ['Yesterday', 'An', 'fixed a typo'], ['Today', 'You', 'changed cake prices'], ['New', 'You', 'went back to yesterday\'s version']];
    const ZIP = [['final.zip', 'opens, but the cake photos are missing.'], ['final_v2.zip', 'no cart, so it must be really old.'], ['new.zip', 'won\'t open. Whose is this?'], ['final_v2_real.zip', 'a blank page.'], ['final_OK.zip', 'not OK at all.']];
    k.platform(9.8, 5.8, '#e9d3ae', Y);
    // Dây treo và hai cột
    const line = k.build([[G.cyl(.09, .11, 3.1, 14), C.woodDark, -4.4, 1.55, 0], [G.cyl(.09, .11, 3.1, 14), C.woodDark, 4.4, 1.55, 0], [G.cyl(.03, .03, 8.8, 8), C.navy, 0, 2.95, 0, { rz: Math.PI / 2 }]]); line.position.set(0, Y, PZ);
    const lineL = k.explain(line, 'History in Git', 'each page is one commit: who changed what, and when. Tap a page to read it.', { y: 3.2, x: -3 });
    // Trang công thức: khung giấy + chữ lớn
    const sheet = (t, w = 1.26, h = 1.5) => { const b = k.build([[G.box(w, h, .06, .04), C.paper, 0, 0, 0], ...[-.28, -.44, -.6].map((y, i) => [G.box(w * (.7 - i * .1), .05, .02, .01), C.steel, -w * i * .05, y, .035])], `trang${w}${h}`), s = k.sign(t, w * .92, .82, { bg: 'none', size: .27 }); s.position.set(0, .3, .045); const g = k.group(b, s); g.body = b; g.say = s; return g; };
    const pages = P.map((p, i) => { const g = sheet(`${p[0]}\n${p[1]}`), peg = k.build([[G.box(.1, .26, .1, .03), C.yellow, 0, .8, .02]], 'kep'); g.add(peg); k.tap(g, () => k.note(`${p[0]}, ${p[1]}: ${p[2]}.${i === 4 && broken ? ' The app is blank from this page on.' : ''}`)); return g; });
    const shelf = k.build([[G.box(8.2, .12, .9, .04), C.wood, 0, 1.3, 0], ...[-3.7, 0, 3.7].map(x => [G.box(.16, 1.26, .7, .03), C.woodDark, x, .64, 0])]); shelf.position.set(0, Y, PZ); k.tap(shelf, () => k.note('The file shelf: no dates, no names, no way to tell which one works.'));
    const zips = ZIP.map(([n, t], i) => { const b = k.build([[G.box(1.4, .95, .2, .05), C.yellow, 0, .48, 0], [G.box(.5, .14, .2, .03), C.yellow, -.4, .98, 0], [G.box(.12, .95, .22, .01), C.woodDark, .5, .48, 0]], 'zip'), s = k.sign(n, 1.06, .34, { bg: '#fffdf7', size: .19 }); s.position.set(-.1, .5, .115); const g = k.group(b, s); g.body = b; g.position.set(-3.2 + i * 1.6, Y + 1.36, PZ + (i % 2 ? .12 : -.12)); g.rotation.set(-.08, [.2, -.15, .1, -.2, .18][i], [.05, -.04, .06, -.05, .03][i]); k.tap(g, () => k.note(`${n}: ${broken ? t : 'no date, no name. The only way to know what\'s inside is to open it.'}`)); return g; });
    // Bản đang dùng trên giá, và chiếc bánh làm theo bản đó
    const easel = k.build([[G.box(.08, 1.5, .08, .02), C.woodDark, -.4, .72, -.1, { rz: .12 }], [G.box(.08, 1.5, .08, .02), C.woodDark, .4, .72, -.1, { rz: -.12 }], [G.box(1.3, .08, .26, .02), C.wood, 0, .42, .02]]); easel.position.set(-.7, Y, 1.1);
    const now = sheet('Yesterday\'s\nversion', 1.3, 1.4); now.position.set(-.7, Y + 1.17, 1.18);
    const stand = k.build([[G.cyl(.85, .95, .5, 32), C.white, 0, .25, 0], [G.cyl(.95, .95, .08, 32), C.wood, 0, .54, 0]]);
    const cake = k.cake(C.pink), CY = .58, app = k.group(stand, cake); app.position.set(2.3, Y, 1);
    const you = k.person(C.orange), copy = sheet('', 1.3, 1.4);
    k.explain(now, 'Version in use', () => broken ? 'has the new price, and the app has been broken ever since.' : 'what customers see is made from exactly this page.', { y: -1.25, z: 1 });
    const appL = k.explain(app, 'App', 'follows the version in use. A wrong recipe means a flat cake and a blank page.', { y: -.1, z: 1.25 });
    k.explain(you, 'You', 'everyone breaks something sometime. What matters is being able to go back.', { y: 1.4 });

    let git = false, broken = false, busy = false;
    const HOME = [-3.1, 1], set = (g, i) => { g.position.set(X(i), Y + PY, PZ); g.rotation.set(0, 0, 0); g.scale.setScalar(1); };
    const good = () => { k.state(cake, null); cake.scale.set(1.75, 1.75, 1.75); cake.position.y = CY; appL.text('App').cls(''); };
    const reset = () => { broken = busy = false; pages.forEach((p, i) => { set(p, i); p.visible = git && i < 4; k.state(p.body, null); }); zips.forEach(z => { z.visible = !git; k.state(z.body, null); }); line.visible = git; shelf.visible = !git; lineL.show(git); copy.visible = false; now.say.set('Yesterday\'s\nversion'); k.state(now.body, null); good(); you.position.set(HOME[0], Y, HOME[1]); you.rotation.y = .5; k.stat('back', '–'); k.stat('who', git ? 'Yes' : 'No', git ? 'good' : ''); k.stat('keep', git ? '4 versions' : '?'); };
    const walk = (x, z, ms) => { const a = you.position.x, b = you.position.z; you.rotation.y = Math.atan2(x - a, z - b); return k.tween(ms, t => you.position.set(a + (x - a) * t, Y + Math.abs(Math.sin(t * Math.PI * 3)) * .07, b + (z - b) * t)).then(() => { you.rotation.y = Math.PI; }); };
    // Tờ giấy bay từ chỗ này sang chỗ kia
    const fly = async (text, a, b, ms = 700) => { copy.say.set(text); copy.visible = true; copy.scale.setScalar(1); copy.position.set(...a); await k.hop(copy, { x: b[0], y: b[1], z: b[2] }, .5, ms); copy.visible = false; };
    const EASEL = [-.7, Y + 1.17, 1.3], hang = i => [X(i), Y + PY, PZ + .2];
    const spoil = () => k.run(async () => {
      reset(); busy = true; k.note('Today you change a cake price and save.'); await walk(-1.85, 1.2, 450); k.shake(now, 600, .04); await k.wait(500); now.say.set('Today\'s\nnew price');
      if (git) { await fly('Today\nYou', EASEL, hang(4)); pages[4].visible = true; k.pop(pages[4]); k.stat('keep', '5 versions'); await k.wait(400); } else { k.puff(EASEL, { n: 12, color: C.paper }); k.note('You save over it. Yesterday\'s version is gone from this moment.'); await k.wait(1300); }
      broken = true; k.state(now.body, 'hot'); k.state(cake, 'dead'); k.puff([2.3, 1.6, 1], { n: 16, color: [C.red, C.gray] }); k.tween(400, t => { cake.scale.set(1.75 + .3 * t, 1.75 - 1.15 * t, 1.75 + .3 * t); }); appL.text('Blank page!').cls('hot'); if (!git) k.stat('keep', '0', 'bad'); await k.wait(600); busy = false;
      k.note(git ? 'The app is blank. But every earlier page is still hanging there. Press “Find old one”.' : 'The app is blank, and you just saved over the version that worked. Press “Find old one”.', 'bad');
    });
    const find = () => {
      if (!broken) return k.note(busy ? 'Hold on, still saving.' : 'The app is running fine. Press “Break it” first.');
      k.run(async () => {
        if (!git) {
          zips.forEach(z => k.state(z.body, null)); k.stat('back', '…');
          for (let i = 0; i < 5; i++) { await walk(zips[i].position.x, -.35, i ? 380 : 600); k.shake(zips[i], 450, .06); k.note(`${ZIP[i][0]}: ${ZIP[i][1]}`); await k.wait(900); k.state(zips[i].body, 'dead'); }
          await walk(...HOME, 600); you.rotation.y = .5; k.stat('back', '~2 days', 'bad'); k.note('No file is yesterday\'s version. You have to rewrite it from memory, which takes ~2 days.', 'bad'); return;
        }
        pages[5].visible = false; [3, 4].forEach(i => k.state(pages[i].body, null)); await walk(X(4), -.3, 700); k.state(pages[4].body, 'hot'); k.shake(pages[4], 400, .05); k.note('Last page: “Today, You: changed cake prices”. That\'s where the app broke.'); await k.wait(1700);
        await walk(X(3), -.3, 450); k.state(pages[3].body, 'good'); k.note('One page back: “Yesterday, An: fixed a typo”. This version works.'); await k.wait(1500);
        await fly('Yesterday\nAn', hang(3), EASEL, 800); now.say.set('Yesterday\'s\nversion'); k.state(now.body, null); good(); k.pop(cake, 0, 1.75); k.puff([2.3, 1.9, 1], { n: 18, color: [C.mint, C.yellow, C.pink] }); appL.text('App is back').cls('good'); broken = false; k.stat('back', '~20 minutes', 'good');
        await fly('New\nYou', EASEL, hang(5), 600); pages[5].visible = true; k.pop(pages[5]); k.stat('keep', '6 versions', 'good'); await walk(...HOME, 500); you.rotation.y = .5;
        k.note('Going back is a new page too. The bad page stays, so you can see why it broke.', 'good');
      });
    };
    reset();

    return {
      fit: { center: [0, 1.6, .25], box: [9.6, 3.6, 4.6], az: .08, pol: 1.12, tall: { center: [0, 1.5, .3], box: [9, 3.3, 4.2], az: 0, pol: 1.08 } },
      stats: [['back', 'Time to restore'], ['who', 'Know who'], ['keep', 'Old versions']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Without Git'], ['git', 'With Git']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Break it', main: true },
        { type: 'btn', id: 'find', label: 'Find old one' },
      ],
      hello: 'The app is running fine. Press “Break it”, then try “Find old one”.',
      on(id, v) { if (id === 'mode') { git = v === 'git'; k.run(async () => reset()); k.note(git ? 'Each change hangs up a new page with a date and a name.' : 'Save over it, and now and then zip a copy to keep.'); } if (id === 'go') spoil(); if (id === 'find') find(); },
    };
  },
};
