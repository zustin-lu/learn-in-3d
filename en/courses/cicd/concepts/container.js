// Gửi mỗi code thì máy nào cài khác là hỏng. Gửi cả thùng đủ đồ nghề thì ba máy ra một vị, và thùng xếp lớp nên sửa code chỉ làm lại lớp trên.
import { makeNode } from '../world/models.js';

export default {
  real: 'A cake with its whole kitchen',
  map: [['The recipe', 'The app\'s code'], ['Oven size, flour type', 'Node 22, system libraries'], ['A crate with its own small oven', 'Container image'], ['Layers stacked in the crate', 'Image layers']],
  plain: 'The cake rises in An\'s kitchen but sinks in another with the same recipe, because ovens differ. So An packs the small oven and flour into a crate too. Wherever it goes, it comes out as at home.',
  kid: ['Why not tell that kitchen to buy the same oven?',
    ['Same today, different tomorrow. Bring your own oven and you don\'t rely on their kitchen.', '“Like taking my own pillow to a sleepover!”'],
    ['Because hand-synced servers drift over time, while a container packs the runtime too.', '“What\'s run-time?” True, but Na only sees a flat cake. Talk about the oven.'],
    ['Because An\'s oven is the best oven, so cakes baked in any other one can never cook at all.', '“Should other kitchens stop baking?” An\'s oven isn\'t better. This cake just needs one kind.']],
  gaps: [
    ['Isn\'t a crate with an oven really heavy?', 'Heavier, yes. So it\'s stacked in layers, and unchanged layers are reused, not remade.', 'Pick “Send container” and press “Edit one line”.'],
    ['Is each crate a whole separate kitchen?', 'Nearly. Crates still share the building\'s power and water, so it\'s lighter than a new kitchen.'],
    ['Can I toss the house keys in the crate too?', 'Don\'t. Whoever gets the crate can open it. Hand keys over separately, only when needed.'],
  ],
  when: ['One app runs on a laptop, a CI machine and a server', 'Each app needs a different Node or Python version', 'You want to add machines fast when busy'],
  cost: ['Images bloat if you don\'t clear out extras', 'You must patch the OS parts inside the image', 'Shares the host kernel, weaker isolation than a VM'],
  numbers: [['Each Dockerfile command is', '1 layer'], ['When a layer changes, rebuild', 'it and every layer above'], ['With no tag, Docker assumes', 'latest']],
  say: 'I pack the app with the exact Node version and system libraries into an image. The server runs the very image CI tested, so no more “works on my machine” but not on the server.',
  deep: [
    ['How is a container different from a virtual machine?', 'Containers share the host\'s OS kernel, so they\'re light. A virtual machine boots a whole OS of its own, heavier but better isolated.'],
    ['Why copy package.json first and code after?', 'When a layer changes, all after it rebuild. Code changes all day, the library list rarely. Put code last and the library layer gets reused.'],
    ['How do you make an image smaller?', 'Multi-stage build: the first stage builds, the last copies only the result. Compilers and tools don\'t end up in the image you ship.'],
  ],
  quiz: [
    { q: 'It runs on An\'s laptop, but the server lacks a system library. Root fix?', a: ['Install that library on the server', 'Pack app and libraries in one image', 'Ask An to resend the latest code'], ok: 1, why: 'Install by hand and something else is missing next time. An image carries all the app needs.' },
    { q: 'A one-line code change rebuilds the image with a 6-minute library install. What do you change?', a: ['Copy the library list and install before code', 'Copy all the code first, then install libraries', 'Retag the image from v42 to latest, to be quick'], ok: 0, why: 'With code last, an edit only rebuilds the last layer. The library layer before it is reused.' },
    { q: 'You must run strangers\' code, isolated even if the OS kernel has a hole. Is a container usually enough?', a: ['Yes, each has its own kernel', 'Yes, if each gets its own image', 'No, because they share one kernel'], ok: 2, why: 'Containers on one machine share a kernel. For thicker walls, use a virtual machine.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [-.75, 1.95, 4.65], ZF = 1.75, ST = [-4.05, -.2];
    k.platform(12, 5.9, '#eadcc4', Y);
    // Ba máy: laptop của An, máy CI, server. Bảng phía trước ghi máy đó đang cài gì
    const desk = k.group(k.build([[G.box(1.7, .1, 1.1, .04), C.wood, 0, .7, .1], ...[[-.72, -.3], [.72, -.3], [-.72, .5], [.72, .5]].map(([x, z]) => [G.box(.1, .66, .1, .02), C.woodDark, x, .35, z])])), lap = k.laptop(), an = k.person(C.mint); desk.add(lap, an); lap.position.set(0, .75, .1); lap.scale.setScalar(.95); an.position.set(-1.1, 0, .25); an.rotation.y = .7;
    const ms = [desk, makeNode(k, { k: 'ci' }), makeNode(k, { k: 'server' })]; ms.forEach((m, i) => m.position.set(X[i], Y, -.9));
    const has = X.map(x => { const s = k.sign('', 1.5, .4, { size: .24 }); s.position.set(x, .42, .55); s.rotation.x = -.45; return s; });
    const NAME = ['An\'s machine', 'CI machine', 'Server'], NODE = [22, 22, 18], msL = ms.map((m, i) => k.explain(m, NAME[i], ['An writes the app here, with Node 22 installed.', 'where tests run, also with Node 22.', 'set up last year, still on Node 18. Nobody noticed.'][i], { y: [1.75, 2, 2.15][i] }));
    // Chồng lớp bên trái: dưới là thứ ít đổi, trên cùng là code
    const LAY = [['OS', C.steel], ['Node 22', C.sky], ['Libraries', C.wood], ['Code', C.yellow]], lay = LAY.map(([t, c]) => { const m = k.mesh(G.box(2.3, .4, 1.5, .06), c), s = k.sign(t, 2, .32, { bg: 'none', size: .23 }); s.position.set(0, 0, .77); m.add(s); m.userData.s = s; k.tap(m, () => k.note(`${t}: ${['bottom of the crate, hardly changes.', 'the exact version the app needs, not relying on the machine below.', 'bought-in stuff, changes now and then.', 'what you edit daily, so it goes on top.'][LAY.findIndex(l => l[0] === t)]}`)); return m; });
    const spot = k.group(); spot.position.set(ST[0], Y, ST[1]); const stL = k.explain(spot, 'Code', () => box ? 'container image: the app and all it needs, stacked in layers.' : 'just the recipe. Which Node runs it is up to the other machine.', { y: 2.3 });
    const imgs = X.map(() => { const g = makeNode(k, { k: 'image' }); g.visible = false; return g; }), notes = X.map(() => { const m = k.mesh(G.box(.8, .16, .6, .04), C.yellow); m.visible = false; return m; });
    const good = X.map(() => k.cake(C.pink)), flat = k.cake(C.pink), sad = k.group(flat); flat.scale.set(1.15, .32, 1.15);

    let box = false, first = true;
    const reset = () => {
      lay.forEach((m, i) => { m.visible = box || i === 3; m.position.set(ST[0], Y + (box ? .24 + i * .44 : .24), ST[1]); m.rotation.set(0, 0, 0); m.material.color.set(LAY[i][1]); m.material.emissive.set('#000'); m.userData.s.set(LAY[i][0]); });
      stL.text(box ? '4-layer crate' : 'Code').cls(''); stL.y = box ? 2.35 : 1.05; stL.k = '';
      ms.forEach((m, i) => { k.state(m, null); m.position.x = X[i]; msL[i].text(NAME[i]).cls(''); has[i].set('has Node ' + NODE[i], C.white, C.navy).position.set(X[i], .42, .55); }); [...imgs, ...notes, ...good, sad].forEach(o => { o.visible = false; });
      k.stat('ok', '–'); k.stat('node', '–'); k.stat('lay', '–');
    };
    const send = async () => {
      const list = box ? imgs : notes; list.forEach((o, i) => { o.position.set(ST[0], Y + (box ? 1.2 : .5), ST[1] + .3); if (box) k.pop(o, 0, .62); o.visible = true; k.hop(o, { x: X[i], y: Y + (box ? 0 : .1), z: ZF }, 1.6, 850, i * 260); }); await k.wait(1500);
      let ok = 0;
      for (let i = 0; i < 3; i++) {
        const fine = box || NODE[i] === 22, c = fine ? good[i] : sad; if (box) has[i].set('boxed: Node 22', C.blue, '#ffffff').position.set(X[i], .36, 2.72); c.position.set(X[i], Y + (box ? .73 : .2), ZF); c.visible = true; k.pop(c, 0, fine ? .85 : 1);
        if (fine) { k.stat('ok', ++ok + '/3', 'good'); msL[i].text('Runs well').cls('good'); k.puff([X[i], 1.4, ZF], { n: 8, color: [C.mint, C.yellow] }); }
        else { k.state(ms[i], 'hot'); k.shake(ms[i]); has[i].set('has Node 18', C.red, '#ffffff'); msL[i].text('Won\'t run').cls('hot'); k.stat('ok', ok + '/3', 'bad'); k.puff([X[i], 1.2, ZF], { n: 12, color: C.red }); }
        if (i === 2) k.stat('node', box ? '22, boxed' : '18', box ? 'good' : 'bad'); await k.wait(520);
      }
    };
    const run = () => k.run(async () => {
      reset();
      if (!box) { k.note('Send only the recipe. Each machine bakes with its own oven.'); await send(); k.note('The app needs Node 22, the server only has 18. Same code, broken there.', 'bad'); return; }
      k.note('Stack OS, Node, libraries and code into one crate.'); lay.forEach(m => { m.visible = false; }); for (let i = 0; i < 4; i++) { const y = lay[i].position.y; lay[i].position.y = y + 1.2; lay[i].visible = true; await k.move(lay[i], { y }, 260); } k.stat('lay', '4/4'); first = false;
      await send(); k.note('Three machines open the same crate and run the same Node 22. Whatever they have installed is fine.', 'good');
    });
    const edit = () => k.run(async () => {
      reset(); const m = lay[3], y = m.position.y;
      if (!box) { k.note('Fix the code and resend. But the fault isn\'t in the code.'); await k.hop(m, { y }, .6, 500); await send(); k.note('Edit all you like, the server still has Node 18. Try “Send container”.', 'bad'); return; }
      if (first) { k.note('No crate packed yet. Press “Run on 3 machines” first.'); return; }
      k.note('Change one line of code: only the top layer is redone.'); await k.move(m, { y: y + 1.1, rz: .12 }, 450); m.material.color.set(C.orange); m.userData.s.set('New code'); k.puff([ST[0], y + 1.2, ST[1]], { n: 10, color: C.orange }); await k.wait(300); await k.move(m, { y, rz: 0 }, 400);
      for (let i = 0; i < 3; i++) { lay[i].userData.s.set(LAY[i][0] + ': reused'); lay[i].material.emissive.set(C.mint); lay[i].material.emissiveIntensity = .28; await k.wait(180); } k.stat('lay', '1/4', 'good'); await k.wait(500);
      await send(); k.note('The three lower layers are reused as is. That\'s why what changes often goes on top.', 'good');
    });
    reset();

    return {
      fit: { center: [-.1, 1, .15], box: [11.6, 2.6, 5.2], az: .1, pol: 1.02, tall: { box: [11.6, 2.4, 5.2], az: 0, pol: .88 } },
      stats: [['ok', 'Machines OK'], ['node', 'Node on server'], ['lay', 'Layers redone']],
      controls: [
        { type: 'seg', id: 'mode', label: 'What to send', options: [['code', 'Send code only'], ['box', 'Send container']], value: 'code' },
        { type: 'btn', id: 'go', label: 'Run on 3 machines', main: true },
        { type: 'btn', id: 'edit', label: 'Edit one line' },
      ],
      hello: 'Same recipe, sent to three machines. Press “Run on 3 machines” to see whose cake sinks.',
      on(id, v) { if (id === 'go') return run(); if (id === 'edit') return edit(); box = v === 'box'; k.run(async () => reset()); k.note(box ? 'Pack the app with all it needs into one crate.' : 'Send only the code, and use whatever Node the other machine has.'); },
    };
  },
};
