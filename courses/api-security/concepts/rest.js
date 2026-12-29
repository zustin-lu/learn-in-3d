export default {
  real: 'Dãy cửa của kho',
  map: [['Cửa mang tên đồ vật', 'Resource: /lockers, /rentals'], ['Số của từng món sau cửa', 'ID trên URL: /rentals/12'], ['Bốn nút: xem, thêm, sửa, bỏ', 'GET, POST, PATCH, DELETE'], ['Cửa nào cũng bấm y như nhau', 'Uniform interface']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Kho có cửa Tủ, cửa Đơn. Cửa nào cũng có bốn nút: xem, thêm, sửa, bỏ. Bé biết dùng một cửa là biết dùng mọi cửa, khỏi phải nhớ mấy cái tên lạ.',
  kid: ['Sao không đặt tên cửa theo việc cho dễ ạ?',
    ['Vì việc thì nhiều, mỗi người gọi một kiểu. Đồ vật thì ít, ai cũng gọi như nhau.', '“Cửa Đơn thì chắc chắn có đơn!”'],
    ['Vì theo REST thì URL phải là resource, tức danh từ, còn động từ là HTTP method.', '“Rét là lạnh ạ?” Đúng, nhưng Na nghe không ra. Nói chuyện tên cửa và bốn cái nút đi.'],
    ['Vì tên của việc thì dài quá, viết không vừa tấm bảng nhỏ treo ở trên cửa.', '“Vậy làm bảng to hơn là xong ạ?” Không. Tên ngắn mà mỗi người đặt một kiểu thì vẫn phải đi hỏi.']],
  gaps: [
    ['Mai mốt có loại đồ mới thì sao ạ?', 'Thêm đúng một cửa, vẫn bốn nút cũ. Ai từng dùng cửa khác là dùng được ngay.', 'Chọn “Tên theo đồ vật”, bấm “Thêm loại đồ mới”.'],
    ['Có việc không phải xem, thêm, sửa, bỏ thì sao?', 'Biến việc đó thành một món đồ. “Mở tủ” là thêm một lượt mở vào sổ của tủ 12.'],
    ['Bấm nút xem có làm hỏng gì không ạ?', 'Không. Xem thì chỉ xem, bấm trăm lần kho vẫn y nguyên. Nhờ vậy lỡ bấm lại cũng không sao.'],
  ],
  when: ['API có nhiều đội hoặc đối tác cùng gọi', 'Dữ liệu là đồ vật rõ ràng: tủ, đơn, khách', 'Muốn cache, gửi lại, soi log theo chuẩn HTTP'],
  cost: ['Một màn hình có khi phải gọi 3, 4 địa chỉ', 'Việc không phải xem, thêm, sửa, bỏ thì phải nghĩ thêm', 'Trả cả món đồ, app chỉ cần cái tên cũng nhận đủ'],
  numbers: [['Tên phải nhớ, 10 loại đồ', '14, không phải 40'], ['Tầng lồng trong URL', 'nên ≤ 2'], ['Method làm thay đổi kho', '4']],
  say: 'Tôi đặt URL theo danh từ, còn hành động để method lo: GET chỉ đọc, PUT và DELETE gọi lại vẫn như một lần, POST thì không. Nhờ vậy người mới đoán được API, cache và retry chạy đúng. Việc như mở tủ thì tạo tài nguyên con: POST /lockers/12/openings. Đổi lại, hay gọi nhiều vòng hoặc nhận thừa dữ liệu.',
  deep: [
    ['PUT khác PATCH chỗ nào?', 'PUT thay cả món bằng bản vừa gửi, gọi lại vẫn ra kết quả đó. PATCH chỉ sửa phần được gửi và không mặc định idempotent, ví dụ “cộng thêm 1 ngày”. Chỗ hay hỏng: app cũ PUT mà thiếu ô mới thêm, thế là xóa mất ô đó.'],
    ['“Mở tủ” không phải thêm, sửa hay bỏ. Thiết kế sao?', 'Coi mỗi lượt mở là một tài nguyên: POST /lockers/12/openings, trả 201 kèm mã lượt. Vậy là có lịch sử, tra được kết quả, và chống gửi trùng bằng Idempotency-Key. PATCH trạng thái thành “mở” cũng chạy, nhưng khó ghi ai mở và tủ kẹt thì sao.'],
    ['API không có HATEOAS thì có gọi là REST không?', 'Theo đúng định nghĩa của Fielding thì chưa: response phải kèm link để client tự đi tiếp. Thực tế đa số API dừng ở tài nguyên cộng method và như vậy là đủ dùng. Nói thẳng điều đó, và chỉ thêm link ở chỗ có lợi, ví dụ phân trang.'],
  ],
  quiz: [
    { q: 'Một đội làm GET /xoaDon?id=12 cho tiện gọi. Chuyện gì dễ xảy ra?', a: ['Máy chủ từ chối vì GET không được có tham số', 'Trình duyệt hay bot mở thử link là mất đơn', 'Đơn bị xóa chậm hơn so với gọi bằng DELETE'], ok: 1, why: 'Ai cũng coi GET là chỉ đọc, nên trình duyệt tải trước, bot quét link hay proxy gọi lại đều mở thoải mái. GET có tham số vẫn hợp lệ, còn nhanh chậm thì như nhau.' },
    { q: 'Đối tác cần xem các lượt thuê của tủ 12. Địa chỉ nào người mới dễ đoán nhất?', a: ['GET /lockers/12/rentals', 'POST /getRentalsOfLocker', 'GET /rentalList2/locker12'], ok: 0, why: 'Đọc từ trái sang là ra: tủ, số 12, các lượt thuê. POST thì hầu như không cache được và không ai dám tự gửi lại, còn “rentalList2” phải tra tài liệu mới biết.' },
    { q: 'App đổi số điện thoại khách bằng PUT, nhưng chỉ gửi mỗi ô số điện thoại. Làm đúng chuẩn thì ra sao?', a: ['Chỉ số điện thoại đổi, ô khác giữ nguyên', 'Máy chủ phải trả 409 vì thiếu các ô khác', 'Các ô không gửi có thể bị xóa mất'], ok: 2, why: 'PUT nghĩa là thay cả món bằng bản vừa gửi. Muốn sửa một ô thì dùng PATCH. Thiếu ô bắt buộc thì máy chủ được từ chối, thường bằng 400 hoặc 422, chứ không có luật nào bắt trả 409.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, CW = 1.76, ZW = -.5, UP = 2.02;
    k.platform(11.5, 4.3, '#e6dcc8', Y).position.z = .55;
    const wall = k.build([[G.box(10.9, 4.05, .3, .05), '#f1e7d2', 0, 2.02, 0], [G.box(11.2, .2, .5, .05), C.mint, 0, 4.1, .06], [G.box(10.9, .14, .36, .03), C.woodDark, 0, .07, .02]]); wall.position.set(0, Y, ZW - .15);
    k.tree(1).position.set(-5.35, Y, 1.75); k.tree(.8).position.set(5.3, Y, 1.9);
    // Kiểu cũ: mỗi việc một cửa, tên ai nghĩ gì đặt nấy
    const NAMES = ['layTuMoi2', 'xuLyDon', 'doiTu', 'taoMoi', 'moTuNgay', 'xemDon_v2', 'capNhat2', 'tuCuBoDi', 'veThang1', 'muaVe2', 'giaHan_x', 'boVe'], DULL = ['#cdbba2', '#b7c1c4', '#c6b7c2', '#bcc7b2', '#c9c1a6'];
    const cell = i => { const c = i < 8 ? i % 4 : 4 + i % 2, r = i < 8 ? i / 4 | 0 : (i - 8) / 2 | 0; return [(c - 2.5) * CW, Y + r * UP]; };
    const doors = k.many([[G.box(1.15, 1.08, .08, .04), '#ffffff', 0, 0, 0], [G.sph(.05, 8), '#4a4a46', -.42, 0, .06]], 12);
    const tags = NAMES.map((t, i) => { const [x, y] = cell(i), s = k.sign(t, 1.62, .42, { bg: '#fffaf0', fg: C.navy, size: .285 }); s.position.set(x, y + 1.34, ZW + .04); s.rotation.z = Math.sin(i * 7) * .055; return s; });
    const loft = k.build([[G.box(10.9, .08, .56, .03), C.wood, 0, UP - .05, .27], ...[-5.38, -1.76, 1.76].map(x => [G.box(.09, UP - .1, .09, .02), C.woodDark, x, UP / 2 - .05, .48]), [G.box(.07, 2.2, .07, .02), C.woodDark, 5.06, 1, .84, { rx: -.24 }], [G.box(.07, 2.2, .07, .02), C.woodDark, 5.48, 1, .84, { rx: -.24 }], ...[.3, .7, 1.1, 1.5].map(y => [G.box(.42, .06, .07, .02), C.woodDark, 5.27, y, 1.08 - y * .245])]); loft.position.set(0, Y, ZW);
    const hole = k.build([[G.box(1.15, 1.08, .04, .02), C.dark, 0, 0, 0]]), what = k.sign('', 1.08, .96, { bg: 'none', fg: '#ffffff', size: .32 }); hole.add(what); what.position.z = .03;
    const leaf = k.mesh(G.box(1.15, 1.08, .08, .04), C.red), hinge = k.group(leaf); leaf.position.x = -.575;
    // Kiểu mới: mỗi loại đồ một cửa, cửa nào cũng bốn nút
    const BT = [['Xem', C.sky], ['Thêm', C.mint], ['Sửa', C.yellow], ['Bỏ', C.pink]];
    const gates = [['Tủ\n/lockers', '#5f8aa8'], ['Đơn thuê\n/rentals', '#4f8c76'], ['Vé tháng\n/passes', '#9a7096']].map(([t, c], g) => {
      const b = k.build([[G.box(3.32, 3.62, .14, .08), c, 0, 1.84, 0], [G.box(3, 2.1, .06, .05), '#fbf6ea', 0, 1.2, .07], ...BT.map((_, i) => [G.box(1.36, .84, .1, .08), '#d8d2c2', (i % 2 ? .72 : -.72), i < 2 ? 1.72 : .74, .1])]), h = k.sign(t, 2.9, 1.1, { bg: 'none', fg: '#ffffff', size: .42 });
      b.add(h); h.position.set(0, 2.98, .09); b.position.set((g - 1) * CW * 2, Y, ZW + .06);
      b.userData.bt = BT.map(([n, bc], i) => { const s = k.sign(n, 1.28, .76, { bg: bc, fg: C.navy, size: .36 }); b.add(s); s.position.set(i % 2 ? .72 : -.72, i < 2 ? 1.72 : .74, .165); return s; }); return b;
    });
    // Bình, người mới, cầm tờ việc cần làm
    const me = k.person(C.orange, { hat: 'cap', hatColor: C.navy }), task = k.sign('Sửa đơn 12', 1.46, .44, { bg: C.yellow, fg: C.navy }); me.add(task); task.position.set(0, .4, .34);
    const done = k.sign('Đơn 12\nđã sửa', 1.5, .84, { bg: C.mint, fg: '#ffffff' });

    let mode = 'free', added = false, miss = 0;
    k.explain(wall, 'Kho Tủ Nhỏ (API)', () => mode === 'free' ? 'muốn làm việc gì thì phải biết đúng tên cửa.' : 'biết tên đồ vật là tìm ra cửa.', { y: 4.25 });
    const ml = k.explain(me, 'Bình', 'người mới, cần sửa đơn thuê số 12, chưa ai chỉ cửa nào.', { x: 1.3, y: .45, z: .3 });
    const ll = k.explain(loft, 'Mỗi việc một cửa', 'ai làm thì tự nghĩ tên, nên không đoán được sau cửa có gì.', { x: 2 * CW, y: 2.6, z: .1 });
    gates.forEach((g, i) => { const l = k.explain(g, ['Cửa Tủ', 'Cửa Đơn thuê', 'Cửa Vé tháng'][i], 'tên là đồ vật, bốn nút là bốn method GET, POST, PATCH, DELETE.', { y: 1.23, z: .2 }); g.userData.lb = l; g.userData.s0 = 1; });
    k.tap(doors.mesh, () => k.note('Cửa tự đặt tên: đọc tên xong vẫn phải mở ra mới biết bên trong làm gì.'));
    const stats = () => { k.stat('miss', miss, miss ? 'bad' : ''); if (mode === 'free') k.stat('mem', (added ? 12 : 8) + ' tên cửa', 'bad'); else k.stat('mem', (added ? 3 : 2) + ' cửa, 4 nút', 'good'); };
    const door = (i, s = 1) => { const [x, y] = cell(i); doors.set(i, x, y + .56, ZW + .04, s); tags[i].scale.setScalar(Math.max(s, 1e-4)); };
    const reset = () => {
      miss = 0; const free = mode === 'free'; loft.visible = doors.mesh.visible = free; hole.visible = hinge.visible = done.visible = false; ll.show(free && !added); ml.show(true);
      tags.forEach((t, i) => { t.visible = free && (i < 8 || added); door(i, i < 8 || added ? 1 : 0); doors.color(i, DULL[i % 5]); });
      gates.forEach((g, i) => { g.visible = !free && (i < 2 || added); g.scale.setScalar(1); g.userData.lb.show(false); g.userData.bt.forEach((s, j) => s.set(BT[j][0], BT[j][1])); });
      me.position.set(-4.3, Y, 1.75); me.rotation.y = .3; stats();
    };
    const open = async (i, text, ok) => {
      const [x, y] = cell(i), up = y > 1; me.rotation.y = 0; hole.visible = hinge.visible = false;
      await k.hop(me, { x: x - .88, y, z: up ? ZW + .32 : ZW + .8 }, up && me.position.y < 1 ? .9 : .5, 620);
      doors.hide(i); hole.position.set(x, y + .56, ZW + .03); hinge.position.set(x + .575, y + .56, ZW + .05); hinge.rotation.y = 0; leaf.material.color.set(ok ? C.mint : C.red); what.set(text); hole.visible = hinge.visible = true;
      await k.move(hinge, { ry: 1.95 }, 380); if (!ok) { miss++; stats(); k.puff([x + .2, y + .1, ZW + .6], { color: C.red, n: 8, up: .7 }); }
    };
    const shut = i => { door(i); doors.color(i, C.red); };
    const find = () => k.run(async () => {
      reset(); ml.show(false);
      if (mode === 'free') {
        k.note('Bình cần sửa đơn 12. Nhìn tên cửa thì cửa nào đây?'); await k.wait(700);
        for (const [i, text, say] of [[1, 'xóa\nđơn!', '“xuLyDon” hóa ra là xóa đơn. Suýt nữa thì mất đơn.'], [2, 'sửa\ntủ', '“doiTu” là sửa tủ, không phải sửa đơn.'], [4, 'thêm\nđơn', '“moTuNgay” lại là tạo một đơn mới.']]) { await open(i, text); k.note(say, 'bad'); await k.wait(950); shut(i); }
        await open(6, 'sửa\nđơn', true); k.puff([cell(6)[0], cell(6)[1] + 1.7, ZW + .3], { color: C.mint, n: 12 }); k.note('Cửa thứ tư mới đúng: “capNhat2”. Lần sau lại phải nhớ hoặc đi hỏi.', 'bad'); return;
      }
      k.note('Sửa đơn 12: tìm cửa Đơn thuê, bấm nút Sửa.'); const g = gates[1], b = g.userData.bt[2]; me.rotation.y = 1.4;
      await k.move(me, { x: -.7, z: 1.25 }, 1200); me.rotation.y = Math.PI - .5; await k.wait(200);
      await k.tween(320, t => b.position.z = .165 - Math.sin(t * Math.PI) * .07, k.ease.lin); b.set('PATCH', C.navy, '#ffffff'); k.puff([-.72, Y + .8, ZW + .5], { color: C.yellow, n: 10 }); await k.wait(350);
      me.rotation.y = .3; done.visible = true; done.position.set(.9, Y + 1.2, ZW + .4); done.scale.setScalar(.3); k.move(done, { s: 1 }, 400, k.ease.back); await k.hop(done, { x: 1.1, y: Y + .5, z: 1.5 }, .6, 700);
      k.note('Đúng ngay lần đầu: PATCH /rentals/12. Không cần hỏi ai.', 'good');
    });
    const grow = () => k.run(async () => {
      added = false; reset(); ml.show(false); ll.show(false); added = true; stats();
      if (mode === 'free') { k.note('Hãng bán thêm vé tháng: lại bốn cửa, bốn cái tên mới.', 'bad'); await Promise.all([8, 9, 10, 11].map((i, n) => k.tween(480, t => { tags[i].visible = true; door(i, Math.max(t, .01)); }, k.ease.back, n * 330))); k.note('Mỗi loại đồ thêm bốn tên. 10 loại là 40 cái tên phải nhớ.', 'bad'); return; }
      k.note('Hãng bán thêm vé tháng: một cửa mới, vẫn bốn nút cũ.'); const g = gates[2]; g.visible = true; g.scale.setScalar(.01); await k.move(g, { s: 1 }, 700, k.ease.back); k.puff([3.5, Y + 3.2, 0], { color: C.mint, n: 14 }); await k.wait(700);
      k.note('Ai từng dùng cửa Đơn thuê là dùng được cửa Vé tháng ngay.', 'good');
    });
    const setMode = m => { mode = m; added = false; k.run(async () => { reset(); if (m === 'noun') await Promise.all([0, 1].map(i => { gates[i].scale.setScalar(.6); return k.move(gates[i], { s: 1 }, 520, k.ease.back, i * 120); })); }); };
    reset();

    return {
      fit: { center: [0, 2.02, .3], box: [11, 4.2, 3.6], az: .08, pol: 1.17, tall: { box: [11.1, 4, 3], az: .04, pol: 1.14 } },
      stats: [['miss', 'Mở nhầm cửa'], ['mem', 'Phải nhớ']],
      controls: [
        { type: 'seg', id: 'mode', options: [['free', 'Tên tự đặt'], ['noun', 'Tên theo đồ vật']], value: 'free' },
        { type: 'btn', id: 'find', label: 'Tìm cửa sửa đơn', main: true },
        { type: 'btn', id: 'grow', label: 'Thêm loại đồ mới' },
      ],
      hello: 'Bình mới vào làm, chưa thuộc cửa nào. Bấm “Tìm cửa sửa đơn” xem mất mấy lần.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'free' ? 'Mỗi việc một cửa, tên do từng người tự nghĩ.' : 'Mỗi loại đồ một cửa, cửa nào cũng bốn nút. Tìm lại xem.'); } if (id === 'find') find(); if (id === 'grow') grow(); },
      tick(dt, t) { me.children[0].position.y = Math.abs(Math.sin(t * 2.4)) * .03; },
    };
  },
};
