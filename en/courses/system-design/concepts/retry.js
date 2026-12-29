// Mô phỏng 12 khách gọi lại một tổng đài vừa sập. Trả về mỗi nhịp: ai gọi, ai được nghe.
const N = 12, T = 16, CAP = 4;
export function simulate(mode, rand = Math.random) {
  const at = Array(N).fill(0), n = Array(N).fill(0), done = Array(N).fill(false), out = []; let calm = false;
  for (let t = 0; t < T; t++) {
    const who = at.map((a, i) => !done[i] && a === t ? i : -1).filter(i => i >= 0);
    // Tổng đài sập tới nhịp 3 và chỉ đứng dậy được sau một nhịp đỡ đông.
    if (t >= 3 && who.length <= CAP + 2) calm = true;
    const ok = t >= 3 && calm ? who.slice(0, CAP) : [];
    ok.forEach(i => { done[i] = true; });
    for (const i of who) if (!done[i]) { const cap = 2 ** Math.min(n[i], 3); n[i]++; at[i] = t + (mode === 'now' ? 1 : mode === 'back' ? cap : 1 + Math.floor(rand() * cap * 1.5)); }
    out.push({ who, ok });
  }
  return out;
}

export default {
  real: 'Ticket hotline',
  map: [['Line busy, call again', 'Retry'], ['Wait twice as long each time', 'Exponential backoff'], ['Everyone waits a bit differently', 'Jitter'], ['Give up after a few tries', 'Max retries']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'You call for tickets and the line\'s busy, so you call again later. Wait a bit the first time, longer the next. Everyone waits differently, so the line doesn\'t jam again.',
  kid: ['Why not redial nonstop to get through faster?',
    ['If everyone redials nonstop, the line jams worse and nobody gets through.', '“Like the whole class shouting at once!”'],
    ['Because rapid retries add load, so you need backoff combined with jitter.', '“What\'s jitter?” Correct, but Na can\'t picture the jam. Tell about a thousand people calling.'],
    ['Because calling too much drains your phone battery halfway through.', '“Can I plug it in and keep calling?” It\'s not the battery. The other end is overloaded.']],
  gaps: [
    ['Why wait different amounts?', 'If everyone waits exactly two seconds, they all call at once again, and it\'s the same jam.', 'Compare “Back off” and “+ Jitter”.'],
    ['What if you never get through?', 'Try a few times, then stop and tell the person. Calling forever doesn\'t help.', 'Press “Hotline down”.'],
    ['If they say “wrong number”, do you call back?', 'No. A wrong number stays wrong. Only call back when it\'s busy.'],
  ],
  when: ['Temporary errors: network drop, 503, 429', 'Calling again does no harm (idempotent)', 'There\'s still time before the user gives up'],
  cost: ['Rapid retries can knock over a service that just came back up', 'Users wait longer', 'Retries at many layers multiply the calls'],
  numbers: [['Usual number of tries', '3 times'], ['First wait', '~100 ms'], ['3 layers, 3 tries each', '27 calls']],
  say: 'I retry only temporary errors on idempotent actions, up to 3 times, with exponential backoff plus jitter so clients don\'t all call back at once.',
  deep: [
    ['Which errors shouldn\'t be retried?', '400, 401, 403, 404: they\'ll fail again. Only retry timeouts, 429, 502, 503, 504, and follow Retry-After if given.'],
    ['With backoff, why do you still need jitter?', 'Clients that failed together all wait 1, 2, 4 seconds, so they return in waves. Jitter spreads them out.'],
    ['What is a retry budget?', 'A cap on retries at about 10% of traffic. When a service is badly down, retries shut off instead of piling on load.'],
  ],
  quiz: [
    { q: 'An API returns 400 Bad Request. What should the client do?', a: ['Retry 3 times right away', 'Stop and fix the data sent', 'Back off, then try again'], ok: 1, why: '400 means the data is wrong. Sending it again unchanged fails again and only adds load.' },
    { q: '10,000 devices drop at once, all wait 1, 2, 4 seconds and call back. What\'s missing?', a: ['Jitter to spread them out', 'More retry attempts', 'A shorter wait time'], ok: 0, why: 'Equal waits still arrive together. Add a random amount and the wave breaks up.' },
    { q: 'Service A calls B, B calls C, C calls D. Each layer tries up to 3 times. If D is down, how many calls can it get?', a: ['3 calls', '9 calls', '27 calls'], ok: 2, why: 'Calls multiply at each layer: 3 × 3 × 3. Retry at just one layer.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SX = i => -4.65 + i * .62;
    k.platform(11.6, 5.4, '#e9e2ff', Y);
    // Bảng đếm cuộc gọi theo thời gian
    k.build([[G.box(10.6, 2.9, .14, .06), C.navy, 0, 1.62, -2.3], [G.box(10.3, .08, .5, .02), C.gray, 0, .22, -2.05], ...[1, 2, 3].map(i => [G.box(10.1, .015, .02, .005), C.blue, 0, .28 + i * .76, -2.21])]);
    const cap = k.build([[G.box(10.1, .035, .03, .01), C.mint, 0, .28 + CAP * .19, -1.78, { f: 'glow' }]]);
    const cubes = k.many(new k.THREE.BoxGeometry(.43, .165, .33), N * T);
    const ttl = k.sign('Calls per beat', 3, .32, { bg: 'none', fg: '#ffffff' }); ttl.position.set(-3.4, 2.82, -2.2);
    const lim = k.sign('Capacity: 4', 1.5, .3, { bg: 'none', fg: C.mint }); lim.position.set(4.2, .28 + CAP * .19 + .2, -2.1);
    // 12 khách và tổng đài
    const ppl = k.crowd(N), POS = Array.from({ length: N }, (_, i) => [-4.9 + (i % 6) * .85 + (i > 5 ? .4 : 0), i > 5 ? 1.9 : .75]);
    const phone = k.many(G.box(.1, .26, .1, .04), N, { color: C.dark });
    const desk = k.build([[G.box(2.2, .85, .8, .08), C.white, 0, .43, 0], [G.box(2.35, .09, .95, .04), C.wood, 0, .9, 0], [G.box(.5, .2, .4, .06), C.red, .55, 1.04, .05], [G.box(.6, .1, .14, .05), C.red, .55, 1.19, .05], [G.box(.7, .5, .06, .03), C.dark, -.4, 1.25, -.1], [G.box(.62, .42, .02, .01), C.sky, -.4, 1.25, -.06, { f: 'glow' }], [G.box(1.7, .3, .03, .02), C.purple, 0, .45, .41]]);
    desk.position.set(3.9, Y, 1.35);
    const op = k.person(C.purple, { hair: '#7a3b2e' }); op.position.set(3.9, Y + .45, .55);
    const paths = POS.map(p => k.path([[p[0], 1.5, p[1]], [3.7, 1.5, 1.3]], { lift: .8 }));
    const st = k.explain(desk, 'Hotline', 'just crashed, needs a quieter moment to get back up.', { y: 1.95, x: .1 });
    k.tap(cap, () => k.note('Green line: the hotline handles only 4 calls per beat.'));

    let mode = 'now', peak = 0, tot = 0, done = 0;
    const face = (i, c) => ppl.color(i, c);
    const stats = () => { k.stat('peak', peak, peak > 9 ? 'bad' : 'good'); k.stat('tot', tot, tot > 60 ? 'bad' : ''); k.stat('done', `${done}/${N}`, done === N ? 'good' : done ? '' : 'bad'); };
    const reset = () => { peak = tot = done = 0; for (let i = 0; i < N * T; i++) cubes.hide(i); POS.forEach((p, i) => { ppl.set(i, p[0], p[1], 1.35, .92, Y); phone.set(i, p[0] + .2, Y + .82, p[1] + .12, 1, .3); face(i, C.yellow); }); k.state(desk, null); st.text('Hotline').cls(''); stats(); };
    const NOTE = { now: 'Everyone calls back right away.', back: 'Wait twice as long each time, but everyone waits the same.', jit: 'Wait longer each time, each person a bit off at random.' };
    const go = () => k.run(async () => {
      reset(); k.note(NOTE[mode]); const plan = simulate(mode); let up = false;
      for (let t = 0; t < T; t++) {
        const { who, ok } = plan[t]; tot += who.length; if (t) peak = Math.max(peak, who.length);
        who.forEach(i => k.send(paths[i], { color: ok.includes(i) ? C.mint : C.red, speed: 15, size: .11 }));
        if (!up && ok.length) { up = true; k.state(desk, null); st.text('Back up').cls('good'); } else if (!up) { k.state(desk, who.length > 6 ? 'hot' : null); st.text('Overloaded').cls('hot'); if (who.length > 6) k.shake(desk, 300, .05); }
        await k.tween(400, q => who.forEach((i, j) => { const s = q * who.length > j ? 1 : 0; cubes.set(t * N + j, SX(t), .36 + j * .19, -1.98, s); }), k.ease.lin);
        who.forEach((i, j) => { const good = ok.includes(i); cubes.set(t * N + j, SX(t), .36 + j * .19, -1.98, 1).color(t * N + j, good ? C.mint : C.red); if (good) { done++; face(i, C.mint); } else face(i, C.red); });
        stats(); if (done === N) break;
      }
      await k.wait(300);
      k.note(mode === 'now' ? '12 calls keep pouring in, and the hotline can\'t recover.' : mode === 'back' ? 'There are breaks, but all 12 rush in together every time.' : 'The wave breaks into small groups, and the hotline keeps up.', mode === 'jit' ? 'good' : 'bad');
    });
    for (let i = 0; i < N * T; i++) cubes.color(i, C.red);
    k.run(async () => reset());

    return {
      fit: { center: [0, 1.5, -.1], box: [11.2, 3.1, 4.9], az: .1, pol: 1.08, tall: { box: [11, 3, 4.6], az: .05, pol: 1.02 } },
      stats: [['peak', 'Retry peak'], ['tot', 'Total calls'], ['done', 'Got through']],
      controls: [
        { type: 'seg', id: 'mode', options: [['now', 'Call at once'], ['back', 'Back off'], ['jit', '+ Jitter']], value: 'now' },
        { type: 'btn', id: 'go', label: 'Hotline down', main: true },
      ],
      hello: 'Press “Hotline down”: 12 people call back.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => { reset(); k.note(NOTE[v]); }); } if (id === 'go') go(); },
      tick(dt, t) { op.rotation.y = Math.sin(t * 1.3) * .2; },
    };
  },
};
