export default {
  real: 'Office building',
  map: [['Front desk', 'API gateway'], ['Badge check at the door', 'Authentication (JWT, API key)'], ['“Please head to Inventory”', 'Routing to a service'], ['The departments', 'Microservice']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'A building has many rooms. A receptionist sits at the door, checks your badge, asks who you\'re here to see and points you to the right room. The rooms don\'t have to guard their own doors.',
  kid: ['If the receptionist checked the badge, can the rooms stop locking their cabinets?',
    ['No, they still lock them. She only knows who you are. Which cabinets you may open, only that room knows.', '“Getting in the house doesn\'t mean you get the cake!”'],
    ['No. The gateway handles authentication, but authorization still lives in each service.', '“Why are there two auth-somethings?” Correct, but to Na the two words sound the same. Talk about the badge and the cabinet key.'],
    ['That\'s right. Once you\'re past the front door, you can enter any room and take anything.', '“So a thief who gets in takes everything?” That\'s why each room still has to keep its own key.']],
  gaps: [
    ['What if there\'s no receptionist?', 'Visitors have to remember every room, and every room needs someone to check badges.', 'Pick “No gateway”, then press “Let visitors in”.'],
    ['What if the receptionist is out sick?', 'Nobody can get into the building. So there are always a few on duty at once.'],
    ['If Inventory moves to another floor, will I get lost?', 'No. Only the receptionist needs to know the new spot.'],
  ],
  when: ['Many services, and the app should know only one address', 'Badge checks, rate limits and logs need to be in one place', 'You want to change services inside without the app noticing'],
  cost: ['One more hop adds a few milliseconds', 'If the gateway is down, everything is: run several copies', 'Business logic easily piles up there and makes a new bottleneck'],
  numbers: [['Added latency per request', '~1–10 ms'], ['Minimum copies running', '2 copies']],
  say: 'I put an API gateway as the single entry point for auth, rate limits, logs and routing. Services inside own their business logic and data permissions, and the gateway runs as several copies behind a load balancer.',
  deep: [
    ['How is it different from a load balancer?', 'An L7 load balancer can also pick a server by path. A gateway adds API chores: checking tokens, counting requests per client, combining calls and managing versions.'],
    ['With a gateway, do services still need permission checks?', 'Yes. The gateway finds out who you are, and the service still checks what you may do with that data. Don\'t trust the internal network.'],
    ['What is a BFF?', 'Backend for frontend: each kind of client (mobile, web) gets its own gateway that combines several calls into one that fits its screens.'],
  ],
  quiz: [
    { q: 'Which job should NOT go in the API gateway?', a: ['Checking the login token', 'Pricing after discounts', 'Limiting the number of requests'], ok: 1, why: 'Pricing is business logic, so it belongs in a service. The gateway only does work every request shares.' },
    { q: 'A system has exactly one gateway. What\'s the biggest risk?', a: ['If it breaks, nobody gets in', 'Services must change their IPs', 'The database needs more indexes'], ok: 0, why: 'A single entry point is also a single point of failure. Run several copies with health checks.' },
    { q: 'You split the Inventory service into two new ones. What changes in the mobile app?', a: ['Update it with both new addresses', 'Call both and merge the results', 'Nothing, the gateway handles that'], ok: 2, why: 'The app only knows the gateway\'s address. Changing the routing rules there is enough, and old app versions keep working.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, ROOMS = [['Orders', C.yellow], ['Inventory', C.orange], ['Accounts', C.purple]], X = [-3.6, 0, 3.6];
    k.platform(11.2, 6.6, '#ffeccb', Y);
    const rooms = ROOMS.map(([n, c], i) => {
      const r = k.build([[G.box(2.7, .1, 1.7, .04), c, 0, .05, 0], [G.box(2.7, 1.8, .12, .04), C.white, 0, .95, -.8], [G.box(.12, 1.8, 1.7, .04), C.white, -1.3, .95, 0], [G.box(.12, 1.8, 1.7, .04), C.white, 1.3, .95, 0], [G.box(2.9, .14, .5, .05), c, 0, 1.9, -.62],
        [G.box(1.1, .5, .5, .05), C.wood, -.35, .35, -.35], [G.box(.42, .3, .05, .02), C.dark, -.35, .78, -.4], [G.box(.36, .24, .02, .01), C.sky, -.35, .78, -.36, { f: 'glow' }], [G.box(.4, .9, .35, .03), C.steel, .9, .55, -.5]]);
      r.position.set(X[i], Y, -2);
      const s = k.sign(n, 1.9, .46, { bg: C.navy, fg: '#fff' }); r.add(s); s.position.set(0, 2.2, -.4);
      k.tap(r, () => k.note(`${n}: its own service, with its own database.`));
      return r;
    });
    const guards = X.map((x, i) => { const g = k.person(C.navy, { hat: 'cap', hatColor: C.red }); g.position.set(x + .95, Y, -.95); if (i === 1) g.rotation.z = .16; return g; });
    const zz = k.label(guards[1], 'No badge check', { y: 1.75, tone: 'hot' });
    // Cổng: vòm, quầy lễ tân, thanh chắn
    const gate = k.build([[G.box(.24, 1.9, .3, .06), C.blue, -1.05, .95, 0], [G.box(.24, 1.9, .3, .06), C.blue, .55, .95, 0], [G.box(2.1, .5, .36, .08), C.blue, -.25, 2.05, 0], [G.box(1.3, .75, .6, .07), C.white, 1.45, .38, .1], [G.box(1.45, .08, .72, .03), C.wood, 1.45, .79, .1], [G.box(.3, .22, .05, .02), C.dark, 1.75, .96, .1], [G.sph(.05, 8), C.mint, -1.05, 1.5, .17, { f: 'glow' }],
      [G.box(3.6, .5, .1, .04), C.steel, -3.1, .3, 0, { f: 'metal' }], [G.box(2.9, .5, .1, .04), C.steel, 3.7, .3, 0, { f: 'metal' }]]);
    gate.position.set(0, Y, .55);
    const gs = k.sign('Entrance', 1.5, .36, { bg: 'none', fg: '#fff' }); gate.add(gs); gs.position.set(-.25, 2.05, .2);
    const arm = k.build([[G.box(1.5, .1, .08, .03), C.white, .72, 0, 0], [G.box(.3, .11, .09, .03), C.red, .45, 0, 0], [G.box(.3, .11, .09, .03), C.red, 1.05, 0, 0]]); gate.add(arm); arm.position.set(-1, .85, .12);
    const rec = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); rec.position.set(1.45, Y + .12, .2);

    let mode = 'no', chk = 0, leak = 0, inside = 0;
    const N = 5, ppl = k.crowd(N), HX = [-2.6, -1.3, 0, 1.3, 2.7], HZ = 2.7, BAD = 4, goal = [[0, 1], [1, 2], [2, 0], [0, 2], [1]];
    const gl = k.explain(gate, 'Receptionist', () => mode === 'no' ? 'none yet, so every room has to guard its own door.' : 'checks your badge once, counts your visit, then points you to the right room.', { y: 1.75, x: 1.45 });
    const at = ppl.at, badL = k.label([0, 0, 0], 'No badge', { tone: 'hot' });
    const walk = (i, x, z, sp = 3) => { const a = at[i], x0 = a[0], z0 = a[2], d = Math.hypot(x - x0, z - z0), ry = Math.atan2(x - x0, z - z0); return k.tween(Math.max(80, d / sp * 1000), t => { ppl.set(i, x0 + (x - x0) * t, z0 + (z - z0) * t, ry, 1, Y + Math.abs(Math.sin(t * d * 4)) * .05); if (i === BAD) { badL.target[0] = at[i][0]; badL.target[2] = at[i][2]; } }, k.ease.lin); };
    badL.target[1] = Y + 1.6;
    const stats = () => { k.stat('chk', chk); k.stat('leak', leak, leak ? 'bad' : 'good'); k.stat('addr', mode === 'no' ? 3 : 1, mode === 'no' ? 'bad' : 'good'); };
    const reset = () => { gl.show(true); chk = leak = 0; zz.show(mode === 'no'); for (let i = 0; i < N; i++) { ppl.set(i, HX[i], HZ, Math.PI, 1, Y); ppl.color(i, i === BAD ? C.steel : [C.yellow, C.pink, C.mint, C.sky][i]); } badL.target[0] = HX[BAD]; badL.target[2] = HZ; badL.text('No badge').show(true); arm.rotation.z = 0; rooms.forEach(r => k.state(r, null)); stats(); };
    const guest = async (i, delay) => {
      await k.wait(delay);
      if (mode === 'gw') {
        if (i === BAD) gl.show(false); await walk(i, -.25, 1.25); chk++; stats(); await k.wait(260);
        if (i === BAD) { badL.text('Turned away'); k.puff([-.25, 1.4, 1.1], { color: C.red, n: 10 }); k.note('No badge means you stop at the door, and no room gets bothered.', 'good'); await walk(i, 4.4, 2.8); gl.show(true); return; }
        k.move(arm, { rz: 1.35 }, 200); await walk(i, -.25, -.1); k.move(arm, { rz: 0 }, 250);
      }
      for (const [n, r] of goal[i].entries()) {
        await walk(i, X[r] + (n ? .5 : -.2), -.75);
        if (mode === 'no') { if (i === BAD) { leak++; stats(); k.state(rooms[r], 'hot'); zz.show(false); badL.text('Got into Inventory'); k.note('The guard at Inventory forgot to check the badge, so a stranger got in.', 'bad'); } else { chk++; stats(); k.puff(guards[r], { color: C.yellow, n: 4, up: 2 }); await k.wait(380); } }
        await walk(i, X[r] + .15 + n * .4, -1.65); await k.wait(300);
        if (i === BAD) return; await walk(i, X[r] + (n ? .5 : -.2), -.75);
      }
      const x = X[goal[i].at(-1)] - .6 + i * .25; await walk(i, x, -.4); inside++;
    };
    const go = () => k.run(async () => {
      reset(); inside = 0; k.note(mode === 'no' ? 'Each visitor stops at two rooms, and each room checks the badge all over again.' : 'One badge check at the door, then straight to the room you need.');
      await Promise.all([0, 1, 2, 3, 4].map(i => guest(i, i * (mode === 'gw' ? 750 : 320))));
      await k.wait(700);
      k.note(mode === 'no' ? `Badge checks: ${chk} for 4 visitors, and one still slipped in. The app has to remember 3 addresses.` : `Badge checks: ${chk}, and nobody slipped in. The app remembers just one address.`, mode === 'no' ? 'bad' : 'good');
    });
    const setMode = m => { mode = m; const g = m === 'no' ? 'ghost' : null; k.state(gate, g); k.state(arm, g); rec.visible = gs.visible = m === 'gw'; guards.forEach(p => { p.visible = m === 'no'; }); zz.show(m === 'no'); gl.y = m === 'no' ? .75 : 1.75; gl.text(m === 'no' ? 'No receptionist' : 'Receptionist'); k.run(async () => reset()); };
    setMode('no');

    return {
      fit: { center: [0, 1, 0], box: [10.6, 2.6, 6.2], az: .22, pol: .98, tall: { box: [10.8, 2.6, 5.2], az: .1, pol: .88 } },
      stats: [['chk', 'Badge checks'], ['leak', 'Strangers in'], ['addr', 'Addresses in app']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'No gateway'], ['gw', 'With gateway']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Let visitors in', main: true },
      ],
      hello: 'Press “Let visitors in” and watch the person in gray.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'gw' ? 'One door checks everyone\'s badge. Let the visitors in again.' : 'Every room checks for itself. Watch the person in gray.'); } if (id === 'go') go(); },
      tick(dt, t) { guards[1].rotation.z = .14 + Math.sin(t * 1.6) * .05; },
    };
  },
};
