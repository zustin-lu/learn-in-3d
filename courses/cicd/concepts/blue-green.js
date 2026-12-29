// Lối đi hai nhánh: một dàn thì lùi phải thay từng máy, hai dàn thì gạt cần một cái là khách về dàn cũ.
export default {
  real: 'Hai quầy cạnh nhau',
  map: [['Quầy cũ và quầy mới', 'Dàn blue và dàn green'], ['Cần gạt đổi lối đi', 'Load balancer (router)'], ['Nếm ở quầy chưa có khách', 'Test trên dàn chưa nhận khách'], ['Mời khách về quầy cũ', 'Rollback trong vài giây']],
  plain: 'Tiệm dựng sẵn quầy mới cạnh quầy cũ. Nếm thử kỹ quầy mới rồi mới mời cả hàng khách bước sang. Bánh dở thì mời khách quay về ngay, vì quầy cũ vẫn đứng nguyên đó.',
  kid: ['Có quầy mới rồi thì dẹp quầy cũ luôn cho gọn ạ?',
    ['Chưa dẹp vội. Quầy mới lỡ có chuyện thì khách còn chỗ để quay về ngay.', '“À, giữ lại cho chắc, vài bữa mới dẹp!”'],
    ['Chưa, vì phải giữ dàn blue để rollback qua load balancer khi green lỗi.', '“Bờ-lu gờ-rin là gì ạ?” Đúng, mà Na không hiểu. Kể chuyện khách quay về quầy cũ đi.'],
    ['Dẹp luôn chứ. Quầy mới đã nếm thử rồi thì không bao giờ hỏng được nữa.', '“Chắc chắn luôn ạ?” Không. Khách thật vẫn hay gặp chuyện mình chưa nghĩ tới.']],
  gaps: [
    ['Dựng hai quầy có tốn không?', 'Có, lúc chuyển phải nuôi gấp đôi. Ổn rồi thì dẹp quầy cũ, hoặc giữ nó để dành cho lần sau.', 'Chọn “Hai dàn”, bấm “Ra bản v62”.'],
    ['Khách đã mua ở quầy mới, quay về quầy cũ thì đơn còn không ạ?', 'Còn, vì hai quầy ghi chung một cuốn sổ. Miễn là quầy mới đừng đổi cách ghi sổ.'],
    ['Lúc gạt sang mà hỏng thì mấy người bị?', 'Tất cả khách đang mua, nhưng chỉ trong lúc chưa gạt về. Muốn ít người hơn thì mời vài khách trước.', 'Chọn “Hai dàn”, bấm “Ra bản v62” rồi “Gạt cần”.'],
  ],
  when: ['Lùi phải tính bằng giây, như phần thanh toán', 'Muốn thử trọn dàn mới trước khi có khách', 'Có máy dư, hoặc thuê thêm được một lúc'],
  cost: ['Phải nuôi gấp đôi số máy trong lúc chuyển', 'Gạt là cả 100% khách sang cùng lúc', 'Chung database, nên đổi cấu trúc phải hợp cả hai'],
  numbers: [['Số máy lúc chuyển', 'gấp đôi'], ['Gạt sang hoặc gạt về', '~vài giây'], ['Khách sang bản mới', '100% một lượt'], ['Số database', '1, dùng chung']],
  say: 'Tôi dựng dàn green giống hệt dàn blue, deploy và test ở đó khi chưa có khách, rồi chuyển router sang. Lỗi thì chuyển về blue trong vài giây. Đổi lại tốn gấp đôi máy lúc chuyển, và thay đổi database phải chạy được với cả hai bản.',
  deep: [
    ['Hai dàn dùng chung database thì đổi cấu trúc ra sao?', 'Tách làm hai việc: đổi cấu trúc sao cho cả app cũ lẫn app mới đều chạy được, rồi mới ra app mới. Khi không cần lùi nữa mới bỏ phần dành cho app cũ.'],
    ['Khác rolling update chỗ nào?', 'Rolling thay từng máy trong một dàn, ít tốn máy, nhưng lùi cũng phải thay từng máy. Blue-green chuyển cả dàn một lượt, tốn gấp đôi lúc chuyển, lùi chỉ là chuyển router lại.'],
    ['Dàn cũ giữ bao lâu?', 'Tới khi số liệu của khách thật ổn, thường qua được một đợt cao điểm. Sau đó tắt đi, hoặc giữ làm chỗ dựng bản kế tiếp: lần sau hai dàn đổi vai cho nhau.'],
  ],
  quiz: [
    { q: 'Vừa gạt hết khách sang dàn mới thì thấy tính sai tiền. Dàn cũ vẫn đang chạy. Làm gì trước?', a: ['Sửa phép tính ngay trên dàn mới', 'Gạt khách về dàn cũ, tìm lỗi sau', 'Tắt cả hai dàn để khỏi sai thêm'], ok: 1, why: 'Dàn cũ còn đó là để dùng lúc này. Vài giây là khách hết bị tính sai.' },
    { q: 'Bản mới đã xóa một cột trong database chung. Gạt về dàn cũ thì sao?', a: ['Dàn cũ chạy như chưa có gì', 'Cột đó tự hiện lại khi gạt về', 'Dàn cũ lỗi vì thiếu cột nó cần'], ok: 2, why: 'Cần gạt chỉ đổi đường đi của khách, không đổi lại dữ liệu. Vì vậy phải thêm trước, xóa sau cùng.' },
    { q: 'Lỗi chỉ gặp ở 1 trong 50 loại điện thoại. Blue-green có giúp ít khách bị dính hơn không?', a: ['Không, vì 100% khách sang cùng lúc', 'Có, vì chỉ một nửa số khách sang', 'Có, vì dàn mới đã được test kỹ'], ok: 0, why: 'Blue-green lùi nhanh, nhưng khi gạt thì ai cũng sang. Muốn ít người dính thì cho một phần nhỏ đi trước (canary).' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, ZB = -1.9, ZG = 1.9, SX = [.5, 1.7, 2.9];
    k.platform(10.2, 7.2, '#dfe5d2', .14);
    // Hai dàn máy: xanh dương phía sau, xanh lá phía trước
    const bay = (z, c) => { const g = k.build([[G.box(3.9, .14, 1.7, .06), c, 1.7, .07, z], [G.box(3.9, .2, .1, .03), '#ffffff', 1.7, .14, z + .84]]); g.position.y = Y; return g; };
    const bayB = bay(ZB, C.blue), bayG = bay(ZG, C.mint);
    const row = (z, c) => SX.map(x => { const s = k.server({ h: 1.25, w: .85, color: c }); s.position.set(x, Y + .14, z - .1); return s; });
    const blue = row(ZB, '#d5e2ef'), green = row(ZG, '#d9ecdc');
    const infoB = () => two ? 'dàn cũ, vẫn bật để khách quay về bất cứ lúc nào.' : 'dàn duy nhất. Muốn đổi hay lùi đều phải thay từng máy.';
    const tB = k.explain([1.7, 1.95, ZB], 'Dàn cũ: v61', infoB, { y: 0 }), tG = k.explain([1.7, 1.95, ZG], 'Dàn mới: v62', 'dựng xong, thử xong, rồi mới cho khách vào.', { y: 0 });
    blue.forEach(s => k.tap(s, () => k.note('Dàn xanh dương: ' + infoB()))); green.forEach(s => k.tap(s, () => k.note('Dàn xanh lá: máy giống hệt dàn kia, chạy bản v62.')));
    // Ray: một đường vào, tách hai, rồi cùng tới cuốn sổ
    const rail = (pts) => k.pipe(k.path(pts, { tension: .3 }), { color: C.woodDark, r: .05 }), y = Y + .1, FORK = [-2.1, y, 0];
    rail([[-4.7, y, 0], FORK]);
    const via = z => [FORK, [-1.4, y, z * .5], [-.7, y, z + (z > 0 ? .62 : .5)], [1.7, y + .1, z + .66], [3.7, y, z * .82 + .2], [4.3, y + .5, 0]];
    rail(via(ZB)); const railG = rail(via(ZG));
    const lane = [ZB, ZG].map(z => k.path([[-4.7, y + .16, 0], [-3.2, y + .16, 0], ...via(z).map(([a, b, c]) => [a, b + .16, c])], { tension: .3 }));
    const db = k.database({ r: .62, n: 3, band: C.yellow }); db.position.set(4.35, Y, 0); k.explain(db, 'Sổ đơn chung', 'cả hai dàn cùng ghi vào đây. Gạt cần không đổi lại được sổ.', { y: 1.8 });
    // Cần gạt
    const base = k.build([[G.box(.95, .26, .7, .06), C.navy, 0, .13, 0], [G.box(.62, .08, .42, .03), C.steel, 0, .28, 0, { f: 'metal' }]]); base.position.set(-2.35, Y, 1.5);
    const lever = k.build([[G.cyl(.06, .06, 1, 12), C.gray, 0, .5, 0, { f: 'metal' }], [G.sph(.17), C.yellow, 0, 1.04, 0]]); lever.position.set(-2.35, Y + .28, 1.5);
    const sw = k.build([[G.box(1.15, .09, .2, .03), C.yellow, .5, 0, 0], [G.cone(.17, .3, 3), C.yellow, 1.12, 0, 0, { rz: -Math.PI / 2, sy: 1, sz: .5 }]]); sw.position.set(-2.3, Y + .26, 0);
    const leverL = k.explain(base, 'Cần gạt', 'chính là load balancer, quyết định khách đi dàn nào.', { y: -.1, z: .55 });
    // Khách là những viên tròn chạy trên ray
    const flow = lane.map(p => k.stream(p, { rate: 0, speed: 3.2, size: .15, color: C.yellow })), crowd = k.crowd(6), CC = [C.yellow, C.pink, C.sky, C.orange, C.purple, C.mint];
    for (let i = 0; i < 6; i++) crowd.set(i, -4.5 + (i % 3) * .58, i < 3 ? -1 : 1.05, i < 3 ? .5 : 2.2, .85, Y);
    const mood = k.label([-3.95, 1.35, -1], 'Khách', {});

    let two = false, side = 0, built = false, bad = false, hurt = 0, n = 0;
    const count = () => k.stat('hurt', hurt ? '~' + hurt.toLocaleString('vi') : 0, hurt > 100 ? 'bad' : hurt ? 'warn' : 'good');
    const flows = err => { flow.forEach((f, i) => { f.rate = i === side ? 3.4 : 0; f.color = err ? C.red : C.yellow; }); for (let i = 0; i < 6; i++) crowd.color(i, err ? C.red : CC[i]); mood.text(err ? 'Bị tính sai tiền!' : 'Khách').cls(err ? 'hot' : ''); };
    const throwTo = (s, ms = 320) => { side = s; k.move(sw, { ry: s ? -.75 : .75 }, ms, k.ease.back); return k.move(lever, { rx: s ? .5 : -.5 }, ms, k.ease.back); };
    const names = () => { tB.text(side ? 'Dàn cũ: v61, đứng chờ' : 'Dàn cũ: v61').cls(side ? 'off' : 'good'); tG.text(!built ? 'Dàn mới: chưa dựng' : bad && side ? 'v62 tính sai tiền' : bad ? 'v62 lỗi, đã rút khách' : 'Dàn mới: v62').cls(!built ? 'off' : bad && side ? 'hot' : side ? 'good' : bad ? 'off' : 'yel'); green.forEach(s => k.state(s, !built ? 'ghost' : bad && side ? 'hot' : null)); };
    const reset = () => {
      built = bad = false; hurt = n = 0; side = 0; blue.forEach(s => { k.state(s, null); s.scale.setScalar(1); s.position.y = Y + .14; }); green.forEach(s => { s.scale.setScalar(1); s.position.y = Y + .14; s.visible = two; });
      bayG.visible = two; tG.show(two); [base, lever, sw, railG].forEach(o => { o.visible = two; }); leverL.show(two); sw.rotation.y = .75; lever.rotation.x = -.5; flows(false); if (two) names(); else tB.text('Dàn duy nhất: v61').cls('');
      k.stat('n', '3 máy'); k.stat('back', '–'); count();
    };
    const swap = async (i, st) => { await k.move(blue[i], { s: .01 }, 240, k.ease.in); k.state(blue[i], st); await k.move(blue[i], { s: 1 }, 300, k.ease.back); };
    const run = () => k.run(async () => {
      reset(); await k.wait(200);
      if (!two) {
        k.note('Chỉ có một dàn: cài bản v62 đè lên, thay từng máy.'); for (let i = 0; i < 3; i++) await swap(i, null);
        tB.text('v62 tính sai tiền').cls('hot'); blue.forEach(s => k.state(s, 'hot')); flows(true); k.note('Bản v62 tính sai tiền thừa. Muốn lùi thì lại phải thay từng máy.', 'bad');
        for (let m = 1; m <= 12; m++) { hurt = Math.round(m * 8.34) * 10; count(); k.stat('back', m + ' phút', 'bad'); if (m % 4 === 1) swap((m - 1) / 4, 'dim').then(() => 0); if (m % 4 === 0) k.state(blue[m / 4 - 1], null); await k.wait(330); }
        flows(false); tB.text('Dàn duy nhất: v61').cls(''); k.stat('back', '12 phút', 'bad'); k.note('Lùi xong mất 12 phút. Trong lúc đó cả nghìn khách đã bị tính sai tiền.', 'bad'); return;
      }
      k.note('Dựng dàn thứ hai bên cạnh. Khách vẫn mua ở dàn cũ, không hay biết.'); k.stat('n', '6 máy', 'warn');
      for (let i = 0; i < 3; i++) { k.state(green[i], null); green[i].scale.setScalar(.01); k.move(green[i], { s: 1 }, 420, k.ease.back, i * 170); } await k.wait(900); tG.text('Đang thử').cls('yel'); await k.wait(700);
      built = true; k.note('Thử ổn. Gạt cần: cả hàng khách sang dàn mới.'); await throwTo(1); flows(false); names(); await k.wait(1300);
      bad = true; names(); flows(true); k.shake(green[1]); for (let i = 1; i <= 3; i++) { hurt = i * 10; count(); await k.wait(260); } k.note('Khách thật làm lộ ra lỗi tính tiền. Dàn cũ vẫn đứng đó, gạt về!', 'bad'); await k.wait(700);
      await throwTo(0, 260); flows(false); names(); k.stat('back', '~vài giây', 'good'); k.puff([-2.35, 1.6, 1.4], { n: 14, color: [C.mint, C.yellow] });
      k.note('Về dàn cũ trong vài giây. Cái giá: lúc chuyển phải nuôi 6 máy thay vì 3. Bấm “Gạt cần” thử tay.', 'good');
    });
    const flip = () => {
      if (!two) return k.note('Chỉ có một dàn thì không có nhánh nào để gạt sang. Chọn “Hai dàn” đi.');
      if (!built) return k.note('Dàn mới chưa dựng xong, gạt sang là khách rơi vào chỗ trống. Bấm “Ra bản v62” trước.', 'bad');
      k.run(async () => {
        green.forEach(s => s.scale.setScalar(1)); const s = side ? 0 : 1; await throwTo(s, 280); flows(bad && s === 1); names();
        if (!s) { k.stat('back', '~vài giây', 'good'); k.note('Khách về dàn cũ, hết lỗi ngay. Không phải cài lại máy nào.', 'good'); return; }
        k.note('Gạt sang là 100% khách vào dàn mới cùng lúc, nên ai cũng gặp lỗi.', 'bad'); while (side === 1 && hurt < 900) { await k.wait(300); hurt += 10; count(); }
      });
    };
    k.tap(lever, flip); reset();

    return {
      fit: { center: [-.05, .95, 0], box: [9.8, 2.5, 6], az: .1, pol: .9, tall: { box: [9.4, 2.4, 6], az: 0, pol: .72 } },
      stats: [['n', 'Đang nuôi'], ['hurt', 'Tính sai tiền'], ['back', 'Lùi lại mất']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Số dàn máy', options: [['one', 'Một dàn'], ['two', 'Hai dàn']], value: 'one' },
        { type: 'btn', id: 'go', label: 'Ra bản v62', main: true },
        { type: 'btn', id: 'flip', label: 'Gạt cần' },
      ],
      hello: 'Bản v62 có lỗi tính tiền chưa ai biết. Bấm “Ra bản v62” xem lùi lại mất bao lâu.',
      on(id, v) { if (id === 'mode') { two = v === 'two'; k.run(async () => reset()); k.note(two ? 'Có chỗ cho dàn thứ hai, và một cái cần để đổi đường khách.' : 'Một dàn máy. Bản mới cài đè lên bản cũ.'); } if (id === 'go') run(); if (id === 'flip') flip(); },
    };
  },
};
