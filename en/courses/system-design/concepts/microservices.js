// Microservices: một bếp to làm mọi món (monolith) so với khu ẩm thực nhiều quầy riêng.
export default {
  real: 'Food court',
  map: [['One big kitchen makes everything', 'Monolith'], ['One dish per stall', 'One microservice'], ['A stall\'s own pantry', 'Its own database'], ['Staff running back and forth', 'Calls over the network (API, event)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'One big kitchen cooks everything, so a fire stops it all. Split into stalls, one dish each. If the cake stall burns, the tea stall still sells.',
  kid: ['So should every shop split up?',
    ['No. A shop with three people and ten stalls would spend all day running around.', '“Three people, ten stalls, so tiring!”'],
    ['No. Small teams should keep a monolith to avoid overhead and network calls.', '“Is mono-lith a toy?” Correct, but Na can\'t feel the pain. Tell about three people running ten stalls.'],
    ['Yes, the more stalls you split into, the better, and splitting costs nothing extra.', '“Then who carries things back and forth?” Exactly: stalls must run to each other, which is extra work.']],
  gaps: [
    ['What if someone orders a tea and a cake?', 'The two stalls have to message each other. One more place to be slow or break.', 'Pick “Many stalls”, then press “Place an order”.'],
    ['What if the tea stall gets too busy?', 'Just open more tea stalls, and leave cake alone.', 'Press “Tea rush”.'],
    ['Can the stalls share one pantry?', 'Better not. One stall rearranges it and the other can\'t find things, so you haven\'t really split.'],
  ],
  when: ['Many teams trip over each other in one codebase', 'Some part needs to scale very differently from the rest', 'You want one part to fail while the rest keeps selling'],
  cost: ['Network calls are slower and can fail', 'Data lives in many places and is hard to keep in sync', 'Each one adds deploys, monitoring and tracing'],
  numbers: [['In-process function call', 'a few nanoseconds'], ['Call to another service', '~1–5 ms'], ['One team owns', '~1–3 services']],
  say: 'I start with a monolith split into clear modules. When payments need their own deploys and search needs its own scaling, I split those two off first.',
  deep: [
    ['Where do you draw service boundaries?', 'Along the business: orders, payments, inventory. Two services that always deploy together or constantly call each other are split wrong.'],
    ['Can services share a database?', 'Better not. Change one column and the group breaks: a distributed monolith. Each service owns its data, and others ask via API or listen for events.'],
    ['A request passes 5 services, each 99.9%. Then what?', 'In series you get about 99.5%. So you need timeouts, retries, circuit breakers, and queues for non-urgent work.'],
  ],
  quiz: [
    { q: 'A 4-person startup, product still unclear. What do you pick?', a: ['20 microservices to be safe', 'A tidy modular monolith', 'One service per screen'], ok: 1, why: 'With few people and many services, most time goes to operations. Split later, when it really hurts.' },
    { q: 'The review service is down. What should the product page do?', a: ['Error out the whole page', 'Show the page, hide reviews', 'Wait until it comes back'], ok: 1, why: 'That\'s the point of splitting: a side part fails and the main part still sells.' },
    { q: 'What shows the split is wrong?', a: ['Each team can deploy alone', 'One feature means deploying 5 services', 'Each service has its own database'], ok: 1, why: 'Having to deploy together means they\'re still tightly stuck, just with network delay added.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, NAME = ['Tea', 'Cake', 'Cashier', 'Delivery'], COL = [C.mint, C.pink, C.yellow, C.sky], P = [[-3.4, -1.5], [0, -1.5], [3.4, -1.5], [3.4, 1.3]];
    k.platform(11.2, 6.8, '#f1e2c8', .14);
    // Bếp chung: một nhà, bốn khu
    const mono = k.build(() => {
      const p = [[G.box(8.4, .18, 2.7, .05), '#ffffff', 0, .09, 0], [G.box(8.4, 2, .16, .05), '#fff0d6', 0, 1.1, -1.3], [G.box(.16, 2, 2.6, .05), '#fff0d6', -4.15, 1.1, 0], [G.box(.16, 2, 2.6, .05), '#fff0d6', 4.15, 1.1, 0], [G.box(8.6, .16, .7, .05), C.red, 0, 2.15, -1.1], [G.cyl(.24, .3, .9), C.steel, 3.1, 2.6, -1.1]];
      COL.forEach((c, i) => { const x = -3.05 + i * 2.03; p.push([G.box(1.8, .74, .8, .06), c, x, .55, .55], [G.box(1.88, .09, .9, .03), '#ffffff', x, .96, .55], [G.cyl(.2, .17, .26), C.steel, x - .4, 1.13, .5, { f: 'metal' }], [G.box(.5, .3, .4, .04), '#ffffff', x + .4, 1.14, .5], [G.box(1.2, .5, .1, .03), c, x, 1.55, -1.18]); });
      return p;
    });
    mono.position.set(0, Y, -.6);
    const monoL = k.explain(mono, 'One shared kitchen', () => 'everything in one place, on one circuit breaker.', { y: 2.75 });
    const cooks = k.crowd(4, COL); COL.forEach((c, i) => cooks.set(i, -3.05 + i * 2.03, -1.15, 0, 1, Y + .18));
    // Quầy riêng
    const stall = c => k.build(() => { const p = [[G.box(2.3, .12, 1.7, .05), '#ffffff', 0, .06, 0], [G.box(2, .78, .66, .06), c, 0, .5, .42], [G.box(2.1, .09, .78, .03), '#ffffff', 0, .93, .42], [G.box(.08, 1.9, .08, .02), C.steel, -.98, 1, .7], [G.box(.08, 1.9, .08, .02), C.steel, .98, 1, .7], [G.box(.08, 1.9, .08, .02), C.steel, -.98, 1, -.7], [G.box(.08, 1.9, .08, .02), C.steel, .98, 1, -.7], [G.cyl(.18, .15, .24), C.steel, -.5, 1.1, .4, { f: 'metal' }], [G.cyl(.26, .26, .5), C.white, .68, .37, -.42], [G.cyl(.27, .27, .06), C.yellow, .68, .64, -.42]]; for (let i = 0; i < 7; i++) p.push([G.box(.33, .07, 1.8, .02), i % 2 ? '#ffffff' : c, -.99 + i * .33, 2 + (i % 2) * .005, 0]); return p; }, 'stall' + c);
    const stalls = P.map(([x, z], i) => { const g = stall(COL[i]); g.position.set(x, Y, z); return g; }), chefs = P.map(([x, z], i) => { const p = k.person(COL[i], { hat: 'chef' }); p.position.set(x - .15, Y + .12, z - .1); return p; });
    const extra = [[-1.7, .75], [.9, 1.1]].map(([x, z]) => { const g = stall(COL[0]); g.position.set(x, Y, z); g.visible = false; return g; });
    const tags = stalls.map((s, i) => k.explain(s, NAME[i], ['its own kitchen and pantry. If busy, add just this stall.', 'if this stall breaks, people can still buy tea.', 'keeps its own money book, others must ask through an API.', 'starts only after hearing “order paid”.'][i], i === 3 ? { y: -.1, z: 1.2 } : { y: 2.4 }));
    const hop = [k.path([[-2.2, 1.1, -.7], [2.3, 1.1, -.7]], { lift: 1.1 }), k.path([[3.4, 1.1, -.6], [3.4, 1.2, 1]], { lift: .9 }), k.path([[-3.7, .9, 2], [-3.5, 1.1, -.6]], { lift: .8 })];
    const inside = [k.path([[-3.7, .9, 2], [-3.05, 1.2, .3]], { lift: .8 }), k.path([[-3.05, 1.3, .3], [1.01, 1.3, .3]], { lift: .4 }), k.path([[1.01, 1.3, .3], [3.04, 1.3, .3]], { lift: .4 })];
    const guest = k.person(C.purple, { hair: '#7a4b2a' }); guest.position.set(-3.8, Y, 2); const say = k.label(guest, 'Waiting for order', { y: -.1, z: 1.35 });
    const smoke = [0, 1.6, 0];

    let micro = false, burn = null, turn = 1;
    const reset = () => {
      burn = null; mono.visible = !micro; monoL.show(!micro); COL.forEach((c, i) => { cooks.color(i, c); if (micro) cooks.hide(i); else cooks.set(i, -3.05 + i * 2.03, -1.15, 0, 1, Y + .18); }); k.state(mono, null);
      stalls.forEach((s, i) => { s.visible = chefs[i].visible = micro; k.state(s, null); chefs[i].rotation.z = 0; tags[i].show(micro).cls('').text(NAME[i]); }); extra.forEach(e => { e.visible = false; });
      say.text('Waiting for order').cls(''); k.stat('up', '4/4 items', 'good'); k.stat('add', 0); k.stat('net', micro ? '~6 ms' : '~0 ms');
    };
    const fire = () => k.run(async () => {
      reset(); const i = micro ? turn : 1; turn = turn % 3 + 1;
      const x = micro ? P[i][0] : -1.02, z = micro ? P[i][1] : -.4; burn = [x, z]; k.puff([x, 1.4, z], { n: 24, color: [C.orange, C.red, C.yellow] });
      if (!micro) {
        k.note('The cake kitchen catches fire…'); k.shake(mono, 900, .05); await k.wait(1000); k.state(mono, 'hot'); await k.wait(700); k.state(mono, 'dead'); COL.forEach((c, j) => cooks.color(j, '#bab4a5')); COL.forEach((c, j) => cooks.set(j, -3.4 + j * 2.2 + 1.1, 1.7, 0, 1, Y));
        say.text('Can\'t buy a thing').cls('hot'); k.shake(guest); k.stat('up', '0/4 items', 'bad'); k.note('One shared kitchen: a small fault takes everything down, tea and cashier too.', 'bad');
      } else {
        k.state(stalls[i], 'hot'); k.shake(stalls[i], 700, .06); await k.wait(900); k.state(stalls[i], 'dead'); tags[i].text('Down').cls('hot'); chefs[i].rotation.z = .3;
        k.stat('up', '3/4 items', 'warn'); say.text(i === 2 ? 'I\'ll pay later' : 'Tea still sells').cls('good'); k.note(`Only the ${NAME[i].toLowerCase()} stall is down. The other three keep selling.`, 'good');
      }
    });
    const grow = () => k.run(async () => {
      reset(); k.note('Hot noon, everyone wants tea. You need more tea capacity.'); await k.wait(700);
      if (!micro) { k.shake(mono, 500, .03); await k.move(mono, { s: 1.06 }, 300); mono.scale.setScalar(1); k.stat('add', '4 kitchens', 'bad'); say.text('Still queuing').cls('hot'); k.note('To serve more tea you must build a whole new kitchen, cake and delivery included.', 'bad'); }
      else { for (const e of extra) { e.visible = true; await k.pop(e); k.puff(e.position, { n: 10 }); } k.stat('add', '2 tea stalls', 'good'); say.text('Tea right away').cls('good'); k.note('Just add a tea stall. The rest stays, which saves money.', 'good'); }
    });
    const order = () => k.run(async () => {
      reset(); k.note('One order goes through tea, cashier, then delivery.'); let ms = 0; const ps = micro ? [hop[2], hop[0], hop[1]] : inside;
      for (let i = 0; i < 3; i++) { await k.send(ps[i], { color: C.yellow, size: .2, speed: micro ? 3.4 : 9 }); if (i || micro) ms += micro ? 2 : 0; k.stat('net', `~${ms} ms`, micro ? 'warn' : 'good'); if (micro) { const [x, z] = P[[0, 2, 3][i]]; k.puff([x, 1.4, z], { n: 6, color: C.yellow }); } }
      say.text('Order taken').cls('good'); k.note(micro ? 'Each hop between stalls is a network call: slower, and it can drop.' : 'In one kitchen you just hand it over. That\'s the monolith\'s strength.', micro ? '' : 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.1, .1], box: [10.8, 3.4, 6.2], az: .22, pol: 1, tall: { box: [10.4, 3.4, 5.8], az: .08, pol: .88 } },
      stats: [['up', 'Still selling'], ['add', 'Must add'], ['net', 'Call delay']],
      controls: [
        { type: 'seg', id: 'mode', options: [['mono', 'One kitchen'], ['micro', 'Many stalls']], value: 'mono' },
        { type: 'btn', id: 'fire', label: 'Cake fire', main: true },
        { type: 'btn', id: 'grow', label: 'Tea rush' },
        { type: 'btn', id: 'order', label: 'Place an order' },
      ],
      hello: 'Press “Cake fire” and see if tea and the cashier can still sell.',
      on(id, v) { if (id === 'mode') { micro = v === 'micro'; turn = 1; k.run(async () => reset()); k.note(micro ? 'Each stall has its own kitchen, pantry and staff. Try the fire again.' : 'All in one kitchen, one circuit breaker.'); } if (id === 'fire') fire(); if (id === 'grow') grow(); if (id === 'order') order(); },
      tick(dt, t) { if (burn && (smoke[1] += dt) > 1.75) { smoke[1] = 1.6; smoke[0] = burn[0]; smoke[2] = burn[1]; k.puff(smoke, { n: 2, color: '#7d7a74', up: 1.6, spread: .5, g: -.5, size: .24, life: 1.4, grow: true }); } for (let i = 0; i < 4; i++) if (chefs[i].rotation.z === 0) chefs[i].children[0].position.y = Math.abs(Math.sin(t * 2.4 + i)) * .03; },
    };
  },
};
