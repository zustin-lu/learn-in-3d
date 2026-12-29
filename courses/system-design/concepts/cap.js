export default {
  real: 'Hai cây ATM nối nhau',
  map: [['Hai cây ATM', 'Hai node giữ cùng dữ liệu'], ['Cáp bị đứt', 'Network partition (P)'], ['“Tạm ngưng phục vụ”', 'Chọn C: đúng, nhưng từ chối'], ['Vẫn nhả tiền', 'Chọn A: trả lời, có thể sai']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Hai máy rút tiền cùng giữ sổ của bé, nối nhau bằng một sợi dây. Dây đứt thì chúng không hỏi nhau được. Hoặc ngưng cho rút, hoặc cứ cho rút rồi lỡ rút lố.',
  kid: ['Sao không làm cho vừa đúng vừa luôn trả lời ạ?',
    ['Dây còn nối thì được cả hai. Dây đứt thì không hỏi nhau được, đành chọn một.', '“Hai bạn giận nhau thì không hỏi bài được!”'],
    ['Vì theo CAP theorem, lúc partition chỉ giữ được consistency hoặc availability.', '“Cáp là sợi dây hả ạ?” Đúng định lý, nhưng Na chưa hiểu vì sao. Kể chuyện hai máy không hỏi nhau được.'],
    ['Được chứ, chỉ cần mua hai cái máy thật đắt tiền là lúc nào cũng có đủ cả hai.', '“Máy đắt thì dây không đứt ạ?” Dây vẫn đứt. Đứt rồi thì máy xịn mấy cũng không hỏi nhau được.']],
  gaps: [
    ['Khi nào thì nên ngưng cho rút?', 'Khi sai là mất tiền, như số dư ngân hàng hay bán ghế rạp.', 'Chọn “Cáp đứt” và “CP: từ chối”, bấm “Rút 80 hai nơi”.'],
    ['Khi nào cứ trả lời cũng được?', 'Khi sai một chút không sao, như đếm lượt thích. Lát nữa nối dây rồi cộng lại.', 'Chọn “Cáp đứt” và “AP: cứ trả”, bấm “Rút 80 hai nơi”.'],
    ['Nối dây lại thì hai sổ khác nhau, làm sao ạ?', 'Phải có luật gộp: cộng dồn, lấy bản ghi sau cùng, hoặc nhờ người xem lại.'],
  ],
  when: ['Giải thích vì sao chọn database này, không chọn kia', 'Tiền, tồn kho, đặt chỗ: nghiêng về CP', 'Like, feed, giỏ hàng: nghiêng về AP'],
  cost: ['CP: mạng đứt thì một phần khách bị từ chối', 'AP: phải có cách hòa giải khi dữ liệu lệch', 'Mạng ổn vẫn phải chọn giữa nhanh và đúng (PACELC)'],
  numbers: [['Mạng chắc chắn sẽ đứt', 'P bắt buộc'], ['Còn lại để chọn', 'C hoặc A']],
  say: 'Mạng thế nào cũng có lúc đứt, nên câu hỏi thật là lúc đó chọn đúng hay chọn luôn trả lời. Với thanh toán tôi chọn CP, còn feed và lượt thích thì AP, lệch vài giây không sao.',
  deep: [
    ['Có hệ thống CA không?', 'Chỉ khi chạy trên một máy, không có mạng ở giữa. Đã nhiều node thì đứt mạng là chuyện sẽ xảy ra, nên phải chọn C hoặc A.'],
    ['Chữ C trong CAP giống C trong ACID không?', 'Không. CAP: mọi node trả cùng giá trị mới nhất (linearizable). ACID: dữ liệu luôn đúng ràng buộc.'],
    ['Dữ liệu lệch ở AP được gộp lại sao?', 'Bản ghi mới nhất thắng (dễ mất dữ liệu), version vector để phát hiện đụng nhau, hoặc CRDT tự cộng gộp được.'],
  ],
  quiz: [
    { q: 'Nút Like của một mạng xã hội khi hai vùng mất kết nối. Chọn gì?', a: ['AP: cứ nhận, cộng dồn sau', 'CP: chặn Like tới khi nối lại', 'CA: vừa đúng vừa luôn chạy'], ok: 0, why: 'Lượt thích lệch vài phút không hại ai. Chặn khách lại còn tệ hơn.' },
    { q: 'Hệ thống bán ghế rạp phim, hai node mất liên lạc. Rủi ro khi chọn AP?', a: ['Trang web tải chậm hơn', 'Một ghế bán cho hai người', 'Không ai đặt được ghế'], ok: 1, why: 'Hai bên đều tưởng ghế còn trống. Muốn chắc thì chọn CP, hoặc có quy trình đền bù.' },
    { q: 'Mạng đang chạy tốt. CAP nói gì về lúc này?', a: ['Phải bỏ bớt tính sẵn sàng', 'Phải bỏ bớt tính nhất quán', 'Có thể có cả C lẫn A'], ok: 2, why: 'CAP chỉ ép chọn khi có partition. Lúc bình thường, đánh đổi là giữa độ trễ và nhất quán.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .16, X = [-3.4, 3.4];
    X.forEach((x, i) => k.platform(4.5, 4.4, i ? '#ffe0ea' : '#fff0cc', Y).position.set(x, 0, 0));
    const atm = X.map((x, i) => {
      const c = i ? C.pink : C.mint, g = k.build([[G.box(1.6, 2.4, 1, .1), C.white, 0, 1.2, 0], [G.box(1.72, .46, 1.1, .08), c, 0, 2.42, 0], [G.box(1.1, .8, .06, .04), C.dark, 0, 1.68, .49, { rx: -.12 }], [G.box(1.3, .1, .5, .04), C.steel, 0, 1.05, .62], [G.box(.3, .04, .24, .01), C.dark, -.35, 1.12, .66], [G.box(.7, .1, .06, .02), C.dark, .15, .72, .5], [G.box(.12, .05, .03, .01), C.mint, .5, 1.12, .8, { f: 'glow' }], [G.cyl(.06, .06, .7, 12), C.steel, 0, 2.95, -.2, { f: 'metal' }], [G.sph(.13), c, 0, 3.3, -.2]]);
      g.position.set(x, Y, -.9); const s = k.sign('100', .98, .66, { bg: C.blue, fg: '#fff' }); g.add(s); s.position.set(0, 1.68, .535); s.rotation.x = -.12;
      return { g, s, v: 100 };
    });
    const ppl = X.map((x, i) => { const p = k.person(i ? C.orange : C.yellow, { hair: i ? '#6b3a2e' : '#2b2233' }); p.position.set(x + (i ? .8 : -.8), Y, .95); p.rotation.y = i ? -2.7 : 2.7; return p; });
    // Cáp: nguyên hoặc đứt làm đôi
    const p0 = [X[0], 3.46, -1.1], p1 = [X[1], 3.46, -1.1], wire = k.path([p0, [-1.7, 2.75, -1.1], [0, 2.5, -1.1], [1.7, 2.75, -1.1], p1]);
    const whole = k.pipe(wire, { color: C.yellow, r: .06 });
    const half = [k.path([p0, [-1.9, 2.7, -1.1], [-1.25, 1.6, -1], [-1.2, .5, -.95]]), k.path([p1, [1.9, 2.7, -1.1], [1.25, 1.6, -1], [1.2, .5, -.95]])].map(p => { const m = k.pipe(p, { color: C.yellow, r: .06 }); m.visible = false; return m; });
    const bill = [0, 1].map(() => { const b = k.sign('80', .8, .4, { bg: C.mint, fg: '#fff' }); b.visible = false; return b; });
    const wl = k.label([0, 2.6, -1.1], 'Đang đồng bộ', { tone: 'good' });

    let cut = false, pol = 'cp', real = 100;
    X.forEach((x, i) => k.explain(atm[i].g, i ? 'ATM Sài Gòn' : 'ATM Hà Nội', () => `tưởng tài khoản còn ${atm[i].v}.`, { y: 3.75 }));
    const show = () => { atm.forEach((a, i) => { a.s.set(a.v === null ? 'Tạm\nngưng' : a.v, a.v === null ? C.dark : a.v < 0 ? C.red : C.blue, '#fff'); k.stat('ab'[i], a.v === null ? 'ngưng' : a.v, a.v === null ? 'warn' : ''); }); k.stat('r', real, real < 0 ? 'bad' : 'good'); };
    const reset = () => { real = atm[0].v = atm[1].v = 100; bill.forEach(b => { b.visible = false; }); show(); };
    const sync = (from, color = C.mint) => k.send(wire, { color, speed: 7, size: .17, rev: !!from });
    const pay = async i => { atm[i].v -= 80; real -= 80; show(); const b = bill[i], x = X[i]; b.visible = true; b.position.set(x + .15, Y + .8, -.2); await k.hop(b, { x: ppl[i].position.x, y: Y + 1.5, z: 1.25 }, .4, 700); };
    const go = () => k.run(async () => {
      reset();
      if (!cut) {
        k.note('Tài khoản có 100. Hà Nội rút 80 trước.'); await pay(0); k.note('Hà Nội báo ngay cho Sài Gòn qua cáp.'); await sync(0); atm[1].v = 20; show(); await k.wait(600);
        k.note('Sài Gòn đòi rút 80, máy biết chỉ còn 20 nên từ chối đúng.', 'good'); k.shake(ppl[1], 400, .06); return;
      }
      k.note('Cáp đứt. Hai nơi cùng đòi rút 80 từ tài khoản 100…');
      await pay(0); k.send(half0, { color: C.red, speed: 5, size: .15 }).then(() => k.puff([-1.2, .6, -.95], { color: C.red, n: 8 })); await k.wait(900);
      if (pol === 'cp') { atm[1].v = null; show(); k.shake(ppl[1], 500, .06); k.note('Hà Nội giữ sổ chính nên vẫn trả. Sài Gòn không hỏi được Hà Nội nên từ chối: khách bực, nhưng sổ sách đúng.', 'good'); }
      else { await pay(1); k.note('Cả hai nơi đều nhả tiền. Khách vui, nhưng thật ra đã âm 60.', 'bad'); }
    });
    const half0 = k.path([p0, [-1.9, 2.7, -1.1], [-1.25, 1.6, -1], [-1.2, .5, -.95]]);
    const setCut = v => k.run(async () => {
      const was = cut; cut = v; whole.visible = !v; half.forEach(h => { h.visible = v; }); wl.text(v ? 'Đứt cáp' : 'Đang đồng bộ').cls(v ? 'hot' : 'good');
      if (v) { reset(); k.puff([0, 2.5, -1.1], { color: [C.yellow, C.white, C.orange], n: 22, up: 2.2 }); k.note(pol === 'cp' ? 'Đứt cáp. Đang chọn CP: thà từ chối còn hơn trả sai.' : 'Đứt cáp. Đang chọn AP: vẫn phục vụ, lệch thì tính sau.'); return; }
      if (!was) return; bill.forEach(b => { b.visible = false; }); k.note('Nối lại cáp, hai bên so sổ…'); await Promise.all([sync(0, C.yellow), sync(1, C.yellow)]); atm[0].v = atm[1].v = real; show();
      k.note(real < 0 ? 'So sổ mới biết âm 60. AP luôn cần cách hòa giải: phạt, đền, hoặc gộp.' : 'Hai bên khớp nhau, không có gì phải sửa.', real < 0 ? 'bad' : 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.75, 0], box: [11, 3.7, 4], az: .1, pol: 1.14, tall: { center: [0, 2.4, 0], box: [11.2, 5.4, 3.4], az: .06, pol: 1.08 } },
      stats: [['a', 'Hà Nội thấy'], ['b', 'Sài Gòn thấy'], ['r', 'Số dư thật']],
      controls: [
        { type: 'seg', id: 'cut', label: 'Cáp', options: [['no', 'Cáp nối'], ['yes', 'Cáp đứt']], value: 'no' },
        { type: 'seg', id: 'pol', label: 'Lựa chọn', options: [['cp', 'CP: từ chối'], ['ap', 'AP: cứ trả']], value: 'cp' },
        { type: 'btn', id: 'go', label: 'Rút 80 hai nơi', main: true },
      ],
      hello: 'Rút thử lúc cáp còn nối, rồi cắt cáp và rút lại.',
      on(id, v) { if (id === 'cut') setCut(v === 'yes'); if (id === 'pol') { pol = v; k.run(async () => { reset(); k.note(v === 'cp' ? 'CP: đứt mạng thì thà từ chối còn hơn trả sai.' : 'AP: đứt mạng vẫn phục vụ, chấp nhận lệch.'); }); } if (id === 'go') go(); },
      tick(dt, t) { ppl.forEach((p, i) => { p.children[0].position.y = Math.abs(Math.sin(t * 2 + i)) * .03; }); },
    };
  },
};
