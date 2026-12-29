export default {
  real: 'Two linked ATMs',
  map: [['Two ATMs', 'Two nodes with the same data'], ['The cable is cut', 'Network partition (P)'], ['“Service paused”', 'Choose C: correct, but refuses'], ['Still pays out', 'Choose A: answers, may be wrong']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Two cash machines both keep your account, linked by a cable. If it breaks, they can\'t check with each other. Either stop withdrawals, or allow them and risk overdrawing.',
  kid: ['Why can\'t it be both always right and always answering?',
    ['While the cable works, you get both. Once it\'s cut they can\'t ask, so you pick one.', '“Two friends who aren\'t talking can\'t check homework!”'],
    ['Because by the CAP theorem, during a partition you only keep consistency or availability.', '“Is CAP a kind of hat?” Right theorem, but Na still doesn\'t see why. Tell about two machines that can\'t ask each other.'],
    ['Of course you can. Just buy two really expensive machines and you always have both.', '“Expensive machines don\'t get cut cables?” Cables still break. Then even the fanciest machines can\'t talk.']],
  gaps: [
    ['When should you stop withdrawals?', 'When a wrong answer loses money, like bank balances or selling theater seats.', 'Pick “Cable cut” and “CP: refuse”, then press “Take 80 at both”.'],
    ['When is it fine to just answer anyway?', 'When being a bit off is fine, like counting likes. Reconnect later and add them up.', 'Pick “Cable cut” and “AP: pay out”, then press “Take 80 at both”.'],
    ['After reconnecting, the two records differ. Now what?', 'You need a merge rule: add them up, keep the latest write, or have a person check.'],
  ],
  when: ['Explaining why you pick this database, not that one', 'Money, stock, bookings: lean toward CP', 'Likes, feeds, carts: lean toward AP'],
  cost: ['CP: when the network breaks, some users get turned away', 'AP: you need a way to fix data that drifts apart', 'Even on a good network you trade speed for accuracy (PACELC)'],
  numbers: [['The network will break', 'P is required'], ['Left to choose', 'C or A']],
  say: 'The network will break sooner or later, so the real question is whether to be right or to always answer then. For payments I pick CP. For feeds and likes, AP, since a few seconds of drift is fine.',
  deep: [
    ['Is there such a thing as a CA system?', 'Only on a single machine with no network in between. With several nodes, network breaks will happen, so you must pick C or A.'],
    ['Is the C in CAP the same as the C in ACID?', 'No. CAP: every node returns the same latest value (linearizable). ACID: data always obeys its rules.'],
    ['How does AP merge data that drifted apart?', 'Last write wins (can lose data), version vectors to spot conflicts, or CRDTs that merge by themselves.'],
  ],
  quiz: [
    { q: 'Two regions of a social network lose contact. What do you pick for the Like button?', a: ['AP: accept them, add up later', 'CP: block Likes until reconnected', 'CA: always right and always on'], ok: 0, why: 'Like counts off for a few minutes hurt nobody. Blocking people is worse.' },
    { q: 'A movie theater\'s seat system runs on two nodes, and they lose contact. What\'s the risk with AP?', a: ['The website loads more slowly', 'One seat gets sold to two people', 'Nobody can book any seat'], ok: 1, why: 'Both sides think the seat is free. To be safe, pick CP, or have a way to make it up to customers.' },
    { q: 'The network is working fine. What does CAP say about now?', a: ['You must give up some availability', 'You must give up some consistency', 'You can have both C and A'], ok: 2, why: 'CAP only forces a choice during a partition. Normally, the trade-off is latency vs consistency.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .16, X = [-3.4, 3.4];
    X.forEach((x, i) => k.platform(4.5, 4.4, i ? '#ffe0ea' : '#fff0cc', Y).position.set(x, 0, 0));
    const atm = X.map((x, i) => {
      const c = i ? C.pink : C.mint, g = k.build([[G.box(1.6, 2.4, 1, .1), C.white, 0, 1.2, 0], [G.box(1.72, .46, 1.1, .08), c, 0, 2.42, 0], [G.box(1.1, .8, .06, .04), C.dark, 0, 1.68, .49, { rx: -.12 }], [G.box(1.3, .1, .5, .04), C.steel, 0, 1.05, .62], [G.box(.3, .04, .24, .01), C.dark, -.35, 1.12, .66], [G.box(.7, .1, .06, .02), C.dark, .15, .72, .5], [G.box(.12, .05, .03, .01), C.mint, .5, 1.12, .8, { f: 'glow' }], [G.cyl(.06, .06, .7, 12), C.steel, 0, 2.95, -.2, { f: 'metal' }], [G.sph(.13), c, 0, 3.3, -.2]]);
      g.position.set(x, Y, -.9); const s = k.sign('100', .98, .66, { bg: C.blue, fg: '#fff' }); g.add(s); s.position.set(0, 1.68, .535); s.rotation.x = -.12;
      return { g, s, v: 100 };
    });
    const ppl = X.map((x, i) => { const p = k.person(i ? C.orange : C.yellow, { hair: i ? '#6b3a2e' : '#2b2233' }); p.position.set(x + (i ? .8 : -.8), Y, .95); p.rotation.y = i ? -2.7 : 2.7; return p; });
    // Cáp: nguyên hoặc đứt làm đôi
    const p0 = [X[0], 3.46, -1.1], p1 = [X[1], 3.46, -1.1], wire = k.path([p0, [-1.7, 2.75, -1.1], [0, 2.5, -1.1], [1.7, 2.75, -1.1], p1]);
    const whole = k.pipe(wire, { color: C.yellow, r: .06 });
    const half = [k.path([p0, [-1.9, 2.7, -1.1], [-1.25, 1.6, -1], [-1.2, .5, -.95]]), k.path([p1, [1.9, 2.7, -1.1], [1.25, 1.6, -1], [1.2, .5, -.95]])].map(p => { const m = k.pipe(p, { color: C.yellow, r: .06 }); m.visible = false; return m; });
    const bill = [0, 1].map(() => { const b = k.sign('80', .8, .4, { bg: C.mint, fg: '#fff' }); b.visible = false; return b; });
    const wl = k.label([0, 2.6, -1.1], 'In sync', { tone: 'good' });

    let cut = false, pol = 'cp', real = 100;
    X.forEach((x, i) => k.explain(atm[i].g, i ? 'Saigon ATM' : 'Hanoi ATM', () => `thinks the account has ${atm[i].v}.`, { y: 3.75 }));
    const show = () => { atm.forEach((a, i) => { a.s.set(a.v === null ? 'Service\npaused' : a.v, a.v === null ? C.dark : a.v < 0 ? C.red : C.blue, '#fff'); k.stat('ab'[i], a.v === null ? 'paused' : a.v, a.v === null ? 'warn' : ''); }); k.stat('r', real, real < 0 ? 'bad' : 'good'); };
    const reset = () => { real = atm[0].v = atm[1].v = 100; bill.forEach(b => { b.visible = false; }); show(); };
    const sync = (from, color = C.mint) => k.send(wire, { color, speed: 7, size: .17, rev: !!from });
    const pay = async i => { atm[i].v -= 80; real -= 80; show(); const b = bill[i], x = X[i]; b.visible = true; b.position.set(x + .15, Y + .8, -.2); await k.hop(b, { x: ppl[i].position.x, y: Y + 1.5, z: 1.25 }, .4, 700); };
    const go = () => k.run(async () => {
      reset();
      if (!cut) {
        k.note('The account has 100. Hanoi takes out 80 first.'); await pay(0); k.note('Hanoi tells Saigon right away over the cable.'); await sync(0); atm[1].v = 20; show(); await k.wait(600);
        k.note('Saigon asks to take 80. The machine knows only 20 is left, so it rightly refuses.', 'good'); k.shake(ppl[1], 400, .06); return;
      }
      k.note('Cable cut. Both places ask to take 80 from an account with 100…');
      await pay(0); k.send(half0, { color: C.red, speed: 5, size: .15 }).then(() => k.puff([-1.2, .6, -.95], { color: C.red, n: 8 })); await k.wait(900);
      if (pol === 'cp') { atm[1].v = null; show(); k.shake(ppl[1], 500, .06); k.note('Hanoi holds the main record, so it pays. Saigon can\'t ask Hanoi, so it refuses: annoyed customer, correct books.', 'good'); }
      else { await pay(1); k.note('Both places pay out. Happy customers, but the account is actually 60 short.', 'bad'); }
    });
    const half0 = k.path([p0, [-1.9, 2.7, -1.1], [-1.25, 1.6, -1], [-1.2, .5, -.95]]);
    const setCut = v => k.run(async () => {
      const was = cut; cut = v; whole.visible = !v; half.forEach(h => { h.visible = v; }); wl.text(v ? 'Cable cut' : 'In sync').cls(v ? 'hot' : 'good');
      if (v) { reset(); k.puff([0, 2.5, -1.1], { color: [C.yellow, C.white, C.orange], n: 22, up: 2.2 }); k.note(pol === 'cp' ? 'Cable cut. You\'re on CP: better to refuse than answer wrong.' : 'Cable cut. You\'re on AP: keep serving, sort out differences later.'); return; }
      if (!was) return; bill.forEach(b => { b.visible = false; }); k.note('Cable back, both sides compare records…'); await Promise.all([sync(0, C.yellow), sync(1, C.yellow)]); atm[0].v = atm[1].v = real; show();
      k.note(real < 0 ? 'Only comparing shows it\'s 60 short. AP always needs a fix: a fee, a refund or a merge.' : 'Both sides match, nothing to fix.', real < 0 ? 'bad' : 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.75, 0], box: [11, 3.7, 4], az: .1, pol: 1.14, tall: { center: [0, 2.4, 0], box: [11.2, 5.4, 3.4], az: .06, pol: 1.08 } },
      stats: [['a', 'Hanoi sees'], ['b', 'Saigon sees'], ['r', 'Real balance']],
      controls: [
        { type: 'seg', id: 'cut', label: 'Cable', options: [['no', 'Cable on'], ['yes', 'Cable cut']], value: 'no' },
        { type: 'seg', id: 'pol', label: 'Choice', options: [['cp', 'CP: refuse'], ['ap', 'AP: pay out']], value: 'cp' },
        { type: 'btn', id: 'go', label: 'Take 80 at both', main: true },
      ],
      hello: 'Try withdrawing while the cable is on, then cut it and try again.',
      on(id, v) { if (id === 'cut') setCut(v === 'yes'); if (id === 'pol') { pol = v; k.run(async () => { reset(); k.note(v === 'cp' ? 'CP: when the network breaks, better refuse than answer wrong.' : 'AP: when the network breaks, keep serving and accept drift.'); }); } if (id === 'go') go(); },
      tick(dt, t) { ppl.forEach((p, i) => { p.children[0].position.y = Math.abs(Math.sin(t * 2 + i)) * .03; }); },
    };
  },
};
