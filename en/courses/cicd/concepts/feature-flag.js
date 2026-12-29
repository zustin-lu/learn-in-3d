// Phòng ăn 20 khách và 2 nhân viên: món mới nằm sẵn trên bàn dưới nắp, công tắc quyết định mở nắp cho ai.
import { makeNode } from '../world/models.js';
const N = 20, S = 2, LV = { off: 0, staff: 2, ten: 4, all: 22 };

export default {
  real: 'A new dish with a lid',
  map: [['Bring it to the table, lid on', 'Deploy the code, flag off'], ['Lift the lid table by table', 'Release: turn it on group by group'], ['Put the lid back', 'Turn the flag off (kill switch)'], ['Old lids nobody clears', 'Forgotten flags']],
  plain: 'A new dish not finished yet can wait on the table with its lid on. When it\'s done, open it for staff first, then a few customers, then everyone. If something\'s off, cover it right away.',
  kid: ['Why bring it out early if nobody can eat it yet?',
    ['With it already there, lift the lid to offer it, and put it back to stop, instantly.', '“Lifting a lid is faster than carrying a tray!”'],
    ['To separate deploy from release, toggling by flag with no new release.', '“What\'s a flog?” True, but Na is lost. Tell about the lid you lift off and put back on.'],
    ['Because food left under a lid keeps cooking by itself and tastes much better later.', '“Can the lid cook?” No. The lid only hides it. Someone still has to finish the dish.']],
  gaps: [
    ['What if you lift the lid and find it too salty?', 'Cover it again, done in seconds. No need to clear the table and bring out another tray.', 'Pick “With lid”, then press “Serve it”.'],
    ['Who gets to lift the lid first?', 'Shop staff first, then a few customers, then everyone. Stop wherever trouble shows up.', 'Pick “With lid”, press “Serve it”, then press “Flip the switch” a few times.'],
    ['Once the dish is good, why keep the lid around?', 'Get rid of it. Pile up old lids and nobody remembers which is whose, and mix-ups happen.', 'Pick “With lid”, then press “6 months later”.'],
  ],
  when: ['A feature takes weeks but you still want to merge daily', 'You want to open it up group by group', 'You need to turn one part off fast, without a release'],
  cost: ['The code must work both switched on and off', 'Old flags must be removed or they pile up', 'Flipping a flag changes production, so log it'],
  numbers: [['Release flag', 'a few days to weeks'], ['Experiment flag', 'a few hours to weeks'], ['Customer permission flag', 'can be years'], ['Turning off in trouble', '~a few seconds']],
  say: 'I separate deploy from release: code merges into main daily but sits behind an off flag. Then I turn it on for staff, 10%, everyone, and switch off on bugs. Each release flag gets a removal task and expiry date at creation.',
  deep: [
    ['What kinds of flags are there?', 'Per Pete Hodgson: release (hide unfinished work), experiment (A/B tests), ops (a circuit breaker to shut off fast), permissioning (open by rights, like paying customers). Remove the first two early.'],
    ['How do you stop old flags piling up?', 'Create the removal task with the flag, set an expiry, write a test that goes red when overdue (a time bomb), and cap how many flags can be open.'],
    ['How is it different from canary?', 'Canary splits customers by which version a machine runs, so turning it off pulls the whole version. A flag splits within one version and turns off just one feature. They\'re often used together.'],
  ],
  quiz: [
    { q: 'A loyalty card takes six weeks. How do you merge it without a mess at the end?', a: ['Merge daily, hidden behind an off flag', 'Keep a branch and merge once in six weeks', 'Merge daily, with an “experimental” comment'], ok: 0, why: 'Small daily merges rarely clash, and an off flag keeps customers from seeing half-built work.' },
    { q: 'You turn a new feature on for 10% and order errors spike. Fastest move?', a: ['Fix the code and wait for the whole pipeline', 'Turn it on for 100% to get more data', 'Turn the flag off, then find the bug'], ok: 2, why: 'Off, and customers stop seeing it in seconds, no release needed. Then hunt the bug in peace.' },
    { q: 'There are 200 flags, many on for everyone since last year. What\'s the risk?', a: ['Nothing, fully on is like not there', 'Someone flips an old one and old code wakes', 'The app won\'t start with over 100 flags'], ok: 1, why: 'The old code path is still there, untested. Once a feature is stable, remove the flag and the old code.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, T = N + S, CC = [C.yellow, C.sky, C.mint, C.orange, C.purple];
    k.platform(11, 7, '#ead9c0', .14);
    // Bàn 0, 1 là của nhân viên (đội mũ), còn lại là khách. Mỗi bàn một món, một nắp.
    const at = i => i < S ? [-1.55, -1.75 + i * 2.1] : [-.25 + ((i - S) % 5) * 1.12, -2.3 + ((i - S) / 5 | 0) * 1.42];
    k.build([[G.box(1.3, .05, 5.2, .05), '#dbe7ea', -1.55, Y + .025, -.35]]);
    const table = k.many([[G.box(.82, .06, .62, .03), C.wood, 0, .45, 0], ...[-.33, .33].flatMap(x => [-.23, .23].map(z => [G.box(.06, .43, .06, .01), C.woodDark, x, .22, z]))], T), dish = k.many([[G.cyl(.26, .26, .03, 20), C.white, 0, .015, 0], [G.cyl(.18, .18, .17, 20), '#ffe1c2', 0, .11, 0], [G.cyl(.19, .19, .06, 20), C.orange, 0, .2, 0], [G.sph(.05, 8), C.red, 0, .25, 0]], T), lid = k.many([[G.dome(.29, 20), '#a9b8b2', 0, 0, 0], [G.cyl(.31, .31, .03, 24), C.steel, 0, .01, 0], [G.sph(.05, 10), C.yellow, 0, .32, 0]], T);
    const folk = k.crowd(T); for (let i = 0; i < T; i++) { const [x, z] = at(i); table.set(i, x, Y, z); folk.set(i, x, z - .6, 0, .9, Y); }
    // Ba công tắc trên bảng: nhân viên, 10% khách, tất cả
    const knobs = [1.18, .82, .46].map(y => { const a = k.mesh(G.cap(.135, .28), C.steel), b = k.mesh(G.sph(.14, 14), '#ffffff'); a.rotation.z = Math.PI / 2; a.position.set(.28, y, .22); b.position.set(.13, y, .28); return [a, b]; }), panel = k.group(makeNode(k, { k: 'flag' }), ...knobs.flat()); panel.scale.setScalar(1.25); panel.position.set(-3.95, Y, -1.5); panel.rotation.y = .25;
    const knob = v => knobs.forEach(([a, b], i) => { const on = LV[v] >= [2, 4, 22][i]; a.material.color.set(on ? C.mint : C.steel); b.position.x = on ? .43 : .13; a.visible = b.visible = covered; });
    const pL = k.explain(panel, 'Switch', 'staff, 10% of customers, everyone. Flip and it changes at once, no new release.', { y: 1.9 });
    const cart = k.group(k.build([[G.box(1.3, .08, .8, .03), C.wood, 0, .62, 0], [G.box(1.3, .06, .8, .03), C.wood, 0, .28, 0], ...[-.55, .55].flatMap(x => [-.32, .32].map(z => [G.box(.06, .6, .06, .01), C.steel, x, .34, z]))]), (() => { const d = k.cake(C.orange); d.scale.setScalar(.7); d.position.y = .66; return d; })()), HOME = [-4.05, 1.75]; cart.position.set(HOME[0], Y, HOME[1]);
    const cartL = k.explain(cart, 'New dish', 'a loyalty card, six weeks of work. Only half done today.', { y: 1.45 });
    const staffL = k.explain([-1.55, 1.62, -2.25], 'Staff', 'people in the shop, the first to see the new dish.', { y: 0 }), guestL = k.explain([2, 1.62, -2.8], '20 customers', 'each table is one customer, 5% of all customers.', { y: 0 });
    // Đống công tắc bị bỏ quên
    const junk = k.many([[G.box(.42, .16, .3, .04), C.white, 0, .08, 0], [G.cyl(.03, .03, .26, 8), C.steel, .06, .27, 0, { rz: -.5 }], [G.sph(.07, 10), C.red, .13, .4, 0]], 24), JUNK = i => [-4.75 + (i % 4) * .5, Y + (i / 12 | 0) * .2, -.35 + ((i / 4 | 0) % 3) * .38];

    let covered = false, live = false, level = 'off', bug = false; const up = new Array(T).fill(0), want = new Array(T).fill(0);
    const seen = () => { let n = 0; for (let i = S; i < T; i++) n += live && (!covered || want[i]) ? 1 : 0; k.stat('see', n + '/20', n && !covered ? 'bad' : ''); return n; };
    const place = i => { const [x, z] = at(i); if (live) dish.set(i, x, Y + .49, z, 1); else dish.hide(i); if (live && covered) { const u = up[i]; lid.set(i, x + u * .42, Y + .5 + u * .42, z - u * .12, 1 - u * .3); } else lid.hide(i); };
    const mood = (i, bad) => folk.color(i, bad ? C.red : i < S ? C.navy : CC[i % 5]);
    const setLevel = async (v, ms = 420) => { level = v; knob(v); const from = up.slice(); for (let i = 0; i < T; i++) want[i] = i < LV[v] ? 1 : 0; seen(); pL.text({ off: 'Switch: off', staff: 'Open to staff', ten: 'Open to 10%', all: 'Open to everyone' }[v]).cls(v === 'off' ? '' : 'yel'); await k.tween(ms, t => { for (let i = 0; i < T; i++) { up[i] = from[i] + (want[i] - from[i]) * t; place(i); } }, k.ease.out); };
    const reset = () => {
      live = false; bug = false; level = 'off'; up.fill(0); want.fill(0); for (let i = 0; i < T; i++) { place(i); mood(i); } cart.position.set(HOME[0], Y, HOME[1]); cart.rotation.y = 0; cart.children[1].visible = true;
      k.state(panel, covered ? null : 'ghost'); knob('off'); pL.text(covered ? 'Switch: off' : 'No switch yet').cls(covered ? '' : 'off'); staffL.text('Staff'); guestL.text('20 customers').cls(''); for (let i = 0; i < 24; i++) junk.hide(i); cartL.show(true); k.stat('see', '0/20'); k.stat('kill', '–'); k.stat('old', covered ? 1 : 0);
    };
    const serve = async () => { cart.children[1].visible = false; live = true; const [sx, sz] = HOME, order = [...Array(T).keys()]; await Promise.all(order.map(i => { const [x, z] = at(i); return k.tween(420, t => { const y = Y + .55 + Math.sin(t * Math.PI) * 1.3, X = sx + (x - sx) * t, Z = sz + (z - sz) * t; dish.set(i, X, y - t * .06, Z, 1); if (covered) lid.set(i, X, y - t * .06, Z, 1); }, k.ease.io, i * 28); })); order.forEach(place); seen(); };
    const run = () => k.run(async () => {
      reset(); await k.wait(200);
      if (!covered) {
        k.note('Serve it to be on time, though it\'s only half done.'); await serve(); await k.wait(300); for (let i = S; i < T; i++) mood(i, true); guestL.text('Is it broken?').cls('hot'); k.note('All 20 customers see the half-done dish. Taking it back means waiting for a new release.', 'bad');
        for (let m = 10; m <= 30; m += 10) { await k.wait(650); k.stat('kill', m + ' min', 'bad'); } live = false; for (let i = 0; i < T; i++) { place(i); mood(i); } seen(); guestL.text('20 customers').cls(''); cart.children[1].visible = true;
        k.note('Once served, everyone sees it, and pulling it takes ~30 minutes. Shipping code and showing it are stuck together.', 'bad'); return;
      }
      k.note('The dish is on the table, still lidded. The code is in production, customers see nothing.'); await serve(); await k.wait(1300);
      k.note('It\'s finished. Open to staff first, then 10% of customers.'); await setLevel('staff'); await k.wait(800); await setLevel('ten'); await k.wait(700);
      bug = true; mood(S, true); mood(S + 1, true); const [x, z] = at(S); k.puff([x + .5, 1.3, z], { n: 12, color: C.red }); guestL.text('2 customers: wrong points!').cls('hot'); k.note('Two customers hit a bug. Flip the switch off!', 'bad'); await k.wait(1100);
      await setLevel('off', 260); mood(S); mood(S + 1); guestL.text('20 customers').cls('good'); k.stat('kill', '~a few seconds', 'good'); k.note('Lid back on in seconds, no new release. Once fixed, open it group by group again.', 'good');
    });
    const turn = () => {
      if (!covered) return k.note('There\'s no switch to flip yet. Pick “With lid” first.');
      if (!live) return k.note('The dish isn\'t on the table yet. Press “Serve it” first.');
      const v = { off: 'staff', staff: 'ten', ten: 'all', all: 'off' }[level]; k.run(async () => { for (let i = 0; i < T; i++) mood(i); guestL.text('20 customers').cls(''); await setLevel(v); k.note({ off: 'Off: the dish stays on the table, nobody sees it.', staff: 'Only staff see it. Customers have no idea.', ten: 'Open to 2 of 20 customers. Watch them do fine before opening more.', all: 'Everyone can use it. Once it runs well, remove this switch.' }[v], v === 'all' ? 'good' : ''); });
    };
    const later = () => k.run(async () => {
      if (!covered) { k.note('No switches used yet, so nothing to clean up. Pick “With lid” first.'); return; }
      reset(); cartL.show(false); k.note('Half a year, one new switch per feature. The features are done, nobody removed them.');
      for (let i = 0; i < 24; i++) { const [x, y, z] = JUNK(i); k.tween(260, t => junk.set(i, x, y + (1 - t) * 1.6, z, 1, i * 1.3), k.ease.in); k.stat('old', i + 2, i > 10 ? 'bad' : 'warn'); await k.wait(95); }
      k.state(panel, 'hot'); pL.text('Whose is which?').cls('hot'); k.note('Nobody\'s sure what flipping an old one does. When you make a switch, note its removal date.', 'bad');
    });
    reset();

    return {
      fit: { center: [-.1, .8, -.1], box: [10, 2.2, 6], az: 0, pol: .82, tall: { box: [9.9, 2.2, 6.2], az: 0, pol: .66 } },
      stats: [['see', 'Customers see'], ['kill', 'Time to pull'], ['old', 'Switches']],
      controls: [
        { type: 'seg', id: 'mode', label: 'How to serve', options: [['no', 'No lid'], ['yes', 'With lid']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Serve it', main: true },
        { type: 'btn', id: 'turn', label: 'Flip the switch' },
        { type: 'btn', id: 'later', label: '6 months later' },
      ],
      hello: 'The new dish is half done. Press “Serve it” and see what customers get.',
      on(id, v) { if (id === 'mode') { covered = v === 'yes'; k.run(async () => reset()); k.note(covered ? 'Each dish has a lid, plus a switch to choose who it opens for.' : 'Whatever lands on the table, customers see.'); } if (id === 'go') run(); if (id === 'turn') turn(); if (id === 'later') later(); },
    };
  },
};
