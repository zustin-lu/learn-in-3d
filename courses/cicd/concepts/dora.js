// Bảng năm đồng hồ của DORA. Đổi cách làm rồi chạy một tháng xem kim nào nhích, và xem kim đẹp giả khi đem số ra thưởng.
const START = { lead: 6, freq: 4, fail: .2, back: 300, redo: .15 };
const HOW = { none: {}, small: { lead: 2, freq: 20, fail: .08, back: 60, redo: .06 }, ci: { lead: 4, freq: 8, back: 180 }, undo: { back: 3 } }; // số minh họa
const EMPTY = 36; // số bản rỗng cả đội bấm thêm để lấy thưởng

export default {
  real: 'Đồng hồ trên xe',
  map: [['Kim tốc độ', 'Ra bản nhanh và đều (throughput)'], ['Đèn báo máy nóng', 'Tỷ lệ bản hỏng, bản chữa cháy'], ['Nhìn cả bảng rồi mới lái', 'Đọc năm số cùng nhau'], ['Thưởng ai chạy nhanh nhất', 'Biến số đo thành chỉ tiêu, ai cũng lách']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Lái xe thì phải nhìn cả bảng đồng hồ, vừa nhìn tốc độ vừa nhìn đèn báo máy nóng. Tiệm cũng vậy: món mới bao lâu tới khách, bao lâu ra một lần, bao nhiêu mẻ hỏng, và hỏng thì mấy phút dọn xong.',
  kid: ['Vậy ai chạy nhanh nhất thì thắng hả cô?',
    ['Không. Chạy nhanh mà máy nóng thì sắp hỏng xe, nên phải nhìn đủ cả bảng.', '“Chạy nhanh mà xe hư thì phải đi bộ!”'],
    ['Không. DORA đo cả throughput lẫn instability, tối ưu một metric là lệch ngay.', '“In-xì-ta gì ạ?” Đúng, mà Na không theo kịp. Hỏi Na: xe chạy nhanh mà máy bốc khói thì sao?'],
    ['Đúng rồi, ai ra được nhiều món nhất tháng thì được thưởng và lên bảng vàng.', '“Vậy con chia một món thành mười đĩa trống nha!” Đó, ai cũng sẽ làm y như Na.']],
  gaps: [
    ['Sao không đếm xem mỗi người làm được bao nhiêu việc ạ?', 'Vì đếm người thì ai cũng lo cho số của mình. Mấy đồng hồ này đo cả tiệm, không chấm điểm ai.'],
    ['Làm nhanh hơn thì phải hỏng nhiều hơn chứ?', 'Không hẳn. Món nhỏ thì dễ thử, dễ thấy chỗ sai, nên vừa ra nhanh hơn vừa ít hỏng hơn.', 'Chọn “Chia nhỏ”, bấm “Chạy một tháng”.'],
    ['Có thưởng thì mọi người cố hơn, sao lại không tốt?', 'Mọi người cố làm đẹp con số. Kim nhích lên mà khách chẳng nhận thêm món nào.', 'Chọn “Để thưởng”, bấm “Chạy một tháng”.'],
  ],
  when: ['Cả đội cãi nhau nên sửa chỗ nào trước', 'Vừa đổi cách làm, muốn biết có khá lên không', 'So một đội với chính nó tháng trước'],
  cost: ['Phải ghi lại từng lần ra bản và từng lần hỏng', 'Đem ra xếp hạng là số đẹp mà việc không đổi', 'Không nói vì sao chậm, chỉ nói chậm ở đâu'],
  numbers: [['Số đo của DORA', '5, từ năm 2024'], ['Nhóm dẫn đầu ra bản', 'nhiều lần mỗi ngày'], ['Từ commit tới khách', 'dưới 1 ngày'], ['Cứu bản hỏng', 'dưới 1 giờ']],
  say: 'Tôi đo năm số của DORA: ba số về tốc độ, hai số về độ hỏng. Tôi so đội với chính mình theo tháng để chọn chỗ sửa tiếp, không dùng để xếp hạng người, vì đo để thưởng thì ai cũng lách.',
  deep: [
    ['Năm số đó là những gì?', 'Tốc độ: thời gian từ commit tới production, số lần deploy, thời gian cứu một bản deploy hỏng. Độ hỏng: tỷ lệ bản deploy gây lỗi, và tỷ lệ bản phải deploy ngoài kế hoạch vì sự cố (thêm năm 2024).'],
    ['MTTR đi đâu rồi?', 'Năm 2023 DORA đổi thành thời gian cứu bản deploy hỏng. Nó chỉ tính sự cố do chính bản deploy gây ra, không tính chuyện mất điện hay đứt cáp, nên sát với cách làm việc của đội hơn.'],
    ['Có cần đạt nhóm dẫn đầu không?', 'DORA nói cải thiện đều quan trọng hơn là đạt một mức. Báo cáo 2024 còn có nhóm giữa hỏng ít hơn nhóm cao (10% so với 20%), nên đừng xem bậc là thứ hạng. Báo cáo 2025 bỏ bậc, chuyển sang bảy kiểu đội.'],
  ],
  quiz: [
    { q: 'Chỉ bật tự lùi khi hỏng. Kim nào nhích rõ nhất?', a: ['Tỷ lệ hỏng', 'Thời gian cứu bản hỏng', 'Thời gian từ commit tới khách'], ok: 1, why: 'Bản hỏng được lùi nhanh thì vẫn tính là hỏng. Muốn bớt hỏng thì phải chia nhỏ và test tốt hơn.' },
    { q: 'Sếp treo thưởng cho đội deploy nhiều nhất. Tháng sau thấy gì?', a: ['Khách nhận nhiều tính năng hơn hẳn', 'Không ai thay đổi cách làm việc', 'Nhiều bản rỗng, số đẹp mà khách không thêm gì'], ok: 2, why: 'Số đo thành mục tiêu thì người ta tối ưu con số. Bản rỗng còn pha loãng luôn cả tỷ lệ hỏng.' },
    { q: 'Dùng năm số này đúng nhất là để làm gì?', a: ['Chọn chỗ cần sửa tiếp theo', 'Xếp hạng các đội với nhau', 'Chấm điểm cuối năm từng người'], ok: 0, why: 'Mỗi đội làm một loại việc khác nhau, so nhau là khập khiễng. So với chính mình tháng trước thì có ích.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, BZ = 1.6, N = 40, BAD = '#e0523f', NONE = '#d9d2c3', clamp = v => Math.max(.04, Math.min(.96, v)), lg = (a, b) => Math.log(a) / Math.log(b), nice = v => String(Math.round(v * 10) / 10).replace('.', ',');
    k.platform(9.6, 5, '#f1e2c8', .14).position.x = -1.1;
    // Mỗi đồng hồ: [tên, chỗ đứng, điểm 0..1 để quay kim, chữ trên nhãn, lời giải thích]
    const DIAL = {
      lead: ['Chờ ra khách', -4.05, 3.4, v => 1 - lg(v / .3, 100), v => `Chờ ${nice(v)} ngày`, 'từ lúc commit tới lúc khách dùng được (change lead time).'], freq: ['Số lần ra bản', -1.1, 3.4, v => lg(v, 60), v => `Ra ${Math.round(v)} lần`, 'bao lâu ra bản một lần (deployment frequency).'], back: ['Cứu bản hỏng', 1.85, 3.4, v => 1 - lg(v / 2, 600), v => v < 60 ? `Cứu ${Math.round(v)} phút` : `Cứu ${nice(v / 60)} giờ`, 'bản mới hỏng thì bao lâu khách dùng lại được (recovery time).'],
      fail: ['Tỷ lệ hỏng', -4.05, 1.3, v => 1 - v / .3, v => `Hỏng ${Math.round(v * 100)}%`, 'bao nhiêu phần bản ra là phải cứu (change fail rate).'], redo: ['Bản vá gấp', -1.1, 1.3, v => 1 - v / .25, v => `Vá gấp ${Math.round(v * 100)}%`, 'bản ra ngoài kế hoạch vì sự cố (deployment rework rate).'],
    };
    const wall = k.build([[G.box(8.8, 4.5, .16, .1), '#fbf5e8', -1.1, 2.4, 0], [G.box(9, .14, .3, .05), C.wood, -1.1, 4.7, 0], [G.box(9, .3, .4, .06), C.wood, -1.1, .15, 0]]); wall.position.set(0, Y, -1.1);
    const face = Object.entries(DIAL).map(([id, [name, x, y, score, text, what]]) => {
      const o = k.build([[G.cyl(.86, .86, .06, 36), C.white, 0, 0, 0, { rx: Math.PI / 2 }], ...[[0, C.mint], [1.06, C.yellow], [2.11, C.red]].map(([a, c]) => [G.torus(.68, .1, 1), c, 0, 0, .06, { rz: a + .02 }]), [G.sph(.1), C.dark, 0, 0, .12]]); o.position.set(x, Y + y - .15, -.98);
      const hand = k.group(k.mesh(G.box(.62, .07, .05, .02), C.dark)); hand.children[0].position.x = .3; hand.position.set(x, Y + y - .15, -.84);
      return { id, hand, score, text, l: k.explain(o, name, what, { y: .95 }) };
    });
    const belt = k.build([[G.box(6.3, .14, .85, .05), C.dark, -2.35, .3, 0], [G.box(6.3, .1, .07, .03), C.yellow, -2.35, .36, .44], ...[-5, -3.2, -1.4, .4].map(x => [G.box(.12, .26, .7, .03), C.steel, x, .13, 0])]); belt.position.set(0, Y, BZ);
    const shop = k.shop(C.pink, 'cake'); shop.scale.setScalar(.72); shop.position.set(2.1, Y, .55); shop.rotation.y = -.2; const shopL = k.explain(shop, 'Khách nhận', 'cái đáng quan tâm nhất: món thật tới tay khách.', { y: 2.75 });
    const box = k.many(G.box(.5, .42, .5, .05), N), top = k.many(G.sph(.13, 12), N);

    let how = 'none', prize = false;
    // Bản rỗng kéo mọi tỷ lệ xuống dù số bản hỏng thật không đổi
    const aim = () => { const v = { ...START, ...HOW[how] }; if (!prize) return v; const f = v.freq, q = f / (f + EMPTY); return { ...v, freq: f + EMPTY, lead: v.lead * q, fail: v.fail * q, redo: v.redo * q }; };
    const show = v => { face.forEach(d => { d.hand.rotation.z = Math.PI * (1 - clamp(d.score(v[d.id]))); d.l.text(d.text(v[d.id])); }); };
    const hide = () => { for (let i = 0; i < N; i++) { box.hide(i); top.hide(i); } };
    const reset = () => { show({ ...START }); hide(); face.forEach(d => d.l.cls('')); shopL.text('Khách nhận').cls(''); k.state(shop, null); k.stat('real', '–'); k.stat('pain', '–'); };
    const go = () => k.run(async () => {
      reset(); const to = aim(), real = HOW[how].freq || START.freq, n = Math.min(N, to.freq), broken = Math.round((HOW[how].fail || START.fail) * real), small = n > 10 ? .62 : n > 5 ? .85 : 1.15, from = { ...START };
      k.note(prize ? `Treo thưởng số lần ra bản. Cả đội bấm ra thêm ${EMPTY} bản rỗng.` : { none: 'Tháng này làm y như cũ: gom to, mỗi tuần ra một bản.', small: 'Cắt việc thật nhỏ, xong cái nào ra cái đó.', ci: 'CI trả lời nhanh hơn, đỡ ngồi chờ, ra được gấp đôi.', undo: 'Bản mới hỏng thì máy tự bày lại bản cũ.' }[how]);
      const isReal = i => Math.floor(i * real / n) !== Math.floor((i - 1) * real / n), kinds = []; let r = 0, b = 0; for (let i = 0; i < n; i++) { const ok = isReal(i); if (ok) r++; const bad = ok && b < broken && r >= (b + .6) * real / Math.max(broken, 1); if (bad) b++; kinds.push(ok ? bad ? 2 : 1 : 0); }
      let got = 0; const arrived = new Set();
      await k.tween(5600, t => {
        for (let i = 0; i < n; i++) { const p = t * 1.32 - i / n, x = -5.2 + p / .32 * 6.2; if (p < 0) continue; if (x > .85) { if (!arrived.has(i)) { arrived.add(i); if (kinds[i]) got++; box.hide(i); top.hide(i); k.stat('real', `${got}/${arrived.size}`, got < arrived.size ? 'bad' : ''); } continue; } const y = Y + .37 + .21 * small; box.set(i, x, y, BZ, small).color(i, [NONE, C.wood, BAD][kinds[i]]); if (kinds[i]) top.set(i, x, y + .28 * small, BZ, small).color(i, C.pink); }
        const e = Math.min(1, t * 1.15), v = {}; for (const id in from) v[id] = from[id] + (to[id] - from[id]) * e; show(v);
      }, k.ease.lin);
      hide(); show(to); const pain = (HOW[how].fail || START.fail) * real * to.back; k.stat('real', `${real}/${to.freq}`, prize ? 'bad' : 'good'); k.stat('pain', pain < 60 ? `~${Math.max(1, Math.round(pain))} phút` : `~${nice(pain / 60)} giờ`, pain < 120 ? 'good' : pain > 200 ? 'bad' : 'warn');
      face.forEach(d => { const a = d.score(from[d.id]), c = d.score(to[d.id]); d.l.cls(c - a > .03 ? prize && d.id !== 'back' ? 'yel' : 'good' : ''); });
      if (prize) { shopL.text(`Vẫn ${real} món`).cls('hot'); k.note(`Kim đẹp hẳn mà khách vẫn chỉ nhận ${real} món. Đo để thưởng thì số hết nói thật.`, 'bad'); return; }
      shopL.text(`${real} món thật`).cls('good'); if (how === 'none') face.find(d => d.id === 'back').l.cls('hot');
      k.note({ none: 'Giờ cả đội nhìn cùng một bảng. Kim cứu bản hỏng yếu nhất, bắt đầu từ đó.', small: 'Cả năm kim cùng nhích. Bản nhỏ thì ra nhanh, dễ thử và dễ tìm lỗi.', ci: 'Ba kim trên nhích. Tỷ lệ hỏng đứng yên, ra gấp đôi nên khách khổ hơn một chút.', undo: 'Chỉ kim cứu nhích, nhưng nhích rất xa. Bản hỏng được lùi vẫn tính là hỏng.' }[how], how === 'none' || how === 'ci' ? '' : 'good');
    });
    reset();

    return {
      fit: { center: [-1.1, 2.4, 0], box: [9.2, 5, 3.6], az: .08, pol: 1.2, tall: { center: [-1.1, 2.35, .2], box: [8.9, 5, 3], az: 0, pol: 1.24 } },
      stats: [['real', 'Bản có hàng'], ['pain', 'Khách bị hỏng']],
      controls: [
        { type: 'seg', id: 'how', options: [['none', 'Như cũ'], ['small', 'Chia nhỏ'], ['ci', 'CI nhanh'], ['undo', 'Tự lùi']], value: 'none' },
        { type: 'btn', id: 'go', label: 'Chạy một tháng', main: true },
        { type: 'seg', id: 'use', label: 'Đo để làm gì', options: [['learn', 'Để học'], ['prize', 'Để thưởng']], value: 'learn' },
      ],
      hello: 'Năm đồng hồ của cả tiệm. Bấm “Chạy một tháng” xem kim nào yếu nhất.',
      on(id, v) { if (id === 'how') { how = v; k.run(async () => reset()); k.note({ none: 'Không đổi gì, chỉ đo xem mình đang ở đâu.', small: 'Mỗi bản chỉ mang một thay đổi nhỏ.', ci: 'Từ bấm nút tới có kết quả chỉ còn vài phút.', undo: 'Có máy canh bản mới, hỏng là tự lùi.' }[v]); } if (id === 'use') { prize = v === 'prize'; k.run(async () => reset()); k.note(prize ? 'Đội nào ra bản nhiều nhất thì được thưởng. Đoán xem chuyện gì xảy ra.' : 'Chỉ để cả đội chọn chỗ sửa tiếp, không chấm điểm ai.'); } if (id === 'go') go(); },
    };
  },
};
