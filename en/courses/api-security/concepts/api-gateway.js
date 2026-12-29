export default {
  real: 'A building with six counters',
  map: [['A shared ground-floor lobby', 'API gateway'], ['Tickets and call counts in the lobby', 'Token check, rate limit'], ['Sends you to the right floor', 'Routing to services'], ['Counter asks “is this yours?”', 'Services check permissions on data']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The building has six counters, each with its own street door, and one guard dozes off. So build one shared lobby: check tickets in one place, count visits, then send you up to the right floor.',
  kid: ['The lobby checked my ticket. Why does the counter ask too?',
    ['The lobby only knows a ticket is real. Only the counter has the book of who owns each locker.', '“A ticket doesn\'t open a friend\'s locker!”'],
    ['Because the gateway handles authentication, while authorization on data lives in the service.', '“Those two sound the same!” Correct, but Na can\'t tell them apart. Talk about the ticket and the locker book.'],
    ['Because the counter doesn\'t trust the lobby, so it makes you show your ticket all over again.', '“So why have a lobby?” The counter asks something else: is the locker you want yours?']],
  gaps: [
    ['What if the lobby breaks?', 'All six counters work but nobody gets in. So build two or three lobby entrances, and if one breaks, use another.', 'Pick “One lobby”, then press “Lobby breaks”.'],
    ['If a counter moves floors, will I get lost?', 'No. You just say the counter\'s name. The lobby board gets the new spot and points the way.', 'Pick “One lobby”, then press “Move counter”.'],
    ['What if someone climbs in the back door to a counter?', 'Brick up the back doors. And the counter still asks who they are and whether they may do this.'],
  ],
  when: ['Many services, while app and web should know just one address', 'You want one way to check tickets, count calls and log', 'Services often split, merge or move while old apps must keep working'],
  cost: ['Every call takes one extra hop', 'A broken lobby jams the whole building, so run several copies', 'Put business logic here and every team waits on each other'],
  numbers: [['Added delay per call (estimate)', '~1 to 10 ms'], ['Copies to run', '≥ 2, two zones'], ['Places writing ticket rules', '6 down to 1']],
  say: 'The gateway is the only way in: it checks tokens, limits calls, logs and routes, so I can move or split services without the app knowing. It answers “who are you”, while the service checks “is this locker yours”. The cost is an extra hop and a single point of failure: run copies, keep business logic out, block side doors.',
  deep: [
    ['Someone inside calls a service directly, skipping the gateway?', 'Lock down the network so services accept only the gateway and known services, plus mTLS (both sides show certificates, chapter 8) to know who\'s calling. The gateway must strip any identity headers the client sent before adding its own. Critical services should recheck the token.'],
    ['How is a BFF different from an API gateway?', 'A gateway does work common to all calls. A BFF is a layer per screen type (app, web) that combines calls and trims data to fit, owned by that screen\'s team. It can sit behind the gateway or be that screen\'s own gateway. For web, it also holds the token so the browser only keeps a cookie.'],
    ['How do you keep the gateway from being a bottleneck?', 'Keep it stateless and run several copies. Put call counters in shared storage, and decide in advance whether a dead counter store lets calls in or blocks them. Give each service its own timeout and connection limit, so one slow counter can\'t drag the building down.'],
  ],
  quiz: [
    { q: 'A customer with a valid token asks to see locker 13, not theirs. Where is it right to block?', a: ['At the locker service, which knows owners', 'At the gateway, since every call passes it', 'In the app, hiding lockers that aren\'t theirs'], ok: 0, why: 'Only the locker service has the book of whose locker is whose. The gateway knows if a token is real, not who owns what. Hiding in the app still leaves the API open to direct calls.' },
    { q: 'A service trusts the X-User-Id header the gateway adds. What if a client writes that header itself?', a: ['Fine, TLS already seals the headers', 'Fine, the gateway adds another line', 'Dangerous, unless the gateway removes it'], ok: 2, why: 'TLS only covers the road, not what the client writes. A second header line means the service may read the client\'s one. Remove first, then add.' },
    { q: 'The Reports service hangs for 30 seconds and slows the whole app, though one screen uses it. What do you fix at the gateway?', a: ['Raise the shared timeout to 60 seconds', 'Give it its own timeout and connections', 'Move report calculation into the gateway'], ok: 1, why: 'Hung calls hog the gateway\'s connections, so other services jam too. A longer timeout jams longer, and adding business logic makes the gateway a bottleneck.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, FH = 1.45, W = 3.8, N = 6, S = .8, PRY = 5, BAD = 4;
    const NAME = ['Lockers', 'Billing', 'Messages', 'Customers', 'Support', 'Partners'], TINT = [C.yellow, C.mint, C.sky, C.pink, C.purple, C.orange];
    // Chỗ số s: chẵn bên trái, lẻ bên phải; 0-1 tầng trệt, 2-3 tầng hai, 4-5 tầng ba
    const side = s => s % 2 ? 1 : -1, CX = s => side(s) * 2.2, FY = s => Y + .12 + (s >> 1) * FH, foot = s => side(s) * [4.45, 5.05, 5.65][s >> 1];
    k.platform(11.8, 5.6, '#ece3cf', Y).position.z = .55;
    // Tòa nhà cắt đôi: sàn, tường sau, tường ngăn, mái
    k.build(() => { const p = [[G.box(7.7, 3 * FH + .1, .12, .03), '#e9e4d6', 0, Y + 1.5 * FH, -2], [G.box(7.95, .16, 2.3, .04), C.blue, 0, Y + 3 * FH + .14, -.95]]; for (let f = 0; f < 3; f++) p.push([G.box(7.7, .12, 2.1, .03), C.gray, 0, Y + .06 + f * FH, -.95]); for (const x of [-W, W]) p.push([G.box(.12, 3 * FH, 1.05, .03), C.white, x, Y + 1.5 * FH, -1.45], [G.box(.14, 3 * FH, .14, .03), C.white, x, Y + 1.5 * FH, .02]); return p; });
    // Sáu lối vào từ phố: cầu thang ngoài trời
    const stairs = k.build(() => { const p = []; for (let s = 0; s < 6; s++) { const n = [2, 7, 13][s >> 1], a = foot(s), b = side(s) * (W + .05), h = FY(s) - Y; for (let j = 0; j < n; j++) { const q = (j + .5) / n; p.push([G.box(Math.abs(a - b) / n + .05, .07, .66, .02), TINT[s], a + (b - a) * q, Y + h * (j + 1) / n - .03, -.42]); } } return p; });
    // Thang máy kính ở giữa, và gạch xây kín sáu cửa
    const lift = k.build(() => [[G.cyl(.52, .52, 3 * FH - .05, 28), '#dcecf2', 0, Y + 1.5 * FH + .08, -.7, { f: 'glass' }], ...[0, 1, 2].map(f => [G.torus(.53, .04), C.steel, 0, Y + .2 + f * FH, -.7, { rx: Math.PI / 2 }])]);
    const bricks = k.build(() => { const p = []; for (let s = 0; s < 6; s++) { p.push([G.box(.1, FH - .16, .84, .02), '#c98d6b', side(s) * W, FY(s) + FH / 2 - .06, -.46]); for (let j = 0; j < 4; j++) p.push([G.box(.115, .025, .84, .005), '#e7cdb8', side(s) * W, FY(s) + .2 + j * .26, -.46]); } return p; });
    // Sáu quầy: bàn, người trực, biển tên
    const desks = k.many([[G.box(1.25, .5, .4, .05), '#ffffff', 0, .25, 0], [G.box(1.35, .06, .5, .02), '#cfc7b4', 0, .52, 0], [G.box(.3, .22, .04, .02), C.navy, .35, .66, 0]], N), staff = k.crowd(N, TINT), signs = NAME.map((n, i) => k.sign(n, 1.9, .38, { bg: TINT[i], fg: C.navy })), where = [0, 1, 2, 3, 4, 5];
    const seat = (v, x, y, z = 0) => { desks.set(v, x, y, -1.15 + z); staff.set(v, x - .25, -1.5 + z, 0, S, y); signs[v].position.set(x, y + .06, .13 + z); };
    NAME.forEach((_, v) => desks.color(v, TINT[v]));
    // Bảo vệ ở từng cửa: sáu người sáu kiểu, một người ngủ
    const GX = s => side(s) * (W - .42), guards = k.crowd(N, [C.navy, C.wood, C.blue, C.steel, C.woodDark, C.navy]), ASK = ['Paper pass?', 'Phone no.?', 'Password?', '', 'Green card?', 'Name?'], NAP = 3;
    const doze = k.person(C.navy, { hat: 'cap', hatColor: C.steel }); doze.scale.setScalar(S); doze.position.set(GX(NAP) + .1, FY(NAP), .02);
    // Sảnh chung: cổng vòm, bàn, cô trực
    const hall = k.build([[G.box(.24, 1.5, .3, .05), C.navy, -.85, .75, 0], [G.box(.24, 1.5, .3, .05), C.navy, .85, .75, 0], [G.box(2.3, .56, .36, .07), C.navy, 0, 1.68, 0], [G.box(1.46, .03, 2.4, .01), C.yellow, 0, .015, -.45], [G.box(.56, .56, .36, .05), C.white, 1.3, .28, 1], [G.box(.66, .06, .46, .02), C.wood, 1.3, .59, 1]]); hall.position.set(0, Y, 1.35);
    const beam = k.sign('Shared lobby', 2.1, .46, { bg: 'none', fg: '#fff' }); hall.add(beam); beam.position.set(0, 1.68, .2);
    const host = k.person(C.mint, { hat: 'cap', hatColor: C.navy }); host.position.set(1.3, Y, 1.98); host.scale.setScalar(.85);

    let mode = 'no', leak = 0, inn = 0, seen = 0, all = 5;
    // Khách: người thứ 5 không có vé, người thứ 6 có vé thật mà đòi mở tủ của người khác
    const ppl = k.crowd(N, [C.yellow, C.pink, C.sky, C.mint, C.steel, C.orange]), at = ppl.at, WANT = [1, 2, 5, 4, 3, 0], STREET = [2.05, -2.6, 3.45, -4.1, 4.9, -5.2], P = [0, 0, 0];
    const bub = Array.from({ length: N }, () => k.label([0, 0, 0], '').show(false)), tag = k.label([0, 0, 0], 'No ticket', { tone: 'hot' });
    const tell = (i, t, tone = '') => { const a = at[i]; bub[i].target = [a[0], a[1] + 1.05, a[2]]; bub[i].text(t).cls(tone).show(true); };
    const walk = (i, x, y, z, v = 3.6) => { const [x0, y0, z0] = at[i], d = Math.hypot(x - x0, y - y0, z - z0), ry = Math.abs(x - x0) + Math.abs(z - z0) < .05 ? Math.PI : Math.atan2(x - x0, z - z0); return k.tween(Math.max(60, d / v * 1000), t => { ppl.set(i, x0 + (x - x0) * t, z0 + (z - z0) * t, ry, S, y0 + (y - y0) * t + Math.abs(Math.sin(t * d * 4)) * .04); if (i === BAD) { const q = tag.target, a = at[i]; q[0] = a[0]; q[1] = a[1] + 1.05; q[2] = a[2]; } }, k.ease.lin); };
    const stats = () => { k.stat('rule', mode === 'no' ? 6 : 1, mode === 'no' ? 'bad' : 'good'); k.stat('leak', leak, leak ? 'bad' : ''); k.stat('in', `${inn} / ${all}`); beam.set(mode === 'no' || !seen ? 'Shared lobby' : `${seen} checked`); };
    const line = () => { for (let i = 0; i < N; i++) { bub[i].show(false); const x = mode === 'no' ? STREET[i] : -.3 - i * .78; ppl.set(i, x, mode === 'no' ? 2.75 : 2.7, mode === 'no' ? Math.PI : i ? 1.57 : Math.PI, S, Y); } const a = at[BAD]; tag.target[0] = a[0]; tag.target[1] = a[1] + 1.05; tag.target[2] = a[2]; tag.text('No ticket').show(true); };
    const reset = () => { leak = inn = seen = 0; all = 5; k.state(hall, mode === 'no' ? 'ghost' : null); NAME.forEach((_, v) => seat(v, CX(where[v]), FY(where[v]))); nap.show(mode === 'no'); line(); stats(); };
    const nap = k.explain(doze, 'Dozing off', 'this door has no check, and nobody knows to fix it.', { y: .62, x: 1.25, tone: 'hot' });
    const hl = k.explain(hall, 'Shared lobby', () => mode === 'no' ? 'not there yet, so every door checks on its own.' : 'checks tickets, counts visits, points to the floor. Doesn\'t know who owns which locker.', { y: -.15, z: 1.05 });
    const ll = k.explain(lift, 'Elevator', 'routing: reads the counter name on the slip and takes it there.', { y: Y + 3 * FH + .3, z: -.7 });
    const sl = k.explain(stairs, 'Six entrances', 'the app must remember six addresses, each checking tickets its own way.', { y: 1.7, x: -5.2, z: -.4 });
    k.tap(desks.mesh, () => k.note('Each counter is a service, with its own database and permission book.')); signs.forEach((s, i) => k.tap(s, () => k.note(`${NAME[i]}: its own service, and must still ask “may you do this?”.`)));
    const floor = s => ['GF', 'hai', 'ba'][s >> 1];
    // Đi cửa riêng: s là cửa khách nhớ, có thể đã cũ
    const byDoor = async (i, s, delay) => {
      await k.wait(delay); await walk(i, foot(s) + side(s) * .15, Y, -.42); await walk(i, side(s) * (W + .15), FY(s), -.42);
      if (s === NAP) { if (i === BAD) { await walk(i, CX(s) + .1, FY(s), -.72); leak++; tag.text('Slipped in'); stats(); k.puff([CX(s), FY(s) + 1, -.4], { color: C.red, n: 10 }); k.note('The guard dozes off and someone with no ticket walks in.', 'bad'); return true; } }
      else { tell(i, ASK[s]); await k.wait(560); bub[i].show(false); }
      await walk(i, CX(s) + .1, FY(s), -.72); return false;
    };
    const byHall = async (i, v, delay) => {
      await k.wait(delay); await walk(i, 0, Y, 2.05, 4.6); await k.wait(170); seen++; stats();
      if (i === BAD) { tag.text('Turned away'); k.puff([0, 1.3, 1.9], { color: C.red, n: 10 }); k.note('No ticket: stopped in the lobby, no counter bothered.', 'good'); await walk(i, 1.4, Y, 3.05); await walk(i, 5.1, Y, 2.7); return; }
      const s = where[v]; await walk(i, 0, Y, -.62, 4.6); await walk(i, 0, FY(s), -.62, 4); await walk(i, CX(s) + .1, FY(s), -.72, 4); inn++; stats();
    };
    const go = () => k.run(async () => {
      reset();
      if (mode === 'no') {
        k.note('Six counters, six doors, six guards asking in six ways.');
        await Promise.all(WANT.map((v, i) => byDoor(i, where[v], i === BAD ? 1500 : i * 260).then(bad => { if (!bad) { inn++; stats(); } })));
        await k.wait(900); k.note('Ticket rules written in 6 places. One forgets and someone slips in.', 'bad'); return;
      }
      k.note('One way in: check the ticket, count, send to the floor.');
      await Promise.all(WANT.map((v, i) => byHall(i, v, i * 720))); await k.wait(250);
      tell(PRY, 'Is this yours?', 'hot'); k.note('A real ticket asking for someone else\'s locker. The counter must block it.'); await k.wait(2100); bub[PRY].show(false);
      k.note('Tickets checked in one place, nobody slips in. Locker rights are still checked at the counter.', 'good');
    });
    const shift = () => k.run(async () => {
      reset(); all = 1; for (let i = 1; i < N; i++) ppl.hide(i); tag.show(false); stats();
      const a = 2, b = 5, sa = where[a], sb = where[b]; k.note('Messages swaps places with Partners.');
      await k.tween(1300, t => { const m = Math.sin(t * Math.PI) * 1.5, x0 = CX(sa), y0 = FY(sa), dx = CX(sb) - x0, dy = FY(sb) - y0; seat(a, x0 + dx * t, y0 + dy * t, m); seat(b, x0 + dx * (1 - t), y0 + dy * (1 - t), m * .5); }); where[a] = sb; where[b] = sa;
      if (mode === 'no') { ppl.set(0, STREET[1], 2.75, Math.PI, S, Y); k.note('The customer still remembers the old Messages door.'); await byDoor(0, sa, 200); tell(0, 'Oops, wrong one!', 'hot'); k.note('The app has the old address hard-coded and gets lost. Fix the app and wait for everyone to update.', 'bad'); return; }
      k.note(`Just fix the lobby board: Messages is now on floor ${floor(sb)}.`); await k.wait(500); await byHall(0, a, 0); k.note('The customer uses the old door and still reaches the right counter. Never notices.', 'good');
    });
    const broke = () => k.run(async () => {
      reset();
      if (mode === 'no') { k.puff([foot(0), 1, -.4], { color: C.red, n: 12 }); await walk(1, foot(0) - .15, Y, -.42); await walk(1, -W - .4, FY(0), -.42); tell(1, 'Door stuck', 'hot'); k.note('No lobby yet. One stuck door shuts just one counter, and five still serve.'); return; }
      k.state(hall, 'hot'); beam.set('Broken'); k.puff([0, 1.8, 1.5], { color: [C.red, C.steel], n: 20 }); k.shake(hall, 600); k.note('The lobby\'s down. All six counters are fine but nobody gets in.', 'bad');
      await walk(0, 0, Y, 2.3); tell(1, 'All jammed!', 'hot'); k.stat('in', '0 / 5', 'bad'); await k.wait(2600); k.note('So run at least two lobbies in two places: if one fails, one remains.');
    });
    const setMode = m => { mode = m; const g = m === 'gw'; lift.visible = bricks.visible = host.visible = beam.visible = g; stairs.visible = doze.visible = !g; for (let s = 0; s < 6; s++) if (g || s === NAP) guards.hide(s); else guards.set(s, GX(s), .02, 0, S, FY(s)); hl.text('No lobby').show(!g); ll.show(g); sl.show(!g); k.run(async () => reset()); };
    setMode('no');

    return {
      fit: { center: [0, 2.2, .3], box: [11.4, 4.9, 4.2], az: .08, pol: 1.32, tall: { box: [11.4, 4.8, 3], az: .03, pol: 1.3 } },
      stats: [['rule', 'Ticket checks'], ['leak', 'Slipped in'], ['in', 'Reached']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Six doors'], ['gw', 'One lobby']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Let them in', main: true },
        { type: 'btn', id: 'shift', label: 'Move counter' },
        { type: 'btn', id: 'broke', label: 'Lobby breaks' },
      ],
      hello: 'Press “Let them in” and watch the one with no ticket.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'gw' ? 'Brick up six doors, open one lobby. Let them in again.' : 'Each counter has its own door. Try letting people in.'); } if (id === 'go') go(); if (id === 'shift') shift(); if (id === 'broke') broke(); },
      tick(dt, t) { doze.rotation.z = -.2 + Math.sin(t * 1.5) * .05; },
    };
  },
};
