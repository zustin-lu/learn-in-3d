// Khóa phân tán: hai quầy vé cùng bán một ghế. Chìa khóa có hạn (TTL) để quầy treo không giữ mãi.
export default {
  real: 'Movie theater',
  map: [['Two ticket counters', 'Two servers'], ['Seat G7', 'Shared data'], ['The key on the board', 'Lock in Redis'], ['Key return timer', 'The lock\'s TTL']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Two sellers watch one seat. The rule: take the key from the board before selling, and there\'s only one key. If someone holds it too long, it goes back to the board on its own.',
  kid: ['Why not ask “is the seat free” and just sell it?',
    ['Because if both ask at once, both hear “it\'s free” and sell the same seat twice.', '“Two people on one seat!”'],
    ['Because check then write isn\'t atomic, two nodes can easily hit a race condition.', '“What\'s a-tom-ic?” Correct, but Na can\'t see what goes wrong. Tell about two sellers asking at once.'],
    ['Because the seat can\'t answer. However often you ask, it stays silent.', '“You ask the book, not the seat!” Asking the book works, but two sellers asking at once still sell twice.']],
  gaps: [
    ['What if the one holding the key faints?', 'When time runs out, the key goes back to the board and the other can take it.', 'Pick “With lock”, then press “A freezes”.'],
    ['What if they wake up, still thinking they have the key?', 'Danger: both sell. So each key handout gets a rising number, and the book only accepts the newest.', 'Drag “TTL (seconds)” low, then press “A freezes”.'],
    ['Can the key go back really fast, to be safe?', 'No. If it returns before the work is done, someone else barges in.'],
  ],
  when: ['Many servers change the same limited thing', 'A job only one machine should run at a time (cron)', 'A single database lock can\'t cover it all'],
  cost: ['Latecomers have to wait, so it\'s slower', 'If the lock store breaks, everyone is stuck', 'TTL too short: the lock drops before the job is done'],
  numbers: [['Redis command', 'SET k v NX PX'], ['Holding a seat during payment', '~5–10 minutes'], ['TTL for short jobs', '~5–30 seconds']],
  say: 'When a user picks a seat, I SET a Redis lock on it with NX and a 10 minute TTL. At checkout the database still has a unique constraint, since a Redis lock can be lost on failover.',
  deep: [
    ['What if the lock expires before the job is done?', 'Two machines both think they hold it. Add a rising fencing token, so the database rejects old numbers. Or keep renewing the lock.'],
    ['How do you release a lock correctly?', 'Each holder writes a unique ID into the lock. Delete it only if the ID is still yours, checking and deleting in one Lua script.'],
    ['Is there a way to do it without a lock?', 'Yes: UPDATE seats SET owner = A WHERE owner IS NULL, a unique constraint, or a version check (optimistic lock). With one database, prefer this.'],
  ],
  quiz: [
    { q: 'Why must a lock have a TTL?', a: ['So it releases itself if a machine freezes', 'So Redis can read the lock faster', 'So several machines can hold the lock'], ok: 0, why: 'With no expiry, one machine that goes down keeps the seat locked forever.' },
    { q: 'Two servers both read “seat free” and both write. What\'s this bug called?', a: ['Deadlock', 'Race condition', 'Cache miss'], ok: 1, why: 'The result depends on who runs first. Check and write must be one unbroken step.' },
    { q: 'The job takes ~8 seconds and the TTL is 3. What\'s likely to happen?', a: ['The lock expires early and another barges in', 'The job runs faster on its own', 'Redis refuses to hand out the lock'], ok: 0, why: 'The TTL must be longer than the job, or you must renew the lock along the way.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14;
    k.platform(11, 7, '#f1e2c8', .14);
    // Rạp: ba bậc ghế
    for (let r = 0; r < 3; r++) k.build([[G.box(8.6, .3 + r * .42, 1, .05), '#5f8f78', 0, (.3 + r * .42) / 2, 0]]).position.set(0, Y, -.7 - r);
    const seats = k.many(() => [[G.box(.72, .2, .6, .07), '#ffffff', 0, .3, .05], [G.box(.72, .72, .16, .07), '#ffffff', 0, .56, -.27], [G.box(.1, .36, .56, .04), '#c9b79a', -.39, .32, .02], [G.box(.1, .36, .56, .04), '#c9b79a', .39, .32, .02]], 21, { name: 'seat' });
    const S = [0, Y + .3, -.68];
    for (let i = 0; i < 21; i++) { const r = i / 7 | 0; seats.set(i, (i % 7 - 3) * 1.12, Y + .3 + r * .42, -.7 - r).color(i, i === 3 ? C.yellow : '#d9705a'); }
    // Người đã ngồi kín chỗ khác
    const full = k.crowd(20, ['#8fb3a5', '#a9c4b4', '#7fa99a']); let q = 0;
    for (let i = 0; i < 21; i++) if (i !== 3) { const r = i / 7 | 0; full.set(q++, (i % 7 - 3) * 1.12, -.64 - r, 0, .82, Y + .62 + r * .42); }
    const seat = k.explain(k.group(), 'Seat G7', 'only one seat left, and both counters want to sell it.', { x: S[0], y: 1.75, z: S[2], tone: 'yel' });
    // Hai quầy vé
    const booth = c => k.build(() => [[G.box(1.7, .8, .7, .06), c, 0, .4, 0], [G.box(1.86, .1, .84, .04), '#ffffff', 0, .84, 0], [G.box(.5, .36, .06, .03), C.dark, .4, 1.1, 0, { rx: -.2 }], [G.box(.42, .28, .02, .01), C.sky, .4, 1.1, .04, { rx: -.2, f: 'glow' }]], 'booth' + c);
    const bA = booth(C.blue), bB = booth(C.purple); bA.position.set(-4.3, Y, 1.5); bB.position.set(4.3, Y, 1.5);
    const tA = k.explain(bA, 'Counter A', 'server A, handling the customer in yellow.', { y: 1.65, x: -.1 }); k.explain(bB, 'Counter B', 'server B, with no idea what counter A is doing.', { y: 1.65, x: .1 });
    const pA = k.person(C.yellow), pB = k.person(C.pink, { hair: '#7a4b2a' }), hA = [-2.9, Y, 2], hB = [2.9, Y, 2];
    // Bảng treo chìa
    const stand = k.build([[G.cyl(.4, .46, .1), C.steel, 0, .05, 0], [G.cyl(.06, .06, 1.3, 12), C.steel, 0, .7, 0, { f: 'metal' }], [G.box(1.2, .74, .1, .05), '#ffffff', 0, 1.5, 0], [G.cyl(.03, .03, .18, 8), C.dark, 0, 1.68, .1, { rx: Math.PI / 2 }]]);
    stand.position.set(0, Y, 1.9);
    const lockL = k.explain(stand, 'Lock in Redis', () => lock ? 'only whoever gets the key may sell seat G7.' : 'not in use yet. Turn on “With lock” to try.', { x: -.7, y: -.1, z: .85 });
    const key = k.build([[G.torus(.13, .045), C.yellow, 0, .3, 0, { f: 'metal' }], [G.box(.07, .36, .05, .02), C.yellow, 0, .02, 0, { f: 'metal' }], [G.box(.16, .06, .05, .015), C.yellow, .07, -.1, 0, { f: 'metal' }], [G.box(.12, .06, .05, .015), C.yellow, .06, 0, 0, { f: 'metal' }]]);
    const K0 = [0, Y + 1.36, 2.06], pathA = k.path([[-4, 1.1, 1.5], [S[0], 1.5, S[2]]], { lift: 1 }), pathB = k.path([[4, 1.1, 1.5], [S[0], 1.5, S[2]]], { lift: 1 });
    const sA = k.label(pA, '', { y: -.1, z: 1.05 }).show(false), sB = k.label(pB, '', { x: .6, y: -.1, z: .9 }).show(false);
    const say = (l, t, tone) => l.text(t).cls(tone).show(!!t);

    let lock = false, ttl = 5;
    const reset = () => {
      pA.position.set(...hA); pB.position.set(...hB); pA.rotation.set(0, 0, 0); pB.rotation.set(0, 0, 0); pA.scale.setScalar(1); pB.scale.setScalar(1); key.position.set(...K0); key.visible = lock;
      say(sA, ''); say(sB, ''); tA.text('Counter A').cls(''); k.state(bA, null); k.state(stand, lock ? null : 'ghost'); lockL.show(lock); seat.text('Seat G7').cls('yel'); k.stat('sold', 0); k.stat('own', lock ? 'Nobody' : 'None'); k.stat('ttl', '–');
    };
    const sit = async (p, dx = 0) => { p.rotation.y = 0; await k.hop(p, { x: S[0] + dx, y: S[1] + .34, z: S[2] + .08 }, 1.3, 800); };
    const own = who => { k.stat('own', who); };
    const race = () => k.run(async () => {
      reset();
      if (!lock) {
        k.note('Two customers buy at the same moment. Both counters ask: is the seat free?');
        await Promise.all([k.send(pathA, { color: C.yellow, speed: 5 }), k.send(pathB, { color: C.pink, speed: 5 })]);
        await Promise.all([k.send(pathA, { color: C.mint, speed: 5, rev: true }), k.send(pathB, { color: C.mint, speed: 5, rev: true })]);
        say(sA, 'It\'s free!', 'good'); say(sB, 'It\'s free!', 'good'); k.note('Both see “it\'s free”, so both sell it.'); await k.wait(900); say(sA, ''); say(sB, '');
        await Promise.all([sit(pA, -.16), sit(pB, .16)]);
        k.puff([S[0], 2, S[2]], { color: [C.red, C.orange], n: 22 }); k.shake(pA, 700, .08); k.shake(pB, 700, .08); seat.text('Two people, one seat!').cls('hot'); k.stat('sold', 2, 'bad'); k.note('Sold twice. Reading then writing leaves a gap for someone else to slip in.', 'bad');
        return;
      }
      k.note('Both counters rush for the key. Redis gives it to only one.');
      await k.hop(key, { x: -2.45, y: Y + .9, z: 2.2 }, 1, 700); own('Counter A'); say(sA, 'I have the key', 'good'); say(sB, 'Gotta wait…', 'off'); k.stat('ttl', ttl + ' s'); await k.wait(800);
      k.note('A sells it and returns the key.'); k.move(key, { s: .001 }, 300); await sit(pA); k.stat('sold', 1, 'good'); say(sA, ''); key.position.set(-1, 1.6, 1); key.scale.setScalar(1); await k.hop(key, { x: K0[0], y: K0[1], z: K0[2] }, .8, 600); own('Nobody'); k.stat('ttl', '–');
      await k.hop(key, { x: 2.45, y: Y + .9, z: 2.2 }, 1, 700); own('Counter B'); await k.send(pathB, { color: C.pink, speed: 6 });
      say(sB, 'Sold out', 'navy'); seat.text('Sold to A').cls('good'); await k.hop(key, { x: K0[0], y: K0[1], z: K0[2] }, 1, 700); own('Nobody'); k.note('Only one ticket gets sold. B hears it\'s taken right away, and nobody doubles up.', 'good');
    });
    const hang = () => k.run(async () => {
      reset();
      if (!lock) { k.note('Without a lock there\'s nothing to hold. Turn on “With lock” and try again.'); return; }
      await k.hop(key, { x: -2.45, y: Y + .9, z: 2.2 }, 1, 700); own('Counter A'); say(sA, 'I have the key', 'good'); await k.wait(500);
      k.state(bA, 'dead'); pA.rotation.z = .35; say(sA, ''); tA.text('A froze!').cls('hot'); say(sB, 'Still waiting…', 'off'); k.puff([-4.3, 1.4, 1.5], { color: ['#7d7a74', '#bab4a5'], n: 14, up: 1.8, g: -.4, grow: true, life: 1.3 }); k.note('A takes the key and freezes. With no expiry, this seat stays locked forever.', 'bad');
      let last = -1; await k.tween(ttl * 550, t => { const s = Math.ceil(ttl * (1 - t)); if (s !== last) { last = s; k.stat('ttl', s + ' s', 'warn'); } }, k.ease.lin);
      k.note('Expired: Redis takes the key back. B steps in.'); await k.hop(key, { x: K0[0], y: K0[1], z: K0[2] }, 1, 600); own('Nobody'); k.stat('ttl', '–');
      await k.hop(key, { x: 2.45, y: Y + .9, z: 2.2 }, 1, 600); own('Counter B'); say(sB, 'My turn', 'good'); await k.wait(400); k.move(key, { s: .001 }, 300); say(sB, ''); await sit(pB);
      k.stat('sold', 1, 'good'); seat.text('Sold to B').cls('good'); key.position.set(...K0); key.scale.setScalar(1); own('Nobody'); k.note(ttl < 5 ? 'Short TTL: B waits less, but A loses the lock just for being a bit slow.' : 'Thanks to the TTL, one frozen machine doesn\'t stall the whole system.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.15, .3], box: [10.6, 3, 6.4], az: .2, pol: .98, tall: { box: [10, 3, 6], az: 0, pol: .86 } },
      stats: [['sold', 'G7 tickets sold'], ['own', 'Key holder'], ['ttl', 'Key time left']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'No lock'], ['yes', 'With lock']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Both buy', main: true },
        { type: 'btn', id: 'hang', label: 'A freezes' },
        { type: 'range', id: 'ttl', label: 'TTL (seconds)', min: 2, max: 10, value: 5 },
      ],
      hello: 'Press “Both buy” and see what happens to the last seat.',
      on(id, v) { if (id === 'mode') { lock = v === 'yes'; k.run(async () => reset()); k.note(lock ? 'Now sellers must get the key first. Try buying again.' : 'Both counters sell on their own, without asking each other.'); } if (id === 'go') race(); if (id === 'hang') hang(); if (id === 'ttl') { ttl = v; } },
      tick(dt, t) { key.rotation.y = Math.sin(t * 1.6) * .5; },
    };
  },
};
