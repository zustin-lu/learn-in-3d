// Bản v58 làm hỏng nút trả tiền: đồng hồ chạy, đơn mất theo từng phút. Ngồi vá hay lấy hộp v57 còn trong kho ra?
const PM = 200, FMT = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');

export default {
  real: 'Bày lại mẻ hôm qua',
  map: [['Mẻ mới bị hỏng', 'Bản lỗi trên production'], ['Hộp mẻ cũ còn trong tủ', 'Artifact bản trước trong registry'], ['Bày mẻ cũ ra lại', 'Rollback'], ['Cuốn sổ đã ghi kiểu mới', 'Database đã đổi, khó lùi']],
  plain: 'Mẻ bánh mới ra quầy bị hỏng, khách nhăn mặt. Đừng đứng đó tìm xem hỏng vì đâu. Lấy hộp mẻ cũ còn trong tủ bày ra lại, khách ăn được liền. Xong rồi mới ngồi tìm lỗi.',
  kid: ['Bánh mới bị hỏng thì mình sửa bánh mới chứ ạ?',
    ['Sửa lâu lắm, khách đứng chờ. Bày mẻ cũ ra trước, rồi thong thả sửa.', '“Khách có bánh ăn liền luôn!”'],
    ['Vì rollback về artifact cũ thì nhanh hơn chờ pipeline build lại bản vá.', '“Rôn-bách là gì ạ?” Đúng, mà Na không hiểu. Kể hộp bánh cũ còn trong tủ đi.'],
    ['Vì bánh cũ lúc nào cũng ngon hơn bánh mới, nên cứ bán bánh cũ cho chắc.', '“Vậy làm bánh mới chi ạ?” Không phải vậy. Mẻ cũ chỉ là mẻ mình biết chắc ăn được.']],
  gaps: [
    ['Lấy đâu ra mẻ cũ mà bày lại?', 'Mẻ nào ra quầy cũng cất lại một hộp có dán số. Đừng vứt mấy hộp gần nhất.'],
    ['Có lúc nào bày mẻ cũ ra mà vẫn hỏng không?', 'Có. Cuốn sổ ghi đơn lỡ đổi sang kiểu mới thì mẻ cũ đọc không ra. Nên sửa sổ phải chừa đường về.', 'Chọn “Bày lại mẻ cũ” và “Sổ đơn đã đổi”, bấm “Ra bản v58”.'],
    ['Quay về mẻ cũ rồi thì bỏ luôn cái lỗi kia à?', 'Không. Khách yên rồi thì ngồi tìm cho ra. Sửa xong lại đem ra như một mẻ mới.'],
  ],
  when: ['Vừa ra bản xong thì khách gặp lỗi', 'Biết chắc bản trước chạy tốt', 'Chưa biết lỗi ở đâu, hoặc vá sẽ lâu'],
  cost: ['Mất luôn các thay đổi tốt trong bản bị lùi', 'Phải giữ bản cũ và tập lùi thường xuyên', 'Database đã đổi thì có khi không lùi được'],
  numbers: [['Sự cố do có thay đổi vừa đưa lên (Google SRE)', '~70%'], ['Nhóm elite hồi phục sau bản hỏng (DORA 2024)', 'dưới 1 giờ'], ['Kubernetes giữ sẵn để lùi', '10 bản'], ['Trong chuyện này: lùi so với vá', '~5 và 40 phút']],
  say: 'Sự cố ngay sau khi ra bản thì tôi lùi trước, tìm nguyên nhân sau. Artifact cũ còn trong kho nên lùi chỉ là deploy lại bản trước, không build lại. Để lùi được, thay đổi database phải hợp với bản liền trước, và đội tập lùi khi trời yên.',
  deep: [
    ['Lùi khác vá tiếp (roll forward) thế nào?', 'Lùi là đưa bản cũ đã chạy tốt ra lại, nhanh và ít bất ngờ. Vá tiếp là sửa rồi ra bản mới hơn, hợp khi database đã đổi, hoặc lỗi nhỏ mà dây chuyền chạy rất nhanh.'],
    ['Lùi bằng lệnh gì?', 'Kubernetes: kubectl rollout undo deployment/<tên>, thêm --to-revision=N để chọn đúng bản, mặc định giữ 10 bản cũ. Nơi khác thì chạy lại bước deploy với số phiên bản trước.'],
    ['Có để máy tự lùi được không?', 'Được. Dây chuyền nhìn tỉ lệ lỗi sau khi ra bản, vượt ngưỡng thì tự đưa bản trước ra lại. Đi chung với canary thì chỉ ít khách bị dính trước khi máy kịp lùi.'],
  ],
  quiz: [
    { q: 'Cần lùi gấp về v57. Cách nào đáng tin nhất?', a: ['Deploy lại đúng artifact v57 trong kho', 'Lấy code cũ về rồi build lại từ đầu', 'Sửa tay vài file trên server cho giống'], ok: 0, why: 'Hộp v57 là thứ đã chạy tốt thật. Build lại vừa lâu vừa có thể ra thứ khác, sửa tay thì không ai biết đã đổi gì.' },
    { q: 'Vì sao nên tập lùi vào lúc mọi thứ đang yên?', a: ['Để khách quen dần với việc app hay đổi', 'Để dọn bớt mấy bản cũ nằm trong kho', 'Để chắc nút lùi chạy, và biết mất mấy phút'], ok: 2, why: 'Nút lùi chưa bấm bao giờ thì chưa chắc chạy. Đang mất 200 đơn mỗi phút không phải lúc để thử.' },
    { q: 'Bản v58 vừa ra vừa đổi tên một cột trong database, rồi lộ lỗi. Lùi về v57 sẽ ra sao?', a: ['Ổn, vì hộp v57 vẫn còn trong kho', 'v57 tìm cột cũ không thấy nên vẫn lỗi', 'Database tự đổi tên cột lại theo v57'], ok: 1, why: 'Lùi code không kéo database lùi theo. Muốn lùi được thì thêm cột mới trước, xóa cột cũ ở lần ra bản sau.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, CC = [C.yellow, C.sky, C.mint, C.orange, C.purple], M = 12;
    k.platform(11, 7, '#e8dfcb', .14);
    // Kho: kệ hai tầng, mỗi hộp một số
    const SX = -4.05, SZ = -1.5, slot = i => [SX - .55 + (i % 2) * 1.1, i < 2 ? 1.5 : .42, SZ + .1];
    const shelf = k.build([[G.box(2.4, .1, 1, .03), C.wood, SX, .37, SZ], [G.box(2.4, .1, 1, .03), C.wood, SX, 1.45, SZ], [G.box(2.4, .1, 1, .03), C.woodDark, SX, 2.5, SZ], [G.box(2.4, 2.4, .06, .02), '#d8b48c', SX, 1.35, SZ - .48], ...[-1.2, 1.2].map(x => [G.box(.1, 2.45, 1, .03), C.woodDark, SX + x, 1.35, SZ])]);
    const box = (n, c) => { const s = k.sign('v' + n, .72, .36, { bg: 'none', size: .32 }), g = k.group(k.build([[G.box(.86, .74, .74, .05), c, 0, .37, 0], [G.box(.88, .1, .76, .02), C.white, 0, .69, 0]]), s); s.position.set(0, .33, .38); return g; };
    const B = { 55: box(55, '#e6cfae'), 56: box(56, '#e6cfae'), 57: box(57, C.mint), 58: box(58, C.yellow), 59: box(59, C.sky) }, HOME = { 55: slot(0), 56: slot(1), 57: slot(2), 58: slot(3) };
    k.explain(shelf, 'Kho hộp cũ', 'bản nào từng ra quầy cũng còn một hộp ở đây, dán số rõ ràng.', { x: SX, y: 2.72, z: SZ });
    // Quầy
    const SHOP = [-.35, 1.02, -.95], stall = k.build([[G.box(2.3, .84, 1.05, .06), C.wood, 0, .42, 0], [G.box(2.5, .1, 1.2, .04), C.woodDark, 0, .88, 0], [G.box(2.6, .1, 1.1, .04), C.pink, 0, 2.5, -.1], ...[-1.15, 1.15].map(x => [G.box(.09, 1.6, .09, .02), C.steel, x, 1.7, -.4])]); stall.position.set(SHOP[0], Y, SHOP[2]);
    const stallL = k.explain(stall, 'Quầy', () => `đang bày bản v${on}. ${sick ? 'Khách bấm trả tiền là lỗi.' : 'Khách trả tiền bình thường.'}`, { y: 2.75 });
    // Sổ đơn
    const db = k.database({ r: .62, n: 3 }); db.position.set(2, Y, -1.5); const dbS = k.sign('sdt', .98, .4, { size: .34 }); dbS.position.set(2, 1.0, -.82);
    const dbL = k.explain(db, 'Sổ đơn', () => changed ? 'bản v58 đổi tên ngăn “sdt” thành “phone”. Bản cũ chỉ biết “sdt”.' : 'v58 không đụng tới sổ, nên bản cũ vẫn đọc được như thường.', { y: 1.8 });
    // Đội
    k.build([[G.box(1.7, .09, .9, .03), C.wood, 4.35, .8, .35], ...[-.72, .72].flatMap(x => [-.32, .32].map(z => [G.box(.08, .66, .08, .02), C.woodDark, 4.35 + x, .46, .35 + z]))]);
    const lap = k.laptop(); lap.scale.setScalar(.75); lap.rotation.y = Math.PI; lap.position.set(4.35, .84, .4); const devs = [C.purple, C.orange].map((c, i) => { const p = k.person(c); p.position.set(3.95 + i * .8, Y, -.42); return p; });
    const devL = k.explain([4.35, 1.65, -.42], 'Đội của bạn', 'tìm lỗi, sửa, rồi còn phải chờ dây chuyền nướng và nếm lại.', { y: 0 }); devs.forEach(d => k.tap(d, () => k.note('Đội của bạn: tìm lỗi, sửa, rồi còn phải chờ dây chuyền nướng và nếm lại.')));
    // Đồng hồ treo sau quầy
    const face = k.build([[G.cyl(.06, .06, 2.3, 10), C.steel, 0, -1.3, -.1], [G.cyl(.68, .68, .1, 36), C.navy, 0, 0, 0, { rx: Math.PI / 2 }], [G.cyl(.59, .59, .12, 36), C.white, 0, 0, .01, { rx: Math.PI / 2 }], ...[...Array(12).keys()].map(i => [G.box(.05, .1, .02, .005), C.navy, Math.sin(i * Math.PI / 6) * .49, Math.cos(i * Math.PI / 6) * .49, .08, { rz: -i * Math.PI / 6 }])]);
    const wedge = k.mesh(G.box(.07, .46, .03, .01), C.red, { emissive: C.red, glow: .3 }), hand = k.group(wedge); wedge.position.y = .2; hand.position.z = .11; const clock = k.group(face, hand); clock.position.set(-2.2, 2.75, -2.5);
    k.tap(clock, () => k.note(`Khách đã gặp lỗi ${Math.round(min)} phút. Mỗi phút mất ~200 đơn.`));
    const crowd = k.crowd(M), at = i => [-2.25 + (i % 6) * .82 + (i > 5 ? .4 : 0), 1.15 + (i / 6 | 0) * .85]; for (let i = 0; i < M; i++) crowd.set(i, ...at(i), Math.PI, .95, Y);
    const crowdL = k.label([-.35, .55, 3.05], 'Khách trả tiền bình thường', { tone: 'good' });

    let mode = 'fix', changed = false, on = 57, sick = false, min = 0;
    const time = m => { min = m; hand.rotation.z = -m / 60 * Math.PI * 2; const red = sick ? Math.min(M, Math.ceil(m * .8) + 1) : 0; for (let i = 0; i < M; i++) crowd.color(i, (i * 7) % M < red ? C.red : CC[i % 5]); k.stat('min', Math.round(m) + ' phút', !m ? '' : m > 10 ? 'bad' : 'warn'); k.stat('lost', FMT(Math.round(m) * PM), !m ? '' : m > 10 ? 'bad' : 'warn'); };
    const live = (n, bad) => { on = n; sick = bad; k.state(stall, bad ? 'hot' : null); stallL.text(bad ? `v${n} hỏng` : `Quầy: v${n}`).cls(bad ? 'hot' : 'good'); crowdL.text(bad ? 'Khách không trả tiền được' : 'Khách trả tiền bình thường').cls(bad ? 'hot' : 'good'); k.stat('ver', 'v' + n, bad ? 'bad' : 'good'); time(min); };
    const ledger = nu => { dbS.set(nu ? 'phone' : 'sdt', nu ? C.yellow : '#fffdf7'); k.state(db, null); dbL.text(nu ? 'Sổ đã đổi' : 'Sổ đơn').cls(nu ? 'yel' : ''); };
    const put = (n, p) => { B[n].visible = !!p; if (p) B[n].position.set(...p); B[n].scale.setScalar(1); };
    const go = (n, p, h = 1.3, ms = 700) => k.hop(B[n], { x: p[0], y: p[1], z: p[2] }, h, ms);
    const reset = () => { for (const n of [55, 56, 57, 58]) put(n, HOME[n]); put(57, SHOP); put(59); k.state(B[58], null); min = 0; ledger(false); devs.forEach(d => { d.position.y = Y; }); devL.text('Đội của bạn').cls(''); live(57, false); };
    const bleed = (to, ms) => { const a = min; return k.tween(ms, t => time(a + (to - a) * t), k.ease.lin); };
    const patch = async (from, mid, to) => { devL.text('Đang đọc code').cls('yel'); const jig = Promise.all(devs.map((d, i) => k.hop(d, { y: Y }, .22, 340, i * 170))); await Promise.all([jig, bleed(mid, 2300)]); k.note('Thấy lỗi rồi. Sửa xong còn phải nướng và nếm lại từ đầu.'); devL.text('Chờ dây chuyền'); await bleed(to, 1700); put(59, [4.35, .9, .4]); go(58, HOME[58], 1.6); await go(59, SHOP, 1.7, 800); live(59, false); devL.text('Đội của bạn').cls(''); };
    const run = () => k.run(async () => {
      reset(); await k.wait(250); k.note(changed ? 'Ra bản v58. Bản này đổi luôn tên ngăn “sdt” trong sổ.' : 'Ra bản v58. Bản v57 cất lại vào kho.');
      go(57, HOME[57], 1.6); await go(58, SHOP, 1); if (changed) { ledger(true); await k.shake(db, 260, .04); } await k.wait(500); k.state(B[58], 'hot'); live(58, true); k.note('Nút trả tiền hỏng. Mỗi phút mất ~200 đơn.', 'bad'); await bleed(3, 1200);
      if (mode === 'fix') { k.note('Cả đội ngồi đọc code tìm lỗi. Khách vẫn đứng đó.'); await patch(3, 25, 40); k.note(changed ? 'Sổ đã đổi thì vá là đường nhanh hơn, mà vẫn mất 40 phút. Đáng lẽ sổ phải chừa đường về.' : 'Khách trả tiền lại được sau 40 phút, mất 8.000 đơn. Hộp v57 nằm trong kho suốt lúc đó.', 'bad'); return; }
      k.note('Khoan tìm lỗi. Hộp v57 còn trong kho, bày lại trước đã.'); go(58, HOME[58], 1.6, 900); await Promise.all([go(57, SHOP, 1.2, 900), bleed(5, 900)]);
      if (!changed) { live(57, false); k.puff([SHOP[0], 2, -.3], { n: 14, color: C.mint }); k.note('v57 chạy lại sau ~5 phút, mất 1.000 đơn thay vì 8.000.', 'good'); await k.wait(1700); devL.text('Tìm lỗi v58').cls('good'); k.note('Giờ mới ngồi tìm lỗi của v58, không ai đứng réo. Cứu khách trước, tìm lỗi sau.', 'good'); return; }
      live(57, true); k.state(db, 'hot'); dbL.text('Không có “sdt”').cls('hot'); await k.shake(db, 350, .05); k.note('v57 tìm ngăn “sdt” không thấy, vì v58 đã đổi tên nó. Vẫn hỏng, đành ngồi vá.', 'bad'); await k.wait(1500);
      put(58, HOME[58]); await patch(5, 28, 45); ledger(true); k.note('Sổ đã đổi thì hộp cũ cũng vô dụng: mất 45 phút. Đổi sổ phải chừa đường cho bản cũ.', 'bad');
    });
    reset();

    return {
      fit: { center: [-.1, 1.2, .1], box: [10.6, 3.2, 6], az: 0, pol: 1.02, tall: { box: [10.2, 3, 6.2], az: 0, pol: .88 } },
      stats: [['ver', 'Đang bày'], ['min', 'Khách chịu'], ['lost', 'Đơn mất']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Khi có chuyện', options: [['fix', 'Tìm lỗi rồi vá'], ['back', 'Bày lại mẻ cũ']], value: 'fix' },
        { type: 'seg', id: 'db', label: 'Sổ đơn', options: [['same', 'Sổ đơn giữ nguyên'], ['new', 'Sổ đơn đã đổi']], value: 'same' },
        { type: 'btn', id: 'go', label: 'Ra bản v58', main: true },
      ],
      hello: 'Bản v58 có lỗi mà chưa ai biết. Bấm “Ra bản v58” rồi nhìn đồng hồ.',
      on(id, v) { if (id === 'go') return run(); if (id === 'mode') mode = v; if (id === 'db') changed = v === 'new'; k.run(async () => reset()); k.note(id === 'mode' ? (v === 'fix' ? 'Hỏng thì ngồi tìm lỗi, sửa rồi ra bản v59.' : 'Hỏng thì lấy hộp v57 trong kho bày ra lại.') : changed ? 'Lần này v58 đổi luôn cách ghi trong sổ đơn.' : 'Lần này v58 không đụng gì tới sổ đơn.'); },
    };
  },
};
