// Băng chuyền qua dàn robot nếm: mỗi con chỉ nếm đúng một vị. Không có robot thì khách là người nếm.
import { makeNode } from '../world/models.js';

export default {
  real: 'Robot nếm bánh',
  map: [['Một robot nếm một vị', 'Một test kiểm một việc'], ['Bánh dở thì băng chuyền dừng', 'Test đỏ thì bản đó không ra'], ['Khách ăn trúng rồi nhăn mặt', 'Lỗi lọt tới production'], ['Thêm robot cho vị mới', 'Viết test cho lỗi vừa lọt']],
  plain: 'Đổi chút đường mà bánh lại mặn, không ai ngờ. Nên trước khi bày ra quầy, mẻ nào cũng có robot nếm đủ vị: ngọt, mặn, mềm. Vị nào dở thì giữ lại, khách không phải ăn.',
  kid: ['Có robot nếm rồi thì bánh không bao giờ dở nữa hả?',
    ['Vẫn có thể dở. Robot chỉ nếm những vị mình dặn, vị chưa dặn thì nó bỏ qua.', '“Vậy phải dặn nó nếm cả vị cay nữa!”'],
    ['Không, test pass chỉ chứng minh các case đã viết, không chứng minh hết bug.', '“Tét-pát là gì ạ?” Đúng, mà toàn tên gọi. Kể con robot chỉ biết nếm vị mình dặn đi.'],
    ['Đúng rồi, robot đã gật đầu là chắc chắn ngon, không cần ai để ý thêm nữa.', '“Lỡ bánh có vị lạ thì sao ạ?” Robot không biết vị lạ. Nó chỉ nếm đúng thứ đã được dặn.']],
  gaps: [
    ['Không có robot thì ai nếm?', 'Khách. Mà khách nếm trúng bánh dở thì cả buổi tối không bán được gì.', 'Chọn “Không test” và “Lỗi quen”, bấm “Đẩy bản mới”.'],
    ['Bánh dở theo kiểu chưa ai nghĩ tới thì sao?', 'Thì lọt. Nhưng chỉ một lần thôi: dặn thêm robot nếm đúng kiểu đó, lần sau là chặn được.', 'Chọn “Có test” và “Lỗi lạ”, bấm “Đẩy bản mới”, rồi “Thêm test”.'],
    ['Sao không nhờ người nếm cho chắc?', 'Người nếm kỹ được vài lần đầu, rồi chán và bỏ sót. Robot nếm lần thứ một trăm vẫn kỹ như lần đầu.'],
  ],
  when: ['Chỗ hỏng là mất tiền: giỏ hàng, thanh toán', 'Lỗi đã từng xảy ra một lần', 'Nhiều người cùng sửa một app'],
  cost: ['Viết và sửa test cũng tốn giờ như viết code', 'Test chậm quá thì ai cũng tìm cách bỏ qua', 'Xanh hết vẫn chưa chắc là không còn lỗi'],
  numbers: [['Kết quả nên có trong', 'dưới 10 phút'], ['Gợi ý chia test (Google)', '70/20/10'], ['Mỗi lỗi lọt tới khách', 'thêm 1 test']],
  say: 'Tôi viết test cho luồng ra tiền trước: giỏ hàng, thanh toán. Lỗi nào lọt tới khách thì tôi viết một test tái hiện đúng lỗi đó rồi mới sửa, để nó không quay lại.',
  deep: [
    ['70/20/10 nghĩa là gì?', 'Google gợi ý như một điểm bắt đầu: 70% unit test, 20% integration test, 10% test chạy cả app từ đầu tới cuối. Không phải luật, ý chính là test nhỏ và nhanh phải đông nhất.'],
    ['Càng nhiều test càng tốt phải không?', 'Không hẳn. Theo DORA, một bộ test nhỏ mà đáng tin hơn hẳn hàng trăm test lúc xanh lúc đỏ. Đỏ hoài không lý do thì chẳng ai nhìn nữa.'],
    ['Test chạy cả app thấy lỗi mà unit test vẫn xanh thì sao?', 'Viết thêm một test nhỏ ở tầng dưới cho đúng lỗi đó. Lần sau nó báo nhanh hơn và chỉ rõ chỗ hỏng hơn.'],
  ],
  quiz: [
    { q: 'Bình sửa nút giỏ hàng, test thanh toán đỏ. Làm gì?', a: ['Xóa test đó, vì Bình đâu có sửa thanh toán', 'Cứ ra bản cho kịp, tối về xem lại sau', 'Dừng lại, tìm vì sao thanh toán hỏng theo'], ok: 2, why: 'Test đỏ đang làm đúng việc của nó: báo một chỗ không ai ngờ cũng hỏng theo.' },
    { q: '200 test xanh hết, khách vẫn báo bánh hiện giá 0 đồng. Kết luận nào đúng?', a: ['Chưa có test nào kiểm chỗ hiện giá', 'Test xanh hết nghĩa là khách nhìn nhầm', 'Bộ test này vô dụng, nên bỏ hết đi'], ok: 0, why: 'Test chỉ bắt được thứ nó được viết để bắt. Viết thêm test cho chỗ hiện giá rồi mới sửa.' },
    { q: 'Bạn chỉ có một ngày để viết test cho app bán bánh. Viết cho chỗ nào trước?', a: ['Trang giới thiệu tiệm, vì nó ngắn nhất', 'Đặt bánh và trả tiền, vì hỏng là mất đơn', 'Mỗi file một test, chia đều cho công bằng'], ok: 1, why: 'Bắt đầu từ chỗ hỏng thì đau nhất. Phần còn lại thêm dần, mỗi lần có lỗi lọt là một test mới.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, BY = Y + .92, CHECK = ['Đăng nhập', 'Giỏ hàng', 'Thanh toán', 'Giá bánh'], RX = [-2.2, -.85, .5, 1.85], END = 2.75, CREAM = [C.pink, C.yellow, C.sky, C.purple];
    k.platform(10, 5.4, '#e9d3ae', Y);
    // Băng chuyền
    const belt = k.build([[G.box(6.8, .16, 1, .05), C.dark, 0, .78, 0], [G.box(6.8, .14, .08, .03), C.yellow, 0, .86, .52], [G.box(6.8, .14, .08, .03), C.yellow, 0, .86, -.52], ...[-3, -1, 1, 3].map(x => [G.box(.14, .72, .8, .03), C.steel, x, .36, 0])]); belt.position.set(-.15, Y, .3); k.tap(belt, () => k.note('Băng chuyền: đường từ code của Bình tới tay khách. Chỗ nào không có ai canh thì lỗi đi thẳng.'));
    const cleats = k.many(G.box(.05, .03, .86, .01), 13, { color: C.steel });
    const dev = k.person(C.sky, { hair: '#6b4a3a' }); dev.position.set(-4.2, Y, .3); dev.rotation.y = 1.3; dev.scale.setScalar(1.25);
    k.explain(dev, 'Bình', () => bug === 'pay' ? 'chỉ sửa nút giỏ hàng, không ngờ thanh toán hỏng theo.' : bug === 'odd' ? 'đổi cách tính khuyến mãi, bánh hiện giá 0 đồng.' : 'sửa nút giỏ hàng, lần này không hỏng gì.', { y: 1.65 });
    // 4 robot, mỗi con giữ một bảng tên và một đèn
    const bots = CHECK.map((t, i) => {
      const b = makeNode(k, { k: 'bot' }), s = k.sign(t, 1.28, .42, { size: .25 }), l = k.mesh(G.sph(.16), C.gray), g = k.group(b); g.position.set(RX[i], Y, -1.25); b.scale.setScalar(.95); s.position.set(RX[i], Y + .36, .87); l.position.set(RX[i], Y + 2.15, -1.25);
      k.tap(g, () => k.note(`Test “${t.toLowerCase()}”: chỉ kiểm đúng chuyện này, chuyện khác nó không biết.`)); return { g, b, s, l };
    });
    const botL = k.explain(bots[0].g, 'Test tự động', () => on ? 'mỗi robot chỉ nếm đúng một vị đã dặn. Vị khác thì nó không biết.' : 'chưa ai viết. Bản mới đi thẳng tới khách.', { y: 2.55 });
    // Bản mới: chiếc bánh 4 vị, nhìn ngoài không thấy lỗi
    const cake = k.build([[G.cyl(.5, .5, .06, 28), C.steel, 0, .03, 0], [G.cyl(.42, .42, .3, 28), '#ffe1c2', 0, .21, 0], [G.cyl(.43, .43, .08, 28), C.pink, 0, .38, 0], ...CREAM.map((c, i) => [G.sph(.11, 12), c, Math.cos(i * 1.57 + .78) * .24, .47, Math.sin(i * 1.57 + .78) * .24])]); k.tap(cake, () => k.note('Bản mới: nhìn ngoài y như mọi hôm. Có hỏng gì thì phải thử mới biết.'));
    const wrong = k.sign('', 1.5, .42, { bg: C.red, fg: '#ffffff', size: .24 });
    const guests = k.crowd(5, [C.yellow, C.pink, C.white, C.orange, C.purple]), BODY = [C.yellow, C.pink, C.white, C.orange, C.purple], spot = i => i < 3 ? [3.75, -.75 + i * .95] : [4.4, -.3 + (i - 3) * .95];
    const guestL = k.explain([4.1, Y + 1.5, -.75], 'Khách', () => on ? 'chỉ gặp những lỗi mà chưa test nào canh.' : 'đang làm công việc của test mà không ai trả lương.');

    let on = false, bug = 'pay', extra = false, leaked = false, roll = 0;
    const lamp = (i, c) => { const m = bots[i].l.material; m.color.set(c); m.emissive.set(c === C.gray ? '#000' : c); m.emissiveIntensity = .4; if (c !== C.gray) k.pop(bots[i].l); };
    const live = i => on && (i < 3 || extra), bad = () => ({ pay: 2, odd: 3 })[bug] ?? -1, total = () => on ? (extra ? 4 : 3) : 0;
    const roster = () => { bots.forEach((b, i) => { const a = live(i), show = i < 3 || extra; b.g.visible = b.s.visible = show; b.l.visible = a; k.state(b.b, a ? null : 'dim'); b.s.material.opacity = a ? 1 : .45; }); botL.cls(on ? '' : 'off').text(on ? 'Test tự động' : 'Chưa có test'); k.stat('n', on ? total() + ' cái' : 'Chưa có'); };
    const set = x => cake.position.set(x, BY, .3), slide = (x, ms) => { const a = cake.position.x; return k.tween(ms, t => { set(a + (x - a) * t); roll += .012; }, k.ease.lin); };
    const reset = () => { leaked = false; set(-3.1); cake.visible = true; cake.scale.setScalar(1.1); k.state(cake, null); wrong.visible = false; bots.forEach((b, i) => { lamp(i, C.gray); b.l.scale.setScalar(1); b.g.position.set(RX[i], Y, -1.25); }); roster(); for (let i = 0; i < 5; i++) { guests.set(i, ...spot(i), -Math.PI / 2, 1, Y); guests.color(i, BODY[i]); } guestL.text('Khách').cls(''); k.stat('hurt', '–'); k.stat('t', '–'); };
    const mark = (t, x) => { wrong.set(t); wrong.visible = true; wrong.position.set(x, BY + 1.05, .5); k.pop(wrong); };
    const go = () => k.run(async () => {
      reset(); const b = bad(); k.note(bug === 'odd' ? 'Bình đổi cách tính khuyến mãi, rồi đẩy bản mới.' : 'Bình sửa nút giỏ hàng, rồi đẩy bản mới.'); k.shake(dev, 400, .04); await k.wait(500);
      if (!on) { k.note('Không ai thử lại. Bánh nhìn ngoài vẫn đẹp, đi thẳng tới khách.'); await slide(END, 2600); }
      else for (let i = 0; i < 4; i++) {
        if (!live(i)) continue;
        await slide(RX[i], 520); k.move(bots[i].g, { z: -.95 }, 160); await k.wait(260); await k.hop(bots[i].g, { z: -1.25 }, .18, 260);
        if (i !== b) { lamp(i, C.mint); k.stat('n', `${i + 1}/${total()} xanh`, 'good'); continue; }
        lamp(i, C.red); k.stat('n', '1 đỏ', 'bad'); k.state(cake, 'hot'); mark(i === 2 ? 'Thanh toán hỏng' : 'Giá 0 đồng', RX[i]); k.puff([RX[i], 2, .3], { n: 12, color: C.red }); k.stat('hurt', '0/5', 'good'); k.stat('t', '~1 phút', 'good'); await k.wait(900);
        k.note(i === 2 ? 'Test đỏ, băng chuyền dừng. Bình biết sau ~1 phút, khách không hề biết.' : 'Lỗi cũ quay lại, và lần này có người canh. Khách không hề biết.', 'good'); return;
      }
      if (on) { k.note(`${total()} test xanh hết. Cho ra quầy.`); await slide(END, 600); } await k.wait(700);
      if (b < 0) { for (let i = 0; i < 5; i++) guests.color(i, C.mint); guestL.text('Ngon!').cls('good'); k.puff([4, 1.4, .3], { n: 18, color: [C.mint, C.yellow, C.pink] }); k.stat('hurt', '0/5', 'good'); k.stat('t', on ? '~1 phút' : 'Không biết', on ? 'good' : 'warn'); k.note(on ? 'Thử lại hết trong ~1 phút, xanh cả. Giờ mới dám ra bản.' : 'Lần này may, không hỏng gì. Nhưng trước khi ra bản thì không ai chắc.', on ? 'good' : ''); return; }
      leaked = true; k.state(cake, 'hot'); mark(b === 2 ? 'Thanh toán hỏng' : 'Giá 0 đồng', END - .1); for (let i = 0; i < 5; i++) guests.color(i, C.red); k.puff([4, 1.4, .3], { n: 16, color: C.red }); guestL.text(b === 2 ? 'Kẹt lúc trả tiền' : 'Bánh 0 đồng à?').cls('hot'); k.stat('hurt', '5/5', 'bad'); k.stat('t', '~1 buổi tối', 'bad');
      k.note(!on ? 'Khách là người thử đầu tiên. Cả buổi tối không bán được cái bánh nào.' : 'Ba test xanh hết mà lỗi vẫn lọt: chưa test nào canh giá. Bấm “Thêm test”.', 'bad');
    });
    const write = () => {
      if (!on) return k.note('Chưa có robot nào cả. Chọn “Có test” trước đã.');
      if (extra) return k.note('Test canh giá bánh có rồi. Bấm “Đẩy bản mới” xem nó bắt được không.');
      if (!leaked || bug !== 'odd') return k.note('Ba test này canh ba chỗ quan trọng nhất. Thử “Lỗi lạ” xem có lọt không.');
      k.run(async () => { extra = true; reset(); k.pop(bots[3].g); k.puff([RX[3], 1.5, -1], { n: 14, color: [C.mint, C.yellow] }); await k.wait(500); k.note('Thêm một robot chỉ canh giá bánh. Bấm “Đẩy bản mới” với đúng lỗi đó xem.', 'good'); });
    };
    reset();

    return {
      fit: { center: [0, 1.25, .1], box: [9.7, 3.2, 4.8], az: .08, pol: 1.06, tall: { center: [0, 1.15, .3], box: [9.4, 3, 4.2], az: 0, pol: 1 } },
      stats: [['hurt', 'Khách dính lỗi'], ['t', 'Biết lỗi sau'], ['n', 'Test']],
      controls: [
        { type: 'seg', id: 'on', options: [['no', 'Không test'], ['yes', 'Có test']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Đẩy bản mới', main: true },
        { type: 'seg', id: 'bug', label: 'Bản mới có lỗi gì', options: [['pay', 'Lỗi quen'], ['odd', 'Lỗi lạ'], ['none', 'Không lỗi']], value: 'pay' },
        { type: 'btn', id: 'add', label: 'Thêm test' },
      ],
      hello: 'Bình vừa sửa nút giỏ hàng. Bấm “Đẩy bản mới” xem ai là người phát hiện lỗi.',
      on(id, v) { if (id === 'on') { on = v === 'yes'; extra = false; k.run(async () => reset()); k.note(on ? 'Ba robot, mỗi con canh đúng một chỗ.' : 'Không ai canh băng chuyền.'); } if (id === 'bug') { bug = v; k.run(async () => reset()); k.note({ pay: 'Sửa giỏ hàng, thanh toán hỏng theo. Kiểu lỗi này nhóm từng gặp rồi.', odd: 'Bánh hiện giá 0 đồng. Kiểu lỗi chưa ai nghĩ tới.', none: 'Bản này sạch lỗi. Nhưng làm sao biết chắc?' }[v]); } if (id === 'go') go(); if (id === 'add') write(); },
      tick() { const s = roll % .53; for (let i = 0; i < 13; i++) cleats.set(i, -3.5 + i * .53 + s, Y + .875, .3); },
    };
  },
};
