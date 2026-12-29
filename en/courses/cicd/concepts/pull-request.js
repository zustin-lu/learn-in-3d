// Cái cửa trước nhánh chính: lỗi nào máy bắt được, lỗi nào chỉ người đọc mới thấy, và thay đổi to thì sao.
import { makeNode } from '../world/models.js';
// Số thứ tự cũng là loại lỗi: 1 = máy bắt được, 2 = chỉ người đọc thấy, 3 = có cả hai
const NAME = ['Change button color', 'Missing bracket', 'Double discount', '2,000 lines at once'];

export default {
  real: 'The door to the notebook',
  map: [['Hand in your draft at the door', 'Pull request'], ['A machine test-bakes the draft', 'Status check (CI)'], ['A teammate reads it over', 'Review and approve'], ['Locked until both lights are on', 'Protected branch']],
  plain: 'To add something to the shared notebook, you don\'t write it in yourself. You hand your draft in at the door: a machine test-bakes it for burning, then a friend reads it for slips. Two nods and it goes in.',
  kid: ['The machine already test-baked it, so why have a person read it?',
    ['The machine knows if a cake burns, but not that you typed $1 instead of $10.', '“So you lose money and the machine says yum!”'],
    ['Because tests only cover written cases, while a reviewer catches business logic bugs.', '“Is business logic a kind of food?” True, but Na is lost. Tell about the mistyped cake price.'],
    ['Because the machine is often lazy, and it only test-bakes when someone stands next to it.', '“Can machines be lazy?” No. A machine only tries what it\'s taught. A person has to read whether it\'s right.']],
  gaps: [
    ['What about a draft two thousand lines long?', 'The reader\'s eyes tire, they skim and nod. Split it into one small job per draft so it really gets read.', 'Pick “CI + reviewer” and “2,000 lines”, then press “Send changes”.'],
    ['It\'s urgent, can I write it straight in just once?', 'Don\'t. Rushing is when slips happen most. Go through the door and ask your friend to read yours first.', 'Pick “Push direct”, then press “Send changes”.'],
    ['If the reader is busy all day, do you just wait?', 'The team agrees: see a draft, read it that day. A short one takes minutes, so few people mind.'],
  ],
  when: ['Two or more people editing one code repo', 'The main branch must always work', 'Later you need to know who checked it and why'],
  cost: ['There\'s waiting: minutes for CI, maybe hours for a reader', 'Big pull requests get approved without a real look', 'Reading code is real work, so make time for it'],
  numbers: [['CI on a pull request', '~10 minutes at most'], ['Other approvers', 'at least 1 person'], ['From branching to merging', '~2 days at most']],
  say: 'All code reaches main through a pull request: CI must be green and at least one other person approves. Machines check it runs, people check it\'s right and clear. I keep pull requests small so they get read.',
  deep: [
    ['How do you lock the main branch on GitHub?', 'Set a branch protection rule or ruleset: status checks must pass and enough people must approve before merging. You can also require that new commits cancel old approvals.'],
    ['Two green pull requests get merged and main goes red. Why?', 'Each was tried against the old main, never both together. Require branches to be up to date with main before merging (CI runs more), or use a merge queue.'],
    ['Is it safer to have a boss or a board approve?', 'DORA didn\'t find that: heavy outside approval slows releases with no proof of fewer bugs. A teammate reading while the work is fresh is best.'],
  ],
  quiz: [
    { q: 'A 1,800-line pull request is approved after 2 minutes with just “ok cool”. What should happen?', a: ['Require two more approvers, to be safe', 'It\'s fine, a green CI is enough', 'Split it into several small pull requests'], ok: 2, why: 'Nobody has read it in two minutes. More approvers means more skimming. Small ones get really read.' },
    { q: 'The discount code takes money off twice. No test covers it, so CI is green. Who can still catch it?', a: ['The person reading the pull request', 'The CI machine, if you run it again', 'Nobody, wait for a customer to report it'], ok: 0, why: 'A rerun is the same tests. A reader can spot the extra subtraction. Once caught, write a test for that bug.' },
    { q: 'CI shows red on a pull request, yet the merge button still works. What\'s missing?', a: ['A CI machine that runs faster', 'A rule that CI must pass before merging', 'A person guarding the merge button'], ok: 1, why: 'CI only reports. To really block, set a rule on the main branch: no merge unless this check passes.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, PZ = .35, HOME = [-3.35, PZ], STOP = [-.85, PZ];
    k.platform(11.4, 6.2, '#f1e2c8', .14);
    const me = k.person(C.sky), lap = k.laptop(); me.position.set(-4.75, Y, PZ - .1); me.rotation.y = 1.2; lap.scale.setScalar(.7); lap.position.set(-4.2, Y, PZ + .85); lap.rotation.y = -1.2;
    k.explain(me, 'Binh', 'has finished a change and wants it in the main branch.', { y: 1.3 });
    // Cửa gộp: thanh chắn nâng lên được, hai đèn trên xà
    const gate = k.build([[G.box(1.2, .1, 2.9, .05), '#fffdf7', 0, .05, 0], [G.box(.3, 1.95, .3, .05), C.white, 0, 1.05, -1.15], [G.box(.3, 1.95, .3, .05), C.white, 0, 1.05, 1.15], [G.box(.42, .4, 2.8, .08), C.blue, 0, 2.18, 0], [G.box(.5, .7, .5, .06), C.navy, 0, .45, -1.15]]); 
    const bar = k.build([[G.box(.13, .13, 1.9, .03), C.red, 0, 0, .95], ...[.4, .95, 1.5].map(z => [G.box(.14, .14, .28, .03), '#ffffff', 0, 0, z])]); bar.position.set(0, .85, -.95);
    const lamps = [-.6, .6].map(z => { const m = k.mesh(G.sph(.21), C.steel, { emissive: '#000000', glow: .5 }); m.position.set(0, 2.52, z); return m; });
    const door = k.group(gate, bar, ...lamps); door.position.set(1.25, Y, PZ); door.rotation.y = -.62;
    const light = (i, c) => { lamps[i].material.color.set(c || C.steel); lamps[i].material.emissive.set(c || '#000000'); };
    const gateL = k.explain(door, 'Merge gate', () => mode ? 'only opens when all lights are green. Each light is a condition to pass.' : 'not built yet. Anyone can push straight into the main branch.', { y: 3.1 });
    const ci = makeNode(k, { k: 'ci' }), gear = ci.userData.spin; ci.position.set(-2.55, Y, -1.8);
    const ciL = k.explain(ci, 'CI machine', 'builds and tests each change. It only catches bugs that have tests.', { y: 1.95 });
    const an = k.person(C.pink), lens = k.build([[G.torus(.24, .045), C.steel, 0, 0, 0, { f: 'metal' }], [G.cyl(.22, .22, .02, 24), C.sky, 0, 0, 0, { rx: 1.57, f: 'glass' }], [G.cyl(.04, .05, .36, 10), C.red, 0, -.4, 0]]), reader = k.group(an, lens); lens.position.set(.34, .78, .3); reader.position.set(-.55, Y, -1.5); reader.scale.setScalar(1.25);
    const anL = k.explain(reader, 'An reads', 'checks what a machine can\'t: is it what customers want, is it clear.', { y: 1.45 });
    // Nhánh chính và những người đang dùng nó
    const repo = makeNode(k, { k: 'repo' }); repo.position.set(3.95, Y, -1.5);
    const pad = k.build([[G.box(3, .1, 1.1, .05), '#fffdf7', 0, .05, 0]]); pad.position.set(3.75, Y, PZ);
    const repoL = k.explain(repo, 'Main branch', 'the shared copy. Break it here and everyone gets the broken one.', { y: 2.4 });
    const team = k.crowd(4, [C.mint]), crew = c => { for (let i = 0; i < 4; i++) team.color(i, c || [C.mint, C.yellow, C.purple, C.orange][i]); }; for (let i = 0; i < 4; i++) team.set(i, 2.7 + i * .68, 2.3 + (i % 2) * .2, 0, .85, Y);
    const box = [0, 1, 2, 3].map(() => k.build([[G.box(.74, .6, .74, .05), C.wood, 0, .3, 0], [G.box(.17, .61, .75, .02), '#ffffff', 0, .3, 0], [G.box(.4, .26, .02, .01), C.paper, 0, .32, .38]], 'pr-box')), tag = k.label(box[0], '', { y: .75 }).show(false);

    let mode = 0, big = false, spin = 0;
    const slot = i => i > 2 ? 3.7 : 2.85 + i * .9, size = i => i > 2 ? 1.8 : 1.12;
    const reset = () => {
      spin = 0; box.forEach((b, i) => { b.position.set(HOME[0], Y, PZ); b.scale.setScalar(1e-4); k.state(b, null); }); light(0); light(1); lamps[1].visible = mode === 2; lamps[0].visible = mode > 0; bar.visible = mode > 0; bar.rotation.x = 0; crew(); tag.show(false);
      k.state(gate, mode ? null : 'ghost'); gateL.text(mode ? 'Merge gate' : 'No gate yet').cls(mode ? '' : 'off'); k.state(ci, null); ciL.text('CI machine').cls(''); reader.visible = mode === 2; anL.show(mode === 2).text('An reads').cls(''); k.state(repo, null); repoL.text('Main branch').cls('');
      reader.position.y = Y; k.stat('leak', '–'); k.stat('wait', '–'); k.stat('main', 'green');
    };
    const go = (b, [x, z], ms = 520, y = Y) => k.hop(b, { x, y, z }, .45, ms);
    const back = async (b, note) => { k.state(b, 'hot'); k.note(note, 'bad'); await k.wait(650); await go(b, HOME, 450); k.shake(me, 350); await k.wait(400); k.state(b, null); await go(b, STOP, 480); };
    const ask = async (i, L, name, ok) => { light(i, C.yellow); L.text(name + '…').cls('yel'); if (i) k.hop(reader, { x: reader.position.x }, .16, 380); else spin = 1; await k.wait(big && i ? 900 : 480); spin = 0; light(i, ok ? C.mint : C.red); L.text(ok ? (i ? big ? '“ok cool”' : 'An: approved' : 'CI green') : (i ? 'An: hold on!' : 'CI red')).cls(ok ? 'good' : 'hot'); };

    const send = () => k.run(async () => {
      reset(); let leak = 0; const list = big ? [3] : [0, 1, 2];
      k.note(mode ? big ? 'One 2,000-line pull request with two bugs inside.' : 'Three changes, each waiting at the gate.' : 'Three changes go straight into the main branch, no questions asked.'.replace('Three changes go', big ? 'All 2,000 lines go' : 'Three changes go'));
      for (const i of list) {
        const b = box[i]; let bug = i; tag.target = b; tag.y = .75 * size(i); tag.text(NAME[i]).cls('').show(true); await k.move(b, { s: size(i) }, 260, k.ease.back); await go(b, STOP);
        if (mode) {
          await ask(0, ciL, 'CI trying', !(bug & 1));
          if (bug & 1) { await back(b, 'CI goes red right at the gate. The main branch is untouched. Binh fixes it and resends.'); bug &= 2; await ask(0, ciL, 'CI trying', true); k.note('Fixed, and the CI light is green.'); } else if (i === 2 && mode === 1) k.note('CI is green and nobody reads it. The gate just opens.');
          if (mode === 2) { const miss = big || !bug; if (bug || big) k.note(big ? 'An opens it: 2,000 lines. Skims a few pages, eyes tire, nods.' : 'CI is green, but An reads it and sees: the discount is taken off twice!'); await ask(1, anL, 'An reads', miss); if (!miss) { await back(b, 'No test covers this spot. Only a reader sees it.'); bug = 0; await ask(1, anL, 'An reads', true); } }
          await k.move(bar, { rx: -1.3 }, 240);
        }
        await go(b, [slot(i), PZ], 620, Y + .1); tag.show(false);
        if (bug) { leak += (bug & 1) + (bug >> 1); k.state(b, 'hot'); k.stat('leak', leak, 'bad'); k.puff([slot(i), 1, PZ], { color: C.red, n: 8 }); }
        if (mode) { light(0); light(1); ciL.text('CI machine').cls(''); anL.text('An reads').cls(''); await k.move(bar, { rx: 0 }, 180); }
      }
      k.stat('wait', !mode ? 'none' : mode === 1 ? '~5 minutes' : big ? '~4 days' : '~hours', mode === 2 && big ? 'bad' : ''); await k.wait(350);
      if (!mode) { await ask(0, ciL, 'CI trying', false); k.state(ci, 'hot'); k.state(repo, 'hot'); repoL.text('Red, team stuck').cls('hot'); crew(C.red); k.stat('main', 'red', 'bad'); k.note('CI does go red, but 5 minutes later. The whole team has already pulled the broken copy.', 'bad'); return; }
      if (leak) { repoL.text('Silent money loss').cls('hot'); k.stat('main', 'fake green', 'bad'); k.note(mode === 1 ? 'The machine stopped the bracket but let the double discount through: it has no test for it.' : 'Someone approved and the bug still got in. A change that big can\'t really be read.', 'bad'); return; }
      k.stat('leak', 0, 'good'); k.stat('main', 'green', 'good'); repoL.text('Main: green').cls('good'); k.puff([3.8, 1.5, PZ], { n: 20, color: [C.mint, C.yellow] }); k.note('Machines catch crashes, people catch wrong intent. A bit more waiting, and nobody gets stuck.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.3, .3], box: [11, 3.4, 5.2], az: .16, pol: 1.02, tall: { box: [11, 3.2, 5.2], az: .06, pol: .95 } },
      stats: [['leak', 'Bugs let in'], ['wait', 'Merge wait'], ['main', 'Main branch']],
      controls: [
        { type: 'seg', id: 'mode', options: [['0', 'Push direct'], ['1', 'CI only'], ['2', 'CI + reviewer']], value: '0' },
        { type: 'btn', id: 'go', label: 'Send changes', main: true },
        { type: 'seg', id: 'big', label: 'Change size', options: [['no', 'Three small'], ['yes', '2,000 lines']], value: 'no' },
      ],
      hello: 'Binh has three changes, two with bugs. Press “Send changes” and see which bugs get through.',
      on(id, v) {
        if (id === 'go') return send();
        if (id === 'mode') mode = +v; else big = v === 'yes';
        k.run(async () => reset()); k.note(id === 'big' ? (big ? 'Cram it all into one 2,000-line send.' : 'Each send is one small job.') : ['Everyone pushes into the main branch themselves.', 'Build a gate, and the CI machine holds the key: red means shut.', 'It opens only with both lights: the machine has tried it and An has read it.'][mode]);
      },
      tick(dt) { gear.rotation.y += dt * (spin ? 10 : .5); },
    };
  },
};
