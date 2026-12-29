// Tháp test và cây kem lộn ngược: cùng một lỗi, bên nào báo sớm hơn và chỉ đúng chỗ hơn.
const LAY = [7, 6, 5, 4, 2, 1], CELL = 24;
// Mỗi tầng: [số bài, phút]. Thứ tự: test nhỏ, test ghép, test cả app
const PLAN = { cone: [[10, 0], [30, 1], [200, 45]], pyr: [[700, 1], [200, 6], [35, 8]] };

export default {
  real: 'Nếm bột, nếm cả bánh',
  map: [['Nếm một nhúm bột', 'Test nhỏ (unit test)'], ['Nếm kem ăn chung với cốt bánh', 'Test ghép (integration test)'], ['Ăn thử nguyên cái bánh', 'Test cả app (end-to-end)'], ['Nếm nhỏ thì nhiều, nếm lớn thì ít', 'Tháp test: đáy rộng, đỉnh nhọn']],
  plain: 'Nếm một nhúm bột thì nhanh, mặn hay nhạt biết liền. Làm xong cả cái bánh mới nếm thì lâu, mà dở cũng không biết tại bột hay tại kem. Nên nếm nhúm nhỏ thật nhiều, cả bánh thì nếm ít thôi.',
  kid: ['Vậy khỏi nếm cả cái bánh luôn được không ạ?',
    ['Không. Bột ngon, kem ngon mà ghép lại vẫn có thể dở, nên vẫn cắt thử vài miếng.', '“Như dưa hấu với nước mắm, để riêng thì ngon!”'],
    ['Không. Unit test xanh vẫn hỏng ở integration, cần vài end to end cho luồng chính.', '“In-tê-gì ạ?” Đúng, mà Na nghe không ra. Nói chuyện bột ngon, kem ngon mà ghép lại dở đi.'],
    ['Được chứ. Từng món đã ngon thì ghép kiểu nào cũng ngon, nếm cả bánh làm gì nữa.', '“Vậy dưa hấu chấm nước mắm cũng ngon ạ?” Không. Chỗ ghép với nhau cũng phải nếm, chỉ là nếm ít.']],
  gaps: [
    ['Nếm cả bánh là chắc nhất, sao không nếm toàn cả bánh?', 'Vì lâu quá, ai cũng ngại chờ. Tới lúc thấy dở lại không biết dở ở đâu, phải dò hết.', 'Chọn “Cây kem”, bấm “Chạy hết test”.'],
    ['Nhúm nào cũng ngon mà cả bánh vẫn dở thì sao?', 'Là chỗ ghép có vấn đề. Tìm ra rồi thì thêm một lần nếm nhỏ ngay chỗ đó, lần sau biết sớm.', 'Chọn “Tháp test” và “Hai phần lệch nhau”, bấm “Chạy hết test”.'],
    ['Phải đúng bảy phần nhỏ, hai phần vừa, một phần to ạ?', 'Không, đó chỉ là con số đoán lúc đầu. Miễn nhỏ thì nhiều, to thì ít, và nếm xong thật nhanh.'],
  ],
  when: ['Test nhiều lên mà CI chạy ngày càng lâu', 'Test đỏ mà mất cả buổi mới biết hỏng ở đâu', 'Phân vân nên viết bài test mới ở tầng nào'],
  cost: ['Test nhỏ xanh hết vẫn có thể hỏng ở chỗ ghép', 'Code phải tách gọn thì mới viết test nhỏ được', 'Phải dọn đều: trên trùng với dưới thì xóa bớt ở trên'],
  numbers: [['Tỉ lệ đoán lúc đầu (Google)', '70/20/10'], ['Một test nhỏ', '~vài mili giây'], ['Một test cả app', '~10 giây tới 1 phút'], ['Nên có kết quả trong', '~10 phút']],
  say: 'Tôi đẩy test xuống tầng thấp nhất có thể: tính toán thì unit test, chỗ nối thì integration test, chỉ giữ vài end-to-end cho luồng ra tiền. Lỗi nào lọt lên trên thì tôi viết thêm một test ở dưới.',
  deep: [
    ['70/20/10 có phải là luật không?', 'Không. Google gọi đó là con số đoán đầu tiên. App ít tính toán mà nhiều chỗ nối thì tầng giữa to hơn cũng hợp lý. Cái cần giữ là càng lên cao càng ít.'],
    ['Test cả app đỏ mà tầng dưới xanh hết. Làm gì?', 'Dựng lại đúng lỗi đó bằng một test nhỏ trước, rồi mới sửa. Lần sau nó lộ ra ngay phút đầu và chỉ thẳng vào chỗ hỏng.'],
    ['Vì sao test cả app hay chập chờn?', 'Nó đụng mạng, trình duyệt, dữ liệu, giờ giấc: nhiều thứ ngoài code của mình. Google từng đo (2017): mỗi tuần 14% test lớn có lúc chập chờn, test nhỏ chỉ 0,5%.'],
  ],
  quiz: [
    { q: 'Hàm tính giảm giá có 12 trường hợp. Nên viết test thế nào?', a: ['12 test cả app, mỗi test đặt thử một đơn', '12 test nhỏ cho hàm, 1 test cả app đặt đơn', 'Bấm thử tay, vì công thức ít khi đổi'], ok: 1, why: 'Phép tính thì test nhỏ chạy trong tích tắc và chỉ đúng trường hợp sai. Test cả app chỉ cần biết nút đặt đơn có chạy không.' },
    { q: '300 bài test đều mở trình duyệt thật, CI mất 50 phút. Bắt đầu từ đâu?', a: ['Xóa hết test trình duyệt cho nhanh', 'Dời hết sang chạy lúc nửa đêm', 'Chuyển dần phần tính toán xuống test nhỏ'], ok: 2, why: 'Vẫn giữ được phần canh gác, chỉ đổi sang cách nhanh hơn. Xóa hết thì mù, dời sang đêm thì sáng mai mới biết hỏng.' },
    { q: 'Test nhỏ hai bên đều xanh, nhưng bên gửi ghi “gia”, bên nhận lại đọc “price”. Thiếu tầng nào?', a: ['Test ghép giữa hai phần', 'Thêm test nhỏ cho mỗi phần', 'Không thiếu, chỉ xui thôi'], ok: 0, why: 'Mỗi bên đứng riêng đều đúng. Chỉ khi cho hai bên nói chuyện thật với nhau mới lộ ra chỗ lệch.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, CX = -2.35, S = .56, HL = .47, TINT = [C.sky, C.yellow, C.orange], TEN = ['Test nhỏ', 'Test ghép', 'Test cả app'];
    k.platform(11.4, 6.2, '#f1e2c8', .14);
    // Mỗi tầng là một nhóm khối riêng; tháp và cây kem chỉ khác nhau chỗ xếp
    const lay = (cone, t) => { const out = []; for (const l of [t * 2, t * 2 + 1]) { const n = LAY[cone ? 5 - l : l], o = (n - 1) / 2; for (let i = 0; i < n * n; i++) out.push([(i % n - o) * S, (l + .5) * HL, ((i / n | 0) - o) * S]); } return out.sort((a, b) => b[2] - a[2] || a[0] - b[0]); };
    const SPOT = { cone: [0, 1, 2].map(t => lay(true, t)), pyr: [0, 1, 2].map(t => lay(false, t)) };
    const tier = [0, 1, 2].map(t => { const m = k.many(G.box(S * .93, HL * .93, S * .93, .05), 85); m.mesh.position.set(CX, Y + .1, 0); return m; });
    k.build([[G.cyl(1.5, 1.7, .12, 40), C.wood, 0, .05, 0]]).position.set(CX, Y, 0);
    const ABOUT = ['thử một hàm nhỏ, vài mili giây. Đỏ là biết đúng hàm nào sai.', 'thử hai ba phần nói chuyện với nhau có khớp không.', 'mở app thật, bấm từ đầu tới cuối như khách. Chắc nhưng chậm.'];
    const name = tier.map((m, t) => k.explain(m.mesh, TEN[t], ABOUT[t]));
    // App của tiệm: 24 phần, phần nào sáng đỏ là phần bị nghi
    const base = k.build([[G.box(4, .2, 2.9, .08), C.wood, 0, .1, 0], [G.box(3.8, .05, 2.7, .04), C.woodDark, 0, .2, 0]]); base.position.set(3.05, Y, .75);
    const part = k.many(G.box(.52, .22, .54, .06), CELL), cell = (i, up = 0) => part.set(i, 3.05 + (i % 6 - 2.5) * .61, Y + .33 + up, .75 + ((i / 6 | 0) - 1.5) * .64);
    const appL = k.explain(base, 'App: 24 phần', 'test đỏ thì phần nào có thể là thủ phạm sẽ sáng lên.', { y: -.1, z: 1.75 });
    // Đồng hồ
    k.build([[G.box(.1, 2.3, .1, .03), C.woodDark, 2, 1.15, 0], [G.box(.1, 2.3, .1, .03), C.woodDark, 4.1, 1.15, 0], [G.box(2.7, .95, .12, .07), C.navy, 3.05, 2.55, 0]]).position.set(0, Y, -1.7);
    const clock = k.sign('', 2.4, .75, { bg: 'none', fg: '#ffffff' }); clock.position.set(3.05, Y + 2.55, -1.62);

    let kind = 'cone', join = false, sway = 0;
    const paint = t => { const n = SPOT[kind][t].length; for (let i = 0; i < n; i++) tier[t].color(i, TINT[t]); };
    const stack = f => tier.forEach((m, t) => { const p = SPOT[kind][t]; for (let i = 0; i < 85; i++) i < p.length ? m.set(i, p[i][0], p[i][1] + (1 - f) * (1 + t), p[i][2], Math.max(f, .01)) : m.hide(i); });
    const time = m => clock.set(!m ? '0 phút' : m < 1 ? '< 1 phút' : Math.round(m) + ' phút');
    const reset = () => {
      sway = 0; stack(1); for (let t = 0; t < 3; t++) { paint(t); tier[t].mesh.rotation.z = 0; const l = name[t]; l.text(`${['Nhỏ', 'Ghép', 'Cả app'][t]}: ${PLAN[kind][t][0]}`).cls(''); l.x = (kind === 'cone' ? [1.45, 2.2, 2.75] : [2.75, 2.2, 1.55])[t]; l.y = [.5, 1.45, 2.45][t]; l.z = .6; l.k = ''; }
      for (let i = 0; i < CELL; i++) { cell(i); part.color(i, C.white); } appL.text('App: 24 phần').cls(''); time(0); k.stat('red', '–'); k.stat('sus', '–'); k.stat('all', kind === 'cone' ? '46 phút' : '15 phút');
    };
    const build = () => k.run(async () => { reset(); await k.tween(650, stack, k.ease.out); });
    const run = () => k.run(async () => {
      reset(); const plan = PLAN[kind], hit = kind === 'cone' ? 2 : join ? 1 : 0; let clockAt = 0;
      k.note(kind === 'cone' ? 'Có 10 bài test nhỏ và 30 bài test ghép. Còn lại dồn hết vào test cả app.' : '700 bài test nhỏ chạy trước, bài nào cũng xong trong tích tắc.');
      for (let t = 0; t < 3; t++) {
        const n = SPOT[kind][t].length, len = plan[t][1], stop = t === hit ? [32.1 / n, 13.1 / n, .66][t] : 1, from = clockAt; let done = 0;
        if (t === 2 && kind === 'cone') k.note('Bài nào cũng mở trình duyệt, đăng nhập, chọn bánh, trả tiền… Chờ thôi.'); if (t === 1 && kind === 'pyr') k.note('Test nhỏ xanh hết. Giờ thử các phần ghép với nhau.');
        await k.tween((kind === 'cone' ? [350, 550, 3600] : [1100, 1300, 1300])[t] * stop, f => { for (const to = Math.floor(f * n * stop); done < to; done++) tier[t].color(done, C.mint); time(clockAt = from + len * stop * f); }, k.ease.lin);
        if (t !== hit) { name[t].cls('good'); continue; }
        tier[t].color(done, C.red); const p = SPOT[kind][t][done]; k.puff([CX + p[0], Y + p[1] + .4, p[2]], { color: C.red, n: 14 }); name[t].text(['Sai: 100 − 10 = 80', 'Giỏ hàng không khớp ví', '“Đặt bánh thất bại”'][t]).cls('hot'); name[t].x -= 1.1; name[t].k = ''; break;
      }
      const mins = Math.max(1, Math.round(clockAt)); k.stat('red', kind === 'pyr' && !join ? '< 1 phút' : `~${mins} phút`, kind === 'cone' ? 'bad' : 'good'); await k.wait(700);
      const list = kind === 'cone' ? [...Array(CELL).keys()] : join ? [8, 9] : [15];
      await k.tween(500, t => list.forEach(i => cell(i, t * .16))); list.forEach(i => part.color(i, kind === 'cone' ? C.orange : C.red)); k.stat('sus', `${list.length}/${CELL}`, kind === 'cone' ? 'bad' : 'good');
      appL.text(kind === 'cone' ? 'Nghi cả 24 phần' : join ? 'Đúng chỗ nối này' : 'Đúng phần này').cls(kind === 'cone' ? 'hot' : 'good'); if (kind === 'cone') sway = 1; await k.wait(300);
      k.note(kind === 'cone' ? `Chờ nửa tiếng để biết “đặt bánh thất bại”. Hỏng ở phần nào thì vẫn phải dò.` : join ? 'Test nhỏ không thấy vì từng phần đều đúng. Test ghép thấy, và chỉ ngay chỗ nối.' : 'Đỏ ngay phút đầu, chỉ thẳng vào phép tính sai. Khỏi chờ hai tầng trên.', kind === 'cone' ? 'bad' : 'good');
    });
    reset();

    return {
      fit: { center: [.1, 1.4, .1], box: [10, 3.5, 5], az: .3, pol: 1.02, tall: { box: [10.2, 3.3, 4.6], az: .1, pol: .98 } },
      stats: [['red', 'Báo đỏ sau'], ['sus', 'Phần bị nghi'], ['all', 'Chạy đủ hết']],
      controls: [
        { type: 'seg', id: 'kind', options: [['cone', 'Cây kem'], ['pyr', 'Tháp test']], value: 'cone' },
        { type: 'btn', id: 'go', label: 'Chạy hết test', main: true },
        { type: 'seg', id: 'bug', label: 'Lỗi trong app', options: [['calc', 'Sai phép tính'], ['join', 'Hai phần lệch nhau']], value: 'calc' },
      ],
      hello: 'App có một phép tính sai. Bấm “Chạy hết test” xem bao lâu mới thấy, và thấy rõ tới đâu.',
      on(id, v) {
        if (id === 'go') return run();
        if (id === 'kind') { kind = v; build(); k.note(v === 'cone' ? 'Cây kem: gần như toàn test cả app, test nhỏ có vài bài.' : 'Tháp: đáy là 700 bài test nhỏ, trên đỉnh chỉ còn 35 bài test cả app.'); return; }
        join = v === 'join'; k.run(async () => reset()); k.note(join ? 'Giỏ hàng gửi một kiểu, ví tiền đọc một kiểu. Từng phần thì đều đúng.' : 'Một phép giảm giá tính sai: 100 bớt 10 mà ra 80.');
      },
      tick(dt, t) { if (sway) tier.forEach(m => { m.mesh.rotation.z = Math.sin(t * 2.4) * .025; }); },
    };
  },
};
