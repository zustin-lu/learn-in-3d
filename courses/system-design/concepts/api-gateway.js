export default {
  real: 'Tòa nhà văn phòng',
  map: [['Quầy lễ tân', 'API gateway'], ['Kiểm thẻ ở cửa', 'Xác thực (JWT, API key)'], ['“Mời anh lên phòng Kho”', 'Định tuyến tới service'], ['Từng phòng ban', 'Microservice']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Tòa nhà có nhiều phòng. Ở cửa có cô lễ tân: xem thẻ, hỏi bé cần gặp ai rồi chỉ đúng phòng. Các phòng khỏi phải tự canh cửa.',
  kid: ['Cô lễ tân xem thẻ rồi thì các phòng khỏi khóa tủ ạ?',
    ['Vẫn khóa. Cô chỉ biết bé là ai, còn bé được mở tủ nào thì phòng đó mới biết.', '“Vào được nhà chưa chắc được lấy bánh!”'],
    ['Không. Gateway lo authentication, còn authorization vẫn nằm ở từng service.', '“Ô-then gì mà có hai cái ạ?” Đúng, nhưng Na thấy hai từ giống nhau. Nói về thẻ và chìa tủ đi.'],
    ['Đúng rồi. Qua được cửa chính thì muốn vào phòng nào, lấy gì cũng được hết.', '“Kẻ trộm qua cửa là lấy hết ạ?” Đó là lý do mỗi phòng vẫn phải giữ chìa của mình.']],
  gaps: [
    ['Không có cô lễ tân thì sao?', 'Khách phải tự nhớ từng phòng, và phòng nào cũng phải cử người xem thẻ.', 'Chọn “Không cổng”, bấm “Cho khách vào”.'],
    ['Cô lễ tân nghỉ ốm thì sao ạ?', 'Cả tòa nhà không ai vào được. Nên luôn có vài cô trực cùng lúc.'],
    ['Phòng Kho dọn lên tầng khác, bé có bị lạc không?', 'Không. Chỉ cô lễ tân cần biết chỗ mới.'],
  ],
  when: ['Có nhiều service, app chỉ nên biết một địa chỉ', 'Cần kiểm thẻ, giới hạn lượt, ghi log ở một chỗ', 'Muốn đổi service bên trong mà app không hay'],
  cost: ['Thêm một chặng, chậm thêm vài mili giây', 'Gateway chết là chết hết: phải chạy nhiều bản', 'Dễ bị nhồi logic nghiệp vụ, thành nút thắt mới'],
  numbers: [['Độ trễ thêm mỗi lượt', '~1–10 ms'], ['Số bản chạy tối thiểu', '2 bản']],
  say: 'Tôi đặt API gateway làm cửa vào duy nhất, lo xác thực, rate limit, log và định tuyến. Các service bên trong lo nghiệp vụ và quyền trên dữ liệu của mình, còn gateway chạy nhiều bản sau load balancer.',
  deep: [
    ['Khác gì load balancer?', 'Load balancer L7 cũng chọn máy theo đường dẫn được. Gateway lo thêm việc của API: kiểm thẻ, đếm lượt theo khách, gộp lời gọi, quản lý phiên bản.'],
    ['Có gateway rồi service có cần kiểm quyền?', 'Có. Gateway xác định bạn là ai, service vẫn phải kiểm bạn được làm gì với dữ liệu đó. Đừng tin mạng nội bộ.'],
    ['BFF là gì?', 'Backend for frontend: mỗi loại client (mobile, web) có một gateway riêng, gộp nhiều lời gọi thành một cho hợp màn hình đó.'],
  ],
  quiz: [
    { q: 'Việc nào KHÔNG nên đặt ở API gateway?', a: ['Kiểm tra token đăng nhập', 'Tính giá sau khuyến mãi', 'Giới hạn số lượt gọi'], ok: 1, why: 'Tính giá là nghiệp vụ, thuộc về service. Gateway chỉ lo việc chung cho mọi request.' },
    { q: 'Hệ thống có đúng một gateway. Rủi ro lớn nhất?', a: ['Gateway hỏng thì không ai vào được', 'Service phải tự đổi địa chỉ IP', 'Database phải tạo thêm nhiều index'], ok: 0, why: 'Một cửa vào duy nhất cũng là một điểm chết duy nhất. Chạy nhiều bản và có health check.' },
    { q: 'Tách service Kho thành hai service mới. App mobile phải sửa gì?', a: ['Cập nhật cả hai địa chỉ mới', 'Tự gọi rồi gộp hai kết quả', 'Không sửa, gateway lo phần đó'], ok: 2, why: 'App chỉ biết địa chỉ gateway. Đổi luật định tuyến ở gateway là đủ, app cũ vẫn chạy.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, ROOMS = [['Đơn hàng', C.yellow], ['Kho', C.orange], ['Tài khoản', C.purple]], X = [-3.6, 0, 3.6];
    k.platform(11.2, 6.6, '#ffeccb', Y);
    const rooms = ROOMS.map(([n, c], i) => {
      const r = k.build([[G.box(2.7, .1, 1.7, .04), c, 0, .05, 0], [G.box(2.7, 1.8, .12, .04), C.white, 0, .95, -.8], [G.box(.12, 1.8, 1.7, .04), C.white, -1.3, .95, 0], [G.box(.12, 1.8, 1.7, .04), C.white, 1.3, .95, 0], [G.box(2.9, .14, .5, .05), c, 0, 1.9, -.62],
        [G.box(1.1, .5, .5, .05), C.wood, -.35, .35, -.35], [G.box(.42, .3, .05, .02), C.dark, -.35, .78, -.4], [G.box(.36, .24, .02, .01), C.sky, -.35, .78, -.36, { f: 'glow' }], [G.box(.4, .9, .35, .03), C.steel, .9, .55, -.5]]);
      r.position.set(X[i], Y, -2);
      const s = k.sign(n, 1.9, .46, { bg: C.navy, fg: '#fff' }); r.add(s); s.position.set(0, 2.2, -.4);
      k.tap(r, () => k.note(`${n}: một service riêng, có database riêng.`));
      return r;
    });
    const guards = X.map((x, i) => { const g = k.person(C.navy, { hat: 'cap', hatColor: C.red }); g.position.set(x + .95, Y, -.95); if (i === 1) g.rotation.z = .16; return g; });
    const zz = k.label(guards[1], 'Quên kiểm thẻ', { y: 1.75, tone: 'hot' });
    // Cổng: vòm, quầy lễ tân, thanh chắn
    const gate = k.build([[G.box(.24, 1.9, .3, .06), C.blue, -1.05, .95, 0], [G.box(.24, 1.9, .3, .06), C.blue, .55, .95, 0], [G.box(2.1, .5, .36, .08), C.blue, -.25, 2.05, 0], [G.box(1.3, .75, .6, .07), C.white, 1.45, .38, .1], [G.box(1.45, .08, .72, .03), C.wood, 1.45, .79, .1], [G.box(.3, .22, .05, .02), C.dark, 1.75, .96, .1], [G.sph(.05, 8), C.mint, -1.05, 1.5, .17, { f: 'glow' }],
      [G.box(3.6, .5, .1, .04), C.steel, -3.1, .3, 0, { f: 'metal' }], [G.box(2.9, .5, .1, .04), C.steel, 3.7, .3, 0, { f: 'metal' }]]);
    gate.position.set(0, Y, .55);
    const gs = k.sign('Cổng vào', 1.5, .36, { bg: 'none', fg: '#fff' }); gate.add(gs); gs.position.set(-.25, 2.05, .2);
    const arm = k.build([[G.box(1.5, .1, .08, .03), C.white, .72, 0, 0], [G.box(.3, .11, .09, .03), C.red, .45, 0, 0], [G.box(.3, .11, .09, .03), C.red, 1.05, 0, 0]]); gate.add(arm); arm.position.set(-1, .85, .12);
    const rec = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); rec.position.set(1.45, Y + .12, .2);

    let mode = 'no', chk = 0, leak = 0, inside = 0;
    const N = 5, ppl = k.crowd(N), HX = [-2.6, -1.3, 0, 1.3, 2.7], HZ = 2.7, BAD = 4, goal = [[0, 1], [1, 2], [2, 0], [0, 2], [1]];
    const gl = k.explain(gate, 'Lễ tân', () => mode === 'no' ? 'chưa có, nên mỗi phòng phải tự gác lấy.' : 'kiểm thẻ một lần, đếm lượt rồi chỉ đúng phòng.', { y: 1.75, x: 1.45 });
    const at = ppl.at, badL = k.label([0, 0, 0], 'Không có thẻ', { tone: 'hot' });
    const walk = (i, x, z, sp = 3) => { const a = at[i], x0 = a[0], z0 = a[2], d = Math.hypot(x - x0, z - z0), ry = Math.atan2(x - x0, z - z0); return k.tween(Math.max(80, d / sp * 1000), t => { ppl.set(i, x0 + (x - x0) * t, z0 + (z - z0) * t, ry, 1, Y + Math.abs(Math.sin(t * d * 4)) * .05); if (i === BAD) { badL.target[0] = at[i][0]; badL.target[2] = at[i][2]; } }, k.ease.lin); };
    badL.target[1] = Y + 1.6;
    const stats = () => { k.stat('chk', chk); k.stat('leak', leak, leak ? 'bad' : 'good'); k.stat('addr', mode === 'no' ? 3 : 1, mode === 'no' ? 'bad' : 'good'); };
    const reset = () => { gl.show(true); chk = leak = 0; zz.show(mode === 'no'); for (let i = 0; i < N; i++) { ppl.set(i, HX[i], HZ, Math.PI, 1, Y); ppl.color(i, i === BAD ? C.steel : [C.yellow, C.pink, C.mint, C.sky][i]); } badL.target[0] = HX[BAD]; badL.target[2] = HZ; badL.text('Không có thẻ').show(true); arm.rotation.z = 0; rooms.forEach(r => k.state(r, null)); stats(); };
    const guest = async (i, delay) => {
      await k.wait(delay);
      if (mode === 'gw') {
        if (i === BAD) gl.show(false); await walk(i, -.25, 1.25); chk++; stats(); await k.wait(260);
        if (i === BAD) { badL.text('Mời về'); k.puff([-.25, 1.4, 1.1], { color: C.red, n: 10 }); k.note('Không có thẻ thì dừng ngay ở cổng, không phòng nào bị làm phiền.', 'good'); await walk(i, 4.4, 2.8); gl.show(true); return; }
        k.move(arm, { rz: 1.35 }, 200); await walk(i, -.25, -.1); k.move(arm, { rz: 0 }, 250);
      }
      for (const [n, r] of goal[i].entries()) {
        await walk(i, X[r] + (n ? .5 : -.2), -.75);
        if (mode === 'no') { if (i === BAD) { leak++; stats(); k.state(rooms[r], 'hot'); zz.show(false); badL.text('Lọt vào Kho'); k.note('Bảo vệ phòng Kho quên kiểm thẻ: kẻ lạ vào được.', 'bad'); } else { chk++; stats(); k.puff(guards[r], { color: C.yellow, n: 4, up: 2 }); await k.wait(380); } }
        await walk(i, X[r] + .15 + n * .4, -1.65); await k.wait(300);
        if (i === BAD) return; await walk(i, X[r] + (n ? .5 : -.2), -.75);
      }
      const x = X[goal[i].at(-1)] - .6 + i * .25; await walk(i, x, -.4); inside++;
    };
    const go = () => k.run(async () => {
      reset(); inside = 0; k.note(mode === 'no' ? 'Mỗi khách ghé hai phòng, phòng nào cũng hỏi thẻ lại từ đầu.' : 'Kiểm thẻ một lần ở cổng, sau đó đi thẳng tới phòng cần.');
      await Promise.all([0, 1, 2, 3, 4].map(i => guest(i, i * (mode === 'gw' ? 750 : 320))));
      await k.wait(700);
      k.note(mode === 'no' ? `${chk} lần kiểm thẻ cho 4 khách, vẫn lọt một người. App phải nhớ 3 địa chỉ.` : `${chk} lần kiểm thẻ, không ai lọt. App chỉ nhớ một địa chỉ.`, mode === 'no' ? 'bad' : 'good');
    });
    const setMode = m => { mode = m; const g = m === 'no' ? 'ghost' : null; k.state(gate, g); k.state(arm, g); rec.visible = gs.visible = m === 'gw'; guards.forEach(p => { p.visible = m === 'no'; }); zz.show(m === 'no'); gl.y = m === 'no' ? .75 : 1.75; gl.text(m === 'no' ? 'Chưa có lễ tân' : 'Lễ tân'); k.run(async () => reset()); };
    setMode('no');

    return {
      fit: { center: [0, 1, 0], box: [10.6, 2.6, 6.2], az: .22, pol: .98, tall: { box: [10.8, 2.6, 5.2], az: .1, pol: .88 } },
      stats: [['chk', 'Lần kiểm thẻ'], ['leak', 'Kẻ lạ lọt'], ['addr', 'App nhớ địa chỉ']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Không cổng'], ['gw', 'Có gateway']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Cho khách vào', main: true },
      ],
      hello: 'Bấm “Cho khách vào” và để ý người áo xám.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'gw' ? 'Một cổng kiểm thẻ cho tất cả. Cho khách vào lại xem.' : 'Mỗi cửa tự kiểm. Để ý người áo xám.'); } if (id === 'go') go(); },
      tick(dt, t) { guards[1].rotation.z = .14 + Math.sin(t * 1.6) * .05; },
    };
  },
};
