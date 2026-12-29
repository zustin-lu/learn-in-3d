export default {
  real: 'Ổ khóa và chìa của khách',
  map: [['Chìa trong túi hàng nghìn khách', 'App cũ, mã của đối tác'], ['Đổi ổ, chìa cũ không vào nữa', 'Breaking change: đổi hoặc xóa'], ['Khoét lỗ mới cạnh lỗ cũ', 'Chỉ thêm: ô không bắt buộc, đường mới'], ['Cửa v1 treo ngày đóng, có đếm khách', 'Deprecation + Sunset, đo lượt gọi v1']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Cô đổi ổ khóa mới. Thế là chìa trong túi mọi người không vừa nữa, ai cũng đứng ngoài. Lẽ ra cô để ổ cũ nguyên đó, lắp thêm ổ mới bên cạnh, chờ ai cũng có chìa mới rồi hãy tháo.',
  kid: ['Sao cô không bảo mọi người đổi chìa hết trong hôm nay ạ?',
    ['Vì chìa nằm trong túi người ta, mỗi người rảnh một lúc. Cô chỉ nhắc được thôi.', '“Đúng rồi, mẹ con cũng hay quên!”'],
    ['Vì client cũ chưa update kịp, breaking change sẽ làm gãy version đang chạy.', '“Bờ-rếch gì ạ?” Đúng, nhưng toàn tên gọi. Nói về chùm chìa trong túi mẹ đi.'],
    ['Vì cô chưa làm đủ chìa mới, phải đợi thợ làm xong rồi mới phát cho mọi người.', '“Làm đủ chìa là đổi được liền ạ?” Chìa mới có sẵn cả rồi. Kẹt ở chỗ người ta chưa ghé lấy.']],
  gaps: [
    ['Thêm lỗ mới thì chìa cũ có bị gì không ạ?', 'Không. Lỗ cũ vẫn y nguyên, chìa cũ cắm vào như mọi ngày.', 'Chọn “Thêm lỗ mới”, bấm “Ra bản mới”.'],
    ['Khi nào mới được tháo ổ cũ?', 'Khi đã báo ngày trước thật lâu, và đếm thấy không còn ai cắm chìa cũ nữa.', 'Chọn “Mở cửa v2”, kéo “Đã đổi chìa” hết cỡ rồi bấm “Bỏ ổ cũ”.'],
    ['Có người mãi không chịu đổi thì sao?', 'Có đếm nên biết đó là ai, gọi thẳng cho họ. Tới ngày mới đóng, và cửa cũ phải chỉ rõ sang cửa nào.'],
  ],
  when: ['App nằm trên máy khách, không bắt mọi người cập nhật ngay được', 'Đối tác như Giao Lẹ đã viết mã theo API của mình', 'Cần đổi tên, đổi kiểu, đổi nghĩa hoặc bỏ một ô'],
  cost: ['Nuôi hai bản: hai lần test, hai lần vá lỗi bảo mật', 'Không đếm lượt gọi thì không bao giờ dám tắt bản cũ', 'Chỉ thêm mãi thì ô cũ ô mới lẫn nhau, API phình ra'],
  numbers: [['Thường báo trước khi tắt (GitHub: từ 24 tháng)', '6 tới 12 tháng'], ['Số bản nên nuôi cùng lúc (gợi ý)', '2'], ['Hai header báo trước', 'Deprecation, Sunset']],
  say: 'Mặc định tôi chỉ thêm: ô mới, đường mới, và dặn bên gọi bỏ qua ô lạ, nên khỏi cần bản mới. Buộc phải đổi nghĩa hay xóa thì mở v2 chạy cạnh v1, gắn header Deprecation và Sunset, đếm theo từng khóa API xem ai còn ở v1 rồi mới tắt. Cái giá là nuôi hai bản một thời gian.',
  deep: [
    ['Để số bản ở đường dẫn, ở header hay theo ngày?', 'Đường dẫn /v1 dễ thấy, dễ thử, dễ chia ở cổng, hợp API công khai. Header thì địa chỉ giữ nguyên nhưng khó thử, và cache phải Vary theo nó. Theo ngày như Stripe thì ghim mỗi khách vào một bản, trong mã là một chuỗi lớp chuyển đổi, đáng làm khi đổi nhỏ và đổi thường xuyên.'],
    ['Chỉ thêm thôi thì có bao giờ gãy không?', 'Có. Thêm ô bắt buộc vào phiếu gửi lên là gãy ngay. Thêm một giá trị trạng thái mới trong câu trả lời thì app chưa lường tới giá trị lạ cũng gãy, và vài thư viện báo lỗi khi gặp ô lạ. Nên phải dặn trước trong tài liệu: gặp thứ lạ thì bỏ qua.'],
    ['Làm sao dám tắt v1?', 'Đo lượt gọi v1 theo từng khóa và từng bản app, nhắn thẳng người còn dùng. Gần ngày thì tắt thử vài phút theo lịch báo trước, ai bỏ sót sẽ lộ ra. Tắt hẳn thì trả 410 kèm đường sang bản mới, đừng để họ gặp lỗi mù mờ.'],
  ],
  quiz: [
    { q: 'Giao Lẹ đang gọi API thuê ngăn bình thường. Thay đổi nào làm họ gãy ngay?', a: ['Câu trả lời có thêm ô “mau_tu”', 'Có thêm đường mới để xem giá', 'Phiếu thuê bắt buộc có “email”'], ok: 2, why: 'Mã của họ không gửi “email” nên phiếu nào cũng bị trả lại. Ô thêm trong câu trả lời thì đa số bên gọi bỏ qua, đường mới thì họ chưa đụng tới.' },
    { q: 'Tuần sau tắt v1. Số đo: còn 2% lượt gọi ở v1, gần như đều của Giao Lẹ. Nên làm gì?', a: ['Gọi Giao Lẹ, chốt ngày họ chuyển xong', 'Tắt đúng hẹn, 2% thì không đáng kể', 'Giữ v1 mãi để khỏi phải phiền tới ai'], ok: 0, why: '2% đó có thể là toàn bộ việc giao hàng của họ, nên nhìn theo khách chứ đừng nhìn phần trăm. Giữ mãi thì phải vá lỗi hai bản không có ngày dừng.' },
    { q: 'Ô “gia: 50000” giờ cần cả số tiền lẫn loại tiền. Cách nào êm nhất?', a: ['Đổi kiểu ô “gia” và ghi vào nhật ký', 'Thêm ô “gia_moi”, giữ nguyên ô “gia”', 'Mở v2 cho cả API vì riêng ô “gia”'], ok: 1, why: 'Thêm ô thì app cũ vẫn đọc “gia” như trước. Đổi kiểu thì app cũ gãy dù có ghi chú. Mở v2 cho một ô là bắt cả làng dọn nhà, quá đắt.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, slab = (w, h, d) => new THREE.BoxGeometry(w, h, d), Y = .14, N = 10, WZ = -1.25, DX = [1.2, 4.55], LX = [-.2, 3.2], LY = Y + 1.36;
    k.platform(11.6, 5.2, '#e8e0d0', Y);
    // Mặt tiền nhà tủ: hai khung cửa, bên trong là dãy tủ
    k.build(() => {
      const w = (a, b, y0, y1) => [G.box(b - a, y1 - y0, .3, .04), C.white, (a + b) / 2, Y + (y0 + y1) / 2, WZ], p = [w(-1, .6, 0, 2.7), w(1.8, 3.95, 0, 2.7), w(5.15, 5.6, 0, 2.7), w(.5, 1.9, 1.95, 2.7), w(3.85, 5.25, 1.95, 2.7),
        [G.box(6.85, .16, .62, .05), C.mint, 2.3, Y + 2.76, WZ + .1], [G.box(6.3, 2.2, .1, .03), C.dark, 2.42, Y + 1.1, WZ - 1.1], [G.box(6.6, .14, .06, .02), C.steel, 2.3, Y + .08, WZ + .16]];
      for (const x of DX) for (let i = 0; i < 6; i++) p.push([G.box(.36, .52, .06, .03), C.sky, x + (i % 3 - 1) * .4, Y + .45 + (i / 3 | 0) * .6, WZ - 1.02]);
      return p;
    });
    const name = k.sign('TỦ NHỎ', 1.7, .42, { bg: C.mint, fg: '#fff' }); name.position.set(2.3, Y + 3.02, WZ + .2);
    const leaf = [C.yellow, C.blue].map((c, i) => { const g = k.build([[G.box(1.16, 1.9, .1, .04), c, 0, .97, 0], [G.box(.9, .7, .03, .03), C.white, 0, 1.4, .05], [G.sph(.06, 10), C.dark, .42, .8, .08]]); g.position.set(DX[i], Y, WZ - .04); return g; });
    const plug = k.build([[G.box(1.24, 1.98, .12, .04), C.white, 0, .98, 0], [G.box(.86, 1.2, .04, .03), C.paper, 0, 1.05, .07]]), poster = k.sign('Gửi đồ\n24/7', .8, .6, { bg: 'none' }); plug.add(poster); poster.position.set(0, 1.1, .1); plug.position.set(DX[1], Y, WZ + .1);
    const tag = [k.sign('', 2.3, .46), k.sign('Bản v2', 1.2, .46, { bg: C.blue, fg: '#fff' })]; tag.forEach((s, i) => s.position.set(i ? DX[1] : .55, Y + 2.36, WZ + .17));
    // Tấm ổ khóa và hai kiểu lỗ
    const plate = LX.map(x => { const g = k.build([[G.box(1.12, 1.62, .12, .1), C.steel, 0, 0, 0], ...[[-.46, .71], [.46, .71], [-.46, -.71], [.46, -.71]].map(([a, b]) => [G.sph(.04, 8), C.white, a, b, .06])], 'c4plate'); g.position.set(x, LY, WZ + .2); return g; });
    const hole = [k.build([[G.torus(.27, .07), C.yellow, 0, 0, 0], [G.cyl(.24, .24, .03, 24), '#1d2624', 0, 0, 0, { rx: Math.PI / 2 }]]), k.build([[G.box(.66, .66, .06, .05), C.blue, 0, 0, 0], [G.box(.46, .46, .03, .02), '#1d2624', 0, 0, .03]])];
    const put = (o, x, y) => { o.position.set(x, y, WZ + .28); o.visible = true; };
    // Mười khách, mỗi người giơ một chiếc chìa
    const ppl = k.crowd(N, [C.pink, C.mint, C.sky, C.orange, C.white, C.purple]), teeth = c => [[G.cyl(.045, .045, .42, 10), c, 0, -.3, 0], [slab(.15, .07, .06), c, .09, -.4, 0], [slab(.11, .07, .06), c, .07, -.27, 0]];
    const keys = [k.many(() => [[G.torus(.17, .055), C.yellow, 0, .06, 0], ...teeth(C.yellow)], N, { name: 'c4key1' }), k.many(() => [[slab(.4, .1, .1), C.blue, 0, .21, 0], [slab(.4, .1, .1), C.blue, 0, -.09, 0], [slab(.1, .4, .1), C.blue, -.15, .06, 0], [slab(.1, .4, .1), C.blue, .15, .06, 0], ...teeth(C.blue)], N, { name: 'c4key2' })];
    const RANK = [6, 1, 8, 3, 0, 7, 4, 9, 2, 5], home = i => [-1.55 - (i >> 1) * .82 - (i & 1) * .4, i & 1 ? 1.75 : .55], P = Array.from({ length: N }, () => ({ x: 0, z: 0, ry: 0, s: 1, kx: 0, ky: 0, kz: 0, walk: 0 }));

    let mode = 'swap', upd = 3, inn = 0, out = 0, v1 = 0, oldOk = true, newOk = false, open = [0, 0];
    const isNew = i => RANK[i] < upd, base = [C.pink, C.mint, C.sky, C.orange, C.white, C.purple];
    const dl = k.explain(leaf[0], 'Cửa vào', () => mode === 'v2' ? 'bản cũ, treo sẵn ngày đóng và đếm từng người còn đi.' : 'chìa vừa lỗ thì cửa mở, không thì đứng ngoài.', { y: 3.4 }), d2 = k.explain(leaf[1], 'Cửa v2', 'bản mới, chỉ nhận chìa vuông. Chạy song song với v1.', { y: 3.4 });
    const pl = k.explain(plate[0], 'Ổ khóa', () => oldOk && newOk && mode === 'add' ? 'hai lỗ cạnh nhau, chìa tròn hay vuông đều vào.' : oldOk ? 'lỗ tròn, là lời hứa với mọi chìa đã phát.' : 'lỗ tròn đã mất, chìa cũ thành đồ bỏ.', { y: -1.55, z: .35 });
    const cl = k.explain([-3.3, Y + 1.95, .6], 'Khách cầm chìa', 'app đã cài trong máy họ. Mình nhắc được, không đổi giùm được.', { y: 0 });
    const stats = () => { k.stat('in', `${inn}/${N}`, inn === N ? 'good' : ''); k.stat('out', out, out ? 'bad' : ''); k.stat('old', N - upd); dl.text(mode === 'v2' && newOk ? `Cửa v1: ${v1} lượt` : 'Cửa vào'); };
    const show = i => { const p = P[i], n = isNew(i); ppl.set(i, p.x, p.z, p.ry, p.s, Y + p.walk); keys[n ? 1 : 0].set(i, p.kx, p.ky + p.walk, p.kz, p.s, 0); keys[n ? 0 : 1].hide(i); };
    const carry = p => { p.kx = p.x + .02; p.ky = Y + 1.62; p.kz = p.z; };
    const line = () => { inn = out = v1 = 0; open = [0, 0]; for (let i = 0; i < N; i++) { const p = P[i], h = home(i); p.x = h[0]; p.z = h[1]; p.ry = 1; p.s = 1; p.walk = 0; carry(p); ppl.color(i, base[i % 6]); show(i); } stats(); };
    const locks = () => {
      hole[0].visible = hole[1].visible = false; const two = mode === 'add' && newOk;
      if (oldOk) put(hole[0], LX[0], two ? LY + .36 : LY);
      if (newOk) put(hole[1], mode === 'v2' ? LX[1] : LX[0], two ? LY - .36 : LY);
      const v = mode === 'v2'; tag.forEach(t => { t.visible = v && newOk; }); plate[1].visible = v && newOk; leaf[1].visible = v && newOk; plug.visible = !(v && newOk); plug.position.y = Y; d2.show(v && newOk);
      if (v) tag[0].set(oldOk ? 'v1: đóng 30/6' : 'Đóng, sang v2', oldOk ? C.yellow : C.red, oldOk ? C.navy : '#fff');
      pl.text(two && oldOk ? 'Ổ hai lỗ' : 'Ổ khóa');
    };
    const go = (i, x, z, ms, e = k.ease.lin) => { const p = P[i]; let a; return k.tween(ms, t => { a ||= [p.x, p.z, Math.atan2(x - p.x, z - p.z)]; p.ry = a[2]; p.x = a[0] + (x - a[0]) * t; p.z = a[1] + (z - a[1]) * t; p.walk = Math.abs(Math.sin(t * ms * .012)) * .07; carry(p); show(i); }, e); };
    const visit = async i => {
      const p = P[i], n = isNew(i), d = mode === 'v2' && n && newOk ? 1 : 0, ok = n ? newOk : oldOk, hx = LX[d], hy = hole[n ? 1 : 0].visible ? hole[n ? 1 : 0].position.y : LY;
      await go(i, hx, -.35, d ? 1150 : 850); p.ry = Math.PI; const f = [p.kx, p.ky, p.kz];
      const stab = t => { p.kx = f[0] + (hx - f[0]) * t; p.ky = f[1] + (hy - f[1]) * t; p.kz = f[2] + (WZ + .42 - f[2]) * t; show(i); };
      await k.tween(200, stab);
      if (ok) { open[d] = .9; if (!d && mode === 'v2') v1++; stats(); k.puff([hx, hy, WZ + .4], { color: C.mint, n: 5, size: .07 }); carry(p); await go(i, DX[d], -.75, 300); open[d] = .7; await go(i, DX[d], WZ - .7, 300); p.s = 0; show(i); inn++; stats(); return; }
      out++; ppl.color(i, C.red); stats(); k.puff([hx, hy, WZ + .4], { color: C.red, n: 7, size: .07 }); await k.tween(260, t => { stab(1); p.kx = hx + Math.sin(t * 30) * .07; show(i); }); const h = home(i); await go(i, h[0], h[1], 800); p.ry = 1; p.walk = 0; show(i);
    };
    const crowd = async () => { const all = []; for (let i = 0; i < N; i++) { all.push(visit(i)); await k.wait(400); } await Promise.all(all); };
    const before = () => { oldOk = true; newOk = false; locks(); line(); cl.show(true); };
    const done = () => {
      const o = N - upd;
      if (!out) return k.note(!oldOk ? 'Không còn ai cầm chìa cũ. Giờ bỏ ổ cũ thì êm.' : mode === 'add' ? 'Lỗ cũ còn nguyên, lỗ mới thêm bên cạnh. Không ai đứng ngoài.' : mode === 'v2' ? `Ai cũng vào được. Còn ${o} người đi cửa v1, chưa đóng được đâu.` : 'Ai cũng có chìa mới rồi nên đổi ổ mới êm.', 'good');
      k.note(mode === 'swap' ? `${out} người mang chìa tròn đứng ngoài. Họ có làm gì sai đâu.` : `Còn ${o} người dùng chìa tròn mà đã bỏ ổ cũ. Đếm trước rồi hãy bỏ.`, 'bad');
    };
    const release = () => k.run(async () => {
      before(); cl.show(false); k.note(mode === 'swap' ? 'Bản mới: tháo ổ tròn, lắp ổ vuông.' : mode === 'add' ? 'Bản mới: khoét thêm lỗ vuông, lỗ tròn để yên.' : 'Bản mới: mở cửa v2 bên cạnh, cửa v1 treo ngày đóng.');
      if (mode === 'v2') await k.move(plug, { y: Y - 2.05 }, 500, k.ease.in);
      newOk = true; oldOk = mode !== 'swap'; locks(); const h = hole[1]; k.pop(h); if (mode === 'v2') tag.forEach(t => k.pop(t)); k.puff(h.position, { color: [C.sky, C.white], n: 12 });
      await k.wait(600); if (mode === 'swap') k.note('Khách tới mở tủ như mọi ngày.'); await crowd(); done();
    });
    const retire = () => k.run(async () => {
      newOk = true; oldOk = mode !== 'swap'; locks(); line(); cl.show(false); k.note(mode === 'swap' ? 'Cách này bỏ ổ cũ ngay từ đầu, chẳng báo ai.' : mode === 'add' ? 'Bịt lỗ tròn lại cho gọn.' : 'Tới ngày hẹn, đóng cửa v1.');
      await k.wait(700); oldOk = false; k.puff([LX[0], LY, WZ + .4], { color: [C.yellow, C.white], n: 14 }); locks(); await k.wait(400); await crowd(); done();
    });
    before();

    return {
      fit: { center: [-.05, 1.6, .1], box: [11.2, 3.5, 4], az: .08, pol: 1.12, tall: { box: [11.1, 3.7, 3.4], az: .05, pol: 1.06 } },
      stats: [['in', 'Vào được'], ['out', 'Đứng ngoài'], ['old', 'Còn chìa cũ']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Cách đổi', options: [['swap', 'Đổi ổ khóa'], ['add', 'Thêm lỗ mới'], ['v2', 'Mở cửa v2']], value: 'swap' },
        { type: 'btn', id: 'go', label: 'Ra bản mới', main: true },
        { type: 'btn', id: 'end', label: 'Bỏ ổ cũ' },
        { type: 'range', id: 'upd', label: 'Đã đổi chìa', min: 0, max: N, value: 3, format: v => `${v}/${N}` },
      ],
      hello: 'Mười khách, ai cũng cầm chìa. Bấm “Ra bản mới” xem mấy người vào được.',
      on(id, v) {
        if (id === 'mode') { mode = v; k.run(async () => before()); k.note(v === 'swap' ? 'Thay luôn ổ khóa. Ra bản mới thử xem.' : v === 'add' ? 'Để yên lỗ tròn, chỉ thêm lỗ vuông. Ra bản mới lại xem.' : 'Đổi lớn quá thì mở hẳn cửa v2, cửa v1 vẫn chạy.'); }
        if (id === 'go') release(); if (id === 'end') retire();
        if (id === 'upd') { upd = v; k.run(async () => before()); k.note(v === N ? 'Ai cũng có chìa vuông. Giờ thử “Bỏ ổ cũ”.' : `${v} người đã cập nhật app, ${N - v} người chưa.`); }
      },
      tick(dt) {
        for (let d = 0; d < 2; d++) { open[d] = Math.max(0, open[d] - dt); const x = DX[d] - (open[d] > 0 ? 1.12 : 0), g = leaf[d]; if (Math.abs(g.position.x - x) > .002) g.position.x += (x - g.position.x) * Math.min(1, dt * 11); }
      },
    };
  },
};
