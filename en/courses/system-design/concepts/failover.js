export default {
  real: 'Airplane cockpit',
  map: [['Captain', 'Primary'], ['Copilot on standby', 'Standby'], ['Checking in every second', 'Heartbeat, health check'], ['Logbook copy on the ground', 'Backup']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'A plane has two pilots. If the captain passes out, the copilot flies on. And a copy of the logbook is kept on the ground, in case someone tears the wrong page.',
  kid: ['With a copilot on board, why keep a copy on the ground?',
    ['Because the copilot copies exactly. Wipe your book by mistake and theirs goes too.', '“They copy even the mistakes!”'],
    ['Because replication copies DELETE commands too, you still need backups to restore.', '“What\'s a back-up?” Correct, but Na can\'t see the danger yet. Tell about wiping the book by mistake.'],
    ['No need. With a copilot sitting ready, you\'re safe in every case.', '“What if both books get wiped?” Exactly, then the copilot can\'t save you.']],
  gaps: [
    ['How do you know the captain really passed out and didn\'t just sneeze?', 'Only several unanswered check-ins count. Rush it, and two pilots may fight over the controls.', 'Pick “With copilot”, then press “Captain faints”.'],
    ['If you copy the book nightly and lose it at noon tomorrow?', 'You lose everything from last night to noon. Copy more often, lose less.', 'Drag “Copy every”, then press “Wipe by mistake”.'],
    ['How do you know a spare copy works?', 'Take it out and try reading it. If you never have, treat it as if you have none.'],
  ],
  when: ['Primary database, load balancer: if one goes down, everything stops', 'You promise 99.9% uptime or more', 'Data must never be lost'],
  cost: ['Paying for a server that just waits', 'Copy lag loses the last few seconds of data', 'Both machines think they\'re primary (split-brain)'],
  numbers: [['Automatic failover', '~30–120 seconds'], ['Yearly downtime allowed at 99.9%', '~8.8 hours'], ['99.99%', '~53 minutes']],
  say: 'The primary has a standby in another zone that takes over when the heartbeats stop. The goal is an RTO of about 1–2 minutes and near-zero RPO with synchronous copying. I still back up daily and keep logs, since a replica can\'t undo a bad delete.',
  deep: [
    ['How are RTO and RPO different?', 'RTO: how long until you\'re back up. RPO: how much recent data you may lose. These two numbers drive the cost.'],
    ['If you have a replica, why back up?', 'A bad delete or corrupted data copies to the replica right away. Only backups plus archived logs (PITR) can go back to just before it.'],
    ['What is split-brain, and how do you avoid it?', 'A network break makes both machines act as primary. Avoid it with majority voting and fencing: block the old one before promoting the new.'],
  ],
  quiz: [
    { q: 'Someone ran a DELETE with no WHERE. What saves you?', a: ['Read replica', 'A synchronous standby', 'A point-in-time backup'], ok: 2, why: 'The other two copy the delete too. Backups with logs can go back to just before it.' },
    { q: 'Backups run at midnight, the server is lost at 6 pm, and there\'s no replica. What\'s the real RPO?', a: ['About 18 hours of data', 'About 24 minutes of data', 'No data is lost at all'], ok: 0, why: 'Everything written since the last backup is gone: midnight to 6 pm.' },
    { q: 'Why is a health check that trips at 200 ms a bad idea?', a: ['It uses too much disk', 'Network blips trigger failover', 'The standby can\'t copy in time'], ok: 1, why: 'Needless failovers cause outages and invite split-brain. Usually you wait for several misses in a row.' },
  ],

  demo(k) {
    const { G, C } = k, PY = 2.55, PI = Math.PI;
    // Máy bay đồ chơi, buồng lái hở để thấy hai phi công
    const plane = k.build([[G.cap(.95, 4.6), C.white, 0, 0, 0, { rz: PI / 2 }], [G.box(4.9, .16, .06, .03), C.blue, -.3, .12, .94], [G.box(4.9, .16, .06, .03), C.blue, -.3, .12, -.94], [G.box(1.35, .14, 6.4, .06), C.blue, -.2, -.35, 0], [G.box(.9, 1.5, .14, .06), C.blue, -2.75, 1.15, 0, { rz: .3 }], [G.box(.8, .1, 2.5, .04), C.blue, -2.8, .3, 0],
      [G.cyl(.34, .3, 1.1, 20), C.steel, .1, -.72, 1.9, { rz: PI / 2 }], [G.cyl(.34, .3, 1.1, 20), C.steel, .1, -.72, -1.9, { rz: PI / 2 }], [G.cyl(.76, .76, .2, 30), C.dark, 1.55, .84, 0], [G.box(.08, .44, 1.3, .03), C.sky, 2.26, 1.02, 0, { rz: .5, f: 'glass' }], [G.sph(.1), C.yellow, 3.2, -.1, 0]]);
    for (let i = 0; i < 4; i++) { const w = k.mesh(G.cyl(.15, .15, .05, 18), C.navy); w.rotation.x = PI / 2; plane.add(w); w.position.set(-1.9 + i * .62, .42, .85); }
    plane.position.y = PY;
    const pilot = (c, z) => { const p = k.person(c, { hat: 'cap', hatColor: C.navy }); plane.add(p); p.scale.setScalar(1.1); p.position.set(1.5, .5, z); p.rotation.y = .5; return p; };
    const cap = pilot(C.yellow, .38), co = pilot(C.mint, -.38);
    const prop = [1.9, -1.9].map(z => { const p = k.build([[G.box(.05, .95, .12, .02), C.dark, 0, 0, 0], [G.box(.05, .12, .95, .02), C.dark, 0, 0, 0]], 'prop'); plane.add(p); p.position.set(.72, -.72, z); return p; });
    // Mây trôi và kho lưu dưới đất
    const cl = k.many([[G.sph(.5, 12), C.white, 0, 0, 0], [G.sph(.38, 12), C.white, .5, -.08, .1], [G.sph(.36, 12), C.white, -.5, -.1, 0]], 7), CX = Array.from({ length: 7 }, (_, i) => -7 + i * 2.1), CZ = [-2.9, 4.1, -3.3, -2.6, 4.2, -3, -2.7], CY = [.9, .5, 1.7, .6, .7, 1.2, .5];
    const tower = k.build([[G.cyl(1.05, 1.15, .14, 28), C.steel, 0, .07, 0], [G.box(1.3, .95, 1, .06), C.orange, 0, .6, 0], [G.box(1.44, .12, 1.14, .04), C.white, 0, 1.12, 0], [G.box(.8, .6, .05, .02), C.dark, 0, .5, .5], [G.box(.7, .1, .03, .01), C.yellow, 0, .64, .53, { f: 'glow' }], [G.box(.7, .1, .03, .01), C.yellow, 0, .42, .53, { f: 'glow' }]]); tower.position.set(-3.9, 0, 2.3);
    const tape = k.sign('Backup', .9, .44, { bg: C.orange, fg: C.navy }); tape.visible = false;

    let spare = false, every = 2, n = 120, copy = 120, saved = 100, acc = 0, since = 0, cT = 0, st = 'fly', down = 0, tgt = PY, pitch = 0, beat = 0;
    const main = k.label(plane, 'Main book: 120', { x: -2.9, y: 2.35, tone: 'navy' }), dup = k.label(plane, 'Copy: 120', { x: 1, y: -1.6 });
    const capL = k.explain(cap, 'Captain', 'primary: the only one allowed to write in the main book.', { y: 1.65, z: .3 });
    k.tap(plane, () => k.note('The plane is the system: someone must always fly it.'));
    k.tap(co, () => k.note('Copilot: standby, copies the book and waits to take over.'));
    k.explain(tower, 'Backup vault', () => `last night's snapshot, with ${saved} rows. Slow to use, but doesn't get wiped along.`, { y: 1.6 });
    const show = () => { main.text(`Main book: ${n}`); dup.text(`Copy: ${copy}`); };
    const reset = () => { st = 'fly'; n = copy = 120; acc = since = down = cT = 0; tgt = PY; pitch = 0; k.state(cap, null); cap.position.set(1.5, .5, .38); cap.rotation.set(0, .5, 0); k.state(co, null); capL.text('Captain').cls(''); main.cls('navy'); dup.cls(''); tape.visible = false; plane.position.x = 0; show(); k.stat('rto', '0 seconds', 'good'); k.stat('rpo', '0 rows', 'good'); };
    const beatP = k.path([[1.7, 1.9, .5], [1.7, 1.9, -.5]], { lift: .35 });
    const faint = () => k.run(async () => {
      reset(); await k.wait(500); st = 'down'; k.state(cap, 'dead'); capL.text('Passed out').cls('hot'); main.cls('hot'); k.move(cap, { rx: .9, y: .3 }, 500); k.note('The captain fainted! Nobody\'s flying.', 'bad'); tgt = spare ? 1.75 : 1.15; pitch = spare ? -.14 : -.2;
      if (!spare) { await k.wait(3600); st = 'dead'; k.puff([1.5, .3, 0], { n: 16, color: [C.steel, C.white], g: -.3, up: .7, size: .2, life: 1.6, grow: true }); pitch = 0; k.stat('rto', 'hours', 'bad'); k.stat('rpo', `${n} rows`, 'bad'); k.note('Emergency landing. Wait for a repair, and the book on board is as good as gone.', 'bad'); return; }
      k.note('The copilot checks three times with no answer…');
      for (let i = 0; i < 3; i++) { k.puff([1.6, plane.position.y + 1.9, -.4], { n: 3, color: C.red, up: 1.2 }); await k.wait(750); }
      const lost = n - copy; st = 'fly2'; k.state(co, 'good'); n = copy; tgt = PY; pitch = 0; dup.cls('good'); show(); main.text('Main book: broken'); k.stat('rpo', `${lost} rows`, lost ? 'warn' : 'good');
      k.note(lost ? `The copilot takes over, in real life about 30–120 seconds. Rows lost before copying: ${lost}.` : 'The copilot takes over with no rows lost.', 'good');
    });
    const wipe = () => k.run(async () => {
      reset(); await k.wait(300); k.note('Someone wipes the whole book by mistake…'); st = 'wipe'; n = 0; show(); main.cls('hot'); k.stat('rpo', 'all gone', 'bad'); await k.wait(1000);
      if (spare) { copy = 0; show(); dup.cls('hot'); k.note('The copy is blank too: the delete got copied as well.', 'bad'); await k.wait(1900); }
      k.note('Bring up the backup from the ground.'); tape.visible = true; tape.position.set(-3.9, 1.3, 2.8); await k.hop(tape, { x: 1.2, y: PY + 1.5, z: .9 }, 1.1, 1500); tape.visible = false; n = copy = saved; show(); main.cls('navy'); dup.cls(''); k.stat('rpo', '20 rows', 'warn');
      k.note('The backup saved 100 rows, losing only what came after last night.', 'good');
    });
    const setSpare = v => { spare = v; co.visible = v; dup.show(v); k.run(async () => reset()); };
    setSpare(false);

    return {
      fit: { center: [-.3, 2.05, .1], box: [9.4, 4.3, 5.6], az: .5, pol: 1.12, tall: { box: [9.6, 4.2, 4.6], az: .42, pol: 1.12 } },
      stats: [['rto', 'Downtime'], ['rpo', 'Data lost']],
      controls: [
        { type: 'seg', id: 'spare', options: [['no', 'One pilot'], ['yes', 'With copilot']], value: 'no' },
        { type: 'btn', id: 'faint', label: 'Captain faints', main: true },
        { type: 'btn', id: 'wipe', label: 'Wipe by mistake' },
        { type: 'range', id: 'every', label: 'Copy every', min: 0, max: 8, value: 2, format: v => v ? v + ' s' : 'instantly' },
      ],
      hello: 'Only one pilot. Press “Captain faints”.',
      on(id, v) {
        if (id === 'spare') { setSpare(v === 'yes'); k.note(v === 'yes' ? 'The copilot sits alongside, keeps copying the book and checks in every second.' : 'Nobody can replace the captain.'); }
        if (id === 'faint') faint(); if (id === 'wipe') wipe();
        if (id === 'every') { every = v; k.note(v ? `Copying every ${v} s: a failure could lose up to ${v} s of data.` : 'Synchronous copy: nothing lost, but every write has to wait.'); }
      },
      tick(dt, t) {
        const p = plane.position, dead = st === 'dead';
        p.y += (tgt - p.y) * (1 - Math.exp(-dt * 1.3)); if (!dead) p.y += Math.sin(t * 1.4) * dt * .12;
        plane.rotation.z += (pitch - plane.rotation.z) * (1 - Math.exp(-dt * 2)); plane.rotation.x = dead ? 0 : Math.sin(t * .9) * .025;
        if (!dead) prop.forEach(q => { q.rotation.x += dt * 16; });
        for (let i = 0; i < 7; i++) { if (!dead) { CX[i] -= dt * 1.5; if (CX[i] < -7.5) CX[i] += 14.7; } const e = Math.min(1, (7.5 - Math.abs(CX[i])) * .7); cl.set(i, CX[i], CY[i], CZ[i], Math.max(0, e) * .85); }
        if (st === 'fly' || st === 'fly2') {
          acc += dt * 4; if (acc >= 1) { acc -= 1; n++; if (st === 'fly2') { copy = n; main.text('Main book: broken'); dup.text(`Copy: ${n}`); } else { since += .25; if (every === 0 || since >= every) { copy = n; since = 0; } show(); } }
          if (spare && st === 'fly' && (beat += dt) > 1) { beat = 0; k.pk.add({ path: beatP, t: 0, v: 1.8, size: .07, color: C.mint }); }
        }
        if (st === 'down') { down += dt; k.stat('rto', down.toFixed(0) + ' s', 'bad'); }
        k.stage.shadowFrames = 1;
      },
    };
  },
};
