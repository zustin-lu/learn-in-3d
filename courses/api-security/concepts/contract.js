export default {
  real: 'Đào hầm từ hai đầu',
  map: [['Hai đội nhớ miệng rồi tự đào', 'Mỗi bên hiểu API một kiểu'], ['Bản vẽ treo chỗ ai cũng thấy', 'Tệp OpenAPI: đường dẫn, ô, kiểu, lỗi'], ['Máy soát từng nhát đào', 'Contract test chạy trong CI'], ['Dời một đầu mà không báo', 'Breaking change lọt ra bản thật']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Hai bạn đào hầm từ hai đầu đồi. Nhớ miệng thì bạn đào cao, bạn đào thấp, chẳng gặp nhau. Vẽ ra một tờ giấy, treo chỗ ai cũng thấy, rồi nhờ cái máy đo từng nhát đào. Thế là gặp nhau đúng chỗ.',
  kid: ['Có tờ giấy rồi, sao còn phải nhờ máy đo ạ?',
    ['Vì người ta hay quên, đào lệch mà không biết. Máy đo thì báo ngay lúc vừa lệch.', '“Máy đo nhớ giùm mình!”'],
    ['Vì contract test trong CI sẽ bắt breaking change trước khi bản mới được merge.', '“Công-trắc gì ạ?” Đúng, nhưng Na nghe không ra. Kể về cái máy đo đường hầm đi.'],
    ['Vì máy đo đào nhanh hơn người, có nó rồi thì hai bạn khỏi cần tờ giấy đó nữa.', '“Thế máy đo theo cái gì ạ?” Máy chỉ so với tờ giấy. Bỏ tờ giấy thì máy không biết đâu là đúng.']],
  gaps: [
    ['Tờ giấy đó phải ghi những gì ạ?', 'Ghi cửa nằm ở đâu, đưa vào thứ gì, nhận lại thứ gì, và lúc hỏng thì trả lời ra sao.'],
    ['Đào xong rồi mà một bạn lén dời cửa thì sao?', 'Thùng hàng chạy tới giữa thì đâm vào vách. Có máy đo thì bạn đó bị chặn trước khi kịp dời.', 'Chọn “Thêm máy soát”, bấm “Dời một đầu”.'],
    ['Muốn dời cửa thật thì phải làm sao?', 'Sửa tờ giấy trước, hai bạn cùng gật đầu rồi mới đào. Đường cũ để yên tới khi không còn ai đi.'],
  ],
  when: ['Hai đội cùng làm hai đầu của một API', 'Có đối tác ngoài như Giao Lẹ, không hỏi nhau mỗi ngày được', 'Muốn sinh mã client, tài liệu và máy giả từ một chỗ'],
  cost: ['Phải sửa tệp trước rồi mới sửa mã, ai cũng phải theo', 'Máy soát được hình dạng, không soát được ý nghĩa', 'CI lâu thêm vài phút, và có lúc báo động nhầm'],
  numbers: [['Hai bản OpenAPI mới nhất', '3.1, 3.2'], ['Nơi giữ giao kèo', '1 tệp trong Git'], ['Lúc bắt lỗi rẻ nhất', 'Trong PR']],
  say: 'Hai đội chốt tệp OpenAPI trước rồi mới viết mã. Từ đó sinh client, tài liệu và máy giả để làm song song. CI soát hai việc: API thật có trả đúng tệp không, và tệp mới có phá bên đang dùng không. Cái giá là kỷ luật sửa tệp trước, và máy chỉ soát được hình dạng, không soát được ý nghĩa.',
  deep: [
    ['Viết tệp trước hay sinh tệp từ mã?', 'Viết trước thì hai đội làm song song và cãi nhau sớm, hợp với API cho đối tác. Sinh từ mã thì tệp bám sát mã, nhưng lỡ tay sửa mã là đổi luôn giao kèo mà không ai duyệt. Cách nào cũng cần CI so tệp mới với tệp đang chạy, viết trước thì soát thêm API thật có đúng tệp không.'],
    ['Khác gì consumer-driven contract như Pact?', 'OpenAPI ghi mọi thứ bên cung cấp hứa. Pact ghi đúng những ô mà từng bên gọi thật sự dùng, nên biết xóa ô nào thì ai gãy. Nó hợp với dịch vụ trong nhà, còn hàng nghìn khách bên ngoài thì không gom đủ được.'],
    ['CI xanh hết mà đối tác vẫn gãy, vì sao?', 'Vì máy chỉ so hình dạng. Đổi đơn vị từ giờ sang phút, đổi thứ tự danh sách hay trả lời chậm gấp ba đều lọt qua. Những lời hứa đó phải ghi thành chữ trong tệp và có test riêng.'],
  ],
  quiz: [
    { q: 'Một PR đổi ô “so_tu” từ số sang chữ. Nơi nào bắt lỗi này rẻ và chắc nhất?', a: ['Giao Lẹ báo lại sau khi ra bản mới', 'Người duyệt PR đọc kỹ rồi nhận ra', 'CI so API với tệp, tệp mới với tệp cũ'], ok: 2, why: 'CI soát mọi PR và không mệt: đổi mã mà quên tệp, hay đổi cả tệp, đều lộ. Người duyệt có hôm tinh mắt có hôm không. Đợi Giao Lẹ báo thì khách đã gặp lỗi rồi.' },
    { q: 'Đội app rảnh từ hôm nay, API thì hai tuần nữa mới xong. Có tệp OpenAPI rồi thì nên làm gì?', a: ['Dựng máy giả trả lời theo đúng tệp', 'Viết app theo trí nhớ rồi sửa lại sau', 'Đợi API xong rồi mới bắt đầu ghép'], ok: 0, why: 'Máy giả trả đúng hình dạng nên app làm trước được. Viết theo trí nhớ thì lúc ghép lại lệch, còn ngồi đợi thì mất trắng hai tuần.' },
    { q: 'Ô “thoi_gian” vẫn là số, nhưng đội API lặng lẽ đổi từ giờ sang phút. CI xanh. Vì sao?', a: ['CI chạy sớm quá nên chưa kịp thấy', 'Hình dạng y nguyên nên máy không biết', 'OpenAPI không mô tả được ô kiểu số'], ok: 1, why: 'Vẫn là số nên tệp không đổi. CI chạy lúc nào cũng vậy thôi, và OpenAPI có kiểu số. Tránh bằng cách ghi đơn vị vào tên ô, như “thoi_gian_phut”.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, S = .46, NX = 14, NY = 7, ZF = .35, cx = c => (c - (NX - 1) / 2) * S, ry = r => Y + r * S;
    k.platform(11.6, 4.2, '#e6e3d2', Y);
    // Quả đồi cắt đôi, đào ô nào thì lấy ô đó đi
    const soil = ['#bb9064', '#b3885d', '#c39a6e'], top = c => c < 2 || c > 11 ? 6 : NY, hill = k.many(G.box(S * .995, S * .995, 1.5, .05), NX * NY, { shadow: false });
    for (let i = 0; i < NX * NY; i++) { const c = i % NX, r = i / NX | 0; hill.color(i, r === top(c) - 1 ? '#8bb283' : soil[(c * 5 + r * 3) % 3]); }
    k.build([[G.box(NX * S - .1, NY * S - .6, .16, .04), '#5d4632', 0, Y + (NY * S - .6) / 2, ZF - 1.55]]);
    const cut = new Array(NX).fill(-1), draw = c => { for (let r = 0; r < top(c); r++) hill.set(r * NX + c, cx(c), ry(r) + S / 2, ZF - .75, cut[c] >= 0 && (r === cut[c] || r === cut[c] + 1) ? 0 : 1); };
    k.tree(.8).position.set(-2.75, ry(6), -.1); k.tree(.6).position.set(3, ry(6), -.6);
    // Vạch sơn trên đồi theo bản vẽ
    const dash = k.many(G.box(.26, .05, .03, .01), NX * 2, { color: '#ffffff', shadow: false });
    const paint = on => { for (let i = 0; i < NX * 2; i++) dash.set(i, cx(i % NX), ry(i < NX ? 1 : 3), ZF + .02, on ? 1 : 0); };
    // Bản vẽ chung trên đỉnh đồi
    const board = k.build([[G.box(2.9, 1.16, .1, .05), C.wood, 0, .95, 0], [G.box(.1, .6, .1, .02), C.woodDark, -1.1, .3, -.02], [G.box(.1, .6, .1, .02), C.woodDark, 1.1, .3, -.02], [G.box(2.72, .98, .04, .03), '#4d7799', 0, .95, .05]]); board.position.set(-1.05, ry(NY), -.3);
    const btxt = k.sign('', 2.6, .9, { bg: 'none', fg: '#fff' }); board.add(btxt); btxt.position.set(0, .95, .08);
    // Kho Giao Lẹ bên trái, dãy tủ Tủ Nhỏ bên phải
    const depot = k.build([[G.box(1.7, 1.9, 1.2, .08), C.white, 0, .95, 0], [G.roof(2, .6, 1.5), C.orange, 0, 2.2, 0], [G.box(1.1, 1.1, .06, .03), C.dark, 0, .95, .59], ...[0, 1, 2].map(i => [G.box(1.1, .1, .05, .02), C.orange, 0, 1.44 - i * .16, .62])]); depot.position.set(-4.75, Y, -1.15);
    const lock = k.build(() => { const p = [[G.box(1.8, 2.1, .7, .08), C.white, 0, 1.05, 0], [G.box(1.9, .14, .8, .04), C.mint, 0, 2.15, 0]]; for (let i = 0; i < 9; i++) p.push([G.box(.5, .54, .06, .04), C.sky, (i % 3 - 1) * .56, .42 + (i / 3 | 0) * .62, .35], [G.box(.06, .13, .04, .01), C.dark, (i % 3 - 1) * .56 + .15, .42 + (i / 3 | 0) * .62, .39]); return p; }, 'c4lock3'); lock.position.set(4.75, Y, -1.25);
    const dock = c => k.build([[G.box(1.75, .14, 1.3, .05), C.gray, 0, -.07, 0], [G.box(1.5, 2.2, 1.05, .04), c, 0, -1.24, 0]], 'c4dock' + c), DL = dock(C.orange), DR = dock(C.mint); DL.position.set(-4.2, ry(1), .1); DR.position.set(4.2, ry(1), .1);
    // Hai đội, mỗi đội một tấm ghi thứ mình nhớ
    const team = [k.person(C.orange, { hat: 'hard' }), k.person(C.mint, { hat: 'hard' })]; team.forEach(p => p.scale.setScalar(.72));
    const say = [k.sign('', 2.1, .44), k.sign('', 2.1, .44)]; say[0].position.set(-2.1, ry(0) + .23, ZF + .03); say[1].position.set(2.1, ry(0) + .23, ZF + .03);
    const box = k.crate(C.wood, .56), lift = r => { DR.position.y = ry(r); };
    // Máy soát chạy trên đỉnh đồi, rọi vệt sáng xuống hầm
    const eye = k.build([[G.box(.9, .12, .5, .05), C.dark, 0, .14, 0], ...[-.3, .3].map(x => [G.cyl(.13, .13, .56, 16), C.steel, x, .13, 0, { rx: Math.PI / 2 }]), [G.box(.7, .56, .46, .12), C.white, 0, .48, 0], [G.cyl(.16, .16, .08, 20), C.dark, 0, .48, .24, { rx: Math.PI / 2 }], [G.cyl(.09, .09, .1, 16), C.sky, 0, .48, .25, { rx: Math.PI / 2, f: 'glow' }]]);
    const lamp = k.mesh(G.sph(.14), C.steel, { glow: .5 }); eye.add(lamp); lamp.position.set(0, .84, 0);
    const beam = k.mesh(G.box(.09, S * 6, .03, .01), C.mint, { opacity: .75, emissive: C.mint, glow: .9 }); beam.visible = false;
    const aim = x => { eye.position.set(x, ry(NY), .02); beam.position.set(x, ry(4), ZF + .05); };

    let mode = 'no', R = 3, dug = false;
    const light = c => { lamp.material.color.set(c); lamp.material.emissive.set(c); }, mid = NX / 2;
    k.explain(depot, 'Giao Lẹ', 'đối tác, viết mã gọi sang theo thứ họ hiểu.', { y: 2.75 });
    k.explain(lock, 'Tủ Nhỏ', 'đội mình, mở cửa đón hàng theo thứ mình hiểu.', { y: 2.45 });
    const bl = k.explain(board, 'Bản vẽ chung', () => mode === 'no' ? 'chưa ai viết ra, mỗi đội nhớ một kiểu.' : 'tệp OpenAPI: ghi rõ từng ô, hai đội cùng nhìn một chỗ.', { y: 1.75 });
    const el = k.explain(eye, 'Máy soát', 'so từng thay đổi với bản vẽ, khác là chặn lại ngay.', { y: 1.15 }); k.tap(hill.mesh, () => k.note('Quả đồi: hai bên không thấy nhau đang làm gì.'));
    const talk = () => { say[0].set('gửi so_tu', C.orange); say[1].set(R === 1 ? 'đợi so_tu' : 'đợi ma_tu', R === 1 ? C.mint : C.yellow); };
    const gap = v => k.stat('gap', v == null ? '–' : v ? v + ' ô' : 'Khớp', v ? 'bad' : v === 0 ? 'good' : '');
    const stand = (i, c, r) => team[i].position.set(cx(c), ry(r), ZF - .55);
    const place = () => { stand(0, -1.1, 1); stand(1, NX + .1, R); team[0].rotation.y = 1.2; team[1].rotation.y = -1.2; box.position.set(-4.6, ry(1), .1); box.rotation.z = 0; k.state(box, null); };
    const fill = r => { for (let c = 0; c < NX; c++) { cut[c] = r < 0 ? -1 : c < mid ? 1 : r; draw(c); } };
    const base = () => { beam.visible = false; light(C.steel); aim(2.15); place(); talk(); };
    const reset = () => { R = mode === 'no' ? 3 : 1; dug = false; lift(R); fill(-1); base(); gap(); k.stat('box', '–'); k.stat('when', '–'); };
    const dig = (i, c, r) => { cut[c] = r; draw(c); stand(i, c, r); k.puff([cx(c), ry(r) + .4, ZF], { n: 5, color: soil, up: 1, spread: .8, size: .08, life: .6 }); k.stage.shadowFrames = 2; };
    const sweep = (a, b, ms, bad) => { const c = bad ? C.red : C.mint; beam.material.color.set(c); beam.material.emissive.set(c); beam.visible = true; return k.tween(ms, t => aim(cx(a) + (cx(b) - cx(a)) * t)); };
    // Thả một thùng qua hầm: khớp thì tới tủ, lệch thì đâm vào vách
    const ship = async () => {
      place(); team[0].position.z = team[1].position.z = .75; k.note('Thả thử một thùng hàng qua hầm.');
      if (R === 1) {
        await k.move(box, { x: 4.4 }, 1500, k.ease.io); await k.hop(box, { x: 4.75, y: ry(2), z: -.6 }, .5, 420); k.puff([4.75, ry(3), -.4], { color: C.mint, n: 10 }); k.stat('box', 'Tới nơi', 'good'); gap(0); return true;
      }
      await k.move(box, { x: cx(mid - 1) - .06 }, 900, k.ease.in); k.puff([cx(mid - 1), ry(2), ZF], { color: soil, n: 14 }); k.state(box, 'hot'); await k.shake(box, 420, .08); k.stat('box', 'Kẹt giữa đồi', 'bad'); gap(Math.abs(R - 1)); return false;
    };
    const build = () => k.run(async () => {
      reset(); k.note(mode === 'no' ? 'Hai đội nhớ miệng, ai đào theo ý nấy.' : mode === 'spec' ? 'Hai đội cùng đào theo vạch trên bản vẽ.' : 'Đào tới đâu, máy so với bản vẽ tới đó.');
      if (mode === 'eye') light(C.mint);
      for (let n = 0; n < mid; n++) { dig(0, n, 1); dig(1, NX - 1 - n, R); if (mode === 'eye') { beam.visible = true; aim(cx(NX - 1 - n)); } await k.wait(260); }
      beam.visible = false; dug = true; gap(Math.abs(R - 1)); await k.wait(350);
      const ok = await ship(); k.stat('when', ok ? 'Không có lỗi' : 'Khi đang chạy', ok ? 'good' : 'bad');
      k.note(ok ? 'Gặp nhau đúng chỗ. Một cái tên ô, hai bên hiểu như nhau.' : 'Bên gửi “so_tu”, bên đợi “ma_tu”. Ra bản thật mới biết là lệch.', ok ? 'good' : 'bad');
    });
    const shift = () => k.run(async () => {
      if (!dug || mode !== 'no') { R = mode === 'no' ? 3 : 1; dug = true; lift(R); fill(R); } base(); k.stat('box', '–'); k.stat('when', '–'); gap(Math.abs(R - 1));
      const to = mode !== 'no' || R === 2 ? 3 : 2;
      if (mode === 'eye') {
        light(C.mint); say[1].set('đợi ma_tu', C.yellow); k.note('Đội Tủ Nhỏ định đổi tên ô, đưa bản sửa lên soát.'); await sweep(NX - 2, mid + 3, 900, true); light(C.red); k.stat('when', 'Trước khi ra', 'good');
        k.note('Khác bản vẽ: máy chặn ngay, hầm đang chạy không bị đụng tới.', 'good'); await k.shake(team[1], 500); await k.wait(900); talk(); light(C.mint); beam.visible = false; aim(2.15); await ship(); k.note('Thùng vẫn tới. Muốn đổi thật thì sửa bản vẽ trước, hai bên cùng duyệt.', 'good'); return;
      }
      k.note(mode === 'no' ? 'Đội Tủ Nhỏ đoán lại lần nữa rồi đào.' : 'Tháng sau, đội Tủ Nhỏ dời cửa mà quên sửa bản vẽ.');
      const r0 = R; R = to; talk(); k.tween(1100, t => lift(r0 + (to - r0) * t));
      for (let c = NX - 1; c >= mid; c--) { dig(1, c, to); await k.wait(170); }
      gap(Math.abs(R - 1)); await k.wait(300); await ship(); k.stat('when', 'Khi đang chạy', 'bad');
      k.note(mode === 'no' ? 'Gần hơn mà vẫn lệch. Không có bản vẽ thì lấy gì làm đúng?' : 'Có bản vẽ mà không ai soát thì trước sau cũng lệch.', 'bad');
    });
    const setMode = m => { mode = m; k.state(board, m === 'no' ? 'ghost' : null); btxt.set(m === 'no' ? '?' : 'OpenAPI\nso_tu: số'); bl.text(m === 'no' ? 'Chưa vẽ ra giấy' : 'Bản vẽ chung'); paint(m !== 'no'); eye.visible = m === 'eye'; el.show(m === 'eye'); k.run(async () => reset()); };
    setMode('no');

    return {
      fit: { center: [0, 2.1, 0], box: [11.3, 4.3, 3.4], az: .1, pol: 1.2, tall: { box: [11.2, 4.5, 3], az: .06, pol: 1.18 } },
      stats: [['gap', 'Hai đầu lệch'], ['box', 'Thùng hàng'], ['when', 'Biết lỗi lúc']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Cách làm', options: [['no', 'Nhớ miệng'], ['spec', 'Có bản vẽ'], ['eye', 'Thêm máy soát']], value: 'no' },
        { type: 'btn', id: 'dig', label: 'Đào hầm', main: true },
        { type: 'btn', id: 'shift', label: 'Dời một đầu' },
      ],
      hello: 'Giao Lẹ và Tủ Nhỏ đào từ hai đầu. Bấm “Đào hầm” xem có gặp nhau.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'no' ? 'Không ai viết ra. Đào hầm thử xem.' : v === 'spec' ? 'Một bản vẽ chung, vạch sẵn trên đồi. Đào lại xem.' : 'Máy so mọi thay đổi với bản vẽ. Thử “Dời một đầu” xem.'); }
        if (id === 'dig') build(); if (id === 'shift') shift();
      },
      tick(dt, t) { for (let i = 0; i < 2; i++) team[i].children[0].position.y = Math.abs(Math.sin(t * 5 + i)) * .03; },
    };
  },
};
