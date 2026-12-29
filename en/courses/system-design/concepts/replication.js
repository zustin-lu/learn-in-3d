// Sổ chính (primary) và các bản photo (replica) cho khách đọc.
export default {
  real: 'Sổ tra điểm thi',
  map: [['Cuốn sổ chính', 'Primary (nhận ghi)'], ['Các bản photo', 'Read replica (chỉ đọc)'], ['Chờ photo xong', 'Replication lag'], ['Đọc phải bản cũ', 'Stale read']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Cả trường chen nhau xem một cuốn sổ điểm. Cô photo ra mấy bản, mỗi góc một bản, ai cũng xem được. Sửa điểm thì cô chỉ sửa sổ gốc rồi photo lại.',
  kid: ['Sao không cho sửa thẳng trên bản photo luôn ạ?',
    ['Vì mỗi người sửa một bản thì điểm khác nhau, không biết bản nào mới đúng.', '“Lúc đó cãi nhau mệt lắm!”'],
    ['Vì replica chỉ để đọc, cho ghi nhiều node thì consistency sẽ bị phá vỡ.', '“Rép-li-ca là gì ạ?” Đúng, nhưng Na không thấy chuyện gì sai. Kể hai bản điểm khác nhau xem.'],
    ['Vì giấy photo mỏng lắm, viết lên là rách nên không ai dám sửa vào đó cả.', '“Vậy photo giấy dày là được ạ?” Không. Vấn đề là các bản sẽ khác nhau.']],
  gaps: [
    ['Cô vừa sửa điểm, bé xem bản photo thì thấy gì?', 'Có thể vẫn là điểm cũ, cho tới khi bản photo mới tới nơi.', 'Kéo “Độ trễ” lên, bấm “Sửa điểm” rồi “12 khách đọc”.'],
    ['Đông người muốn sửa thì thêm bản photo có đỡ không?', 'Không. Sửa vẫn phải vào một cuốn gốc. Bản photo chỉ đỡ phần xem.'],
    ['Mất cuốn gốc thì sao ạ?', 'Lấy một bản photo lên làm gốc. Dòng nào chưa kịp photo thì mất.'],
  ],
  when: ['Đọc nhiều hơn ghi, CPU của bản chính gần đầy', 'Cần chạy báo cáo nặng mà không làm chậm khách', 'Muốn có sẵn máy dự phòng để lên thay'],
  cost: ['Bản sao luôn trễ một chút so với bản chính', 'Không giúp gì cho phần ghi', 'Thêm máy là thêm tiền và thêm thứ phải theo dõi'],
  numbers: [['Độ trễ thường gặp', '~10–100 ms'], ['Số bản sao hay dùng', '2–5']],
  say: 'Hệ thống đọc gấp khoảng 20 lần ghi, nên tôi giữ một primary để ghi và thêm vài read replica để đọc. Người vừa sửa hồ sơ thì tôi cho đọc từ primary vài giây, để họ không thấy bản cũ.',
  deep: [
    ['Vừa ghi xong đọc lại thấy bản cũ, xử lý sao?', 'Đọc từ primary trong vài giây sau khi ghi, hoặc nhớ vị trí log đã ghi và chỉ đọc replica nào đã theo kịp vị trí đó.'],
    ['Đồng bộ hay bất đồng bộ?', 'Đồng bộ: ghi xong khi replica đã nhận, không mất dữ liệu nhưng ghi chậm. Bất đồng bộ: ghi nhanh, primary chết đột ngột có thể mất vài giao dịch cuối.'],
    ['Khi nào replica không còn đủ?', 'Khi phần ghi làm nghẽn primary, hoặc dữ liệu quá lớn cho một máy. Lúc đó phải nghĩ tới sharding.'],
  ],
  quiz: [
    { q: 'Hệ thống ghi 90%, đọc 10%, primary quá tải. Thêm 3 replica có cứu được không?', a: ['Có, vì tải ghi được chia đều cho cả 4 máy', 'Không, vì mọi lượt ghi vẫn dồn vào primary', 'Có, miễn là replica mạnh hơn primary'], ok: 1, why: 'Replica chỉ gánh phần đọc. Ghi nhiều thì phải gom ghi, hàng đợi hoặc sharding.' },
    { q: 'Khách đổi tên xong, tải lại trang vẫn thấy tên cũ. Nguyên nhân dễ nhất?', a: ['Trình duyệt lỗi nên không gửi yêu cầu đi', 'Database làm mất lượt ghi vừa rồi của khách', 'Trang vừa đọc từ replica chưa kịp cập nhật'], ok: 2, why: 'Đó là replication lag. Cho người vừa ghi đọc từ primary trong chốc lát.' },
    { q: 'Báo cáo tháng chạy 20 phút làm trang web chậm hẳn. Nên làm gì?', a: ['Chạy báo cáo trên một replica riêng', 'Chạy báo cáo nhiều lần cho quen', 'Tắt web trong lúc chạy báo cáo'], ok: 0, why: 'Replica riêng cho việc phân tích thì query nặng không tranh tài nguyên với khách.' },
  ],

  demo(k) {
    const { G, C } = k, N = 12, RX = [-3.7, 0, 3.7], RZ = [.2, 1.05, .2], MX = 1.85, MZ = -2.3;
    k.platform(11.6, 7, '#e9d3ae', .14);
    const book = (x, z, main) => {
      const c = main ? C.yellow : C.white, w = main ? 2.1 : 1.6;
      const g = k.build([[G.box(w, .84, .95, .06), c, 0, .42, 0], [G.box(w + .16, .1, 1.1, .04), main ? '#e0a800' : C.gray, 0, .88, 0], [G.box(w * .74, .05, .8, .02), main ? C.red : C.blue, 0, .99, .06, { rx: .2 }], [G.box(w * .34, .07, .72, .02), C.paper, -w * .175, 1.03, .06, { rx: .2 }], [G.box(w * .34, .07, .72, .02), C.paper, w * .175, 1.03, .06, { rx: .2 }],
        ...[0, 1, 2, 3].map(i => [G.box(w * .24, .012, .035, .004), '#a3b3ac', -w * .175, 1.1 - i * .026, -.12 + i * .13, { rx: .2 }])]);
      g.position.set(x, .14, z); const v = k.sign('v1', .52, .3, { bg: C.navy, fg: '#fff' }); g.add(v); v.position.set(w * .3, 1.42, -.1); g.v = v; return g;
    };
    const main = book(MX, MZ, true), reps = RX.map((x, i) => book(x, RZ[i]));
    const writer = k.person('#ff6b57', { hair: '#6b4a3a' }); writer.position.set(MX - 1.75, .14, MZ - .1); writer.rotation.y = 1.3;
    const mainL = k.explain(main, 'Sổ chính', 'nơi duy nhất được ghi. Mọi thay đổi vào đây trước.', { y: 1.85 });
    const repL = reps.map((r, i) => k.explain(r, 'Bản sao ' + (i + 1), 'chép lại từ sổ chính, chỉ để đọc.', { y: 1.85 }));
    // Khách xếp hàng
    const crowd = k.crowd(N), at = [];
    const put = (i, x, z, ry) => { at[i] = [x, z, ry]; crowd.set(i, x, z, ry, .86, .14); };
    const rest = i => [-4.6 + (i % 6) * 1.84, 2.5 + (i / 6 | 0) * .7];
    const spot = i => on ? [RX[i % 3] + ((i / 3 | 0) % 2 ? .38 : -.38), RZ[i % 3] + 1.0 + (i / 6 | 0) * .66] : [MX + ((i % 3) - 1) * .72, MZ + 1.05 + (i / 3 | 0) * .7];
    const go = (i, [x, z], ms, ry, delay = 0) => { const [a, b] = at[i], d = Math.atan2(x - a, z - b); return k.tween(ms, t => put(i, a + (x - a) * t, b + (z - b) * t, t < 1 ? d : ry), k.ease.io, delay); };
    const sheets = reps.map(() => { const s = k.mesh(G.box(.6, .03, .42, .01), C.paper, { emissive: C.yellow, glow: .25 }); s.visible = false; return s; });
    const bubble = k.label([0, 0, 0], '', { y: 1.35 }).show(false);

    let on = false, lag = 1.5, ver = 1;
    const calm = () => { k.state(main, null); mainL.cls(''); reps.forEach((r, i) => { r.visible = on; repL[i].show(on); }); sheets.forEach(s => { s.visible = false; }); bubble.show(false); };
    const reset = () => { calm(); main.position.x = MX; main.v.set('v' + ver); reps.forEach(r => r.v.set('v' + ver)); for (let i = 0; i < N; i++) put(i, ...rest(i), Math.PI); k.stat('load', '5%', 'good'); k.stat('wait', '–'); k.stat('ver', '–'); };
    const read = () => k.run(async () => {
      reset(); k.note(on ? 'Khách chia nhau ra ba bản sao…' : '12 khách, một cuốn sổ: chen nhau đọc.');
      await Promise.all(at.map((_, i) => go(i, spot(i), 850, Math.PI, i * 40)));
      if (on) { RX.forEach((x, i) => k.puff([x, 1.4, RZ[i] + .3], { n: 6, color: C.mint })); k.stat('load', '5%', 'good'); k.stat('wait', '~8 ms', 'good'); k.note('Bản chính rảnh tay để ghi, khách đọc ở bản sao.', 'good'); return; }
      k.state(main, 'hot'); mainL.cls('hot'); k.stat('load', '98%', 'bad'); k.stat('wait', '~900 ms', 'bad'); await k.shake(main, 900, .06); k.note('Sổ chính gánh cả đọc lẫn ghi: quá tải, ai cũng chờ.', 'bad');
    });
    const write = () => k.run(async () => {
      ver = ver % 9 + 1; const old = 'v' + (ver === 1 ? 9 : ver - 1); reset(); main.v.set(old); reps.forEach(r => r.v.set(old));
      k.note('Giáo vụ sửa điểm trong sổ chính…'); await k.move(writer, { ry: 1.7 }, 180); await k.shake(writer, 420, .05); writer.rotation.y = 1.3; main.v.set('v' + ver, C.mint, C.navy); k.puff([MX, 1.5, MZ], { color: C.yellow });
      if (!on) { k.note('Chỉ có một cuốn nên không bao giờ lệch, nhưng cũng chỉ một chỗ để đọc.'); return; }
      k.note(`Đang photo ra ba bản, mất ${lag.toLocaleString('en')} giây…`);
      const early = (async () => {
        if (lag < .4) return; await go(4, [RX[1] + .1, RZ[1] + 1.05], Math.min(700, lag * 500), Math.PI);
        bubble.target = [RX[1] + .1, .14, RZ[1] + 1.05]; bubble.text('Vẫn là ' + old + '?').cls('hot').show(true); k.stat('ver', old + ' (cũ)', 'bad'); k.note('Đọc ngay lúc này gặp bản cũ. Người vừa ghi nên đọc ở sổ chính.', 'bad');
      })();
      await Promise.all(sheets.map(async (s, i) => { s.visible = true; s.position.set(MX, 1.4, MZ); await k.hop(s, { x: RX[i], y: 1.35, z: RZ[i] }, 1, Math.max(160, lag * 1000 + i * 160 * lag)); s.visible = false; reps[i].v.set('v' + ver, C.mint, C.navy); k.puff([RX[i], 1.3, RZ[i]], { n: 6, color: C.mint }); }));
      await early; await k.wait(lag < .4 ? 100 : 900); bubble.text('v' + ver + ', đúng rồi').cls('good').show(lag >= .4); k.stat('ver', 'v' + ver, 'good'); k.note(lag < .4 ? 'Trễ gần bằng không: hầu như không ai thấy bản cũ.' : 'Bản sao đã theo kịp. Khoảng trễ đó gọi là replication lag.', 'good');
    });
    k.run(async () => reset());

    return {
      fit: { center: [0, 1.05, .1], box: [11.4, 2.9, 6.6], az: .22, pol: .94, tall: { box: [10.6, 2.8, 6], az: .1, pol: .78 } },
      stats: [['load', 'Tải sổ chính'], ['wait', 'Chờ đọc'], ['ver', 'Khách đọc được']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Một cuốn sổ'], ['on', 'Có bản sao']], value: 'off' },
        { type: 'btn', id: 'read', label: '12 khách đọc', main: true },
        { type: 'btn', id: 'write', label: 'Sửa điểm' },
        { type: 'range', id: 'lag', label: 'Độ trễ', min: 0, max: 3, step: .5, value: 1.5, format: v => v.toLocaleString('en') + ' giây' },
      ],
      hello: 'Cho 12 khách vào đọc, rồi thêm bản sao và so lại.',
      on(id, v) { if (id === 'mode') { on = v === 'on'; k.run(async () => reset()); if (on) reps.forEach((r, i) => k.pop(r, i * 90)); k.note(on ? 'Photo ra ba bản, khách đọc ở bản nào cũng được.' : 'Cả lớp chỉ có một cuốn sổ.'); } if (id === 'read') read(); if (id === 'write') write(); if (id === 'lag') lag = v; },
    };
  },
};
