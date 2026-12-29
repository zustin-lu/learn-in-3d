// Observability: metrics báo có chuyện, trace chỉ đúng khâu, log nói vì sao. Người học đi tìm thủ phạm.
const NAME = ['Gateway', 'Orders', 'Payments', 'Database'];
// span: [bắt đầu, dài] theo tỉ lệ; own: phần thời gian tự khâu đó tốn
const CASES = [
  { bad: 3, p95: '2,400 ms', err: '1%', heat: .72, span: [[0, 1], [.03, .94], [.07, .1], [.2, .74]], own: [.2, .74], log: 'WARN  slow 1,780 ms\nSELECT * FROM orders\nWHERE customer_id = 42\nscanned 9 million rows', why: 'The query lacks an index. Add one on customer_id and you\'re done.' },
  { bad: 2, p95: '5,100 ms', err: '18%', heat: .95, span: [[0, 1], [.02, .96], [.06, .84], [.92, .05]], own: [.06, .84], log: 'ERROR timeout 5,000 ms\ncalling bank card gateway\nno response\ntrace_id = a91f', why: 'The outside card gateway hangs. You need a short timeout and a circuit breaker.' },
  { bad: 1, p95: '1,900 ms', err: '42%', heat: .85, span: [[0, 1], [.03, .94], [.06, .08], [.16, .06]], own: [.24, .72], log: 'ERROR out of memory, restarting\nversion v2.3\ndeployed 6 minutes ago\ntrace_id = c07b', why: 'The just-deployed v2.3 leaks memory. Roll back to v2.2 first, fix later.' },
];

export default {
  real: 'Control room',
  map: [['Gauges and warning lights', 'Metrics: is something wrong?'], ['A camera at each step', 'Traces: which step is stuck?'], ['The machine\'s diary', 'Logs: why did it fail?'], ['Alarm that calls the on-duty person', 'Alert on SLOs']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'A factory has gauges, a camera at each step and a diary. A red light? Check the cameras to see where it\'s stuck, then open the diary to see why.',
  kid: ['Why do we need three things instead of just one?',
    ['Because each answers one question: is it broken, where, and why.', '“Like a doctor: temperature, checkup, then questions!”'],
    ['Because metrics, traces and logs are the three required pillars of observability.', '“Pillars of a house?” Right name, but Na doesn\'t know what each is for. Say which question each answers.'],
    ['Because the three are identical, spares in case one gets stolen.', '“So I just buy three gauges?” No. Three different things, each answering one question.']],
  gaps: [
    ['When the red light\'s on, what do you check first?', 'Gauges say something\'s wrong, cameras find the stuck step, and only then read the diary.', 'Press “Cause an incident”, then “Metrics”, “Trace”, “Log” in turn.'],
    ['The average is fine, so why do users say it\'s slow?', 'Nine fast ones hide one very slow one. Look at the slowest group on its own.'],
    ['Can the alarm ring for every little thing?', 'No. If it rings nonstop, nobody listens. Ring only when users are affected.'],
  ],
  when: ['Every live system needs it', 'One request passes through many services', 'You want to know before users complain'],
  cost: ['Storing logs costs money, so sample them and expire them', 'Too many alerts and nobody listens', 'You must pass a trace_id through every service'],
  numbers: [['99.9% for a month', 'down ~43 minutes'], ['99.99% for a month', 'down ~4 minutes'], ['Traces kept', '~1–10%']],
  say: 'I watch the four golden signals: p95 latency, traffic, error rate, saturation. Alert on SLOs, then follow the trace_id to the exact step and read its logs.',
  deep: [
    ['Why look at p95 or p99 instead of the average?', 'p95 means 95% of requests are faster. If 94 people wait 50 ms and 6 wait 5 seconds, the average is only about 350 ms and looks fine, but p95 is 5 seconds.'],
    ['How do SLI, SLO and SLA differ?', 'SLI is the measured number. SLO is your internal target, like 99.9%. SLA is the promise to customers, and you compensate them if you break it, so set it looser than the SLO.'],
    ['What should you alert on?', 'On what users feel: errors, slowness. High CPU with happy users can wait for work hours. Don\'t wake someone at 3 a.m.'],
  ],
  quiz: [
    { q: 'The slowest 5% (p95) went from 200 ms to 3 seconds. Requests cross 6 services. What next?', a: ['Traces of a few slow requests', 'Read the logs of all 6 services', 'Restart every one of them'], ok: 0, why: 'A trace points straight at the step eating the time. Then read just that step\'s logs.' },
    { q: 'Average latency is 80 ms, yet users say it\'s slow. Why?', a: ['Regulars just complain, good numbers mean fine', 'The average hides the slowest group', 'Metrics are broken, measure all over again'], ok: 1, why: 'Check p95 and p99. Heavy buyers often have more data, so they land in the slow group.' },
    { q: '40 alerts every night, most fix themselves. What should you do?', a: ['Turn off all night alerts so you can sleep', 'Alert only when an SLO is at risk and needs a person', 'Add more on-duty staff to read every alert'], ok: 1, why: 'An alert should be worth waking up for. With too many false ones, real ones get ignored.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [-3.4, -1.1, 1.2, 3.5], PX = [-3.75, 0, 3.75];
    k.platform(11.6, 6.4, '#f1e2c8', .14);
    // Ba màn hình tường
    k.build(PX.flatMap(x => [[G.box(3.5, 2.3, .14, .08), C.wood, x, 2.75, -2.1], [G.box(3.3, 2.1, .04, .05), C.navy, x, 2.75, -2.02], [G.box(.14, 1.6, .14, .04), C.steel, x - 1.2, .85, -2.15], [G.box(.14, 1.6, .14, .04), C.steel, x + 1.2, .85, -2.15]]));
    const hit = PX.map(x => { const g = k.group(); g.position.set(x, 3.95, -2); return g; });
    // Màn hình: bình thường thì giải thích, đang có sự cố thì mở đúng công cụ đó
    ['Metrics', 'Trace', 'Log'].forEach((n, i) => k.label(hit[i], n, { y: .08, onTap: () => cur ? [metrics, trace, log][i]() : k.note(`${n}: ${['one glance says if something\'s wrong, but not where.', 'follows one request through each step. The long bar is where time goes.', 'the machine\'s line by line notes, telling why it failed.'][i]}`) }));
    // Metrics: đồng hồ kim
    const dial = k.build([[G.torus(.8, .1, Math.PI * .5), C.mint, 0, 0, 0, { rz: Math.PI / 2, f: 'glow' }], [G.torus(.8, .1, Math.PI * .22), C.yellow, 0, 0, 0, { rz: Math.PI * .28, f: 'glow' }], [G.torus(.8, .1, Math.PI * .28), C.red, 0, 0, 0, { f: 'glow' }], [G.cyl(.1, .1, .1), '#ffffff', 0, 0, .06, { rx: Math.PI / 2 }]]);
    dial.position.set(PX[0], 2.45, -1.96);
    const needle = k.mesh(G.box(.06, .72, .04, .02), '#ffffff', { emissive: '#ffffff', glow: .7 }), piv = k.group(needle); needle.position.y = .34; piv.position.set(PX[0], 2.45, -1.88);
    const mS = k.sign('', 2.6, .42, { bg: 'none', fg: '#fff' }); mS.position.set(PX[0], 2.02, -1.96);
    // Trace: bốn thanh
    const names = NAME.map((n, i) => { const s = k.sign(n, 1, .34, { bg: 'none', fg: '#fff', size: .2 }); s.position.set(PX[1] - 1.14, 3.42 - i * .44, -1.96); return s; });
    const bars = NAME.map((n, i) => k.mesh(G.box(1, .24, .1, .05), i ? C.sky : '#ffffff', { emissive: i ? C.sky : '#ffffff', glow: .35 })), own = k.mesh(G.box(1, .26, .14, .05), C.red, { emissive: C.red, glow: .8 });
    const bar = (m, i, [s, d], z = -1.94) => { m.scale.x = Math.max(d * 2, .01); m.position.set(PX[1] - .62 + (s + d / 2) * 2.1, 3.42 - i * .44, z); };
    const paper = k.sign('', 3, 1.8, { bg: '#fff6df', size: .2 }); paper.position.set(PX[2], 2.72, -1.95);
    // Bốn máy và khách
    const ms = X.map((x, i) => { const g = i < 3 ? k.server({ h: 1.2, w: .95 }) : k.database({ r: .6, n: 2 }); g.position.set(x, Y, .5); return g; });
    const guests = k.crowd(5), gx = i => -5.15 + (i % 2) * .62, gz = i => 1.1 + i * .36; for (let i = 0; i < 5; i++) guests.set(i, gx(i), gz(i), 1.1, .9, Y);
    const pipes = [[[-4.6, .7, 1.6], [X[0] - .3, .8, 1]], [[X[0], .8, 1], [X[1], .8, 1]], [[X[1], .8, 1], [X[2], .8, 1]], [[X[2], .8, 1], [X[3], .8, 1]]].map(p => k.path(p, { lift: .3 }));
    pipes.forEach(p => k.pipe(p, { color: C.steel, r: .035 })); const flow = pipes.map(p => k.stream(p, { rate: 2.4, speed: 3.4, color: C.mint, size: .1 }));
    const you = k.person(C.yellow, { hat: 'hard' }); you.position.set(4.5, Y, 1.75); you.rotation.y = -2.5; const say = k.label(you, 'You\'re on duty', { y: -.1, z: 1.1 }), mood = k.label([-4.3, 1.75, 1.5], '', { tone: 'hot' }).show(false);

    let n = -1, cur = null, wrong = 0, lamp = 0;
    const tag = ms.map((m, i) => { const f = () => accuse(i); k.tap(m, f); return k.label(m, NAME[i], i % 2 ? { y: 1.6, onTap: f } : { y: -.1, z: 1.4, onTap: f }); });
    const ABOUT = ['takes the first request and tags each with a trace_id.', 'creates the order, then calls payments and the database.', 'talks to the bank\'s card gateway.', 'where orders are stored.'];
    const face = c => { for (let i = 0; i < 5; i++) guests.color(i, c || [C.yellow, C.pink, C.mint, C.sky, C.orange][i]); };
    const clear = () => { bars.concat(own, names).forEach(b => { b.visible = false; }); paper.visible = mS.visible = false; lamp = .12; ms.forEach((m, i) => { k.state(m, null); tag[i].text(NAME[i]).cls(''); }); say.text('You\'re on duty').cls(''); };
    const calm = () => { cur = null; clear(); face(); mood.show(false); flow.forEach(f => { f.color = C.mint; f.speed = 3.4; }); k.stat('p95', '180 ms', 'good'); k.stat('err', '0.1%', 'good'); k.stat('miss', 0); };
    const need = () => { if (cur) return true; k.note('The system\'s fine. Press “Cause an incident” first.'); return false; };
    const start = () => k.run(async () => {
      n = (n + 1) % CASES.length; cur = CASES[n]; wrong = 0; clear(); flow.forEach(f => { f.color = C.orange; f.speed = 1.3; }); face(C.red); mood.text('The app\'s so slow!').cls('hot').show(true);
      k.stat('p95', '?', 'bad'); k.stat('err', '?', 'bad'); k.stat('miss', 0); say.text('Where\'s it broken?').cls('yel'); k.note('Users say it\'s slow. From outside, all four machines look the same. Tap the one you suspect, or open your tools.', 'bad');
    });
    const metrics = () => need() && k.run(async () => { lamp = cur.heat; mS.set(`p95 ${cur.p95}`); mS.visible = true; k.stat('p95', cur.p95, 'bad'); k.stat('err', cur.err, 'bad'); k.note('Metrics: something is wrong, and this is how bad. But not which machine yet.'); });
    const trace = () => need() && k.run(async () => {
      names.forEach(s => { s.visible = true; }); own.visible = false; k.note('Trace: follow one request through each step.'); const c = cur;
      await Promise.all(bars.map((b, i) => k.tween(700, t => { b.visible = true; bar(b, i, [c.span[i][0], c.span[i][1] * t]); }, k.ease.out, i * 260))); await k.wait(250);
      own.visible = true; await k.tween(400, t => bar(own, c.bad, [c.own[0], c.own[1] * t], -1.92)); k.note(`The red part takes the most time, and it's in ${NAME[c.bad]}. Tap that machine.`);
    });
    const log = () => need() && k.run(async () => { paper.set(cur.log); paper.visible = true; k.pop(paper); k.note('The log says what happened. But you need to know which machine\'s log to read.'); });
    const accuse = i => {
      if (!cur) { k.note(`${NAME[i]}: ${ABOUT[i]}`); return; }
      const c = cur;
      k.run(async () => {
        if (i !== c.bad) { wrong++; k.stat('miss', wrong, 'bad'); tag[i].text('Not it').cls('off'); k.shake(ms[i], 400, .05); k.note(wrong > 1 ? 'Guessing wastes time. Open Trace to see which step is slow.' : `${NAME[i]} is fine. Check Metrics, then Trace.`, 'bad'); return; }
        k.state(ms[i], 'hot'); tag[i].text('Culprit!').cls('hot'); paper.set(c.log); paper.visible = true; k.puff([X[i], 1.8, .6], { color: [C.red, C.orange], n: 16 }); await k.wait(1100);
        k.state(ms[i], 'good'); tag[i].text('Fixed').cls('good'); face(); mood.text('Smooth again').cls('good'); lamp = .14; mS.set('p95 180 ms'); flow.forEach(f => { f.color = C.mint; f.speed = 3.4; }); k.stat('p95', '180 ms', 'good'); k.stat('err', '0.1%', 'good'); say.text('Found it').cls('good'); k.note(c.why, 'good'); cur = null;
      });
    };
    calm();

    return {
      fit: { center: [0, 2, -.1], box: [11.4, 4.2, 5], az: .12, pol: 1.14, tall: { box: [11.4, 4.2, 4.4], az: 0, pol: 1.1 } },
      stats: [['p95', 'p95 latency'], ['err', 'Error rate'], ['miss', 'Wrong guesses']],
      controls: [
        { type: 'btn', id: 'go', label: 'Cause an incident', main: true },
        { type: 'btn', id: 'metrics', label: 'Metrics' },
        { type: 'btn', id: 'trace', label: 'Trace' },
        { type: 'btn', id: 'log', label: 'Log' },
      ],
      hello: 'Press “Cause an incident”, then guess which machine is broken.',
      on(id) { ({ go: start, metrics, trace, log })[id](); },
      tick(dt, t) { const a = Math.PI / 2 - lamp * Math.PI + Math.sin(t * 9) * (lamp > .5 ? .03 : .01); piv.rotation.z += (a - piv.rotation.z) * Math.min(1, dt * 5); },
    };
  },
};
