// Bảng giá trước quán (cache) và sổ giá ở quầy thu ngân (database).
export default {
  real: 'Bảng giá quán',
  map: [['Bảng giá ngoài cửa', 'Cache'], ['Sổ giá ở quầy', 'Database'], ['Giờ lau bảng', 'TTL (hạn dùng)'], ['Cả đám ùa vào hỏi', 'Cache stampede']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Quán viết giá lên tấm bảng ngoài cửa cho mọi người xem. Đổi giá trong sổ mà quên lau bảng thì ai cũng thấy giá cũ. Nên đổi sổ là phải lau bảng.',
  kid: ['Vừa lau bảng xong mà cả đám ùa vào hỏi thì sao ạ?',
    ['Cho một bạn vào hỏi rồi viết lên bảng, mấy bạn còn lại đứng chờ xem bảng.', '“Vậy trong quán chỉ phải trả lời một lần!”'],
    ['Dùng lock kiểu single-flight, để một request đi hỏi, còn lại chờ cache.', '“Phờ-lai là bay hả ạ?” Đúng cách làm, nhưng toàn tên. Kể chuyện một bạn đi hỏi giùm cả đám.'],
    ['Cho cả đám cùng vào hỏi một lượt, càng nhiều người hỏi thì càng mau xong.', '“Hỏi cùng một câu một trăm lần ạ?” Đó mới là chuyện làm quán sập.']],
  gaps: [
    ['Quên lau bảng luôn thì sao?', 'Khách thấy giá cũ mãi. Nên ghi thêm giờ hết hạn, tới giờ thì tự lau.', 'So “Để mặc” với “Có TTL”, mỗi lần bấm “Đổi giá”.'],
    ['Sao không lau bảng liên tục cho chắc?', 'Lau hoài thì ai cũng phải vào hỏi sổ, tấm bảng thành vô ích.'],
    ['Trăm tấm bảng hết hạn cùng một lúc thì sao?', 'Cả trăm người chạy vào cùng lúc. Nên cho mỗi bảng hết hạn lệch nhau một chút.', 'So “Hết hạn” với “Hết hạn + khóa” để thấy cảnh ùa vào.'],
  ],
  when: ['Dữ liệu cache có thể bị sửa', 'Key rất hot, nhiều request hỏi cùng lúc', 'Nhiều key được nạp cùng lúc nên hết hạn cùng lúc'],
  cost: ['TTL ngắn thì tươi, nhưng miss nhiều hơn', 'Xóa khi ghi thì phải nhớ mọi chỗ có ghi', 'Dùng khóa thì người đến sau phải chờ chút'],
  numbers: [['TTL hay dùng', '~1–10 phút'], ['Lệch hạn (jitter)', '±10–20%'], ['Lượt xuống DB khi có khóa', '1']],
  say: 'Khi ghi tôi sửa database rồi xóa key trong cache, và vẫn đặt TTL làm lưới an toàn. Với key hot, tôi cho một request đi lấy, các request khác chờ hoặc dùng tạm bản cũ, để không dồn vào database.',
  deep: [
    ['Sao xóa cache mà không ghi đè giá mới?', 'Hai lần ghi gần nhau có thể tới cache ngược thứ tự, để lại giá cũ. Xóa thì lần đọc sau lấy lại từ database. Vẫn còn khe hở nhỏ khi vừa đọc vừa ghi, nên luôn kèm TTL.'],
    ['Nhiều key hết hạn cùng lúc thì sao?', 'Cộng thêm thời gian ngẫu nhiên (jitter) vào TTL để hạn rải ra. Key thật hot thì làm mới sớm, trước khi hết hạn.'],
    ['Key không tồn tại bị hỏi liên tục?', 'Đó là cache penetration. Lưu luôn kết quả “không có” với TTL ngắn, hoặc dùng bloom filter chặn trước.'],
  ],
  quiz: [
    { q: 'Admin sửa giá, khách vẫn thấy giá cũ suốt 10 phút. Cách sửa gọn nhất?', a: ['Tăng RAM cho Redis để nó cập nhật nhanh hơn', 'Khi ghi database thì xóa key giá trong cache', 'Bỏ hẳn cache, trang nào cũng đọc database'], ok: 1, why: 'Xóa khi ghi làm lần đọc kế tiếp phải lấy bản mới. TTL chỉ còn là lưới an toàn.' },
    { q: 'Đúng 0h, 10.000 key cùng hết hạn và database sập. Nên làm gì?', a: ['Cho mọi key sống mãi, không hết hạn', 'Đặt TTL bằng 0 để khỏi phải hết hạn', 'Cộng thêm thời gian ngẫu nhiên vào TTL'], ok: 2, why: 'Jitter rải thời điểm hết hạn ra, database không phải chịu tất cả trong một giây.' },
    { q: 'Một key cực hot vừa hết hạn, 5.000 request tới cùng lúc. Cách nào giữ database an toàn?', a: ['Một request giữ khóa đi lấy, số còn lại chờ', 'Cho cả 5.000 xuống database cho công bằng', 'Khởi động lại cache để xóa hàng chờ'], ok: 0, why: 'Chỉ một lượt xuống database, các request khác dùng kết quả vừa lấy hoặc bản cũ tạm thời.' },
  ],

  demo(k) {
    const { G, C } = k, N = 14, OLD = '30k', NEW = '40k', DX = 3.3;
    k.platform(12.4, 6.2, '#e9d3ae', .14);
    // Bảng giá đứng trước cửa
    const board = k.build([[G.box(2.3, 1.7, .1, .05), C.woodDark, 0, 1.55, 0], [G.box(2.1, 1.5, .06, .03), '#23403a', 0, 1.55, .04], [G.box(.1, 1.9, .1, .03), C.wood, -.95, .85, -.12, { rx: .1 }], [G.box(.1, 1.9, .1, .03), C.wood, .95, .85, -.12, { rx: .1 }], [G.box(.5, .07, .16, .02), C.wood, .6, .78, .12]]);
    board.position.set(-2.9, .1, -1.1); board.rotation.y = .16;
    const face = k.sign('', 1.9, 1.1, { bg: 'none', fg: '#fff' }), ttlBar = k.mesh(G.box(1.9, .1, .04, .02), C.yellow, { emissive: C.yellow, glow: .4 });
    board.add(face, ttlBar); face.position.set(0, 1.62, .09); ttlBar.position.set(0, .95, .09); ttlBar.visible = false;
    // Quầy thu ngân và cuốn sổ giá
    const desk = k.build([[G.box(2, 1, 1, .06), C.white, DX, .62, -.9], [G.box(2.2, .1, 1.2, .04), C.blue, DX, 1.15, -.9], [G.box(.5, .06, .62, .02), C.red, DX - .28, 1.24, -.75, { rx: .1 }], [G.box(.5, .06, .62, .02), C.red, DX + .24, 1.24, -.75, { rx: .1 }], [G.box(.46, .05, .56, .01), C.paper, DX - .26, 1.28, -.74, { rx: .1 }], [G.box(.46, .05, .56, .01), C.paper, DX + .22, 1.28, -.74, { rx: .1 }]]);
    const cashier = k.person('#d9705a', { hair: '#5a3a2a' }); cashier.position.set(DX, .14, -1.9);
    const price = k.sign(OLD, .9, .42, { bg: C.yellow, fg: C.navy }); price.position.set(DX + .62, 1.7, -.6);
    // Khách
    const crowd = k.crowd(N), seat = Array.from({ length: N }, (_, i) => [-4.9 + (i % 7) * .72 + (i > 6 ? .3 : 0), .85 + (i / 7 | 0) * .8]);
    const near = Array.from({ length: N }, (_, i) => { const a = .25 + (i % 7) / 6 * 2.6, r = 1.45 + (i / 7 | 0) * .62; return [DX + Math.cos(a) * r, -.75 + Math.sin(a) * r]; });
    const at = seat.map(p => [...p]);
    const put = (i, x, z, ry) => { at[i][0] = x; at[i][1] = z; crowd.set(i, x, z, ry, .92, .14); };
    const home = () => seat.forEach((p, i) => put(i, p[0], p[1], Math.PI + .1));
    const go = (i, x, z, ms, delay = 0) => { const a = at[i][0], b = at[i][1], ry = Math.atan2(x - a, z - b); return k.tween(ms, t => put(i, a + (x - a) * t, b + (z - b) * t, ry), k.ease.io, delay); };
    const slip = k.mesh(G.box(.5, .02, .34, .008), C.paper); slip.visible = false;
    const bl = k.explain(board, 'Bảng giá (cache)', () => mode === 'off' ? 'viết một lần rồi để đó, không ai xóa.' : mode === 'ttl' ? 'tự lau sau vài giây, lần sau phải viết lại.' : 'sửa sổ là lau bảng ngay.', { x: 0, y: 2.65 });
    const dl = k.explain(desk, 'Sổ giá (database)', 'luôn đúng, nhưng chỉ có một người trả lời.', { x: DX, y: 2.45, z: -1.2 });

    let mode = 'off', shown = OLD, real = OLD, db = 0;
    const paint = v => { shown = v; face.set(v ? 'Trà đào\n' + v : 'đang trống', 'none', !v ? '#8fb3a8' : v === real ? '#ffffff' : '#ff8f80'); k.stat('board', v || 'trống', !v ? 'warn' : v === real ? 'good' : 'bad'); };
    const reset = () => { k.state(desk, null); desk.position.x = 0; real = OLD; db = 0; price.set(real); home(); slip.visible = false; ttlBar.visible = mode === 'ttl'; ttlBar.scale.x = 1; paint(OLD); k.stat('real', real); k.stat('db', 0); dl.cls(''); };
    const ask = c => { db += c; k.stat('db', db, db > 3 ? 'bad' : ''); };
    const carry = async i => { slip.visible = true; const a = at[i][0], b = at[i][1], ry = Math.atan2(-2.2 - a, .1 - b); await k.tween(900, t => { put(i, a + (-2.2 - a) * t, b + (.1 - b) * t, ry); slip.position.set(at[i][0], 1.35, at[i][1]); }); slip.visible = false; paint(real); k.puff([-2.8, 1.7, -.6], { color: C.mint, n: 12 }); await go(i, ...seat[i], 420); put(i, ...seat[i], Math.PI + .1); };
    const fetchOne = async () => { await go(3, DX - .2, .35, 900); ask(1); await k.wait(300); await carry(3); };

    const change = () => k.run(async () => {
      reset(); k.note('Chủ quán sửa sổ: 30k lên 40k…'); await k.shake(cashier, 500, .05); real = NEW; price.set(real); k.stat('real', real); k.puff([DX, 1.6, -.7], { color: C.yellow, n: 10 }); paint(OLD); await k.wait(500);
      if (mode === 'off') { await k.wait(500); k.note('Bảng vẫn ghi 30k. Khách trả giá cũ mãi mà không ai biết.', 'bad'); await k.shake(board, 600, .05); return; }
      if (mode === 'ttl') { k.note('Bảng còn sai cho tới khi hết hạn…', 'bad'); await k.tween(3600, t => { ttlBar.scale.x = Math.max(.001, 1 - t); k.stat('board', `${OLD}, còn ${Math.max(1, Math.ceil((1 - t) * 4))}s`, 'bad'); }, k.ease.lin); paint(''); k.note('Hết hạn: bảng tự trống, khách kế tiếp đi hỏi sổ.'); await fetchOne(); ttlBar.scale.x = 1; k.note('TTL: chỉ sai trong một khoảng ngắn, rồi tự đúng lại.', 'good'); return; }
      k.note('Sửa sổ xong là lau bảng ngay.'); paint(''); k.puff([-2.8, 1.7, -.6], { n: 12 }); await k.wait(500); await fetchOne(); k.note('Xóa khi ghi: gần như không ai thấy giá cũ.', 'good');
    });
    const expire = lock => k.run(async () => {
      reset(); paint(''); ttlBar.visible = false; await k.wait(350);
      if (lock) { k.note('Một người cầm khóa đi hỏi, mọi người đứng chờ.'); await fetchOne(); k.note(`${N} khách, đúng 1 lượt xuống database.`, 'good'); return; }
      k.note(`Bảng vừa trống, ${N} khách cùng ùa vào hỏi!`, 'bad');
      await Promise.all(near.map((p, i) => go(i, p[0], p[1], 700, i * 35).then(() => { ask(1); put(i, p[0], p[1], Math.atan2(DX - p[0], -.9 - p[1])); })));
      k.state(desk, 'hot'); dl.cls('hot'); k.puff([DX, 1.5, -.7], { color: ['#ffffff', '#ffb3a8'], n: 18, up: 2.2, g: -.6, life: 1.4, grow: true }); await k.shake(desk, 900, .07);
      k.note('Cache stampede: cùng một câu hỏi mà database phải trả lời 14 lần.', 'bad');
    });
    k.run(async () => reset());

    return {
      fit: { center: [-.1, 1.35, .1], box: [12, 3.5, 5.8], az: .22, pol: 1.02, tall: { box: [11.4, 3.3, 4.6], az: .1, pol: .98 } },
      stats: [['board', 'Bảng ghi'], ['real', 'Giá thật'], ['db', 'Lượt hỏi DB']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Để mặc'], ['ttl', 'Có TTL'], ['del', 'Xóa khi ghi']], value: 'off' },
        { type: 'btn', id: 'price', label: 'Đổi giá', main: true },
        { type: 'btn', id: 'burst', label: 'Hết hạn' },
        { type: 'btn', id: 'lock', label: 'Hết hạn + khóa' },
      ],
      hello: 'Bấm “Đổi giá” xem bảng ngoài cửa có đổi theo không.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ off: 'Đổi giá mà quên bảng: bảng cứ ghi giá cũ.', ttl: 'Bảng tự xóa sau một lúc, giá cũ không sống mãi.', del: 'Sửa sổ xong là lau bảng ngay.' }[v]); } if (id === 'price') change(); if (id === 'burst') expire(false); if (id === 'lock') expire(true); },
    };
  },
};
