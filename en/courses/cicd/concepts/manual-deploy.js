// Bưng tay từng file từ laptop sang server. Màn hình app ghép từ 4 mảnh, thiếu file nào là thiếu mảnh đó.
import { makeNode } from '../world/models.js';

export default {
  real: 'Carrying cakes to the counter',
  map: [['Cakes in the home kitchen', 'Code on your laptop'], ['Carry each tray to the shop', 'Copy files to the server'], ['Forget one tray', 'Missing file, broken app'], ['Customers at the counter', 'Real users (production)']],
  plain: 'Cakes baked at home can\'t be bought yet. Someone has to carry every tray to the counter. Carry them by hand every day and one day you\'ll forget a tray or put it in the wrong spot, and customers will see it first.',
  kid: ['If you\'re more careful you won\'t forget, right?',
    ['Care helps, but carry trays a hundred times and one day something gets left behind.', '“I forget my water bottle too!”'],
    ['No, repeat a manual deploy often enough and human error still reaches production.', '“Where is dee-ploy?” True, but Na can\'t picture it yet. Tell the story about carrying cake trays.'],
    ['Yes, once your hands know the job, you can carry trays forever and never miss one.', '“So why does Mom still forget her keys?” Even practiced hands slip, mostly in a rush.']],
  gaps: [
    ['How do you find out you forgot a tray?', 'Usually a customer tells you. Nobody counts the trays, so you only know when someone asks why that spot is empty.', 'Pick “Miss 1 file” and press “Copy to server”.'],
    ['How is the wrong spot different from forgetting?', 'It\'s harder to see. The counter is open and looks full, until a customer asks for that exact cake.', 'Pick “Wrong folder” and press “Copy to server”.'],
    ['So is carrying by hand always bad?', 'No. In a new shop that carries trays once in a while, hands are fastest. You need a machine when it\'s every day.'],
  ],
  when: ['A brand-new app a few people are trying', 'You release only once a month', 'You want to show someone an idea today'],
  cost: ['Forget or mix up one step and customers see it', 'It\'s hard to know which version the server has', 'Only people who remember the steps can release'],
  numbers: [['One copy by hand', '~40 minutes'], ['Finding the missing file', '~3 hours'], ['People who know how', '1']],
  say: 'With only a few customers, I copied files to the server by hand because it was quick. Once we released every week I wrote a script, since sooner or later you skip a step and nobody else can fill in.',
  deep: [
    ['What if a customer visits halfway through the copy?', 'They get an app that\'s half new, half old. The fix: copy the new version into its own folder, and switch the app to that folder in one go once it\'s all there.'],
    ['How do you know which version the server is running?', 'By hand you have to compare file by file. Later each version gets its own number, from the Git commit or the build version, so you can just ask the server.'],
    ['What does DORA advise about releasing?', 'Automate it. Deploy the same way everywhere, use the same package, keep config outside it, and keep the scripts in version control.'],
  ],
  quiz: [
    { q: 'You copied 12 files to the server. The home page opens, but checkout fails for customers. What do you suspect first?', a: ['The customer\'s weak signal, just wait a bit', 'A file that\'s missing or in the wrong folder', 'A dead server, so you need to rent another'], ok: 1, why: 'The home page opens, so the server is alive. When you copy by hand, a missing or misplaced file is the most common slip.' },
    { q: 'The shop releases 3 times a week, all by hand, and it broke twice last week. What should they do first?', a: ['Write the steps into one script', 'Release less often, once a month', 'Remind each other to focus more'], ok: 0, why: 'Give repeat work to a machine. Releasing less often only makes each release bigger and harder to untangle.' },
    { q: 'When is copying to the server by hand a sensible choice?', a: ['An app with 10,000 customers and daily releases', 'A team of 5 where everyone needs to release', 'A demo for 3 friends to look at this weekend'], ok: 2, why: 'Few users, rare releases and no harm if it breaks: copying by hand is enough. Don\'t build machinery too early.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, N = 4, F = [['Menu', C.pink], ['Cake photos', C.yellow], ['Cart', C.sky], ['Checkout', C.purple]];
    k.platform(11.6, 6, '#f1e2c8', Y);
    // Bàn của bạn, server, kệ 4 ngăn trên server, một thư mục khác
    const desk = k.build([[G.box(3.2, .1, 1.2, .04), C.wood, 0, .7, 0], ...[[-1.45, -.45], [1.45, -.45], [-1.45, .45], [1.45, .45]].map(([x, z]) => [G.box(.12, .66, .12, .02), C.woodDark, x, .35, z])]); desk.position.set(-3.95, Y, -1.5);
    const lap = k.laptop(); lap.position.set(-4.85, Y + .75, -1.5); k.tap(lap, () => k.note('Laptop: the original lives here. An app that runs fine on this machine isn\'t yet one customers can use.'));
    const you = k.person(C.orange);
    const sv = makeNode(k, { k: 'server' }); sv.position.set(.3, Y, -1.75);
    const rack = k.build([[G.box(2.7, .3, .6, .05), C.navy, 0, .15, 0], [G.box(2.7, .5, .06, .02), C.steel, 0, .5, -.27], ...[-1.32, -.66, 0, .66, 1.32].map(x => [G.box(.05, .5, .5, .02), C.steel, x, .5, 0])]); rack.position.set(.3, Y, .15);
    const other = k.build([[G.box(1, .08, .7, .03), C.gray, 0, .04, 0], [G.box(1, .34, .06, .02), C.steel, 0, .2, -.32], [G.box(1, .2, .06, .02), C.steel, 0, .13, .32], [G.box(.06, .3, .7, .02), C.steel, -.47, .18, 0], [G.box(.06, .3, .7, .02), C.steel, .47, .18, 0]]); other.position.set(-.75, Y, 2);
    // Màn hình app: 4 mảnh, mỗi mảnh cần đúng một file
    const board = k.build([[G.box(3, 2.5, .16, .1), C.dark, 0, 1.75, 0], [G.box(.16, .6, .16, .04), C.steel, -.9, .3, 0], [G.box(.16, .6, .16, .04), C.steel, .9, .3, 0], [G.box(2.2, .08, .7, .03), C.steel, 0, .04, 0]]); board.position.set(4.05, Y, -1.75);
    const tile = F.map(([n, c], i) => { const g = k.group(k.mesh(G.box(1.32, 1.06, .06, .05), c), k.sign(n, 1.24, .42, { bg: 'none', size: .23 })); g.children[1].position.z = .04; g.position.set(4.05 + (i % 2 ? .7 : -.7), Y + (i < 2 ? 2.32 : 1.2), -1.64); return g; });
    const blank = k.sign('Blank page', 2.76, 2.24, { bg: '#ffffff', fg: C.red, size: .36 }); blank.position.set(4.05, Y + 1.76, -1.56);
    const files = F.map(([n, c]) => { const f = k.build([[G.box(.46, .56, .09, .03), c, 0, .28, 0], [G.box(.34, .4, .02, .01), '#fffdf7', 0, .28, .045], [G.box(.24, .04, .02, .005), C.steel, 0, .38, .055], [G.box(.24, .04, .02, .005), C.steel, 0, .28, .055]]); k.tap(f, () => k.note(`File “${n}”: without it, the “${n}” piece is missing from the app.`)); return f; });
    const guests = k.crowd(5), BODY = [C.yellow, C.pink, C.sky, C.orange, C.white], gx = i => 2.75 + i * .62, gz = i => .75 + (i % 2) * .55;
    k.explain(you, 'You', 'have to remember every step. Sleepy or interrupted, you can easily miss one.', { y: 1.45 });
    k.explain(sv, 'Server', 'the machine that runs the app for real customers. It only has what you copy onto it.', { y: 2.15 });
    k.explain(board, 'What customers see', 'each piece needs exactly one file. No file, no piece.', { y: 3.2 });
    const guestL = k.explain([4, Y - .15, 2.35], 'Customers', 'nobody tries it before them, so they see the bug first.', { y: 0 });
    const otherL = k.explain(other, 'Other folder', 'the app can\'t find a file in here. It\'s as if you never copied it.', { y: -.1, z: .75 });

    let mode = 'quen', last = 'none', step = 0;
    const BAD = () => ({ quen: 2, nham: 3 })[mode] ?? -1, HOME = [-3.3, -.25], AT = [-1.6, .25];
    const place = (i, w) => { const f = files[i]; f.rotation.set(0, 0, 0); f.scale.setScalar(1); if (w === 'desk') f.position.set(-3.95 + i * .5, Y + .75, -1.3); else if (w === 'slot') f.position.set(-.69 + i * .66, Y + .3, .15); else f.position.set(-.75, Y + .12, 2); };
    const stand = ([x, z], ry) => { you.position.set(x, Y, z); you.rotation.y = ry; };
    const show = (i, on) => { tile[i].visible = on; }, paint = (list, c) => { for (let i = 0; i < 5; i++) guests.color(i, list.includes(i) && c || BODY[i]); };
    const tick = () => { step++; k.stat('step', step + '/5', mode === 'ok' ? '' : 'warn'); k.stat('time', `~${step * 8} minutes`); };
    const reset = () => { last = 'none'; step = 0; F.forEach((_, i) => { place(i, 'desk'); show(i, false); }); blank.visible = false; stand(HOME, -.3); for (let i = 0; i < 5; i++) guests.set(i, gx(i), gz(i), Math.PI, .9, Y); paint([]); k.state(sv, null); k.state(rack, null); guestL.text('Customers').cls(''); otherL.show(mode === 'nham'); k.stat('step', '0/5'); k.stat('time', '–'); k.stat('hurt', '–'); };
    const walk = ([x, z], ms, f) => { const a = you.position.x, b = you.position.z; you.rotation.y = Math.atan2(x - a, z - b); return k.tween(ms, t => { const X = a + (x - a) * t, Z = b + (z - b) * t; you.position.set(X, Y + Math.abs(Math.sin(t * Math.PI * 3)) * .07, Z); if (f) f.position.set(X + .36, Y + .34, Z + .1); }); };
    const bring = async (i, to = 'slot') => { const f = files[i]; await k.hop(f, { x: HOME[0] + .36, y: Y + .34, z: HOME[1] + .1 }, .35, 220); await walk(AT, 420, f); const p = to === 'slot' ? { x: -.69 + i * .66, y: Y + .3, z: .15 } : { x: -.75, y: Y + .12, z: 2 }; await k.hop(f, p, .7, 380); };
    const copy = () => k.run(async () => {
      reset(); k.note('You carry files from the laptop to the server, one at a time.');
      for (let i = 0; i < N; i++) {
        if (i === BAD() && mode === 'quen') { k.shake(you, 700, .04); k.note('The phone rings. After the call, you think you already copied “Cart”.'); await k.wait(1300); continue; }
        await bring(i, i === BAD() ? 'other' : 'slot'); tick(); if (i !== BAD()) { show(i, true); k.pop(tile[i]); } else k.note('A hasty drag and drop, and “Checkout” lands in another folder.');
        if (i < N - 1) await walk(HOME, 260);
      }
      await k.wait(400); k.note('Last step: restart the app, then let customers in.'); k.shake(sv, 600, .04); tick(); await k.wait(900); last = mode;
      if (mode === 'ok') { for (let i = 0; i < 5; i++) guests.color(i, C.mint); k.puff([4.05, 3.3, -1.3], { n: 20, color: [C.mint, C.yellow, C.pink] }); guestL.text('Cake ordered').cls('good'); k.stat('hurt', '0/5', 'good'); k.note('It works! It took ~40 minutes, and next time you have to remember all 5 steps again.', 'good'); return; }
      if (mode === 'quen') { blank.visible = true; k.state(sv, 'hot'); paint([0, 1, 2, 3, 4], C.red); k.shake(board); k.puff([4, 1.6, 1], { color: C.red, n: 14 }); guestL.text('It won\'t open!').cls('hot'); k.stat('hurt', '5/5', 'bad'); k.note('One missing file and the whole app is blank. A customer is the one who tells you. Press “Check again”.', 'bad'); return; }
      paint([1, 3], C.red); k.puff([4, 1.6, 1], { color: C.red, n: 8 }); guestL.text('Can\'t pay').cls('hot'); k.stat('hurt', '2/5', 'bad'); k.note('The page still opens, so you relax. Customers only hit the bug when they pay. Press “Check again”.', 'bad');
    });
    const check = () => {
      if (last === 'none') return k.note('Nothing to check until you\'ve copied. Press “Copy to server” first.');
      if (last === 'ok' || last === 'fixed') return k.note('All 4 files, all in place. But next time you have to check from scratch again.', 'good');
      k.run(async () => {
        const b = BAD(); files.forEach((_, i) => place(i, i !== b ? 'slot' : mode === 'quen' ? 'desk' : 'other')); stand(AT, 1.57); k.note('Open the laptop and compare each file with the server…');
        for (let i = 0; i < N; i++) { if (i === b) continue; k.shake(files[i], 380, .05); await k.wait(420); }
        k.note(mode === 'quen' ? 'Found it: “Cart” is still on the laptop.' : 'Found it: “Checkout” is in the wrong folder.');
        if (mode === 'quen') { await walk(HOME, 420); await bring(b); } else { await k.wait(500); await k.hop(files[b], { x: -.69 + b * .66, y: Y + .3, z: .15 }, 1.1, 600); }
        blank.visible = false; show(b, true); k.pop(tile[b]); k.state(sv, null); for (let i = 0; i < 5; i++) guests.color(i, C.mint); guestL.text('Cake ordered').cls('good'); last = 'fixed'; k.stat('time', '~3 hours', 'bad'); k.note('Fixed, but it took ~3 hours of checking. By hand, another day you\'ll miss something else.', 'good');
      });
    };
    reset();

    return {
      fit: { center: [0, 1.2, .25], box: [10.8, 3.5, 5.2], az: .1, pol: 1.02, tall: { center: [0, 1, .6], box: [10.7, 3, 4.8], az: 0, pol: .95 } },
      stats: [['step', 'Manual steps'], ['time', 'Time taken'], ['hurt', 'Customers hit']],
      controls: [
        { type: 'seg', id: 'mode', options: [['ok', 'All there'], ['quen', 'Miss 1 file'], ['nham', 'Wrong folder']], value: 'quen' },
        { type: 'btn', id: 'go', label: 'Copy to server', main: true },
        { type: 'btn', id: 'check', label: 'Check again' },
      ],
      hello: 'It\'s late and you\'re a bit sleepy. Press “Copy to server” to see what customers get.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ ok: 'You\'re sharp today and remember everything.', quen: 'There are 4 files to copy. What if you miss one?', nham: 'The file reaches the server, but in the wrong folder.' }[v]); } if (id === 'go') copy(); if (id === 'check') check(); },
    };
  },
};
