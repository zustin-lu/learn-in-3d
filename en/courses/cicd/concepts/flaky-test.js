// Mười lần chạy cùng một bài test: hàng đèn lúc xanh lúc đỏ, và ba cách đối xử với nó.
import { makeNode } from '../world/models.js';
const T = [1.2, 1.6, 2.5, 1.4, 1.1, 2.8, 1.7, 1.3, 2.3, 1.5], N = T.length, BUG = 6; // giây trang tải xong mỗi lần; lần có lỗi thật

export default {
  real: 'A fire alarm that cries wolf',
  map: [['It rings with no fire', 'Red test, unchanged code'], ['Switch it off, back to sleep', 'Rerun until it turns green'], ['Take it down, fix it, set a date', 'Quarantine with a deadline'], ['Real fire, and nobody moves', 'A real bug reaches customers']],
  plain: 'If the fire alarm keeps ringing for nothing, soon the whole family stays in bed, even in a real fire. Don\'t learn to ignore it. Take it down, call a repairer, set a date to put it back. Then a ring gets people moving.',
  kid: ['If it rings for nothing, just switch it off each time, what\'s wrong?',
    ['Once that\'s a habit, you switch it off on the day of a real fire, the one day you need it.', '“So fix the alarm, not your ears!”'],
    ['Rerunning until green hides real race conditions, so you must quarantine the flaky test.', '“Um… is flay-key a cake?” True, but Na is lost. Tell about the day of the real fire.'],
    ['It matters: switch it off too often and the alarm gets cross, then rings twice as loud.', '“Alarms get cross?” No. People are what change: after enough false rings, they stop believing it.']],
  gaps: [
    ['Why does the same alarm ring only sometimes?', 'Something outside is sometimes fast, sometimes slow. It waits just two seconds, and any slower day it yells.', 'Pick “Ignore it” and “Good code”, then press “Run 10 times”.'],
    ['What if there\'s a fire while the alarm is down?', 'That spot is unwatched for a while, so set a very near date. If you\'ll forget it, don\'t take it down.', 'Pick “Isolate and fix” and “Real bug”, then press “Run 10 times”.'],
    ['So can you never press rerun?', 'You can, if you note which one keeps crying wolf so it gets fixed. Press and forget, no.'],
  ],
  when: ['Tests go green and red with no code change', 'The team habitually reruns when it sees red', 'Tests wait on the network, page loads or clocks'],
  cost: ['While quarantined, nothing guards that spot', 'Finding the cause is work, it\'s hard to reproduce', 'With no date, quarantine becomes a test graveyard'],
  numbers: [['Flaky test runs at Google (2016)', '~1.5%'], ['Tests that were ever flaky', 'nearly 16%'], ['Green-to-red flips that involve a flaky test', '~84%'], ['Keep the quarantine limited', 'e.g. 8 tests or 1 week']],
  say: 'I quarantine a flaky test right away, with an owner and a date. Then I find the cause, most often a hard-coded few-second wait. I don\'t just rerun, because that hides real bugs too.',
  deep: [
    ['What\'s the most common cause?', 'Fixed waits instead of waiting for a condition, two tests sharing data, calls to outside services, depending on the time, and not releasing resources after use.'],
    ['What replaces a 2-second sleep?', 'Wait until a condition is true, say until the “Pay” button appears, with a maximum wait. Fast pages pass at once, slow pages still make it, real breakage still goes red.'],
    ['Google reruns too, so why shouldn\'t we?', 'They rerun but keep count: a test that flakes too much is auto-quarantined and a fix ticket opened. Rerunning with no record is what hides bugs.'],
  ],
  quiz: [
    { q: 'A test fails 2 runs in 20 with the same code. What do you do?', a: ['Have CI rerun it three times', 'Isolate it, assign a fixer and a date', 'Delete it so it stops bothering'], ok: 1, why: 'Isolating restores trust in red lights, and an owner and date keep it from being forgotten. Deleting loses the guard.' },
    { q: 'A test clicks after waiting exactly 2 seconds, and fails on slow days. How to fix it properly?', a: ['Wait for the button, with a maximum', 'Raise the wait to 10 seconds to be safe', 'Only run this test on a fast network'], ok: 0, why: 'A fixed 10-second wait is always slow and still fails on a slower day. Waiting for the condition is fast and solid.' },
    { q: 'The quarantine holds 60 tests that have sat there for 8 months. What\'s going on?', a: ['Normal, they no longer turn CI red', 'CI runs faster now, so leave them', '60 spots are broken and nobody knows'], ok: 2, why: 'Quarantined tests block nothing. Cap the count and the stay: fix and return them, or drop them and write new ones.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, DX = .66, X = i => -3.95 + i * DX, BZ = -.1, SC = .8, RED = i => T[i] > 2;
    k.platform(11.6, 6.4, '#f1e2c8', .14);
    // Mười lần chạy: cột là thời gian trang tải xong, đèn phía trước là kết quả
    k.build([[G.box(6.9, .1, 1, .05), '#fffdf7', -.98, .05, BZ], [G.box(6.9, .16, .62, .06), C.navy, -.98, .08, 1.15], [G.box(6.9, .1, .6, .05), '#dfe5dc', -.98, .05, 1.95]]).position.set(0, Y, 0);
    const col = k.many(G.box(.42, 1, .42, .04), N), lamp = k.many(G.sph(.22), N, { glow: .35 }), redo = k.many(G.sph(.17), N, { glow: .35 });
    const colL = k.explain(col.mesh, 'Page load', 'the taller the bar, the longer that load took. Each run differs.', { x: X(1), y: 2.35, z: BZ });
    const lampL = k.explain(lamp.mesh, 'Results', 'each light is one run. The code is identical for all ten.', { x: X(1), y: .1, z: 2.95 });
    // Vạch chờ: test chỉ chờ tới đây
    const line = k.group(k.mesh(G.box(6.9, .05, .95, .02), C.yellow, { opacity: .55 }), k.build([-3.42, 3.42].map(x => [G.box(.06, .16, 1, .02), C.orange, x, 0, 0])));
    const lineL = k.explain(line, 'Fixed 2 s wait', () => fixed ? 'clicks as soon as the button shows. Red only if it waits too long with no button.' : 'clicks at 2 seconds, loaded or not. Any slower and it\'s red.', { x: 2.6, y: .15 });
    const test = makeNode(k, { k: 'test' }), HOME = [3.55, -1.75], FIX = [4.15, .55]; test.scale.setScalar(.95);
    const testL = k.explain(test, 'Test: payment', 'opens the page, waits, then clicks the “Pay” button.', { y: 1.85 });
    // Góc cách ly
    const cone = [G.cone(.17, .42, 16), C.orange, 0, 0, 0], pen = k.build([[G.box(2, .05, 1.7, .02), C.yellow, 0, .03, 0], [G.box(1.8, .06, 1.5, .02), '#fffdf7', 0, .035, 0], ...[[-1, .85], [1, .85], [-1, -.85], [1, -.85]].map(([x, z]) => [cone[0], cone[1], x, .26, z])]); pen.position.set(FIX[0], Y, FIX[1]);
    const penL = k.explain(pen, 'Quarantine', 'tests here still run but block nobody. Each has an owner and a deadline.', { y: .05, z: 1.35 });
    const an = k.person(C.pink), team = k.person(C.mint); team.position.set(-4.95, Y, 1.4); team.rotation.y = .7;
    const teamL = k.label(team, '', { y: 1.35 }).show(false);

    let mode = 0, real = false, fixed = false;
    const mt = new k.THREE.Matrix4(), height = (i, f) => { const h = Math.max(T[i] * f, .02) * SC; col.mesh.setMatrixAt(i, mt.makeScale(1, h, 1).setPosition(X(i), Y + .1 + h / 2, BZ)); col.mesh.instanceMatrix.needsUpdate = true; };
    const level = s => { line.position.set(-.98, Y + .1 + s * SC, BZ); };
    const reset = () => {
      fixed = false; for (let i = 0; i < N; i++) { height(i, .01); col.color(i, C.sky); lamp.set(i, X(i), Y + .3, 1.15).color(i, '#5d6b66'); redo.hide(i); } level(2); lineL.text('Fixed 2 s wait').cls('yel');
      test.position.set(HOME[0], Y, HOME[1]); k.state(test, null); testL.text('Test: payment').cls(''); an.visible = false; pen.visible = mode === 2; penL.show(mode === 2).text('Quarantine').cls(''); teamL.show(false); lampL.text('Results').cls(''); colL.show(true); k.stat('false', '–'); k.stat('leak', '–'); k.stat('do', '–');
    };
    // Một loạt mười lần. Đỏ oan khi trang chậm hơn mức chờ; đỏ thật khi có lỗi thật
    const round = async (rerun, ms = 330) => {
      let wrong = 0; for (let i = 0; i < N; i++) {
        const bug = real && i === BUG, slow = !fixed && RED(i); await k.tween(ms, f => height(i, f), k.ease.out); if (bug || slow) col.color(i, bug ? C.red : C.orange);
        lamp.color(i, bug || slow ? C.red : C.mint); if (slow) k.stat('false', ++wrong, 'bad'); if (!(bug || slow)) continue;
        if (bug) k.puff([X(i), 1.2, 1.15], { color: C.red, n: 8 });
        if (rerun) { teamL.text('Just rerun it').cls('yel').show(true); k.hop(team, { x: team.position.x }, .2, 300); await k.wait(260); lamp.color(i, '#a98f8a'); redo.set(i, X(i), Y + .26, 1.95).color(i, C.mint); } else await k.wait(140);
      }
      return wrong;
    };
    const run = () => k.run(async () => {
      reset(); k.stat('false', 0);
      if (mode < 2) {
        k.note(mode ? 'Same code, run 10 times. Every red gets a rerun.' : 'Run 10 times with no code changed.'); if (real) lampL.text('Run 7: real bug').cls('yel'); await round(mode === 1);
        await k.wait(300); lineL.text('Over 2 s goes red').cls('hot'); lampL.text(mode ? 'Every red turns green' : 'Green, then red').cls(mode && real ? 'hot' : '');
        k.stat('do', mode ? 'rerun' : 'ignore', 'bad'); k.stat('leak', real ? 1 : 0, real ? 'bad' : ''); teamL.text(real ? '“Flaky again, probably”' : mode ? '“Yay, green”' : '“Whatever”').cls(real ? 'hot' : '').show(true);
        k.note(real ? mode ? 'Run 7 was a real bug: 1 in 10 customers hits it. One rerun hides it.' : 'Four red lights, one of them a real bug. They look alike, so nobody opens any.' : mode ? 'All green, yet the test is still broken. Every rerun makes the team wait again.' : 'Three false reds in 10. In a few days nobody will bother to look at red.', 'bad'); return;
      }
      k.note('This one keeps failing falsely. Into quarantine, assigned to An, due Friday.'); testL.text('Flaky').cls('hot'); await k.wait(500); await k.hop(test, { x: FIX[0] + .25, y: Y + .06, z: FIX[1] - .1 }, 1.2, 750); testL.text('Due: Friday').cls('yel'); an.visible = true; an.position.set(2.75, Y, 1.35); an.rotation.y = 1.1; await k.wait(1100);
      k.note('Cause: a fixed 2-second wait. An changes it to wait until the button appears.'); lineL.text('Fixing').cls('yel'); await k.tween(1200, f => level(2 + 1.1 * f), k.ease.io); fixed = true; lineL.text('Wait for button').cls('good'); await k.wait(700);
      await k.hop(test, { x: HOME[0], y: Y, z: HOME[1] }, 1.2, 700); testL.text('Back in place').cls('good'); penL.text('Empty corner'); k.note('Once fixed, put it back and run it 10 times.'); await round(false, 260);
      k.stat('false', 0, 'good'); k.stat('do', 'open it', 'good'); k.stat('leak', 0, 'good'); teamL.text(real ? '“Red means trouble”' : 'Trusted now').cls('good').show(true); if (real) { lampL.text('Run 7: real bug').cls('hot'); k.hop(team, { x: team.position.x }, .3, 400); }
      k.note(real ? 'Just one red light left, and it\'s a real bug. Someone opens it right away.' : 'Green whether the page is fast or slow. Now any red is surely a real problem.', 'good');
    });
    reset();

    return {
      fit: { center: [-.1, 1.05, .3], box: [11, 2.9, 5], az: .14, pol: .98, tall: { box: [11, 2.7, 4.8], az: .04, pol: .92 } },
      stats: [['false', 'False reds'], ['leak', 'Bugs missed'], ['do', 'On red']],
      controls: [
        { type: 'seg', id: 'mode', options: [['0', 'Ignore it'], ['1', 'Keep rerunning'], ['2', 'Isolate and fix']], value: '0' },
        { type: 'btn', id: 'go', label: 'Run 10 times', main: true },
        { type: 'seg', id: 'real', label: 'The code', options: [['no', 'Good code'], ['yes', 'Real bug']], value: 'no' },
      ],
      hello: 'One test, one version of the code. Press “Run 10 times” and see if the lights match.',
      on(id, v) {
        if (id === 'go') return run();
        if (id === 'mode') mode = +v; else real = v === 'yes';
        k.run(async () => reset()); k.note(id === 'real' ? (real ? 'Now the code has a real bug that fails 1 time in 10.' : 'The code has no bug. Any red light is a false alarm.') : ['Ignore red and merge as usual.', 'On red, keep pressing rerun until it goes green.', 'Pull out the flaky test, give it a fixer and a return date.'][mode]);
      },
    };
  },
};
