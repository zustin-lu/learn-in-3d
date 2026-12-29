// Đường ray 7 ga: đi bộ thì có hôm sót một ga, tàu chạy trên ray thì ghé đủ, gặp ga hỏng là dừng.
import { makeNode } from '../world/models.js';

export default {
  real: 'A train on its track',
  map: [['Track with 7 stations set', 'A script with all 7 steps'], ['On foot, one stop missed', 'By hand, one step forgotten'], ['Broken station, train stops', 'Failed step, script stops'], ['Cake box reaches the shop', 'New version runs on the server']],
  plain: 'Walk to seven places and one day you\'ll skip one. Lay a track once and let the train run it, and it calls at all seven every single day. If something\'s broken anywhere, the train stops right there.',
  kid: ['Can\'t you write it on paper and read along?',
    ['You can, and it helps. But eyes skip lines, and a train on a track never does.', '“I skip lines in storybooks too!”'],
    ['You can, but a script runs every single deploy step, exactly the same way each time.', '“What\'s a sk-ript?” True, but Na doesn\'t know the word. Tell the story about the train.'],
    ['You can\'t, words on paper slowly fade, and then the steps swap places by themselves.', '“Can letters run around?” No. Paper is still useful, the reader just misses things sometimes.']],
  gaps: [
    ['It breaks at the fourth stop. Should the train go on?', 'No. Going on delivers a box with things missing. Stop, say clearly what broke, and the shop keeps selling the old batch.', 'Pick “Running a script” and “Step 4 fails”, then press “Release”.'],
    ['After a fix the train starts over. Is anything done twice?', 'With a well-laid track, running again is fine: finished parts are skipped, or redone without harm.'],
    ['What if the track is laid wrong?', 'Then it goes wrong the same way every time, so it\'s easy to spot. Fix the track once and every later trip is right.'],
  ],
  when: ['From your second release onward', 'You want anyone on the team able to release', 'Before building a pipeline, since it calls this script'],
  cost: ['Writing and testing the script takes half a day', 'A wrong script fails fast, the same way each time', 'When the server changes, the script must too'],
  numbers: [['7 steps by hand', '~40 minutes'], ['Running a script', '~10 minutes'], ['Commands to remember', '1']],
  say: 'I put every release step into one script kept with the code. It stops at the failing step and is safe to run twice, so anyone on the team can release.',
  deep: [
    ['What do you call it when running twice does no harm?', 'Idempotent. “Create the folder if it\'s missing” run ten times is like once. “Add a line to the end of the file” adds one more line on every run.'],
    ['Should staging and production have two separate scripts?', 'No. DORA advises deploying the same way everywhere, with only the config different. Then every staging release rehearses the production one.'],
    ['What if the script finishes but the app is still broken?', 'Add a smoke test as the last step: the machine checks that the app is up and can reach the database. If not, the script reports failure and it isn\'t done.'],
  ],
  quiz: [
    { q: 'A 7-step script hits an error at step 4. What should it do?', a: ['Stop and say clearly what broke in step 4', 'Skip step 4 and finish the remaining steps', 'Keep retrying step 4 until it finally works'], ok: 0, why: 'Later steps depend on earlier ones. Carrying on hands customers a half-finished version.' },
    { q: 'A script step says “create the orders table”. The second run fails because the table exists. How do you fix it?', a: ['Tell the team never to run the script twice', 'Change it to “create the table if missing”', 'Drop the old table and create a new one'], ok: 1, why: 'Running again must be safe. Dropping the table does let it rerun, but it wipes every customer order.' },
    { q: 'Only Binh knows how to release, and Binh is off for two weeks soon. What\'s the safest plan?', a: ['Binh takes the laptop along, people can call', 'Binh writes the 7 steps down and pins them up', 'Binh writes a script and An runs it with Binh there'], ok: 2, why: 'A script kept with the code can be run by anyone. An\'s trial run shows which steps are still only in Binh\'s head.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, R = 1.6, CX = 1.75, CZ = .1, X0 = -2.75, L1 = CX - X0, ARC = Math.PI * R, LEN = L1 * 2 + ARC;
    const NAME = ['Get code', 'Install libs', 'Package', 'Copy over', 'Set config', 'Switch over', 'Restart'], AT = [.95, 2.4, 3.85, L1 + ARC / 2, L1 + ARC + .65, L1 + ARC + 2.1, L1 + ARC + 3.55];
    // Quên bước nào thì hỏng kiểu đó. Xếp sẵn thay vì ngẫu nhiên để lần bấm đầu chắc chắn thấy đau
    const FORGET = [7, 0, 5, 2], WHY = { 7: 'You forgot step 7, the restart. Customers still see the old version and think you did nothing.', 5: 'You forgot step 5, the config. The new app connects to the wrong place, and customers see errors.', 2: 'You forgot step 2, installing libraries. The new app is missing parts and won\'t open.' };
    k.platform(9.9, 6.6, '#f1e2c8', Y);
    // Ray chữ U: hai thanh cách nhau .36
    const rail = r => { const p = [[X0, 0, CZ - r], [X0 / 2 + CX / 2, 0, CZ - r]]; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i / 10 * Math.PI; p.push([CX + Math.cos(a) * r, 0, CZ + Math.sin(a) * r]); } return [...p, [X0 / 2 + CX / 2, 0, CZ + r], [X0, 0, CZ + r]].map(q => [q[0], Y + .07, q[2]]); };
    const at = d => { if (d < L1) return [X0 + d, CZ - R, 0]; if (d < L1 + ARC) { const a = (d - L1) / R; return [CX + Math.sin(a) * R, CZ - Math.cos(a) * R, a]; } return [CX - (d - L1 - ARC), CZ + R, Math.PI]; };
    const ties = k.many(G.box(.12, .05, .62, .01), 32, { color: C.wood }); for (let i = 0; i < 32; i++) { const [x, z, a] = at((i + .5) / 32 * LEN); ties.set(i, x, Y + .025, z, 1, -a); }
    const track = [-.18, .18].map(o => k.pipe(k.path(rail(R + o)), { color: C.steel, r: .045 }));
    // 7 ga
    const lamp = AT.map((d, i) => { const [x, z] = at(d), side = i === 3, px = side ? x + .8 : x, pz = side ? z : z - .75; k.build([[G.cyl(.05, .05, 1.2, 10), C.woodDark, 0, .6, 0], [G.cyl(.17, .2, .06, 18), C.wood, 0, .03, 0]], 'cot').position.set(px, Y, pz); const s = k.sign(i + 1, .58, .58, { bg: C.navy, fg: '#fffdf7' }); s.position.set(px, Y + .95, pz + .07); const n = k.sign(NAME[i], 1.34, .34, { size: .22 }); n.position.set(px, Y + .46, pz + .08); const l = k.mesh(G.sph(.17), C.gray); l.position.set(px, Y + 1.38, pz); k.tap(l, () => k.note(`Step ${i + 1}: ${NAME[i].toLowerCase()}. The new version only runs right with all 7.`)); return l; });
    const light = (i, c) => { lamp[i].material.color.set(c); lamp[i].material.emissive.set(c === C.gray ? '#000' : c); lamp[i].material.emissiveIntensity = .35; if (c !== C.gray) k.pop(lamp[i]); };
    // Người đi bộ, tàu, hộp bánh, tờ script, server, khách
    const you = k.person(C.orange), train = k.build([[G.box(1, .14, .46, .04), C.navy, 0, .2, 0], [G.cyl(.19, .19, .56, 20), C.yellow, .2, .46, 0, { rz: Math.PI / 2 }], [G.box(.36, .56, .46, .05), C.yellow, -.28, .54, 0], [G.box(.44, .06, .54, .02), C.woodDark, -.28, .85, 0], [G.cyl(.09, .06, .22, 14), C.navy, .32, .73, 0], ...[-.3, .05, .36].flatMap(x => [-.22, .22].map(z => [G.cyl(.11, .11, .06, 16), C.dark, x, .14, z, { rx: Math.PI / 2 }]))]);
    const box = k.crate(C.wood, .4), scroll = makeNode(k, { k: 'script' }), sv = makeNode(k, { k: 'server' }), ver = k.sign('old version', 1.1, .4), guests = k.crowd(3, [C.pink, C.sky, C.white]);
    scroll.position.set(-3.95, Y, -1.75); sv.position.set(-3.95, Y, 1.25); sv.scale.setScalar(.85); ver.position.set(-3.95, Y + .98, 1.75); you.scale.setScalar(1.15); train.scale.setScalar(1.2);
    k.explain(scroll, 'Script', () => auto ? 'seven steps written down. The machine reads top to bottom and stops at any failure.' : 'not in use. All the steps live only in your head.', { y: 2.15 });
    const youL = k.explain(you, 'You', 'remember 7 steps by heart. On a tired day, one gets skipped.', { y: 1.6 }), trainL = k.explain(train, 'Machine', 'runs the script: every station, in order, with nobody remembering for it.', { y: 1.5 });
    const svL = k.explain(sv, 'Server', 'keeps running the old version until all 7 steps are done.', { y: 1.85 });

    let auto = false, fail = false, n = 0; const tally = { h: [0, 0], a: [0, 0] };
    const who = () => auto ? train : you;
    const ride = d => { const [x, z, a] = at(Math.min(d, LEN)), o = who(); o.position.set(x, auto ? Y + .09 : Y + .05 + Math.abs(Math.sin(d * 5)) * .07, z); o.rotation.y = auto ? -a : Math.PI / 2 - a; const s = auto ? 0 : .4; box.position.set(x + Math.cos(a) * s, o.position.y + (auto ? 1.05 : .5), z + Math.sin(a) * s); if (auto) box.position.x -= Math.cos(a) * .34, box.position.z -= Math.sin(a) * .34; box.rotation.y = -a; };
    const face = (c, st, t, cls, v) => { for (let i = 0; i < 3; i++) guests.color(i, c || [C.pink, C.sky, C.white][i]); k.state(sv, st); svL.text(t).cls(cls); ver.set(v, st === 'hot' ? C.red : cls === 'good' ? C.mint : C.white, st === 'hot' || cls === 'good' ? '#ffffff' : C.navy); };
    const score = () => { k.stat('h', tally.h[1] ? `${tally.h[0]}/${tally.h[1]} times` : '–', tally.h[0] ? 'bad' : ''); k.stat('a', tally.a[1] ? `${tally.a[0]}/${tally.a[1]} times` : '–', tally.a[1] ? 'good' : ''); };
    const reset = () => { lamp.forEach((l, i) => { light(i, C.gray); l.scale.setScalar(1); }); you.visible = !auto; train.visible = auto; youL.show(!auto); trainL.show(auto); track.forEach(t => t.material.color.set(auto ? C.navy : C.steel)); k.state(scroll, auto ? null : 'dim'); box.scale.setScalar(1); box.visible = true; ride(.15); for (let i = 0; i < 3; i++) guests.set(i, -4.55 + i * .62, 2.75, Math.PI, .85, Y); face(null, null, 'Server', '', 'old version'); score(); k.stat('t', '–'); };
    const end = (bad, time) => { const t = tally[auto ? 'a' : 'h']; t[1]++; if (bad) t[0]++; score(); k.stat('t', time, auto ? 'good' : 'warn'); };
    const deliver = async () => { await k.hop(box, { x: -3.95, y: Y + 1, z: 1.25 }, 1, 550); box.visible = false; };
    const go = () => k.run(async () => {
      reset(); const skip = auto || fail ? 0 : FORGET[n++ % 4], ms = auto ? 300 : 560; let d = .15;
      k.note(auto ? 'You type one command. The machine reads the script and does each step.' : 'You walk through each step, remembering as you go.');
      for (let i = 0; i < 7; i++) {
        const from = d, to = AT[i]; d = to; await k.tween(ms * (to - from) / 1.6, t => ride(from + (to - from) * t), auto ? k.ease.lin : k.ease.io);
        if (skip === i + 1) { k.shake(lamp[i], 300, .04); continue; }
        if (fail && i === 3) {
          light(i, C.red); k.puff(lamp[i], { n: 12, color: C.red });
          if (auto) { k.shake(train, 500, .05); await k.wait(500); end(false, '~5 minutes'); k.note('Step 4 fails: the network drops. The script stops at once, and customers stay on the old version, none the wiser.', 'good'); return; }
          k.note('Step 4 shows an error as text flies past. You\'re in a hurry and don\'t notice.'); await k.wait(900); continue;
        }
        light(i, C.mint); k.stat('t', auto ? `~${Math.round((i + 1) * 1.4)} minutes` : `~${(i + 1) * 5} minutes`); if (!auto && i === 4 && !fail) k.note('Two steps to go. Do you remember which?'); await k.wait(auto ? 60 : 110);
      }
      const from = d; await k.tween(ms, t => ride(from + (LEN - from) * t)); await deliver(); if (skip) light(skip - 1, C.red);
      if (skip === 7) { face(C.gray, 'dim', 'Still old', 'hot', 'old version'); end(true, '~40 minutes'); k.note(WHY[7], 'bad'); return; }
      if (skip || fail) { face(C.red, 'hot', 'App error!', 'hot', 'error'); k.shake(sv); end(true, '~40 minutes'); k.note(skip ? WHY[skip] : 'You switched to the new version with a half-copied file. Customers take the hit.', 'bad'); return; }
      face(C.mint, null, 'New version', 'good', 'new version'); k.puff([-3.95, 2, 1.3], { n: 18, color: [C.mint, C.yellow, C.pink] }); end(false, auto ? '~10 minutes' : '~40 minutes');
      k.note(auto ? 'All 7 steps, in order. The hundredth time will be just like this one.' : 'You remembered all 7 this time. Press again and see if you always do.', 'good');
    });
    reset();

    return {
      fit: { center: [0, .9, .2], box: [9.6, 2.7, 6], az: .1, pol: .92, tall: { center: [0, .8, .3], box: [9.5, 2.4, 5.4], az: 0, pol: .84 } },
      stats: [['h', 'Manual fails'], ['a', 'Script fails'], ['t', 'This run']],
      controls: [
        { type: 'seg', id: 'mode', options: [['hand', 'By hand'], ['auto', 'Running a script']], value: 'hand' },
        { type: 'btn', id: 'go', label: 'Release', main: true },
        { type: 'seg', id: 'fail', label: 'What happens', options: [['no', 'All smooth'], ['yes', 'Step 4 fails']], value: 'no' },
      ],
      hello: 'There are 7 steps to remember. Press “Release” a few times and see if you ever miss one.',
      on(id, v) { if (id === 'mode') { auto = v === 'auto'; k.run(async () => reset()); k.note(auto ? 'Seven steps as one command. The machine follows the track and misses no station.' : 'You do each step yourself, as far as you can remember.'); } if (id === 'fail') { fail = v === 'yes'; k.run(async () => reset()); k.note(fail ? 'Step 4 will lose the network halfway. Who notices?' : 'Good network, good machine. The only question is what you remember.'); } if (id === 'go') go(); },
    };
  },
};
