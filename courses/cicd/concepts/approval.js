// Cửa ra tiệm thật: không ai gác, hội đồng họp thứ Tư, hay đúng một đồng đội đứng ngay cửa và ghi sổ.
import { makeNode } from '../world/models.js';
const N = 6, BAD = 3, WHO = ['Bình 9:10', 'Bình 10:25', 'Chi 11:40', '', 'Bình 14:05', 'Chi 15:30'];

export default {
  real: 'Két tiền hai chìa',
  map: [['Cửa ra quầy chính', 'Bước đưa lên production'], ['Người thứ hai gật đầu', 'Người duyệt (required reviewer)'], ['Sổ ghi tên và giờ', 'Lịch sử duyệt (audit log)'], ['Tủ bánh ai cũng mở được', 'Môi trường thử, không cần duyệt']],
  plain: 'Tiệm có một cửa ra quầy chính. Trước khi bưng mẻ mới qua cửa đó, một bạn khác phải nhìn rồi gật đầu, và ghi tên vào sổ. Chỉ gác đúng cửa đó thôi, gác khắp nơi thì ai cũng gật bừa.',
  kid: ['Sao không để cô chủ tiệm gật đầu cho chắc ạ?',
    ['Cô ở xa, không thấy bánh làm ra sao. Bạn đứng cạnh bếp nhìn là biết ngay.', '“À, người ở gần mới thấy bánh cháy!”'],
    ['Vì hội đồng ở ngoài team thiếu ngữ cảnh, approval kiểu đó kéo dài lead time.', '“Lít-tham là gì ạ?” Đúng, mà Na không hiểu. Kể chuyện cô chủ ngồi ở xa, không thấy cái bánh đi.'],
    ['Vì cô chủ bận lắm. Thôi khỏi cần ai gật, cứ bưng thẳng ra quầy cho nhanh.', '“Vậy bánh cháy cũng ra quầy ạ?” Vẫn cần một người nhìn. Chỉ là chọn người ở gần.']],
  gaps: [
    ['Sao không gác hết mọi cửa cho chắc?', 'Gác nhiều quá thì ai cũng mỏi, gật cho xong chứ không nhìn nữa. Chỉ gác chỗ nào hỏng là đau.'],
    ['Để dành cả tuần rồi gật một lần được không?', 'Mẻ nào cũng phải chờ, rồi ra cùng một lúc. Có mẻ hỏng thì khó biết là mẻ nào.', 'Chọn “Hội đồng họp”, bấm “Đưa 6 bản ra”.'],
    ['Có người gật rồi mà bánh vẫn dở thì sao ạ?', 'Thì bày lại mẻ cũ. Gật đầu chỉ bớt nhầm chứ không chặn hết. Nhìn sổ là biết mẻ nào vừa ra.', 'Chọn “Một đồng đội”, bấm “Đưa 6 bản ra”.'],
  ],
  when: ['Cửa vào production, nhất là phần dính tới tiền', 'Luật hay kiểm toán đòi phải có hai người', 'Test và giám sát chưa đủ tin để tự ra bản'],
  cost: ['Mỗi lần duyệt là một lần chờ', 'Đặt ở quá nhiều chỗ thì ai cũng gật cho xong', 'Người duyệt đi vắng là kẹt, phải có người thay'],
  numbers: [['GitHub: gán được tối đa', '6 người hoặc nhóm'], ['Cần mấy người đồng ý', '1 là đủ'], ['Hẹn giờ chờ trước khi chạy', '1 phút tới 30 ngày']],
  say: 'Tôi đặt đúng một cửa duyệt, ngay trước production, và người viết không tự duyệt cho mình. Phần đọc kỹ code đã làm từ lúc pull request. Tôi tránh hội đồng duyệt ở xa, vì DORA thấy nó làm chậm mà không có bằng chứng là bớt hỏng.',
  deep: [
    ['Đặt cửa duyệt trong GitHub Actions thế nào?', 'Tạo một environment tên production, thêm required reviewers, bật chặn tự duyệt (prevent self-review), rồi chỉ cho nhánh main đưa vào đó. Job nào dùng environment này sẽ dừng lại chờ.'],
    ['Kiểm toán đòi tách vai người viết và người duyệt. Có cần hội đồng không?', 'Không nhất thiết. Theo DORA, đồng đội đọc code ngay trong lúc làm (peer review) đáp ứng được yêu cầu tách vai, và phải lưu lại ai duyệt, lúc nào.'],
    ['Vậy hội đồng duyệt (CAB) còn làm gì?', 'DORA gợi ý đổi vai: lo phối hợp giữa các đội và cân nhắc chuyện kinh doanh, thay vì ngồi duyệt từng thay đổi.'],
  ],
  quiz: [
    { q: 'Đội ra 10 bản mỗi ngày. Hôm nay có người lỡ tay đưa bản viết dở lên production. Chặn cách nào ít làm chậm nhất?', a: ['Cấm người mới đụng vào dây chuyền', 'Gom lại, mỗi tuần họp duyệt một lần', 'Một đồng đội duyệt ngay trước production'], ok: 2, why: 'Một người ở gần, đúng một cửa rủi ro. Gom cả tuần thì vừa chờ lâu vừa ra một cục.' },
    { q: 'Kiểm toán hỏi: bản chạy hôm 12/3 ai cho phép? Bạn làm gì?', a: ['Mở lịch sử duyệt: có tên, bản nào, giờ nào', 'Hỏi cả đội xem ai còn nhớ hôm đó', 'Tìm xem ai đang giữ mật khẩu server'], ok: 0, why: 'Cửa duyệt phải tự ghi lại. Trí nhớ không phải là bằng chứng.' },
    { q: 'Tiệm thử lẫn tiệm thật đều phải duyệt, 30 lần một ngày, ai cũng gật trong 3 giây. Sửa sao?', a: ['Thêm người duyệt thứ hai cho chắc', 'Chỉ giữ cửa duyệt vào tiệm thật', 'Bắt ghi lý do dài hơn mỗi lần duyệt'], ok: 1, why: 'Gật trong 3 giây là không ai nhìn. Bớt cửa thì mỗi cái gật mới có nghĩa.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, BY = .62, Z = 1.05;
    k.platform(10.2, 6.4, '#f1e2c8', .14);
    const bp = [[G.box(6.3, .14, .9, .05), C.dark, 0, .41, 0], [G.box(6.3, .1, .08, .03), C.yellow, 0, .46, .46], [G.box(6.3, .1, .08, .03), C.yellow, 0, .46, -.46]]; for (const x of [-2.8, -.9, .9, 2.8]) bp.push([G.box(.14, .36, .8, .03), C.steel, x, .18, 0]);
    const belt = k.build(bp); belt.position.set(-1.6, Y, Z);
    // Cổng ở cuối băng chuyền
    const post = k.build([[G.box(.3, 1.25, .3, .05), C.navy, 0, .62, 0], [G.sph(.1), C.yellow, 0, 1.3, 0]]); post.position.set(.95, Y, .32);
    const bar = k.build([[G.box(.11, .11, 1.5, .03), C.red, 0, 0, .7], [G.box(.12, .12, .26, .03), '#ffffff', 0, 0, .45], [G.box(.12, .12, .26, .03), '#ffffff', 0, 0, 1.05]]); bar.position.set(.95, Y + 1.08, .32);
    const gate = (up, ms = 260) => k.move(bar, { rx: up ? -1.25 : 0 }, ms);
    const shop = k.shop(C.pink, 'cake'); shop.position.set(3.4, Y, -.75);
    const shopL = k.explain(shop, 'Tiệm thật', 'production, nơi khách dùng. Đây là cửa duy nhất cần gác.', { y: 2.75 });
    const guests = k.crowd(5), GC = [C.yellow, C.mint, C.sky, C.orange, C.purple]; for (let i = 0; i < 5; i++) guests.set(i, 2.2 + i * .6, 1.9 + (i % 2) * .55, Math.PI * .9, .85, Y);
    const an = k.person(C.sky); an.position.set(-4.3, Y, 2.2); an.rotation.y = .4;
    k.explain(an, 'An, người viết', 'viết xong thì gửi qua đây. An không được tự duyệt cho mình.', { y: -.05, x: .3, z: .65 });
    // Người duyệt: một đồng đội ngay cửa, hoặc hội đồng ngồi tít phía sau
    const desk = makeNode(k, { k: 'approve' }); desk.position.set(-.35, Y, -.75);
    const deskL = k.explain(desk, 'Đồng đội duyệt', 'đứng ngay cạnh, hiểu bản này sửa gì, xem vài phút là xong.', { y: 1.8 });
    const seats = [-1, 0, 1].map(i => { const p = k.person([C.purple, C.navy, C.blue][i + 1], { hair: ['#8c8c8c', '#d8d8d8', '#5a4636'][i + 1] }); p.position.set(i * .8, .42, -.45); return p; });
    const board = k.group(k.build([[G.box(3.2, .3, 1.5, .06), '#dccbb0', 0, .15, 0], [G.box(2.9, .12, .7, .04), C.woodDark, 0, .95, .3], [G.box(2.7, .6, .1, .03), C.wood, 0, .62, .55]]), ...seats); board.position.set(-.3, Y, -2.3);
    const boardL = k.explain(board, 'Hội đồng', 'ngồi xa, chỉ đọc giấy tờ, mỗi thứ Tư họp một lần.', { y: 1.85 });
    const day = k.sign('Thứ Năm', 1.5, .42, { bg: C.navy, fg: '#fff' }); board.add(day); day.position.set(0, .64, .62);
    // Sổ duyệt
    const stand = k.build([[G.box(2.35, 1.75, .1, .06), C.wood, 0, 1.35, 0], [G.box(.12, 1.2, .12, .03), C.woodDark, -.8, .5, -.1], [G.box(.12, 1.2, .12, .03), C.woodDark, .8, .5, -.1]]); stand.position.set(-3.35, Y, -1.7);
    const log = k.sign('', 2.15, 1.55, { bg: '#fff6df', size: .25 }); log.position.set(-3.35, Y + 1.35, -1.64);
    k.explain(stand, 'Sổ duyệt', 'ai duyệt, bản nào, lúc mấy giờ. Sau này có người hỏi thì mở ra.', { y: 2.35 });
    // Sáu bản chờ ra, một bản còn viết dở
    const boxes = Array.from({ length: N }, (_, i) => i === BAD ? k.build([[G.box(.58, .4, .58, .04), C.orange, 0, .2, 0], [G.cyl(.2, .2, .22, 20), '#ffe1c2', 0, .46, -.04], [G.box(.6, .05, .34, .02), C.woodDark, .02, .5, .3, { rx: .9 }]]) : k.crate(C.wood, .58));
    const badL = k.label(boxes[BAD], 'Bản viết dở', { y: 1, tone: 'yel' }), seal = k.many(G.cyl(.15, .15, .05, 20), N, { color: C.red });
    k.tap(boxes[BAD], () => k.note('Bản viết dở: An lỡ tay gửi chung. Code chưa xong, chưa ai được thấy.'));

    let mode = 'free';
    const home = i => ({ x: -.95 - i * .68, y: Y + BY - .14, z: Z }), sealed = new Array(N).fill(false);
    const reset = () => {
      boxes.forEach((b, i) => { b.visible = true; b.scale.setScalar(1); b.rotation.set(0, 0, 0); b.position.set(home(i).x, home(i).y, home(i).z); sealed[i] = false; seal.hide(i); });
      const one = mode === 'one', bd = mode === 'board'; desk.visible = one; deskL.show(one); board.visible = bd; boardL.show(bd); boardL.text('Hội đồng'); day.set('Thứ Năm');
      bar.rotation.x = mode === 'free' ? -1.25 : 0; k.state(shop, null); shopL.text('Tiệm thật').cls(''); badL.show(true).text('Bản viết dở').cls('yel'); GC.forEach((c, i) => guests.color(i, c));
      log.set('(trống)'); k.stat('wait', '–'); k.stat('bad', '–'); k.stat('log', '–');
    };
    const deliver = async i => { const b = boxes[i]; await k.move(b, { x: 1.5 }, 330, k.ease.lin); await k.hop(b, { x: 3, y: .75, z: .1 }, .9, 400); b.visible = false; sealed[i] = false; seal.hide(i); if (i === BAD) crash(); else k.puff([3.1, 1.2, .4], { n: 6, color: C.mint }); };
    const crash = () => { badL.show(false); k.state(shop, 'hot'); shopL.text('Khách gặp bản dở').cls('hot'); k.shake(shop); GC.forEach((_, i) => guests.color(i, C.red)); k.puff([3.2, 1.6, .5], { n: 16, color: [C.red, C.orange] }); k.stat('bad', '1/6', 'bad'); };
    const run = () => k.run(async () => {
      reset();
      if (mode === 'free') {
        k.note('Cửa mở toang. Ai bấm là hộp chạy ra tiệm, không ai nhìn lại.'); k.stat('wait', '0 phút'); await k.wait(500);
        await Promise.all(boxes.map((b, i) => k.wait(i * 420).then(() => deliver(i)))); await k.wait(500);
        k.stat('log', 'Không', 'bad'); log.set('(trống)\nAi cho ra?\nKhông rõ'); k.note('Nhanh thật, nhưng bản viết dở cũng tới tay khách, và không biết ai cho ra.', 'bad'); return;
      }
      if (mode === 'board') {
        k.note('Muốn ra bản thì nộp giấy, chờ hội đồng họp thứ Tư.');
        let n = 0; const pile = i => ({ x: .35 - (i % 3) * .64, y: home(0).y + (i / 3 | 0) * .6 });
        for (const [d, c, w] of [['Thứ Năm', 1, 0], ['Thứ Sáu', 1, 1], ['Thứ Hai', 2, 4], ['Thứ Ba', 2, 5]]) { day.set(d); k.stat('wait', w ? w + ' ngày' : '0 ngày', w > 1 ? 'bad' : ''); const m = []; for (let j = 0; j < c; j++, n++) m.push(k.hop(boxes[n], pile(n), .5, 480, j * 160)); await Promise.all(m); await k.wait(260); }
        day.set('Thứ Tư: họp', C.yellow, C.navy); k.stat('wait', '6 ngày', 'bad'); k.note('Tới ngày họp. Sáu tờ giấy, gật một lượt.'); await Promise.all(seats.map((p, i) => k.hop(p, {}, .16, 420, i * 90)));
        sealed.fill(true); log.set('Biên bản họp\nthứ Tư: 6 bản\nđồng ý hết'); k.stat('log', 'Cả hội đồng', 'warn'); await k.wait(500); await gate(1);
        await Promise.all(boxes.map((b, i) => k.wait(i * 90).then(() => deliver(i)))); await k.wait(300); shopL.text('Hỏng, tại bản nào?'); await k.wait(700);
        k.note('Chờ 6 ngày mà bản dở vẫn lọt. DORA cũng thấy: duyệt kiểu này chậm hơn, không thấy bớt hỏng.', 'bad'); return;
      }
      k.note('Mỗi bản dừng ở cửa vài phút. Bình hoặc Chi xem, ký, ghi sổ.'); k.stat('wait', '~vài phút', 'good'); k.stat('bad', 0, 'good'); const lines = [], write = t => { lines.push(t); log.set(lines.slice(-4).join('\n')); k.stat('log', lines.length + ' dòng', 'good'); };
      for (let i = 0; i < N; i++) {
        const b = boxes[i]; boxes.slice(i + 1).forEach((o, j) => k.move(o, { x: home(j + 1).x + .2 }, 300)); await k.move(b, { x: 0 }, 300);
        if (i === BAD) {
          k.note('Bản này còn viết dở. Trả lại cho An, chưa ra được.'); badL.text('Trả lại').cls('hot'); await k.shake(b, 420, .07); write(`v${71 + i} trả lại 13:15`); await k.hop(b, { x: -2.3, y: Y, z: 2.5 }, 1.3, 620); badL.text('Viết tiếp đã').cls(''); continue;
        }
        k.hop(desk, {}, .07, 220); await k.wait(170); sealed[i] = true; k.puff([0, 1.4, Z], { n: 5, color: C.red, size: .05 }); write(`v${71 + i} ${WHO[i]}`); gate(1, 160); await k.wait(170); deliver(i); await k.wait(380); gate(0, 160);
      }
      await k.wait(600); shopL.text('Tiệm thật: ổn').cls('good'); k.note('Một người ở gần, gác đúng một cửa: chặn được bản dở mà cả đội không phải chờ.', 'good');
    });
    reset();

    return {
      fit: { center: [-.1, 1.15, 0], box: [9.9, 3, 5.8], az: .16, pol: 1.02, tall: { box: [9.5, 2.9, 5.6], az: .04, pol: .86 } },
      stats: [['wait', 'Phải chờ'], ['bad', 'Bản dở lọt'], ['log', 'Biết ai duyệt']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Ai gác cửa', options: [['free', 'Không ai gác'], ['board', 'Hội đồng họp'], ['one', 'Một đồng đội']], value: 'free' },
        { type: 'btn', id: 'go', label: 'Đưa 6 bản ra', main: true },
      ],
      hello: 'Trong 6 bản có một bản còn viết dở. Bấm “Đưa 6 bản ra” xem nó đi tới đâu.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ free: 'Có nút là bấm được. Không ai nhìn lại lần thứ hai.', board: 'Mọi bản đều phải chờ hội đồng họp vào thứ Tư.', one: 'Người viết không tự duyệt. Một đồng đội xem rồi mới mở cửa.' }[v]); } if (id === 'go') run(); },
      tick() { for (let i = 0; i < N; i++) if (sealed[i]) { const p = boxes[i].position; seal.set(i, p.x, p.y + .6, p.z); } },
    };
  },
};
