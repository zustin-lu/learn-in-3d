// Ra bản mới: đổi hết một lần, canary (cho 5% thử trước), hoặc blue-green (gạt công tắc).
const N = 20;

export default {
  real: 'Quán đổi công thức',
  map: [['Quán cũ, quán mới', 'Bản v1 và bản v2'], ['Mời 1 khách nếm thử', 'Canary 5%'], ['Cần gạt đổi đường', 'Blue-green qua load balancer'], ['Mời khách về quán cũ', 'Rollback']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Quán đổi công thức trà. Đừng đổi hết một lượt, mời một bạn nếm trước. Bạn ấy nhăn mặt thì quay về công thức cũ, cả quán không ai phải uống dở.',
  kid: ['Nếm trong bếp rồi thì cần gì mời khách nếm nữa ạ?',
    ['Vì khách thật mỗi người một ý, có người dị ứng. Trong bếp không thử hết được.', '“Na ghét ngò mà trong bếp ai cũng thích!”'],
    ['Vì staging khác production, phải canary để giới hạn blast radius khi có lỗi.', '“Ca-na-ry là con chim ạ?” Đúng, mà Na không biết thử để làm gì. Kể người khách dị ứng đi.'],
    ['Vì bếp không bao giờ được nếm đồ của mình, chỉ có khách mới được phép nếm.', '“Vậy ai biết trà ngọt hay nhạt ạ?” Bếp phải nếm trước chứ. Chỉ là nếm trong bếp chưa đủ.']],
  gaps: [
    ['Mời bao nhiêu người nếm thì đủ?', 'Bắt đầu thật ít, ổn thì tăng dần. Nhưng ít quá thì cũng khó thấy lỗi.', 'Chọn “Canary” và “v2 có lỗi”, bấm “Ra bản mới”.'],
    ['Giữ nguyên quán cũ để làm gì ạ?', 'Để quán mới mà dở thì gạt một cái là khách về quán cũ ngay.', 'Chọn “Blue-green”, bấm “Ra bản mới”.'],
    ['Đổ nồi cũ đi rồi mới thấy bản mới dở thì sao?', 'Hết đường về. Nên bỏ đồ cũ sau cùng, khi bản mới đã chạy ổn.'],
  ],
  when: ['Canary: thay đổi rủi ro, có đủ khách để đo', 'Blue-green: cần chuyển và lùi thật nhanh', 'Rolling: mặc định, đổi dần từng máy'],
  cost: ['Blue-green tốn gấp đôi máy lúc chuyển', 'Hai bản chạy song song nên API phải tương thích', 'Đổi cấu trúc database không gạt lùi được'],
  numbers: [['Nấc canary đầu', '~1–5%'], ['Mỗi nấc theo dõi', '~5–15 phút'], ['Blue-green lùi lại', '~vài giây']],
  say: 'Tôi ra bản mới kiểu canary: 5% lưu lượng trước, so tỉ lệ lỗi và p95 với bản cũ, vượt ngưỡng thì tự rollback. Đổi database thì theo kiểu thêm trước, xóa sau.',
  deep: [
    ['Đổi tên một cột mà không downtime thì làm sao?', 'Thêm cột mới, ghi cả hai cột, chép dữ liệu cũ sang, chuyển đọc sang cột mới, rồi mới xóa cột cũ ở lần deploy sau (expand and contract).'],
    ['Feature flag khác canary ở đâu?', 'Canary chia theo máy chạy bản mới. Feature flag bật tắt tính năng trong cùng một bản, theo nhóm người dùng, không cần deploy lại.'],
    ['Rolling update là gì?', 'Thay từng nhóm máy: rút khỏi load balancer, cài bản mới, health check đạt thì cho vào lại. Không tốn máy gấp đôi, nhưng lùi chậm hơn.'],
  ],
  quiz: [
    { q: 'Canary 5% có tỉ lệ lỗi 4%, bản cũ 0,2%. Làm gì?', a: ['Rollback ngay, tìm lỗi sau', 'Tăng lên 25% cho đủ dữ liệu', 'Chờ thêm một ngày'], ok: 0, why: 'Lỗi gấp 20 lần là quá rõ. Lùi trước để cứu khách, điều tra sau.' },
    { q: 'Blue-green xong mới phát hiện v2 đã xóa một cột database. Gạt về v1 thì sao?', a: ['v1 chạy bình thường', 'v1 lỗi vì cột nó cần không còn', 'Database tự khôi phục cột'], ok: 1, why: 'Công tắc chỉ đổi code, không đổi lại dữ liệu. Vì vậy phải thêm trước, xóa sau.' },
    { q: 'Trang chỉ có 50 lượt/ngày. Canary 5% có ích không?', a: ['Có, trang nào cũng nên canary 5%', 'Ít ích, vì 2–3 lượt không đủ kết luận', 'Có, nhưng phải giảm xuống 1% mới an toàn'], ok: 1, why: 'Canary cần đủ lưu lượng mới thấy khác biệt. Ít khách thì test kỹ và lùi nhanh hợp lý hơn.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SX = [-2.9, 2.9];
    k.platform(11.2, 7, '#f1e2c8', .14);
    const shops = [k.shop(C.pink), k.shop(C.yellow)]; shops.forEach((s, i) => s.position.set(SX[i], Y, -1.7));
    const tag = [k.explain(shops[0], 'Bản cũ v1', 'đang chạy ổn. Đừng tháo ra cho tới khi chắc bản mới tốt.', { y: 3.3 }), k.explain(shops[1], 'Bản mới v2', 'đã test, nhưng khách thật luôn có chuyện bất ngờ.', { y: 3.3 })];
    // Công tắc chia đường
    const base = k.build([[G.box(1, .3, .8, .06), C.navy, 0, .15, 0], [G.box(.72, .1, .5, .03), C.steel, 0, .33, 0, { f: 'metal' }]]); base.position.set(0, Y, -.6);
    const lever = k.build([[G.cyl(.06, .06, .8, 12), C.gray, 0, .4, 0, { f: 'metal' }], [G.sph(.16), C.yellow, 0, .84, 0]]); lever.position.set(0, Y + .32, -.6);
    k.explain(base, 'Cần gạt', 'chính là load balancer, chia bao nhiêu phần khách vào bản nào.', { y: -.1, z: 1.1 });
    const people = k.crowd(N), side = new Array(N).fill(0), spot = (i, s) => [SX[s] - 1.3 + (i % 5) * .65, .95 + (i / 5 | 0) * .62];
    const put = (i, x, z, y = 0) => people.set(i, x, z, Math.PI, .82, Y + y);
    const go = (list, s, ms = 800) => { const a = list.map(i => { const h = people.at[i]; return [h[0], h[2], ...spot(i, s)]; }); list.forEach(i => { side[i] = s; }); return k.tween(ms, t => list.forEach((i, j) => { const [x, z, X, Z] = a[j]; put(i, x + (X - x) * t, z + (Z - z) * t, Math.abs(Math.sin(t * Math.PI * 4)) * .13); })); };
    const all = [...Array(N).keys()], paint = (list, c) => list.forEach(i => people.color(i, c)), boom = list => list.slice(0, 6).forEach(i => { const [x, z] = spot(i, 1); k.puff([x, 1.2, z], { n: 5, color: C.red }); });

    let mode = 'big', bug = true;
    const share = n => k.stat('new', Math.round(n / N * 100) + '%', n ? 'warn' : '');
    const reset = () => { all.forEach(i => { side[i] = 0; put(i, ...spot(i, 0)); people.color(i, C.pink); }); lever.rotation.z = .5; shops.forEach(s => k.state(s, null)); if (mode === 'big') k.state(shops[1], 'dim'); tag[0].text('Bản cũ v1').cls(''); tag[1].text(mode === 'big' ? 'v2, chưa mở' : 'Bản mới v2').cls(mode === 'big' ? 'off' : ''); share(0); k.stat('hurt', 0); k.stat('back', '–'); };
    const flip = s => k.move(lever, { rz: s ? -.5 : .5 }, 350, k.ease.back);
    const win = () => { k.stat('new', '100%', 'good'); tag[1].text('v2 chạy ổn').cls('good'); tag[0].text('v1 nghỉ hưu').cls('off'); k.puff([SX[1], 3, -1.2], { n: 24, color: [C.mint, C.yellow, C.pink] }); };
    const release = () => k.run(async () => {
      reset();
      if (mode === 'big') {
        k.note('Đóng quán cũ để lắp quán mới. Khách đứng chờ ngoài cửa.', 'bad'); k.state(shops[0], 'dead'); tag[0].text('Đóng cửa').cls('off'); paint(all, C.gray); await k.wait(1500); k.state(shops[1], null); tag[1].text('Bản mới v2').cls(''); flip(1); await go(all, 1); share(N); paint(all, C.yellow); await k.wait(500);
        if (!bug) { win(); k.stat('hurt', 0, 'good'); k.note('Lần này may, bản mới không lỗi. Nhưng khách vẫn phải chờ lúc đóng cửa.'); return; }
        k.state(shops[1], 'hot'); tag[1].text('v2 lỗi!').cls('hot'); paint(all, C.red); boom(all); k.stat('hurt', '20/20', 'bad'); k.note('Bản mới lỗi, và cả 20 khách đều dính. Muốn lùi phải dựng lại quán cũ.', 'bad'); await k.wait(2200);
        k.stat('back', '~15 phút', 'bad'); k.state(shops[1], 'dead'); await k.wait(900); k.state(shops[0], null); tag[0].text('Bản cũ v1').cls(''); flip(0); await go(all, 0); share(0); paint(all, C.pink); k.note('Đổi hết một lần: có downtime, và lỗi thì tất cả cùng chịu.', 'bad'); return;
      }
      if (mode === 'canary') {
        k.note('Mời đúng 1 trong 20 khách (5%) sang quán mới nếm thử.'); await go([4], 1, 1000); people.color(4, C.yellow); share(1); await k.wait(700);
        if (bug) { k.state(shops[1], 'hot'); tag[1].text('v2 lỗi!').cls('hot'); people.color(4, C.red); boom([4]); k.shake(shops[1]); k.stat('hurt', '1/20', 'warn'); k.note('Lỗi tăng vọt ở nhóm thử. Dừng ngay, không mời thêm ai.'); await k.wait(1300); await go([4], 0, 800); people.color(4, C.pink); share(0); k.state(shops[1], 'dead'); k.stat('back', '~1 phút', 'good'); k.note('19 khách kia không hề biết có chuyện. Sửa xong rồi thử lại.', 'good'); return; }
        for (const [to, p] of [[5, 25], [10, 50], [20, 100]]) { k.note(`Số liệu tốt, tăng lên ${p}%.`); const add = all.filter(i => !side[i]).slice(0, to - side.filter(Boolean).length); await go(add, 1); paint(add, C.yellow); share(to); await k.wait(450); }
        win(); k.stat('hurt', 0, 'good'); k.note('Mỗi nấc đều đo lỗi và độ trễ rồi mới đi tiếp.', 'good'); return;
      }
      k.note('Hai quán cùng mở sẵn. Gạt một cái, cả hàng chuyển sang.'); await k.wait(500); await flip(1); await go(all, 1, 700); share(N); paint(all, C.yellow); await k.wait(500);
      if (!bug) { win(); k.stat('hurt', 0, 'good'); k.note('Không downtime. Giữ quán cũ thêm một lúc phòng khi cần gạt lại.', 'good'); return; }
      k.state(shops[1], 'hot'); tag[1].text('v2 lỗi!').cls('hot'); paint(all, C.red); boom(all); k.stat('hurt', '20/20', 'bad'); k.note('Cả hàng dính lỗi, nhưng quán cũ vẫn mở. Gạt lại!'); await k.wait(1000); await flip(0); await go(all, 0, 600); paint(all, C.pink); share(0); k.stat('back', '~vài giây', 'good'); k.note('Lùi cực nhanh, đổi lại phải nuôi gấp đôi máy trong lúc chuyển.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.5, -.1], box: [10.6, 3.9, 6.2], az: .14, pol: 1.02, tall: { box: [10.2, 3.5, 5.8], az: 0, pol: .92 } },
      stats: [['new', 'Dùng bản mới'], ['hurt', 'Khách dính lỗi'], ['back', 'Lùi lại mất']],
      controls: [
        { type: 'seg', id: 'mode', options: [['big', 'Đổi hết'], ['canary', 'Canary'], ['bg', 'Blue-green']], value: 'big' },
        { type: 'btn', id: 'go', label: 'Ra bản mới', main: true },
        { type: 'seg', id: 'bug', label: 'Chất lượng bản mới', options: [['yes', 'v2 có lỗi'], ['no', 'v2 tốt']], value: 'yes' },
      ],
      hello: 'Bản v2 có một lỗi chưa ai biết. Bấm “Ra bản mới” xem bao nhiêu khách dính.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ big: 'Đóng quán cũ, mở quán mới, tất cả chuyển một lượt.', canary: 'Cho một nhóm nhỏ thử trước, tốt thì tăng dần.', bg: 'Hai bản chạy song song, chuyển bằng một cái gạt.' }[v]); } if (id === 'bug') { bug = v === 'yes'; k.run(async () => reset()); k.note(bug ? 'Bản v2 có lỗi mà test chưa bắt được.' : 'Bản v2 tốt thật. Nhưng trước khi ra thì đâu ai dám chắc.'); } if (id === 'go') release(); },
    };
  },
};
