// Cửa ra tiệm thật: không ai gác, hội đồng họp thứ Tư, hay đúng một đồng đội đứng ngay cửa và ghi sổ.
import { makeNode } from '../world/models.js';
const N = 6, BAD = 3, WHO = ['Binh 9:10', 'Binh 10:25', 'Chi 11:40', '', 'Binh 14:05', 'Chi 15:30'];

export default {
  real: 'A safe with two keys',
  map: [['The door to the real counter', 'The step into production'], ['A second person nods', 'Required reviewer'], ['A book of names and times', 'Approval history (audit log)'], ['A cake case anyone can open', 'A test area, no approval needed']],
  plain: 'One door leads to the counter. Before a new batch goes through, someone else looks, nods and signs the book. Guard only that door. Guard everything and people nod blindly.',
  kid: ['Why not let the shop owner do the nodding, to be safe?',
    ['She\'s far away and can\'t see the baking. A friend by the oven can tell right away.', '“Oh, only someone nearby sees a burnt cake!”'],
    ['Because an external board lacks context, that kind of approval stretches lead time.', '“What\'s a leed thyme?” True, but Na is lost. Tell the one about the faraway owner who can\'t see.'],
    ['Because the owner is so busy. Skip the nod and carry it straight out, it\'s quicker.', '“So burnt cakes go out too?” Someone still has to look. Just pick someone nearby.']],
  gaps: [
    ['Why not guard every single door, to be safe?', 'Too much guarding tires everyone, so they nod without looking. Guard only where mistakes hurt.'],
    ['Can we save up a week\'s worth and nod once?', 'Every batch has to wait, then they all go at once. If one is bad, it\'s hard to tell which.', 'Pick “Board meets”, then press “Ship 6 builds”.'],
    ['What if someone nods and the cake is still bad?', 'Then put the old batch back. A nod cuts mistakes, not all of them. The book shows what just went out.', 'Pick “One teammate”, then press “Ship 6 builds”.'],
  ],
  when: ['The door into production, especially around money', 'A law or an audit requires two people', 'Tests and monitoring aren\'t trusted enough to ship alone'],
  cost: ['Every approval means a wait', 'Put it in too many places and people just nod it through', 'An absent approver blocks everything, so name a backup'],
  numbers: [['GitHub: you can assign up to', '6 people or teams'], ['Approvals needed', '1 is enough'], ['Wait timer before a job runs', '1 minute to 30 days']],
  say: 'I put one approval gate, right before production, and authors can\'t approve their own. Close code reading already happened in the pull request. I avoid a distant board: DORA found it slows things with no proof of fewer breaks.',
  deep: [
    ['How do you set up an approval gate in GitHub Actions?', 'Create an environment named production, add required reviewers, turn on prevent self-review, and let only main deploy to it. Any job using that environment stops and waits.'],
    ['An audit wants the author and approver kept separate. Do you need a board?', 'Not necessarily. Per DORA, a teammate reading the code as you work (peer review) meets separation of duties, as long as you record who approved and when.'],
    ['So what is a change advisory board (CAB) for?', 'DORA suggests a new role: coordinate between teams and weigh business calls, instead of approving every change one by one.'],
  ],
  quiz: [
    { q: 'A team ships 10 builds a day. Today a half-written one slipped into production. What stops this with the least slowdown?', a: ['Ban new people from touching the pipeline', 'Batch them up and hold a weekly approval meeting', 'One teammate approves right before production'], ok: 2, why: 'Someone close by, at the one risky door. Batching a week means a long wait and one big lump.' },
    { q: 'An auditor asks who approved the version running on March 12. What do you do?', a: ['Open the approval history: name, version, time', 'Ask the team who still remembers that day', 'Find out who holds the server password'], ok: 0, why: 'An approval gate has to keep its own record. Memory isn\'t evidence.' },
    { q: 'Staging and production both need approval, 30 times a day, and everyone nods in 3 seconds. The fix?', a: ['Add a second approver to be safe', 'Keep only the gate into production', 'Require a longer reason for every approval'], ok: 1, why: 'A 3-second nod means nobody looked. Fewer doors make every nod count.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, BY = .62, Z = 1.05;
    k.platform(10.2, 6.4, '#f1e2c8', .14);
    const bp = [[G.box(6.3, .14, .9, .05), C.dark, 0, .41, 0], [G.box(6.3, .1, .08, .03), C.yellow, 0, .46, .46], [G.box(6.3, .1, .08, .03), C.yellow, 0, .46, -.46]]; for (const x of [-2.8, -.9, .9, 2.8]) bp.push([G.box(.14, .36, .8, .03), C.steel, x, .18, 0]);
    const belt = k.build(bp); belt.position.set(-1.6, Y, Z);
    // Cổng ở cuối băng chuyền
    const post = k.build([[G.box(.3, 1.25, .3, .05), C.navy, 0, .62, 0], [G.sph(.1), C.yellow, 0, 1.3, 0]]); post.position.set(.95, Y, .32);
    const bar = k.build([[G.box(.11, .11, 1.5, .03), C.red, 0, 0, .7], [G.box(.12, .12, .26, .03), '#ffffff', 0, 0, .45], [G.box(.12, .12, .26, .03), '#ffffff', 0, 0, 1.05]]); bar.position.set(.95, Y + 1.08, .32);
    const gate = (up, ms = 260) => k.move(bar, { rx: up ? -1.25 : 0 }, ms);
    const shop = k.shop(C.pink, 'cake'); shop.position.set(3.4, Y, -.75);
    const shopL = k.explain(shop, 'Real shop', 'production, where customers are. This is the only door that needs a guard.', { y: 2.75 });
    const guests = k.crowd(5), GC = [C.yellow, C.mint, C.sky, C.orange, C.purple]; for (let i = 0; i < 5; i++) guests.set(i, 2.2 + i * .6, 1.9 + (i % 2) * .55, Math.PI * .9, .85, Y);
    const an = k.person(C.sky); an.position.set(-4.3, Y, 2.2); an.rotation.y = .4;
    k.explain(an, 'An, the author', 'sends finished work through here. An can\'t approve their own.', { y: -.05, x: .3, z: .65 });
    // Người duyệt: một đồng đội ngay cửa, hoặc hội đồng ngồi tít phía sau
    const desk = makeNode(k, { k: 'approve' }); desk.position.set(-.35, Y, -.75);
    const deskL = k.explain(desk, 'Teammate reviewer', 'right next to you, knows what changed, done in a few minutes.', { y: 1.8 });
    const seats = [-1, 0, 1].map(i => { const p = k.person([C.purple, C.navy, C.blue][i + 1], { hair: ['#8c8c8c', '#d8d8d8', '#5a4636'][i + 1] }); p.position.set(i * .8, .42, -.45); return p; });
    const board = k.group(k.build([[G.box(3.2, .3, 1.5, .06), '#dccbb0', 0, .15, 0], [G.box(2.9, .12, .7, .04), C.woodDark, 0, .95, .3], [G.box(2.7, .6, .1, .03), C.wood, 0, .62, .55]]), ...seats); board.position.set(-.3, Y, -2.3);
    const boardL = k.explain(board, 'Board', 'sits far away, reads only paperwork, meets on Wednesdays.', { y: 1.85 });
    const day = k.sign('Thursday', 1.5, .42, { bg: C.navy, fg: '#fff' }); board.add(day); day.position.set(0, .64, .62);
    // Sổ duyệt
    const stand = k.build([[G.box(2.35, 1.75, .1, .06), C.wood, 0, 1.35, 0], [G.box(.12, 1.2, .12, .03), C.woodDark, -.8, .5, -.1], [G.box(.12, 1.2, .12, .03), C.woodDark, .8, .5, -.1]]); stand.position.set(-3.35, Y, -1.7);
    const log = k.sign('', 2.15, 1.55, { bg: '#fff6df', size: .25 }); log.position.set(-3.35, Y + 1.35, -1.64);
    k.explain(stand, 'Approval log', 'who approved which version, and when. Open it when someone asks later.', { y: 2.35 });
    // Sáu bản chờ ra, một bản còn viết dở
    const boxes = Array.from({ length: N }, (_, i) => i === BAD ? k.build([[G.box(.58, .4, .58, .04), C.orange, 0, .2, 0], [G.cyl(.2, .2, .22, 20), '#ffe1c2', 0, .46, -.04], [G.box(.6, .05, .34, .02), C.woodDark, .02, .5, .3, { rx: .9 }]]) : k.crate(C.wood, .58));
    const badL = k.label(boxes[BAD], 'Unfinished build', { y: 1, tone: 'yel' }), seal = k.many(G.cyl(.15, .15, .05, 20), N, { color: C.red });
    k.tap(boxes[BAD], () => k.note('Unfinished build: An sent it in by mistake. The code isn\'t done and nobody should see it.'));

    let mode = 'free';
    const home = i => ({ x: -.95 - i * .68, y: Y + BY - .14, z: Z }), sealed = new Array(N).fill(false);
    const reset = () => {
      boxes.forEach((b, i) => { b.visible = true; b.scale.setScalar(1); b.rotation.set(0, 0, 0); b.position.set(home(i).x, home(i).y, home(i).z); sealed[i] = false; seal.hide(i); });
      const one = mode === 'one', bd = mode === 'board'; desk.visible = one; deskL.show(one); board.visible = bd; boardL.show(bd); boardL.text('Board'); day.set('Thursday');
      bar.rotation.x = mode === 'free' ? -1.25 : 0; k.state(shop, null); shopL.text('Real shop').cls(''); badL.show(true).text('Unfinished build').cls('yel'); GC.forEach((c, i) => guests.color(i, c));
      log.set('(empty)'); k.stat('wait', '–'); k.stat('bad', '–'); k.stat('log', '–');
    };
    const deliver = async i => { const b = boxes[i]; await k.move(b, { x: 1.5 }, 330, k.ease.lin); await k.hop(b, { x: 3, y: .75, z: .1 }, .9, 400); b.visible = false; sealed[i] = false; seal.hide(i); if (i === BAD) crash(); else k.puff([3.1, 1.2, .4], { n: 6, color: C.mint }); };
    const crash = () => { badL.show(false); k.state(shop, 'hot'); shopL.text('Customers got it').cls('hot'); k.shake(shop); GC.forEach((_, i) => guests.color(i, C.red)); k.puff([3.2, 1.6, .5], { n: 16, color: [C.red, C.orange] }); k.stat('bad', '1/6', 'bad'); };
    const run = () => k.run(async () => {
      reset();
      if (mode === 'free') {
        k.note('The door is wide open. Press and the box runs to the shop, no second look.'); k.stat('wait', '0 min'); await k.wait(500);
        await Promise.all(boxes.map((b, i) => k.wait(i * 420).then(() => deliver(i)))); await k.wait(500);
        k.stat('log', 'No', 'bad'); log.set('(empty)\nWho shipped it?\nUnknown'); k.note('Fast, but the unfinished build reached customers, and nobody knows who shipped it.', 'bad'); return;
      }
      if (mode === 'board') {
        k.note('To release, file a form and wait for Wednesday\'s board meeting.');
        let n = 0; const pile = i => ({ x: .35 - (i % 3) * .64, y: home(0).y + (i / 3 | 0) * .6 });
        for (const [d, c, w] of [['Thursday', 1, 0], ['Friday', 1, 1], ['Monday', 2, 4], ['Tuesday', 2, 5]]) { day.set(d); k.stat('wait', w ? w + ' d' : '0 d', w > 1 ? 'bad' : ''); const m = []; for (let j = 0; j < c; j++, n++) m.push(k.hop(boxes[n], pile(n), .5, 480, j * 160)); await Promise.all(m); await k.wait(260); }
        day.set('Wed: meeting', C.yellow, C.navy); k.stat('wait', '6 days', 'bad'); k.note('Meeting day. Six forms, one nod for all.'); await Promise.all(seats.map((p, i) => k.hop(p, {}, .16, 420, i * 90)));
        sealed.fill(true); log.set('Meeting notes\nWed: 6 builds\nall approved'); k.stat('log', 'Whole board', 'warn'); await k.wait(500); await gate(1);
        await Promise.all(boxes.map((b, i) => k.wait(i * 90).then(() => deliver(i)))); await k.wait(300); shopL.text('Broken, but which?'); await k.wait(700);
        k.note('Six days of waiting, and the bad build still got in. DORA agrees: slower, with no fewer breaks.', 'bad'); return;
      }
      k.note('Each build waits a few minutes. Binh or Chi looks, signs and logs it.'); k.stat('wait', '~minutes', 'good'); k.stat('bad', 0, 'good'); const lines = [], write = t => { lines.push(t); log.set(lines.slice(-4).join('\n')); k.stat('log', lines.length + ' logged', 'good'); };
      for (let i = 0; i < N; i++) {
        const b = boxes[i]; boxes.slice(i + 1).forEach((o, j) => k.move(o, { x: home(j + 1).x + .2 }, 300)); await k.move(b, { x: 0 }, 300);
        if (i === BAD) {
          k.note('This one isn\'t finished. Back to An, it can\'t ship yet.'); badL.text('Sent back').cls('hot'); await k.shake(b, 420, .07); write(`v${71 + i} sent back 13:15`); await k.hop(b, { x: -2.3, y: Y, z: 2.5 }, 1.3, 620); badL.text('Keep writing').cls(''); continue;
        }
        k.hop(desk, {}, .07, 220); await k.wait(170); sealed[i] = true; k.puff([0, 1.4, Z], { n: 5, color: C.red, size: .05 }); write(`v${71 + i} ${WHO[i]}`); gate(1, 160); await k.wait(170); deliver(i); await k.wait(380); gate(0, 160);
      }
      await k.wait(600); shopL.text('Real shop: fine').cls('good'); k.note('One person close by, guarding one door: the bad build is stopped and nobody waits.', 'good');
    });
    reset();

    return {
      fit: { center: [-.1, 1.15, 0], box: [9.9, 3, 5.8], az: .16, pol: 1.02, tall: { box: [9.5, 2.9, 5.6], az: .04, pol: .86 } },
      stats: [['wait', 'Wait'], ['bad', 'Bad builds out'], ['log', 'Who approved']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Who guards', options: [['free', 'Nobody'], ['board', 'Board meets'], ['one', 'One teammate']], value: 'free' },
        { type: 'btn', id: 'go', label: 'Ship 6 builds', main: true },
      ],
      hello: 'One of the 6 builds is unfinished. Press “Ship 6 builds” and see where it ends up.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ free: 'If there\'s a button, it gets pressed. Nobody takes a second look.', board: 'Every build has to wait for the Wednesday board meeting.', one: 'Authors don\'t approve their own. A teammate looks before opening the door.' }[v]); } if (id === 'go') run(); },
      tick() { for (let i = 0; i < N; i++) if (sealed[i]) { const p = boxes[i].position; seal.set(i, p.x, p.y + .6, p.z); } },
    };
  },
};
