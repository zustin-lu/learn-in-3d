// Quầy đồ uống: món hay hỏi để sẵn trên quầy (cache), còn lại phải chạy xuống kho (database).
const ITEMS = [['Trà đào', '#e59a63'], ['Trà sữa', '#e8bd8f'], ['Matcha', '#4fa583'], ['Dâu tây', '#ff6b8f'], ['Cà phê', '#80502f'], ['Việt quất', '#a58bef']];
const ASK = [0, 1, 0, 2, 0, 1, 3, 0, 1, 4, 0, 5, 1, 0, 2, 0, 1, 3];

export default {
  real: 'Quầy đồ uống',
  map: [['Quầy ngay trước mặt', 'Cache (Redis, trong RAM)'], ['Kho phía sau', 'Database (trên đĩa)'], ['Có sẵn trên quầy', 'Cache hit'], ['Phải chạy xuống kho', 'Cache miss']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Kho ở xa, mỗi lần lấy đồ phải chạy một quãng. Nên món nào nhiều người hỏi thì để sẵn vài ly trên quầy. Có sẵn thì đưa liền, không có mới chạy xuống kho.',
  kid: ['Sao không để hết mọi món lên quầy luôn ạ?',
    ['Vì quầy nhỏ, chỗ lại đắt. Để sẵn vài món nhiều người hỏi là đủ nhanh rồi.', '“Để trà đào thôi, ai cũng gọi trà đào mà!”'],
    ['Vì RAM có hạn nên phải eviction theo LRU để giữ hit rate cao nhất có thể.', '“Eo-a-riu là món gì ạ?” Đúng, nhưng Na nghe như tiếng nước ngoài. Nói “quầy nhỏ” là đủ.'],
    ['Vì để đồ lên quầy sẽ làm cái kho ở phía sau chạy chậm hơn trước rất nhiều.', '“Kho phải đỡ mệt hơn chứ ạ?” Đúng vậy, kho rảnh hơn. Lý do thật là quầy không đủ chỗ.']],
  gaps: [
    ['Không có sẵn trên quầy thì sao?', 'Chạy xuống kho lấy, rồi để một ly lên quầy cho người sau.', 'Chọn “Có cache”, bấm “6 khách liền”.'],
    ['Quầy đầy rồi mà có món mới thì sao?', 'Bỏ món lâu nhất không ai hỏi để lấy chỗ.', 'Kéo “Số ô trên quầy” xuống 1, bấm “6 khách liền”.'],
    ['Kho đổi công thức, ly trên quầy thì sao?', 'Ly trên quầy thành đồ cũ. Phải đặt giờ bỏ đi, hoặc bỏ ngay lúc đổi.'],
  ],
  when: ['Đọc nhiều hơn ghi, cùng món được hỏi lặp lại', 'Kết quả tính tốn công: trang chủ, bảng xếp hạng', 'Chấp nhận dữ liệu cũ vài giây tới vài phút'],
  cost: ['Dữ liệu trên cache có thể đã cũ', 'RAM đắt hơn đĩa, phải chọn thứ đáng để', 'Cache chết thì mọi lượt hỏi dồn xuống database'],
  numbers: [['Đọc từ Redis', '~1 ms'], ['Query nặng dưới database', '~10–100 ms'], ['Tỉ lệ hit nên có', '~90%']],
  say: 'Trang sản phẩm đọc nhiều hơn ghi khoảng 100 lần, nên tôi đặt Redis trước database theo kiểu cache-aside, TTL 5 phút, đầy thì bỏ theo LRU. Tôi sẽ theo dõi hit rate, dưới 80% là phải xem lại cách đặt key.',
  deep: [
    ['Cache-aside chạy thế nào?', 'Ứng dụng hỏi cache trước. Miss thì đọc database, ghi vào cache kèm TTL rồi trả về. Khi ghi: sửa database trước, sau đó xóa key trong cache.'],
    ['Đầy bộ nhớ thì bỏ cái nào?', 'LRU bỏ món lâu nhất không ai hỏi, hợp với đa số trường hợp. LFU bỏ món ít được hỏi nhất, hợp khi có vài món luôn hot. Redis mặc định không bỏ gì mà báo lỗi khi ghi, phải tự bật.'],
    ['Write-through khác write-back?', 'Write-through ghi cả cache lẫn database cùng lúc: an toàn, ghi chậm hơn. Write-back ghi cache trước, đẩy xuống sau: nhanh nhưng cache chết là mất dữ liệu.'],
  ],
  quiz: [
    { q: 'Cache chỉ trả lời được 15% lượt hỏi (hit rate). Nên nghĩ tới điều gì trước?', a: ['Mỗi người hỏi một câu khác nhau, hoặc hạn dùng quá ngắn', 'Database yếu quá, phải mua thêm vài máy cho đỡ tải', 'Redis chạy chậm, nên đổi sang một loại cache khác'], ok: 0, why: 'Cache chỉ có ích khi cùng một câu được hỏi lại trước lúc hết hạn. Xem lại cách đặt key, hạn dùng (TTL) và dung lượng.' },
    { q: 'Dữ liệu nào KHÔNG nên lấy từ cache khi ra quyết định?', a: ['Ảnh đại diện của người dùng', 'Số dư tài khoản lúc trừ tiền', 'Danh sách bài viết nổi bật'], ok: 1, why: 'Trừ tiền cần số đúng tại thời điểm đó, phải đọc từ database trong transaction.' },
    { q: 'Redis đầy RAM và đang dùng LRU. Key mới vào thì sao?', a: ['Key mới bị từ chối, báo lỗi đầy', 'Key cũ nhất theo ngày tạo bị xóa', 'Key lâu nhất không ai đọc bị xóa'], ok: 2, why: 'LRU là least recently used: tính theo lần dùng gần nhất, không phải lúc tạo.' },
  ],

  demo(k) {
    const { G, C } = k, SX = [-3.35, -2.65, -1.95, -1.25], WX = 4.1;
    k.platform(13, 6, '#e9d3ae', .14);
    // Quầy và tủ kính
    const counter = k.build([[G.box(3.5, .86, 1, .06), C.white, -2.3, .57, .55], [G.box(3.7, .1, 1.16, .04), C.pink, -2.3, 1.03, .55], [G.box(3.3, .5, .05, .02), '#ffc2d4', -2.3, .56, 1.06]]);
    const caseG = k.build([[G.box(2.95, .72, .72, .05), '#d8ecff', -2.3, 1.44, .55, { f: 'glass' }], [G.box(3.02, .05, .78, .02), C.steel, -2.3, 1.82, .55, { f: 'metal' }], [G.box(3.02, .05, .78, .02), C.steel, -2.3, 1.1, .55, { f: 'metal' }],
      ...[-3, -2.3, -1.6].map(x => [G.box(.03, .68, .7, .01), C.steel, x, 1.44, .55, { f: 'metal' }])]);
    const tags = SX.map(x => { const s = k.sign('trống', .64, .2, { bg: C.navy, fg: '#fff' }); s.position.set(x, .92, 1.15); return s; });
    // Kho: ba tầng kệ đầy hàng
    const rack = [[G.box(3.4, .14, 2.2, .05), C.steel, WX, .2, -1.2], [G.box(3.4, 2.7, .1, .03), '#6b7f78', WX, 1.6, -2.2], [G.box(.12, 2.7, 1, .03), '#8a9c95', WX - 1.68, 1.6, -1.75], [G.box(.12, 2.7, 1, .03), '#8a9c95', WX + 1.68, 1.6, -1.75], [G.box(3.6, .12, 1.3, .04), C.blue, WX, 3, -1.7]];
    for (let r = 0; r < 3; r++) rack.push([G.box(3.3, .08, .9, .02), '#a3b3ac', WX, .48 + r * .84, -1.75]);
    const store = k.build(rack), stock = k.many([[G.cyl(.15, .11, .34, 14), '#fff', 0, .17, 0], [G.cyl(.165, .165, .04, 14), '#fff', 0, .36, 0]], 54, { name: 'cup' });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) for (let d = 0; d < 2; d++) stock.set(r * 18 + i * 2 + d, WX - 1.4 + i * .35, .52 + r * .84, -1.95 + d * .4).color(r * 18 + i * 2 + d, ITEMS[(i + r * 2) % 6][1]);
    const dash = []; for (let i = 0; i < 9; i++) dash.push([G.box(.3, .02, .09, .008), '#ffffff', -1.2 + i * .52, .155, -.62]); k.build(dash);
    // Đồ trên quầy + ly đang cầm
    const shelf = k.many([[G.cyl(.15, .11, .34, 14), '#fff', 0, .17, 0], [G.cyl(.165, .165, .04, 14), '#fff', 0, .36, 0]], 4, { name: 'cup' });
    const cup = k.mesh(G.cyl(.15, .11, .34, 14), '#fff'); cup.add(k.mesh(G.cyl(.165, .165, .04, 14), '#fff')); cup.children[0].position.y = .19; cup.visible = false;
    const staff = k.person('#ff6b8f', { hat: 'cap', hatColor: C.white }), home = [-2.3, -.45];
    const LINE = [[-4.7, .9], [-5.35, 1.35], [-5.75, 2], [-5.5, 2.65]], guests = [C.blue, C.mint, C.orange, C.purple].map(c => k.person(c));
    const say = k.label(guests[0], '', { y: 1.5 });
    k.explain(store, 'Kho', 'có đủ mọi món nhưng xa. Đây là database.', { x: WX, y: 3.35, z: -1.6 });
    const caseL = k.explain(caseG, 'Quầy nhanh', () => on ? 'vài ô, lấy ngay. Đây là cache nằm trong RAM.' : 'đang để trống, món nào cũng phải xuống kho.', { x: -1.05, y: 2.1, z: .5 });

    let on = false, cap = 3, slots = [], n = 0, hit = 0, db = 0, order = [...guests], left = 0, live = false;
    const stats = () => { k.stat('hit', n ? Math.round(hit / n * 100) + '%' : '–', !n ? '' : hit / n >= .5 ? 'good' : 'bad'); k.stat('db', db); };
    const draw = () => SX.forEach((x, i) => { const s = slots.find(q => q.at === i); if (s) shelf.set(i, x, 1.14, .55).color(i, ITEMS[s.id][1]); else shelf.hide(i); tags[i].set(i >= cap && on ? 'khóa' : s ? ITEMS[s.id][0] : 'trống', i >= cap && on ? '#93a39d' : C.navy, '#fff'); });
    const place = () => { order.forEach((g, i) => { g.position.set(LINE[i][0], .14, LINE[i][1]); g.rotation.y = 1.5; }); staff.position.set(home[0], .14, home[1]); staff.rotation.y = -.9; cup.visible = false; say.show(false); };
    const run = (x, z, ms) => { const p = staff.position; staff.rotation.y = Math.atan2(x - p.x, z - p.z); return k.move(staff, { x, z }, ms); };
    const hold = () => { cup.position.set(staff.position.x + .25, 1.25, staff.position.z + .25); };
    const serve = async () => {
      const id = ASK[n % ASK.length], [name, color] = ITEMS[id], g = order[0]; n++;
      say.target = g; say.text('1 ' + name.toLowerCase()).show(true); cup.material.color.set(color); cup.children[0].material.color.set(color);
      await k.wait(260);
      const s = on && slots.find(q => q.id === id);
      if (s) {
        hit++; s.t = n; k.note(`Hit: ${name} có sẵn trên quầy, đưa luôn.`, 'good'); k.stat('ms', '~1 ms', 'good');
        await run(SX[s.at], -.25, 220); cup.visible = true; cup.position.set(SX[s.at], 1.35, .55);
      } else {
        db++; k.note(on ? `Miss: quầy chưa có ${name}, phải xuống kho.` : `Không có quầy nhanh: ${name} cũng phải xuống kho.`, 'bad'); k.stat('ms', '~80 ms', 'bad');
        await run(WX - 1, -.62, 950); await k.wait(180); cup.visible = true; hold();
        staff.rotation.y = -1.57; const a = staff.position.x, bx = on ? SX[1] : home[0];
        await k.tween(950, t => { staff.position.x = a + (bx - a) * t; staff.position.z = -.62 + .2 * t; hold(); });
        if (on) {
          let at = [0, 1, 2, 3].slice(0, cap).find(i => !slots.some(q => q.at === i));
          if (at == null) { const old = slots.reduce((m, q) => q.t < m.t ? q : m); at = old.at; slots = slots.filter(q => q !== old); k.note(`Quầy đầy: bỏ ${ITEMS[old.id][0]}, món lâu nhất không ai hỏi (LRU).`); k.puff([SX[at], 1.4, .55], { color: ITEMS[old.id][1], n: 12 }); }
          slots.push({ id, at, t: n }); draw(); await k.wait(380);
        }
      }
      stats(); draw();
      await k.hop(cup, { x: g.position.x + .3, y: 1.1, z: g.position.z }, .7, 420); say.text('Cảm ơn!'); await k.wait(160);
      cup.visible = false; say.show(false); order.push(order.shift()); g.rotation.y = -2.6;
      k.move(g, { x: LINE[3][0] - .1, z: LINE[3][1] }, 420); await Promise.all(order.slice(0, 3).map((q, i) => k.move(q, { x: LINE[i][0], z: LINE[i][1] }, 360))); g.rotation.y = 1.5;
      if (staff.position.x !== home[0]) await run(home[0], home[1], 160); staff.rotation.y = -.9;
    };
    // Bấm lúc đang phục vụ thì khách xếp hàng chờ, không hủy khách đang dở
    const many = c => { left = Math.min(left + c, 6); if (live) return; live = true; k.run(async () => { let c = 0; place(); draw(); for (; left; c++) { left--; await serve(); } live = false; if (c > 1) k.note(on ? `Hit ${Math.round(hit / n * 100)}%: chỉ ${db} trên ${n} lượt phải xuống kho.` : `${n} lượt hỏi là ${n} lần xuống kho, dù phần lớn hỏi cùng món.`, on ? 'good' : 'bad'); }); };
    const reset = () => k.run(async () => { live = false; left = 0; slots = []; n = hit = db = 0; place(); draw(); stats(); k.stat('ms', '–'); k.state(caseG, on ? null : 'ghost'); caseL.text(on ? 'Quầy nhanh' : 'Quầy còn trống'); });
    reset();

    return {
      fit: { center: [-.1, 1.45, 0], box: [12.6, 3.7, 5.6], az: .26, pol: 1.08, tall: { box: [12.2, 3.6, 4.4], az: .12, pol: 1.02 } },
      stats: [['ms', 'Lần này'], ['hit', 'Tỉ lệ hit'], ['db', 'Lượt xuống kho']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Không cache'], ['on', 'Có cache']], value: 'off' },
        { type: 'btn', id: 'one', label: 'Khách kế tiếp', main: true },
        { type: 'btn', id: 'six', label: '6 khách liền' },
        { type: 'range', id: 'cap', label: 'Số ô trên quầy', min: 1, max: 4, value: 3 },
      ],
      hello: 'Bấm vài lượt “Khách kế tiếp”, rồi bật cache và thử lại.',
      on(id, v) { if (id === 'mode') { on = v === 'on'; reset(); k.note(on ? 'Đặt quầy nhanh cạnh khách, còn trống. Gọi món đi.' : 'Không có quầy: món nào cũng phải xuống kho.'); } if (id === 'cap' && v !== cap) { cap = v; reset(); k.note(`Quầy có ${v} ô, đếm lại từ đầu.`); } if (id === 'one') many(1); if (id === 'six') many(6); },
    };
  },
};
