// Hai người sửa một tờ công thức: ghi đè lên nhau, hay tách hai cành rồi gộp về thân cây. Trùng dòng thì người phải chọn.
export default {
  real: 'Mỗi người một tờ nháp',
  map: [['Cuốn sổ chung', 'Nhánh chính (main)'], ['Tờ nháp của An, của Bình', 'Nhánh riêng (branch)'], ['Chép nháp vào sổ', 'Gộp nhánh (merge)'], ['Hai người sửa cùng một dòng', 'Xung đột (merge conflict)']],
  plain: 'Hai bạn cùng viết lên một tờ giấy thì chữ người sau đè chữ người trước. Mỗi bạn lấy một tờ nháp riêng, viết xong mới chép vào sổ chung. Chỗ nào hai bạn viết khác nhau thì ngồi lại chọn.',
  kid: ['Sao không để một bạn viết xong rồi mới tới bạn kia ạ?',
    ['Được, nhưng một bạn làm thì bạn kia ngồi chơi. Có nháp riêng thì cùng làm được.', '“Xếp hàng chờ cầu trượt lâu lắm!”'],
    ['Được, nhưng có branch thì hai người làm song song, merge sau, ít khi có conflict.', '“Con-phờ-lích là gì ạ?” Đúng, mà Na không hiểu tên gọi. Kể chuyện hai tờ nháp đi.'],
    ['Không được, một tờ giấy chỉ một bạn được viết, bạn kia mà viết vào là giấy rách.', '“Giấy yếu vậy ạ?” Không rách đâu. Chờ nhau thì vẫn được, chỉ là chậm.']],
  gaps: [
    ['Hai bạn sửa hai chỗ khác nhau thì gộp có khó không?', 'Không. Máy tự ghép được, phần của ai cũng còn nguyên.', 'Chọn “Tách nhánh” và “Khác dòng”, bấm “Cùng sửa”.'],
    ['Cùng sửa một dòng thì máy chọn giùm được không?', 'Không. Máy chỉ đúng dòng đó rồi dừng. Đường bao nhiêu gam thì hai bạn phải bàn với nhau.', 'Chọn “Tách nhánh” và “Trùng dòng”, bấm “Cùng sửa”.'],
    ['Giữ nháp riêng ba tuần rồi mới gộp được không?', 'Được, mà mệt lắm. Sổ chung đã đổi nhiều, chỗ nào cũng đụng. Gộp mỗi ngày thì mỗi lần chỉ vài dòng.'],
  ],
  when: ['Từ hai người trở lên sửa cùng một kho code', 'Thử một ý mới mà chưa chắc có giữ không', 'Muốn máy và bạn cùng nhóm xem trước khi gộp'],
  cost: ['Nhánh để càng lâu thì gộp càng đau', 'Không trùng dòng, gộp xong vẫn có thể hỏng', 'Nhiều nhánh quá thì khó biết ai đang làm gì'],
  numbers: [['Một nhánh nên sống', 'vài giờ tới ~2 ngày'], ['Nhánh đang mở (DORA khuyên)', 'tối đa 3'], ['Gộp vào nhánh chính', 'ít nhất 1 lần/ngày']],
  say: 'Mỗi việc tôi mở một nhánh ngắn, gộp về nhánh chính trong một hai ngày. Nhánh càng ngắn càng ít xung đột, có thì cũng chỉ vài dòng, và người viết hai dòng đó tự bàn nhau chọn.',
  deep: [
    ['Không trùng dòng mà gộp xong vẫn hỏng là sao?', 'An đổi tên một hàm, Bình ở nhánh khác vẫn gọi tên cũ. Khác dòng nên Git ghép được, nhưng app lỗi. Vì vậy gộp xong phải build và test lại.'],
    ['Trunk-based development là gì?', 'Cả nhóm gộp vào nhánh chính (trunk) ít nhất mỗi ngày một lần. DORA khuyên giữ tối đa 3 nhánh đang mở, mỗi nhánh thường chỉ sống vài giờ.'],
    ['Việc to, hai tuần mới xong thì sao gộp mỗi ngày?', 'Chia nhỏ và giấu phần chưa xong sau feature flag. Code vào nhánh chính rồi nhưng khách chưa thấy, tới khi bật cờ.'],
  ],
  quiz: [
    { q: 'An sửa giá, Bình sửa ảnh, cùng một file nhưng cách xa nhau, mỗi người một nhánh. Gộp thì sao?', a: ['Người gộp sau đè mất phần của người trước', 'Git ghép cả hai, không ai phải chọn tay', 'Git bắt một người xóa nhánh rồi làm lại'], ok: 1, why: 'Khác chỗ thì Git ghép được. Nhưng vẫn nên build và test lại sau khi gộp.' },
    { q: 'Nhánh của Bình đã ba tuần tuổi, gộp mất cả ngày. Lần sau nên làm gì?', a: ['Chia việc nhỏ, gộp trong một hai ngày', 'Để thêm một tuần cho chắc rồi mới gộp', 'Chép đè cả thư mục của Bình lên main'], ok: 0, why: 'Để lâu, gom nhiều thì khó gỡ. Chép đè thì mất luôn phần của người khác.' },
    { q: 'Git báo xung đột ở dòng giá bánh: An ghi 39k, Bình ghi 42k. Ai quyết?', a: ['Git, vì nó biết bản nào mới hơn', 'Người gộp sau, cứ giữ số của mình', 'An và Bình hỏi nhau rồi chọn một giá'], ok: 2, why: 'Máy biết chỗ nào đụng nhau, không biết tiệm muốn bán giá nào. Hỏi đúng người rồi mới gộp.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, OLD = ['Bột 500g', 'Đường 200g', 'Giá 35k'], NONE = ['#fffdf7', '#fffdf7', '#fffdf7'], AN = C.orange, BI = C.sky;
    k.platform(10, 6.8, '#e6dcbc', Y);
    // Thân cây = nhánh chính, hai cành = hai nhánh
    const trunk = k.build([[G.cyl(.24, .28, 9.2, 18), C.woodDark, 0, .3, 0, { rz: Math.PI / 2 }], [G.cyl(.2, .2, .04, 18), C.wood, 4.61, .3, 0, { rz: Math.PI / 2 }], ...[-3.9, -.6, .9, 4.2].map((x, i) => [G.sph(.17, 12), i % 2 ? '#86bf92' : '#6aa77c', x, .56, i % 2 ? .1 : -.12])]); trunk.position.set(0, Y, 0);
    const way = (z, y, h = 0) => k.path([[-3.4, y + h, 0], [-1.9, y, z * .75], [0, y, z], [1.9, y, z * .75], [3.4, y + h, 0]]);
    const twig = [-2.35, 2.35].map((z, i) => { const p = k.pipe(way(z, Y + .3), { color: i ? BI : AN, r: .09 }); k.tap(p, () => k.note(i ? 'Nhánh của Bình: sửa ở đây không đụng tới ai.' : 'Nhánh của An: một bản riêng, tách ra từ nhánh chính.')); return p; });
    const bead = [1.75, 2.35].map((x, i) => { const b = k.mesh(G.sph(.26), i ? BI : AN); b.position.set(x, Y + .5, 0); k.tap(b, () => k.note(`Chỗ gộp: phần của ${i ? 'Bình' : 'An'} vào nhánh chính từ đây.`)); return b; });
    // Tờ công thức: 3 dòng, dòng nào ai sửa thì mang màu người đó
    const card = () => { const b = k.build([[G.box(1.8, 1.5, .08, .05), C.wood, 0, 0, 0], [G.box(1.68, 1.38, .03, .02), C.paper, 0, 0, .04], [G.box(.5, .12, .12, .03), C.navy, 0, .76, .02]], 'to3dong'), ln = [0, 1, 2].map(i => { const s = k.sign('', 1.56, .38, { size: .26 }); s.position.set(0, .42 - i * .43, .065); return s; }), g = k.group(b, ...ln); g.body = b; g.put = (t, c = NONE) => ln.forEach((s, i) => s.set(t[i], c[i], c[i] === C.red ? '#ffffff' : C.navy)); return g; };
    const base = card(), mainC = card(), cards = [card(), card()], paths = [way(-2.35, Y + 1.05, .45), way(2.35, Y + 1.05, .45)];
    base.position.set(-3.4, Y + 1.5, 0); base.scale.setScalar(1.15); base.put(OLD); mainC.position.set(3.35, Y + 1.62, 0);
    const an = k.person(AN), bi = k.person(BI, { hair: '#6b4a3a' }), HOME = [[-1.75, -2.2], [-1.75, 2.5]]; an.scale.setScalar(1.2); bi.scale.setScalar(1.2);
    k.explain(an, 'An', 'thấy bánh ngọt quá nên bớt đường.', { y: 1.6 }); k.explain(bi, 'Bình', () => clash ? 'nghe khách chê nhạt nên thêm đường. Đúng cái dòng An đang sửa.' : 'đổi giá theo bảng giá mới, không đụng tới dòng đường.', { y: 1.6 });
    const baseL = k.explain(base, 'Nhánh chính', 'còn gọi là main, bản chung cả nhóm tin dùng. Nhánh nào cũng tách ra từ đây.', { y: 1.15 });
    const mainL = k.explain(mainC, 'File chung', () => split ? 'nhánh chính sau khi gộp. Ai cũng sẽ lấy bản này về làm tiếp.' : 'chỉ có một bản. Ai lưu sau thì đè lên người lưu trước.', { y: 1.25 });

    let split = false, clash = false, stuck = false;
    const mineA = ['Bột 500g', 'Đường 150g', 'Giá 35k'], mineB = () => clash ? ['Bột 500g', 'Đường 250g', 'Giá 35k'] : ['Bột 500g', 'Đường 200g', 'Giá 39k'], hueA = [NONE[0], AN, NONE[0]], hueB = () => clash ? [NONE[0], BI, NONE[0]] : [NONE[0], NONE[0], BI];
    const along = (i, a, b, ms) => k.tween(ms, t => paths[i].at(a + (b - a) * t, cards[i].position));
    const reset = () => { stuck = false; [an, bi].forEach((p, i) => { p.position.set(HOME[i][0], Y, HOME[i][1]); p.rotation.y = 1; }); twig.forEach(p => { p.visible = split; }); bead.forEach(b => { b.visible = false; }); trunk.visible = split; base.visible = split; baseL.show(split); cards.forEach((c, i) => { paths[i].at(.5, c.position); c.visible = false; c.scale.setScalar(1.2); c.put(OLD); }); mainC.visible = !split; mainC.scale.setScalar(1.35); mainC.put(OLD); mainL.show(!split).text(split ? 'Bản đã gộp' : 'File chung').cls(''); k.state(mainC.body, null); k.stat('a', '–'); k.stat('b', '–'); k.stat('c', '–'); };
    const save = async i => { await along(i, .5, 1, 850); cards[i].visible = false; if (split) { bead[i].visible = true; k.pop(bead[i]); } mainC.visible = true; k.pop(mainC, 0, 1.35); };
    const go = () => k.run(async () => {
      reset(); const from = split ? 0 : 1; k.note(split ? 'Từ nhánh chính, An và Bình mỗi người tách một nhánh riêng.' : 'An và Bình cùng mở một file, mỗi người chép một bản về máy.');
      cards.forEach(c => { c.visible = true; }); await Promise.all([along(0, from, .5, 900), along(1, from, .5, 900)]); await k.wait(300);
      k.note(clash ? 'An bớt đường, Bình lại thêm đường. Cùng một dòng.' : 'An bớt đường, Bình đổi giá. Hai dòng khác nhau.'); k.shake(an, 700, .04); await k.wait(350); cards[0].put(mineA, hueA); k.shake(bi, 700, .04); await k.wait(450); cards[1].put(mineB(), hueB()); await k.wait(900);
      k.note(split ? 'An gộp trước.' : 'An lưu trước.'); await save(0); mainC.put(mineA, hueA); mainL.show(true); k.stat('a', 'Còn', 'good'); await k.wait(700);
      if (!split) { k.note('Bình lưu sau. Bản của Bình không có dòng An vừa sửa…'); await save(1); mainC.put(mineB(), hueB()); k.state(mainC.body, 'hot'); k.puff([3.4, 2, .4], { n: 16, color: AN }); k.shake(an, 700, .06); mainL.text('Mất phần của An').cls('hot'); k.stat('a', 'Mất', 'bad'); k.stat('b', 'Còn'); k.stat('c', 'Không báo', 'bad'); await k.wait(700); k.note(clash ? 'Bình đè lên An, và không có gì báo cho hai người biết.' : 'Khác dòng mà vẫn mất, vì Bình lưu đè cả file. Không ai được báo.', 'bad'); return; }
      k.note('Tới lượt Bình gộp.'); await save(1);
      if (clash) { stuck = true; mainC.put(['Bột 500g', '150g hay 250g?', 'Giá 35k'], [NONE[0], C.red, NONE[0]]); k.state(mainC.body, 'hot'); k.shake(mainC, 500, .05); mainL.text('Xung đột 1 dòng').cls('hot'); k.stat('a', 'Chờ chọn', 'warn'); k.stat('b', 'Chờ chọn', 'warn'); k.stat('c', '1 dòng', 'bad'); await k.wait(500); k.note('Git không đoán. Nó dừng, chỉ đúng dòng cả hai cùng sửa. Bấm “Bàn rồi chọn”.', 'bad'); return; }
      mainC.put(['Bột 500g', 'Đường 150g', 'Giá 39k'], [NONE[0], AN, BI]); k.state(mainC.body, 'good'); mainL.text('Đủ cả hai').cls('good'); k.puff([3.4, 2.4, .4], { n: 18, color: [C.mint, AN, BI] }); k.stat('b', 'Còn', 'good'); k.stat('c', '0 dòng', 'good'); await k.wait(400); k.note('Git ghép được cả hai: đường của An, giá của Bình. Không ai mất gì.', 'good');
    });
    const talk = () => {
      if (!stuck) return k.note(split ? 'Chưa có gì phải bàn. Chọn “Trùng dòng” rồi bấm “Cùng sửa”.' : 'Có gì để bàn đâu: máy không báo, hai người không hay biết. Thử “Tách nhánh”.');
      k.run(async () => {
        k.note('An: “ngọt quá”. Bình: “khách chê nhạt”. Hai người nếm lại rồi chốt.'); const to = [[.7, 1.5], [1.75, 1.9]];
        await Promise.all([an, bi].map((p, i) => k.hop(p, { x: to[i][0], y: Y, z: to[i][1] }, .5, 800))); an.rotation.y = 1.3; bi.rotation.y = -1.3; for (let i = 0; i < 3; i++) await k.hop([an, bi][i % 2], {}, .18, 300); an.rotation.y = bi.rotation.y = 2.6;
        mainC.put(['Bột 500g', 'Đường 180g', 'Giá 35k'], [NONE[0], '#a9d8c0', NONE[0]]); k.state(mainC.body, 'good'); k.pop(mainC, 0, 1.35); mainL.text('Chốt 180g').cls('good'); k.puff([3.4, 2.4, .4], { n: 18, color: [C.mint, AN, BI] }); stuck = false; k.stat('a', 'Đã bàn', 'good'); k.stat('b', 'Đã bàn', 'good'); k.stat('c', '0 dòng', 'good');
        k.note('Máy chỉ chỗ đụng, người chọn nội dung. Nhánh ngắn thì chỉ phải bàn vài dòng.', 'good');
      });
    };
    reset();

    return {
      fit: { center: [0, 1, .2], box: [9.4, 2.9, 6], az: .1, pol: .98, tall: { center: [0, .9, .3], box: [9.3, 2.7, 5.6], az: 0, pol: .92 } },
      stats: [['a', 'Phần của An'], ['b', 'Phần của Bình'], ['c', 'Máy báo đụng']],
      controls: [
        { type: 'seg', id: 'mode', options: [['one', 'Sửa chung'], ['split', 'Tách nhánh']], value: 'one' },
        { type: 'btn', id: 'go', label: 'Cùng sửa', main: true },
        { type: 'seg', id: 'clash', label: 'Hai người sửa', options: [['no', 'Khác dòng'], ['yes', 'Trùng dòng']], value: 'no' },
        { type: 'btn', id: 'talk', label: 'Bàn rồi chọn' },
      ],
      hello: 'An và Bình cùng sửa một tờ công thức. Bấm “Cùng sửa” xem phần của ai còn.',
      on(id, v) { if (id === 'mode') { split = v === 'split'; k.run(async () => reset()); k.note(split ? 'Thân cây là nhánh chính. Mỗi người một cành riêng, xong thì gộp về thân.' : 'Chỉ có một file chung, ai cũng lưu thẳng vào đó.'); } if (id === 'clash') { clash = v === 'yes'; k.run(async () => reset()); k.note(clash ? 'Cả hai cùng muốn đổi dòng “Đường”.' : 'An sửa dòng “Đường”, Bình sửa dòng “Giá”.'); } if (id === 'go') go(); if (id === 'talk') talk(); },
    };
  },
};
