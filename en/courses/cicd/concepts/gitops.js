// Bảng ghi trong Git và bếp thật. Có người sửa tay lúc 2 giờ sáng, robot phát hiện hai bên lệch nhau rồi báo hoặc kéo về.
import { makeNode } from '../world/models.js';

export default {
  real: 'An AC set to 25 degrees',
  map: [['The number you set on it', 'Desired config, written in Git'], ['The room\'s real temperature', 'The running system'], ['The machine measures and adjusts', 'A reconcile robot'], ['Someone opens a window', 'Hand edits on the cluster cause drift']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Like an AC set to 25 that keeps adjusting itself. A board says how the kitchen should look, and a robot compares it with the real one. To change the kitchen, change the board, not on the sly.',
  kid: ['Why not just walk into the kitchen and fix it, it\'s faster?',
    ['Because a sneaky fix isn\'t on the board. Tidy by the board and the fix is gone.', '“Like me hiding toys and forgetting where!”'],
    ['Because hand edits make the cluster drift from Git, and the next sync overwrites them.', '“What\'s a drip?” True, but Na isn\'t there yet. Tell about the board and the real kitchen.'],
    ['Because fixing straight in the kitchen breaks the robot, so the shop keeps everyone out.', '“Is the robot that weak?” No. It isn\'t broken, it just trusts the board, not the kitchen.']],
  gaps: [
    ['Does the robot know when the board is wrong?', 'No. If the board is wrong, the robot follows it, fast and every time. So someone reads it over first.'],
    ['What if it\'s so urgent you have to fix the kitchen directly?', 'Save things first, then write it on the board at once. A report-only robot will remind you.', 'Pick “Report drift only”, then press “Rush hour”.'],
    ['How do you get back to how things were yesterday?', 'Flip the board to yesterday\'s page. The robot sees it change and tidies the kitchen to match.', 'Press “Rush hour”, then press “Revert commit”.'],
  ],
  when: ['Many clusters or many teams editing config', 'You need to know who changed what, when and why', 'You want to rebuild the whole system from zero'],
  cost: ['One more robot to run, and it holds keys to the cluster', 'Hand firefighting gets undone if you skip fixing Git', 'Secrets can\'t go straight into Git, they need their own way'],
  numbers: [['Argo CD asks Git', 'every 2 to 3 minutes'], ['Self-heal', 'off by default'], ['Once on, pulls back after', '~5 seconds'], ['Auto-delete extras (prune)', 'off by default']],
  say: 'Git records how the system should look, and a robot in the cluster keeps comparing and pulling it to match. To change, open a PR. To undo, revert a commit. Hand edits show up at once.',
  deep: [
    ['How is this different from CI running deploy at the end?', 'CI pushes once and stops, so it misses later hand edits. In GitOps a robot inside the cluster pulls and compares nonstop. Bonus: CI no longer needs keys to production.'],
    ['What are the four GitOps principles?', 'OpenGitOps lists: desired state is declarative, stored versioned and immutable, pulled automatically by software, and continuously reconciled. Without the last, you\'ve only stored config in Git.'],
    ['Should you turn self-heal on right away?', 'Argo CD leaves it off. Many teams start report-only, fix every habit of hand editing, then turn it on. Too early and the robot throws out your midnight firefighting.'],
  ],
  quiz: [
    { q: 'Self-heal is on. You bump copies from 3 to 5 by hand. What happens?', a: ['The robot copies your 5 into Git', 'It goes back to 3 after a few seconds', 'It stays at 5 until the next release'], ok: 1, why: 'The robot trusts only Git. To keep 5, write 5 in Git.' },
    { q: 'The new version is broken. What\'s a GitOps rollback?', a: ['Log into the cluster and undo by hand', 'Stop the robot, reinstall the old one', 'Revert the commit and let the robot pull'], ok: 2, why: 'Undo by hand and Git still says the bad one. The robot will bring it back or keep flagging drift.' },
    { q: 'A team keeps all config in Git, and someone runs commands by hand on each change. GitOps yet?', a: ['No, it lacks auto pull and constant compare', 'Yes, since all the config is already in Git', 'Yes, as long as someone reviews commits'], ok: 0, why: 'A book nobody checks against still drifts away from reality.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, H = Math.PI / 2, VC = { v90: C.pink, v91: C.mint }, NONE = '#d9d2c3';
    k.platform(11.6, 6, '#f1e2c8', .14);
    // Trái: tấm bảng trong Git, năm ô. Phải: năm cái bếp thật
    const board = k.build([[G.box(3.3, 2.05, .16, .07), C.dark, 0, 1.35, 0], [G.box(3.05, 1.8, .06, .04), '#fdf8ec', 0, 1.35, .08], [G.box(.14, .5, .14, .03), C.wood, -1.3, .25, 0], [G.box(.14, .5, .14, .03), C.wood, 1.3, .25, 0]]); board.position.set(-3.75, Y, -1.1); const plate = k.sign('v90 · 3 ovens', 1.7, .42); plate.position.set(-3.75, Y + 1.88, -.98);
    const want = k.many(G.box(.44, .44, .1, .04), 5), page = k.many(G.box(.4, .1, .5, .03), 6);
    const range = k.build([[G.box(4.3, .5, 1.2, .06), C.wood, 0, .25, 0], [G.box(4.45, .1, 1.35, .04), C.woodDark, 0, .54, 0]]); range.position.set(3.1, Y, -.9);
    const ovens = [0, 1, 2, 3, 4].map(i => { const o = k.build([[G.box(.68, .62, .7, .06), C.white, 0, .31, 0], [G.box(.46, .3, .04, .03), C.yellow, 0, .28, .35, { f: 'glow' }], [G.box(.46, .05, .06, .02), C.steel, 0, .5, .36]]); o.position.set(1.48 + i * .81, Y + .59, -.9); return o; }), real = k.many(G.cyl(.24, .24, .16, 20), 5);
    const bot = makeNode(k, { k: 'sync' }); bot.position.set(-.55, Y, -.9); const wayA = k.path([[-2.05, Y + 1.2, -.9], [-1.1, Y + 1.2, -.7]]), wayB = k.path([[0, Y + 1.2, -.7], [1, Y + 1.1, -.8]]), beams = [wayA, wayB].map(w => k.pipe(w, { color: C.sky, r: .04 }));
    const an = k.person(C.blue, { hat: 'hard' }), eaters = k.crowd(10), moon = k.mesh(G.sph(.36), '#ffe9a8', { emissive: '#ffdf80', glow: .7 }); moon.position.set(1.1, 3.35, -2.4); moon.castShadow = false;

    let mode = 'none', how = 'hand', git, run, commits, busy = false;
    const boardL = k.explain(board, 'Git says', 'how many ovens the kitchen needs, running which version. Each card below is a commit.', { y: 2.75 }), rangeL = k.explain(range, 'Running', 'the real kitchen, the one customers use.', { y: 2 }), botL = k.explain(bot, 'Compare robot', 'reads Git, looks at the real kitchen, and on a difference reports or fixes it.', { y: 1.9 }), anL = k.explain(an, 'An', 'on night duty.', { y: 1.25 }), pageL = k.explain(k.group(), 'Commit', 'undoing is just one more commit, no page is removed.', { y: 0 }), eatL = k.label(k.group(), '', {});
    pageL.target.position.set(-4.2, Y - .1, 2.35); eatL.target.position.set(3.1, Y - .1, 2.4);
    const drawGit = () => { for (let i = 0; i < 5; i++) { want.set(i, -4.95 + i * .6, Y + 1.12, -.95); want.color(i, i < git.n ? VC[git.v] : NONE); } plate.set(`${git.v} · ${git.n} ovens`); for (let i = 0; i < 6; i++) i < commits.length ? page.set(i, -5 + i * .5, Y + .06, .95).color(i, VC[commits[i].v]) : page.hide(i); k.stat('git', `${git.v}, ${git.n} ovens`); same(); };
    const drawRun = () => { ovens.forEach((o, i) => { o.visible = i < run.n; i < run.n ? real.set(i, 1.48 + i * .81, Y + 1.29, -.9).color(i, VC[run.v]) : real.hide(i); }); k.stat('run', `${run.v}, ${run.n} ovens`); same(); };
    const same = () => { if (!git || !run) return; const ok = git.n === run.n && git.v === run.v; k.stat('same', ok ? 'match' : 'drift', ok ? 'good' : 'bad'); };
    const crowd = (n, mad) => { for (let i = 0; i < 10; i++) { if (i >= n) { eaters.hide(i); continue; } eaters.set(i, 1.5 + (i % 5) * .8, .75 + (i / 5 | 0) * .65, Math.PI, .8, Y); eaters.color(i, mad ? C.red : [C.mint, C.purple, C.sky][i % 3]); } eatL.show(n > 0).text(mad ? 'Long wait' : 'Customers fine').cls(mad ? 'hot' : 'good'); };
    const commit = async (v, n) => { git = { v, n }; commits.push(git); if (commits.length > 6) commits.shift(); drawGit(); k.puff([-3.75, 1.4, -.6], { n: 8, color: VC[v] }); await k.wait(500); };
    const look = async () => { for (let i = 0; i < 2; i++) { k.send(wayA, { color: C.yellow, speed: 2.4, size: .1 }); k.send(wayB, { color: C.yellow, speed: 2.4, size: .1 }); await k.wait(350); } };
    const pull = async () => { await look(); k.shake(bot, 300, .04); const more = git.n > run.n; run = { ...git }; drawRun(); for (let i = 0; i < run.n; i++) if (more && i > 2) k.pop(ovens[i]); k.puff([3.1, 1.7, -.6], { n: 12, color: VC[run.v] }); };
    const mood = () => crowd(10, run.n < 5);
    const reset = () => { git = { v: 'v90', n: 3 }; run = { ...git }; commits = [git]; drawGit(); drawRun(); ovens.forEach(o => { o.scale.setScalar(1); }); an.position.set(.9, Y, 2.1); an.rotation.y = 0; anL.text('An').cls(''); moon.visible = false; const on = mode !== 'none'; k.state(bot, on ? null : 'dim'); beams.forEach(b => { b.visible = on; }); botL.text(on ? 'Compare robot' : 'No robot yet').cls(on ? '' : 'off'); rangeL.cls('').text('Running'); boardL.cls(''); crowd(5, false); busy = false; };
    const go = () => k.run(async () => {
      reset(); busy = true; const none = mode === 'none', heal = mode === 'heal';
      moon.visible = true; k.pop(moon); crowd(10, true); k.note('2 a.m., customers pour in. Three ovens can\'t keep up, it takes five.', 'bad'); await k.wait(1500);
      if (how === 'hand') {
        k.note('An runs into the kitchen and switches on two more. No time to write it in Git.'); await k.move(an, { x: 4.6, z: .2 }, 800); run = { v: 'v90', n: 5 }; drawRun(); k.pop(ovens[3]); k.pop(ovens[4]); mood(); rangeL.text('Running: hand-edited').cls('yel'); await k.wait(1300); k.move(an, { x: .9, z: 2.1 }, 800);
        if (heal) { k.note('Seconds later the robot compares: Git says 3, the real kitchen has 5.'); await look(); botL.text('Drift!').cls('hot'); await k.wait(700); await pull(); botL.text('Pulled back').cls('good'); rangeL.text('Running').cls(''); mood(); await k.wait(300); k.note('The robot pulls back to 3 ovens and customers wait again. It trusts only Git, so fix it there.', 'bad'); busy = false; return; }
        if (!none) { await look(); botL.text('Drift: 3 vs 5').cls('hot'); k.shake(bot, 400, .05); k.note('The robot leaves the kitchen alone and just lights up: Git says 3, the kitchen has 5.'); await k.wait(1600); moon.visible = false; k.note('In the morning An sees the light and writes 5 into Git. Both sides match again.'); await commit('v90', 5); botL.text('Match').cls('good'); rangeL.text('Running').cls(''); await k.wait(1000); }
        else { moon.visible = false; k.note('By morning everyone forgot. Nothing says Git and the kitchen differ.'); await k.wait(1600); }
      } else {
        k.note('An changes 3 to 5 in Git, someone does a quick review and merges.'); await k.move(an, { x: -1.6, z: .6 }, 700); await commit('v90', 5); await k.wait(600);
        if (none) { moon.visible = false; boardL.cls('yel'); k.note('The board changed but the kitchen didn\'t. If nobody runs a command, Git is just paper.', 'bad'); busy = false; return; }
        botL.text('Git changed').cls('yel'); await pull(); botL.text('Match').cls('good'); mood(); k.note('The robot sees Git change and turns on two more ovens itself. Customers are fine.', 'good'); k.move(an, { x: .9, z: 2.1 }, 700); await k.wait(1400); moon.visible = false;
      }
      k.note('Next week v91 ships, exactly as Git says.'); await commit('v91', git.n); await k.wait(400); if (none) { await k.move(an, { x: 1, z: .3 }, 500); run = { ...git }; drawRun(); } else await pull(); mood();
      if (run.n < 5) { rangeL.text('Two ovens lost').cls('hot'); k.shake(range, 400, .05); k.note('The hand fix got overwritten. Same fire again, and nobody remembers why.', 'bad'); } else k.note('v91 is out and all five ovens are still there, since 5 lives in Git.', 'good');
      busy = false;
    });
    const back = () => {
      if (commits.length < 2 || busy) { k.note(busy ? 'Let it finish first, then revert.' : 'Only one commit so far, nothing to revert. Press “Rush hour” first.'); return; }
      k.run(async () => { busy = true; k.note('Revert: add a new commit that puts things back as before.'); const p = commits[commits.length - 2]; await commit(p.v, p.n); await k.wait(500); if (mode === 'none') { const ok = run.v === p.v && run.n === p.n; k.note(ok ? 'Matching again, but only because nobody ran anything. Next time, who knows.' : 'Git went back but the kitchen didn\'t. Someone still has to run it by hand.', ok ? '' : 'bad'); } else { await pull(); botL.text('Match').cls('good'); mood(); k.note(`The robot pulls the kitchen to ${run.v}, ${run.n} ovens. History is complete, anyone can see the revert.`, 'good'); } busy = false; });
    };
    reset();

    return {
      fit: { center: [-.1, 1.3, -.1], box: [11, 3.3, 4.4], az: .08, pol: 1.02, tall: { center: [-.1, 1.25, .2], box: [11.2, 3.4, 4.8], az: 0, pol: .98 } },
      stats: [['git', 'Git says'], ['run', 'Running'], ['same', 'Both sides']],
      tick(dt) { if (mode !== 'none' && bot.userData.spin) bot.userData.spin.rotation.z -= dt * 1.4; },
      controls: [
        { type: 'seg', id: 'mode', options: [['none', 'No robot'], ['tell', 'Report drift only'], ['heal', 'Self-heal']], value: 'none' },
        { type: 'btn', id: 'go', label: 'Rush hour', main: true },
        { type: 'seg', id: 'how', label: 'Where An fixes', options: [['hand', 'By hand'], ['git', 'In Git']], value: 'hand' },
        { type: 'btn', id: 'back', label: 'Revert commit' },
      ],
      hello: 'Git says 3 ovens, 3 are running. Press “Rush hour” and see how tonight goes.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ none: 'There\'s Git but nobody compares. Every change is run by hand.', tell: 'The robot follows Git changes. Hand edits in the kitchen it only reports.', heal: 'Self-heal on: if the kitchen differs from Git, the robot fixes it at once.' }[v]); } if (id === 'how') { how = v; k.run(async () => reset()); k.note(v === 'hand' ? 'An will run straight into the kitchen to be quick.' : 'An will edit the number in Git and let the machine do it.'); } if (id === 'go') go(); if (id === 'back') back(); },
    };
  },
};
