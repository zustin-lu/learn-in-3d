// Gọi điện báo từng nhà, hay phát một lần trên đài cho ai dò đúng kênh thì nghe.
export default {
  real: 'Radio station',
  map: [['Announcer', 'Publisher'], ['Radio channel', 'Topic'], ['A house with a radio', 'Subscriber'], ['Buy one more radio', 'Add a receiver, the sender stays the same']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The announcer says “New order!” on the loudspeaker just once. The warehouse hears it and fetches goods, delivery hears it and readies a truck. No need to know who\'s listening.',
  kid: ['Why not phone each one instead?',
    ['Because one more listener means one more call, and if anyone\'s busy, you wait.', '“Say it once and the whole street hears!”'],
    ['Because the publisher must be decoupled from subscribers to broadcast events widely.', '“Is subscriber a doorbell?” Correct, but Na doesn\'t see why calling each one is bad.'],
    ['Because phone calls cost money, while a loudspeaker doesn\'t cost a single cent.', '“If calls are free, call each one?” Still no. The bad part is remembering and waiting for each.']],
  gaps: [
    ['What if your radio is off when she announces?', 'If it\'s live, you miss it. Some stations record, so you can pick up where you stopped.', 'Press “Break email”, then “New order”.'],
    ['When a new house wants to listen, what does she do?', 'Nothing at all. That house tunes to the right channel itself.', 'Press “Add a receiver”.'],
    ['How is this different from tickets in the kitchen?', 'A ticket is gone once one person takes it. A loudspeaker reaches every house.'],
  ],
  when: ['One event that many services care about', 'New receivers often get added over time', 'The sender doesn\'t need to know who has finished'],
  cost: ['Hard to trace where one event has been', 'Each finishes at its own time, so data disagrees briefly', 'Changing the message shape hits every receiver'],
  numbers: [['1 message, 5 receivers', 'sent once'], ['Common tools', 'Kafka, SNS']],
  say: 'On a new order, the Orders service just publishes order.created. Email, Inventory and Analytics subscribe on their own, so adding one needs no change or redeploy of Orders.',
  deep: [
    ['How is it different from a message queue?', 'Queue: each message goes to one worker. Pub/Sub: every subscriber gets a copy. Often you combine them: each subscriber gets its own queue.'],
    ['If a subscriber is down, is the message lost?', 'It depends. Kafka keeps a log, so you resume where you stopped. Redis Pub/Sub keeps nothing, so if you\'re away you miss it.'],
    ['How do you keep writing to the database and publishing in sync?', 'Use a transactional outbox: write the event to a table in the same transaction, then a separate process reads it and publishes.'],
  ],
  quiz: [
    { q: 'The Loyalty team wants to hear about every new order. With Pub/Sub, who changes code?', a: ['Only Loyalty, by subscribing to the topic', 'The Orders team, adding a call to them', 'Both teams, deploying at the same time'], ok: 0, why: 'The sender doesn\'t know, or need to know, how many are listening.' },
    { q: '10 workers must share compressing 1,000 videos, each video once. What do you use?', a: ['Pub/Sub, all 10 workers get every video', 'Call each worker directly', 'A message queue, one worker per video'], ok: 2, why: 'To split work, use a queue. If 10 workers each subscribed, every video would be compressed 10 times.' },
    { q: 'The Email service is down for 10 minutes. With Kafka, what happens?', a: ['Orders go down too until Email is back', 'Orders still work, Email catches up later', 'Orders still work, those emails are lost'], ok: 1, why: 'Messages sit in the log. Email comes back and reads from where it stopped.' },
  ],

  demo(k) {
    const { G, C } = k, SHOP = [-4.3, 0], TW = [-1.65, 0];
    const SUB = [['Email', 1.2, -2.3, C.sky], ['Inventory', 2.95, 0, C.orange], ['Analytics', 1.2, 2.3, C.mint], ['Loyalty', 4.7, -2.3, C.yellow], ['Anti-fraud', 4.7, 2.3, C.purple]];
    const TELL = ['send the customer a confirmation.', 'update stock and pack.', 'add up today\'s sales.', 'give the customer reward points.', 'spot odd orders and block stolen cards.'];
    k.platform(13, 6.6, '#e9d3ae', .14);
    const shop = k.shop(C.pink); shop.scale.setScalar(.72); shop.position.set(SHOP[0], .14, SHOP[1]); shop.rotation.y = .55;
    // Tháp phát sóng
    const tp = [[G.cyl(.62, .74, .16, 32), C.steel, 0, .08, 0]]; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) tp.push([G.cyl(.035, .05, 2.3, 8), C.red, x * .24, 1.25, z * .24, { rz: x * .13, rx: -z * .13 }]);
    for (let i = 0; i < 4; i++) { const w = .72 - i * .14; tp.push([G.box(w, .05, .05, .01), C.white, 0, .5 + i * .5, w / 2], [G.box(w, .05, .05, .01), C.white, 0, .5 + i * .5, -w / 2], [G.box(.05, .05, w, .01), C.white, w / 2, .5 + i * .5, 0], [G.box(.05, .05, w, .01), C.white, -w / 2, .5 + i * .5, 0]); } tp.push([G.cyl(.02, .03, .7, 8), C.white, 0, 2.7, 0], [G.sph(.1), C.red, 0, 3.08, 0, { f: 'glow' }]);
    const tower = k.build(tp); tower.position.set(TW[0], .14, TW[1]);
    // Bên nhận: mỗi bên một bệ, một radio, một món đặc trưng
    const icon = [
      [[G.box(.78, .52, .07, .03), '#ffffff', 0, .27, 0], [G.box(.52, .05, .03, .01), C.red, -.17, .38, .04, { rz: -.62 }], [G.box(.52, .05, .03, .01), C.red, .17, .38, .04, { rz: .62 }]],
      [[G.box(.6, .5, .5, .03), C.wood, -.08, .25, 0], [G.box(.12, .505, .51, .01), '#fff6df', -.08, .25, 0], [G.box(.36, .32, .34, .03), '#c98d55', .1, .67, .02]],
      [[G.box(.18, .28, .18, .02), C.red, -.28, .14, 0], [G.box(.18, .5, .18, .02), C.yellow, -.03, .25, 0], [G.box(.18, .78, .18, .02), C.mint, .22, .39, 0]],
      [[G.cyl(.32, .32, .1, 30), C.yellow, 0, .33, 0, { rx: Math.PI / 2 }], [G.cyl(.23, .23, .12, 30), '#ffe58a', 0, .33, 0, { rx: Math.PI / 2 }]],
      [[G.torus(.24, .055), C.navy, -.05, .48, 0], [G.cyl(.23, .23, .02, 24), '#bfe0ff', -.05, .48, 0, { rx: Math.PI / 2, f: 'glass' }], [G.cyl(.05, .05, .42, 10), C.navy, .2, .18, 0, { rz: .75 }]],
    ];
    const subs = SUB.map(([, x, z, c], i) => { const g = k.build([[G.cyl(.86, .92, .16, 36), c, 0, .08, 0], [G.box(.5, .3, .22, .04), C.white, .42, .31, .42], [G.cyl(.08, .08, .03, 16), C.dark, .32, .31, .54, { rx: Math.PI / 2 }], [G.box(.14, .1, .02, .01), C.yellow, .5, .33, .54], [G.cyl(.01, .01, .34, 6), C.steel, .62, .6, .4, { rz: -.3, f: 'metal' }]]); const p = k.build(icon[i]); p.scale.setScalar(1.15); p.position.set(-.12, .16, -.12); g.add(p); g.position.set(x, .14, z); return g; });
    const labs = subs.map((g, i) => k.explain(g, SUB[i][0], () => 'hears about new orders to ' + TELL[i], i === 2 || i === 4 ? { y: 0, z: 1.05 } : { y: 1.4 }));
    const wires = SUB.map(([, x, z], i) => k.path([[SHOP[0] + 1, .8, SHOP[1] + .3], [(SHOP[0] + x) / 2, i > 2 ? 1.9 : 1.2, z * .9], [x - .5, .75, z]], { tension: .5 })), cords = wires.map(p => k.pipe(p, { r: .035, color: C.blue }));
    const feed = k.path([[SHOP[0] + .9, 1, .3], [TW[0] - .4, 2.2, 0], [TW[0], 3.1, 0]], { tension: .5 }), feedPipe = k.pipe(feed, { r: .035, color: C.orange });
    const rings = [0, 1, 2].map(() => { const m = k.mesh(G.torus(1, .03), C.orange, { emissive: C.orange, glow: .5, opacity: .9 }); m.rotation.x = Math.PI / 2; m.visible = false; return m; });
    const shopL = k.explain(shop, 'Orders', () => pub ? 'publishes one message and moves on.' : 'has to call each one in turn.', { x: -.45, y: 2.6 }), towL = k.explain(tower, 'Topic', 'the order.created channel. Every subscriber gets a copy.', { y: 3.35 });

    let pub = false, n = 3, edits = 0;
    const base = () => {
      subs.forEach((g, i) => { g.visible = i < n; labs[i].show(i < n); labs[i].cls(''); k.state(g, null); g.position.y = .14; g.scale.setScalar(1); }); cords.forEach((c, i) => { c.visible = !pub && i < n; c.material.color.set(C.blue); }); rings.forEach(r => { r.visible = false; });
      tower.visible = feedPipe.visible = pub; towL.show(pub); shopL.cls(''); shop.position.x = SHOP[0]; k.stat('edit', edits, edits ? 'bad' : '');
    };
    const mode = v => k.run(async () => { pub = v; n = 3; edits = 0; base(); k.stat('sent', '–'); k.stat('ms', '–'); });
    const nod = async i => { labs[i].cls('good'); k.puff([SUB[i][1], .9, SUB[i][2]], { color: SUB[i][3], n: 8 }); await k.move(subs[i], { y: .5 }, 170, k.ease.out); await k.move(subs[i], { y: .14 }, 260, k.ease.bounce); };
    const wave = () => rings.forEach((r, j) => { r.position.set(TW[0], 3, 0); k.tween(1300, t => { r.visible = t < 1; const s = .2 + t * 7; r.scale.set(s, s, 1); r.position.y = 3 - t * 2.1; r.material.opacity = .85 * (1 - t); }, k.ease.out, j * 190); });
    const order = down => k.run(async () => {
      base(); k.stat('sent', 0); k.stat('ms', '0 ms'); if (down) { k.state(subs[0], 'dead'); labs[0].cls('off'); }
      if (!pub) {
        k.note(down ? 'Email is broken, and Orders calls Email first…' : `New order: calling ${n} services in turn, one after the other.`);
        for (let i = 0; i < n; i++) {
          await k.send(wires[i], { speed: 7, color: C.orange, size: .17 }); k.stat('sent', i + 1, i > 1 ? 'bad' : '');
          if (down && !i) { cords[0].material.color.set(C.red); shopL.cls('hot'); await k.tween(2200, t => k.stat('ms', `${Math.round(t * 30)} s`, 'bad'), k.ease.lin); await k.shake(shop, 600, .05); k.note('Orders hangs too, and the rest never find out.', 'bad'); return; }
          nod(i); k.stat('ms', `~${(i + 1) * 80} ms`, 'bad'); await k.send(wires[i], { speed: 9, color: C.mint, size: .11, rev: true });
        }
        k.note(`The customer waits through ${n} calls. More services, more waiting.`, 'bad'); return;
      }
      k.note('New order: publish exactly one message to the channel.'); await k.send(feed, { speed: 5, color: C.orange, size: .18 }); k.stat('sent', 1, 'good'); k.stat('ms', '~5 ms', 'good'); k.puff([TW[0], 3.2, 0], { color: C.yellow, n: 10 }); wave(); await k.wait(520);
      await Promise.all(subs.slice(0, n).map((_, i) => down && !i ? null : k.wait(i > 2 ? 220 : 0).then(() => nod(i))));
      if (!down) { k.note(`${n} receivers get it from a single publish.`, 'good'); return; }
      k.note('Email is down, others still receive. Email\'s message waits.'); await k.wait(2000); k.state(subs[0], null); labs[0].cls(''); k.puff(subs[0], { n: 10 }); await k.wait(350); nod(0); k.note('Email is back and picks up where it left off, losing nothing (if the channel keeps messages, like Kafka).', 'good');
    });
    const add = () => k.run(async () => {
      if (n === 5) { n = 3; edits = 0; base(); k.note('Back to the first three receivers.'); return; }
      base(); const i = n++; subs[i].visible = true; k.pop(subs[i]);
      if (pub) { labs[i].show(true); k.note(`${SUB[i][0]} tunes in on its own. Orders doesn't change a line.`, 'good'); return; }
      k.note(`To tell ${SUB[i][0]} too, you must open and edit the Orders code…`, 'bad'); await k.shake(shop, 700, .05); edits++; k.stat('edit', edits, 'bad'); labs[i].show(true); cords[i].visible = true; k.note(`Edit and redeploy Orders, just because ${SUB[i][0]} wants to hear.`, 'bad');
    });
    mode(false);

    return {
      fit: { center: [.1, 1.55, 0], box: [12.6, 3.7, 6], az: .2, pol: 1.02, tall: { center: [.1, .1, .3], box: [12.4, 3.8, 5.6], az: .08, pol: .94 } },
      stats: [['sent', 'Sends'], ['ms', 'Orders waits'], ['edit', 'Code changes']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Call each'], ['on', 'Publish once']], value: 'off' },
        { type: 'btn', id: 'order', label: 'New order', main: true },
        { type: 'btn', id: 'add', label: 'Add a receiver' },
        { type: 'btn', id: 'down', label: 'Break email' },
      ],
      hello: 'Press “New order” and count how many calls Orders makes.',
      on(id, v) { if (id === 'mode') { mode(v === 'on'); k.note(pub ? 'Published on the channel, whoever needs it tunes in.' : 'Orders calls each one itself.'); } if (id === 'order') order(false); if (id === 'down') order(true); if (id === 'add') add(); },
    };
  },
};
