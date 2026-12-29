// Giờ cao điểm ở bếp: việc xếp hàng trước lò. Ít máy thì chờ, máy dùng lại thì dính đồ cũ, máy thuê thì mỗi việc một máy sạch.
import { makeNode } from '../world/models.js';

export default {
  real: 'The kitchen at rush hour',
  map: [['The oven in the kitchen', 'Runner'], ['Cakes waiting their turn', 'Jobs in the queue'], ['Borrow a new oven, then return it', 'Rented (hosted) runner'], ['Your own oven, you clean it', 'Self-hosted runner']],
  plain: 'Eight friends bake, but the kitchen has one oven. The last one waits forever. More ovens are faster, and each oven must be wiped after baking, or the next cake picks up the last one\'s smell.',
  kid: ['Why not buy loads of ovens and never wait?',
    ['After rush hour the ovens sit empty and still cost money. Borrow when busy, return when quiet.', '“Like borrowing extra chairs for a party!”'],
    ['So autoscale runners by queue length, so every job gets a machine without wasting money.', '“What\'s auto-scale?” True, but Na can\'t picture it. Tell about the party at home.'],
    ['Because with too many ovens cakes bake slower, so a single oven is always the fastest of all.', '“Really?” No. More ovens do cut waiting, they just go to waste when it\'s quiet.']],
  gaps: [
    ['Must your own oven be wiped every time?', 'Yes. If not, the next cake gets bits of the last one, and you won\'t know why it\'s ruined.', 'Pick “Own machine” and press “8 people push”.'],
    ['Is there any downside to a borrowed oven?', 'You have to set everything up from scratch each time, so each batch takes a bit longer.', 'Pick “Rented” and press “8 people push”.'],
    ['How many ovens is right?', 'Watch the busiest time. Add some if waits are long, remove some if many sit empty.', 'Drag “Machines”, then press again.'],
  ],
  when: ['Quick jobs that wait long: you\'re short of machines', 'A big team that tends to push at the same hour', 'You need special machines: a Mac, GPU, private network'],
  cost: ['Own machines: you patch, clean and watch the disk', 'Rented machines: you set up from scratch every time', 'Many machines that don\'t scale down waste money'],
  numbers: [['After a push, you should hear back within', '~10 minutes'], ['Longest job on GitHub-hosted runners', '6 hours'], ['Longest job on a self-hosted runner', '5 days']],
  say: 'I look at waiting time first: a 5-minute job that waits 35 means too few runners. I scale runners with the queue and give each job a clean machine so nothing is left from the last.',
  deep: [
    ['When should you self-host runners?', 'When you need special hardware or access to a private network. In return you patch and clean them. For public repos GitHub advises almost never: anyone can open a PR and run code on your machine.'],
    ['How do you keep your own machines clean?', 'Let each do exactly one job, then discard it. GitHub\'s just-in-time runners do this. On Kubernetes, Actions Runner Controller creates and removes one-use runners by itself.'],
    ['Constant pushes fill the queue with old runs. Now?', 'Put runs of one branch in a concurrency group with cancel-in-progress on: a new push cancels the running one, so machines skip useless work.'],
  ],
  quiz: [
    { q: 'CI takes 6 minutes in the morning and 40 at 2 p.m., with much the same code. What do you suspect first?', a: ['Tests slow down as the day goes on', 'Too few machines, so jobs are queuing', 'The cache expires right at noon'], ok: 1, why: 'Slow only when busy is the mark of queuing. Check the wait for a machine before you go fixing tests.' },
    { q: 'A test fails on your own runner but passes on a brand-new machine. Why?', a: ['Your runner has leftovers from earlier', 'A new machine is fast and skips bugs', 'The test only works on its first run'], ok: 0, why: 'Temp files, open ports and old packages break the next run. A clean machine per job ends that.' },
    { q: 'Public repo, and the team wants company machines as runners to save money. Where\'s the biggest danger?', a: ['Weak company machines will skew test results', 'Each job can only run 6 hours on that machine', 'A stranger\'s pull request runs on that machine'], ok: 2, why: 'Anyone can open a PR on a public repo. Strange code on your own machine is already inside your network.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, N = 8, OV = [[1.75, -1.5], [4.2, -1.5], [1.75, 1.15], [4.2, 1.15]], BODY = [C.mint, C.sky, C.orange, C.pink, C.purple, C.yellow, C.blue, C.wood];
    k.platform(11.8, 6, '#ecdcc0', Y);
    const team = k.crowd(N, BODY), px = i => -5.2 + (i % 2) * .85, pz = i => -1.75 + (i >> 1) * 1.1 + (i % 2) * .3; for (let i = 0; i < N; i++) team.set(i, px(i), pz(i), 1.2, .9, Y);
    const belt = k.build([[G.box(3.7, .14, .9, .05), C.dark, 0, .72, 0], [G.box(3.74, .13, .09, .03), C.yellow, 0, .77, .47], [G.box(3.74, .13, .09, .03), C.yellow, 0, .77, -.47], ...[-1.5, 0, 1.5].map(x => [G.box(.12, .66, .7, .03), C.steel, x, .34, 0])]); belt.position.set(-1.65, Y, .1);
    const post = k.build([[G.box(.1, 1.7, .1, .03), C.woodDark, 0, .85, 0], [G.box(1.5, .7, .1, .06), C.wood, 0, 1.95, 0]]); post.position.set(-1.65, Y, -2.2);
    const clock = k.sign('14:00', 1.34, .54, { bg: C.navy, fg: '#ffe9a8' }); clock.position.set(-1.65, Y + 1.95, -2.13);
    // Mỗi máy là một cái lò; vụn rơi quanh chân lò là đồ việc trước bỏ lại
    k.build(OV.map(([x, z]) => [G.box(1.9, .05, 1.8, .02), '#dfcdaa', x, Y + .02, z]));
    const ov = OV.map(([x, z]) => { const g = makeNode(k, { k: 'build' }); g.position.set(x, Y, z); return g; }), dirt = k.many(G.box(.2, .13, .17, .04), 32);
    const box = k.many(G.box(.34, .32, .46, .05), N), J = Array.from({ length: N }, () => ({ p: [0, 0, 0], t: [0, 0, 0] })), to = (i, x, y, z) => { J[i].t = [x, y, z]; }, slot = j => [-.02 - j * .44, Y + .95, .1];
    k.label([-4.75, 1.75, -1.9], '8 people', { onTap: () => k.note('8 people: just back from lunch, everyone pushes at once.') });
    const beltL = k.explain(belt, 'Queue', 'each box is one job. With no free machine, it waits here.', { y: 1.35, x: -.5 });
    const ovL = ov.map((o, m) => k.explain(o, 'Machine ' + (m + 1), () => kind === 'self' ? 'your own (self-hosted) machine. Old stuff stays after a run, so you clean it.' : 'a rented (hosted) machine. It starts for a job and is thrown away after.', { y: 2.25 }));

    let kind = 'self', n = 1;
    const time = m => clock.set(`${14 + (m / 60 | 0)}:${String(m % 60).padStart(2, '0')}`, C.navy, '#ffe9a8');
    const reset = () => {
      for (let i = 0; i < N; i++) { J[i].p = [px(i), Y + 1.36, pz(i)]; to(i, ...J[i].p); box.set(i, ...J[i].p).color(i, BODY[i]); } for (let i = 0; i < 32; i++) dirt.hide(i).color(i, [C.pink, C.woodDark, C.yellow, C.sky][i % 4]);
      ov.forEach((o, m) => { o.visible = m < n; o.position.set(OV[m][0], Y, OV[m][1]); k.state(o, kind === 'self' ? null : 'ghost'); ovL[m].show(m < n).text(kind === 'self' ? 'Machine ' + (m + 1) : 'Off').cls(kind === 'self' ? '' : 'off'); });
      beltL.text('Queue').cls(''); time(0); k.stat('wait', '–'); k.stat('idle', '–'); k.stat('bad', 0);
    };
    const rush = () => k.run(async () => {
      reset(); const own = kind === 'self', M = own ? 5 : 6, R = Math.ceil(N / n);
      k.note(`2 p.m., 8 people push at once. ${n < 2 ? 'There\'s only 1 machine' : `There are ${n} machines`}, ~${M} minutes per job.`);
      for (let i = 0; i < N; i++) { to(i, ...slot(i)); await k.wait(70); } await k.wait(450);
      for (let r = 0; r < R; r++) {
        const now = [...Array(N).keys()].slice(r * n, r * n + n), left = Math.max(0, N - (r + 1) * n);
        for (let j = (r + 1) * n; j < N; j++) to(j, ...slot(j - (r + 1) * n));
        beltL.text(left ? `Waiting: ${left}` : 'Queue empty').cls(left > 3 ? 'hot' : left ? '' : 'good'); k.stat('wait', r ? `~${r * M} minutes` : '0 minutes', r * M > 20 ? 'bad' : r * M > 10 ? 'warn' : 'good');
        now.forEach((i, m) => { to(i, OV[m][0], Y + .75, OV[m][1] + .1); if (!own) { k.state(ov[m], null); k.pop(ov[m]); ovL[m].text('New machine').cls('good'); } });
        await k.tween(own ? 800 : 880, t => time(r * M + Math.floor(M * t)), k.ease.lin);
        now.forEach((i, m) => {
          const fail = own && r === 1 && !m, [x, z] = OV[m]; box.color(i, fail ? C.red : C.mint); to(i, px(i), Y + 1.36, pz(i)); k.puff([x + .48, 2.3, z - .35], { n: 4, color: fail ? C.red : '#ffffff', g: -.4, spread: .3, up: .5 });
          if (fail) { k.shake(ov[m]); k.stat('bad', 1, 'bad'); k.note('A false red: the code is right, but the machine still has the last job\'s files.', 'bad'); ovL[0].text('Old leftovers').cls('hot'); }
          if (own) for (const q of [0, 1]) { const d = (r * 2 + q) % 8; dirt.set(m * 8 + d, x - .8 + d * .23, Y + .17, z + 1.02 + (d % 3) * .1, 1, d); }
          else { k.state(ov[m], 'ghost'); ovL[m].text('Returned').cls('off'); }
        });
      }
      const w = (R - 1) * M, idle = own ? Math.round(100 - 4000 / (60 * n)) : 0; await k.wait(900);
      k.stat('idle', idle + '%', idle > 50 ? 'bad' : idle ? 'warn' : 'good');
      if (own) { time(60); if (n > 1) ovL.forEach((l, m) => m < n && l.text('Idle').cls('off')); }
      if (own && n < 2) k.note(`The last person waits ~${w} minutes for a turn, plus one false red. Try dragging “Machines” up.`, 'bad');
      else if (own) k.note(`Less waiting, but by 15:00 ${n} machines sit idle ${idle}% of the time, and there's still a false red.`, 'bad');
      else if (n < 2) k.note(`No more false reds. But with one machine the last one still waits ~${w} minutes, so drag “Machines” up.`, 'bad');
      else k.note('A clean machine per job, returned after. The catch: every job takes ~1 extra minute to set up.', 'good');
    });
    reset();

    return {
      fit: { center: [-.2, .95, -.1], box: [11.6, 2.7, 5.6], az: .16, pol: .98, tall: { box: [11.4, 2.6, 5.6], az: .04, pol: .84 } },
      stats: [['wait', 'Last one waits'], ['idle', 'Idle time'], ['bad', 'False reds']],
      controls: [
        { type: 'seg', id: 'kind', label: 'Machine type', options: [['self', 'Own machine'], ['host', 'Rented']], value: 'self' },
        { type: 'range', id: 'n', label: 'Machines', min: 1, max: 4, value: 1 },
        { type: 'btn', id: 'go', label: '8 people push', main: true },
      ],
      hello: '2 p.m., the whole team pushes with just one machine. Press “8 people push”.',
      on(id, v) { if (id === 'go') return rush(); if (id === 'n') n = v; else kind = v; k.run(async () => reset()); k.note(id === 'n' ? (n < 2 ? 'One machine left, so jobs queue.' : `${n} machines running at once.`) : kind === 'self' ? 'Your own machine, on all day. Each job reuses the last one\'s machine.' : 'A job starts a brand-new machine, then throws it away.'); },
      tick(dt) { const s = Math.min(1, dt * 8); for (let i = 0; i < N; i++) { const { p, t } = J[i]; let d = 0; for (let q = 0; q < 3; q++) { const v = t[q] - p[q]; d += Math.abs(v); p[q] += v * s; } if (d > .002) box.set(i, ...p); } },
    };
  },
};
