import { queueSim, stagger } from './load-balancer.js';

/** Bếp có đầu bếp, nhìn về +z. n = số lò. Dùng chung với bài nâng cấp máy. */
export function kitchen(k, n = 2) {
  const { G, C } = k, w = .5 + n * .55;
  const stove = k.build(() => {
    const p = [[G.box(w, .82, .74, .05), C.white, 0, .41, 0], [G.box(w + .1, .07, .84, .03), C.steel, 0, .85, 0, { f: 'metal' }], [G.box(w * .8, .4, .03, .02), C.dark, 0, .4, .37], [G.box(w * .72, .3, .02, .01), '#e59a63', 0, .4, .385, { f: 'glow' }], [G.box(w, .5, .06, .03), C.gray, 0, 1.12, -.36]];
    for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * .55; p.push([G.cyl(.18, .16, .2, 20), i % 2 ? C.red : C.navy, x, 1.03, .02], [G.cyl(.16, .16, .03, 20), i % 2 ? '#ffd98a' : '#a8713f', x, 1.13, .02], [G.box(.05, .04, .28, .01), C.dark, x, 1.06, .28], [G.sph(.03, 8), C.yellow, x, .72, .39, { f: 'glow' }]); }
    return p;
  }, 'stove' + n);
  const chef = k.person(C.white, { hat: 'chef' }); chef.position.set(0, 0, -.68);
  return { stove, chef, g: k.group(stove, chef), w };
}

const RPS = 500, vn = n => n.toLocaleString('en');
export default {
  real: 'A row of kitchens',
  map: [['One cook', 'One server'], ['Open identical kitchens', 'Add servers, same code'], ['One burns, others cook', 'Fault tolerance'], ['Who points customers to kitchens', 'Load balancer']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Instead of finding one super-strong person, hire ten ordinary ones who cook the same way. Busy? Hire more. One gets sick, the other nine keep cooking.',
  kid: ['Do ten cooks cook ten times faster?',
    ['Nearly, if they don\'t have to wait on each other at one shared fridge.', '“Oh, with a cramped fridge, more people don\'t help!”'],
    ['Nearly, if servers are stateless and not bottlenecked on a shared resource.', '“What\'s a bottle-neck?” Correct, but Na can\'t picture it. The shared fridge is easier to see.'],
    ['Always exactly ten times faster: however many you add, it gets that much faster.', '“What if there\'s only one fridge?” Ten people lining up at one fridge are slow too.']],
  gaps: [
    ['Who tells customers which kitchen to go to?', 'Someone at the door has to split them up. Without them, everyone goes to the first kitchen.', 'Press “Add kitchen” and see where customers go.'],
    ['If one kitchen catches fire, what about its customers?', 'They\'re sent to other kitchens. The rest get a bit busier.', 'Press “Kitchen fire”.'],
    ['If you still have ten cooks when it\'s quiet, isn\'t that wasteful?', 'Yes, you still pay all ten. So cut back when it\'s quiet.', 'Press “Remove kitchen”.'],
  ],
  when: ['Load beyond one machine, or still growing', 'You need to survive losing a machine', 'Load goes up and down, and you add or remove by the hour'],
  cost: ['You need a load balancer in front', 'Servers must be stateless, keeping no data of their own', 'More machines mean harder deploys and monitoring'],
  numbers: [['Minimum servers to run', '2–3 servers'], ['Price vs power', 'grows evenly']],
  say: 'I scale horizontally: many identical stateless servers behind a load balancer. Capacity grows almost linearly, and if one goes down, the site keeps running.',
  deep: [
    ['When does scaling out not help?', 'When the bottleneck is elsewhere, usually the database. More servers just call it more. Find the real jam first.'],
    ['How do you work out the number of servers?', '1 million users at 10 requests a day is ~120 per second, with 3–5x peaks. Divide by what each server handles at 60–70%, then add one spare (N+1).'],
    ['Can a database scale out like that?', 'Not easily, since it holds data. Add replicas for reads, shard for writes. Web servers are easier because they keep nothing.'],
  ],
  quiz: [
    { q: 'Peak is 3,000 requests per second, each server takes 500. How many should you run?', a: ['3 servers', '6 servers', '9–10 servers'], ok: 2, why: '6 means running at 100%: lose one and the other 5 are overloaded and go down too. Keep each at about 60–70% with spares.' },
    { q: 'You added 5 servers and the site is just as slow. What do you suspect first?', a: ['The database is the jam', 'You need 5 more servers', 'Users have weak networks'], ok: 0, why: 'More servers only help when servers are the bottleneck. Check the database\'s CPU, connections and slow queries first.' },
    { q: 'What lets you add servers freely?', a: ['Each server stores its own customers\' photos', 'Any server can handle any customer', 'All servers must sit in the same room'], ok: 1, why: 'That\'s stateless: sessions and files live in a shared store, so any server is as good as another.' },
  ],

  demo(k) {
    const { G, C } = k, MAX = 5, LZ = i => (i - (MAX - 1) / 2) * 1.75;
    k.platform(12.4, 9.4, '#f6ead3', .14);
    const lanes = Array.from({ length: MAX }, () => ({ rate: .62 }));
    const K = lanes.map((_, i) => { const b = kitchen(k, 2); b.g.position.set(4.3, .14, LZ(i)); b.g.rotation.y = -Math.PI / 2; return b; });
    k.build(lanes.flatMap((_, i) => [[G.box(5, .02, .05, .01), '#dcc9a3', .7, .15, LZ(i) - .5], [G.box(5, .02, .05, .01), '#dcc9a3', .7, .15, LZ(i) + .5]]));
    k.build([[G.box(1.1, .03, 2.4, .02), C.yellow, -5.3, .155, 0], [G.box(.12, 2, .12, .03), C.navy, -5.7, 1.14, -1.2], [G.box(.12, 2, .12, .03), C.navy, -5.7, 1.14, 1.2], [G.box(.2, .3, 2.6, .05), C.pink, -5.7, 2.2, 0]]);
    let n = 1, load = 1500, acc = 0, clock = 0, burnt = -1;
    const lb = K.map((b, i) => k.explain(b.g, 'Kitchen ' + (i + 1), () => i >= n ? 'empty spot, press “Add kitchen” to open one.' : S.dead[i] ? 'on fire, customers must go to another kitchen.' : 'just like the others, anyone who comes in gets served.', stagger(k, i, 2)));
    const up = i => i < n && !S.dead[i];
    const pick = () => { let b = -1; for (let i = 0; i < MAX; i++) if (up(i) && (b < 0 || S.q[i].length < S.q[b].length)) b = i; return b; };
    const S = queueSim(k, { lanes, max: 40, entry: [-6, 0], gate: [-3.6, 0], pick, out: 5.9, cap: 9, slot: (l, i, p) => { p[0] = 3 - i * .66; p[1] = LZ(l); } });
    S.onDone = l => k.puff([3.7, 1.5, LZ(l)], { n: 4, color: C.mint, size: .06 });
    const live = () => { let a = 0; for (let i = 0; i < n; i++) if (!S.dead[i]) a++; return a; };
    const paint = () => { K.forEach((b, i) => { const st = i >= n ? 'ghost' : S.dead[i] ? 'dead' : null; k.state(b.g, st); lb[i].text(i >= n ? 'Empty' : S.dead[i] ? 'Fire' : 'Kitchen ' + (i + 1)).cls(i >= n ? 'off' : S.dead[i] ? 'hot' : ''); }); show(); };
    const show = () => { const a = live(), u = a ? load / (a * RPS) : Infinity; k.stat('cap', vn(a * RPS) + '/s'); k.stat('u', a ? Math.round(u * 100) + '%' : 'down', u > 1 ? 'bad' : u > .8 ? 'warn' : 'good'); k.stat('cost', '~' + n * 70 + ' $'); return u; };
    const say = u => u > 1 ? k.note(`Kitchens: ${live()}, capacity ${vn(live() * RPS)} customers/s, load ${vn(load)}. Not enough.`, 'bad') : load > (live() - 1) * RPS ? k.note('Enough, but lose one kitchen and it\'s overloaded.') : k.note('Room to spare. Lose a kitchen and the rest can still cope.', 'good');
    const fix = () => { if (burnt >= 0) { S.dead[burnt] = false; burnt = -1; } };
    paint();
    return {
      fit: { center: [0, .9, 0], box: [12, 2.4, 9], az: -.42, pol: .88, tall: { center: [0, 1.4, 0], box: [12, 3.4, 9], az: -.3, pol: .72 } },
      stats: [['u', 'Load per kitchen'], ['cap', 'Capacity'], ['cost', 'Cost per month']],
      controls: [
        { type: 'btn', id: 'add', label: 'Add kitchen', main: true },
        { type: 'btn', id: 'less', label: 'Remove kitchen' },
        { type: 'btn', id: 'burn', label: 'Kitchen fire' },
        { type: 'range', id: 'load', label: 'Customers/s', min: 250, max: 2500, step: 250, value: 1500, format: vn },
      ],
      hello: 'One kitchen handles 500 customers/s, and you have 1,500. Open more.',
      on(id, v) {
        if (id === 'add') { if (n === MAX) return k.note('No more room in this model. In real life you can add thousands of servers.'); n++; paint(); k.pop(K[n - 1].g); say(show()); }
        if (id === 'less') { fix(); if (n === 1) { paint(); return k.note('You need at least one kitchen.'); } n--; S.drop(n); paint(); say(show()); }
        if (id === 'burn') {
          if (burnt >= 0) { fix(); paint(); return k.note('Fixed, the kitchen is back at work.', 'good'); }
          burnt = 0; S.dead[0] = true; S.drop(0); paint(); k.puff([4.3, 1.5, LZ(0)], { n: 22, color: [C.steel, C.red, C.orange], up: 2.6, g: .8, life: 1.4 });
          const u = show(); k.note(n === 1 ? 'With only one kitchen, the whole shop stops. That\'s a single point of failure.' : u > 1 ? 'The other kitchens take over but get overloaded. You need spare ones.' : 'Customers move to another kitchen, and the shop keeps running.', n === 1 || u > 1 ? 'bad' : 'good');
        }
        if (id === 'load') { load = v; say(show()); }
      },
      tick(dt, t) {
        acc += dt * Math.min(4.5, load / RPS * .62); if (acc >= 1) { acc -= 1; S.spawn(); }
        S.step(dt, t);
        for (let i = 0; i < n; i++) if (!S.dead[i]) K[i].chef.position.y = S.q[i].length ? Math.abs(Math.sin(t * 9 + i)) * .06 : 0;
        clock += dt; if (clock > .8 && burnt >= 0) { clock = 0; k.puff([4.3, 1.2, LZ(burnt)], { n: 3, color: [C.steel, C.orange], up: 1.8, g: -.4, life: 1.1, grow: true }); }
      },
    };
  },
};
