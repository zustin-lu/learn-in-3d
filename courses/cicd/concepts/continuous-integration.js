// Ba người, 15 thay đổi, một lỗi của An hôm thứ Tư: gộp dồn hay gộp mỗi ngày, có máy CI hay không.
import { makeNode } from '../world/models.js';
const WHO = ['An', 'Bình', 'Bạn'], DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'], N = 15, BUG = 6;

export default {
  real: 'Ba thợ, một cuốn sổ',
  map: [['Cuốn sổ công thức chung', 'Nhánh chính (main)'], ['Chép phần mình vào sổ', 'Push rồi gộp vào main'], ['Máy tự nướng, tự nếm', 'Build và test tự động'], ['Đèn đỏ kèm tên người', 'CI đỏ ở đúng một commit']],
  plain: 'Ba thợ bánh viết chung một cuốn sổ. Mỗi ngày ai sửa gì cũng chép vào sổ ngay, và có cái máy nướng thử liền. Bánh khét thì biết ngay là do dòng vừa chép, khỏi dò cả cuốn.',
  kid: ['Sao không để cuối tuần chép một lần cho đỡ mệt ạ?',
    ['Để dồn thì bánh khét chẳng biết tại dòng nào. Chép mỗi ngày thì dò có một dòng.', '“Như dọn đồ chơi, để cả tuần là mẹ dọn không nổi!”'],
    ['Vì merge nhỏ mỗi ngày thì ít conflict, và CI chỉ ra đúng commit nào làm hỏng.', '“Con-phờ-lích là con gì ạ?” Đúng, mà Na không hiểu. Kể chuyện dò từng dòng trong sổ đi.'],
    ['Vì mực để tới cuối tuần là khô mất, chữ chép vào sổ sẽ mờ không ai đọc được.', '“Mua cây bút khác là xong ạ?” Không phải tại mực. Tại dồn nhiều quá thì không biết dòng nào sai.']],
  gaps: [
    ['Có máy rồi, cuối tuần mới chép vào sổ được không?', 'Không. Máy kêu thật, nhưng cả đống mới cùng vào một lúc thì vẫn không biết tại dòng nào.', 'Chọn “Có máy CI”, giữ “Gộp cuối tuần”, bấm “Làm một tuần”.'],
    ['Ngày nào cũng chép, mà không ai nướng thử thì sao?', 'Dòng sai nằm im trong sổ, người khác chép tiếp lên trên. Tới lúc biết thì phải dò lại hết.', 'Chọn “Gộp mỗi ngày” và “Không có máy”, bấm “Làm một tuần”.'],
    ['Đèn đỏ mà ai cũng đang bận thì sao ạ?', 'Dừng việc khác, sửa cuốn sổ trước. Sửa lâu thì gạch dòng mới chép đi, cho sổ về như cũ đã.'],
  ],
  when: ['Từ hai người trở lên cùng sửa một app', 'Đã có build tự động và một ít test', 'Muốn biết hỏng trong vài phút, không phải cuối tuần'],
  cost: ['Phải có test tử tế, không thì xanh cũng chẳng nói lên gì', 'Phải chia việc nhỏ để ngày nào cũng gộp được', 'Main đỏ thì cả đội dừng lại sửa trước'],
  numbers: [['Mỗi người gộp vào main', 'ít nhất 1 lần/ngày'], ['Đẩy xong tới lúc có kết quả', 'tối đa ~10 phút'], ['Nhánh đang mở cùng lúc', 'tối đa 3']],
  say: 'Với tôi CI là thói quen trước, công cụ sau: cả đội gộp vào main mỗi ngày, lần đẩy nào cũng tự build và test trong khoảng 10 phút. Main đỏ thì sửa hoặc revert trước khi làm việc khác.',
  deep: [
    ['Có máy CI mà nhánh sống ba tuần thì có gọi là CI không?', 'Không. Máy mới chỉ thử nhánh của riêng bạn, chỗ đụng với người khác tới ngày gộp mới lộ. CI đòi gộp vào main ít nhất mỗi ngày.'],
    ['Main đỏ thì làm gì trước?', 'Sửa được trong vài phút thì sửa, không thì revert commit vừa gộp rồi tìm lỗi sau. Trong lúc đó đừng ai đẩy thêm lên trên bản đang hỏng.'],
    ['Build chạy 40 phút thì sao?', 'Lâu vậy thì người ta ngại đẩy, rồi lại gom việc. Cho phần nhanh (build, test nhỏ) chạy trước để báo sớm, phần chậm chạy song song hoặc chạy sau.'],
  ],
  quiz: [
    { q: 'Đội có máy CI, nhưng ai cũng giữ nhánh riêng hai tuần. Lần gộp nào cũng vỡ. Sửa gì trước?', a: ['Mua máy CI mạnh hơn để chạy thêm test', 'Chia việc nhỏ lại, gộp vào main mỗi ngày', 'Cử một người chuyên lo việc gộp nhánh'], ok: 1, why: 'Vỡ vì hai tuần mới gặp nhau một lần. Máy mạnh hơn chỉ báo hỏng nhanh hơn, còn đống rối vẫn y nguyên.' },
    { q: 'Main đỏ ngay sau lần đẩy của An, mà An đang họp thêm một tiếng nữa. Làm gì?', a: ['Revert commit đó cho main xanh lại đã', 'Chờ An họp xong vì An hiểu nhất', 'Cứ đẩy tiếp, phần của mình đâu có sai'], ok: 0, why: 'Main đỏ là cả đội kẹt. Lùi lại mất vài phút, An sửa xong thì gộp lại sau.' },
    { q: 'CI lúc nào cũng xanh, vậy mà tuần nào khách cũng báo lỗi thanh toán. Nghi điều gì nhất?', a: ['Máy CI chạy nhanh quá nên bỏ sót', 'Đội gộp code dày quá', 'Chưa có test cho phần thanh toán'], ok: 2, why: 'Máy chỉ thử những gì mình dạy nó thử. Lỗi nào lọt thì thêm một test cho đúng lỗi đó.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [-3.75, -4.35, -4.95], Z = [-1.95, 0, 1.95], HUE = [C.pink, C.sky, C.yellow], TX = .35, TZ = 0, TOP = Y + .47;
    k.platform(11.4, 6.2, '#f1e2c8', .14);
    const folk = WHO.map((n, p) => { const g = k.person(HUE[p]), l = k.laptop(); g.position.set(X[p], Y, Z[p]); g.rotation.y = 1.15; l.scale.setScalar(.62); l.position.set(X[p] + .7, Y, Z[p] + .1); l.rotation.y = -1.9; return g; });
    const tag = [k.explain(folk[0], 'An', 'thứ Tư An lỡ viết sai một dòng, mà chưa ai biết.', { y: 1.3 }), k.explain(folk[1], 'Bình', 'khối màu xanh trời là thay đổi của Bình.', { y: 1.3 }), k.explain(folk[2], 'Bạn', 'khối màu vàng là thay đổi của bạn.', { y: 1.3 })];
    // Nhánh chính: tháp khối trên cuốn sổ chung, mỗi tầng một ngày
    const book = k.build([[G.box(2.8, .3, 1.5, .05), C.navy, 0, .16, 0], [G.box(2.7, .2, 1.46, .02), C.paper, .06, .16, .04], [G.box(2.8, .05, 1.5, .02), C.navy, 0, .3, 0]]); book.position.set(TX, Y, TZ);
    const mainL = k.explain(book, 'Nhánh chính', 'cuốn sổ chung. Mỗi khối là một thay đổi, mỗi tầng là một ngày.', { y: -.12, z: 1.3 });
    const ci = makeNode(k, { k: 'ci' }), gear = ci.userData.spin; ci.position.set(4.15, Y, TZ);
    const ciL = k.explain(ci, 'Máy CI', () => bot ? 'có thay đổi mới là tự build và test ngay.' : 'chưa lắp. Muốn biết còn chạy không thì phải bấm thử tay.', { y: 2.05 });
    // Bảng ngày và đèn của nhánh chính
    k.build([[G.box(.1, 3.1, .1, .03), C.woodDark, TX - 1.25, 1.65, -1.9], [G.box(.1, 3.1, .1, .03), C.woodDark, TX + 1.25, 1.65, -1.9], [G.box(3, .8, .12, .06), C.wood, TX, 3.3, -1.9]]);
    const day = k.sign('', 1.9, .58, { bg: '#fff6df' }); day.position.set(TX - .35, 3.3, -1.82);
    const lamp = k.mesh(G.sph(.25), C.steel, { emissive: '#000000', glow: .5 }); lamp.position.set(TX + 1.05, 3.3, -1.75);
    const light = c => { lamp.material.color.set(c || C.steel); lamp.material.emissive.set(c || '#000000'); };
    const knot = k.build(() => [0, .7, 1.4, 2.1, 2.8].map((a, i) => [G.torus(1.05 + i * .05, .045), i % 2 ? C.woodDark : C.orange, 0, 0, 0, { rx: a, ry: a * 1.7 }]), 'ci-knot'); knot.position.set(TX, TOP + .62, TZ);
    const wire = k.path([[TX + 1.1, 1.5, TZ], [3.3, 1, TZ]], { lift: .5 });

    const block = k.many(G.box(.66, .33, .66, .06), N), P = [], own = i => HUE[i % 3], d = i => i / 3 | 0;
    const put = (i, [x, y, z, r = 0]) => { P[i] = [x, y, z, r]; block.set(i, x, y, z, 1, r); };
    const HOME = i => [X[i % 3] + .7, Y + .5, Z[i % 3]], PILE = i => [X[i % 3] + 1.75, Y + .18 + d(i) * .35, Z[i % 3], .1], TOWER = i => [TX + (i % 3 - 1) * .74, TOP + d(i) * .36, TZ];
    const HEAP = i => { const a = i * 2.4, r = i < 8 ? .95 : i < 13 ? .55 : .15; return [TX + Math.cos(a) * r * 1.25, TOP + (i < 8 ? 0 : i < 13 ? .36 : .74), TZ + Math.sin(a) * r * .8, i * 1.3]; };
    const fly = (i, to, ms = 420, delay = 0) => { let a; return k.tween(ms, t => { a ||= P[i].slice(); put(i, a.map((v, q) => v + ((to[q] || 0) - v) * t + (q === 1 ? Math.sin(t * Math.PI) * .6 : 0))); }, k.ease.io, delay); };
    const paint = c => { for (let i = 0; i < N; i++) block.color(i, c || own(i)); };

    let daily = false, bot = false, busy = 0;
    const reset = () => {
      busy = 0; for (let i = 0; i < N; i++) { put(i, HOME(i)); block.hide(i); } paint(); light(); day.set('Đầu tuần'); knot.scale.setScalar(1e-4); knot.rotation.y = 0; k.state(ci, bot ? null : 'ghost'); k.state(book, null);
      tag.forEach((l, p) => l.text(WHO[p]).cls('')); mainL.text('Nhánh chính').cls(''); ciL.text(bot ? 'Máy CI' : 'Chưa có máy').cls(bot ? '' : 'off'); k.stat('sus', '–'); k.stat('late', '–'); k.stat('fix', '–');
    };
    const result = (n, late, fix, tone) => { k.stat('sus', n, tone); k.stat('late', late, tone); k.stat('fix', fix, tone); };
    const test = async ok => { busy = 1; for (let i = 0; i < 3; i++) k.send(wire, { color: C.yellow, speed: 7 + i * 2 }); await k.wait(480); busy = 0; light(ok ? C.mint : C.red); k.state(ci, ok ? null : 'hot'); ciL.text(ok ? 'CI xanh' : 'CI đỏ').cls(ok ? 'good' : 'hot'); };
    const lost = async () => { paint(C.orange); light(C.red); k.puff([TX, 2, TZ], { color: [C.red, C.orange], n: 18 }); tag.forEach(l => l.text('Tại ai?').cls('yel')); result(15, '~2 ngày', daily ? 'cả buổi chiều' : 'tới nửa đêm', 'bad'); folk.forEach(f => k.shake(f, 700)); };

    const week = () => k.run(async () => {
      reset();
      k.note(!daily ? 'Từ đầu tuần, ai làm nhánh nấy. Chưa ai thấy phần của ai.' : bot ? 'Xong cái nào đẩy vào cái đó, máy build và test ngay.' : 'Ngày nào cũng gộp, cuốn sổ gọn gàng. Nhưng không ai thử xem nó còn chạy không.');
      for (let q = 0; q < 5; q++) {
        day.set(DAYS[q]); if (q === 2 && !(daily && bot)) k.note('Thứ Tư, An viết sai một dòng. Không ai biết, kể cả An.'); if (q === 4 && daily) k.note(bot ? 'Thứ Năm, thứ Sáu vẫn gộp đều, vẫn xanh.' : 'Hai ngày nay ai cũng chồng việc mới lên trên dòng hỏng đó.'); await Promise.all([0, 1, 2].map(p => fly(q * 3 + p, (daily ? TOWER : PILE)(q * 3 + p), 480, p * 110))); await k.wait(daily && !bot ? 260 : 80);
        if (!daily || !bot) continue;
        await test(q !== 2); if (q !== 2) continue;
        block.color(BUG, C.red); mainL.text('Đỏ: 1 thay đổi').cls('hot'); tag[0].text('An: dòng vừa sửa').cls('hot'); result(1, '~vài phút', '5 phút', 'good');
        k.note('Thứ Tư đỏ, chỉ vài phút sau khi An đẩy. Đúng một thay đổi để nghi.', 'bad'); await k.wait(1500);
        k.note('An còn nhớ mình vừa sửa gì. Cả đội chờ main xanh lại rồi mới đẩy tiếp.'); await fly(BUG, HOME(BUG), 450); k.shake(folk[0], 400); await k.wait(450); block.color(BUG, C.pink); await fly(BUG, TOWER(BUG), 450); await test(true); mainL.text('Nhánh chính').cls(''); tag[0].text('An').cls(''); await k.wait(350);
      }
      if (daily && bot) { mainL.text('Nhánh chính xanh').cls('good'); k.puff([TX, 2.6, TZ], { n: 22, color: HUE }); k.note('Cùng 15 thay đổi, cùng một lỗi, mà gỡ trong 5 phút. Thứ Sáu về đúng giờ.', 'good'); return; }
      if (!daily) { k.note('Chiều thứ Sáu, 15 thay đổi đổ vào cùng lúc.'); await Promise.all(P.map((_, i) => fly(i, HEAP(i), 700, i * 35))); mainL.text('40 chỗ đụng nhau').cls('hot'); k.move(knot, { s: 1, ry: 2 }, 600, k.ease.back); await k.wait(900); }
      if (bot) { await test(false); k.note('Máy báo đỏ ngay. Nhưng đỏ vì cái nào trong 15 cái?', 'bad'); } else { k.note('Cả nhóm ngồi bấm thử tay. Hỏng rồi! Nhưng tại ai?', 'bad'); }
      await k.wait(700); await lost(); mainL.text(daily ? 'Hỏng từ thứ Tư' : '40 chỗ đụng nhau').cls('hot'); await k.wait(1700);
      k.note(daily ? 'Gộp đều mà không có máy thử thì lỗi nằm im, việc mới cứ chồng lên trên.' : bot ? 'Có máy mà cả tuần mới gộp thì vẫn mù: máy báo hỏng, chứ không gỡ rối giùm bạn.' : 'Lỗi có từ thứ Tư, tới thứ Sáu mới lộ, lẫn trong một đống rối.', 'bad');
    });
    reset();

    return {
      fit: { center: [-.1, 1.55, 0], box: [11, 3.7, 5], az: .22, pol: 1.05, tall: { box: [11, 3.4, 4.6], az: .1, pol: .98 } },
      stats: [['sus', 'Thay đổi bị nghi'], ['late', 'Biết hỏng sau'], ['fix', 'Gỡ xong']],
      controls: [
        { type: 'seg', id: 'mode', options: [['week', 'Gộp cuối tuần'], ['day', 'Gộp mỗi ngày']], value: 'week' },
        { type: 'btn', id: 'go', label: 'Làm một tuần', main: true },
        { type: 'seg', id: 'bot', label: 'Máy CI', options: [['no', 'Không có máy'], ['yes', 'Có máy CI']], value: 'no' },
      ],
      hello: 'Thứ Tư An sẽ viết sai một dòng. Bấm “Làm một tuần” xem bao lâu cả đội mới biết.',
      on(id, v) {
        if (id === 'go') return week();
        if (id === 'mode') daily = v === 'day'; else bot = v === 'yes';
        k.run(async () => reset()); k.note(id === 'mode' ? (daily ? 'Làm xong phần nào là gộp phần đó, ngay trong ngày.' : 'Mỗi người ôm phần của mình tới chiều thứ Sáu.') : bot ? 'Lắp một cái máy: hễ nhánh chính đổi là nó build và test.' : 'Không có máy thì phải chờ có người ngồi bấm thử.');
      },
      tick(dt) { gear.rotation.y += dt * (bot ? busy ? 9 : .5 : 0); },
    };
  },
};
