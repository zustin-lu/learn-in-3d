// Quán gọi món: thu ngân kẹp phiếu lên băng chuyền, bếp làm dần. Không có băng chuyền thì khách đứng chờ bếp.
export default {
  real: 'Order tickets in a kitchen',
  map: [['Cashier clips the ticket', 'Producer'], ['Ticket line', 'Message queue'], ['Cook', 'Consumer (worker)'], ['Bad ticket tray', 'Dead letter queue']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The cashier doesn\'t wait for the kitchen to finish. They clip the ticket on the line and serve the next customer. The kitchen pulls tickets one by one, however busy it gets.',
  kid: ['So does the food come out faster?',
    ['The food takes just as long, but your order is taken right away, no standing around.', '“Oh, I can go play while I wait!”'],
    ['No, but the producer is decoupled from the consumer, so the response returns sooner.', '“What\'s de-coupled?” Correct, but Na can\'t tell what\'s in it for customers. Speak from their side.'],
    ['Yes, hanging a ticket on the line makes cooks suddenly cook ten times faster.', '“Is the line magic?” No. The kitchen cooks as before, only customers stop standing around.']],
  gaps: [
    ['What if the tickets pile up too long?', 'The last customer waits ages. Add cooks, or stop taking orders for a while.', 'Press “8 customers”, then “Add a cook”.'],
    ['What if a ticket is wrong and can never be cooked?', 'Try a few times, then put it on a separate tray for a person to check, so it doesn\'t block the line.', 'Press “Bad ticket”.'],
    ['If a cook faints mid-dish, is that ticket lost?', 'No. A ticket is only dropped once cooked. If not, someone else takes it and redoes it.'],
  ],
  when: ['Slow work users needn\'t wait for: email, images', 'Traffic comes in bursts and needs a buffer', 'You want one side to keep working when the other is down'],
  cost: ['Results come later, so the UI must show “processing”', 'Messages can arrive twice, so workers must be idempotent', 'One more system to watch for queue length'],
  numbers: [['Reply once it\'s queued', '~10 ms'], ['Retries before giving up', '3–5 times']],
  say: 'After an order, I just save it, push a message to the queue and reply right away. Workers send email and invoices later. Long queue, add workers. Repeatedly failing messages go to a dead letter queue.',
  deep: [
    ['What if the queue just keeps growing?', 'A queue only absorbs short spikes. Endless growth means you can\'t keep up: add workers, or limit what comes in (backpressure).'],
    ['What if a worker goes down halfway? Is there such a thing as exactly-once?', 'Ack only when done. Unacked messages get redelivered, so no work is lost. A message may arrive twice (at-least-once). Idempotent workers make it act like exactly once.'],
    ['Can you keep the order?', 'Not with many workers. If order matters, partition by key, so the same order ID always goes to one partition.'],
  ],
  quiz: [
    { q: 'A user uploads a video that takes 5 minutes to convert. How should you reply?', a: ['Keep the connection open until it\'s done', 'Say “processing” now and queue the job', 'Make users convert it before uploading'], ok: 1, why: 'For long jobs, accept first and work later. Tell the user when it\'s done.' },
    { q: 'One message crashes the worker and keeps coming back. What do you do?', a: ['Clear the whole queue and rerun every job from the start', 'Add lots more workers so they can keep up with the work', 'After a few tries, move it to a dead letter queue'], ok: 2, why: 'A bad message is set aside to check later, so it doesn\'t block other work.' },
    { q: 'Which job should NOT go in a queue?', a: ['Checking a password at login', 'Sending a welcome email', 'Making thumbnails for a post'], ok: 0, why: 'The user needs the result right away to continue, so do it within the request.' },
  ],

  demo(k) {
    const { G, C } = k, N = 8, STOVE = [[3.6, -1.75], [4.5, 0], [3.6, 1.75]], SLOT = i => 1.7 - i * .5;
    k.platform(13, 6.4, '#e9d3ae', .14);
    // Quầy thu ngân
    const till = k.build([[G.box(1.1, .95, 1.7, .06), C.white, 0, .48, 0], [G.box(1.25, .1, 1.85, .04), C.pink, 0, 1, 0], [G.box(.42, .3, .5, .04), C.dark, .1, 1.2, .3], [G.box(.02, .2, .36, .01), C.mint, -.12, 1.24, .3, { f: 'glow' }]]); till.position.set(-3.15, .14, 0);
    const clerk = k.person('#ff9dbb', { hair: '#6b4a3a' }); clerk.position.set(-2.2, .14, -.55); clerk.rotation.y = -1.57;
    // Băng chuyền
    const bp = [[G.box(4.5, .14, .95, .05), '#3d504c', -.1, .82, 0], [G.box(4.5, .16, .09, .03), C.yellow, -.1, .88, .5], [G.box(4.5, .16, .09, .03), C.yellow, -.1, .88, -.5]]; for (const x of [-2, 0, 1.8]) bp.push([G.box(.12, .75, .8, .03), C.steel, x, .38, 0, { f: 'metal' }]); for (let i = 0; i < 9; i++) bp.push([G.box(.05, .03, .84, .01), '#6f857e', -2.1 + i * .5, .9, 0]);
    const belt = k.build(bp); belt.position.y = .14;
    const mk = c => { const g = k.build([[G.box(1.25, .85, 1, .06), '#eceae0', 0, .43, 0], [G.box(1.3, .06, 1.05, .02), C.steel, 0, .88, 0, { f: 'metal' }], [G.cyl(.27, .27, .04, 24), C.dark, -.2, .93, 0], [G.cyl(.25, .22, .2, 24), C.orange, -.2, 1.03, 0], [G.torus(.13, .03), C.red, .38, .93, .15, { rx: Math.PI / 2 }]]); g.position.set(STOVE[c][0], .14, STOVE[c][1]); return g; };
    const stoves = [0, 1, 2].map(mk), chefs = [0, 1, 2].map(c => { const p = k.person([C.blue, C.mint, C.purple][c], { hat: 'chef' }); p.position.set(STOVE[c][0] + 1.05, .14, STOVE[c][1]); p.rotation.y = -1.57; return p; });
    const dead = k.build([[G.box(1, .1, .8, .03), '#a3261a', 0, .05, 0], [G.box(1, .42, .06, .02), C.red, 0, .25, .38], [G.box(1, .42, .06, .02), C.red, 0, .25, -.38], [G.box(.06, .42, .8, .02), C.red, .48, .25, 0], [G.box(.06, .42, .8, .02), C.red, -.48, .25, 0]]); dead.position.set(.9, .14, 2.3);
    const BODY = [C.yellow, C.pink, C.mint, C.sky, C.orange, C.purple], crowd = k.crowd(N, BODY), at = [], paper = k.many(G.box(.36, .04, .5, .01), N), T = Array.from({ length: N }, () => ({ x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0, on: false }));
    const put = (i, x, z, ry) => { at[i] = [x, z, ry]; crowd.set(i, x, z, ry, .9, .14); };
    const go = (i, x, z, ms, ry = 1.57) => { const [a, b] = at[i], d = Math.atan2(x - a, z - b); return k.tween(ms, t => put(i, a + (x - a) * t, b + (z - b) * t, t < 1 ? d : ry)); };
    const line = i => [-4.35 - (i % 3) * .72, i < 3 ? 0 : i < 6 ? .85 : 1.7], seat = i => [-4.9 + i * .66, 2.6];
    const beltL = k.explain(belt, 'Queue', () => mq ? 'tickets wait here until a kitchen is free.' : 'off, the cashier must wait on the kitchen for each order.', { x: .45, y: 1.5 });
    k.explain(till, 'Cashier', 'takes the order and makes a ticket. This is the producer.', { y: 1.75 });
    const chefL = chefs.map((p, c) => k.explain(p, 'Kitchen ' + (c + 1), 'worker: takes one ticket, finishes it, then takes the next.', { y: c ? 1.6 : 1.9 }));
    const deadL = k.explain(dead, 'Bad ticket tray', 'dead letter queue: after repeated errors, set aside for a person.', { y: .85 });

    let mq = false, team = 1, queue = [], done = 0, total = 0, live = false;
    const stat = () => { const w = mq ? queue.length : total ? Math.max(0, total - done - 1) : 0; k.stat('q', w, w > 4 ? 'bad' : ''); k.stat('done', done); };
    const spots = () => queue.forEach((i, j) => { const t = T[i]; t.tx = SLOT(j); t.ty = 1.09; t.tz = 0; });
    const roster = () => { stoves.forEach((s, c) => { const on = c < team; k.state(s, on ? null : 'ghost'); chefs[c].visible = on; chefL[c].show(on); }); };
    const reset = () => { queue = []; done = total = 0; live = false; for (let i = 0; i < N; i++) { put(i, ...line(i), 1.57); T[i].on = T[i].bad = false; paper.hide(i).color(i, C.white); crowd.color(i, BODY[i % 6]); } k.state(belt, mq ? null : 'ghost'); dead.visible = mq; deadL.show(mq); beltL.text(mq ? 'Queue' : 'No queue yet'); chefs.forEach((p, c) => { p.position.x = STOVE[c][0] + 1.05; }); roster(); stat(); k.stat('wait', '–'); };
    const slip = (i, x, y, z) => { const t = T[i]; t.on = true; t.x = t.tx = x; t.y = t.ty = y; t.z = t.tz = z; };
    const cook = async (c, i, ms) => { const t = T[i]; t.tx = STOVE[c][0] - .2; t.ty = 1.45; t.tz = STOVE[c][1]; await k.wait(320); k.shake(chefs[c], ms, .05); await k.wait(ms); return !t.bad; };
    const finish = (c, i) => { T[i].on = false; paper.hide(i); done++; k.puff([STOVE[c][0], 1.4, STOVE[c][1]], { color: [C.yellow, C.mint], n: 10 }); stat(); };
    const work = async c => {
      while (live && done < total) {
        if (!queue.length) { await k.wait(140); continue; }
        const i = queue.shift(); spots(); stat();
        if (await cook(c, i, 1000)) { finish(c, i); continue; }
        T[i].tries = (T[i].tries || 0) + 1; k.puff([STOVE[c][0], 1.5, STOVE[c][1]], { color: C.red, n: 10 });
        if (T[i].tries < 3) { k.note(`Bad ticket, try ${T[i].tries + 1}…`, 'bad'); queue.push(i); spots(); stat(); continue; }
        T[i].tx = .9; T[i].ty = .55; T[i].tz = 2.3; done++; stat(); k.note('Failed 3 times: moved to the dead letter queue.', 'good'); await k.wait(200);
      }
    };
    const rush = (n = N, bad = -1) => k.run(async () => {
      reset(); total = n; stat(); for (let i = n; i < N; i++) put(i, ...seat(i), Math.PI);
      if (bad >= 0) { T[bad].bad = true; T[bad].tries = 0; paper.color(bad, C.red); }
      if (!mq) {
        k.note('Each customer has to stand at the counter until the food is cooked…', 'bad');
        for (let i = 0; i < n; i++) {
          await go(i, -4.05, 0, 260); slip(i, -3.1, 1.3, 0); const ok = await cook(0, i, 850); k.stat('wait', `~${(i + 1) * 5} s`, 'bad');
          if (ok) finish(0, i); else { T[i].on = false; paper.hide(i); done++; stat(); k.note('When the kitchen fails, the customer gets the error and the order is lost.', 'bad'); crowd.color(i, C.red); await k.wait(600); crowd.color(i, BODY[i % 6]); }
          go(i, ...seat(i), 500, Math.PI); for (let j = i + 1; j < n; j++) go(j, ...line(j - i - 1), 320);
        }
        k.note(`The last one waits ~${n * 5} s. The cashier is stuck too and can't serve anyone else.`, 'bad'); return;
      }
      live = true; k.note('Take the ticket, reply at once, cook later.'); const crew = Array.from({ length: team }, (_, c) => work(c));
      for (let i = 0; i < n; i++) { await go(i, -4.05, 0, 150); slip(i, -3.1, 1.3, 0); queue.push(i); spots(); stat(); k.stat('wait', '~0.1 s', 'good'); go(i, ...seat(i), 460, Math.PI); for (let j = i + 1; j < n; j++) go(j, ...line(j - i - 1), 140); await k.wait(60); }
      if (bad < 0) k.note(team < 3 ? 'Everyone\'s sat down, but tickets are piling up. Press “Add a cook” now.' : 'Three kitchens pull tickets, and the line shrinks fast.', team < 3 ? '' : 'good');
      await Promise.race([Promise.all(crew), (async () => { while (done < total) await k.wait(200); })()]); live = false;
      if (bad < 0) k.note('All 8 dishes done, and nobody had to stand at the counter.', 'good');
    });
    const hire = () => { if (team === 3) { team = 1; k.note('Send two kitchens on break, leaving one.'); if (!live) roster(); else { live = false; k.run(async () => reset()); } return; } const c = team++; roster(); k.pop(chefs[c]); k.puff(chefs[c], { n: 10 }); if (mq && live) work(c); k.note(mq ? `${team} kitchens pull tickets from one line.` : 'More cooks won\'t help if the cashier still waits on each customer.', mq ? 'good' : 'bad'); };
    k.run(async () => reset());

    return {
      fit: { center: [-.15, 1.1, .1], box: [12.4, 3, 5.9], az: .2, pol: 1, tall: { box: [12.2, 2.8, 5.2], az: .06, pol: .92 } },
      stats: [['wait', 'Customer waits'], ['q', 'Tickets waiting'], ['done', 'Done']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Wait for kitchen'], ['on', 'With queue']], value: 'off' },
        { type: 'btn', id: 'rush', label: '8 customers', main: true },
        { type: 'btn', id: 'hire', label: 'Add a cook' },
        { type: 'btn', id: 'bad', label: 'Bad ticket' },
      ],
      hello: 'Have 8 customers order at once and see who has to stand and wait.',
      on(id, v) { if (id === 'mode') { mq = v === 'on'; k.run(async () => reset()); k.note(mq ? 'The cashier just clips the ticket on the line.' : 'The cashier must wait for the kitchen to finish each dish.'); } if (id === 'rush') rush(); if (id === 'bad') rush(4, 1); if (id === 'hire') hire(); },
      tick(dt) {
        const s = Math.min(1, dt * 9);
        for (let i = 0; i < N; i++) { const t = T[i]; if (!t.on) continue; const dx = t.tx - t.x, dy = t.ty - t.y, dz = t.tz - t.z; if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) < .002 && t.still) continue; t.x += dx * s; t.y += dy * s; t.z += dz * s; t.still = Math.abs(dx) + Math.abs(dy) + Math.abs(dz) < .002; paper.set(i, t.x, t.y, t.z); }
      },
    };
  },
};
