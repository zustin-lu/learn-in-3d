// Hai căn bếp: bếp của An có sẵn lọ vani mà quên ghi, bếp trống chỉ có đúng thứ trong danh sách. Thiếu gì lộ ra ở đâu?
import { makeNode } from '../world/models.js';

export default {
  real: 'Baking in an empty kitchen',
  map: [['An\'s kitchen, full of private stuff', 'A developer\'s laptop'], ['An empty kitchen, cleared every time', 'Clean build machine'], ['Ingredient list', 'Library manifest file'], ['Each jar\'s label and number written down', 'Lockfile locks the versions']],
  plain: 'An\'s cakes are great at home, because the home cupboard holds a jar of vanilla that An forgot to write down. In an empty kitchen, following the paper, a missing jar shows at once, before customers eat.',
  kid: ['The cake came out fine at home, so why bake it again in an empty kitchen?',
    ['To see if the paper lists everything. A full home cupboard hides what\'s missing.', '“Like finding out on a picnic you forgot spoons!”'],
    ['Because a build on a clean runner instantly exposes any dependency nobody declared.', '“Is a dee-pen a pen?” True, but it\'s all jargon. Tell the story of the vanilla jar at An\'s house.'],
    ['Because an empty kitchen is hotter than a full one, so cakes bake faster and taste better.', '“So An should just clear the cupboard?” Heat isn\'t it. An empty kitchen shows what was left off.']],
  gaps: [
    ['It bakes fine at An\'s, so why does it fail at the counter?', 'The counter doesn\'t have An\'s vanilla. An forgot to write it down, so nobody knew to bring it.', 'Pick “An\'s machine” and “No vanilla”, then press “Build”.'],
    ['Why not just bring An\'s whole cupboard to the counter?', 'It holds a hundred things and nobody knows which matter. Write them down and anyone can redo it.'],
    ['Writing “vanilla” is enough, so why add a number?', 'Not quite. If the store switches to a new vanilla, the cake tastes different. A number gets the same one every time.', 'Pick “Clean machine” and “Name only”, then press “Build” twice.'],
  ],
  when: ['As soon as a second person edits the code', 'Your app uses outside libraries', 'You need to rebuild an old version to find a bug'],
  cost: ['From scratch is slower, so you\'ll need a cache', 'Declare everything, no quick installs by hand', 'Someone must keep the build machine from aging'],
  numbers: [['Build plus tests should take under', '~10 minutes'], ['Each GitHub Actions job', '1 new VM'], ['Hand installs on the build machine', '0']],
  say: 'I build on a clean machine, only from what\'s in Git, and install libraries exactly as the lockfile says. Anything missing fails right at the build step, not at the customer.',
  deep: [
    ['Why should a build machine use npm ci?', 'It requires a lockfile, deletes the old node_modules and installs from scratch, and fails if the lockfile and package.json disagree. It never edits those two files.'],
    ['Is a build machine really clean?', 'On GitHub Actions each job gets a new virtual machine (single-CPU ones run in a container). Self-hosted machines are reused, so you have to clean up yourself.'],
    ['Why build just once and reuse that build?', 'Building again for each place can give two different results. Build once, test that build, then send that very one to production.'],
  ],
  quiz: [
    { q: 'An app runs on An\'s laptop, but the server says a library is missing. What fixes it at the root?', a: ['Build on a clean machine from the manifest', 'Install that library on the server by hand', 'Ask An to build it for every release'], ok: 0, why: 'A clean machine has nobody\'s private stuff, so gaps show at once. The other two only postpone the failure.' },
    { q: 'The code didn\'t change. It built yesterday and fails today because a library released a new version. What\'s missing?', a: ['A more powerful build machine', 'A lockfile with exact versions', 'Someone watching it each morning'], ok: 1, why: 'Locked versions install the same libraries every time. To upgrade, change the lockfile on purpose.' },
    { q: 'The build machine says library X is missing. Binh installs X on it by hand, to be quick. Now what?', a: ['All good, the build machine now has X', 'Builds slow down badly with X added', 'A new build machine would lack X again'], ok: 2, why: 'The build machine has become “Binh\'s machine”. X belongs in the manifest, so any machine can install it.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, ITEM = [['flour', C.white], ['eggs', C.yellow], ['milk', C.sky], ['vani', C.purple]], Z = [-1.65, 1.6], OX = 1.05;
    k.platform(10.6, 6.8, '#f1e2c8', Y);
    // Danh sách khai báo
    const board = k.build([[G.box(1.9, 2.5, .1, .06), C.wood, 0, 1.6, 0], [G.box(1.72, 2.32, .04, .03), C.paper, 0, 1.6, .05], [G.box(.12, .5, .12, .03), C.woodDark, -.6, .25, 0], [G.box(.12, .5, .12, .03), C.woodDark, .6, .25, 0], [G.box(.6, .16, .16, .04), C.navy, 0, 2.86, .03]]), row = [0, 1, 2, 3].map(i => { const s = k.sign('', 1.56, .42, { size: .27 }); s.position.set(0, 2.42 - i * .52, .09); return s; }), list = k.group(board, ...row); list.position.set(-4.15, Y, -.6);
    k.explain(list, 'Manifest file', () => lock === 'no' ? 'An uses vanilla and forgot to list it. The paper is incomplete, but nobody knows.' : lock === 'name' ? 'vanilla is named but has no number, so any kind will do.' : 'the lockfile records versions too, so you get the same kind every time.', { y: 3.15 });
    // Hai bếp: tủ 4 ngăn + lò
    const kit = Z.map((z, i) => { const sh = k.build([[G.box(2.2, .1, .7, .03), i ? C.white : C.wood, 0, .5, 0], [G.box(2.2, .1, .7, .03), i ? C.white : C.wood, 0, .08, 0], [G.box(2.2, 1.15, .06, .02), i ? C.steel : C.woodDark, 0, .62, -.34], [G.box(.08, 1.1, .7, .02), i ? C.white : C.wood, -1.08, .58, 0], [G.box(.08, 1.1, .7, .02), i ? C.white : C.wood, 1.08, .58, 0]]), ov = makeNode(k, { k: 'build' }); sh.position.set(-1.35, Y, z); ov.position.set(OX, Y, z); ov.scale.setScalar(.88); return { sh, ov, z }; });
    const junk = k.build([[G.cyl(.13, .13, .26, 14), C.red, -.85, .26, 0], [G.box(.3, .24, .3, .04), C.orange, -.4, .25, 0], [G.cyl(.1, .15, .3, 14), '#86bf92', .05, .28, 0], [G.box(.26, .3, .24, .03), C.pink, .45, .28, 0], [G.cyl(.14, .14, .2, 14), C.navy, .85, .23, 0]]); junk.position.set(-1.35, Y, Z[0]);
    const kitL = kit.map((q, i) => { const n = ['An\'s machine', 'Clean machine'][i]; k.tap(q.ov, () => k.note(i ? 'The clean machine\'s oven: it bakes only with what was just fetched from the list.' : 'An\'s oven: anything missing gets grabbed from the cupboard without noticing.')); return k.explain(q.sh, n, i ? 'empty before every build. It holds only what\'s on the list.' : 'full of stuff installed last month. Vanilla is there, so An never sees the gap.', { y: 1.55, x: -.1 }); });
    const jar = ITEM.map(([n, c]) => { const j = k.build([[G.cyl(.19, .19, .36, 18), c, 0, .18, 0], [G.cyl(.15, .15, .1, 16), C.woodDark, 0, .4, 0], [G.box(.24, .14, .02, .01), '#fffdf7', 0, .19, .185]]); k.tap(j, () => k.note(`Jar of ${n}: a library the app needs. Without it the build fails, or the app breaks when run.`)); return j; });
    const old = k.build([[G.cyl(.19, .19, .36, 18), C.purple, 0, .18, 0], [G.cyl(.15, .15, .1, 16), C.woodDark, 0, .4, 0], [G.box(.24, .14, .02, .01), '#fffdf7', 0, .19, .185]]); old.position.set(-.55, Y + .55, Z[0]);
    const oldL = k.explain(old, 'Old vanilla', 'An installed it last month and forgot. Only An\'s machine has this.', { y: .62, x: .25 });
    // Quầy và khách
    const sv = makeNode(k, { k: 'server' }), guests = k.crowd(4, [C.yellow, C.pink, C.sky, C.white]), cake = [C.pink, C.yellow].map(c => k.cake(c)); sv.position.set(3.95, Y, -1.75); k.build([[G.box(2.4, .62, .9, .05), C.woodDark, 0, .31, 0], [G.box(2.6, .1, 1.05, .04), C.wood, 0, .66, 0]]).position.set(3.95, Y, -.15);
    const svL = k.explain(sv, 'Server', 'only has what comes with the build. None of An\'s private stuff.', { y: 2.15 });

    let clean = false, lock = 'no', n = 0;
    const slot = i => [-2.15 + i * .53, Y + .55, Z[clean ? 1 : 0]];
    const paint = c => { for (let i = 0; i < 4; i++) guests.color(i, c || [C.yellow, C.pink, C.sky, C.white][i]); };
    const reset = () => { ITEM.forEach(([t], i) => { const s = lock === 'lock' ? ` ${['1.0', '3.2', '1.4', '2.1'][i]}` : ''; row[i].set(i === 3 && lock === 'no' ? '?' : t + s, i === 3 && lock === 'no' ? '#eadfc6' : '#fffdf7'); jar[i].visible = false; jar[i].scale.setScalar(1); }); kit.forEach((q, i) => { const on = clean === !!i; [q.sh, q.ov].forEach(o => k.state(o, on ? null : 'dim')); kitL[i].show(on); }); k.state(junk, clean ? 'dim' : null); k.state(old, clean ? 'dim' : null); oldL.show(!clean); cake.forEach(c => { c.visible = false; k.state(c, null); }); for (let i = 0; i < 4; i++) guests.set(i, 3 + i * .62, 1.55 + (i % 2) * .5, Math.PI, .9, Y); paint(); k.state(sv, null); svL.text('Server').cls(''); k.stat('b', '–'); k.stat('at', '–'); k.stat('u', '–'); };
    const build = () => k.run(async () => {
      reset(); n++; const need = lock === 'no' ? 3 : 4, z = Z[clean ? 1 : 0], ov = kit[clean ? 1 : 0].ov, fresh = lock === 'name' && clean && n % 2 === 0, c = cake[fresh ? 1 : 0];
      k.note(clean ? 'Clean machine, empty cupboard. Fetch each item from the list.' : 'On An\'s machine: fetch what\'s listed, the rest is in the cupboard.');
      for (let i = 0; i < need; i++) { if (!clean && i === 3) break; const j = jar[i]; j.position.set(-4.15, Y + 2.3 - i * .52, -.4); j.visible = true; const [x, y, zz] = slot(i); await k.hop(j, { x, y, z: zz }, .6, 420); if (i === 3) { k.note(lock === 'lock' ? 'There\'s a number now: get vanilla 2.1 and nothing else.' : fresh ? 'The store just got vanilla 3.0. No number on the list, so the machine takes the new one.' : 'The list just says “vanilla”, and this time it got 2.1.'); await k.wait(1100); } }
      k.shake(ov, 900, .04); await k.wait(300);
      if (clean && lock === 'no') { await k.wait(600); k.state(ov, 'hot'); k.puff([OX, 1.9, z], { n: 16, color: [C.red, C.gray] }); k.stat('b', 'Flags it', 'bad'); k.stat('at', 'Build box', 'good'); k.stat('u', 'Never knew', 'good'); await k.wait(500); k.note('Stopped at once: “vanilla missing”. Customers never knew. Add vanilla to the list and Build again.', 'good'); return; }
      if (!clean) { k.note(lock === 'no' ? 'The list lacks vanilla, but An\'s cupboard has it. Nobody notices.' : 'The vanilla is in the cupboard, and this time it\'s on the list too.'); await k.hop(old, { x: OX - .3, y: Y + 1.3, z }, .5, 550); old.visible = false; await k.wait(400); }
      c.visible = true; c.position.set(OX, Y + .5, z + .8); c.scale.setScalar(1); k.pop(c, 0, 1.3); k.stat('b', 'Done', 'good'); await k.wait(700); if (!clean) { old.position.set(-.55, Y + .55, Z[0]); old.visible = true; }
      await k.hop(c, { x: 3.95, y: Y + .71, z: -.15 }, 1.2, 800); await k.wait(300);
      if (lock === 'no') { k.state(c, 'dead'); k.state(sv, 'hot'); k.shake(sv); paint(C.red); k.puff([3.95, 1.7, 0], { n: 16, color: [C.red, C.gray] }); svL.text('No vanilla!').cls('hot'); k.stat('at', 'Customers', 'bad'); k.stat('u', 'Blank page', 'bad'); k.note('“But it works on my machine!” True, because An\'s machine has vanilla. The server doesn\'t.', 'bad'); return; }
      if (fresh) { paint(C.orange); svL.text('Odd flavor').cls('hot'); k.stat('at', 'Customers', 'bad'); k.stat('u', 'Not the same', 'warn'); k.note('Same code, yet a different build from last time. For matching builds, pick “Lock versions”.', 'bad'); return; }
      paint(C.mint); k.puff([3.95, 2.2, 0], { n: 18, color: [C.mint, C.yellow, C.pink] }); svL.text('Runs well').cls('good'); k.stat('at', 'Nowhere', 'good'); k.stat('u', 'Normal', 'good');
      k.note(!clean ? 'Fine this time. But building on An\'s machine, the next missing item will slip by too.' : lock === 'lock' ? 'All items, right versions. Any rebuild gets exactly these libraries.' : 'Done. Press “Build” again and see if it comes out the same.', clean ? 'good' : '');
    });
    reset();

    return {
      fit: { center: [0, 1.2, .1], box: [10.1, 3.3, 5.8], az: .1, pol: .98, tall: { center: [0, 1.1, .2], box: [10, 3, 5.4], az: 0, pol: .92 } },
      stats: [['b', 'Build'], ['at', 'Bug shows at'], ['u', 'Customers see']],
      controls: [
        { type: 'seg', id: 'at', options: [['an', 'An\'s machine'], ['clean', 'Clean machine']], value: 'an' },
        { type: 'btn', id: 'go', label: 'Build', main: true },
        { type: 'seg', id: 'lock', label: 'The list says', options: [['no', 'No vanilla'], ['name', 'Name only'], ['lock', 'Lock versions']], value: 'no' },
      ],
      hello: 'An uses vanilla but forgot to list it. Press “Build” on An\'s machine and see.',
      on(id, v) { if (id === 'at') { clean = v === 'clean'; n = 0; k.run(async () => reset()); k.note(clean ? 'The kitchen is bare. Nothing but what\'s on the list.' : 'An\'s cupboard is full of things installed ages ago.'); } if (id === 'lock') { lock = v; n = 0; k.run(async () => reset()); k.note({ no: 'The list has three items. Vanilla is missing.', name: '“Vanilla” is added, but not which one.', lock: 'Versions written down too: that\'s a lockfile.' }[v]); } if (id === 'go') build(); },
    };
  },
};
