// Sổ chính (primary) và các bản photo (replica) cho khách đọc.
export default {
  real: 'Exam score book',
  map: [['The master book', 'Primary (takes writes)'], ['Photocopies', 'Read replica (read only)'], ['Waiting for the copy', 'Replication lag'], ['Reading an old copy', 'Stale read']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The whole school crowds around one score book. The clerk makes copies, one in each corner, so everyone can look. To change a score, she edits only the master and copies it again.',
  kid: ['Why not let people write on the copies?',
    ['If each edits their own, the scores differ and nobody knows who\'s right.', '“Then everyone would argue, so tiring!”'],
    ['Because replicas are read only. Writing to many nodes would break consistency.', '“What\'s a rep-li-ca?” Correct, but Na doesn\'t see what goes wrong. Tell of two different score sheets.'],
    ['Because photocopy paper is so thin it tears, so nobody dares write on it.', '“So copy on thick paper?” No. The problem is that the copies would differ.']],
  gaps: [
    ['She just changed a score. What do you see on a copy?', 'Maybe still the old score, until the new copy arrives.', 'Drag “Lag” up, press “Change score”, then “12 readers”.'],
    ['If many people want to edit, do more copies help?', 'No. Edits still go into the one master. Copies only help with reading.'],
    ['What if the master book is lost?', 'Make one copy the new master. Lines not copied yet are lost.'],
  ],
  when: ['Reads outnumber writes and the primary\'s CPU is nearly full', 'You need heavy reports without slowing users', 'You want a standby ready to take over'],
  cost: ['Copies always lag a bit behind the primary', 'Does nothing for writes', 'More servers cost more and need watching'],
  numbers: [['Typical lag', '~10–100 ms'], ['Common replica count', '2–5']],
  say: 'The system reads about 20 times more than it writes, so I keep one primary for writes and a few read replicas. Someone who just edited their profile reads from the primary for a few seconds.',
  deep: [
    ['You write, read it back and see the old value. How do you fix it?', 'Read from the primary for a few seconds after writing, or remember the log position and only read a replica that has reached it.'],
    ['Synchronous or asynchronous?', 'Sync: a write finishes only once the replica has it, so nothing is lost, but it\'s slow. Async: writes are fast, but if the primary suddenly goes down you can lose the last few transactions.'],
    ['When are replicas not enough?', 'When writes choke the primary, or data outgrows one machine. Then think about sharding.'],
  ],
  quiz: [
    { q: 'A system is 90% writes, 10% reads, and the primary is overloaded. Do 3 more replicas help?', a: ['Yes, the write load splits across all 4', 'No, every write still hits the primary', 'Yes, if the replicas beat the primary'], ok: 1, why: 'Replicas only take reads. For lots of writes, you need batching, queues or sharding.' },
    { q: 'A user changes their name, reloads and still sees the old one. What\'s the likely cause?', a: ['A browser bug never sent the request', 'The database lost the user\'s last write', 'The page read a replica not yet updated'], ok: 2, why: 'That\'s replication lag. Let someone who just wrote read from the primary for a moment.' },
    { q: 'A 20-minute monthly report slows the whole site. What do you do?', a: ['Run the report on its own replica', 'Run the report often to get used to it', 'Take the site down while it runs'], ok: 0, why: 'With a separate replica for analytics, heavy queries don\'t compete with users.' },
  ],

  demo(k) {
    const { G, C } = k, N = 12, RX = [-3.7, 0, 3.7], RZ = [.2, 1.05, .2], MX = 1.85, MZ = -2.3;
    k.platform(11.6, 7, '#e9d3ae', .14);
    const book = (x, z, main) => {
      const c = main ? C.yellow : C.white, w = main ? 2.1 : 1.6;
      const g = k.build([[G.box(w, .84, .95, .06), c, 0, .42, 0], [G.box(w + .16, .1, 1.1, .04), main ? '#e8b95a' : C.gray, 0, .88, 0], [G.box(w * .74, .05, .8, .02), main ? C.red : C.blue, 0, .99, .06, { rx: .2 }], [G.box(w * .34, .07, .72, .02), C.paper, -w * .175, 1.03, .06, { rx: .2 }], [G.box(w * .34, .07, .72, .02), C.paper, w * .175, 1.03, .06, { rx: .2 }],
        ...[0, 1, 2, 3].map(i => [G.box(w * .24, .012, .035, .004), '#a3b3ac', -w * .175, 1.1 - i * .026, -.12 + i * .13, { rx: .2 }])]);
      g.position.set(x, .14, z); const v = k.sign('v1', .52, .3, { bg: C.navy, fg: '#fff' }); g.add(v); v.position.set(w * .3, 1.42, -.1); g.v = v; return g;
    };
    const main = book(MX, MZ, true), reps = RX.map((x, i) => book(x, RZ[i]));
    const writer = k.person('#d9705a', { hair: '#6b4a3a' }); writer.position.set(MX - 1.75, .14, MZ - .1); writer.rotation.y = 1.3;
    const mainL = k.explain(main, 'Master book', 'the only place for writes. Every change goes here first.', { y: 1.85 });
    const repL = reps.map((r, i) => k.explain(r, 'Copy ' + (i + 1), 'copied from the master, read only.', { y: 1.85 }));
    // Khách xếp hàng
    const crowd = k.crowd(N), at = [];
    const put = (i, x, z, ry) => { at[i] = [x, z, ry]; crowd.set(i, x, z, ry, .86, .14); };
    const rest = i => [-4.6 + (i % 6) * 1.84, 2.5 + (i / 6 | 0) * .7];
    const spot = i => on ? [RX[i % 3] + ((i / 3 | 0) % 2 ? .38 : -.38), RZ[i % 3] + 1.0 + (i / 6 | 0) * .66] : [MX + ((i % 3) - 1) * .72, MZ + 1.05 + (i / 3 | 0) * .7];
    const go = (i, [x, z], ms, ry, delay = 0) => { const [a, b] = at[i], d = Math.atan2(x - a, z - b); return k.tween(ms, t => put(i, a + (x - a) * t, b + (z - b) * t, t < 1 ? d : ry), k.ease.io, delay); };
    const sheets = reps.map(() => { const s = k.mesh(G.box(.6, .03, .42, .01), C.paper, { emissive: C.yellow, glow: .25 }); s.visible = false; return s; });
    const bubble = k.label([0, 0, 0], '', { y: 1.35 }).show(false);

    let on = false, lag = 1.5, ver = 1;
    const calm = () => { k.state(main, null); mainL.cls(''); reps.forEach((r, i) => { r.visible = on; repL[i].show(on); }); sheets.forEach(s => { s.visible = false; }); bubble.show(false); };
    const reset = () => { calm(); main.position.x = MX; main.v.set('v' + ver); reps.forEach(r => r.v.set('v' + ver)); for (let i = 0; i < N; i++) put(i, ...rest(i), Math.PI); k.stat('load', '5%', 'good'); k.stat('wait', '–'); k.stat('ver', '–'); };
    const read = () => k.run(async () => {
      reset(); k.note(on ? 'Readers split across three copies…' : '12 readers, one book: everyone crowds around.');
      await Promise.all(at.map((_, i) => go(i, spot(i), 850, Math.PI, i * 40)));
      if (on) { RX.forEach((x, i) => k.puff([x, 1.4, RZ[i] + .3], { n: 6, color: C.mint })); k.stat('load', '5%', 'good'); k.stat('wait', '~8 ms', 'good'); k.note('The master is free for writes, readers use the copies.', 'good'); return; }
      k.state(main, 'hot'); mainL.cls('hot'); k.stat('load', '98%', 'bad'); k.stat('wait', '~900 ms', 'bad'); await k.shake(main, 900, .06); k.note('The master takes reads and writes: overloaded, everyone waits.', 'bad');
    });
    const write = () => k.run(async () => {
      ver = ver % 9 + 1; const old = 'v' + (ver === 1 ? 9 : ver - 1); reset(); main.v.set(old); reps.forEach(r => r.v.set(old));
      k.note('The clerk changes a score in the master…'); await k.move(writer, { ry: 1.7 }, 180); await k.shake(writer, 420, .05); writer.rotation.y = 1.3; main.v.set('v' + ver, C.mint, C.navy); k.puff([MX, 1.5, MZ], { color: C.yellow });
      if (!on) { k.note('With only one book it never disagrees, but there\'s only one place to read.'); return; }
      k.note(`Making three copies, takes ${lag.toLocaleString('en')} s…`);
      const early = (async () => {
        if (lag < .4) return; await go(4, [RX[1] + .1, RZ[1] + 1.05], Math.min(700, lag * 500), Math.PI);
        bubble.target = [RX[1] + .1, .14, RZ[1] + 1.05]; bubble.text('Still ' + old + '?').cls('hot').show(true); k.stat('ver', old + ' (old)', 'bad'); k.note('Reading now hits an old copy. Whoever just wrote should read the master.', 'bad');
      })();
      await Promise.all(sheets.map(async (s, i) => { s.visible = true; s.position.set(MX, 1.4, MZ); await k.hop(s, { x: RX[i], y: 1.35, z: RZ[i] }, 1, Math.max(160, lag * 1000 + i * 160 * lag)); s.visible = false; reps[i].v.set('v' + ver, C.mint, C.navy); k.puff([RX[i], 1.3, RZ[i]], { n: 6, color: C.mint }); }));
      await early; await k.wait(lag < .4 ? 100 : 900); bubble.text('v' + ver + ', that\'s right').cls('good').show(lag >= .4); k.stat('ver', 'v' + ver, 'good'); k.note(lag < .4 ? 'Lag near zero: almost nobody sees the old one.' : 'The copies caught up. That gap is called replication lag.', 'good');
    });
    k.run(async () => reset());

    return {
      fit: { center: [0, 1.05, .1], box: [11.4, 2.9, 6.6], az: .22, pol: .94, tall: { box: [10.6, 2.8, 6], az: .1, pol: .78 } },
      stats: [['load', 'Master load'], ['wait', 'Read wait'], ['ver', 'Readers see']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'One book'], ['on', 'With copies']], value: 'off' },
        { type: 'btn', id: 'read', label: '12 readers', main: true },
        { type: 'btn', id: 'write', label: 'Change score' },
        { type: 'range', id: 'lag', label: 'Lag', min: 0, max: 3, step: .5, value: 1.5, format: v => v.toLocaleString('en') + ' s' },
      ],
      hello: 'Let 12 readers in, then add copies and compare.',
      on(id, v) { if (id === 'mode') { on = v === 'on'; k.run(async () => reset()); if (on) reps.forEach((r, i) => k.pop(r, i * 90)); k.note(on ? 'Three copies made, readers can use any of them.' : 'The whole class has just one book.'); } if (id === 'read') read(); if (id === 'write') write(); if (id === 'lag') lag = v; },
    };
  },
};
