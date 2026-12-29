// Tủ sổ đơn có ngăn “sdt”: đổi tên một phát thì bản cũ tìm không thấy, thêm ngăn mới rồi chuyển dần thì lúc nào cũng lùi được.
const V = { v59: { w: 'A', r: 'A' }, v60: { w: 'AB', r: 'A' }, v61: { w: 'AB', r: 'B' }, v62: { w: 'B', r: 'B' }, moi: { w: 'P', r: 'P' } };
const STEP = ['', '1. Thêm mới', '2. Ghi cả hai', '3. Đọc mới', '4. Xóa cũ'];

export default {
  real: 'Đổi tên ngăn tủ',
  map: [['Tủ sổ đơn', 'Database'], ['Dán tên mới đè tên cũ', 'Đổi tên cột trong một lần'], ['Thêm ngăn mới cạnh ngăn cũ', 'Expand (thêm trước)'], ['Bỏ ngăn cũ sau cùng', 'Contract (xóa sau)']],
  plain: 'Tủ sổ có ngăn tên cũ, ai cũng quen tay. Muốn đổi tên, đừng xé nhãn liền. Thêm một ngăn mới bên cạnh, cất vào cả hai, chuyển mọi người sang dần. Không còn ai mở ngăn cũ nữa mới bỏ nó.',
  kid: ['Sao không dán tên mới lên luôn cho nhanh ạ?',
    ['Vì có bạn vẫn tìm theo tên cũ. Đổi liền thì bạn đó mở tủ không thấy gì.', '“Như hôm mẹ đổi chỗ hũ muối!”'],
    ['Vì bản cũ còn chạy lúc rollout, đổi schema liền là mất tương thích ngược.', '“Xì-kê-ma là gì ạ?” Đúng, mà Na không hiểu. Kể người bạn mở tủ tìm tên cũ đi.'],
    ['Vì dán tên mới thì giấy tờ trong ngăn sẽ tự biến mất hết, phải viết lại.', '“Giấy bay đi đâu ạ?” Giấy vẫn còn nguyên. Chỉ là người tìm theo tên cũ thì không thấy.']],
  gaps: [
    ['Bỏ ngăn cũ lúc nào thì được ạ?', 'Khi không còn ai mở nó nữa, và mình chắc là không cần quay lại cách cũ. Để thêm vài tuần cũng không sao.', 'Chọn “Thêm trước, xóa sau”, bấm “Bước tiếp” bốn lần.'],
    ['Giấy tờ cũ đang nằm trong ngăn cũ thì sao?', 'Chép dần sang ngăn mới, mỗi lần một ít cho tủ khỏi kẹt. Chép xong mới cho mọi người tìm ở ngăn mới.'],
    ['Đổi một phát rồi thấy không ổn, quay lại được không?', 'Người thì quay lại được, cái tủ thì không. Bạn cũ về vẫn tìm tên cũ, và không thấy.', 'Chọn “Đổi một phát”, bấm “Bước tiếp” rồi “Lùi một bước”.'],
  ],
  when: ['Đổi tên, tách hay xóa cột đang có người dùng', 'Bản cũ và bản mới chạy cùng lúc khi ra bản', 'Muốn lùi code được bất cứ lúc nào'],
  cost: ['Một thay đổi thành ba bốn lần ra bản', 'Phải ghi cả hai chỗ trong một thời gian', 'Dễ quên bước xóa, để cột thừa nằm mãi'],
  numbers: [['Số lần ra bản để đổi tên một cột', '~3'], ['Bước lùi được dễ dàng', 'thêm, ghi cả hai, đọc mới'], ['Bước khó lùi', 'xóa cột cũ'], ['Giữ cột cũ thêm', '~vài ngày tới vài tuần']],
  say: 'Tôi đổi database theo kiểu expand and contract: thêm cột mới, ghi cả hai, chép dữ liệu cũ, chuyển đọc sang, rồi mới xóa cột cũ ở lần ra bản sau. Lúc nào bản liền trước cũng chạy được nên lùi code không sợ. Script nằm trong Git, dây chuyền chạy.',
  deep: [
    ['Ai chạy thay đổi database, chạy bằng gì?', 'Viết thành migration script có số thứ tự, cất trong Git, rồi để dây chuyền chạy bằng công cụ như Flyway, Liquibase hay Alembic. Không ai gõ tay trên production.'],
    ['Bảng có hàng triệu dòng thì chép dữ liệu cũ sao cho khỏi kẹt?', 'Chia thành lô nhỏ, nghỉ giữa các lô, dừng rồi chạy tiếp được. Thử trước trên dữ liệu giống production đã che thông tin khách.'],
    ['Bỏ luôn bước xóa cho khỏe được không?', 'Không nên. Bài Parallel Change trên trang Martin Fowler nhắc rằng bỏ dở bước này có thể còn tệ hơn lúc đầu: hai cột lệch nhau, không ai biết cột nào đúng. Tạo sẵn việc xóa từ bước một.'],
  ],
  quiz: [
    { q: 'Đang thay dần từng máy. Bản v60 vừa khởi động là đổi luôn tên cột “sdt” thành “phone”. Chuyện gì xảy ra?', a: ['Máy còn chạy bản cũ lỗi vì không thấy cột', 'Không sao, database tự hiểu cả hai tên', 'Chỉ đơn cũ bị lỗi, đơn mới vẫn ổn'], ok: 0, why: 'Trong lúc thay dần, bản cũ và bản mới cùng dùng một database. Đổi tên là cắt đường của bản cũ.' },
    { q: 'Đã thêm cột “phone”, app đang ghi cả hai cột. Việc tiếp theo là gì?', a: ['Xóa cột “sdt” cho gọn', 'Chép số cũ sang, rồi đọc ở “phone”', 'Đổi tên “sdt” thành “sdt_cu”'], ok: 1, why: 'Những đơn trước đó mới chỉ có “sdt”. Chép đủ rồi mới đọc cột mới, còn cột cũ giữ lại để lùi.' },
    { q: 'Vừa xóa cột cũ xong thì bản mới lộ lỗi nặng. Đưa bản cũ ra lại được không?', a: ['Được, chỉ cần lấy hộp cũ trong kho', 'Được, database tự khôi phục cột', 'Không, bản cũ cần cột vừa bị xóa'], ok: 2, why: 'Hộp cũ còn, nhưng cột nó cần thì mất rồi. Vì vậy xóa là bước cuối, làm khi chắc chắn không cần lùi.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, DX = { A: -.98, B: .98 }, DY = Y + .55, DZ = -.75, MX = [-3.75, 3.75];
    k.platform(10.6, 6.6, '#e9dcc3', .14);
    // Tủ sổ đơn
    k.build([[G.box(4.3, .16, 1.5, .05), C.woodDark, 0, Y + .08, -1.45], [G.box(4.3, 2.75, .12, .05), C.woodDark, 0, Y + 1.5, -2.1], ...[-2.08, 0, 2.08].map(x => [G.box(.13, 2.7, 1.3, .04), C.wood, x, 1.59, -1.45]), [G.box(4.5, .16, 1.55, .05), C.woodDark, 0, Y + 2.85, -1.42], [G.box(4.1, .12, 1.3, .03), C.wood, 0, Y + 1.62, -1.45],
      ...[-1.03, 1.03].flatMap(x => [[G.box(1.86, .98, .12, .05), C.wood, x, 2.34, -.84], [G.box(.5, .07, .12, .03), C.steel, x, 2.12, -.74]])]);
    ['tên khách', 'món'].forEach((t, i) => { const s = k.sign(t, 1.3, .4, { bg: '#fff6df', size: .26 }); s.position.set(i ? 1.03 : -1.03, Y + 2.38, -.77); });
    const mkDrawer = q => { const s = k.sign('', 1.45, .46, { bg: '#fff6df', size: .34 }), cards = k.many(G.box(1.3, .5, .05, .015), 7), g = k.group(k.build([[G.box(1.8, .95, .12, .05), q === 'A' ? '#d8ab7a' : C.yellow, 0, .45, .62], [G.box(1.7, .08, 1.2, .02), C.woodDark, 0, .05, 0], ...[-.83, .83].map(x => [G.box(.07, .55, 1.2, .02), C.wood, x, .3, 0]), [G.box(.55, .08, .14, .03), C.steel, 0, .2, .72]]), s, cards.mesh); s.position.set(0, .58, .69); g.position.set(DX[q], DY - .3, DZ); return { g, s, fill(n) { for (let i = 0; i < 7; i++) i < n ? cards.set(i, 0, .4 + (i % 2) * .05, .42 - i * .13).color(i, i % 2 ? '#ffffff' : '#f4ead2') : cards.hide(i); } }; };
    const D = { A: mkDrawer('A'), B: mkDrawer('B') };
    const lid = k.build([[G.box(1.86, 1.42, .1, .04), C.wood, 1.03, Y + .86, -.84]]);
    const lA = k.explain([DX.A, Y + 1.5, .1], 'Ngăn “sdt”', 'chỗ bản cũ ghi và đọc số điện thoại.', { y: 0 });
    k.tap(D.A.g, () => k.note(big && step ? 'Ngăn này bị dán tên mới đè lên. Bản cũ tìm “sdt” không thấy nữa.' : 'Ngăn “sdt”: chỗ bản cũ ghi và đọc số điện thoại.')); k.tap(D.B.g, () => k.note('Ngăn “phone”: ngăn mới. Bản cũ không biết tới nó, nên thêm vào không hại ai.'));
    const body = MX.map(x => ['#f3efe4', C.yellow].map(c => { const s = k.server({ h: 1.7, w: 1.15, color: c }); s.position.set(x, Y, .55); return s; }));
    const mL = MX.map((x, i) => k.explain([x, Y + 2.05, .55], 'Máy ' + (i + 1), () => about(i), { y: 0 })); body.forEach((b, i) => b.forEach(s => k.tap(s, () => k.note(`Máy ${i + 1}: ${about(i)}`))));
    const lane = MX.map(x => { const from = [x * .84, 1.1, .6], to = q => k.path([from, [DX[q], 1.25, .1]], { lift: .9 }); return { A: to('A'), P: to('A'), B: to('B'), miss: k.path([from, [x * .47, 1.3, 1], [x * .44, .24, 1.6]]) }; });
    const tiles = [1, 2, 3, 4].map(i => { const s = k.sign('', 2.25, .56, { size: .33 }); s.rotation.x = -1.1; s.position.set(-3.6 + (i - 1) * 2.4, Y + .24, 2.6); return s; });

    let big = true, step = 0; const ver = ['v59', 'v59'];
    const have = () => big ? (step ? 'P' : 'A') : ['A', 'AB', 'AB', 'AB', 'B'][step], fine = v => [...V[v].w + V[v].r].every(q => have().includes(q)), name = v => v === 'moi' ? 'v60' : v, all = f => Promise.all([0, 1].map(f));
    const about = i => { const v = ver[i], t = { v59: 'chỉ biết ngăn “sdt”.', v60: 'ghi vào cả hai ngăn, vẫn đọc ở “sdt”.', v61: 'ghi cả hai ngăn, đọc ở “phone”.', v62: 'chỉ còn dùng ngăn “phone”.', moi: 'tìm ngăn tên “phone”.' }[v]; return `bản ${name(v)}, ${t}`; };
    const paintM = () => { MX.forEach((_, i) => { const ok = fine(ver[i]), n = ver[i] === 'v59' ? 0 : 1; body[i].forEach((s, j) => { s.visible = j === n; s.scale.setScalar(1); k.state(s, ok ? null : 'hot'); }); mL[i].text(`Máy ${i + 1}: ${name(ver[i])}${ok ? '' : ' lỗi'}`).cls(ok ? '' : 'hot'); k.stat('m' + i, `${name(ver[i])} ${ok ? 'chạy' : 'lỗi'}`, ok ? 'good' : 'bad'); }); };
    const target = s => big ? (s ? ['moi', 'moi'] : ['v59', 'v59']) : Array(2).fill(['v59', 'v59', 'v60', 'v61', 'v62'][s]);
    const furniture = () => { const h = have(); D.A.g.visible = h !== 'B'; D.A.g.scale.setScalar(1); D.A.g.position.set(DX.A, DY - .3, DZ); D.A.s.set(h === 'P' ? 'phone' : 'sdt', h === 'P' ? C.yellow : '#fff6df'); D.A.fill(5); D.B.g.visible = !big && step > 0; D.B.g.position.set(DX.B, DY - .3, DZ); D.B.s.set('phone'); D.B.fill(step > 1 ? 5 : 0); lid.visible = !D.B.g.visible; lA.show(h === 'P').text('Mất ngăn “sdt”').cls('hot'); };
    const board = () => tiles.forEach((t, i) => { t.visible = !big || i === 0; const on = !big && i + 1 === step, done = !big && i + 1 < step; t.position.x = big ? 0 : -3.6 + i * 2.4; big ? t.set(step ? 'Đã đổi tên ngăn' : 'Một bước: đổi tên', step ? C.red : '#fffdf7', step ? '#ffffff' : C.navy) : t.set(STEP[i + 1], on ? C.yellow : done ? C.mint : '#fffdf7', done ? '#ffffff' : C.navy); });
    const canBack = () => k.stat('back', !step ? '–' : big || step === 4 ? 'Không' : 'Được', !step ? '' : big || step === 4 ? 'bad' : 'good');
    const show = () => { target(step).forEach((v, i) => { ver[i] = v; }); furniture(); board(); paintM(); canBack(); };
    // Vàng là ghi, xanh là đọc, đỏ là tìm không ra ngăn
    const trade = only => all(async i => { if (i !== (only ?? i)) return; const v = V[ver[i]], h = have(); if (!fine(ver[i])) { for (let n = 0; n < 2; n++) { await k.send(lane[i].miss, { color: C.red, speed: 5, size: .15 }); k.puff([MX[i] * .44, .4, 1.6], { n: 5, color: C.red, size: .06 }); } return; } await Promise.all([...v.w].filter(q => h.includes(q)).map(q => k.send(lane[i][q], { color: C.yellow, speed: 5, size: .16 }))); await k.send(lane[i][v.r], { color: C.sky, speed: 5, size: .16, rev: true }); });
    const swap = async (i, v) => { const o = body[i].find(s => s.visible); await k.move(o, { s: .05 }, 200, k.ease.in); ver[i] = v; paintM(); const n = body[i].find(s => s.visible); n.scale.setScalar(.05); await k.move(n, { s: 1 }, 300, k.ease.back); };
    const next = () => {
      if (big ? step : step === 4) { step = 0; k.run(async () => { show(); k.note('Dựng lại từ đầu. Bấm “Bước tiếp” để làm lại.'); }); return; }
      const from = step; step++;
      k.run(async () => {
        const to = step; step = from; show(); step = to; await k.wait(120);
        if (big) {
          k.note('Đổi tên ngăn “sdt” thành “phone”, và cài bản v60.'); await k.shake(D.A.g, 300, .05); furniture(); board(); canBack(); await swap(1, 'moi'); k.note('Máy 2 đã lên v60 thì chạy. Máy 1 còn bản v59, tìm “sdt” không thấy.', 'bad'); await trade(); await trade(0); await k.wait(400);
          await swap(0, 'moi'); await trade(); k.note('Thay hết rồi thì chạy lại. Nhưng lỡ v60 có lỗi thì sao? Bấm “Lùi một bước” thử.'); return;
        }
        if (to === 1) { k.note('Thêm ngăn “phone” còn trống. Bản cũ không dùng tới nên không sao.'); lid.visible = false; D.B.g.visible = true; D.B.s.set('phone'); D.B.fill(0); D.B.g.position.z = DZ - 1.2; await k.move(D.B.g, { z: DZ }, 600, k.ease.back); board(); canBack(); await trade(); k.note('Bản v59 vẫn chạy như thường. Lùi được, vì chưa đụng gì tới ngăn cũ.', 'good'); return; }
        board(); canBack();
        if (to === 2) { k.note('Bản v60 ghi vào cả hai ngăn, vẫn đọc ngăn cũ. Thay từng máy cũng ổn.'); D.B.fill(0); await swap(0, 'v60'); await trade(); await swap(1, 'v60'); k.note('Chép dần phiếu cũ sang ngăn mới.'); const cp = k.path([[DX.A, 1.3, .1], [DX.B, 1.3, .1]], { lift: 1 }); for (let i = 1; i <= 5; i++) { await k.send(cp, { color: C.white, speed: 9, size: .15 }); D.B.fill(i); } k.note('Hai ngăn giờ giống hệt nhau. Quay về v59 vẫn chạy, vì “sdt” luôn đủ.', 'good'); return; }
        if (to === 3) { k.note('Bản v61 chuyển sang đọc ngăn “phone”, nhưng vẫn ghi cả hai.'); await swap(0, 'v61'); await swap(1, 'v61'); await trade(); k.note('Đọc ngăn mới ổn. Vẫn ghi cả ngăn cũ, để lỡ phải lùi về v60 thì không thiếu gì.', 'good'); return; }
        k.note('Vài tuần sau, không cần lùi nữa. Bản v62 thôi dùng ngăn cũ, rồi mới bỏ nó.'); await swap(0, 'v62'); await swap(1, 'v62'); lA.show(true).text('Không ai dùng').cls('off'); await k.wait(400); await k.hop(D.A.g, { y: .2, z: 3.4 }, .9, 700); await k.move(D.A.g, { s: .01 }, 250, k.ease.in); furniture(); await trade();
        k.note('Xong. Chỉ riêng bước xóa này là khó lùi, nên nó phải đứng sau cùng.', 'good');
      });
    };
    const undo = () => {
      if (!step) return k.note('Chưa đổi gì nên chưa có gì để lùi. Bấm “Bước tiếp” trước.');
      if (big) { k.run(async () => { show(); k.note('Bản v60 có lỗi khác. Đưa bản v59 ra lại…'); await all(i => swap(i, 'v59')); await trade(); k.note('Code lùi được, tên ngăn thì không. Bản cũ tìm “sdt” không thấy, cả hai máy cùng chết.', 'bad'); }); return; }
      if (step === 4) { k.run(async () => { show(); k.note('Ngăn “sdt” đã bỏ, không về v61 được nữa. Vì vậy chỉ xóa khi chắc chắn.', 'bad'); }); return; }
      const was = step; step--; k.run(async () => { const v = target(step); if (ver[0] !== v[0]) await all(i => swap(i, v[i])); show(); await trade(); k.note(`Lùi từ bước ${was} về ${step ? 'bước ' + step : 'lúc đầu'}: hai máy vẫn chạy, không mất phiếu nào.`, 'good'); });
    };
    show();

    return {
      fit: { center: [0, 1.2, .2], box: [10, 3, 5.4], az: 0, pol: 1.02, tall: { box: [9.7, 2.9, 5.6], az: 0, pol: .86 } },
      stats: [['m0', 'Máy 1'], ['m1', 'Máy 2'], ['back', 'Lùi được?']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Cách đổi', options: [['big', 'Đổi một phát'], ['step', 'Thêm trước, xóa sau']], value: 'big' },
        { type: 'btn', id: 'next', label: 'Bước tiếp', main: true },
        { type: 'btn', id: 'undo', label: 'Lùi một bước' },
      ],
      hello: 'Cần đổi tên ngăn “sdt” thành “phone”. Bấm “Bước tiếp” xem máy còn bản cũ ra sao.',
      on(id, v) { if (id === 'mode') { big = v === 'big'; step = 0; k.run(async () => show()); k.note(big ? 'Dán tên mới đè lên tên cũ, một lần là xong.' : 'Bốn bước nhỏ, xong bước nào hai máy cũng vẫn chạy.'); } if (id === 'next') next(); if (id === 'undo') undo(); },
    };
  },
};
