export default {
  real: 'Phone booth',
  map: [['Someone holding the line', 'Thread, connection held up'], ['The call timer', 'Timeout'], ['The line behind', 'Requests piling up'], ['Hang up, give another answer', 'Fail fast or fallback']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'You call and nobody picks up. If you keep holding, people behind can\'t call. So count to ten, and if there\'s no answer, hang up.',
  kid: ['What if they were just about to answer when I hung up?',
    ['Could be. So check how long they usually take, and wait a bit longer.', '“Grandma walks slowly, so wait longer!”'],
    ['So set the timeout from normal p99 latency, plus some margin.', '“Is P99 a house number?” Right math, but Na can\'t see where it comes from. Say “how long they usually take”.'],
    ['That never happens. Once time\'s up, the other side is surely broken.', '“What if Grandma\'s in the shower?” Right, maybe just slow. Silence tells you nothing.']],
  gaps: [
    ['After hanging up, what do you tell the waiting customer?', 'Say honestly it\'s busy, or give old info for now. Don\'t leave them waiting in silence.', 'Pick “With timeout”, then press “Inventory hangs”.'],
    ['After hanging up, are you sure they didn\'t do what you asked?', 'No. They may have done it before you heard. Asking again could make it happen twice.'],
    ['What\'s the harm in waiting forever?', 'If everyone holds a line, nobody can serve new customers, and the whole shop freezes.', 'Pick “Wait forever”, then press “Inventory hangs”.'],
  ],
  when: ['Every network call: API, database, Redis', 'Calling a third party you don\'t control', 'Chains of services calling each other'],
  cost: ['Too short cuts off work that was nearly done', 'Too long and the jam still spreads', 'You hung up, but they may still finish'],
  numbers: [['Connect', '~1 second'], ['Internal API wait (p99: 99% of calls are faster)', '~p99 × 2'], ['Many libraries\' default', 'no limit']],
  say: 'Every outside call needs a timeout, about twice that service\'s p99. Without one, a slow service holds every thread and drags my service down too.',
  deep: [
    ['How do you pick the number of seconds?', 'Look at normal p99 and multiply by about 2. Inner calls must be shorter than outer ones, so the outer one still has time to answer.'],
    ['Connect timeout vs read timeout?', 'Connect waits for them to pick up, so keep it short, about 1 second. Read waits for them to talk, and depends on how heavy the job is.'],
    ['What is deadline propagation?', 'Pass the remaining deadline through each service. If the user has given up, later services stop too and skip wasted work.'],
  ],
  quiz: [
    { q: 'The Inventory service slows from 50 ms to 30 seconds, with no timeout. What happens first?', a: ['No room left for new requests', 'The database restarts itself', 'The load balancer adds servers'], ok: 0, why: 'Each request holds a slot (a thread) for 30 seconds. When slots run out, pages unrelated to Inventory hang too.' },
    { q: 'Users wait on the gateway up to 3 seconds. What limit should it give service A?', a: ['About 10 seconds to be safe', 'About 2 seconds', 'No limit needed'], ok: 1, why: 'The inner limit must be shorter than the outer, to leave time to return a fallback.' },
    { q: 'A charge request times out. Which is right?', a: ['It definitely didn\'t charge', 'It definitely charged', 'You don\'t know yet'], ok: 2, why: 'A timeout only says you stopped waiting. They may have finished, so resend with an idempotency key.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, BX = [-2.6, -.4, 1.8], BZ = -1;
    k.platform(12, 5, '#ffe9d6', Y);
    // Ba bốt điện thoại = ba thread
    const booths = BX.map((x, i) => {
      const b = k.build([[G.box(1.3, .12, 1.2, .04), C.red, 0, .06, 0], [G.box(1.3, 2.3, .1, .04), C.red, 0, 1.2, -.55], [G.box(.1, 2.3, .1, .03), C.red, -.6, 1.2, .5], [G.box(.1, 2.3, .1, .03), C.red, .6, 1.2, .5], [G.box(1.42, .34, 1.32, .08), C.red, 0, 2.48, 0], [G.box(1, .2, .03, .02), '#ffffff', 0, 2.48, .67],
        [G.box(.05, 1.9, .95, .01), C.sky, -.61, 1.2, -.02, { f: 'glass' }], [G.box(.05, 1.9, .95, .01), C.sky, .61, 1.2, -.02, { f: 'glass' }], [G.box(.42, .56, .16, .04), C.dark, .2, 1.3, -.44], [G.box(.12, .44, .12, .05), C.yellow, -.14, 1.3, -.4], [G.box(.24, .14, .02, .01), C.mint, .22, 1.44, -.35, { f: 'glow' }]], 'booth-to');
      b.position.set(x, Y, BZ);
      return { b, who: -1, t: 0, l: k.explain(b, 'Free', 'a thread. While holding the line, it serves nobody else.', { y: 3.05 }) };
    });
    // Kho ở đầu dây bên kia
    const kho = k.build([[G.box(2.3, 1.5, 1.8, .06), C.white, 0, .75, 0], [G.box(2.5, .16, 2, .05), C.orange, 0, 1.56, 0], [G.box(1.5, 1.05, .06, .02), C.steel, 0, .58, .9], [G.box(1.4, .05, .03, .01), C.gray, 0, .35, .94], [G.box(1.4, .05, .03, .01), C.gray, 0, .6, .94], [G.box(1.4, .05, .03, .01), C.gray, 0, .85, .94], [G.box(.5, .5, .5, .04), C.wood, -.8, .25, 1.35], [G.box(.4, .4, .4, .04), C.wood, -.25, .2, 1.4]]);
    kho.position.set(4.6, Y, -.9);
    const lines = BX.map(x => k.path([[x, 2.75, BZ], [4.6, 1.8, -.9]], { lift: 1 })); lines.forEach(l => k.pipe(l, { r: .022, color: C.dark }));
    const khoL = k.explain(kho, 'Inventory', () => hung ? 'hung: picks up, then stays silent, no error.' : 'another service, answers in about 0.7 seconds.', { y: 1.95 });

    const N = 16, ppl = k.crowd(N), P = Array.from({ length: N }, () => ({ st: 0, x: 0, z: 0, w: 0, h: 0 })), cl = [C.yellow, C.pink, C.sky, C.mint, C.white];
    const slot = i => i < 9 ? [2.4 - i * .8, 1] : [-4 + (i - 9) * .8, 1.75];
    let mode = 'no', hung = false, limit = 2, q = [], next = .2, ok = 0, fb = 0, worst = 0, tone = 0;
    const stats = () => { k.stat('q', q.length, q.length > 5 ? 'bad' : ''); k.stat('ok', ok + fb, ''); k.stat('w', worst.toFixed(0) + ' s', worst > 6 ? 'bad' : 'good'); };
    const reset = () => { q = []; ok = fb = worst = 0; tone = 0; P.forEach((p, i) => { p.st = 0; ppl.hide(i); }); booths.forEach(b => { b.who = -1; b.l.text('Free').cls(''); k.state(b.b, null); }); stats(); };
    const setHung = h => { hung = h; tone = 0; k.state(kho, h ? 'dead' : null); khoL.text(h ? 'Inventory hangs' : 'Inventory').cls(h ? 'hot' : ''); if (h) k.puff([4.6, 2.1, -.9], { n: 14, color: [C.steel, '#66756f'], g: -.5, up: .8, size: .16, life: 1.4, grow: true }); };
    reset(); let said = 0;
    const add = () => { const i = P.findIndex(p => !p.st); if (i < 0) return; const p = P[i]; p.st = 1; p.x = -6; p.z = 1.6; p.w = 0; p.h = 0; ppl.color(i, cl[i % 5]); q.push(i); };
    const leave = (i, good) => { const p = P[i]; p.st = 3; ppl.color(i, good ? C.mint : C.orange); };

    return {
      fit: { center: [0, 1.5, 0], box: [11.8, 3.4, 4.4], az: .18, pol: 1.08, tall: { center: [0, 1.7, 0], box: [11.6, 3.8, 3.6], az: .1, pol: 1.02 } },
      stats: [['q', 'In line'], ['ok', 'Answered'], ['w', 'Longest wait']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Wait forever'], ['to', 'With timeout']], value: 'no' },
        { type: 'btn', id: 'hang', label: 'Inventory hangs', main: true },
        { type: 'btn', id: 'fix', label: 'Inventory recovers' },
        { type: 'range', id: 'limit', label: 'Time limit', min: 1, max: 8, value: 2, format: v => v + ' s' },
      ],
      hello: 'All running fine. Press “Inventory hangs” and watch the line.',
      on(id, v) {
        if (id === 'mode') { mode = v; said = 0; reset(); k.note(v === 'to' ? `No answer after ${limit} s? Hang up and tell the customer: “try again later”.` : 'No limit: hold on until they answer.'); }
        if (id === 'hang') { said = 0; reset(); setHung(true); k.note('Inventory picks up, then silence…'); }
        if (id === 'fix') { setHung(false); k.note('Inventory answers normally again, and the line shrinks.', 'good'); }
        if (id === 'limit') { limit = v; k.note(mode === 'to' ? (v > 2 ? `Waiting up to ${v} s: 3 phones can't keep up, the line still grows.` : `Wait up to ${v} s, then hang up.`) : 'Turn on “With timeout” to use this limit.', mode === 'to' && v > 2 ? 'bad' : ''); }
      },
      tick(dt, t) {
        next -= dt; if (next <= 0) { add(); next = 1; }
        for (const [b, B] of booths.entries()) {
          if (B.who < 0) { if (q.length && P[q[0]].x > -4.6) { B.who = q.shift(); B.t = 0; P[B.who].st = 2; P[B.who].b = b; } continue; }
          const p = P[B.who], there = Math.abs(p.x - BX[b]) + Math.abs(p.z - BZ) < .25;
          if (!there) continue;
          if (!B.t) k.pk.add({ path: lines[b], t: 0, v: 1.3, size: .13, color: C.yellow });
          B.t += dt;
          const dead = hung || p.h; if (hung) p.h = 1;
          if (!dead && B.t > .75 || p.h && !hung) { ok++; leave(B.who, true); k.pk.add({ path: lines[b], t: 0, v: 1.6, size: .13, color: C.mint, rev: true }); B.who = -1; B.t = 0; B.l.text('Free').cls(''); k.state(B.b, null); stats(); continue; }
          if (hung) {
            worst = Math.max(worst, B.t); B.l.text(B.t.toFixed(0) + ' s').cls(B.t > 2.5 ? 'hot' : 'yel');
            if (mode === 'to' && B.t >= limit) { fb++; leave(B.who, false); k.puff([BX[b], 1.6, BZ + .4], { color: C.orange, n: 6 }); B.who = -1; B.t = 0; B.l.text('Free').cls(''); if (said < 1) { said = 1; k.note('Time\'s up, hang up. The customer gets “try later” and the phone is free.', 'good'); } } else if (B.t > 2.5 && mode === 'no' && !B.hot) { k.state(B.b, 'hot'); }
          } else B.l.text('Busy').cls('good');
        }
        if (hung && mode === 'no' && said < 2 && q.length > 5) { said = 2; k.note('All 3 phones are held. Even unrelated questions can\'t get through.', 'bad'); }
        for (let i = 0; i < N; i++) {
          const p = P[i]; if (!p.st) continue; let tx, tz;
          if (p.st === 1) { const s = slot(q.indexOf(i)); tx = s[0]; tz = s[1]; p.w += dt; } else if (p.st === 2) { tx = BX[p.b]; tz = BZ; if (Math.abs(p.x - tx) > .3) tz = .35; } else { tz = 2.15; tx = p.z > 1.8 ? 7 : p.x; if (p.x > 5.8) { p.st = 0; ppl.hide(i); continue; } }
          const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz), s = Math.min(d, dt * 4.2); if (d > .01) { p.x += dx / d * s; p.z += dz / d * s; }
          const mv = d > .06; ppl.set(i, p.x, p.z, mv ? Math.atan2(dx, dz) : Math.PI, 1, Y + (mv ? Math.abs(Math.sin(t * 9 + i)) * .06 : 0) + (p.st === 2 && !mv ? .1 : 0));
        }
        if ((tone += dt) > .3) { tone = 0; stats(); k.stage.shadowFrames = 1; }
      },
    };
  },
};
