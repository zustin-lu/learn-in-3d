import { kitchen } from './horizontal-scaling.js';
import { queueSim } from './load-balancer.js';

const vn = n => n.toLocaleString('en');
// Giá đi thẳng theo CPU (AWS m5: ~35 $ mỗi CPU mỗi tháng, 2 lên 96 CPU là 48 lần). Sức thật chỉ tăng ~24 lần vì khóa và phần code chạy một luồng.
const LV = [{ n: 1, cpu: 2, cap: 500, cost: 70, vis: .7, s: 1 }, { n: 2, cpu: 8, cap: 2000, cost: 280, vis: 1.6, s: 1.22 }, { n: 4, cpu: 32, cap: 6000, cost: 1120, vis: 2.8, s: 1.48 }, { n: 6, cpu: 96, cap: 12000, cost: 3360, vis: 4, s: 1.8 }];
export default {
  real: 'One-cook kitchen',
  map: [['A stronger cook', 'A faster CPU'], ['A bigger counter', 'More RAM'], ['Close to swap the stove', 'Downtime during upgrades'], ['Cook sick, shop closed', 'A single point of failure']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'One cook can\'t keep up, so get a stronger one and a bigger kitchen. Easy. But even the strongest person has only two hands, and when they\'re sick, you close.',
  kid: ['Can you keep getting a stronger one forever?',
    ['No. At some point nobody\'s stronger, and the price gets crazy high.', '“Like a superhero, there\'s only one!”'],
    ['No. Vertical scaling has limits and is a single point of failure.', '“Single what?” All correct, but Na can\'t picture it. Talk about a cook with only two hands.'],
    ['Yes. Just pay more and you can always find someone even stronger.', '“Can anyone cook a thousand dishes at once?” No. However much you pay, you hit a ceiling.']],
  gaps: [
    ['Do you close the shop to change kitchens?', 'Usually you close for a while to swap it, so people do it when it\'s quiet.', 'Press “Upgrade server”.'],
    ['If the cook gets sick, who cooks?', 'Nobody. There\'s only one, so the shop just closes.', 'Press “Break server”.'],
    ['So why not hire many people from the start?', 'Because swapping in a stronger one is fast, with no need to split customers up. For a small shop, that\'s enough.'],
  ],
  when: ['Early on, when you need relief today', 'Databases: upgrading is far easier than sharding', 'The software can\'t run on many machines yet'],
  cost: ['There\'s a ceiling, even the biggest machine has limits', 'Bigger costs more, and real power usually grows less than price', 'Still one machine, so if it goes down, the whole site is down'],
  numbers: [['Price of 96 vs 2 CPU machines (AWS m5)', '48 times'], ['Real power in this model', '~24 times']],
  say: 'First I upgrade the server, since it\'s fast and needs no code changes. But it has a ceiling and is still a single point of failure, so I scale out as load grows.',
  deep: [
    ['Why not scale out from the start?', 'Because you need a load balancer, shared sessions and multi-server deploys. For a few thousand users, one good machine is enough and cheaper.'],
    ['Do you take the site down to upgrade?', 'Usually yes, a few minutes to restart. For a database, upgrade a replica first, then promote it, so there\'s almost no downtime.'],
    ['Does double the CPU mean double the speed?', 'Not necessarily. If the jam is disk, locks or single-threaded code, more CPU barely helps. Measure first, then upgrade.'],
  ],
  quiz: [
    { q: 'A startup with 3,000 users is slow because the server\'s CPU is maxed out. It has to hold up tonight. What do you do first?', a: ['Rewrite the code to be lighter', 'Move to a more powerful server', 'Upgrade the database server'], ok: 1, why: 'Upgrading takes minutes, rewriting takes days, and the database isn\'t the jam. Get through tonight, then think about scaling out.' },
    { q: 'What can upgrading a server NOT fix?', a: ['CPU running at 100%', 'Freezes from too little RAM', 'The site goes down if the server does'], ok: 2, why: 'However big, it\'s still one machine. To survive a failure you need two or more.' },
    { q: 'CPU at 15%, disk at 100%, site slow. What if you buy more CPU?', a: ['Hardly anything changes', 'It gets about twice as fast', 'It gets a tiny bit faster'], ok: 0, why: 'Upgrade the actual bottleneck. Here it\'s the disk, so add indexes or a cache, or get a faster disk.' },
  ],

  demo(k) {
    const { G, C } = k;
    k.platform(12, 6.4, '#f6ead3', .14);
    k.build([[G.box(.14, 3.4, 5.6, .04), C.white, 5.7, 1.84, 0], [G.box(.18, .16, 5.7, .04), C.pink, 5.7, 3.56, 0]]);
    // Bốn cỡ bếp dựng sẵn, chỉ hiện một
    const K = LV.map(l => { const b = kitchen(k, l.n); b.g.remove(b.chef); b.chef.removeFromParent(); b.g.rotation.y = -Math.PI / 2; b.g.visible = false; return b; });
    const chef = k.person(C.white, { hat: 'chef' }), arms = k.build(() => [[G.sph(.13, 12), '#ffd2ab', -.3, .5, .08], [G.sph(.13, 12), '#ffd2ab', .3, .5, .08]]), body = k.group(chef, arms), spot = k.group(body);
    spot.position.set(4.75, .14, 0); body.rotation.y = -Math.PI / 2;
    const hood = k.build([[G.cyl(.34, .8, .5, 4), C.gray, 0, 0, 0, { ry: Math.PI / 4, f: 'metal' }], [G.box(.42, .9, .42, .04), C.gray, 0, .65, 0, { f: 'metal' }]]); hood.position.set(4.1, 3.3, 0);
    let lv = 0, load = 1200, acc = 0, clock = 0, state = 'on';
    const lanes = [{ rate: LV[0].vis }];
    const S = queueSim(k, { lanes, max: 40, entry: [-5.8, 2.4], gate: [-4.6, 2.2], pick: () => state === 'broken' ? -1 : 0, out: 5.4, cap: 34, speed: 4.4,
      slot: (l, i, p) => { const r = i / 9 | 0, c = i % 9; p[0] = 2.75 - (r % 2 ? 8 - c : c) * .78; p[1] = r * .84; } });
    S.onDone = () => k.puff([3.3, 1.6, 0], { n: 4, color: C.mint, size: .06 });
    k.explain(spot, 'Cook', () => state === 'broken' ? 'is out sick. There\'s only one, so the shop closes.' : `the server's CPU, with ${LV[lv].cpu} cores.`, { y: -9 }).show(false);
    const range = k.group(...K.map(b => b.g)); range.position.set(3.9, .14, 0);
    const machine = k.explain(range, 'Machine size', 'the bigger the kitchen (RAM, CPU), the more dishes at once.', { y: 2.76, tone: 'yel' });
    const use = () => load / LV[lv].cap;
    const show = () => { const u = use(), off = state !== 'on'; k.stat('u', off ? 'stopped' : Math.round(u * 100) + '%', off || u > 1 ? 'bad' : u > .8 ? 'warn' : 'good'); k.stat('cap', vn(LV[lv].cap) + '/s'); k.stat('cost', '~' + vn(LV[lv].cost) + ' $'); machine.text(state === 'broken' ? 'Server down' : state === 'swap' ? 'Swapping servers…' : `${LV[lv].cpu} CPU`).cls(off ? 'hot' : u > 1 ? 'hot' : 'yel'); };
    const setLv = i => { lv = i; lanes[0].rate = LV[i].vis; K.forEach((b, j) => { b.g.visible = j === i; }); k.stage.shadowFrames = 2; };
    const power = st => { state = st; S.dead[0] = false; lanes[0].rate = st === 'on' ? LV[lv].vis : 0; k.state(K[lv].g, st === 'on' ? null : 'dead'); k.state(body, st === 'on' ? null : 'dead'); show(); };
    const say = () => use() > 1 ? k.note(`Handles ${vn(LV[lv].cap)} customers/s but getting ${vn(load)}. The line keeps growing.`, 'bad') : k.note(`Running at ${Math.round(use() * 100)}%, the line shrinks. Price now ~$${vn(LV[lv].cost)} a month.`, 'good');
    const swap = i => k.run(async () => {
      power('swap'); k.note('Swapping servers means a few minutes of no service (downtime).', 'bad'); k.puff([3.9, 1.2, 0], { n: 16, color: ['#ffffff', C.gray], up: 1.6 });
      await k.move(K[lv].g, { y: -1.8 }, 450, k.ease.in); K[lv].g.position.y = 0; k.state(K[lv].g, null); setLv(i); K[i].g.position.y = 2.5;
      k.move(body, { s: LV[i].s }, 700, k.ease.back); await k.move(K[i].g, { y: 0 }, 700, k.ease.bounce); body.scale.setScalar(LV[i].s); await k.wait(500);
      power('on'); say();
    });
    setLv(0); show();
    return {
      fit: { center: [0, 1.5, 0], box: [11.6, 3.6, 6], az: -.5, pol: 1, tall: { az: -.42, pol: .85 } },
      stats: [['u', 'Server load'], ['cap', 'Capacity'], ['cost', 'Cost per month']],
      controls: [
        { type: 'btn', id: 'up', label: 'Upgrade server', main: true },
        { type: 'btn', id: 'break', label: 'Break server' },
        { type: 'btn', id: 'back', label: 'Back to small' },
        { type: 'range', id: 'load', label: 'Customers/s', min: 400, max: 14000, step: 400, value: 1200, format: vn },
      ],
      hello: 'A small kitchen, a long line. Try upgrading the server.',
      on(id, v) {
        if (id === 'up') { if (state === 'swap') return; if (lv === LV.length - 1) return k.note('No bigger machine to buy. That\'s this method\'s ceiling, so add machines.', 'bad'); swap(lv + 1); }
        if (id === 'back' && state !== 'swap') swap(0);
        if (id === 'break') {
          if (state === 'swap') return;
          if (state === 'broken') { power('on'); return say(); }
          power('broken'); S.drop(0); k.puff([4, 1.6, 0], { n: 24, color: [C.steel, C.red, C.orange], up: 2.6, g: .8, life: 1.4 }); k.note('However big, with only one machine, a break closes the shop. Press again to repair.', 'bad');
        }
        if (id === 'load') { load = v; show(); if (state === 'on') say(); }
      },
      tick(dt, t) {
        acc += dt * Math.min(5, use() * LV[lv].vis); if (acc >= 1) { acc -= 1; S.spawn(); }
        S.step(dt, t);
        chef.position.y = arms.position.y = state === 'on' ? Math.abs(Math.sin(t * (use() > 1 ? 13 : 6))) * .05 : 0;
        clock += dt; if (clock > .5) { clock = 0; if (state === 'on' && use() > 1) k.puff([4.7, 2.2 * LV[lv].s, 0], { n: 2, color: '#9fd4ff', up: 1.2, size: .05, life: .5 }); }
      },
    };
  },
};
