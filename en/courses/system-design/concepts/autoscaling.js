import { counter, queueSim, stagger } from './load-balancer.js';

export default {
  real: 'Supermarket',
  map: [['Checkout register', 'One server'], ['Long line, call in more registers', 'Scale out at a threshold'], ['Staff change clothes, start up', 'Startup time'], ['Quiet, so close some registers', 'Scale in, save money']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'When the supermarket is quiet, it opens two registers. When the line grows, it calls someone to open another. When the rush ends, it closes some to save money.',
  kid: ['Why not open every register in the morning, to be safe?',
    ['Because mornings are quiet. Lots of people would sit around and still get full pay.', '“Getting paid to sit and play? I want that!”'],
    ['Because over-provisioning lowers utilization, so costs aren\'t optimized.', '“Over-what?” Correct, but long and hard. Say “sitting around but still getting paid” and Na gets it.'],
    ['Because with many registers open at once, checking out gets much, much slower.', '“Shouldn\'t more registers be faster?” Right, more registers is fast. It\'s just wasteful when nobody\'s there.']],
  gaps: [
    ['When you call more people, do they come right away?', 'No. Changing and starting the register takes a few minutes, so call before the line gets too long.', 'Pick “Autoscale”, then press “Rush hour”.'],
    ['What if you know tonight will be busy?', 'Then open extra registers ahead of time. Don\'t wait for the crowd to call.'],
    ['What if it gets busy and quiet minute by minute?', 'Don\'t close a register right away. Wait until it stays quiet, then cut back.', 'Drag “Customers” up and down really fast.'],
  ],
  when: ['Load rises and falls by the hour or season', 'Stateless servers that work as soon as they start', 'You want to pay only for the traffic you have'],
  cost: ['New servers take minutes, so a sudden spike still jams', 'Wrong thresholds make servers flap on and off', 'Set a maximum, or the bill explodes'],
  numbers: [['Starting a new virtual machine', '~1–3 minutes'], ['Starting a container', '~a few seconds'], ['Common CPU threshold', '60–70%']],
  say: 'I autoscale on 60% CPU, with at least 3 servers to survive failures and at most 20 to cap costs. Before a flash sale, I start extra servers ahead of time.',
  deep: [
    ['What if load jumps 10x in 10 seconds?', 'Autoscaling can\'t keep up. Start servers ahead (scheduled scaling), keep spare capacity, and use a queue or rate limit to absorb the first wave.'],
    ['Which metric should you scale on?', 'For web servers, CPU or requests per server. For queue workers, queue length, because CPU doesn\'t show the backlog.'],
    ['Why have a cooldown?', 'To stop adding and removing over and over when load hovers near the threshold. Usually you add servers fast and remove them slowly.'],
  ],
  quiz: [
    { q: 'Tickets go on sale at 8 pm and load jumps 30x in seconds. How do you prepare?', a: ['Start extra servers from 7:45 pm', 'Let autoscaling handle it all', 'Lower the CPU threshold to 10%'], ok: 0, why: 'New servers need minutes to get ready, but the load arrives in seconds. If you know the time, start them early.' },
    { q: 'Email workers use only 20% CPU but have 1 million emails waiting. What should you scale on?', a: ['CPU, the same as usual', 'The number of waiting jobs', 'The amount of disk space used'], ok: 1, why: 'CPU is low because workers mostly wait on the network. Queue length shows that you\'re short on hands.' },
    { q: 'The server count flips 4, 5, 4, 5 every minute. What do you fix first?', a: ['Buy a server twice as big', 'Turn autoscaling off entirely', 'Longer cooldown, wider thresholds'], ok: 2, why: 'The add and remove thresholds are too close. For example, add above 65%, remove below 35%, and wait longer before removing.' },
  ],

  demo(k) {
    const { G, C } = k, MAX = 6, MIN = 2, BOOT = 3.2, LZ = i => (i - 2.5) * 1.55, colors = [C.sky, C.pink, C.mint, C.yellow, C.purple, C.orange];
    k.platform(12.4, 10, '#f6ead3', .14);
    const lanes = colors.map(() => ({ rate: .8 }));
    const Q = colors.map((c, i) => { const q = counter(k, c); q.g.position.set(4.2, .14, LZ(i)); q.g.rotation.y = -Math.PI / 2; return q; });
    k.build(colors.flatMap((_, i) => [[G.box(4.6, .02, .05, .01), '#dcc9a3', .9, .15, LZ(i) - .48], [G.box(4.6, .02, .05, .01), '#dcc9a3', .9, .15, LZ(i) + .48]]));
    // Xe đẩy ở cửa vào cho ra dáng siêu thị
    const cart = []; for (let i = 0; i < 4; i++) { const z = -3.9 + i * .34; cart.push([G.box(.7, .34, .5, .04), C.gray, -5, .72, z, { f: 'metal' }], [G.box(.05, .5, .5, .02), C.red, -5.4, .85, z], [G.box(.62, .06, .42, .02), C.steel, -5, .3, z], [G.sph(.07, 8), C.dark, -4.75, .21, z + .18], [G.sph(.07, 8), C.dark, -5.25, .21, z + .18]); }
    k.build(cart);
    k.build([[G.box(1, .03, 2.6, .02), C.mint, -5.2, .155, .4], [G.box(.14, 2.3, .14, .04), C.white, -5.7, 1.28, -.9], [G.box(.14, 2.3, .14, .04), C.white, -5.7, 1.28, 1.7], [G.box(.24, .42, 2.9, .06), C.red, -5.7, 2.55, .4]]);
    // 0 đóng, 1 đang khởi động, 2 mở, 3 đang đóng (hết khách thì tắt)
    const st = [2, 2, 0, 0, 0, 0], boot = new Float32Array(MAX);
    let mode = 'fixed', load = 30, spike = 0, acc = 0, clock = 0, calm = 0, wait = 0;
    const lb = Q.map((q, i) => k.explain(q.g, 'Register ' + (i + 1), () => ['closed, costs nothing.', 'starting up, can\'t serve customers yet.', 'open, paid by the hour.', 'finishing its customers, then closing.'][st[i]], stagger(k, i, 2.86)));
    const paint = i => { const q = Q[i], s = st[i]; k.state(q.g, s === 0 ? 'ghost' : s === 1 ? 'dim' : null); q.light([C.steel, C.yellow, C.mint, C.orange][s]); lb[i].text(['Closed', 'Starting', 'Open', 'Closing'][s]).cls(['off', 'yel', 'good', 'yel'][s]); };
    const pick = () => { let b = -1; for (let i = 0; i < MAX; i++) if (st[i] === 2 && (b < 0 || S.q[i].length < S.q[b].length)) b = i; return b; };
    const S = queueSim(k, { lanes, max: 38, entry: [-6.1, .4], gate: [-3.2, .4], pick, out: 5.8, cap: 9, slot: (l, i, p) => { p[0] = 3.05 - i * .64; p[1] = LZ(l); } });
    S.onDone = l => k.puff([3.3, 1.4, LZ(l)], { n: 3, color: C.yellow, size: .06 });
    const setMode = m => { mode = m; for (let i = 0; i < MAX; i++) { if (m === 'fixed') { if (i >= MIN && st[i]) { S.drop(i); st[i] = 0; } } paint(i); } S.fail = 0; };
    colors.forEach((_, i) => paint(i));
    const scale = () => {
      let open = 0, on = 0, w = 0; for (let i = 0; i < MAX; i++) { if (st[i] === 2) open++; if (st[i] === 2 || st[i] === 1) on++; w += S.q[i].length; } wait = w;
      if (mode === 'auto') {
        const avg = w / Math.max(1, open);
        if (avg > 3 && on < MAX) { const i = st.indexOf(0) >= 0 ? st.indexOf(0) : st.indexOf(3); st[i] = st[i] === 3 ? 2 : 1; boot[i] = BOOT; paint(i); calm = 0; k.note(`More than 3 in line, so call in register ${i + 1}. It needs time to start.`); }
        else if (avg < 1.2 && open > MIN) { calm += .5; if (calm >= 3.5) { calm = 0; for (let i = MAX - 1; i >= MIN; i--) if (st[i] === 2) { st[i] = 3; paint(i); k.note('Quiet long enough, so one register takes a break to save money.', 'good'); break; } } } else calm = 0;
      }
      k.stat('n', on, mode === 'auto' && on > MIN ? 'warn' : ''); k.stat('w', w, w > open * 4 ? 'bad' : w > open * 2 ? 'warn' : 'good'); k.stat('f', S.fail, S.fail ? 'bad' : '');
    };
    return {
      fit: { center: [0, .9, 0], box: [12.2, 2.4, 9.8], az: -.42, pol: .88, tall: { center: [0, 1.5, 0], box: [12.2, 3.6, 9.8], az: -.3, pol: .7 } },
      stats: [['n', 'Registers on'], ['w', 'Waiting'], ['f', 'Gave up']],
      controls: [
        { type: 'seg', id: 'mode', options: [['fixed', 'Fixed at 2'], ['auto', 'Autoscale']], value: 'fixed' },
        { type: 'btn', id: 'spike', label: 'Rush hour', main: true },
        { type: 'range', id: 'load', label: 'Customers', min: 5, max: 100, step: 5, value: 30, format: v => v + '%' },
      ],
      hello: 'Two registers, fine on a normal day. Press “Rush hour”.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'auto' ? 'Long lines call in more registers, quiet times close them. Try the rush again.' : 'Always exactly 2 registers, busy or quiet.', v === 'auto' ? 'good' : ''); }
        if (id === 'spike') { spike = 16; k.note(mode === 'auto' ? 'Customers pour in. New registers need time to start, so it still backs up at first.' : 'Customers pour in and there are only 2 registers. If the wait is too long, they leave.', mode === 'auto' ? '' : 'bad'); }
        if (id === 'load') { load = v; spike = 0; }
      },
      tick(dt, t) {
        if (spike > 0) { spike -= dt; if (spike <= 0) k.note(mode === 'auto' ? 'Rush is over. In a moment, extra registers will close on their own.' : `Rush is over. Customers who gave up: ${S.fail}.`, mode === 'auto' ? '' : 'bad'); }
        acc += dt * (spike > 0 ? 4.2 : load * .042); if (acc >= 1) { acc -= 1; S.spawn(); }
        S.step(dt, t);
        for (let i = 0; i < MAX; i++) {
          if (st[i] === 1) { boot[i] -= dt; Q[i].lamp.scale.setScalar(1 + Math.sin(t * 10) * .25); if (boot[i] <= 0) { st[i] = 2; Q[i].lamp.scale.setScalar(1); paint(i); k.puff([4.2, 2.3, LZ(i)], { n: 12, color: [C.mint, C.yellow] }); } }
          else if (st[i] === 3 && !S.q[i].length) { st[i] = 0; paint(i); }
          if (st[i] >= 2) Q[i].who.position.y = .34 + (S.q[i].length ? Math.abs(Math.sin(t * 9 + i)) * .05 : 0);
        }
        clock += dt; if (clock >= .5) { clock = 0; scale(); }
      },
    };
  },
};
