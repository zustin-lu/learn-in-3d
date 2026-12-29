// Mười lần chạy cùng một bài test: hàng đèn lúc xanh lúc đỏ, và ba cách đối xử với nó.
import { makeNode } from '../world/models.js';
const T = [1.2, 1.6, 2.5, 1.4, 1.1, 2.8, 1.7, 1.3, 2.3, 1.5], N = T.length, BUG = 6; // giây trang tải xong mỗi lần; lần có lỗi thật

export default {
  real: 'Chuông báo cháy kêu bậy',
  map: [['Chuông kêu dù không có cháy', 'Test đỏ dù code không đổi'], ['Bấm tắt rồi ngủ tiếp', 'Bấm chạy lại tới khi xanh'], ['Tháo xuống, giao thợ, hẹn ngày', 'Cách ly (quarantine) có hạn'], ['Cháy thật mà ai cũng nằm im', 'Lỗi thật lọt tới khách']],
  plain: 'Chuông báo cháy cứ kêu bậy thì vài hôm là cả nhà nằm im, kể cả lúc cháy thật. Đừng tập lờ nó đi. Tháo ra để riêng, gọi thợ sửa, hẹn ngày gắn lại. Có vậy chuông kêu mới có người chạy.',
  kid: ['Kêu bậy thì bấm tắt, kêu nữa thì tắt nữa, có sao đâu ạ?',
    ['Tắt quen tay rồi thì hôm cháy thật cũng tắt luôn, mà hôm đó mới là hôm cần nghe.', '“Vậy phải sửa cái chuông, đừng sửa cái tai!”'],
    ['Rerun tới khi xanh sẽ che race condition thật, nên phải quarantine cái flaky test.', '“Ờ… phờ-lây-ki là bánh gì ạ?” Đúng, mà Na không hiểu. Kể chuyện hôm cháy thật đi.'],
    ['Có sao chứ, bấm tắt nhiều quá thì cái chuông nó giận, hôm sau nó kêu to gấp đôi.', '“Chuông biết giận ạ?” Không. Người mới là thứ thay đổi: nghe kêu bậy riết rồi không tin nữa.']],
  gaps: [
    ['Sao cùng một cái chuông mà lúc kêu lúc không?', 'Vì có thứ bên ngoài lúc nhanh lúc chậm. Nó chỉ chờ đúng hai giây, hôm nào chậm hơn là nó la.', 'Chọn “Kệ nó” và “Code tốt”, bấm “Chạy 10 lần”.'],
    ['Tháo chuông ra thì lỡ cháy thật lúc đó thì sao?', 'Chỗ đó tạm thời không ai canh, nên phải hẹn ngày gắn lại thật gần. Để quên luôn thì thà đừng tháo.', 'Chọn “Cách ly và sửa” và “Có lỗi thật”, bấm “Chạy 10 lần”.'],
    ['Vậy có bao giờ được bấm chạy lại không?', 'Được, nếu có ghi lại là cái nào hay kêu bậy để đem đi sửa. Bấm rồi quên thì không.'],
  ],
  when: ['Test lúc xanh lúc đỏ dù không ai đổi code', 'Cả nhóm có thói quen bấm chạy lại khi thấy đỏ', 'Test phải chờ mạng, chờ trang tải hay chờ giờ giấc'],
  cost: ['Trong lúc cách ly, chỗ đó không có ai canh', 'Tìm nguyên nhân mất công, vì khó làm nó hỏng lại', 'Không hẹn ngày thì góc cách ly thành nghĩa địa test'],
  numbers: [['Lượt test chập chờn ở Google (2016)', '~1,5%'], ['Bài test từng có lúc chập chờn', 'gần 16%'], ['Đang xanh chuyển đỏ mà có test chập chờn', '~84%'], ['Góc cách ly nên giới hạn', 'vd. 8 bài hoặc 1 tuần']],
  say: 'Test chập chờn thì tôi tách ra góc cách ly ngay, giao cho một người và hẹn ngày. Rồi tìm nguyên nhân, hay gặp nhất là chờ cứng vài giây. Tôi không bấm chạy lại cho qua, vì nó che cả lỗi thật.',
  deep: [
    ['Nguyên nhân hay gặp nhất là gì?', 'Chờ cứng thay vì chờ đúng điều kiện, hai bài test dùng chung dữ liệu, gọi dịch vụ bên ngoài, phụ thuộc giờ giấc, và dùng tài nguyên xong không trả lại.'],
    ['Bỏ sleep 2 giây thì thay bằng gì?', 'Chờ tới khi điều kiện đúng, ví dụ tới khi nút “Trả tiền” hiện ra, kèm mức chờ tối đa. Trang nhanh thì qua liền, trang chậm vẫn chờ được, hỏng thật thì vẫn đỏ.'],
    ['Google cũng cho chạy lại, sao mình thì không nên?', 'Họ chạy lại nhưng có đếm: bài nào chập chờn quá mức thì công cụ tự đưa ra góc cách ly và mở việc cho người sửa. Chạy lại mà không ghi gì mới là giấu lỗi.'],
  ],
  quiz: [
    { q: 'Một bài test cứ 20 lần thì đỏ 2 lần, code vẫn vậy. Bạn làm gì?', a: ['Cho CI tự chạy lại ba lần', 'Tách ra, giao người sửa, hẹn ngày', 'Xóa bài test đó cho đỡ phiền'], ok: 1, why: 'Tách ra để cả nhóm tin đèn đỏ trở lại, có người và có ngày để nó không bị quên. Xóa luôn thì mất hẳn người canh.' },
    { q: 'Test bấm nút sau khi chờ đúng 2 giây, hôm mạng chậm thì đỏ. Sửa sao cho đúng?', a: ['Chờ tới khi nút hiện, có mức tối đa', 'Tăng lên chờ 10 giây cho chắc ăn', 'Chỉ chạy bài này lúc mạng nhanh'], ok: 0, why: 'Chờ cứng 10 giây thì lần nào cũng chậm, mà hôm chậm hơn nữa vẫn đỏ. Chờ đúng điều kiện thì vừa nhanh vừa chắc.' },
    { q: 'Góc cách ly có 60 bài test, nằm đó 8 tháng rồi. Chuyện gì đang xảy ra?', a: ['Bình thường, chúng đâu làm CI đỏ nữa', 'CI đang chạy nhanh hơn, nên để vậy', 'Có 60 chỗ hỏng mà không ai hay'], ok: 2, why: 'Test bị cách ly thì không chặn gì cả. Phải giới hạn số bài và ngày ở lại: sửa được thì đưa về, không thì bỏ và viết bài khác.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, DX = .66, X = i => -3.95 + i * DX, BZ = -.1, SC = .8, RED = i => T[i] > 2;
    k.platform(11.6, 6.4, '#f1e2c8', .14);
    // Mười lần chạy: cột là thời gian trang tải xong, đèn phía trước là kết quả
    k.build([[G.box(6.9, .1, 1, .05), '#fffdf7', -.98, .05, BZ], [G.box(6.9, .16, .62, .06), C.navy, -.98, .08, 1.15], [G.box(6.9, .1, .6, .05), '#dfe5dc', -.98, .05, 1.95]]).position.set(0, Y, 0);
    const col = k.many(G.box(.42, 1, .42, .04), N), lamp = k.many(G.sph(.22), N, { glow: .35 }), redo = k.many(G.sph(.17), N, { glow: .35 });
    const colL = k.explain(col.mesh, 'Trang tải', 'cột càng cao là lần đó trang tải càng lâu. Mỗi lần mỗi khác.', { x: X(1), y: 2.35, z: BZ });
    const lampL = k.explain(lamp.mesh, 'Kết quả', 'mỗi đèn là một lần chạy. Code của mười lần này giống hệt nhau.', { x: X(1), y: .1, z: 2.95 });
    // Vạch chờ: test chỉ chờ tới đây
    const line = k.group(k.mesh(G.box(6.9, .05, .95, .02), C.yellow, { opacity: .55 }), k.build([-3.42, 3.42].map(x => [G.box(.06, .16, 1, .02), C.orange, x, 0, 0])));
    const lineL = k.explain(line, 'Chờ cứng 2 giây', () => fixed ? 'nút hiện ra là bấm liền. Chỉ đỏ khi chờ quá lâu mà nút vẫn không có.' : 'hết 2 giây là bấm, dù trang chưa tải xong. Chậm hơn là đỏ.', { x: 2.6, y: .15 });
    const test = makeNode(k, { k: 'test' }), HOME = [3.55, -1.75], FIX = [4.15, .55]; test.scale.setScalar(.95);
    const testL = k.explain(test, 'Test: trả tiền', 'mở trang, chờ, rồi bấm nút “Trả tiền”.', { y: 1.85 });
    // Góc cách ly
    const cone = [G.cone(.17, .42, 16), C.orange, 0, 0, 0], pen = k.build([[G.box(2, .05, 1.7, .02), C.yellow, 0, .03, 0], [G.box(1.8, .06, 1.5, .02), '#fffdf7', 0, .035, 0], ...[[-1, .85], [1, .85], [-1, -.85], [1, -.85]].map(([x, z]) => [cone[0], cone[1], x, .26, z])]); pen.position.set(FIX[0], Y, FIX[1]);
    const penL = k.explain(pen, 'Góc cách ly', 'test nằm đây vẫn chạy nhưng không chặn ai. Có người giữ và có hạn.', { y: .05, z: 1.35 });
    const an = k.person(C.pink), team = k.person(C.mint); team.position.set(-4.95, Y, 1.4); team.rotation.y = .7;
    const teamL = k.label(team, '', { y: 1.35 }).show(false);

    let mode = 0, real = false, fixed = false;
    const mt = new k.THREE.Matrix4(), height = (i, f) => { const h = Math.max(T[i] * f, .02) * SC; col.mesh.setMatrixAt(i, mt.makeScale(1, h, 1).setPosition(X(i), Y + .1 + h / 2, BZ)); col.mesh.instanceMatrix.needsUpdate = true; };
    const level = s => { line.position.set(-.98, Y + .1 + s * SC, BZ); };
    const reset = () => {
      fixed = false; for (let i = 0; i < N; i++) { height(i, .01); col.color(i, C.sky); lamp.set(i, X(i), Y + .3, 1.15).color(i, '#5d6b66'); redo.hide(i); } level(2); lineL.text('Chờ cứng 2 giây').cls('yel');
      test.position.set(HOME[0], Y, HOME[1]); k.state(test, null); testL.text('Test: trả tiền').cls(''); an.visible = false; pen.visible = mode === 2; penL.show(mode === 2).text('Góc cách ly').cls(''); teamL.show(false); lampL.text('Kết quả').cls(''); colL.show(true); k.stat('false', '–'); k.stat('leak', '–'); k.stat('do', '–');
    };
    // Một loạt mười lần. Đỏ oan khi trang chậm hơn mức chờ; đỏ thật khi có lỗi thật
    const round = async (rerun, ms = 330) => {
      let wrong = 0; for (let i = 0; i < N; i++) {
        const bug = real && i === BUG, slow = !fixed && RED(i); await k.tween(ms, f => height(i, f), k.ease.out); if (bug || slow) col.color(i, bug ? C.red : C.orange);
        lamp.color(i, bug || slow ? C.red : C.mint); if (slow) k.stat('false', ++wrong, 'bad'); if (!(bug || slow)) continue;
        if (bug) k.puff([X(i), 1.2, 1.15], { color: C.red, n: 8 });
        if (rerun) { teamL.text('Chạy lại đi').cls('yel').show(true); k.hop(team, { x: team.position.x }, .2, 300); await k.wait(260); lamp.color(i, '#a98f8a'); redo.set(i, X(i), Y + .26, 1.95).color(i, C.mint); } else await k.wait(140);
      }
      return wrong;
    };
    const run = () => k.run(async () => {
      reset(); k.stat('false', 0);
      if (mode < 2) {
        k.note(mode ? 'Vẫn code đó, chạy 10 lần. Hễ đỏ là bấm chạy lại.' : 'Chạy 10 lần, không ai sửa dòng code nào.'); if (real) lampL.text('Lần 7: lỗi thật').cls('yel'); await round(mode === 1);
        await k.wait(300); lineL.text('Chậm hơn 2 giây là đỏ').cls('hot'); lampL.text(mode ? 'Đỏ nào cũng thành xanh' : 'Lúc xanh lúc đỏ').cls(mode && real ? 'hot' : '');
        k.stat('do', mode ? 'chạy lại' : 'kệ', 'bad'); k.stat('leak', real ? 1 : 0, real ? 'bad' : ''); teamL.text(real ? '“Chắc lại chập chờn”' : mode ? '“Xanh rồi nè”' : '“Kệ đi”').cls(real ? 'hot' : '').show(true);
        k.note(real ? mode ? 'Lần 7 là lỗi thật: cứ 10 khách thì 1 người bị. Chạy lại một phát là che mất.' : 'Bốn đèn đỏ, một cái là lỗi thật. Nhìn y như nhau nên chẳng ai mở ra xem.' : mode ? 'Xanh hết, mà bài test vẫn hư. Mỗi lần chạy lại là cả nhóm chờ thêm một lượt.' : 'Ba lần đỏ oan trên 10. Vài hôm nữa thấy đỏ là chẳng ai buồn nhìn.', 'bad'); return;
      }
      k.note('Bài này hay đỏ oan. Đưa ra góc cách ly, giao cho An, hẹn thứ Sáu.'); testL.text('Chập chờn').cls('hot'); await k.wait(500); await k.hop(test, { x: FIX[0] + .25, y: Y + .06, z: FIX[1] - .1 }, 1.2, 750); testL.text('Hạn: thứ Sáu').cls('yel'); an.visible = true; an.position.set(2.75, Y, 1.35); an.rotation.y = 1.1; await k.wait(1100);
      k.note('Nguyên nhân: test chờ cứng 2 giây. An đổi thành chờ tới khi nút hiện ra.'); lineL.text('Đang sửa').cls('yel'); await k.tween(1200, f => level(2 + 1.1 * f), k.ease.io); fixed = true; lineL.text('Chờ tới khi nút hiện').cls('good'); await k.wait(700);
      await k.hop(test, { x: HOME[0], y: Y, z: HOME[1] }, 1.2, 700); testL.text('Về lại chỗ cũ').cls('good'); penL.text('Góc trống'); k.note('Sửa xong thì gắn lại chỗ cũ, rồi chạy 10 lần.'); await round(false, 260);
      k.stat('false', 0, 'good'); k.stat('do', 'mở ra xem', 'good'); k.stat('leak', 0, 'good'); teamL.text(real ? '“Đỏ là có chuyện”' : 'Tin được rồi').cls('good').show(true); if (real) { lampL.text('Lần 7: lỗi thật').cls('hot'); k.hop(team, { x: team.position.x }, .3, 400); }
      k.note(real ? 'Chỉ còn đúng một đèn đỏ, và nó là lỗi thật. Có người mở ra xem liền.' : 'Trang nhanh hay chậm cũng xanh. Giờ mà thấy đỏ thì chắc chắn có chuyện.', 'good');
    });
    reset();

    return {
      fit: { center: [-.1, 1.05, .3], box: [11, 2.9, 5], az: .14, pol: .98, tall: { box: [11, 2.7, 4.8], az: .04, pol: .92 } },
      stats: [['false', 'Đỏ oan'], ['leak', 'Lỗi thật lọt'], ['do', 'Thấy đỏ thì']],
      controls: [
        { type: 'seg', id: 'mode', options: [['0', 'Kệ nó'], ['1', 'Chạy lại hoài'], ['2', 'Cách ly và sửa']], value: '0' },
        { type: 'btn', id: 'go', label: 'Chạy 10 lần', main: true },
        { type: 'seg', id: 'real', label: 'Code lúc này', options: [['no', 'Code tốt'], ['yes', 'Có lỗi thật']], value: 'no' },
      ],
      hello: 'Một bài test, một bản code. Bấm “Chạy 10 lần” xem đèn có giống nhau không.',
      on(id, v) {
        if (id === 'go') return run();
        if (id === 'mode') mode = +v; else real = v === 'yes';
        k.run(async () => reset()); k.note(id === 'real' ? (real ? 'Giờ code có lỗi thật, cứ 10 lần thì hỏng 1 lần.' : 'Code không có lỗi. Đèn nào đỏ là đỏ oan.') : ['Đỏ thì kệ, vẫn gộp như thường.', 'Đỏ thì bấm chạy lại, tới khi xanh mới thôi.', 'Tách bài hay đỏ oan ra, có người sửa, có ngày về.'][mode]);
      },
    };
  },
};
