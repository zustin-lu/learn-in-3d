// Tủ hồ sơ chia theo khóa. So hai cách chọn tủ: chia dư (hash % N) và vòng băm (consistent hashing).
const N = 36, POS = [0, .5, .25, .75, .125], COL = ['#ffc845', '#ff6b57', '#14b883', '#a58bef', '#ff9d4d'];
// Băm cố định cho 36 hồ sơ; h/997 cũng là vị trí trên vòng.
const HASH = Array.from({ length: N }, (_, i) => (i * 255 + 40) % 997);
export const owner = (mode, h, n) => {
  if (mode === 'mod') return h % n;
  const p = h / 997; let best = 0, gap = 2;
  for (let c = 0; c < n; c++) { const d = (POS[c] - p + 1) % 1; if (d < gap) { gap = d; best = c; } }
  return best;
};

export default {
  real: 'Filing cabinets',
  map: [['One drawer', 'Shard'], ['The label on each folder', 'Shard key'], ['The rule for picking a cabinet', 'Hash function'], ['Carrying files to a new cabinet', 'Rebalancing']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Too many files for one cabinet. So split them across several by the last digit of the customer ID. Need a file? The ID says which cabinet to open, no digging through all.',
  kid: ['If you buy another cabinet, do you have to re-sort everything?',
    ['Split it cleverly and only a few move to the new one, the rest stay put.', '“Phew! I hate cleaning my room.”'],
    ['With consistent hashing, each new node only moves a few keys.', '“What\'s hashing?” Right method, but Na can\'t tell what moves. Talk about cabinets and files.'],
    ['You always have to dump everything out and re-sort from scratch, no other way.', '“Every new cabinet means moving house?” Only if you split clumsily. There\'s a way to move just a few.']],
  gaps: [
    ['What if you want to count all the files?', 'Open every cabinet and add them up, so it\'s much slower.'],
    ['What if one person is famous and everyone looks up their file?', 'That cabinet gets crammed while others sit empty. Split it just for them.', 'Press “Celebrity”.'],
    ['How much do you carry when adding a cabinet?', 'If you split by remainder, nearly everything. If the cabinets sit in a circle, just one slice.', 'Compare “Modulo % N” and “Hash ring”, pressing “Add cabinet”.'],
  ],
  when: ['Data or writes exceed what one machine can handle', 'You\'ve tried indexes, cache and replicas, and it\'s still jammed', 'There\'s a key that splits evenly, like user_id'],
  cost: ['Queries hitting many shards are slow and hard', 'JOINs and transactions across shards are painful', 'A wrong shard key is very costly to fix'],
  numbers: [['% N, adding a 5th cabinet: must move', '~80%'], ['Ring with virtual nodes, adding a 5th: must move', '~20%'], ['Virtual nodes per server', '~100–200']],
  say: 'I shard only when one machine can\'t keep up with writes. I pick user_id as the shard key since queries are almost always by user, and use consistent hashing so adding a server moves only about 1/N of the data.',
  deep: [
    ['How do you pick a shard key?', 'Many distinct values, even spread, and in most queries. Avoid dates: all of today\'s writes pile into one shard.'],
    ['What are virtual nodes for?', 'Each server sits at hundreds of points on the ring, not one, so load is more even, and if a server goes down its share spreads across many others.'],
    ['What if one celebrity overheats a whole shard?', 'Cache that key, or add a suffix to split it across shards and merge on read.'],
  ],
  quiz: [
    { q: '4 servers, chosen by remainder: customer ID % 4. Add a 5th, switch to % 5. What happens?', a: ['Only about 1/5 of the data moves', 'No data needs to move', 'About 80% of the data moves'], ok: 2, why: 'Change the divisor and nearly every remainder changes. Consistent hashing puts servers on a ring, so a new one only takes part of its neighbor\'s share.' },
    { q: 'A chat app, the query is always “messages in room X”. Best shard key?', a: ['Chat room ID', 'Message date', 'Message type'], ok: 0, why: 'By room, each query touches one shard. By date, all writes pile into today\'s shard.' },
    { q: 'A 20 GB table has slow queries from a missing index. What do you do first?', a: ['Split into 8 shards', 'Add the index, then measure', 'Move it all to NoSQL'], ok: 1, why: 'Sharding is the last resort. 20 GB is tiny for one machine.' },
  ],

  demo(k) {
    const { G, C } = k, R = 3.05, ang = p => p * Math.PI * 2 - Math.PI / 2, on = (p, r) => [Math.cos(ang(p)) * r, Math.sin(ang(p)) * r];
    k.build([[G.cyl(4.5, 4.6, .14, 64), '#e9d3ae', 0, .07, 0]]);
    // Vòng băm: 36 vạch, tô theo tủ đang giữ
    const ring = k.build([[G.torus(1.75, .05), C.navy, 0, .2, 0, { rx: Math.PI / 2 }]]), ticks = k.many(G.box(.17, .17, .17, .04), N);
    HASH.forEach((h, i) => { const [x, z] = on(h / 997, 1.75); ticks.set(i, x, .28, z, 1, -ang(h / 997)); });
    const cabs = POS.map((p, c) => {
      const parts = [[G.box(1.15, 1.2, .85, .06), COL[c], 0, .6, 0], [G.box(1.23, .08, .93, .03), C.navy, 0, .04, 0]];
      for (let y = 0; y < 3; y++) parts.push([G.box(.98, .32, .05, .02), C.white, 0, .25 + y * .37, .42], [G.box(.3, .05, .05, .02), C.steel, 0, .29 + y * .37, .46]);
      const g = k.build(parts), [x, z] = on(p, R); g.position.set(x, .14, z); g.rotation.y = x * -.12; g.visible = false; return g;
    });
    const labs = cabs.map((g, c) => k.explain(g, 'Cabinet ' + 'ABCDE'[c], () => `holding ${own.filter(o => o === c).length} of ${N} files.`, { y: 1.55 }).show(false));
    const files = k.many(G.box(.48, .085, .6, .02), N), own = Array(N).fill(0), pos = Array.from({ length: N }, () => [0, 0, 0]);
    const seat = () => { const c = [0, 0, 0, 0, 0]; return own.map(o => { const j = c[o]++, g = cabs[o].position; return [g.x + (j % 2 ? .27 : -.27), 1.42 + (j / 2 | 0) * .095, g.z]; }); };
    const put = (i, p) => { pos[i] = p; files.set(i, p[0], p[1], p[2]); };
    const heavy = k.path([[0, .5, 0], [0, 2.2, 0], [0, 1, 0]]); let hot = heavy, stream = null;

    let mode = 'mod', n = 1;
    const count = () => [0, 1, 2, 3, 4].map(c => own.filter(o => o === c).length);
    const paint = () => own.forEach((o, i) => { files.color(i, COL[o]); ticks.color(i, COL[o]); });
    const cool = () => { cabs.forEach((g, c) => { k.state(g, null); labs[c].cls(''); }); if (stream) { stream.stop(); stream = null; } };
    const load = () => {
      const c = count(), m = Math.max(...c), i = c.indexOf(m); k.stat('n', n); k.stat('max', m + ' files', m > 20 ? 'bad' : m > 12 ? '' : 'good');
      labs.forEach((l, j) => l.y = 1.55 + Math.ceil(c[j] / 2) * .095); labs.forEach(l => { l.k = ''; }); if (m > 20) { k.state(cabs[i], 'hot'); labs[i].cls('hot'); }
    };
    const reset = () => { cool(); n = 1; own.fill(0); cabs.forEach((g, c) => { g.visible = c < n; g.scale.setScalar(1); g.position.y = .14; labs[c].show(c < n); }); ring.visible = ticks.mesh.visible = mode === 'ring'; seat().forEach((p, i) => put(i, p)); paint(); load(); k.stat('move', '–'); };
    // Đưa mọi vật về đúng trạng thái hiện tại trước khi chạy tiếp (người dùng có thể bấm dồn dập).
    const settle = () => { cool(); cabs.forEach((g, c) => { g.visible = c < n; g.scale.setScalar(1); g.position.y = .14; labs[c].show(c < n); }); seat().forEach((p, i) => put(i, p)); paint(); };
    const add = () => k.run(async () => {
      settle(); if (n === 5) { reset(); k.note('That\'s 5 cabinets, starting over from 1.'); return; }
      const c = n++, g = cabs[c]; k.stat('n', n); g.visible = true; labs[c].show(true); k.note(`Added cabinet ${'ABCDE'[c]}. Working out which file belongs where…`);
      const from = pos.map(p => [...p]), was = [...own]; HASH.forEach((h, i) => { own[i] = owner(mode, h, n); }); const to = seat(), moved = own.map((o, i) => o !== was[i]), m = moved.filter(Boolean).length;
      g.position.y = 2.4; await k.move(g, { y: .14 }, 520, k.ease.bounce); k.puff(g, { n: 12 });
      k.stat('move', `${m}/${N}`, n === 2 ? '' : m / N > .45 ? 'bad' : 'good');
      await k.tween(1500, t => { for (let i = 0; i < N; i++) { const a = from[i], b = to[i], q = Math.min(1, Math.max(0, t * 1.6 - (i / N) * .6)), e = q * q * (3 - 2 * q); files.set(i, a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e + (moved[i] ? Math.sin(e * Math.PI) * 1.5 : 0), a[2] + (b[2] - a[2]) * e); } }, k.ease.lin);
      to.forEach((p, i) => put(i, p)); paint(); load(); const pc = Math.round(m / N * 100);
      if (n === 2) { k.note('With two cabinets, halving is expected. Add more to see the difference.'); return; }
      k.note(mode === 'mod' ? `Modulo: ${pc}% changed cabinets, only ${Math.round(100 / n)}% needed to.` : `Hash ring: only ${pc}% moved, all into the new cabinet.`, pc > 45 ? 'bad' : 'good');
    });
    const star = () => k.run(async () => {
      settle(); load(); const c = own[7], p = cabs[c].position; hot = k.path([[0, .4, 0], [p.x * .5, 2.6, p.z * .5], [p.x, 1.5, p.z]]); stream = k.stream(hot, { rate: 26, speed: 6, color: C.red, size: .1 });
      k.note('A famous singer: a million people ask for one file…'); await k.wait(700); k.state(cabs[c], 'hot'); labs[c].cls('hot'); await k.shake(cabs[c], 900, .06);
      k.note(n === 1 ? 'One cabinet takes it all. Add a cabinet and see if it helps.' : `Hot shard: cabinet ${'ABCDE'[c]} is on fire, the others sit idle.`, 'bad'); await k.wait(3500); if (n > 1) k.note('Adding cabinets won\'t save it. Use a cache, or split that key.'); cool(); load();
    });
    k.run(async () => reset());

    return {
      fit: { center: [0, 1.25, -.1], box: [8.6, 3.6, 7.4], az: 0, pol: .86, tall: { center: [0, 1.1, .2], box: [9, 4.2, 7.6], pol: .78 } },
      stats: [['n', 'Cabinets'], ['move', 'Must move'], ['max', 'Fullest cabinet']],
      controls: [
        { type: 'seg', id: 'mode', options: [['mod', 'Modulo % N'], ['ring', 'Hash ring']], value: 'mod' },
        { type: 'btn', id: 'add', label: 'Add cabinet', main: true },
        { type: 'btn', id: 'star', label: 'Celebrity' },
      ],
      hello: 'Cabinet A is way too full. Press “Add cabinet” a few times and watch “Must move”.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => { reset(); k.note(v === 'ring' ? 'A file belongs to the next cabinet on the ring, going clockwise.' : 'Cabinet = hash number divided by N, take the remainder.'); }); } if (id === 'add') add(); if (id === 'star') star(); },
    };
  },
};
