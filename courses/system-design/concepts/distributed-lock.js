// Khóa phân tán: hai quầy vé cùng bán một ghế. Chìa khóa có hạn (TTL) để quầy treo không giữ mãi.
export default {
  real: 'Rạp chiếu phim',
  map: [['Hai quầy vé', 'Hai server'], ['Ghế G7', 'Dữ liệu dùng chung'], ['Chìa khóa trên bảng', 'Lock trong Redis'], ['Đồng hồ trả chìa', 'TTL của khóa']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Hai cô bán vé cùng nhìn một cái ghế. Luật là phải lấy chìa khóa trên bảng mới được bán, mà chìa chỉ có một. Cô nào cầm lâu quá thì chìa tự về lại bảng.',
  kid: ['Sao không hỏi “ghế còn trống không” rồi bán luôn ạ?',
    ['Vì hai cô hỏi cùng lúc thì cùng nghe “còn trống”, rồi bán trùng một ghế.', '“Hai người ngồi chung một ghế hả!”'],
    ['Vì bước kiểm tra rồi ghi không atomic nên hai node dễ dính race condition.', '“A-tô-mích là gì ạ?” Đúng, nhưng Na chưa thấy sai chỗ nào. Kể hai cô hỏi cùng một lúc đi.'],
    ['Vì cái ghế không biết trả lời, hỏi bao nhiêu lần thì nó cũng im re thôi.', '“Hỏi cuốn sổ chứ ai hỏi ghế ạ?” Hỏi sổ thì được, nhưng hai cô hỏi cùng lúc vẫn bán trùng.']],
  gaps: [
    ['Cô cầm chìa mà ngất thì sao?', 'Hết giờ thì chìa tự về bảng, cô kia lấy được.', 'Chọn “Có khóa”, bấm “A bị treo”.'],
    ['Cô ngất rồi tỉnh dậy, tưởng vẫn còn chìa thì sao?', 'Nguy hiểm: hai cô cùng bán. Nên mỗi lần phát chìa có một số tăng dần, sổ chỉ nhận số mới nhất.', 'Kéo “TTL (giây)” xuống nhỏ, bấm “A bị treo”.'],
    ['Cho chìa tự về thật nhanh cho chắc được không?', 'Không. Làm chưa xong mà chìa đã về thì người khác chen vào.'],
  ],
  when: ['Nhiều server cùng sửa một thứ có hạn', 'Việc chỉ nên có một máy chạy cùng lúc (cron)', 'Khóa của một database không bao hết được'],
  cost: ['Người đến sau phải chờ, giảm tốc độ', 'Kho khóa hỏng thì ai cũng kẹt', 'TTL ngắn quá: khóa rơi khi việc chưa xong'],
  numbers: [['Lệnh Redis', 'SET k v NX PX'], ['Giữ ghế khi trả tiền', '~5–10 phút'], ['TTL cho việc ngắn', '~5–30 giây']],
  say: 'Khi khách chọn ghế, tôi SET khóa ghế đó trong Redis với NX và TTL 10 phút. Lúc chốt vé, database vẫn có unique constraint, vì khóa Redis có thể mất khi failover.',
  deep: [
    ['Khóa hết hạn khi việc chưa xong thì sao?', 'Hai máy cùng tưởng mình giữ khóa. Kèm fencing token tăng dần, database từ chối số cũ. Hoặc gia hạn khóa đều đặn.'],
    ['Nhả khóa sao cho đúng?', 'Mỗi người ghi một mã riêng vào khóa. Chỉ xóa khi mã còn là của mình, kiểm tra và xóa trong một script Lua.'],
    ['Có cách nào không cần khóa?', 'Có: UPDATE ghế SET chủ = A WHERE chủ IS NULL, hoặc unique constraint, hoặc so version (optimistic lock). Cùng một database thì ưu tiên cách này.'],
  ],
  quiz: [
    { q: 'Vì sao khóa phải có TTL?', a: ['Để khóa tự nhả khi máy bị treo', 'Để Redis đọc khóa nhanh hơn', 'Để nhiều máy cùng giữ được khóa'], ok: 0, why: 'Không có hạn thì một máy chết là ghế bị khóa mãi mãi.' },
    { q: 'Hai server cùng đọc “ghế trống” rồi cùng ghi. Lỗi này tên gì?', a: ['Deadlock', 'Race condition', 'Cache miss'], ok: 1, why: 'Kết quả phụ thuộc ai chạy trước. Kiểm tra và ghi phải là một thao tác liền nhau.' },
    { q: 'Việc xử lý mất ~8 giây, TTL đặt 3 giây. Chuyện gì dễ xảy ra?', a: ['Khóa hết hạn sớm, máy khác chen vào', 'Việc tự chạy nhanh hơn', 'Redis từ chối, không cho tạo khóa'], ok: 0, why: 'TTL phải dài hơn thời gian làm việc, hoặc phải gia hạn khóa giữa chừng.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14;
    k.platform(11, 7, '#f1e2c8', .14);
    // Rạp: ba bậc ghế
    for (let r = 0; r < 3; r++) k.build([[G.box(8.6, .3 + r * .42, 1, .05), '#5f8f78', 0, (.3 + r * .42) / 2, 0]]).position.set(0, Y, -.7 - r);
    const seats = k.many(() => [[G.box(.72, .2, .6, .07), '#ffffff', 0, .3, .05], [G.box(.72, .72, .16, .07), '#ffffff', 0, .56, -.27], [G.box(.1, .36, .56, .04), '#c9b79a', -.39, .32, .02], [G.box(.1, .36, .56, .04), '#c9b79a', .39, .32, .02]], 21, { name: 'seat' });
    const S = [0, Y + .3, -.68];
    for (let i = 0; i < 21; i++) { const r = i / 7 | 0; seats.set(i, (i % 7 - 3) * 1.12, Y + .3 + r * .42, -.7 - r).color(i, i === 3 ? C.yellow : '#d9705a'); }
    // Người đã ngồi kín chỗ khác
    const full = k.crowd(20, ['#8fb3a5', '#a9c4b4', '#7fa99a']); let q = 0;
    for (let i = 0; i < 21; i++) if (i !== 3) { const r = i / 7 | 0; full.set(q++, (i % 7 - 3) * 1.12, -.64 - r, 0, .82, Y + .62 + r * .42); }
    const seat = k.explain(k.group(), 'Ghế G7', 'chỉ còn một ghế, hai quầy cùng muốn bán.', { x: S[0], y: 1.75, z: S[2], tone: 'yel' });
    // Hai quầy vé
    const booth = c => k.build(() => [[G.box(1.7, .8, .7, .06), c, 0, .4, 0], [G.box(1.86, .1, .84, .04), '#ffffff', 0, .84, 0], [G.box(.5, .36, .06, .03), C.dark, .4, 1.1, 0, { rx: -.2 }], [G.box(.42, .28, .02, .01), C.sky, .4, 1.1, .04, { rx: -.2, f: 'glow' }]], 'booth' + c);
    const bA = booth(C.blue), bB = booth(C.purple); bA.position.set(-4.3, Y, 1.5); bB.position.set(4.3, Y, 1.5);
    const tA = k.explain(bA, 'Quầy A', 'server A, xử lý đơn của khách áo vàng.', { y: 1.65, x: -.1 }); k.explain(bB, 'Quầy B', 'server B, không biết quầy A đang làm gì.', { y: 1.65, x: .1 });
    const pA = k.person(C.yellow), pB = k.person(C.pink, { hair: '#7a4b2a' }), hA = [-2.9, Y, 2], hB = [2.9, Y, 2];
    // Bảng treo chìa
    const stand = k.build([[G.cyl(.4, .46, .1), C.steel, 0, .05, 0], [G.cyl(.06, .06, 1.3, 12), C.steel, 0, .7, 0, { f: 'metal' }], [G.box(1.2, .74, .1, .05), '#ffffff', 0, 1.5, 0], [G.cyl(.03, .03, .18, 8), C.dark, 0, 1.68, .1, { rx: Math.PI / 2 }]]);
    stand.position.set(0, Y, 1.9);
    const lockL = k.explain(stand, 'Khóa ở Redis', () => lock ? 'ai lấy được chìa thì mới được bán ghế G7.' : 'chưa dùng tới. Bật “Có khóa” để thử.', { x: -.7, y: -.1, z: .85 });
    const key = k.build([[G.torus(.13, .045), C.yellow, 0, .3, 0, { f: 'metal' }], [G.box(.07, .36, .05, .02), C.yellow, 0, .02, 0, { f: 'metal' }], [G.box(.16, .06, .05, .015), C.yellow, .07, -.1, 0, { f: 'metal' }], [G.box(.12, .06, .05, .015), C.yellow, .06, 0, 0, { f: 'metal' }]]);
    const K0 = [0, Y + 1.36, 2.06], pathA = k.path([[-4, 1.1, 1.5], [S[0], 1.5, S[2]]], { lift: 1 }), pathB = k.path([[4, 1.1, 1.5], [S[0], 1.5, S[2]]], { lift: 1 });
    const sA = k.label(pA, '', { y: -.1, z: 1.05 }).show(false), sB = k.label(pB, '', { x: .6, y: -.1, z: .9 }).show(false);
    const say = (l, t, tone) => l.text(t).cls(tone).show(!!t);

    let lock = false, ttl = 5;
    const reset = () => {
      pA.position.set(...hA); pB.position.set(...hB); pA.rotation.set(0, 0, 0); pB.rotation.set(0, 0, 0); pA.scale.setScalar(1); pB.scale.setScalar(1); key.position.set(...K0); key.visible = lock;
      say(sA, ''); say(sB, ''); tA.text('Quầy A').cls(''); k.state(bA, null); k.state(stand, lock ? null : 'ghost'); lockL.show(lock); seat.text('Ghế G7').cls('yel'); k.stat('sold', 0); k.stat('own', lock ? 'Chưa ai' : 'Không có'); k.stat('ttl', '–');
    };
    const sit = async (p, dx = 0) => { p.rotation.y = 0; await k.hop(p, { x: S[0] + dx, y: S[1] + .34, z: S[2] + .08 }, 1.3, 800); };
    const own = who => { k.stat('own', who); };
    const race = () => k.run(async () => {
      reset();
      if (!lock) {
        k.note('Hai khách bấm mua cùng một lúc. Hai quầy cùng hỏi: ghế còn không?');
        await Promise.all([k.send(pathA, { color: C.yellow, speed: 5 }), k.send(pathB, { color: C.pink, speed: 5 })]);
        await Promise.all([k.send(pathA, { color: C.mint, speed: 5, rev: true }), k.send(pathB, { color: C.mint, speed: 5, rev: true })]);
        say(sA, 'Còn trống!', 'good'); say(sB, 'Còn trống!', 'good'); k.note('Cả hai đều thấy “còn trống”, nên cả hai cùng bán.'); await k.wait(900); say(sA, ''); say(sB, '');
        await Promise.all([sit(pA, -.16), sit(pB, .16)]);
        k.puff([S[0], 2, S[2]], { color: [C.red, C.orange], n: 22 }); k.shake(pA, 700, .08); k.shake(pB, 700, .08); seat.text('Hai người một ghế!').cls('hot'); k.stat('sold', 2, 'bad'); k.note('Bán trùng. Đọc rồi mới ghi, ở giữa có khe hở cho người khác chen vào.', 'bad');
        return;
      }
      k.note('Hai quầy cùng chạy tới lấy chìa. Redis chỉ đưa cho một người.');
      await k.hop(key, { x: -2.45, y: Y + .9, z: 2.2 }, 1, 700); own('Quầy A'); say(sA, 'Tôi có chìa', 'good'); say(sB, 'Phải chờ…', 'off'); k.stat('ttl', ttl + ' giây'); await k.wait(800);
      k.note('A bán xong rồi trả chìa.'); k.move(key, { s: .001 }, 300); await sit(pA); k.stat('sold', 1, 'good'); say(sA, ''); key.position.set(-1, 1.6, 1); key.scale.setScalar(1); await k.hop(key, { x: K0[0], y: K0[1], z: K0[2] }, .8, 600); own('Chưa ai'); k.stat('ttl', '–');
      await k.hop(key, { x: 2.45, y: Y + .9, z: 2.2 }, 1, 700); own('Quầy B'); await k.send(pathB, { color: C.pink, speed: 6 });
      say(sB, 'Hết ghế rồi', 'navy'); seat.text('Đã bán cho A').cls('good'); await k.hop(key, { x: K0[0], y: K0[1], z: K0[2] }, 1, 700); own('Chưa ai'); k.note('Chỉ một vé được bán. B được báo hết ghế ngay, không ai ngồi trùng.', 'good');
    });
    const hang = () => k.run(async () => {
      reset();
      if (!lock) { k.note('Chưa có khóa thì chưa có gì để giữ. Bật “Có khóa” rồi thử lại.'); return; }
      await k.hop(key, { x: -2.45, y: Y + .9, z: 2.2 }, 1, 700); own('Quầy A'); say(sA, 'Tôi có chìa', 'good'); await k.wait(500);
      k.state(bA, 'dead'); pA.rotation.z = .35; say(sA, ''); tA.text('A treo!').cls('hot'); say(sB, 'Chờ mãi…', 'off'); k.puff([-4.3, 1.4, 1.5], { color: ['#7d7a74', '#bab4a5'], n: 14, up: 1.8, g: -.4, grow: true, life: 1.3 }); k.note('A cầm chìa rồi treo. Không có hạn thì ghế này bị khóa mãi mãi.', 'bad');
      let last = -1; await k.tween(ttl * 550, t => { const s = Math.ceil(ttl * (1 - t)); if (s !== last) { last = s; k.stat('ttl', s + ' giây', 'warn'); } }, k.ease.lin);
      k.note('Hết hạn: Redis tự thu chìa về. B vào thay.'); await k.hop(key, { x: K0[0], y: K0[1], z: K0[2] }, 1, 600); own('Chưa ai'); k.stat('ttl', '–');
      await k.hop(key, { x: 2.45, y: Y + .9, z: 2.2 }, 1, 600); own('Quầy B'); say(sB, 'Tới lượt tôi', 'good'); await k.wait(400); k.move(key, { s: .001 }, 300); say(sB, ''); await sit(pB);
      k.stat('sold', 1, 'good'); seat.text('Đã bán cho B').cls('good'); key.position.set(...K0); key.scale.setScalar(1); own('Chưa ai'); k.note(ttl < 5 ? 'TTL ngắn: B đỡ chờ, nhưng A chỉ hơi chậm cũng bị mất khóa oan.' : 'Nhờ TTL, một máy chết không kéo cả hệ thống đứng theo.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.15, .3], box: [10.6, 3, 6.4], az: .2, pol: .98, tall: { box: [10, 3, 6], az: 0, pol: .86 } },
      stats: [['sold', 'Vé bán cho G7'], ['own', 'Ai giữ khóa'], ['ttl', 'Khóa còn']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Không khóa'], ['yes', 'Có khóa']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Cùng mua ghế', main: true },
        { type: 'btn', id: 'hang', label: 'A bị treo' },
        { type: 'range', id: 'ttl', label: 'TTL (giây)', min: 2, max: 10, value: 5 },
      ],
      hello: 'Bấm “Cùng mua ghế” xem chuyện gì xảy ra với ghế cuối cùng.',
      on(id, v) { if (id === 'mode') { lock = v === 'yes'; k.run(async () => reset()); k.note(lock ? 'Ai muốn bán ghế phải lấy được chìa trước. Bấm mua lại xem.' : 'Hai quầy tự bán, không hỏi nhau.'); } if (id === 'go') race(); if (id === 'hang') hang(); if (id === 'ttl') { ttl = v; } },
      tick(dt, t) { key.rotation.y = Math.sin(t * 1.6) * .5; },
    };
  },
};
