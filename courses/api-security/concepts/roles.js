export default {
  real: 'Áo đồng phục và chùm chìa',
  map: [['Áo bảo trì, áo chăm sóc khách', 'Vai (role)'], ['Chùm chìa đi theo cái áo', 'Quyền gán cho vai (permission)'], ['Không có áo thì cửa nào cũng đóng', 'Mặc định từ chối (deny by default)'], ['Đúng tòa nhà, đúng ca mới mở', 'ABAC: xét thêm thuộc tính']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Cô phát cho mỗi bạn một nắm chìa, bạn về rồi mà cô quên đòi lại. Giờ chìa gắn vào áo: áo trực nhật mở tủ chổi, áo thư viện mở tủ sách. Trả áo là hết chìa. Không có áo thì không mở được gì.',
  kid: ['Sao cô không đưa chìa cho từng bạn luôn cho nhanh ạ?',
    ['Vì đông bạn quá, cô không nhớ ai giữ chìa nào, lúc bạn về dễ quên đòi.', '“Na cũng hay quên trả đồ chơi!”'],
    ['Vì RBAC gán permission cho role, thu hồi role là thu hồi hết mọi quyền.', '“A-bách là gì ạ?” Đúng, nhưng Na chỉ cần hình dung cái áo có sẵn chùm chìa.'],
    ['Vì chìa lẻ dễ bị gãy, gắn vào áo thì chìa bền hơn và đỡ phải mua lại.', '“Vậy mua chìa tốt hơn là xong ạ?” Chìa không hỏng. Cái khó là nhớ ai đang giữ gì để còn thu về.']],
  gaps: [
    ['Cửa mới làm, quên dặn ai được vào thì sao ạ?', 'Thì cửa đó đóng với tất cả. Ai cần sẽ tới hỏi. Còn để mở sẵn thì chẳng ai báo cho mình biết là đang hở.'],
    ['Áo bảo trì thì mở được mọi tòa nhà luôn ạ?', 'Chỉ nhìn áo thì đúng là vậy. Muốn chặt hơn phải hỏi thêm: tòa này bạn có trông không, bạn có đang trong ca không.', 'Bấm “Sang tòa B” ở “Theo vai”, rồi ở “Thêm điều kiện”.'],
    ['Vậy may thật nhiều kiểu áo cho đủ mọi việc được không?', 'Đừng. Nhiều áo quá thì lại rối như chìa lẻ. Giữ vài kiểu áo, chỗ khác nhau thì hỏi thêm điều kiện.'],
  ],
  when: ['Nhiều nhân viên, việc chia theo nhóm rõ ràng', 'Trang quản trị: hoàn tiền, đổi giá, mở tủ hộ khách', 'Khách công ty tự chia quản lý và nhân viên'],
  cost: ['Ngoại lệ nào cũng thành vai mới thì vai đẻ ra hàng trăm (role explosion)', 'Sửa quyền của một vai là sửa cho mọi người mang vai đó', 'Càng nhiều điều kiện càng khó trả lời: ai đang mở được cửa này?'],
  numbers: [['30 người, mỗi người 8 quyền lẻ', '240 dòng'], ['Vẫn vậy, chia qua 4 vai', '62 dòng'], ['Rà lại ai giữ vai gì, thường gặp', '3 tới 6 tháng/lần']],
  say: 'Tôi gán quyền cho vai, gán vai cho người, mặc định từ chối. Mã hỏi “có quyền hoàn tiền không” chứ không hỏi tên vai, để thêm vai khỏi sửa mã. Cần đúng tòa, đúng ca thì thêm điều kiện (ABAC) thay vì đẻ thêm vai. Đổi lại phải rà vai định kỳ, và luật càng nhiều càng khó soát.',
  deep: [
    ['Trong mã nên kiểm vai hay kiểm quyền?', 'Kiểm quyền, ví dụ “được hoàn tiền không”, rồi để bảng vai trả lời. Rải câu “nếu là quản lý” khắp nơi thì thêm một vai là phải sửa hết, sót một chỗ là hở. Và phải kiểm ở máy chủ, giấu nút trên màn hình chỉ cho gọn mắt.'],
    ['Khi nào RBAC không đủ?', 'Khi câu trả lời tùy vào món đồ hoặc lúc hỏi: tủ ở tòa nào, có đang trong ca, hoàn bao nhiêu tiền. Lúc đó xét thêm thuộc tính (ABAC) hoặc quan hệ giữa người và đồ (ReBAC). Thường giữ RBAC làm lớp thô rồi thêm vài điều kiện, vì cả rừng luật ABAC thì rất khó soát.'],
    ['Đã rút vai mà người đó vẫn làm được, vì sao?', 'Thường do vai nằm sẵn trong JWT hoặc bộ nhớ đệm, nên còn hiệu lực tới khi hết hạn. Việc nhạy cảm như hoàn tiền thì tra quyền ngay lúc làm, còn token thì cho sống ngắn. Cũng nên soát xem còn quyền gán lẻ nào nằm ngoài vai.'],
  ],
  quiz: [
    { q: 'Kế toán cần xem đơn nhưng không được hoàn tiền. Hiện chỉ vai “quản lý” xem được đơn. Nên làm gì?', a: ['Cho tạm vai quản lý, dặn đừng hoàn tiền', 'Thêm vai kế toán, chỉ có quyền xem đơn', 'Gán lẻ quyền xem đơn cho từng kế toán'], ok: 1, why: 'Vai mới vừa đúng một việc, người sau tới chỉ cần gán vai. Cho vai quản lý là thừa quyền, lời dặn không chặn được ai. Gán lẻ thì lúc họ đổi việc rất dễ quên thu.' },
    { q: 'Bạn thêm API “xuất danh sách khách” mà quên khai báo ai được gọi. Hệ thống nên xử thế nào?', a: ['Từ chối mọi người tới khi khai báo', 'Cho ai đã đăng nhập thì gọi được', 'Cho qua, ghi nhật ký để rà lại sau'], ok: 0, why: 'Quên mà đóng thì có người tới hỏi, sửa vài phút là xong. Quên mà mở thì lộ danh sách khách và không ai báo. Nhật ký chỉ cho biết khi mọi chuyện đã rồi.' },
    { q: 'Người bảo trì chỉ được mở tủ trong tòa mình trông. Có 40 tòa nhà. Cách nào gọn nhất?', a: ['Tạo 40 vai, mỗi vai ứng với một tòa', 'Một vai bảo trì, mở được cả 40 tòa', 'Một vai, kèm điều kiện đúng tòa nhà'], ok: 2, why: 'Tòa nhà là thuộc tính của người và của tủ, so hai bên là xong. 40 vai thì đổi một quyền phải sửa 40 chỗ. Mở được cả 40 tòa thì lộ một tài khoản là hở hết.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, N = 7, BINH = 0, TU = 1, VY = 6, FZ = 1.15, DX = [-1.95, .05, 2.05, 4.45], DZ = -1.42, RED = C.red;
    const JOB = [C.mint, C.mint, C.sky, C.sky, C.sky, C.purple, C.mint], sx = i => -4.75 + i * 1.32;
    k.platform(11.4, 4.7, '#f0dcc4', Y);
    // Tòa A: tường ba cửa. Tòa B: ban đêm, có trăng
    const frame = x => [G.box(1.46, 2.16, .1, .03), C.wood, x, 1.08, 0];
    k.build([[G.box(6.1, 2.75, .3, .05), C.white, .05, 1.38, -.2], [G.box(6.3, .16, .62, .04), C.orange, .05, 2.8, -.12], ...DX.slice(0, 3).map(frame), [G.box(2.05, 3.05, .7, .06), '#566a8c', 4.45, 1.53, -.4], [G.box(2.2, .14, .84, .04), C.navy, 4.45, 3.1, -.4], [G.box(1.46, 2.16, .1, .03), C.navy, 4.45, 1.08, 0],
      ...[-.6, 0, .6].map(x => [G.box(.34, .34, .03, .02), x ? '#3d4d69' : C.yellow, 4.45 + x, 2.62, -.03, { f: x ? 'soft' : 'glow' }])]).position.set(0, Y, DZ);
    const inside = k.many(G.box(1.2, 1.94, .03, .01), 4, { glow: true }), DARK = '#33433f';
    const doors = DX.map((x, i) => { const g = k.build([[G.box(1.2, 1.94, .08, .03), i < 3 ? '#e6cfa9' : '#7f93b5', .6, .97, 0], [G.box(.9, .7, .03, .02), i < 3 ? '#d9bd92' : '#6d82a6', .6, .5, .04], [G.sph(.075, 12), C.yellow, 1.04, .95, .07]], 'rdoor' + (i < 3 ? 'a' : 'b')); g.position.set(x - .6, Y + .02, DZ + .1); return g; });
    // Chấm màu trên khung cửa: vai nào được vào
    const dots = k.build([[0, C.mint, -.2], [0, C.purple, .2], [1, C.sky, -.2], [1, C.purple, .2], [2, C.purple, 0], [3, C.mint, -.2], [3, C.purple, .2]].map(([d, c, x]) => [G.cyl(.13, .13, .06, 20), c, DX[d] + x, 2.33, DZ, { rx: Math.PI / 2 }])); dots.position.y = Y;
    // Móc áo: ba áo, mỗi áo một chùm chìa
    const ring = x => [[G.torus(.13, .035), C.yellow, x, .62, .3], ...[-.5, 0, .5].map(a => [G.box(.06, .28, .04, .015), C.yellow, x + Math.sin(a) * .2, .45 - Math.cos(a) * .07, .3, { rz: a }])];
    const cloth = G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), rack = k.build([[G.cyl(.05, .05, 1.9, 10), C.woodDark, -.98, .95, 0], [G.cyl(.05, .05, 1.9, 10), C.woodDark, .98, .95, 0], [G.cyl(.05, .05, 2.05, 10), C.woodDark, 0, 1.86, 0, { rz: Math.PI / 2 }], ...[C.mint, C.sky, C.purple].flatMap((c, i) => { const x = (i - 1) * .64; return [[cloth, c, x, .78, 0, { s: 1.08 }], [G.torus(.1, .025), C.steel, x, 1.66, 0], ...ring(x)]; })]);
    const RX = -4.35, RZ = -1.15; rack.position.set(RX, Y, RZ);
    const coat = k.build([[cloth, C.mint, 0, 0, 0, { s: 1.08 }], ...ring(0).map(p => [p[0], p[1], p[2], p[3] - .3, p[4], p[5]])]); coat.visible = false;
    // Người và chìa lẻ
    const crew = k.crowd(N), P = Array.from({ length: N }, () => ({ x: 0, z: 0, y: 0 })), has = Array.from({ length: N }, () => Array(5).fill(false));
    const keys = k.many([[new THREE.TorusGeometry(.1, .036, 6, 16), C.yellow, 0, .16, 0], [G.box(.055, .28, .05, .015), C.yellow, 0, -.06, 0], [new THREE.BoxGeometry(.1, .045, .045), C.yellow, .05, -.17, 0]], N * 5);
    const spot = (i, j) => [P[i].x + (j - 2) * .235, Y + 1.42 - Math.abs(j - 2) * .07, P[i].z + .05];
    const put = i => { crew.set(i, P[i].x, P[i].z, P[i].ry || 0, P[i].s, Y + (P[i].y || 0)); for (let j = 0; j < 5; j++) has[i][j] ? keys.set(i * 5 + j, ...spot(i, j), .95) : keys.hide(i * 5 + j); };
    const walk = (i, x, z, ms) => { const p = P[i], a = p.x, b = p.z; p.ry = x > a ? 1.35 : -1.35; return k.tween(ms, t => { p.x = a + (x - a) * t; p.z = b + (z - b) * t; p.y = Math.abs(Math.sin(t * ms / 90)) * .06 * (t < 1); if (t === 1) p.ry = 0; put(i); anc[i]?.position.set(p.x, 0, p.z); }); };
    const anc = { [BINH]: k.group(), [TU]: k.group(), [VY]: k.group() };
    const panel = k.sign('', 2.5, 1.62, { bg: '#fffaf0' }); panel.position.set(2.2, 2.1, .7);

    let mode = 'key', nk = 0, left = 0, bad = 0;
    k.explain(rack, 'Móc áo', () => mode === 'key' ? 'chưa dùng. Ai cần cửa nào thì phát chìa cửa đó.' : 'ba vai, ba cái áo. Mỗi áo mang sẵn một chùm chìa.', { y: 2.3 });
    [['Mở tủ hộ', 'mở tủ kẹt giúp khách. Vai bảo trì và quản lý được vào.'], ['Xem đơn', 'xem đơn thuê của khách. Vai chăm sóc khách và quản lý.'], ['Hoàn tiền', 'trả lại tiền cho khách. Chỉ vai quản lý.'], ['Tòa B, đêm', 'tủ của tòa khác. Bình không trông tòa này, giờ cũng hết ca.']].forEach(([n, t], i) => k.explain(doors[i], n, t, { x: .6, y: i < 3 ? 2.98 : 3.3 }));
    const lT = k.explain(anc[TU], 'Tú', () => mode === 'key' ? 'giữ 5 chìa lẻ. Nghỉ việc thì phải nhớ thu đủ 5.' : 'mặc áo bảo trì. Trả áo là trả cả chùm chìa.', { y: 1.9, tone: 'yel' });
    const lB = k.explain(anc[BINH], 'Bình', 'bảo trì, trông tủ ở tòa A, làm ca ngày.', { y: 1.35 }).show(false), lV = k.label(anc[VY], 'Vy', { y: 1.9, tone: 'yel' }).show(false), deny = k.label([DX[0], 1.72, DZ + .3], 'Không có vai', { tone: 'good' }).show(false);
    const stats = () => { k.stat('keys', mode === 'key' ? nk + ' chìa' : '3 chùm', mode === 'key' ? '' : 'good'); k.stat('left', left, left ? 'bad' : ''); k.stat('bad', bad, bad ? 'bad' : ''); };
    const reset = () => {
      nk = 30; left = bad = 0; coat.visible = panel.visible = false; lB.show(false).text('Bình, trông tòa A'); lV.show(false); lT.show(true); deny.show(false);
      for (let i = 0; i < N; i++) { Object.assign(P[i], { x: sx(i), z: FZ, y: 0, ry: 0, s: i === VY ? 0 : 1 }); has[i].fill(mode === 'key' && i !== VY); put(i); crew.color(i, mode === 'key' ? C.gray : JOB[i]); anc[i]?.position.set(P[i].x, 0, FZ); }
      doors.forEach((d, i) => { d.rotation.y = 0; inside.set(i, DX[i], Y + .99, DZ + .04).color(i, DARK); }); stats();
    };
    const open = async (i, c) => { inside.color(i, c); if (c === RED) { bad++; stats(); } await k.move(doors[i], { ry: -1.8 }, 520, k.ease.out); };
    const rattle = i => k.tween(520, t => { doors[i].rotation.y = -Math.abs(Math.sin(t * 12.5)) * .07 * (t < 1); }, k.ease.lin);
    const fly = (i, a, b, ms, s = .95) => k.tween(ms, t => keys.set(i, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * .7, a[2] + (b[2] - a[2]) * t, s));
    const quit = () => k.run(async () => {
      reset();
      if (mode === 'key') {
        k.note('Tú nghỉ việc. Phải đòi lại từng chìa một.'); await k.wait(350);
        for (const j of [4, 3, 1]) { has[TU][j] = false; await fly(TU * 5 + j, spot(TU, j), [RX + .3, Y + 1.2, RZ + .4], 430); keys.hide(TU * 5 + j); nk--; stats(); }
        left = 2; stats(); k.note('Còn 2 chìa, không ai nhớ là Tú đang giữ.'); await walk(TU, -5, 2, 600); await k.wait(900);
        k.note('Một tháng sau, Tú quay lại.'); await walk(TU, DX[0] + .5, -.5, 1000); await open(0, RED); k.note('Tú vẫn mở được tủ của khách. Chỉ vì sót hai cái chìa.', 'bad'); return;
      }
      k.note('Tú nghỉ việc: trả áo, chùm chìa đi theo áo.'); await k.wait(300); crew.color(TU, '#e9e4d8'); coat.visible = true; coat.position.set(P[TU].x, Y, FZ); coat.scale.setScalar(1);
      await k.hop(coat, { x: RX - .64, y: Y + .78, z: RZ + .1 }, .9, 800); coat.visible = false; await walk(TU, -5, 2, 600); await k.wait(500);
      k.note('Một tháng sau, Tú quay lại.'); await walk(TU, DX[0] + .5, -.5, 1000); await rattle(0); deny.show(true); k.note('Không có vai thì mặc định là không mở. Khỏi phải nhớ.', 'good');
    });
    const join = () => k.run(async () => {
      reset(); P[VY].s = 1; P[VY].x = 5.3; put(VY); anc[VY].position.x = 5.3; lV.show(true); crew.color(VY, '#e9e4d8'); await walk(VY, sx(VY), FZ, 600);
      if (mode === 'key') {
        k.note('Vy vào làm bảo trì. “Cứ phát giống người bên cạnh cho nhanh.”'); await k.wait(500);
        for (let j = 0; j < 5; j++) { await fly(VY * 5 + j, spot(5, j), spot(VY, j), 330); has[VY][j] = true; put(VY); nk++; stats(); }
        k.note('Người bên cạnh là quản lý, nên Vy có luôn chìa hoàn tiền.', 'bad'); await walk(VY, DX[2] + .46, -.5, 800); await open(2, RED); return;
      }
      k.note('Vy vào làm bảo trì, chỉ cần khoác một cái áo.'); coat.visible = true; coat.position.set(RX - .64, Y + .78, RZ + .1); await k.hop(coat, { x: sx(VY), y: Y, z: FZ }, 1.6, 1000); coat.visible = false; crew.color(VY, C.mint);
      await walk(VY, DX[2] + .46, -.5, 700); await rattle(2); k.note('Có áo là đủ chìa làm việc, và không thừa chìa hoàn tiền.', 'good');
    });
    const away = () => k.run(async () => {
      reset(); lT.show(false); lB.show(true); k.note('Nửa đêm, Bình bảo trì tòa A lại sang mở tủ tòa B.'); await walk(BINH, DX[3] - .1, -.3, 1500); await k.wait(250);
      if (mode === 'key') { await open(3, RED); k.note('Chìa nào cũng mở được mọi lúc. Chìa đâu biết giờ giấc.', 'bad'); return; }
      if (mode === 'role') { k.note('Đúng áo bảo trì nên cửa mở.'); await open(3, RED); await k.wait(500); k.note('Đúng vai mà vẫn sai: không phải tòa của Bình, cũng hết ca rồi.', 'bad'); return; }
      const L = ['Vai: bảo trì', 'Tòa: trông A', 'Giờ: đã hết ca'], m = ['✓ ', '✗ ', '✗ ']; lB.text('Bình'); panel.visible = true; panel.set(L.join('\n')); await k.move(panel, { s: 1 }, 1); k.note('Cửa hỏi thêm: tòa nào, giờ nào?');
      for (let i = 0; i < 3; i++) { await k.wait(480); panel.set(L.map((s, q) => (q <= i ? m[q] : '') + s).join('\n'), i ? '#f6d5cc' : '#fffaf0'); }
      await rattle(3); k.note('Vai đúng nhưng sai tòa, sai ca. Cửa không mở.', 'good');
    });
    const setup = () => { const g = mode === 'key'; k.state(rack, g ? 'ghost' : null); dots.visible = !g; k.run(async () => reset()); lT.y = lV.y = lB.y = g ? 1.9 : 1.35; };
    setup();

    return {
      fit: { center: [0, 1.6, 0], box: [10.9, 3.7, 3.6], az: 0, pol: 1.1, tall: { box: [10.9, 3.6, 3], az: 0, pol: 1.06 } },
      stats: [['keys', 'Phải quản'], ['left', 'Chìa chưa thu'], ['bad', 'Mở trái phép']],
      controls: [
        { type: 'seg', id: 'mode', options: [['key', 'Chìa lẻ'], ['role', 'Theo vai'], ['abac', 'Thêm điều kiện']], value: 'key' },
        { type: 'btn', id: 'quit', label: 'Tú nghỉ việc', main: true },
        { type: 'btn', id: 'join', label: 'Người mới' },
        { type: 'btn', id: 'away', label: 'Sang tòa B' },
      ],
      hello: '6 người, mỗi người 5 chìa lẻ. Bấm “Tú nghỉ việc” xem.',
      on(id, v) {
        if (id === 'mode') { mode = v; setup(); k.note(v === 'key' ? 'Ai cần gì thì phát chìa đó. Cho Tú nghỉ việc xem.' : v === 'role' ? 'Chìa gắn vào áo, áo phát theo việc. Cho Tú nghỉ lại xem.' : 'Đúng áo rồi vẫn hỏi thêm tòa nào, giờ nào. Thử sang tòa B.'); }
        if (id === 'quit') quit(); if (id === 'join') join(); if (id === 'away') away();
      },
    };
  },
};
