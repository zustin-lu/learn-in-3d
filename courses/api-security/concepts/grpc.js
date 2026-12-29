export default {
  real: 'Hai nhà máy cạnh nhau',
  map: [['Khuôn hai bên cùng giữ', 'File .proto'], ['Khay có ngăn đánh số', 'Protocol Buffers, số thứ tự trường'], ['Ống khí nén nhiều làn', 'HTTP/2: nhiều stream, một kết nối'], ['Nhãn chữ dán trên từng món', 'Tên trường trong JSON']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Hai nhà máy cạnh nhau gửi đồ suốt ngày. Dán nhãn chữ cho từng món thì lâu. Nên hai bên giữ một cái khuôn giống nhau: ngăn 1 là số tủ, ngăn 2 là số giờ. Cứ đặt đúng ngăn là bên kia hiểu.',
  kid: ['Không dán nhãn thì sao biết món nào là món nào ạ?',
    ['Nhìn ngăn là biết. Hai bên giữ khuôn giống nhau, ngăn 1 luôn là số tủ.', '“Giống khay cơm ở trường!”'],
    ['Vì hai service dùng chung file proto nên decode theo số thứ tự trường.', '“Đi-cốt là gì ạ?” Đúng, nhưng Na chỉ cần nghe về cái khay và số ngăn thôi.'],
    ['Bên kia mở ra xem rồi đoán, món nào trông giống số tủ thì là số tủ.', '“Đoán sai thì sao ạ?” Số 3 nằm đâu cũng chỉ là số 3. Phải nhìn số ngăn, không đoán được.']],
  gaps: [
    ['Một bên đổi chỗ hai ngăn thì sao ạ?', 'Bên kia vẫn xếp theo khuôn cũ nên đọc nhầm, có khi chẳng ai kêu tiếng nào.', 'Chọn “Khay gRPC”, bấm “Đổi số ngăn”.'],
    ['Muốn gửi thêm một món mới thì làm sao?', 'Thêm ngăn mới, số mới. Bên chưa có khuôn mới thì bỏ qua ngăn lạ đó, mấy ngăn cũ vẫn đúng.'],
    ['Sao không dùng khay này cho cả khách ngoài phố?', 'Khách ngoài phố không giữ khuôn, nhìn khay toàn số thì chịu. Gửi cho họ thì cứ dán nhãn chữ cho dễ đọc.'],
  ],
  when: ['Dịch vụ trong nhà gọi nhau dày, cần nhanh và gọn', 'Nhiều ngôn ngữ, muốn sinh mã hai đầu từ một khuôn', 'Cần dòng tin chảy liên tục, một hoặc hai chiều'],
  cost: ['Trình duyệt không gọi thẳng được: cần gRPC-Web hoặc cầu nối', 'Tin nhị phân, thiếu khuôn thì mở ra chỉ thấy số ngăn, khó đoán', 'Kết nối sống lâu nên bộ chia tải tầng 4 dồn vào một máy'],
  numbers: [['Tin trong mô hình, dạng JSON', '32 byte'], ['Cùng tin đó, Protocol Buffers (chưa kể 5 byte khung gRPC)', '6 byte'], ['Số ngăn chỉ tốn 1 byte', '1 tới 15']],
  say: 'Các dịch vụ nội bộ gọi nhau dày đặc thì tôi dùng gRPC: khuôn .proto sinh mã cho cả hai đầu, tin nhị phân gọn, nhiều cuộc gọi chung một kết nối HTTP/2. Đổi lại khó soi bằng mắt, trình duyệt cần cầu nối, số trường đã bỏ không được dùng lại, và phải chia tải theo từng cuộc gọi. API cho bên ngoài tôi vẫn để REST.',
  deep: [
    ['Sửa khuôn thế nào để không gãy bên kia?', 'Thêm trường thì dùng số mới: bên cũ bỏ qua, bên mới thấy thiếu thì lấy giá trị mặc định. Không đổi số hay kiểu, và trường đã xóa thì ghi reserved để không ai dùng lại số đó. Đổi tên thì tin nhị phân vẫn đọc được, nhưng mã sinh ra và bản JSON sẽ gãy.'],
    ['Vì sao thêm máy mà tải vẫn dồn vào một máy?', 'gRPC giữ một kết nối HTTP/2 rất lâu. Bộ chia tải tầng 4 chỉ chọn máy lúc mở kết nối, nên mọi cuộc gọi sau dính vào đó. Cần bộ chia tải tầng 7 hiểu HTTP/2, hoặc để bên gọi tự chia.'],
    ['REST trên HTTP/2 cũng nhiều làn, vậy gRPC hơn gì?', 'Đúng, nhiều làn là công của HTTP/2, và rớt một gói TCP thì mọi làn vẫn cùng khựng. gRPC thêm khuôn chung, mã sinh sẵn, streaming và deadline cho từng cuộc gọi. Gọi thưa, hoặc JSON đã nén và giữ kết nối, thì phần nhanh hơn khó thấy.'],
  ],
  quiz: [
    { q: 'Bạn xóa trường số 4 “ghi chú”. Tháng sau cần thêm trường “mã giảm giá”. Đặt số mấy?', a: ['Số 4, vì chỗ đó đang trống', 'Số mới, và khóa luôn số 4', 'Số nào cũng được, miễn khác tên'], ok: 1, why: 'Bản cũ và tin đã lưu vẫn hiểu số 4 là “ghi chú”, dùng lại là đọc nhầm trong im lặng. Tên không nằm trong tin nên khác tên cũng không cứu được.' },
    { q: 'Dịch vụ Kho chạy 5 bản sau bộ chia tải tầng 4. Gọi bằng gRPC thì một bản nóng, bốn bản rảnh. Vì sao?', a: ['Kết nối mở một lần rồi dùng mãi', 'Tin nhị phân nặng, khó chia đều', 'Bốn bản kia đang giữ khuôn cũ'], ok: 0, why: 'Tầng 4 chia theo kết nối, mà gRPC gom mọi cuộc gọi vào một kết nối. Tin nhị phân còn nhẹ hơn, và khuôn cũ thì bỏ qua trường lạ chứ không từ chối việc.' },
    { q: 'Hàng trăm đối tác, đủ loại công nghệ, cần gọi API đặt tủ. Mở cửa nào cho họ?', a: ['gRPC, vì tin gọn và nhanh nhất', 'gRPC-Web, vì ai cũng gọi được', 'REST với JSON, kèm bản OpenAPI'], ok: 2, why: 'Người ngoài cần dễ đọc, dễ thử, công cụ nào cũng gọi được. gRPC bắt họ giữ khuôn và sinh mã, còn gRPC-Web chỉ là cầu nối cho trình duyệt.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, HX = 4.5, X = 3.3, F = [['so_tu', 'tủ', C.yellow], ['so_gio', 'giờ', C.sky], ['gia', 'giá', C.pink]], CALLS = [[12, 3, 15], [18, 2, 10], [30, 5, 25]];
    k.platform(11.8, 5, '#e7e8da', Y).position.z = .2;
    // Hai nhà máy: tường, mái răng cưa, ống khói, màn hình
    const plant = (x, c) => { const g = k.build([[G.box(2.3, 3, 1.9, .06), C.white, 0, 1.5, 0], [G.box(2.4, .3, 2, .05), c, 0, .15, 0], [G.roof(1.2, .5, 2), c, -.58, 3.24, 0], [G.roof(1.2, .5, 2), c, .58, 3.24, 0], [G.cyl(.15, .19, 1), C.woodDark, x < 0 ? -.8 : .8, 3.6, -.55], [G.box(2, 1.44, .06, .05), C.dark, 0, 2.08, .95]]); g.position.set(x, Y, -.75); return g; };
    const from = plant(-HX, C.blue), to = plant(HX, C.orange), show = [k.sign('', 1.86, 1.3), k.sign('', 1.86, 1.3)];
    show.forEach((s, i) => s.position.set(i ? HX : -HX, Y + 2.08, .24));
    // Băng chuyền một làn cho gói có nhãn
    const belt = k.build(() => { const p = [[G.box(6.7, .14, .74, .05), C.dark, 0, .5, 0], [G.box(6.7, .07, .08, .02), C.steel, 0, .56, .38, { f: 'metal' }]]; for (const x of [-2.5, 0, 2.5]) p.push([G.box(.14, .45, .6, .03), C.steel, x, .24, 0]); return p; }); belt.position.set(0, Y, .15);
    const parcels = F.map(([n, , c]) => { const b = k.build([[G.box(.42, .38, .4, .04), c, 0, .19, 0], [G.box(.44, .39, .09, .01), '#fff', 0, .19, 0], [G.box(.04, .4, .04, .01), C.woodDark, 0, .52, 0]]), s = k.sign('', 1.62, .56, { bg: '#fffaf0', fg: C.navy }); b.add(s); s.position.set(0, .86, .04); b.sign = s; return b; });
    // Ống khí nén ba làn
    const LY = [1.5, 2.2, 2.9], LZ = -.75, tubes = k.build(() => LY.flatMap(y => [[G.cyl(.32, .32, 6.7, 24), '#dcecf2', 0, y, 0, { rz: Math.PI / 2, f: 'glass' }], ...[-3.2, -1.1, 1.1, 3.2].map(x => [G.torus(.33, .035), C.steel, x, y, 0, { ry: Math.PI / 2 }])])); tubes.position.set(0, Y, LZ);
    // Khay ba ngăn: màu là loại món, vị trí là số ngăn
    const tray = order => { const g = k.build([[G.box(1.14, .1, .36, .03), C.navy, 0, -.17, 0], ...order.map((f, i) => [G.box(.31, .3, .3, .04), F[f][2], (i - 1) * .36, .02, 0])], 'khay' + order), d = order.map((f, i) => { const s = k.sign('', .3, .28, { bg: 'none', fg: C.navy }); g.add(s); s.position.set((i - 1) * .36, .02, .16); return s; }); g.nums = v => order.forEach((f, i) => d[i].set(v[f])); g.visible = false; return g; };
    const trays = [0, 1, 2].map(() => tray([0, 1, 2])), odd = tray([0, 2, 1]);
    // Hai tấm khuôn giống nhau trước cửa
    const mold = x => { const g = k.build([[G.box(2.16, 1.3, .12, .06), C.navy, 0, 0, 0], [G.box(1.96, .5, .04, .03), C.dark, 0, .33, .06], [G.box(.12, .5, .4, .03), C.woodDark, -.8, -.55, -.25], [G.box(.12, .5, .4, .03), C.woodDark, .8, -.55, -.25]]); g.position.set(x, Y + .72, 1.75); g.rotation.x = -.3; g.slot = [0, 1, 2].map(i => { const s = k.sign('', .6, .56, { fg: C.navy }); g.add(s); s.position.set((i - 1) * .65, -.28, .08); return s; }); g.fill = o => o.forEach((f, i) => g.slot[i].set(`${i + 1}\n${F[f][1]}`, F[f][2])); g.fill([0, 1, 2]); return g; };
    const mA = mold(-HX), mB = mold(HX), wire = k.path([[X, .95, .15], [-X, .95, .15]]);

    let mode = 'json', got = 0, bad = 0, smoke = 0;
    const text = (a, b, c) => `Tủ ${a}\n${b} giờ\n${c} nghìn`, stats = () => { k.stat('size', mode === 'json' ? '32 byte' : '6 byte', mode === 'json' ? '' : 'good'); k.stat('got', got); k.stat('bad', bad, bad ? 'bad' : ''); };
    k.explain(from, 'Dịch vụ Đặt tủ', 'bên gửi. Màn hình ghi điều muốn nói.', { y: 3.75 });
    k.explain(to, 'Dịch vụ Kho', 'bên nhận. Màn hình ghi điều nó đọc ra được.', { y: 3.75 });
    const ml = k.explain(mA, 'Khuôn', () => mode === 'json' ? 'chưa có, nên món nào cũng phải tự mang nhãn.' : 'file .proto: ngăn số mấy chứa món gì, hai bên giữ y hệt.', { y: -.95, z: 1.3 });
    const mr = k.explain(mB, 'Khuôn', () => mode === 'json' ? 'chưa có, nên phải đọc chữ trên từng nhãn.' : 'món nằm ở ngăn nào thì hiểu theo ngăn đó.', { y: -.95, z: 1.3 });
    const tl = k.explain(tubes, 'Ống ba làn', () => mode === 'json' ? 'chưa mở. Đang dùng băng chuyền một làn.' : 'HTTP/2: một kết nối, nhiều cuộc gọi cùng lúc.', { y: 3.5 });
    k.tap(belt, () => k.note('Đây là HTTP/1.1: xong cuộc này mới tới cuộc sau. JSON cũng đi HTTP/2 được.'));
    const reset = () => { got = bad = 0; parcels.forEach(p => { p.visible = false; }); [...trays, odd].forEach(t => { t.visible = false; t.scale.setScalar(1); }); show[0].set('Chờ gửi', C.dark, '#fff'); show[1].set('Chưa có gì', C.dark, '#fff'); mA.fill([0, 1, 2]); mA.slot.concat(mB.slot).forEach(s => { s.visible = mode === 'pb'; }); stats(); };
    const arrive = (v, wrong) => { got++; if (wrong) bad++; show[1].set(text(...v), wrong ? C.red : '#bfe0cd', wrong ? '#fff' : C.navy); stats(); k.puff([HX, 2.2, .6], { color: wrong ? C.red : C.mint, n: 8 }); };
    // JSON: từng món một gói, một nhãn, nối đuôi trên một làn
    const json = async (c, order = [0, 1, 2]) => {
      const v = CALLS[c], seen = ['?', '?', '?']; show[0].set(text(...v), C.white, C.navy); show[1].set(text(...seen), C.dark, '#fff');
      await Promise.all(order.map((f, i) => { const p = parcels[f]; p.sign.set(`"${F[f][0]}": ${v[f]}`); p.position.set(-X, Y + .57, .15); return k.tween(1350, t => { p.visible = t > 0 && t < 1; p.position.x = -X + 2 * X * t; }, k.ease.lin, i * 380).then(() => { p.visible = false; seen[f] = v[f]; show[1].set(text(...seen), C.dark, '#fff'); }); }));
      arrive(v); await k.send(wire, { color: C.mint, speed: 16, size: .15 });
    };
    // Protocol Buffers: cả tin là một khay, chui vào làn riêng, tới nơi thì úp lên khuôn
    const pipe = async (g, lane, v, ms, read) => {
      g.nums(v); g.rotation.x = 0; g.scale.setScalar(1); g.position.set(-X, Y + LY[lane], LZ + .2); g.visible = true;
      await k.tween(ms, t => { g.position.x = -X + (2 * X - .5) * t; }, k.ease.io);
      // Ra khỏi ống: vòng qua trước mặt tường rồi mới sang ngang
      const p = g.position, x0 = p.x, y0 = p.y, z0 = p.z; await k.tween(620, t => { const q = k.ease.out(t); g.scale.setScalar(1 + t * .75); g.rotation.x = -.3 * t; p.set(x0 + (HX - x0) * t * t * (3 - 2 * t) * t, y0 + (Y + 1.21 - y0) * t, z0 + (1.86 - z0) * q); }, k.ease.lin); arrive(read || v, !!read);
    };
    const go = () => k.run(async () => {
      reset();
      if (mode === 'json') {
        k.note('Món nào cũng gói riêng, dán nhãn chữ dài.'); await json(0);
        k.note('Xong cuộc này, nghe trả lời rồi mới gửi cuộc sau.'); await json(1); await json(2);
        k.note('3 cuộc nối đuôi nhau. Mỗi tin 32 byte, phần lớn là nhãn.', 'bad');
      } else {
        k.note('Cả tin gọn một khay. Ba làn chạy cùng lúc.'); show[0].set('3 cuộc\ncùng lúc', C.white, C.navy);
        await Promise.all([1700, 1000, 2400].map((ms, i) => pipe(trays[i], i, CALLS[i], ms).then(() => k.wait(420)).then(() => { trays[i].visible = i === 2; if (i === 1) k.note('Làn giữa tới trước, không phải chờ làn nào.'); })));
        k.note('3 cuộc về trong một nhịp. Thân mỗi tin 6 byte, chưa kể khung và header.', 'good');
      }
    });
    const swap = () => k.run(async () => {
      reset(); const v = CALLS[0];
      if (mode === 'json') { k.note('Đổi thứ tự gói: giá đi trước, số giờ đi sau.'); await json(0, [0, 2, 1]); k.note('Vẫn đọc đúng, vì nhãn đi kèm từng món. Đổi lại là tin to.', 'good'); return; }
      k.note('Một bên tự đổi khuôn: ngăn 2 thành giá, ngăn 3 thành giờ.'); show[0].set(text(...v), C.white, C.navy); await k.wait(300); await k.move(mA, { s: 1.12 }, 260); mA.fill([0, 2, 1]); await k.move(mA, { s: 1 }, 260); await k.wait(700);
      k.note('Bên Kho không hay biết, vẫn úp khay lên khuôn cũ.'); await pipe(odd, 1, v, 1500, [v[0], v[2], v[1]]); k.shake(mB, 500);
      k.note('Đọc thành 15 giờ, 3 nghìn. Ngăn nào cũng là số nên không ai báo lỗi.', 'bad');
    });
    const setMode = m => { mode = m; const j = m === 'json'; k.state(tubes, j ? 'ghost' : null); k.state(belt, j ? null : 'ghost'); [mA, mB].forEach(g => k.state(g, j ? 'ghost' : null)); ml.text(j ? 'Chưa có khuôn' : 'Khuôn'); mr.text(j ? 'Chưa có khuôn' : 'Khuôn'); tl.show(!j); k.run(async () => reset()); };
    setMode('json');

    return {
      fit: { center: [0, 1.75, .2], box: [11.4, 4.4, 4.2], az: .06, pol: 1.16, tall: { box: [11.4, 4.2, 3.2], az: .03, pol: 1.12 } },
      stats: [['size', 'Cỡ phần thân'], ['got', 'Đã nhận'], ['bad', 'Đọc sai']],
      controls: [
        { type: 'seg', id: 'mode', options: [['json', 'Nhãn JSON'], ['pb', 'Khay gRPC']], value: 'json' },
        { type: 'btn', id: 'go', label: 'Gửi 3 cuộc gọi', main: true },
        { type: 'btn', id: 'swap', label: 'Đổi số ngăn' },
      ],
      hello: 'Bấm “Gửi 3 cuộc gọi”, để ý nhãn to hơn hàng.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'pb' ? 'Hai bên giữ chung một khuôn. Gửi lại 3 cuộc gọi xem.' : 'Không khuôn, món nào cũng tự mang nhãn. Gửi thử xem.'); } if (id === 'go') go(); if (id === 'swap') swap(); },
      tick(dt) { smoke += dt; if (smoke > .9) { smoke = 0; k.puff([-HX - .8, Y + 4.2, -1.3], { n: 1, color: C.gray, g: -.3, up: .5, spread: .12, size: .15, life: 1.6, grow: true }); k.puff([HX + .8, Y + 4.2, -1.3], { n: 1, color: C.gray, g: -.3, up: .5, spread: .12, size: .15, life: 1.6, grow: true }); } },
    };
  },
};
