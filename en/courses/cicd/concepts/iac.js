// Khu đất bốn lô: dựng bằng trí nhớ thì mỗi máy một kiểu. Có bản vẽ thì plan chỉ chỗ khác, apply dựng đúng như vẽ, mất máy hay bị sửa lén đều kéo về được.
import { makeNode } from '../world/models.js';

export default {
  real: 'The shop\'s blueprint',
  map: [['Blueprint', 'Terraform files'], ['Preview what gets built or changed', 'terraform plan'], ['Builders follow the blueprint', 'terraform apply'], ['Someone tweaks it, tells no one', 'Drift (reality differs from file)']],
  plain: 'A builder put up the shop from memory. The shop fell down, the builder has moved away, and nobody can rebuild it. With a blueprint anyone can, down to each door.',
  kid: ['If it\'s all in your head, why draw it on paper?',
    ['You remember today. Once the builder moves away, nobody knows where that door goes.', '“Right, paper doesn\'t move away!”'],
    ['Because infrastructure in Git gets reviews, can be rebuilt, and drift gets detected.', '“What\'s d-rift?” All true, but Na only asked about the house. Tell about the builder leaving.'],
    ['Because once there\'s a blueprint the shop grows by itself, with no work and no cost.', '“Draw a house and you have one?” No. A blueprint only says what to build. Someone must build it.']],
  gaps: [
    ['What if someone secretly changes a door?', 'Compare shop with blueprint and the gap shows. Then fix the shop back, or correct the blueprint.', 'Pick “With blueprint”, press “Build shop”, “Sneak a change”, then “Build shop” again.'],
    ['A wrong drawing means a wrong building too?', 'Yes. So preview what the builder plans to do, and let them start only after someone nods.', 'Pick “With blueprint” and press “Build shop”.'],
    ['How many shops can one drawing make?', 'As many as you like. The practice shop and real shop share one, so they match.'],
  ],
  when: ['Two or more environments that must match', 'Many people change servers, networks, permissions', 'A lost machine must be rebuilt really fast'],
  cost: ['You must learn another tool, like Terraform', 'The state file needs care: shared and locked', 'No more hand edits, even when in a rush'],
  numbers: [['Rebuild from memory', '~3 days'], ['Rebuild from files', '~minutes'], ['Real changes made by plan', '0, preview only']],
  say: 'I declare servers, networks and databases in Terraform files kept in Git. Each change has a plan someone approves before apply. Lose a machine and I apply again. Hand edits show up in plan.',
  deep: [
    ['What is the state file for?', 'It records which block in the files is which real machine. Don\'t edit it by hand, and keep it in a backend with locking so two people can\'t apply at once.'],
    ['Is a password safe if the variable is sensitive?', 'No. sensitive only hides it on screen. The value still sits in plain text in the state and plan files, so guard both like keys.'],
    ['Plan shows drift from a hand fix in a crisis. Now?', 'If the change is right, write it into the file. If not needed, apply to pull it back. Don\'t leave the drift, or nobody will dare run apply next time.'],
  ],
  quiz: [
    { q: 'You need to open a new network port on a Terraform-managed production. How?', a: ['Click it in the admin console, quicker', 'Edit file, review plan, approve, apply', 'Edit the state file directly, then apply'], ok: 1, why: 'A hand click creates drift, and the next apply may close that very port. Never hand-edit the state file.' },
    { q: 'You run plan and it says the database will be deleted. What do you do?', a: ['Stop and find why the file differs from reality', 'Apply anyway, Terraform will move the data over', 'Delete the state file so the warning goes away'], ok: 0, why: 'Plan exists so you can stop in time. Rerunning the old file won\'t bring deleted data back.' },
    { q: 'Hand edits left staging and production differing in 9 settings. What\'s the lasting fix?', a: ['Write the 9 gaps in a doc for everyone', 'Copy production settings to staging monthly', 'Build both from one set of files, no hand edits'], ok: 2, why: 'Keep editing by hand and they keep drifting. With shared files, only the config you mean to differ does.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, LOT = [[-1.05, -1.05], [.85, -1.05], [2.75, -1.05], [4.75, -1.05]], NAME = ['Server 1', 'Server 2', 'Server 3', 'Database'], HOME = [-2.1, 1.75];
    k.platform(11.8, 6.2, '#dfe0c8', Y);
    k.build(LOT.map(([x, z]) => [G.box(1.65, .06, 1.75, .02), '#c9c6a4', x, Y + .02, z]));
    // Mỗi lô: một kiểu đúng như vẽ, một kiểu do nhớ nhầm hoặc sửa lén
    const right = LOT.map((p, i) => i < 3 ? k.server({ h: 1.6 }) : k.database({ r: .6 })), odd = [k.server({ h: 1.1, w: 1.2, color: C.orange }), k.server({ h: 2, w: .8, color: C.sky }), k.server({ h: 1.3, w: .95, color: C.wood })];
    LOT.forEach(([x, z], i) => { right[i].position.set(x, Y + .05, z); odd[i]?.position.set(x, Y + .05, z); });
    const hitbox = LOT.map(([x, z]) => { const g = k.group(); g.position.set(x, Y, z); return g; });
    const table = makeNode(k, { k: 'iac' }); table.position.set(-4.2, Y, 1.6); table.scale.setScalar(1.1);
    const board = k.build([[G.box(2.7, 1.5, .1, .06), C.wood, 0, 1.55, 0], [G.box(.12, .9, .12, .03), C.woodDark, -1, .45, 0], [G.box(.12, .9, .12, .03), C.woodDark, 1, .45, 0]]); board.position.set(-3.9, Y, -1.7);
    const plan = k.sign('', 2.5, 1.3, { bg: C.blue, fg: '#ffffff', size: .25 }); plan.position.set(-3.9, Y + 1.55, -1.63);
    const mate = k.person(C.navy, { hat: 'hard' }), sneak = k.person(C.mint);
    const tableL = k.explain(table, 'Blueprint', () => file ? 'Terraform files in Git: with history and reviews.' : 'none yet. It\'s all in the builder\'s head.', { y: 1.2 }), mateL = k.explain(mate, 'Builder', () => file ? 'follows the blueprint exactly and invents nothing.' : 'builds by clicking step by step, doing whatever comes to mind.', { y: 1.5 });
    const tell = i => k.note(`${NAME[i]}: ${!real[i] ? 'this lot is empty.' : real[i] === 1 ? 'as originally set up.' : 'differs from the original, and nobody can tell from outside.'}`), lotL = hitbox.map((h, i) => k.label(h, NAME[i], { y: i < 3 ? 2.2 : 1.95, onTap: () => tell(i) }));
    [...right, ...odd].forEach((o, j) => k.tap(o, () => tell(j % 4)));

    // real: 0 trống, 1 đúng kiểu, 2 lệch kiểu
    let file = false, real = [0, 0, 0, 0];
    const show = i => { right[i].visible = real[i] === 1; if (odd[i]) odd[i].visible = real[i] === 2; [right[i], odd[i]].forEach(o => { if (o) { k.state(o, null); o.rotation.z = 0; o.position.x = LOT[i][0]; } }); lotL[i].text(real[i] ? NAME[i] : 'Empty').cls(real[i] ? '' : 'off'); };
    const count = () => { const n = real.filter(Boolean).length; k.stat('n', n + '/4', n > 3 ? 'good' : n ? 'warn' : ''); };
    const base = () => { real.forEach((r, i) => show(i)); mate.position.set(HOME[0], Y, HOME[1]); mate.rotation.y = .5; sneak.visible = false; k.state(table, file ? null : 'ghost'); tableL.text(file ? 'Blueprint' : 'No blueprint').cls(file ? '' : 'off'); mateL.text('Builder').cls(''); plan.set(file ? 'plan\nnot run' : 'the builder\'s\nmemory', file ? C.blue : C.woodDark); count(); k.stat('time', '–'); k.stat('diff', real.some(Boolean) ? '?' : '–'); };
    const walk = (p, i, ms = 420) => k.move(p, { x: LOT[i][0] - .3, z: 1.35 }, ms), put = (i, v) => { real[i] = v; show(i); k.pop(v === 1 ? right[i] : odd[i]); k.puff([LOT[i][0], .5, LOT[i][1] + .6], { n: 9, color: v === 1 ? C.mint : C.orange }); count(); };
    const build = () => k.run(async () => {
      base(); const add = [0, 1, 2, 3].filter(i => !real[i]), fix = [0, 1, 2].filter(i => real[i] === 2);
      if (!file) {
        if (!add.length) { k.shake(mate); k.note(fix.length ? 'All machines are there, but nobody knows which one is right. Nothing to compare with.' : 'All machines are there.', 'bad'); return; }
        const again = add.length < 4; k.note(again ? 'Rebuild the lost machine. What did we click back then?' : 'Click through the admin console, as far as you remember.');
        for (const i of add) { await walk(mate, i); mateL.text('Hazy memory').cls('yel'); await k.shake(mate, 420, .06); put(i, i === 3 || (i === 0 && !again) ? 1 : 2); await k.wait(180); } k.stat('time', '~3 days', 'bad'); k.stat('diff', '?', 'bad'); await k.wait(300);
        k.note(again ? 'Rebuilt, but unlike the old one. Where it differs, no idea.' : 'Three machines that should match come out three ways. Try “Lose a server”.', 'bad'); return;
      }
      k.note('Plan: compare the blueprint with reality. Just a preview, nothing touched.'); await k.wait(500);
      if (!add.length && !fix.length) { plan.set('plan\nnothing\nto change', C.mint); k.stat('diff', '0', 'good'); k.note('Reality matches the blueprint. Run it as often as you like.', 'good'); return; }
      plan.set(['plan', add.length ? `+ to add: ${add.length}` : '', fix.length ? `~ to fix: ${fix.length}` : ''].filter(Boolean).join('\n'), C.blue); k.pop(plan); add.forEach(i => { right[i].visible = true; k.state(right[i], 'ghost'); lotL[i].text('+ ' + NAME[i]).cls('good'); }); fix.forEach(i => { k.state(odd[i], 'hot'); k.shake(odd[i], 500, .05); lotL[i].text('~ drifted').cls('hot'); }); k.stat('diff', add.length + fix.length, fix.length ? 'bad' : 'warn'); await k.wait(1700);
      k.note('Someone reads the plan and nods. Now apply.'); await k.wait(500); for (const i of [...add, ...fix]) { await walk(mate, i, 280); put(i, 1); await k.wait(160); }
      plan.set('apply\ndone, matches', C.mint); k.stat('time', '~minutes', 'good'); k.stat('diff', '0', 'good'); await k.wait(250); k.note(fix.length ? 'The sneaky edit is pulled back to the blueprint. For a real change, edit the file.' : add.length < 4 ? 'The new machine matches the lost one, since both come from one blueprint.' : 'Three identical machines. Now try “Lose a server” and rebuild.', 'good');
    });
    const lose = () => k.run(async () => {
      base(); const i = [0, 1, 2].find(j => real[j]); if (i == null) { k.note('No machine to lose yet. Press “Build shop” first.'); return; } const o = real[i] === 1 ? right[i] : odd[i]; real[i] = 0;
      k.state(o, 'dead'); lotL[i].text('Disk failed').cls('hot'); k.shake(o, 400); k.puff([LOT[i][0], 1.4, LOT[i][1]], { n: 14, color: [C.dark, C.steel], g: -.5, grow: true }); await k.wait(700); await k.move(o, { rz: -1.45 }, 450, k.ease.in); await k.wait(250); show(i); count(); k.note(file ? `${NAME[i]} is gone. The blueprint remains, so press “Build shop”.` : `${NAME[i]} is gone, and nobody wrote down how it was set up. Press “Build shop”.`, file ? '' : 'bad');
    });
    const tamper = () => k.run(async () => {
      base(); const i = [1, 2, 0].find(j => real[j] === 1); if (i == null) { k.note(real.some(Boolean) ? 'Every machine has drifted already, another edit won\'t be noticed.' : 'No machine to edit yet. Press “Build shop” first.', real.some(Boolean) ? 'bad' : ''); return; } real[i] = 2;
      sneak.position.set(5.2, Y, 2.1); sneak.rotation.y = -2.6; sneak.visible = true; k.note('A midnight incident: An edits right on the server, to be quick.'); await k.move(sneak, { x: LOT[i][0] + .45, z: .55 }, 700); await k.shake(sneak, 450, .05); show(i); k.pop(odd[i]); k.puff([LOT[i][0], 1.3, -.8], { n: 10, color: C.yellow }); await k.wait(250); await k.move(sneak, { x: 5.2, z: 2.1 }, 600);
      k.note(file ? 'An forgot to note it. Press “Build shop” and the plan will show the gap.' : 'An forgot to note it. Now nobody knows this server differs from the other two.', file ? '' : 'bad');
    });
    base();

    return {
      fit: { center: [-.1, 1, -.1], box: [11.2, 2.7, 5.5], az: .12, pol: 1, tall: { box: [11.3, 2.6, 5.4], az: 0, pol: .86 } },
      stats: [['time', 'Rebuild time'], ['n', 'Running'], ['diff', 'Off blueprint']],
      controls: [
        { type: 'seg', id: 'mode', label: 'How to build', options: [['hand', 'By hand'], ['file', 'With blueprint']], value: 'hand' },
        { type: 'btn', id: 'go', label: 'Build shop', main: true },
        { type: 'btn', id: 'lose', label: 'Lose a server' },
        { type: 'btn', id: 'sneak', label: 'Sneak a change' },
      ],
      hello: 'The lot is empty. Press “Build shop” to watch the builder set up three servers from memory.',
      on(id, v) { if (id !== 'mode') return ({ go: build, lose, sneak: tamper })[id](); file = v === 'file'; real = [0, 0, 0, 0]; k.run(async () => base()); k.note(file ? 'The machines are all written in files. The builder just follows.' : 'Click step by step, record nothing.'); },
    };
  },
};
