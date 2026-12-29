export default {
  real: 'Tòa nhà Tủ Nhỏ',
  map: [['Cổng ngoài chắc, trong nhà cửa mở toang', 'Chỉ tin vào mạng nội bộ (perimeter)'], ['Ở mỗi cửa, hai bên xem thẻ của nhau', 'mTLS: hai phía đưa chứng chỉ'], ['Thẻ In tem chỉ mở được cửa Đơn thuê', 'Quyền tối thiểu cho từng dịch vụ'], ['Chiếm một phòng thì đi được tới đâu', 'Phạm vi thiệt hại (blast radius)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Nhà có cổng to nhưng bên trong phòng nào cũng mở. Kẻ trộm lọt vào một phòng là đi khắp nhà. Nên phòng nào cũng đóng cửa, hỏi thẻ, và thẻ chỉ mở đúng mấy cửa nó cần.',
  kid: ['Người trong nhà cả mà, sao còn hỏi thẻ ạ?',
    ['Vì lỡ kẻ trộm giả làm một người trong nhà, nó cũng chỉ vào được vài phòng có phép.', '“À, lọt vào rồi mà vẫn bị kẹt lại!”'],
    ['Vì zero trust bắt mọi request nội bộ phải qua mTLS và authorization ở từng nơi.', '“Di-rô gì ạ?” Đúng, nhưng Na chưa hình dung ra. Kể chuyện kẻ trộm đứng giữa nhà đi.'],
    ['Vì hỏi thẻ rồi thì kẻ trộm không bao giờ lọt vào nhà được nữa, khỏi phải lo gì.', '“Vậy bỏ cổng ngoài luôn được không ạ?” Không. Vẫn có ngày trộm lọt vào một phòng. Hỏi thẻ ở từng cửa là để nó không đi tiếp được.']],
  gaps: [
    ['Kẻ trộm lấy luôn thẻ của phòng đó thì sao ạ?', 'Nó mở được đúng mấy cửa phòng đó hay qua. Gõ cửa khác thì không ai mở, mà còn bị báo ngay.', 'Chọn “Thẻ + quyền”, bấm “Chiếm phòng”.'],
    ['Ai cũng có thẻ thì cửa nào cũng mở chứ ạ?', 'Thẻ chỉ nói mình là ai. Cửa còn phải dò xem tên đó có trong danh sách được vào không.', 'Chiếm phòng ở “Thẻ hai chiều”, rồi thử lại ở “Thẻ + quyền”.'],
    ['Thẻ hết hạn giữa đêm thì sao ạ?', 'Thì đúng người cửa vẫn đóng, cả nhà đứng chờ. Nên để máy tự thay thẻ, đừng trông vào trí nhớ.', 'Chọn “Thẻ + quyền”, bấm “Thẻ hết hạn”.'],
  ],
  when: ['Nhiều dịch vụ gọi nhau, nhiều đội cùng đưa bản mới lên', 'Dữ liệu quý nằm chung mạng với những phần ít ai để ý', 'Nhân viên làm từ xa: xét người và máy, không xét đang ở mạng nào'],
  cost: ['Phải có nơi cấp, tự thay và thu hồi chứng chỉ cho từng dịch vụ', 'Luật “ai gọi được ai” phải có người giữ, thiếu một dòng là dịch vụ mới bị chặn', 'Dùng sidecar là thêm một chốt cạnh mỗi dịch vụ: tốn RAM, thêm trễ, dò lỗi khó hơn'],
  numbers: [['Tài liệu tham chiếu', 'NIST SP 800-207'], ['Chứng chỉ dịch vụ, mặc định ở Istio', '24 giờ'], ['12 dịch vụ, số chiều gọi phải xét', '12 × 11 = 132']],
  say: 'Zero trust là không tin ai chỉ vì họ đứng trong mạng nội bộ. Mỗi lần dịch vụ gọi nhau, tôi kiểm danh tính bằng mTLS rồi kiểm quyền, mặc định là chặn. Một dịch vụ bị chiếm thì chỉ chạm được vài nơi nó cần. Đổi lại phải tự động cấp, thay chứng chỉ và có người giữ bộ luật.',
  deep: [
    ['Bật mTLS khắp nơi là xong zero trust chưa?', 'Chưa. mTLS chỉ chứng minh dịch vụ nào đang gọi và mã hóa đường đi. Dịch vụ bị chiếm vẫn cầm chứng chỉ thật, nên phải có luật ai gọi được việc nào. Hay sót ở Istio: mTLS mặc định là PERMISSIVE, vẫn nhận cả kết nối trần, và chưa viết luật nào thì ai gọi cũng được.'],
    ['Đơn thuê gọi Thanh toán thay cho An. Thanh toán nên tin vào gì?', 'Cả hai danh tính: dịch vụ (mTLS) và khách (token có aud là Thanh toán, thường đổi qua RFC 8693). Chỉ tin dịch vụ thì ai lừa được Đơn thuê là làm được mọi việc thay mọi khách, tức lỗi confused deputy.'],
    ['Hệ thống đang chạy thì đưa zero trust vào thế nào?', 'Đừng bật chặn một lần. Ghi lại ai đang gọi ai, viết luật từ đó, cho chạy ở chế độ chỉ ghi nhận, rồi chặn dần từng dịch vụ, bắt đầu từ nơi giữ dữ liệu quý nhất. Cổng ngoài vẫn giữ, đây là thêm lớp bên trong.'],
  ],
  quiz: [
    { q: 'Dịch vụ nào cũng bật mTLS, chứng chỉ do cùng một nơi cấp. In tem bị chiếm. Nó gọi được Thanh toán không?', a: ['Không, vì đường đi nội bộ đã mã hóa', 'Được, nếu Thanh toán không kiểm quyền', 'Không, vì chứng chỉ sẽ tự bị thu hồi'], ok: 1, why: 'In tem vẫn cầm chứng chỉ thật nên bắt tay thành công. Mã hóa chỉ chống người nghe lén. Thu hồi thì phải có người phát hiện trước đã. Cần luật “In tem không được gọi Thanh toán”.' },
    { q: 'Vào được VPN công ty là mở được trang quản trị, không hỏi gì thêm. Nên sửa gì trước?', a: ['Đăng nhập và kiểm quyền ngay ở trang đó', 'Đổi sang loại VPN có mã hóa mạnh hơn', 'Chỉ mở VPN trong giờ làm việc hằng ngày'], ok: 0, why: 'VPN chỉ cho biết máy đang ở trong mạng. Một laptop nhiễm mã độc là vào thẳng. Mã hóa mạnh hơn hay giới hạn giờ đều không trả lời được “ai đang bấm, có được bấm không”.' },
    { q: '3 giờ sáng, mọi lệnh gọi sang Thanh toán hỏng cùng lúc. Không ai đưa bản mới lên, sổ thay đổi cũng trống. Nghi gì đầu tiên?', a: ['Kẻ xấu đang dò mật khẩu của khách', 'Có người vừa xóa bớt luật phân quyền', 'Chứng chỉ của Thanh toán đã hết hạn'], ok: 2, why: 'Hỏng đồng loạt đúng một thời điểm mà không ai đổi gì thường là chứng chỉ hết hạn. Dò mật khẩu đánh vào chỗ đăng nhập. Xóa luật là một thay đổi, sổ ghi sẽ thấy. Phòng bằng cách tự thay sớm và báo trước hạn.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, AZ = .2, W = .55, D = .75;
    const NAME = ['In tem', 'Đơn thuê', 'Hồ sơ khách', 'Gửi tin', 'Thanh toán', 'Mở tủ'].map(n => n.replace(' ', '\u00a0')), X = [-2, 1, 4, -2, 1, 4], S = i => i < 3 ? -1 : 1;
    const WHAT = ['in nhãn dán lên gói đồ. Phòng nhỏ, ít ai để ý.', 'giữ sổ ai thuê tủ nào. Nhiều phòng cần tới nó.', 'tên và số điện thoại mọi khách. Kẻ trộm thèm nhất.', 'nhắn mã mở tủ cho khách.', 'thu tiền thuê tủ.', 'ra lệnh cho ổ khóa của tủ bật mở.'];
    const CAN = [[1], [3, 4, 5], [], [2], [1], [1]], RULES = CAN.flat().length; // phòng nào được gọi phòng nào
    const FLOOR = '#f1e3c4', TAKEN = C.red, TOUCH = C.yellow;
    k.platform(11.4, 6.5, '#dfe6d6', Y);
    // Nhà cắt nóc: tường ngoài dày, vách trong thấp, khung cửa ở giữa mỗi phòng
    const wall = [[G.box(9.3, 1.25, .26), C.navy, 1, Y + .62, -2.98], [G.box(.26, 1.25, 2.2), C.navy, -3.62, Y + .62, -1.9], [G.box(.26, .8, 2.2), C.navy, -3.62, Y + .4, 1.9], [G.box(.26, .5, 6.2), C.navy, 5.62, Y + .25, 0], [G.box(9.3, .3, .26), C.navy, 1, Y + .15, 2.98], [G.box(9, .03, 1.44, .01), '#e2d3b0', 1, Y + .02, 0]];
    for (const s of [-1, 1]) {
      for (const x of [-.5, 2.5]) wall.push([G.box(.12, W, 2.15, .03), C.white, x, Y + W / 2, s * 1.85]);
      for (const x of [-2, 1, 4]) wall.push([G.box(1, W, .12, .03), C.white, x - 1, Y + W / 2, s * D], [G.box(1, W, .12, .03), C.white, x + 1, Y + W / 2, s * D], [G.box(.1, 1.12, .16, .03), C.wood, x - .5, Y + .56, s * D], [G.box(.1, 1.12, .16, .03), C.wood, x + .5, Y + .56, s * D], [G.box(1.1, .1, .16, .03), C.wood, x, Y + 1.14, s * D]);
    }
    k.build(wall);
    const floor = k.many(G.box(2.9, .05, 2.1, .02), 6, { shadow: false }); for (let i = 0; i < 6; i++) floor.set(i, X[i], Y + .02, S(i) * 1.85);
    // Đồ nghề từng phòng
    const P = [[G.box(.95, .5, .6, .06), C.dark, -1.5, .3, -2.3], [G.cyl(.2, .2, .5), C.white, -1.5, .68, -2.38, { rz: Math.PI / 2 }], [G.box(.5, .02, .6, .01), '#ffffff', -1.5, .42, -1.8, { rx: .5 }], [G.box(.3, .03, .2, .01), C.dark, -1.5, .4, -1.72, { rx: .5 }],
      [G.box(1.1, .45, .55, .04), C.wood, 1.45, .25, -2.25], [G.box(.42, .16, .34, .01), '#ffffff', 1.25, .55, -2.25], [G.box(.34, .06, .28, .01), C.mint, 1.75, .5, -2.2], [G.box(.42, .16, .34, .01), C.sky, 1.27, .7, -2.25, { ry: .3 }],
      [G.box(1.5, 1.1, .4, .03), C.woodDark, 4.4, .56, -2.6],
      [G.box(.8, .6, .55, .08), C.blue, -1.45, .32, 2.1], [G.box(.5, .32, .05, .01), '#ffffff', -1.45, .72, 2.12, { rx: -.5 }], [G.cone(.18, .02, 3), C.orange, -1.45, .77, 2.14, { rx: 1.07, ry: Math.PI }],
      [G.box(.9, .4, .6, .05), C.white, 1.5, .22, 2.1], [G.box(.55, .3, .3, .04), C.dark, 1.35, .55, 2.05, { rx: -.2 }], [G.cyl(.13, .13, .24), C.yellow, 1.8, .55, 2.15],
      [G.box(1.4, .85, .45, .04), C.steel, 4.4, .44, 2.05]];
    for (let i = 0; i < 9; i++) P.push([G.box(.12, .26, .3, .01), [C.sky, C.pink, C.yellow, C.mint, C.white][i * 3 % 5], 3.82 + i * .145, i % 2 ? .78 : .76, -2.5], [G.box(.12, .26, .3, .01), [C.mint, C.orange, C.white, C.sky, C.pink][i * 2 % 5], 3.82 + i * .145, .32, -2.5]);
    for (let i = 0; i < 8; i++) P.push([G.box(.29, .34, .04, .02), [C.mint, C.sky, C.white, C.orange][(i * 3 + (i >> 2)) % 4], 3.9 + (i % 4) * .33, .25 + (i >> 2) * .38, 2.29], [G.sph(.03, 6), C.dark, 4 + (i % 4) * .33, .25 + (i >> 2) * .38, 2.32]);
    k.build(P).position.y = Y;
    const staff = k.crowd(6), seat = i => [X[i] - 1.02, S(i) * 2.05];
    // Cửa trong, đèn đầu đọc thẻ, cổng ngoài
    const doors = k.many([[G.box(.88, 1.02, .08, .03), C.sky, .44, .53, 0], [G.sph(.05, 8), C.navy, .76, .52, .06], [G.sph(.05, 8), C.navy, .76, .52, -.06]], 6), ang = [0, 0, 0, 0, 0, 0];
    const lamp = k.many(G.box(.2, .26, .1, .03), 6, { glow: true });
    const setDoor = (i, a) => { ang[i] = a; doors.set(i, X[i] - .44, Y, S(i) * D, 1, a); }, OPEN = i => -S(i) * 1.72;
    const swing = (i, to, ms = 240) => { const a = ang[i]; return k.tween(ms, t => setDoor(i, a + (to - a) * t)); };
    const gate = k.build([[G.box(.5, 1.6, .46, .06), C.steel, 0, .8, -1.02], [G.box(.5, 1.6, .46, .06), C.steel, 0, .8, 1.02], [G.box(.62, .36, 2.6, .08), C.dark, 0, 1.7, 0], [G.box(.04, .12, 1.7, .02), C.yellow, -.32, 1.7, 0, { f: 'glow' }]]); gate.position.set(-3.65, Y, 0);
    const leaf = k.build([[G.box(.24, 1.5, 1.62, .05), '#6d7f7a', 0, .75, 0], [G.box(.3, .14, 1.62, .03), C.dark, 0, .3, 0], [G.box(.3, .14, 1.62, .03), C.dark, 0, 1.2, 0], [G.torus(.26, .05), C.yellow, -.17, .75, 0, { ry: Math.PI / 2 }], [G.box(.06, .05, .5, .01), C.yellow, -.17, .75, 0]]); leaf.position.set(-3.65, Y, 0);
    const guard = k.person(C.blue, { hat: 'cap', hatColor: C.navy }); guard.position.set(-4.35, Y, 1.35); guard.rotation.y = -1; guard.scale.setScalar(1.05);
    // Kẻ trộm, gói hàng nó nấp, và hai tấm thẻ giơ lên ở mỗi cửa
    const thief = k.build([[G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), '#3c3a44', 0, 0, 0], [G.sph(.21), '#ffd2ab', 0, .87, 0], [G.dome(.23), C.red, 0, .92, -.01, { rx: -.12 }], [G.sph(.07, 8), C.red, 0, 1.16, 0], [G.box(.36, .11, .2, .04), '#26252c', 0, .87, .11], [G.sph(.03, 8), '#ffffff', -.08, .88, .21], [G.sph(.03, 8), '#ffffff', .08, .88, .21]]); thief.scale.setScalar(1.12);
    const crate = k.crate(C.wood, .72), card = c => { const g = k.build([[G.box(.78, .52, .05, .04), '#ffffff', 0, 0, 0], [G.box(.78, .15, .06, .02), c, 0, .185, 0], [G.box(.2, .25, .06, .02), C.dark, -.21, -.07, 0], [G.box(.3, .05, .06, .01), C.steel, .14, -.01, 0], [G.box(.3, .05, .06, .01), C.steel, .14, -.13, 0]]); g.rotation.set(-.5, AZ, 0); g.visible = false; return g; };
    const mine = card(C.yellow), theirs = card(C.mint), old = card(C.steel);

    let mode = 'open', sel = 0, hit = 0;
    const lb = NAME.map((n, i) => k.explain([X[i], i < 3 ? 1.3 : .1, i < 3 ? -2.98 : 3.15], n, () => mode === 'right' ? `thẻ mở được ${CAN[i].map(j => NAME[j]).join(', ') || 'đúng phòng mình, không cửa nào khác'}.` : WHAT[i], { y: 0 }));
    k.explain(gate, 'Cổng ngoài', () => mode === 'open' ? 'rất chắc, nhưng là chốt duy nhất. Qua được là đi khắp nhà.' : 'vẫn giữ. Chỉ là không còn là chốt duy nhất.', { y: 2.05 });
    const tl = k.explain(thief, 'Kẻ trộm', () => mode === 'open' ? 'đứng trong nhà là được tin, không ai hỏi gì.' : 'cầm thẻ thật của phòng bị chiếm, không phải thẻ giả.', { y: 1.45, tone: 'hot' });
    k.explain(guard, 'Bảo vệ', 'chỉ soát ở cổng ngoài, không thấy chuyện trong nhà.', { y: 1.5 }).show(false);
    const stats = () => { k.stat('hit', hit + '/5', hit > 3 ? 'bad' : ''); k.stat('card', mode === 'open' ? 0 : 6); k.stat('rule', mode === 'right' ? RULES : 0); };
    const show = (o, on) => { o.visible = on; if (o === thief) tl.show(on); };
    const reset = () => {
      hit = 0;
      for (let i = 0; i < 6; i++) { floor.color(i, FLOOR); staff.set(i, ...seat(i), S(i) < 0 ? .35 : 2.6, .92, Y + .03); staff.color(i, [C.pink, C.mint, C.purple, C.sky, C.yellow, C.orange][i]); setDoor(i, mode === 'open' ? OPEN(i) : 0); lamp.set(i, X[i] + .7, Y + .72, S(i) * D + .1, mode === 'open' ? 0 : 1).color(i, C.yellow); lb[i].cls(i === sel ? 'yel' : ''); }
      leaf.position.y = Y; crate.visible = mine.visible = theirs.visible = old.visible = false; show(thief, false); stats();
    };
    const v = new THREE.Vector3();
    const walk = (o, pts, ms) => { const p = k.path(pts.filter((a, i) => !i || Math.hypot(a[0] - pts[i - 1][0], a[1] - pts[i - 1][1]) > .05).map(a => [a[0], Y + .05, a[1]])); return k.tween(ms, t => { p.at(t, v); const dx = v.x - o.position.x, dz = v.z - o.position.z; if (o !== crate && dx * dx + dz * dz > 1e-5) o.rotation.y = Math.atan2(dx, dz); o.position.copy(v); }, k.ease.lin); };
    const take = (i, c = TAKEN) => { floor.color(i, c); lb[i].cls(c === TAKEN ? 'hot' : 'yel'); if (c === TAKEN) staff.color(i, C.red); k.puff([X[i], .5, S(i) * 1.6], { color: c, n: 9 }); };
    // Hai bên cùng giơ thẻ trước cửa i
    const check = async (i, a = mine) => { a.visible = theirs.visible = true; await k.tween(260, t => { a.position.set(X[i] - .44, Y + 1 + t * .75, S(i) * D + .2); theirs.position.set(X[i] + .44, Y + 1 + t * .75, S(i) * D + .2); a.scale.setScalar(t * 1.05 + .01); theirs.scale.setScalar(t * 1.05 + .01); }, k.ease.back); await k.wait(130); };
    const lower = () => { mine.visible = theirs.visible = old.visible = false; };
    const attack = () => k.run(async () => {
      const me = NAME[sel], home = [X[sel], S(sel) * 1.45];
      reset(); thief.position.set(-5.5, Y, 0); show(thief, true);
      k.note('Kẻ trộm đẩy cổng ngoài. Cổng rất chắc, không vào được.');
      await walk(thief, [[-5.5, .1], [-4.6, .1]], 420); k.puff([-4, 1, 0], { color: [C.yellow, C.white], n: 9 }); await k.shake(leaf, 420, .05); await k.wait(150);
      k.note(`Nó nấp vào gói hàng gửi cho ${me}. Đủ giấy tờ nên cổng cho qua.`);
      show(thief, false); crate.position.set(-4.7, Y, 0); crate.visible = true; k.puff([-4.7, .8, 0], { color: C.wood, n: 8 });
      await k.move(leaf, { y: Y + 1.45 }, 260); if (mode !== 'open') swing(sel, OPEN(sel));
      await walk(crate, [[-4.7, 0], [X[sel] - .4, 0], home], 850); k.move(leaf, { y: Y }, 300);
      thief.position.set(...[home[0], Y, home[1]]); show(thief, true); crate.position.set(X[sel] + .9, Y + .04, S(sel) * 1.25); take(sel); await k.wait(380);
      k.note(mode === 'open' ? 'Trong nhà cửa nào cũng mở toang. Không ai hỏi nó là ai.' : mode === 'card' ? `Cửa nào cũng xem thẻ. Nhưng nó đang cầm thẻ thật của ${me}.` : `Cửa xem thẻ, rồi dò tiếp: ${me} có được vào đây không?`);
      let at = [X[sel], 0], in0 = true;
      for (const j of [0, 1, 2, 3, 4, 5].filter(j => j !== sel).sort((a, b) => Math.abs(X[a] - X[sel]) - Math.abs(X[b] - X[sel]) || X[a] - X[b])) {
        const z = S(j), from = [thief.position.x, thief.position.z], hop = [from, ...(in0 ? [at] : []), [X[j], 0]];
        if (mode === 'open') await walk(thief, [...hop, [X[j], z * 1.4]], 760);
        else {
          await walk(thief, [...hop, [X[j], z * .22]], 400); await check(j);
          const ok = mode === 'card' || CAN[sel].includes(j); lamp.color(j, ok ? C.mint : C.red);
          if (!ok) { k.puff([X[j], 1, z * D], { color: C.red, n: 5, up: .8 }); lb[j].cls('good'); await k.wait(200); lower(); in0 = false; continue; }
          await swing(j, OPEN(j), 160); lower(); await walk(thief, [[X[j], z * .22], [X[j], z * 1.4]], 160);
        }
        hit++; take(j, mode === 'right' ? TOUCH : TAKEN); stats(); at = [X[j], 0]; in0 = true; await k.wait(90);
      }
      if (mode === 'open') k.note('Mất cả 5 phòng còn lại. Cổng ngoài chắc mấy cũng không giúp được nữa.', 'bad');
      else if (mode === 'card') k.note('Vẫn mất hết. Thẻ cho biết ai đang gọi, chưa cho biết người đó được làm gì.', 'bad');
      else if (hit > 1) k.note(`${me} cần gọi ${hit} phòng nên lan tới ${hit}, mỗi nơi một việc. Phòng này phải giữ kỹ hơn.`);
      else if (hit) k.note(`Chỉ chạm tới ${NAME[CAN[sel][0]]}, làm được đúng một việc. Bốn cửa kia đóng và báo động.`, 'good');
      else k.note('Không lan đi đâu. Nhưng hồ sơ trong phòng này đã lộ, thẻ không cứu được.');
    });
    const expire = () => k.run(async () => {
      reset(); if (mode === 'open') return k.note('Chưa dùng thẻ nên không có gì hết hạn. Đổi lại ai vào phòng nào cũng được.');
      const go = (z0, z1, ms) => k.tween(ms, t => staff.set(1, 1, z0 + (z1 - z0) * t, 0, .92, Y + .03));
      k.note('Có khách trả tiền. Đơn thuê sang gọi Thanh toán như mọi ngày.'); await swing(1, OPEN(1)); await go(-1.8, .1, 700);
      await check(4, old); lamp.color(4, C.red); floor.color(4, '#a9aca4'); lb[4].cls('hot'); lb[4].text('Cửa không mở'); k.puff([1, 1, D], { color: C.steel, n: 8 });
      k.note('Thẻ hết hạn đêm qua. Đúng người mà cửa vẫn đóng, khách không trả tiền được.', 'bad'); await k.wait(2300); lower();
      k.note('Có máy tự thay thẻ trước hạn thì không ai phải nhớ.', 'good'); await check(4); lamp.color(4, C.mint); lb[4].cls('good'); lb[4].text(NAME[4]); floor.color(4, FLOOR); k.puff(mine.position, { color: C.mint, n: 10 });
      await swing(4, OPEN(4)); lower(); await go(.1, 1.3, 420);
    });
    const clear = () => { lb[4].text(NAME[4]); }, start = f => { clear(); f(); };
    k.run(async () => reset());

    return {
      fit: { center: [0, .55, .05], box: [11.2, 1.7, 6.2], az: AZ, pol: .74, phone: { center: [0, .55, .35], box: [11, 1.5, 6.4], az: .1, pol: .58 }, tall: { box: [11.2, 1.5, 6], az: .1, pol: .54 } },
      stats: [['hit', 'Phòng lan tới'], ['card', 'Thẻ phải thay'], ['rule', 'Luật phải giữ']],
      controls: [
        { type: 'seg', id: 'mode', options: [['open', 'Chỉ cổng ngoài'], ['card', 'Thẻ hai chiều'], ['right', 'Thẻ + quyền']], value: 'open' },
        { type: 'btn', id: 'go', label: 'Chiếm phòng', main: true },
        { type: 'btn', id: 'sel', label: 'Đổi phòng' },
        { type: 'btn', id: 'old', label: 'Thẻ hết hạn' },
      ],
      hello: 'Cổng ngoài rất chắc. Bấm “Chiếm phòng” xem lọt được một phòng thì sao.',
      on(id, x) {
        if (id === 'go') return start(attack); if (id === 'old') return start(expire);
        if (id === 'mode') mode = x; else sel = (sel + 1) % 6;
        start(() => k.run(async () => reset()));
        k.note(id === 'sel' ? `Lần này kẻ trộm sẽ lọt vào phòng ${NAME[sel]}.` : mode === 'open' ? 'Chỉ có một chốt ở cổng. Bên trong ai cũng tin nhau.' : mode === 'card' ? 'Phòng nào cũng có thẻ. Gọi nhau thì hai bên cùng xem thẻ.' : 'Xem thẻ xong còn dò danh sách: thẻ này được mở cửa nào.');
      },
      tick(dt, t) { thief.children[0].position.y = Math.abs(Math.sin(t * 7)) * .05; guard.children[0].position.y = Math.abs(Math.sin(t * 2)) * .02; },
    };
  },
};
