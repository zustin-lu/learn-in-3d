// Quorum: 5 người giữ sổ giá. Ghi W cuốn, đọc R cuốn, W + R > N thì hai nhóm luôn giao nhau.
const N = 5, FOOT = { y: -.1, z: 1.35 };

export default {
  real: '5 price books',
  map: [['Book keepers', 'Replica'], ['Tell all 5, wait for W to nod', 'A write waits for W confirmations'], ['Ask R people the price', 'Read from R copies, take the newest'], ['Someone who nodded and got asked', 'The overlap, thanks to W + R > N']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Five friends keep five price books. To change a price, wait for three to nod. To check the price, ask any three, and at least one of them knows the new one.',
  kid: ['Why does telling three and asking three always work?',
    ['Three plus three is six, but there are only five friends. One overlaps.', '“I counted on my fingers, it\'s true!”'],
    ['Because W + R > N, the write quorum and read quorum always overlap.', '“What grade is W plus R?” Correct, but Na needs real numbers. Try counting: three, three, five.'],
    ['Because the book keepers tell each other right away, so everyone knows.', '“What if one of them is asleep?” News always arrives a bit late, so you can\'t rely on them telling each other.']],
  gaps: [
    ['What if you tell three but only ask two?', 'You might hit exactly the two who don\'t know, and hear the old price.', 'Set “Write W =” to 3 and “Read R =” to 2, then press “Change price, then ask”.'],
    ['What if two of them fall asleep?', 'Three are left, still enough to tell and ask. If three sleep, you just wait.', 'Press “Add a sleeper”.'],
    ['If you hear two prices, who do you trust?', 'The book with the higher edit number. Each price change bumps the number.'],
  ],
  when: ['Data with many copies that must be read correctly', 'You want writes to survive a few machines going down', 'Cassandra: pick W, R per request (DynamoDB doesn\'t)'],
  cost: ['The bigger W or R, the slower', 'With too few awake, you can\'t write or read', 'You still need versions to know which is newer'],
  numbers: [['Common setup', 'N3 W2 R2'], ['N = 3 survives', '1 machine down'], ['N = 5 survives', '2 machines down']],
  say: 'I keep 3 copies, write to 2 and read from 2. Since 2 + 2 > 3, every read hits at least one new copy, and losing one machine is fine.',
  deep: [
    ['How do strong and eventual consistency differ?', 'Strong: after a write, every read sees it. Eventual: copies match after a while, but it\'s faster. Likes are fine with eventual. DynamoDB lets you pick per read.'],
    ['Does W = 1, R = 1 ever make sense?', 'Yes, when you need speed and can accept slightly old reads: view counts, logs, sensors. Old copies get fixed over time by read repair.'],
    ['Is W + R > N a complete guarantee?', 'Not quite. Two writes at once, or a half-done write, can still mix results. You need versions to spot it, or a leader that orders writes, like Raft.'],
  ],
  quiz: [
    { q: 'N = 3. Which pair guarantees reads see the newest copy?', a: ['W = 1, R = 2', 'W = 2, R = 2', 'W = 1, R = 1'], ok: 1, why: '2 + 2 = 4 > 3, so the write group and read group always share at least one copy.' },
    { q: 'A system reads a lot, rarely writes, and must read correctly. What do you pick with N = 3?', a: ['W = 1, R = 3', 'W = 3, R = 1', 'W = 1, R = 1'], ok: 1, why: 'Reading 1 copy is fastest. Writing all 3 is slower but rare. The catch: one machine down blocks writes.' },
    { q: 'N = 5, W = 3, R = 3. Two machines go down at once. What happens?', a: ['Writes and reads stay correct', 'Writes work but reads go wrong', 'Both writes and reads stop'], ok: 0, why: '3 are still up, just enough for W = 3 and R = 3. Lose one more and you have to stop.' },
  ],

  demo(k) {
    const { G, C } = k, OLD = '$2.00', NEW = '$2.50';
    k.platform(11, 6.4, '#f6ead0', .14);
    const X = i => -4 + i * 2, Z = i => -1.3 - (i === 2 ? .5 : i % 4 ? .3 : 0), Y = .14;
    const pads = k.many(G.cyl(.86, .86, .05, 32), N, { shadow: false }), people = [], boards = [], tag = [];
    for (let i = 0; i < N; i++) {
      pads.set(i, X(i), Y + .01, Z(i)).color(i, '#e2cda2');
      const p = k.person([C.sky, C.purple, C.orange, C.mint, C.red][i]); p.position.set(X(i), Y, Z(i) - .25); people.push(p);
      k.build([[G.box(1.1, .08, .6, .03), C.wood, 0, .56, 0], [G.box(.08, .54, .5, .02), C.woodDark, -.46, .27, 0], [G.box(.08, .54, .5, .02), C.woodDark, .46, .27, 0], [G.box(.86, .5, .06, .03), C.navy, 0, .84, .1, { rx: -.2 }]], 'qdesk').position.set(X(i), Y, Z(i) + .5);
      const s = k.sign(OLD, .76, .42); s.position.set(X(i), Y + .85, Z(i) + .642); s.rotation.x = -.2; boards.push(s);
      tag.push(k.explain(p, `Book ${i + 1}`, () => i >= N - asleep ? 'asleep, can\'t write or read.' : 'a copy. Keeps a price book like everyone else.', { y: 1.45 }));
    }
    const boss = k.person(C.yellow, { hat: 'cap', hatColor: C.red }), guest = k.person(C.pink, { hair: '#7a4b2a' });
    boss.position.set(-3, Y, 1.55); guest.position.set(3, Y, 1.55); boss.rotation.y = guest.rotation.y = Math.PI;
    k.explain(boss, 'Owner (write)', () => `after changing a price, waits for ${W} nods.`, FOOT);
    const say = k.explain(guest, 'Customer (read)', () => `asks ${R} people, then trusts the book with the newest version.`, FOOT);
    const toW = [], toR = [];
    for (let i = 0; i < N; i++) { toW.push(k.path([[-3, 1, 2.1], [X(i), 1.05, Z(i) + .6]], { lift: 1.3 })); toR.push(k.path([[3, 1, 2.1], [X(i), 1.05, Z(i) + .6]], { lift: 1.3 })); }

    let W = 1, R = 1, asleep = 0;
    const sum = () => { k.stat('sum', `${W} + ${R} ${W + R > N ? '>' : '≤'} ${N}`, W + R > N ? 'good' : 'bad'); k.stat('ok', '–'); k.stat('ov', Math.max(0, W + R - N)); };
    const reset = () => {
      for (let i = 0; i < N; i++) { const z = i >= N - asleep; boards[i].set(OLD); pads.color(i, z ? '#bab4a5' : '#e2cda2'); people[i].rotation.z = z ? .5 : 0; people[i].position.x = X(i) + (z ? .15 : 0); tag[i].text(z ? 'Zzz' : `Book ${i + 1}`).cls(z ? 'off' : ''); }
      say.text('Customer (read)').cls(''); sum();
    };
    const play = () => k.run(async () => {
      reset(); const up = N - asleep;
      if (up < W) { k.note(`Needs ${W} confirmations but only ${up} are awake: can't write.`, 'bad'); k.stat('ok', 'Write refused', 'bad'); k.shake(boss); return; }
      k.note(`The owner changes the price to ${NEW}, tells all ${N}, waits for ${W} nods.`);
      // Tin bay tới mọi người đang thức. W người đầu gật ngay, số còn lại nhận trễ (~7 giây) nên lúc khách hỏi vẫn là giá cũ.
      for (let i = W; i < up; i++) k.wait(i * 160).then(() => k.send(toW[i], { color: C.gray, speed: toW[i].len / 7, size: .13 })).then(() => { boards[i].set(NEW, C.yellow); tag[i].text('Arrives late'); });
      await Promise.all(Array.from({ length: W }, (_, i) => k.wait(i * 160).then(() => k.send(toW[i], { color: C.yellow, speed: 5.5, size: .16 })).then(() => { boards[i].set(NEW, C.yellow); pads.color(i, C.yellow); k.puff([X(i), 1.2, Z(i) + .5], { n: 5, color: C.yellow }); })));
      await k.wait(450);
      if (up < R) { k.note(`Needs to ask ${R} but only ${up} are awake: can't read.`, 'bad'); k.stat('ok', 'Read refused', 'bad'); k.shake(guest); return; }
      k.note(`The customer asks ${R} people, and with bad luck hits those who haven't heard.`);
      let hit = false;
      await Promise.all(Array.from({ length: R }, (_, n) => { const i = up - 1 - n; return k.wait(n * 160).then(() => k.send(toR[i], { color: C.pink, speed: 6, size: .15 })).then(() => { const fresh = i < W; hit ||= fresh; pads.color(i, fresh ? C.mint : C.pink); return k.send(toR[i], { color: fresh ? C.mint : C.gray, speed: 6, size: .15, rev: true }); }); }));
      if (hit) { say.text(`${NEW}, right!`).cls('good'); k.stat('ok', `${NEW}, new`, 'good'); k.puff(guest.position.clone().setY(1.6), { n: 14, color: [C.mint, C.yellow] }); k.note(W + R > N ? 'The two groups must share someone (green box), so the new price always shows.' : 'Lucky this time because someone slept. With W + R ≤ N there\'s no guarantee.', W + R > N ? 'good' : ''); }
      else { say.text(`${OLD}?`).cls('hot'); k.stat('ok', `${OLD}, old`, 'bad'); k.shake(guest); k.note(`Nobody asked had the new price. W + R is only ${W + R}, it must be more than ${N}.`, 'bad'); }
    });
    reset();

    return {
      fit: { center: [0, .95, .2], box: [10.6, 2.9, 6], az: .16, pol: .98, tall: { box: [10, 3, 5.6], az: 0, pol: .86 } },
      stats: [['sum', 'W + R vs N'], ['ov', 'Shared at least'], ['ok', 'Customer sees']],
      controls: [
        { type: 'btn', id: 'go', label: 'Change price, then ask', main: true },
        { type: 'range', id: 'w', label: 'Write W =', min: 1, max: 5, value: 1 },
        { type: 'range', id: 'r', label: 'Read R =', min: 1, max: 5, value: 1 },
        { type: 'btn', id: 'nap', label: 'Add a sleeper' },
      ],
      hello: 'Press “Change price, then ask”. Then raise W and R until the customer is always right.',
      on(id, v) {
        if (id === 'w') W = v; if (id === 'r') R = v;
        if (id === 'nap') asleep = (asleep + 1) % 4;
        if (id === 'go') return play();
        k.run(async () => reset());
        if (id !== 'nap') k.note(W + R > N ? `W + R = ${W + R}: the two groups must share someone. Try again.` : `W + R = ${W + R}, not above ${N}: you can still hit only old books.`);
        if (id === 'nap') k.note(asleep ? `Asleep: ${asleep}, awake: ${N - asleep}. Change the price to see if it's enough.` : 'Everyone\'s awake again.');
      },
      tick(dt, t) { for (let i = 0; i < N; i++) if (i < N - asleep) people[i].children[0].position.y = Math.abs(Math.sin(t * 1.8 + i)) * .025; },
    };
  },
};
