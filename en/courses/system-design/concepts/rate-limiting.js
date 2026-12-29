export default {
  real: 'Park gate',
  map: [['Token tube at the gate', 'Token bucket'], ['Machine dropping tokens steadily', 'Refill rate (requests/s)'], ['How many tokens the tube holds', 'Burst: the rush allowed'], ['Out of tokens, come back later', 'HTTP 429 + Retry-After']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'You need a ticket to play. The tube drops a few every second, and if they\'re all taken you wait for new ones. So one kid can\'t hog the slide.',
  kid: ['I\'m a good kid, why count my tickets too?',
    ['The gate can\'t tell who\'s good. Counting for all means nobody hogs it.', '“Fair! Everyone gets to play.”'],
    ['Because each client has its own token quota, and going over gets rejected.', '“Who\'s Ms. Quota?” Correct, but Na doesn\'t see why count. Talk about the slide.'],
    ['Because good kids should wait even longer, to give the naughty ones room.', '“That\'s weird!” It\'s not about giving way. Everyone is counted the same.']],
  gaps: [
    ['Out of tickets, do you get thrown out?', 'No. The gate just tells you to wait a few seconds and come back.', 'Pick “With tokens”, then press “Burst of 20”.'],
    ['Why let the tube hold many tickets at once?', 'So someone who rarely comes can go a few times in a row without waiting.', 'Drag “Tube size”, then press “Burst of 20”.'],
    ['What if there are ten gates, each counting alone?', 'One person walking all ten gates gets ten times more. Count in one shared book.'],
  ],
  when: ['Public APIs, to block spam and bots', 'Logins and one-time codes (OTP): stop password guessing', 'Sharing fairly, so one client can\'t take it all'],
  cost: ['Set it too low and real users get blocked', 'Many servers must count together, usually in Redis', 'If Redis is slow or down, you must choose to allow or block'],
  numbers: [['Status code when over the limit', '429'], ['Example limit for one user', '~10 requests/s'], ['Added delay counting in Redis', '~1 ms']],
  say: 'I rate limit at the gateway by user or API key with a token bucket in Redis: a small burst is allowed, the average stays steady. Over that, return 429 with Retry-After.',
  deep: [
    ['How does token bucket differ from sliding window?', 'A token bucket allows bursts up to bucket size then settles, storing just 2 numbers. A sliding window log counts exactly but uses memory. The counter version is lighter and approximate.'],
    ['What\'s the hole in a fixed window?', 'A user uses up the limit at the end of one minute, then again at the start of the next, doubling it in seconds.'],
    ['With 20 servers, how do you count correctly?', 'Count in Redis with a Lua script, so reading and subtracting is one step. For more speed, split the limit per server and accept some drift.'],
  ],
  quiz: [
    { q: 'A user can burst 10, refills 2 per second, and has all 10. They send 15 at once. What happens?', a: ['2 pass, 13 blocked', '10 pass, 5 blocked', 'All 15 pass'], ok: 1, why: 'With 10 in hand, 10 pass at once. The other 5 get 429 since no more has refilled yet.' },
    { q: 'Ten servers each count in RAM with a limit of 100 per minute. What\'s the problem?', a: ['One user can make up to 1,000 calls', 'Every user gets only 10 calls', 'The servers will report duplicate counters'], ok: 0, why: 'The load balancer spreads calls over 10 servers, each allowing 100. You need a shared counter.' },
    { q: 'What should an OTP-sending API limit by?', a: ['Only the total for the whole system', 'Only by time of day', 'By phone number and by IP'], ok: 2, why: 'By number so nobody gets flooded, by IP so one machine can\'t sweep many numbers.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, GX = -.4, MAX = 12;
    k.platform(12.4, 4.8, '#fff0cc', Y);
    // Cổng xoay
    const gate = k.build([[G.box(.5, 1.05, .5, .1), C.blue, 0, .53, -.75], [G.box(.5, 1.05, .5, .1), C.blue, 0, .53, .85], [G.box(.24, 2.3, .24, .05), C.white, 0, 1.15, -.98], [G.box(.24, 2.3, .24, .05), C.white, 0, 1.15, 1.08], [G.box(.5, .56, 2.5, .08), C.blue, 0, 2.45, .05], [G.sph(.05, 8), C.mint, .2, 1.1, .85, { f: 'glow' }]]);
    gate.position.set(GX, Y, 0);
    const spin = k.build([[G.cyl(.07, .07, .9, 12), C.steel, 0, 0, 0, { f: 'metal' }], [G.box(.07, .07, .62, .02), C.gray, 0, .1, .3, { f: 'metal' }], [G.box(.07, .07, .62, .02), C.gray, .27, .1, -.16, { ry: 2.09, f: 'metal' }], [G.box(.07, .07, .62, .02), C.gray, -.27, .1, -.16, { ry: -2.09, f: 'metal' }]]); spin.position.set(GX, Y + .6, -.3);
    // Ống thẻ và máy rót
    const TX = -2.5, TZ = -1.35, TY = Y + 1.3, DY = .13, tokens = k.many(G.cyl(.4, .4, .11), MAX, { color: C.yellow });
    k.build([[G.cyl(.6, .72, 1.24), C.blue, TX, Y + .62, TZ], [G.cyl(.62, .62, .1), C.white, TX, Y + 1.24, TZ], [G.box(.14, 3.5, .14, .04), C.steel, TX - .75, Y + 1.75, TZ - .3, { f: 'metal' }], [G.box(1.1, .3, .5, .08), C.red, TX - .3, Y + 3.45, TZ - .15], [G.cyl(.2, .13, .3), C.steel, TX, Y + 3.2, TZ, { f: 'metal' }]]);
    const tube = k.mesh(G.cyl(.5, .5, 1), '#ffffff', { opacity: .3, rough: .05 }), rim = k.build([[G.torus(.5, .045), C.red, 0, 0, 0, { rx: Math.PI / 2 }]]); tube.position.set(TX, 0, TZ);
    const drop = k.build([[G.cyl(.4, .4, .11), C.yellow, 0, 0, 0]]); drop.visible = false;
    // Máy chủ bên trong
    const srv = k.server({ h: 1.9, w: 1.2 }); srv.position.set(4.7, Y, -.5); srv.rotation.y = -.35;
    k.tree(1.1).position.set(2.4, Y, -1.8); k.tree(.8).position.set(5.6, Y, 1.7); k.tree(.9).position.set(-5.5, Y, -1.8);

    let mode = 'off', rate = 2, size = 5, tok = 5, ok = 0, no = 0, burst = 0, next = .4, load = 0, hot = false, flash = 0, free = 0, dirty = true, showT = -1;
    const N = 34, ppl = k.crowd(N), P = Array.from({ length: N }, () => ({ st: 0, x: 0, z: 0 })), colors = [C.yellow, C.pink, C.sky, C.orange, C.white];
    const no429 = k.label([GX, 3.35, .4], '429', { tone: 'hot' }).show(false);
    const tl = k.explain(rim, 'Token tube', () => mode === 'off' ? 'not used, anyone gets in.' : `holds up to ${size} tokens, adds ${rate} per second.`, { y: .5 });
    k.explain(srv, 'Server', 'can handle about 5 requests a second.', { y: 2.2 });
    k.tap(gate, () => k.note('Gate: each entry takes one token. No token means a 429.'));
    const drawTok = () => { const n = mode === 'on' ? Math.floor(tok) : 0; if (n === showT) return; showT = n; for (let i = 0; i < MAX; i++) tokens.set(i, TX, TY + .08 + i * DY, TZ, i < n ? 1 : 0); k.stat('tok', mode === 'on' ? n : '∞', mode === 'on' && n < 1 ? 'bad' : ''); k.stage.shadowFrames = 1; };
    const layout = () => { const h = size * DY + .1; tube.scale.y = h; tube.position.y = TY + h / 2; rim.position.set(TX, TY + h, TZ); tok = Math.min(tok, size); showT = -1; drawTok(); };
    const stats = () => { k.stat('ok', ok, 'good'); k.stat('no', no, no ? 'bad' : ''); };
    const spawn = () => { const i = P.findIndex(p => !p.st); if (i < 0) return; const p = P[i]; p.st = 1; p.x = -6; p.z = .05 + (Math.random() - .5) * .3; ppl.color(i, colors[(ok + no + i) % 5]); };
    const reset = () => { ok = no = burst = 0; tok = size; load = 0; hot = false; P.forEach((p, i) => { p.st = 0; ppl.hide(i); }); k.state(srv, null); no429.show(false); drop.visible = false; stats(); drawTok(); };
    const setMode = m => { mode = m; tube.visible = m === 'on'; k.state(rim, m === 'on' ? null : 'ghost'); tl.text(m === 'on' ? 'Token tube' : 'No tokens yet'); showT = -1; k.run(async () => reset()); };
    layout(); setMode('off');

    return {
      fit: { center: [-.2, 1.5, 0], box: [11.6, 3.7, 4.2], az: .2, pol: 1.08, tall: { box: [11, 3.6, 3.4], az: .12, pol: 1.02 } },
      stats: [['tok', 'Tokens left'], ['ok', 'Let in'], ['no', 'Blocked (429)']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'No limit'], ['on', 'With tokens']], value: 'off' },
        { type: 'btn', id: 'burst', label: 'Burst of 20', main: true },
        { type: 'range', id: 'rate', label: 'Refill per second', min: 1, max: 6, value: 2 },
        { type: 'range', id: 'size', label: 'Tube size', min: 2, max: MAX, value: 5 },
      ],
      hello: 'Press “Burst of 20” with no limit yet.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'on' ? 'Now each request costs one token. Burst 20 again.' : 'Nothing stops anyone now. Try a burst of 20.'); }
        if (id === 'burst') { burst = Math.min(20, burst + 20); next = 0; k.note(mode === 'off' ? '20 requests rush in at once, and nothing stops them.' : '20 requests rush in. With a token they get in, without one they turn back.'); }
        if (id === 'rate') { rate = v; k.note(`Long-run average: at most ${v} requests a second.`); }
        if (id === 'size') { size = v; layout(); k.note(`Quiet times save up ${v} tokens, so bursts of up to ${v} pass.`); }
      },
      tick(dt, t) {
        if (mode === 'on') { tok = Math.min(size, tok + dt * rate); drawTok(); }
        next -= dt; if (next <= 0) { spawn(); if (burst > 0) { burst--; next = .13; dirty = true; } else next = 1.5; }
        load *= Math.exp(-dt * .9);
        for (let i = 0; i < N; i++) {
          const p = P[i]; if (!p.st) continue;
          const bob = Math.abs(Math.sin(t * 9 + i)) * .06; let ry = Math.PI / 2;
          if (p.st === 1) {
            p.x += dt * 3.4;
            if (p.x >= GX - .55) {
              if (mode === 'off' || tok >= 1) {
                p.st = 2; ok++; load++; free = .3;
                if (mode === 'on') { tok -= 1; drawTok(); drop.visible = true; drop.position.set(TX, TY, TZ); flash = .35; }
              } else { p.st = 3; no++; ppl.color(i, C.red); no429.show(true); free = 0; p.t = .9; }
              stats();
            }
          } else if (p.st === 2) { p.x += dt * 3.4; if (p.x > GX + 1) p.z += (-.1 - p.z) * dt * 2; if (p.x > 3.9) { p.st = 0; ppl.hide(i); continue; } } else { p.z += (1.75 - p.z) * dt * 4; if (p.z > 1.2) p.x -= dt * 3.4; ry = p.z > 1.2 ? -Math.PI / 2 : 0; p.t -= dt; if (p.t <= 0 && p.t > -1) { no429.show(false); p.t = -2; } if (p.x < -5.8) { p.st = 0; ppl.hide(i); continue; } }
          ppl.set(i, p.x, p.z, ry, 1, Y + bob);
        }
        if (free > 0) { free -= dt; spin.rotation.y += dt * 9; }
        if (flash > 0) { flash -= dt; const q = 1 - flash / .35; drop.position.set(TX + (GX - TX) * q, TY + .2 + Math.sin(q * 3.14) * .8 + q * .4, TZ + (-.4 - TZ) * q); drop.rotation.x = q * 6; if (flash <= 0) drop.visible = false; }
        const h = load > 7; if (h !== hot) { hot = h; k.state(srv, h ? 'hot' : null); if (h) k.note('The server is swamped: everyone is slow, even polite users.', 'bad'); }
        if (hot) { srv.position.x = 4.7 + Math.sin(t * 60) * .035; if (Math.random() < dt * 8) k.puff([4.7, 2.3, -.5], { n: 1, color: C.steel, g: -.6, up: .6, spread: .3, size: .18, life: 1.2, grow: true }); }
        if (dirty && burst === 0 && !P.some(p => p.st === 1 && p.x > -5)) { dirty = false; if (mode === 'on') k.note(`In: ${ok}, blocked: ${no}. The server stays relaxed.`, 'good'); }
      },
    };
  },
};
