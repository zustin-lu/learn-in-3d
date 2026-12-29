// Ba xe chở đồ mua ngoài. Hộp nào cũng đẹp, nhưng trong hộp còn hộp nhỏ, và một hộp nhỏ bị hỏng.
import { makeNode } from '../world/models.js';
const BOX = ['Kem tươi', 'Sô-cô-la', 'Đường hoa'], BAD = 4, NEWS = 7; // BAD: cacao trong sô-cô-la, NEWS: men nở trong đường hoa

export default {
  real: 'Soát bột, soát trứng',
  map: [['Bột, trứng, sữa mua về', 'Thư viện bên ngoài'], ['Trong sô-cô-la còn có cacao', 'Thư viện của thư viện (transitive)'], ['Sổ ghi các lô bị báo hỏng', 'Danh sách lỗ hổng đã biết (CVE)'], ['Tờ thành phần dán trên bánh', 'SBOM']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Tiệm mua bột, mua sô-cô-la của người ta. Sáng nào hàng về cũng mở ra soát, xem cả món nằm bên trong món. Lô nào bị báo hỏng thì trả lại. Rồi ghi hết vào một tờ, mai có tin xấu thì dò là biết.',
  kid: ['Mình mua ở chỗ quen rồi, sao còn phải soát ạ?',
    ['Vì chỗ quen cũng mua lại của người khác, mà họ thì không biết ai làm hỏng.', '“À, bạn của bạn của mình mới là người lạ!”'],
    ['Vì dependency có cả transitive, dính CVE là lọt thẳng vào artifact lúc build.', '“Xi-vi-i là bệnh gì ạ?” Đúng, mà Na không hiểu. Kể chuyện hộp sô-cô-la có cacao bên trong đi.'],
    ['Vì người bán quen nào cũng lén bỏ đồ hỏng vào hộp, không tin được ai cả.', '“Vậy tự trồng lúa mì luôn ạ?” Không. Vẫn mua của họ, chỉ là mở ra soát thôi.']],
  gaps: [
    ['Hôm nay soát sạch rồi, mai có cần soát nữa không?', 'Có. Món hôm nay tưởng lành, mai người ta mới phát hiện hỏng. Có tờ thành phần thì dò lại rất nhanh.', 'Chọn “Có máy soát”, bấm “Có tin báo mới”.'],
    ['Cứ mua mãi loại cũ, khỏi đổi, cho chắc được không?', 'Không. Loại cũ hỏng chỗ nào thì kẻ xấu cũng đọc được. Phải đổi đều, mỗi lần một ít.'],
    ['Đồ hỏng nằm tận bên trong thì sao thấy được?', 'Máy mở từng hộp, rồi mở tiếp hộp nhỏ bên trong. Nhìn vỏ ngoài thì không thấy đâu.', 'Chọn “Có máy soát”, bấm “Nhận hàng”.'],
  ],
  when: ['Mọi app có dùng thư viện ngoài, tức là gần như tất cả', 'Mỗi lần build, và quét lại mỗi ngày dù code không đổi', 'Khách hàng lớn đòi danh sách thành phần (SBOM)'],
  cost: ['Báo nhiều thứ không ảnh hưởng tới mình, phải lọc', 'Chỉ bắt được thứ đã có người báo, hàng độc mới tinh vẫn lọt', 'Phải nâng thư viện đều tay, mỗi lần nâng là một lần test'],
  numbers: [['App của tiệm dùng', '1.200 thư viện'], ['Tra tin mới, có SBOM', '~vài giây'], ['Tra tin mới, không có gì', '~2 ngày'], ['Vụ tj-actions, tháng 3/2025', 'hơn 23.000 kho code']],
  say: 'Tôi khóa phiên bản bằng lockfile, quét thư viện mỗi lần build và mỗi ngày, để robot tự mở pull request nâng bản vá. Mỗi bản build kèm một SBOM, có lỗ hổng mới là tra ra ngay mình có dính không.',
  deep: [
    ['Lockfile giúp gì, và vì sao CI nên chạy npm ci?', 'Lockfile ghi đúng phiên bản của từng thư viện, kể cả thư viện của thư viện. npm ci cài đúng theo đó: thiếu lockfile hoặc nó lệch với package.json thì báo lỗi chứ không tự sửa. Nhờ vậy bản mới lạ không tự chui vào.'],
    ['Dependabot làm những việc gì?', 'Ba việc khác nhau: báo khi một thư viện có lỗ hổng đã biết (alerts), tự mở pull request để vá (security updates), và tự mở pull request để giữ mọi thứ không bị cũ (version updates).'],
    ['SBOM là gì, viết theo mẫu nào?', 'NTIA của Mỹ gọi nó là danh sách nguyên liệu của phần mềm, cái nằm trong cái. Hai mẫu hay gặp là SPDX và CycloneDX. Máy tạo lúc build, cất cùng với artifact.'],
  ],
  quiz: [
    { q: 'Báo đăng thư viện X bản 2.3 có lỗ hổng nặng. package.json của bạn không có X. Kết luận sao?', a: ['Mình không gọi X nên chắc chắn không dính', 'Tra lockfile, X có thể nằm trong thư viện khác', 'Xóa hết thư viện rồi cài lại bản mới nhất'], ok: 1, why: 'package.json chỉ ghi thứ bạn gọi trực tiếp. Phần lớn thư viện là do thư viện khác kéo theo.' },
    { q: 'Đêm qua một thư viện ra bản mới có mã độc. Sáng nay đội nào dễ dính nhất?', a: ['Đội khóa phiên bản bằng lockfile', 'Đội chưa nâng thư viện từ tuần trước', 'Đội để CI tự lấy bản mới nhất'], ok: 2, why: 'Mã độc mới tinh thì máy soát cũng chưa biết tên. Lockfile chặn vì nó không cho tự nhảy lên bản lạ.' },
    { q: 'Máy soát báo 140 lỗ hổng. Xử cái nào trước?', a: ['Cái nặng, nằm trong phần code khách chạm tới, đã có bản vá', 'Theo thứ tự chữ cái, từ trên xuống dưới cho khỏi sót', 'Tắt máy soát vì báo nhiều quá thì ai mà đọc'], ok: 0, why: 'Không phải cái nào cũng nguy như nhau. Nặng, với tới được, sửa được ngay thì làm trước.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SX = c => 1.35 + c * 1.5, COL = [C.pink, C.woodDark, C.sky], TOP = Y + .5;
    k.platform(11, 6.4, '#f1e2c8', .14);
    const trucks = [-1.95, 0, 1.95].map((z, i) => { const t = k.truck([C.yellow, C.orange, C.mint][i]); t.userData.z = z; return t; }), crates = COL.map(c => k.crate(c, .62));
    const scan = makeNode(k, { k: 'scan' }); scan.position.set(-1.35, Y, 0);
    const table = k.build([[G.box(4.7, .42, 2.2, .06), C.wood, 0, .25, 0], [G.box(4.8, .08, 2.3, .03), C.woodDark, 0, .46, 0]]); table.position.set(2.85, Y, .75);
    const stand = k.build([[G.cyl(.8, .95, .7, 32), C.white, 0, .35, 0], [G.cyl(.88, .88, .08, 32), C.yellow, 0, .72, 0]]); stand.position.set(2.85, Y, -1.75); const cake = k.cake(C.pink); cake.scale.setScalar(1.75); cake.position.set(2.85, Y + .76, -1.75);
    // Tờ thành phần: 3 dòng lớn, mỗi dòng có 3 dòng con
    const sheet = k.build([[G.box(1.5, 2.1, .08, .05), C.paper, 0, 1.45, 0], [G.box(.6, .16, .14, .05), C.woodDark, 0, 2.5, .02], [G.box(.12, .5, .12, .03), C.steel, 0, .25, -.02]]); sheet.position.set(.35, Y, -2.1);
    const rows = [...Array(12).keys()].map(i => { const big = i % 4 === 0, m = k.mesh(G.box(big ? 1.1 : .8, .1, .03, .02), C.steel); m.position.set(.35 + (big ? -.05 : .1), Y + 2.28 - i * .152, -2.04); return m; });
    const small = k.many(G.box(.34, .34, .34, .05), 9), at = i => [SX(i / 3 | 0) + (i % 3 - 1) * .43, TOP + .19, 1.4], up = i => [-1.35 + (i % 3 - 1) * .5, Y + 1.95, .3], tint = (i, c) => small.color(i, c);
    const fly = (i, a, b, ms = 380, h = .5) => k.tween(ms, t => small.set(i, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t, .3 + .7 * t));
    const you = k.person(C.blue, { hat: 'chef' }), spot = k.group();

    let on = false;
    const crateL = crates.map((c, i) => k.explain(c, BOX[i], ['mua của một nông trại, bên trong có bơ, sữa, trứng.', 'mua của một xưởng, bên trong có đường, cacao, vani.', 'mua của một tiệm khác, bên trong có bột, men nở, màu.'][i], { y: .95 }));
    const scanL = k.explain(scan, 'Máy soát', 'mở từng hộp, so từng món với danh sách hàng đã bị báo hỏng.', { y: -.1, z: 1.2 }), cakeL = k.explain(cake, 'Bánh của tiệm', 'app của bạn. Phần lớn ruột bánh là đồ người khác làm.', { y: 1.35 }), sheetL = k.explain(sheet, 'Tờ thành phần', 'SBOM: ghi mọi món trong bánh, kể cả món nằm trong món.', { y: 2.7 }), spotL = k.label(spot, '', { y: .35, tone: 'hot' });
    const paint = (c, col) => { for (let i = c * 4; i < c * 4 + 4; i++) rows[i].material.color.set(col); };
    const reset = () => {
      trucks.forEach((t, i) => t.position.set(-4.35, Y, t.userData.z)); crates.forEach((c, i) => { c.position.set(-4.6, Y + 1.13, trucks[i].userData.z); c.rotation.z = 0; crateL[i].text(BOX[i]).cls('').show(true); k.state(c, null); }); for (let i = 0; i < 9; i++) { small.hide(i); tint(i, C.paper); } [0, 1, 2].forEach(c => paint(c, '#dccfb0'));
      k.state(scan, on ? null : 'dim'); scanL.text(on ? 'Máy soát' : 'Chưa có máy soát').cls(on ? '' : 'off'); sheet.visible = on; rows.forEach(r => { r.visible = on; }); sheetL.show(on); k.state(cake, 'dim'); cakeL.text('Bánh của tiệm').cls(''); spotL.show(false); you.visible = false;
      k.stat('bad', 0); k.stat('seen', '0/12'); k.stat('ask', '–');
    };
    const mark = (i, t, tone, p = at(i)) => { spot.position.set(...p); spotL.text(t).cls(tone).show(true); };
    const settle = () => { crates.forEach((c, i) => { crateL[i].show(false); c.position.set(SX(i), TOP, .45); if (on) paint(i, C.mint); }); k.state(cake, null); if (on) { for (let i = 0; i < 9; i++) { small.set(i, ...at(i)); tint(i, C.mint); } k.stat('seen', '12/12', 'good'); } };
    const bake = async () => { crates.forEach((c, i) => k.send(k.path([[SX(i), TOP + .6, .3], [2.85, Y + 1.4, -1.6]], { lift: .8 }), { color: COL[i], speed: 5, size: .15 })); await k.wait(650); k.state(cake, null); k.puff([2.85, 2.2, -1.5], { n: 14, color: [C.pink, C.yellow] }); };
    const receive = () => k.run(async () => {
      reset(); let seen = 0; k.note(on ? 'Hàng nào cũng qua máy soát. Máy mở hộp, xem cả hộp nhỏ bên trong.' : 'Ba xe tới, dỡ thẳng lên bàn. Nhìn vỏ thì hộp nào cũng đẹp.');
      for (let c = 0; c < 3; c++) {
        const z = trucks[c].userData.z, bed = { x: -3.95, y: Y + 1.13, z }; k.move(trucks[c], { x: -3.7 }, 260); await k.move(crates[c], { x: -3.95 }, 260);
        if (!on) { await k.hop(crates[c], { x: SX(c), y: TOP, z: .45 }, 1.5, 700); crateL[c].show(false); continue; }
        for (let fixed = c !== 1; ; fixed = true) {
          await k.hop(crates[c], { x: -2.45, y: Y + .57, z: 0 }, .7, 340); await k.move(crates[c], { x: -1.35 }, 220); const L = [c * 3, c * 3 + 1, c * 3 + 2]; L.forEach(i => tint(i, C.paper)); await Promise.all(L.map(i => fly(i, [-1.35, Y + 1.2, 0], up(i), 260, 0)));
          let bad = false; for (const i of L) { await k.wait(130); bad = i === BAD && !fixed; tint(i, bad ? C.red : C.mint); if (bad) break; seen = Math.min(12, seen + 1); k.stat('seen', `${seen}/12`); }
          if (!bad) { seen = c * 4 + 4; k.stat('seen', `${seen}/12`, seen === 12 ? 'good' : ''); break; }
          k.state(scan, 'hot'); k.shake(scan, 400, .05); mark(BAD, 'Cacao lô 7: hỏng', 'hot', up(BAD)); crateL[1].text('Trả lại').cls('hot'); k.note('Hộp sô-cô-la thì sạch, nhưng món cacao bên trong có tên trong sổ hàng hỏng.', 'bad'); await k.wait(1300);
          k.state(scan, null); spotL.show(false); L.forEach(i => small.hide(i)); await k.move(crates[c], { x: -2.45 }, 200); await k.hop(crates[c], bed, .7, 340); crateL[1].text('Lô đã vá').cls('good'); k.note('Trả lại, lấy lô đã vá, rồi soát lại từ đầu.'); await k.wait(350);
        }
        await k.move(crates[c], { x: -.2 }, 240); await Promise.all([k.hop(crates[c], { x: SX(c), y: TOP, z: .45 }, .8, 420), ...[0, 1, 2].map(j => fly(c * 3 + j, up(c * 3 + j), at(c * 3 + j), 420))]); paint(c, C.mint); crateL[c].show(false);
      }
      await bake(); if (on) { k.stat('bad', 0, 'good'); cakeL.cls('good'); k.note('Đủ 12 món đã soát, lô hỏng bị chặn ở cửa. Tờ thành phần cũng viết xong.', 'good'); return; }
      await k.wait(500); k.state(cake, 'hot'); k.shake(cake); cakeL.text('Bánh dính hàng hỏng').cls('hot'); k.stat('bad', 1, 'bad'); await Promise.all([3, 4, 5].map(i => { tint(i, i === BAD ? C.red : C.paper); return fly(i, [SX(1), TOP + .4, .45], at(i)); })); mark(BAD, 'Cacao lô 7: hỏng', 'hot'); crateL[1].show(true);
      k.note('Món hỏng nằm trong hộp sô-cô-la. Không ai mở ra xem nên nó vào thẳng bánh.', 'bad');
    });
    const news = () => k.run(async () => {
      reset(); settle(); k.note('Tin mới: men nở 2.3 có lỗ hổng. Hôm qua ai cũng tưởng nó lành.', 'bad'); await k.wait(1300);
      if (on) {
        const hit = rows[10]; hit.material.color.set(C.red); rows[8].material.color.set(C.orange); k.shake(sheet, 300, .03); await k.wait(350); tint(NEWS, C.red); mark(NEWS, 'Men nở 2.3: đây', 'hot'); crateL[2].show(true).cls('hot'); k.stat('ask', '~vài giây', 'good'); k.note('Dò tờ thành phần: men nở nằm trong đường hoa, đường hoa nằm trong bánh.'); await k.wait(2000);
        tint(NEWS, C.mint); hit.material.color.set(C.mint); rows[8].material.color.set(C.mint); mark(NEWS, 'Men nở 2.4: đã vá', 'good'); crateL[2].cls(''); k.puff([at(NEWS)[0], 1.3, 1.4], { n: 10, color: C.mint }); k.note('Biết đúng món nào nằm ở đâu nên chỉ đổi đúng món đó.', 'good'); return;
      }
      you.visible = true; you.rotation.y = Math.PI; k.note('Tiệm mình có dùng không? Không có danh sách thì phải mở từng hộp ra xem.');
      for (let i = 0; i <= NEWS; i++) { const p = at(i); you.position.set(p[0], Y, 2.45); tint(i, i === NEWS ? C.red : C.paper); await fly(i, [SX(i / 3 | 0), TOP + .4, .45], p, 330); k.stat('ask', i < NEWS ? `${(i + 1) * 6} giờ` : '~2 ngày', 'bad'); if (i < NEWS) mark(i, 'Không phải', 'off'); await k.wait(200); }
      mark(NEWS, 'Đây rồi!', 'hot'); crateL[2].show(true).cls('hot'); k.state(cake, 'hot'); cakeL.text('Có dính!').cls('hot'); k.stat('bad', 1, 'bad'); k.note('Hai ngày mới trả lời được câu “mình có dính không”. Kẻ xấu đâu có chờ.', 'bad');
    });
    reset();

    return {
      fit: { center: [0, 1.2, .1], box: [10.2, 2.9, 4.7], az: .14, pol: 1, tall: { center: [0, 1.1, .2], box: [10, 3, 5.2], az: 0, pol: .9 } },
      stats: [['bad', 'Hàng hỏng lọt'], ['seen', 'Món đã soát'], ['ask', 'Tra tin mới']],
      controls: [
        { type: 'seg', id: 'on', options: [['no', 'Không soát'], ['yes', 'Có máy soát']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Nhận hàng', main: true },
        { type: 'btn', id: 'news', label: 'Có tin báo mới' },
      ],
      hello: 'Ba xe chở đồ mua ngoài vừa tới. Bấm “Nhận hàng” xem có gì lọt vào bánh.',
      on(id, v) { if (id === 'on') { on = v === 'yes'; k.run(async () => reset()); k.note(on ? 'Đặt máy soát ở cửa. Soát xong máy viết luôn tờ thành phần.' : 'Hàng tới là dùng luôn, tin người bán.'); } if (id === 'go') receive(); if (id === 'news') news(); },
    };
  },
};
