export default {
  real: 'Quầy lấy đồ',
  map: [['Ba cửa, mỗi cửa một khay cố định', 'REST: /khach/7, /tu/12, /don/88'], ['Tờ gọi món ghi đúng ô cần', 'Câu hỏi (query) chọn từng trường'], ['Một quầy nhận mọi tờ', 'Một endpoint: POST /graphql'], ['Không nhận tờ lồng quá sâu', 'Giới hạn độ sâu và chi phí câu hỏi']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Căng tin bán theo khay. Bé chỉ thích trứng mà phải bưng cả khay, lại xếp hàng ở ba cửa. Giờ bé viết ra giấy: trứng, cơm, nước. Cô gom đúng ba món, đưa một lần.',
  kid: ['Vậy bé viết thật nhiều món vào giấy được không ạ?',
    ['Được, nhưng có mức. Viết dài quá thì cô trả lại giấy, không đi lấy.', '“Vậy bé viết vừa đủ ăn thôi!”'],
    ['Query phải qua giới hạn độ sâu và chi phí, vượt thì resolver không chạy.', '“Rì-xôn-vờ là món gì ạ?” Đúng, nhưng với bé chỉ cần nói tờ giấy có mức.'],
    ['Được hết, vì viết bao nhiêu món thì cô cũng chỉ đi lấy có một chuyến.', '“Cô khỏe thế ạ?” Bé đi một chuyến, còn cô phải chạy khắp kho. Giấy càng dài thì cô càng mệt.']],
  gaps: [
    ['Sao không bày sẵn cho mỗi bạn một khay đúng ý?', 'Vài bạn thì được, còn gọn hơn nữa. Cả trăm bạn, mỗi bạn một ý, thì bày không xuể.', 'Chọn “Cửa có sẵn”, bấm “Điện thoại” rồi “Màn hình lớn”, so ô “Ô thừa”.'],
    ['Viết món trong món trong món thì sao ạ?', 'Mỗi món kéo theo ba món nữa: ba, chín, hai mươi bảy. Nên cô đếm trước, sâu quá thì trả giấy.', 'Bấm “Gọi lồng sâu” ở “Tờ gọi món”, rồi thử lại ở “Có giới hạn”.'],
    ['Bé ghi món của bạn khác thì cô có đưa không?', 'Không. Cô xem từng món có phải của bé không, chứ không chỉ nhìn một lần ở cửa.'],
  ],
  when: ['Nhiều loại màn hình, mỗi nơi cần một phần dữ liệu', 'Dữ liệu nối nhau nhiều tầng: khách, tủ, đơn', 'Đội app đổi màn hình hằng tuần, không muốn chờ API mới'],
  cost: ['Phải chặn câu hỏi quá sâu, quá đắt', 'Chung một địa chỉ POST nên khó cache ở CDN hơn GET', 'Dễ dính N+1, và phải kiểm quyền ở mọi đường tới dữ liệu'],
  numbers: [['Số địa chỉ để gọi', '1'], ['Độ sâu tối đa hay gặp, tùy API', '10 tới 20 tầng'], ['Lỗi một phần thường trả', '200 + errors']],
  say: 'GraphQL cho mỗi màn hình tự chọn trường và lấy dữ liệu nối nhau trong một lượt gọi. Đổi lại phải giới hạn độ sâu và chi phí, gom truy vấn để tránh N+1, kiểm quyền ở tầng dữ liệu, và cache khó hơn. Ít loại màn hình thì tôi chọn REST kèm một cửa gộp (BFF).',
  deep: [
    ['Giới hạn độ sâu đã đủ chưa?', 'Chưa. Câu hỏi nông mà xin 10.000 dòng, hoặc nhét cả trăm câu vào một lượt (alias, batch), vẫn làm kho nghẹt. Phải chấm điểm theo số dòng xin, bắt buộc phân trang và đặt giờ chờ. API chỉ cho app nhà thì chắc nhất là chỉ nhận câu đã đăng ký trước (trusted documents). APQ thì khác: nó chỉ gửi mã băm thay cho câu dài, câu lạ vẫn chạy.'],
    ['Kiểm quyền đặt ở đâu?', 'Ở tầng dữ liệu hoặc nghiệp vụ, nơi đường nào cũng phải đi qua. Cùng một hồ sơ khách có thể lấy qua ô khách, qua chủ của tủ, hay qua người đặt đơn. Chỉ kiểm ở cửa đầu tiên thì mấy đường vòng kia lọt hết.'],
    ['Biểu đồ lỗi 5xx vẫn phẳng mà khách kêu trắng màn hình?', 'GraphQL trả được một phần dữ liệu kèm mảng errors, mã HTTP thường vẫn là 200 (bản thảo chuẩn mới đề nghị 294). Nên app và giám sát đều phải đọc errors. Ô khai báo “không được null” mà hỏng thì cả khối cha cũng thành null.'],
  ],
  quiz: [
    { q: 'Vừa chuyển sang GraphQL, trang 50 đơn kèm tên khách chậm hẳn. Xem gì trước?', a: ['Số câu truy vấn xuống kho mỗi lượt hỏi', 'Độ dài câu hỏi trình duyệt gửi lên', 'Phiên bản HTTP mà trình duyệt đang dùng'], ok: 0, why: 'Rất hay gặp: 1 câu lấy đơn rồi 50 câu lấy từng khách (N+1). Câu hỏi chỉ vài trăm byte, và chỉ có một chuyến đi nên đổi phiên bản HTTP gần như không giúp.' },
    { q: 'Hãng có một app, 6 màn hình, một đội viết cả hai đầu, và muốn chuyển hết sang GraphQL. Bạn khuyên gì?', a: ['Chuyển, vì một chuyến thì luôn nhanh hơn', 'Giữ REST, thêm cửa gộp cho màn hình cần', 'Chuyển, rồi mở luôn cho đối tác dùng chung'], ok: 1, why: 'GraphQL có lợi khi nhiều bên gọi, mỗi bên một kiểu. Một app thì cửa gộp là đủ. Một chuyến vẫn chậm nếu phía sau lấy dở, còn mở cho người ngoài thì càng phải lo câu hỏi đắt.' },
    { q: 'API GraphQL công khai bỗng nghẹt, dù số lượt gọi vẫn thấp. Chốt nào trúng nhất?', a: ['Giảm số lượt gọi mỗi phút', 'Thêm máy chủ rồi theo dõi', 'Chấm điểm từng câu hỏi'], ok: 2, why: 'Lượt thấp mà nghẹt nghĩa là vài câu rất đắt, đếm lượt không bắt được. Thêm máy thì câu đắt vẫn đắt. Chấm điểm theo độ sâu và số dòng, quá mức thì từ chối trước khi chạm kho.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, X = [-2.15, 0, 2.15], HUE = [C.pink, C.yellow, C.sky], M = 120, S = .34;
    k.platform(11.4, 5, '#e6dfe6', Y);
    // Ba tủ dữ liệu, mỗi tủ bốn ô
    const shelf = X.map((x, g) => {
      const p = [[G.box(2, 2.3, .8, .06), C.white, 0, 1.15, 0], [G.box(2.1, .46, .9, .05), HUE[g], 0, 2.45, 0]];
      for (let i = 0; i < 4; i++) p.push([G.box(.84, .84, .04, .03), '#5d6b66', -.46 + i % 2 * .92, .62 + (i >> 1) * .96, .4], [G.box(.5, .5, .4, .06), HUE[g], -.46 + i % 2 * .92, .5 + (i >> 1) * .96, .5]);
      const b = k.build(p); b.position.set(x, Y, -1.6); const s = k.sign(['Khách', 'Tủ', 'Đơn'][g], 1.5, .4, { bg: 'none', fg: C.navy }); b.add(s); s.position.set(0, 2.45, .47); return b;
    });
    // Điện thoại nhỏ ba ô, màn hình lớn chín ô
    const phP = [[G.box(1.25, 2.3, .16, .14), C.dark, 0, 1.2, 0], [G.box(1.08, 2.06, .03, .06), C.white, 0, 1.2, .08, { f: 'glow' }]], tvP = [[G.box(2.5, 2, .14, .08), C.dark, 0, 1.5, 0], [G.box(2.32, 1.82, .03, .03), C.white, 0, 1.5, .07, { f: 'glow' }], [G.box(.2, .6, .12, .03), C.steel, 0, .3, -.04], [G.box(1.2, .08, .6, .03), C.steel, 0, .04, 0]];
    const pL = [0, 1, 2].map(i => [-.26, 1.72 - i * .52]), tL = Array.from({ length: 9 }, (_, i) => [-.7 + (i / 3 | 0) * .7, 2.06 - i % 3 * .56]);
    for (const [x, y] of pL) phP.push([G.box(.4, .4, .02, .04), '#cfd6cd', x, y, .1], [G.box(.4, .08, .02, .01), '#cfd6cd', .24, y, .1]);
    for (const [x, y] of tL) tvP.push([G.box(.42, .42, .02, .04), '#cfd6cd', x, y, .09]);
    const ph = k.build(phP), tv = k.build(tvP); ph.position.set(-4.7, Y, .35); ph.rotation.y = .42; tv.position.set(4.35, Y, .2); tv.rotation.y = -.4;
    const bin = k.build([-3.55, 2.75].flatMap(x => [[G.box(1.15, .1, .8, .03), C.woodDark, x, Y + .05, 1.85], [G.box(1.15, .3, .06, .02), C.wood, x, Y + .15, 2.25], [G.box(.06, .3, .8, .02), C.wood, x - .56, Y + .15, 1.85], [G.box(.06, .3, .8, .02), C.wood, x + .56, Y + .15, 1.85]]));
    const spot = (o, L) => { o.updateMatrixWorld(true); return L.map(([x, y]) => [...o.localToWorld(new THREE.Vector3(x, y, .24)).toArray(), o.rotation.y]); };
    const DEV = { ph: { at: [-3.35, .75], slot: spot(ph, pL), need: 1, bin: -3.55, name: 'Điện thoại', list: 'tên, số tủ,\ngiờ mở' }, tv: { at: [2.75, .75], slot: spot(tv, tL), need: 3, bin: 2.75, name: 'Màn hình lớn', list: '9 ô: khách,\ntủ và đơn' } };
    // Quầy gọi món, người đội mâm chạy đi chạy về
    const desk = k.build([[G.box(2.3, .8, .7, .06), C.white, 0, .4, 0], [G.box(2.5, .1, .85, .04), C.wood, 0, .84, 0], [G.box(1.9, .34, .03, .02), C.mint, 0, .42, .36]]); desk.position.set(0, Y, .1);
    const cook = k.person(C.mint, { hat: 'chef' }); cook.position.set(-.75, Y + .1, -.62);
    const boy = k.person(C.orange, { hat: 'cap', hatColor: C.yellow }), mam = k.build([[G.cyl(.58, .52, .07), C.wood, 0, 1.3, 0]]); boy.add(mam);
    const guest = k.person(C.purple), paper = k.sign('', 1.25, .85, { bg: '#fffaf0', fg: C.navy }), cube = k.many(G.box(S, S, S, .04), M);
    const big = k.label([0, 3.1, -1.6], '', { tone: 'hot' }).show(false), warn = t => { big.text(t).show(true); kl.show(false); };

    let mode = 'rest', trip = 0, take = 0, waste = 0;
    const kl = k.explain(shelf[1], 'Kho dữ liệu', 'ba tủ: thông tin khách, thông tin tủ, thông tin đơn.', { y: 2.95 });
    k.explain(ph, 'Cần 3 ô', 'màn điện thoại nhỏ, chỉ hiện tên khách, số tủ, giờ mở.', { y: 2.55 });
    k.explain(tv, 'Cần 9 ô', 'màn hình ở sảnh, hiện nhiều hơn: mỗi tủ dữ liệu ba ô.', { y: 2.75 });
    k.explain(bin, 'Chỗ bỏ đồ thừa', 'ô mang về mà màn hình không dùng: tốn mạng, tốn pin.', { x: -3.55, y: -.5, z: 2.4 });
    const dl = k.explain(desk, 'Quầy gọi món', () => mode === 'max' ? 'đếm tờ giấy sâu mấy tầng trước, quá 5 tầng thì không lấy.' : 'đọc tờ giấy, gom đúng những ô được ghi.', { y: -.3, z: .5 });
    const stats = () => { k.stat('trip', trip, trip > 1 ? 'bad' : trip ? 'good' : ''); k.stat('take', take, take > 99 ? 'bad' : ''); k.stat('waste', waste, waste ? 'bad' : trip ? 'good' : ''); };
    const put = (i, x, y, z, ry = 0) => cube.set(i, x, y, z, 1, ry);
    const hop = (i, [x, y, z, ry = 0], h, ms, delay = 0) => { const a = cube.at[i]; return k.tween(ms, t => put(i, a[0] + (x - a[0]) * t, a[1] + (y - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (z - a[2]) * t, ry * t), k.ease.io, delay); };
    const mamAt = (j, n) => { const c = n > 4 ? 3 : n > 3 ? 2 : n; return [boy.position.x + (j % c - (c - 1) / 2) * .37, Y + 1.52, boy.position.z + ((j / c | 0) - (Math.ceil(n / c) - 1) / 2) * .37]; };
    const walk = (x, z, ms, b = 0, n = 0, sheet) => { const a = boy.position.x, c = boy.position.z; boy.rotation.y = Math.atan2(x - a, z - c); return k.tween(ms, t => { boy.position.set(a + (x - a) * t, Y, c + (z - c) * t); for (let j = 0; j < n; j++) put(b + j, ...mamAt(j, n)); if (sheet) paper.position.set(boy.position.x, Y + 1.85, boy.position.z); }); };
    const fromShelf = (i, g, j) => { cube.color(i, HUE[g]); put(i, X[g] - .46 + j % 2 * .92, Y + .5 + (j >> 1) * .96, -1.05); };
    const reset = () => { trip = take = waste = 0; for (let i = 0; i < M; i++) cube.hide(i); shelf.forEach(s => k.state(s, null)); boy.position.set(-2.6, Y, 1.5); boy.rotation.y = .3; paper.visible = guest.visible = false; boy.visible = true; paper.scale.setScalar(1); big.show(false); kl.show(true); stats(); };

    const ask = id => k.run(async () => {
      reset(); const d = DEV[id], n = d.need; boy.position.set(d.at[0], Y, d.at[1]);
      if (mode === 'rest') {
        for (let g = 0; g < 3; g++) {
          const b = g * 4; k.note([`${d.name} cần ${n} ô ở tủ Khách. Cửa này chỉ đưa cả khay 4 ô.`, `Còn thiếu ô bên tủ Tủ: đi chuyến nữa.`, 'Vẫn thiếu ô bên tủ Đơn: chuyến thứ ba.'][g], g ? 'bad' : '');
          await walk(X[g], -.45, 520); for (let j = 0; j < 4; j++) fromShelf(b + j, g, j); await Promise.all([0, 1, 2, 3].map(j => hop(b + j, mamAt(j, 4), .4, 300, j * 40)));
          await walk(...d.at, 520, b, 4); trip++; take += 4; waste += 4 - n;
          await Promise.all([0, 1, 2, 3].map(j => { const w = b - g * n + j - n; return hop(b + j, j < n ? d.slot[g * n + j] : [d.bin - .37 + w % 3 * .37, Y + .27 + (w / 3 | 0) * .35, 1.85], .6, 420); })); stats();
        }
        k.note(`Ba chuyến, mang về 12 ô, dùng ${n * 3} ô, thừa ${12 - n * 3} ô.`, 'bad'); return;
      }
      const N = n * 3; paper.set(d.list); paper.visible = true; k.note(`${d.name} viết ra giấy đúng ${N} ô cần rồi đưa cho quầy.`); await walk(id === 'ph' ? -.5 : .5, 1.05, 800, 0, 0, true);
      if (mode === 'max') { k.note('Quầy đếm: sâu 2 tầng, trong mức cho phép.', 'good'); await k.wait(700); }
      await k.move(paper, { x: 0, y: Y + 1.5, z: .3 }, 300); k.note('Quầy chạy khắp ba tủ, gom đúng những ô có ghi.');
      for (let i = 0; i < N; i++) fromShelf(i, i / n | 0, i % n); await Promise.all(Array.from({ length: N }, (_, i) => hop(i, mamAt(i, N), .9, 700, i * 70))); paper.visible = false;
      await walk(...d.at, 800, 0, N); trip = 1; take = N; await Promise.all(d.slot.map((s, i) => hop(i, s, .6, 420, i * 30))); stats(); k.puff(d.slot[1].slice(0, 3), { color: C.mint, n: 10 });
      k.note(`Một chuyến, ${N} ô, không thừa ô nào.`, 'good');
    });
    const deep = () => k.run(async () => {
      reset(); boy.visible = false; paper.scale.setScalar(1.35); guest.visible = true; guest.position.set(-1.7, Y, 1.75); guest.rotation.y = 2.6; k.pop(guest);
      paper.set('khách › tủ › đơn\n› khách › tủ › đơn\n› khách › tủ…'); paper.visible = true; paper.position.set(-1.5, Y + 1.6, 1.6); k.note('Có người gọi món lồng nhau: khách, tủ của khách, đơn của tủ, lại khách…'); await k.wait(1000); await k.move(paper, { x: 0, y: Y + 1.75, z: .55 }, 500);
      if (mode === 'max') { k.note('Quầy đếm trước: sâu 8 tầng, mà chỉ nhận tới 5.'); await k.wait(900); warn('Quá sâu, không lấy'); await k.shake(paper, 500); await k.hop(paper, { x: -1.5, y: Y + 1.5, z: 1.7 }, .7, 500); k.note('Trả giấy lại, kho không phải mở ô nào.', 'good'); return; }
      paper.position.z = 1; paper.visible = false; let i = 0, L = 0, W = 7, base = 0;
      for (let lv = 1, n = 3; lv < 5; lv++, n *= 3) {
        const job = []; for (let j = 0; j < n; j++, i++) { if (i - base >= W * W) { base += W * W; W--; L++; } const q = i - base; fromShelf(i, j % 3, j % 4); job.push(hop(i, [(q % W - (W - 1) / 2) * .36, Y + 1.06 + L * .35, .15 + ((q / W | 0) - (W - 1) / 2) * .36], .8, 480, j / n * 500)); }
        warn(`Tầng ${lv}: thêm ${n} ô`); k.note(lv > 2 ? `Tầng ${lv}: mỗi ô lại kéo theo ba ô nữa!` : 'Quầy cứ theo giấy mà lấy…', lv > 2 ? 'bad' : ''); if (lv > 2) shelf.forEach(s => k.state(s, 'hot')); await Promise.all(job); take = i; trip = 1; stats();
      }
      k.shake(desk, 700, .05); k.note('Mới bốn tầng mà kho đã lấy 120 ô. Tờ giấy còn bốn tầng nữa!', 'bad');
    });
    const setMode = m => { mode = m; desk.visible = cook.visible = m !== 'rest'; dl.text(m === 'max' ? 'Quầy: tối đa 5 tầng' : 'Quầy gọi món').show(m !== 'rest'); k.run(async () => reset()); };
    setMode('rest');

    return {
      fit: { center: [-.05, 1.35, .1], box: [11.2, 3.3, 4.6], az: .06, pol: 1.08, tall: { box: [11.2, 3.2, 3.8], az: .04, pol: 1.05 } },
      stats: [['trip', 'Chuyến đi'], ['take', 'Ô mang về'], ['waste', 'Ô thừa']],
      controls: [
        { type: 'seg', id: 'mode', options: [['rest', 'Cửa có sẵn'], ['gql', 'Tờ gọi món'], ['max', 'Có giới hạn']], value: 'rest' },
        { type: 'btn', id: 'ph', label: 'Điện thoại', main: true },
        { type: 'btn', id: 'tv', label: 'Màn hình lớn' },
        { type: 'btn', id: 'deep', label: 'Gọi lồng sâu' },
      ],
      hello: 'Điện thoại chỉ cần 3 ô. Bấm “Điện thoại” xem phải bưng về bao nhiêu.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ rest: 'Mỗi tủ một cửa, mỗi cửa đưa nguyên khay 4 ô.', gql: 'Một quầy chung. Cần ô nào thì viết ô đó ra giấy.', max: 'Quầy đếm độ sâu trước khi đi lấy. Bấm “Gọi lồng sâu” xem.' }[v]); }
        if (id === 'ph' || id === 'tv') ask(id);
        if (id === 'deep') { if (mode === 'rest') k.note('Cửa cố định thì không lồng được. Chọn “Tờ gọi món” rồi bấm lại.'); else deep(); }
      },
    };
  },
};
