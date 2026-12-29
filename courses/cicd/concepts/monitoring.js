// Canh quầy sau khi bày mẻ mới: ai thấy chuyện trước, khách gọi điện, người trực hay cái máy.
const PRE = 10, N = 60, LINE = { ok: 400, tight: 260 }; // số phút trước lúc ra bản, số phút trên màn, vạch báo động (ms)
const ms = (i, slow) => { const r = Math.abs(Math.sin(i * 12.99) * 437.5) % 1; return slow ? 740 + r * 90 : (i < 10 ? i % 3 === 1 : i === 13 || i === 20) ? 292 : 180 + r * 50; };

export default {
  real: 'Nhìn khách ăn thử',
  map: [['Đồng hồ: khách chờ bao lâu', 'Metrics (độ trễ, tỉ lệ lỗi)'], ['Vạch “vừa đổi mẻ bánh”', 'Mốc ra bản trên biểu đồ'], ['Vạch đỏ hẹn từ trước', 'Ngưỡng báo động (alert)'], ['Tự bày lại mẻ cũ', 'Auto rollback']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bày mẻ bánh mới ra quầy rồi, cô chủ chưa về vội. Cô đứng nhìn xem khách có nhăn mặt, hàng có dài ra không. Thấy lạ là cất mẻ mới, bày lại mẻ cũ, không đợi ai gọi điện mắng.',
  kid: ['Cô nếm kỹ trong bếp rồi, sao còn phải đứng nhìn ạ?',
    ['Vì trong bếp chỉ có mình cô nếm. Ra quầy là gặp cả trăm người, mỗi người một kiểu.', '“Có bạn còn chấm bánh với nước mắm!”'],
    ['Vì phải so metrics sau deploy với bản cũ, vượt ngưỡng alert thì rollback tự động.', '“A-lớt là gì ạ?” Đúng, mà Na không thấy cái quầy đâu. Kể chuyện cô chủ đứng nhìn hàng khách đi.'],
    ['Vì bánh cứ bày ra quầy là đổi vị, nên nếm ở trong bếp thì chẳng có ích gì cả.', '“Vậy khỏi nếm luôn hả cô?” Không, vẫn phải nếm. Chỉ là nếm trong bếp chưa đủ.']],
  gaps: [
    ['Đứng nhìn cả ngày thì mỏi lắm, ai làm nổi ạ?', 'Để máy nhìn giúp. Hẹn trước một vạch, khách chờ lâu quá vạch đó thì máy tự bày lại mẻ cũ.', 'Chọn “Máy tự lùi”, bấm “Ra bản mới”.'],
    ['Đặt cái vạch thật sát cho chắc ăn được không?', 'Không. Khách nhích đông một chút là chuông kêu. Kêu bậy vài lần thì chẳng ai chạy ra nữa.', 'Chọn “Vạch sát quá”, bấm “Ra bản mới”.'],
    ['Sao biết là tại mẻ mới mà không phải tại trời mưa?', 'Nhìn lúc bắt đầu xấu đi. Xấu ngay sau khi đổi mẻ, mà quầy bên cạnh bày mẻ cũ vẫn ổn, thì là tại mẻ mới.'],
  ],
  when: ['Sau mọi lần ra bản, nhất là khi ra nhiều lần mỗi ngày', 'Đang canary: so nhóm bản mới với nhóm bản cũ', 'Muốn lùi ngay, không chờ có người thức dậy'],
  cost: ['Phải chọn vài số đo sát với khách, đo tất cả thì loạn', 'Vạch sát quá thì báo bậy, rộng quá thì báo trễ', 'Ít khách thì số liệu chưa đủ để kết luận'],
  numbers: [['Sự cố đến từ thay đổi', '~70% (Google SRE)'], ['Canary 5% khách, hỏng 20%', 'cả tiệm chỉ thấy 1% lỗi'], ['Khách gọi mới biết', '50 phút'], ['Máy tự so, tự lùi', '~2 phút']],
  say: 'Với tôi, cài xong bản mới chưa phải là xong. Tôi so tỉ lệ lỗi, độ trễ và số đơn của bản mới với bản cũ, ngưỡng đặt từ trước, vượt là tự rollback rồi mới đi tìm nguyên nhân.',
  deep: [
    ['Vì sao phải so với bản cũ mà không nhìn số của cả tiệm?', 'Ví dụ của Google SRE: bản mới hỏng 20% số lượt nhưng chỉ nhận 5% khách, thì cả tiệm chỉ thấy 1% lỗi, rất dễ bỏ qua. So riêng nhóm canary với nhóm giữ nguyên (control) thì lộ ra ngay.'],
    ['Nên canh những số nào?', 'Số mà khách cảm thấy: tỉ lệ lỗi, độ trễ của nhóm chậm nhất (p95), và một số của việc kinh doanh như đơn mỗi phút. CPU cao mà khách vẫn ổn thì chưa cần lùi.'],
    ['Tự lùi khi số xấu đi có tên gọi không?', 'Trong bài về canary, Martin Fowler nhắc tới tên “cluster immune system”: số đo xấu đi thì hệ thống tự đưa khách về bản cũ, giống cơ thể tự chống bệnh.'],
  ],
  quiz: [
    { q: 'Ra bản lúc 14:00. Từ 14:01, tỉ lệ lỗi nhảy từ 0,2% lên 3%. Làm gì trước?', a: ['Đọc log tìm dòng code sai', 'Lùi về bản cũ', 'Thêm server cho đỡ tải'], ok: 1, why: 'Hỏng ngay sau khi ra bản thì nghi bản đó trước tiên. Lùi để cứu khách, rồi mới thong thả tìm lỗi.' },
    { q: 'Bản mới nhận 5% khách và làm hỏng 20% số lượt của nhóm đó. Biểu đồ lỗi chung của tiệm nhích lên bao nhiêu?', a: ['Khoảng 1%', 'Khoảng 20%', 'Khoảng 5%'], ok: 0, why: '20% của 5% là 1%. Nhìn chung thì gần như không thấy gì, nên phải xem riêng nhóm dùng bản mới.' },
    { q: 'Chuông báo kêu 15 lần mỗi ngày, 14 lần chạy ra chẳng có gì. Nên làm gì?', a: ['Cử thêm người ngồi nghe cho đủ', 'Tắt chuông, có gì khách sẽ gọi', 'Nới vạch, vượt vài phút liền mới kêu'], ok: 2, why: 'Kêu bậy nhiều thì lúc cháy thật cũng không ai ra. Vạch phải cao hơn nhịp lên xuống bình thường.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, px = i => -3.86 + i * .131, B = 1.56, hy = v => v / 800 * 1.75, M = new k.THREE.Matrix4();
    k.platform(11, 6.4, '#f1e2c8', .14);
    const board = k.build([[G.box(8.8, 2.75, .16, .08), C.wood, 0, 2.56, 0], [G.box(8.5, 2.45, .04, .05), C.navy, 0, 2.56, .08], [G.box(7.9, .03, .02, .01), C.steel, 0, 1.52, .11], ...[-3.6, 3.6].map(x => [G.box(.2, 1.4, .2, .04), C.woodDark, x, .7, -.05])]); board.position.set(0, Y, -2.1);
    const bars = k.many(G.box(.1, 1, .05, .02), N, { glow: true }), bar = (i, v, c) => { M.makeScale(1, Math.max(v, .001), 1).setPosition(px(i), Y + B + v / 2, -1.96); bars.mesh.setMatrixAt(i, M); bars.mesh.instanceMatrix.needsUpdate = true; if (c) bars.color(i, c); };
    const line = k.mesh(G.box(8, .035, .03, .01), C.red, { emissive: C.red, glow: .6 }), mark = k.mesh(G.box(.045, 2.2, .03, .01), C.yellow, { emissive: C.yellow, glow: .6 }); mark.position.set(px(PRE) - .065, Y + 2.61, -1.92);
    // Quầy thật và khách
    const till = k.build([[G.box(3.4, .8, .9, .06), C.wood, 0, .4, 0], [G.box(3.6, .1, 1.05, .04), C.woodDark, 0, .84, 0]]); till.position.set(2.7, Y, .1);
    const cakes = [[C.pink, 1.6], [C.pink, 2.7], [C.pink, 3.8]].map(([c, x]) => { const a = k.cake(c), b = k.cake(C.yellow); a.position.set(x, Y + .89, .1); b.position.copy(a.position); return [a, b]; });
    const n = 8, folk = k.crowd(n), COL = [C.sky, C.mint, C.purple, C.yellow, C.sky, C.mint, C.purple, C.yellow]; for (let i = 0; i < n; i++) folk.set(i, 1.15 + (i % 4) * 1.02 + (i > 3 ? .3 : 0), i > 3 ? 1.95 : 1.15, Math.PI, .92, Y);
    // Góc người canh
    const desk = k.build([[G.box(1.3, .72, .8, .05), C.white, 0, .36, 0], [G.box(1.4, .08, .9, .03), C.blue, 0, .76, 0]]); desk.position.set(-1.7, Y, 1); const phone = k.phone(C.sky); phone.scale.setScalar(.7); phone.position.set(-1.95, Y + .8, 1.05);
    const bell = k.build([[G.cyl(.24, .26, .06), C.woodDark, 0, .03, 0], [G.dome(.21), C.yellow, 0, .06, 0, { f: 'metal' }], [G.sph(.05), C.red, 0, .29, 0]]); bell.position.set(-1.35, Y + .8, 1.05);
    const guard = k.person(C.orange, { hat: 'cap' }); guard.scale.setScalar(1.1); guard.position.set(-3.3, Y, .9);
    const robot = k.build(() => [[G.cyl(.34, .42, .16, 24), C.steel, 0, .08, 0], [G.box(.9, .72, .62, .14), C.sky, 0, .56, 0], [G.box(.84, .56, .58, .14), C.white, 0, 1.3, 0], [G.box(.64, .3, .04, .08), C.dark, 0, 1.3, .29], [G.sph(.06, 10), C.mint, -.15, 1.31, .32, { f: 'glow' }], [G.sph(.06, 10), C.mint, .15, 1.31, .32, { f: 'glow' }], [G.sph(.08, 12), C.red, 0, 1.68, 0], [G.cyl(.09, .09, .12, 12), C.steel, 0, .97, 0]], 'watchbot'); robot.position.set(-3.3, Y, .9); robot.rotation.y = .5;

    let who = 'none', lv = 'ok';
    k.explain(board, 'Khách chờ bao lâu', 'mỗi cột là một phút, cột cao là trang tìm bánh mở chậm.', { y: 4.1, x: -2.6 });
    const markL = k.label(mark, 'Ra bản v42', { y: 1.15, tone: 'yel' }), lineL = k.explain(line, 'Vạch báo động', 'hẹn từ trước: vượt vạch là có chuyện, khỏi cãi nhau lúc đang cháy.', { x: 3.3, y: .1, tone: 'hot' });
    const shopL = k.explain(till, 'Quầy thật', 'nơi khách dùng app mỗi ngày. Test xanh rồi vẫn có thể hỏng ở đây.', { y: 1.95 }), guardL = k.explain(guard, 'Người trực', 'liếc màn hình khi rảnh. Mười hai lần ra bản một ngày thì mỏi.', { y: 1.5 }), botL = k.explain(robot, 'Máy canh', 'so từng phút với lúc trước khi ra bản, quá vạch hai phút liền thì tự lùi.', { y: 1.95 }), telL = k.label(phone, '“Sao chậm vậy?”', { y: .8, tone: 'hot' });
    k.explain(bell, 'Chuông', 'kêu đúng thì có người chạy ra. Kêu bậy hoài thì ai cũng tắt đi.', { y: .5 }).show(false);
    const cake = v => { cakes.forEach(([a, b]) => { a.visible = !v; b.visible = v; }); };
    const mood = m => { for (let i = 0; i < n; i++) folk.color(i, i < m ? C.red : COL[i]); shopL.text(m ? 'v42: chậm gấp 4' : `Quầy bán ${cakes[0][1].visible ? 'v42' : 'v41'}`).cls(m ? 'hot' : ''); };
    const reset = () => {
      const on = who !== 'none', y = Y + B + hy(LINE[lv]); for (let i = 0; i < N; i++) bar(i, .001, C.mint); line.visible = on; line.position.set(0, y, -1.9); lineL.show(on); mark.visible = false; markL.show(false).text('Ra bản v42').cls('yel');
      guard.visible = who === 'eye'; guardL.show(who === 'eye').text('Người trực').cls(''); guard.rotation.set(0, 2.7, 0); robot.visible = who === 'bot'; botL.show(who === 'bot').text('Máy canh').cls(''); bell.visible = on; bell.position.x = -1.35; telL.show(false); phone.rotation.z = 0; phone.position.x = -1.95; cake(false); mood(0); k.stat('t', '–'); k.stat('hurt', 0); k.stat('fake', 0);
      for (let i = 0; i < PRE; i++) bar(i, hy(ms(i)), C.mint);
    };
    const ring = () => { k.shake(bell, 300, .07); k.puff([-1.35, 1.35, 1.05], { n: 6, color: C.yellow }); };
    const ship = () => k.run(async () => {
      reset(); const top = LINE[lv], tight = lv === 'tight' && who !== 'none', slow = !(tight && who === 'bot'), eye = tight ? 35 : 10; let fake = 0, over = 0, back = 0, hurt = 0; for (let i = 0; i < PRE; i++) bar(i, .001);
      const alarm = () => { fake++; ring(); k.stat('fake', fake, 'bad'); };
      k.note(tight ? 'Vạch đặt sát rạt. Khách hơi đông một chút là chuông đã kêu.' : 'Tiệm đang chạy bản cũ, trang tìm bánh mở nhanh.', tight ? 'bad' : '');
      for (let i = 0; i < N; i++) {
        const m = i - PRE, bad = slow && m >= 0 && !back, v = ms(i, bad), red = v > (who === 'none' ? 400 : top); bar(i, hy(v), red ? C.red : C.mint);
        if (!m) { mark.visible = true; markL.show(true); cake(true); mood(0); k.puff([2.7, 1.6, .3], { n: 12, color: C.yellow }); k.note(slow ? 'Ra bản v42. Test xanh, máy vẫn chạy, nhưng trang mở chậm gấp 4.' : 'Ra bản v42. Lần này bản mới tốt thật.'); }
        if (bad) { hurt += 4; k.stat('hurt', hurt, hurt > 60 ? 'bad' : 'warn'); mood(Math.min(n, 1 + (m / 6 | 0))); }
        if (red && !bad && who !== 'none' && !back) alarm();
        over = red ? over + 1 : 0;
        if (tight && who === 'eye' && m === 3) { guardL.text('Tắt chuông rồi').cls('off'); guard.rotation.y = .4; k.note('Chuông kêu bậy hoài, người trực tắt luôn. Lần này là thật thì không ai nghe.', 'bad'); }
        if (who === 'bot' && !back && m > 0 && over >= (tight ? 1 : 2)) { back = m; k.stat('t', tight ? 'báo nhầm' : `${m + 1} phút`, tight ? 'bad' : 'good'); ring(); k.shake(robot, 300, .05); botL.text(tight ? 'Lùi oan' : 'Đã lùi về v41').cls(tight ? 'hot' : 'good'); k.note(tight ? 'Một nhịp đông khách chạm vạch, máy tưởng hỏng nên lùi.' : 'Hai phút liền vượt vạch. Máy tự bày lại bản cũ, không chờ ai.', tight ? 'bad' : ''); await k.wait(900); }
        if (who === 'eye' && m === eye) { k.stat('t', `${eye} phút`, tight ? 'bad' : 'warn'); guardL.text('Ơ, cột đỏ!').cls('hot'); guard.rotation.y = 2.7; k.shake(guard, 400, .05); k.note(`Phút thứ ${eye}, người trực nhìn lên và thấy cột đỏ từ đúng lúc ra bản.`); await k.wait(1000); }
        if (who === 'eye' && m === eye + 3) { back = m; guardL.text('Đã lùi về v41').cls('good'); }
        if (back === m && m > 0) { cake(false); mood(0); markL.text(tight && who === 'bot' ? 'v42 bị lùi oan' : 'v42 đã lùi').cls('off'); k.puff([2.7, 1.6, .3], { n: 10, color: C.mint }); }
        if (back && m > back + 8) break; await k.wait(who === 'bot' ? 120 : 80);
      }
      if (who === 'none') { telL.show(true); k.shake(phone, 900, .08); k.stat('t', '50 phút', 'bad'); k.note(`50 phút sau khách gọi mắng, bạn mới biết. Cột đỏ nằm đó mà không ai nhìn.`, 'bad'); return; }
      k.note(tight ? (who === 'bot' ? 'Bản tốt mà bị lùi. Vạch phải cao hơn nhịp lên xuống bình thường.' : 'Chuông kêu bậy còn tệ hơn không có chuông. Vạch phải vừa tầm.') : who === 'bot' ? `Chỉ ${hurt} khách phải chờ. Khách chưa kịp gọi thì bản cũ đã chạy lại.` : 'Đỡ hơn chờ khách gọi, nhưng phải có người nhìn đúng lúc.', tight ? 'bad' : who === 'bot' ? 'good' : '');
    });
    reset();

    return {
      fit: { center: [0, 1.9, 0], box: [9.7, 4, 4.4], az: .13, pol: 1.13, tall: { center: [0, 1.75, .2], box: [9.2, 4, 4.4], az: 0, pol: 1.06 } },
      stats: [['t', 'Phát hiện sau'], ['hurt', 'Khách phải chờ'], ['fake', 'Báo bậy']],
      controls: [
        { type: 'seg', id: 'who', options: [['none', 'Không canh'], ['eye', 'Có người canh'], ['bot', 'Máy tự lùi']], value: 'none' },
        { type: 'btn', id: 'go', label: 'Ra bản mới', main: true },
        { type: 'seg', id: 'lv', label: 'Vạch báo động', options: [['ok', 'Vạch vừa tầm'], ['tight', 'Vạch sát quá']], value: 'ok' },
      ],
      hello: 'Bản v42 bị chậm mà chưa ai biết. Bấm “Ra bản mới” xem bao lâu mới có người hay.',
      on(id, v) {
        if (id === 'who') { who = v; k.run(async () => reset()); k.note({ none: 'Ra bản xong là đi về. Có gì thì khách gọi.', eye: 'Có người ngồi nhìn màn hình, nghe chuông thì ngó lên.', bot: 'Máy so từng phút với lúc trước khi ra bản, xấu thì tự lùi.' }[v]); }
        if (id === 'lv') { lv = v; k.run(async () => reset()); k.note(who === 'none' ? 'Chưa có ai canh thì vạch đặt đâu cũng vậy. Chọn người hoặc máy canh trước đã.' : v === 'ok' ? 'Vạch cao hơn nhịp bình thường, chỉ chạm khi có chuyện thật.' : 'Vạch nằm sát nhịp bình thường. Ra bản thử xem chuông kêu mấy lần.'); }
        if (id === 'go') ship();
      },
    };
  },
};
