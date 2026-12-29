import { counter, queueSim, stagger } from './load-balancer.js';

export default {
  real: 'Siêu thị',
  map: [['Quầy thu ngân', 'Một server'], ['Hàng dài thì gọi thêm quầy', 'Scale out theo ngưỡng'], ['Nhân viên thay áo, mở máy', 'Thời gian khởi động'], ['Vắng thì đóng bớt quầy', 'Scale in, đỡ tiền']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Siêu thị vắng thì mở hai quầy tính tiền. Hàng người dài ra thì gọi thêm người mở quầy mới. Hết đông thì đóng bớt cho đỡ tốn.',
  kid: ['Sao không mở hết các quầy từ sáng cho chắc ạ?',
    ['Vì buổi sáng vắng, nhiều người ngồi không mà vẫn phải trả đủ tiền công.', '“Ngồi chơi mà có lương, Na cũng thích!”'],
    ['Vì over-provisioning làm utilization thấp, không tối ưu được chi phí.', '“Ô-vơ gì ạ?” Đúng, nhưng dài và khó. Nói “ngồi không mà vẫn trả lương” là Na hiểu.'],
    ['Vì mở nhiều quầy cùng lúc thì khách tính tiền sẽ bị chậm đi rất nhiều.', '“Nhiều quầy phải nhanh hơn chứ ạ?” Đúng vậy, nhiều quầy thì nhanh. Chỉ là vắng khách thì phí.']],
  gaps: [
    ['Gọi thêm người thì họ tới liền không?', 'Không. Thay áo, mở máy mất vài phút, nên phải gọi trước khi hàng quá dài.', 'Chọn “Tự co giãn”, bấm “Giờ cao điểm”.'],
    ['Biết trước tối nay đông thì sao?', 'Thì mở sẵn từ trước, đừng đợi đông rồi mới gọi.'],
    ['Lúc đông lúc vắng từng phút thì sao?', 'Đừng đóng quầy ngay. Vắng một lúc cho chắc rồi mới bớt người.', 'Kéo “Lượng khách” lên rồi xuống thật nhanh.'],
  ],
  when: ['Tải lên xuống theo giờ, theo mùa', 'Server stateless, bật lên là chạy được', 'Muốn trả tiền đúng bằng lượng khách'],
  cost: ['Máy mới mất vài phút, tải tăng sốc vẫn nghẽn', 'Đặt ngưỡng sai thì bật tắt liên tục', 'Phải có mức tối đa, không thì hóa đơn nổ'],
  numbers: [['Bật một máy ảo mới', '~1–3 phút'], ['Bật một container', '~vài giây'], ['Ngưỡng CPU hay đặt', '60–70%']],
  say: 'Tôi đặt autoscaling theo CPU 60%, tối thiểu 3 máy để chịu lỗi, tối đa 20 để khóa chi phí. Có flash sale thì bật sẵn máy trước giờ mở bán.',
  deep: [
    ['Tải tăng 10 lần trong 10 giây thì sao?', 'Autoscaling không kịp. Phải bật sẵn máy trước (scheduled scaling), để dư sức, và có hàng đợi hoặc rate limit đỡ nhịp đầu.'],
    ['Nên scale theo chỉ số nào?', 'Web thì CPU hoặc số yêu cầu mỗi máy. Worker xử lý hàng đợi thì theo độ dài hàng đợi, vì CPU không nói lên việc đang tồn.'],
    ['Sao phải có cooldown?', 'Để tránh thêm rồi bớt liên tục khi tải dao động quanh ngưỡng. Thường thêm máy thật nhanh, còn bớt máy thì từ từ.'],
  ],
  quiz: [
    { q: 'Mở bán vé lúc 20:00, tải tăng 30 lần trong vài giây. Chuẩn bị thế nào?', a: ['Bật sẵn thêm máy từ 19:45', 'Để autoscaling tự lo hết', 'Hạ ngưỡng CPU xuống 10%'], ok: 0, why: 'Máy mới cần vài phút để sẵn sàng, tải thì tới trong vài giây. Biết trước giờ thì bật trước.' },
    { q: 'Dàn máy chuyên gửi email (worker) chỉ dùng 20% CPU nhưng còn tồn 1 triệu email. Thêm máy theo gì?', a: ['Theo CPU như bình thường', 'Theo số việc đang tồn', 'Theo dung lượng ổ đĩa'], ok: 1, why: 'CPU thấp vì worker chủ yếu ngồi chờ mạng. Độ dài hàng đợi mới cho biết đang thiếu người làm.' },
    { q: 'Số máy cứ 4, 5, 4, 5 đổi mỗi phút. Sửa gì trước?', a: ['Đổi sang máy to gấp đôi', 'Tắt hẳn autoscaling', 'Tăng cooldown, giãn hai ngưỡng'], ok: 2, why: 'Hai ngưỡng thêm và bớt quá gần nhau. Ví dụ thêm khi trên 65%, bớt khi dưới 35%, và bớt thì chờ lâu hơn.' },
  ],

  demo(k) {
    const { G, C } = k, MAX = 6, MIN = 2, BOOT = 3.2, LZ = i => (i - 2.5) * 1.55, colors = [C.sky, C.pink, C.mint, C.yellow, C.purple, C.orange];
    k.platform(12.4, 10, '#f6ead3', .14);
    const lanes = colors.map(() => ({ rate: .8 }));
    const Q = colors.map((c, i) => { const q = counter(k, c); q.g.position.set(4.2, .14, LZ(i)); q.g.rotation.y = -Math.PI / 2; return q; });
    k.build(colors.flatMap((_, i) => [[G.box(4.6, .02, .05, .01), '#dcc9a3', .9, .15, LZ(i) - .48], [G.box(4.6, .02, .05, .01), '#dcc9a3', .9, .15, LZ(i) + .48]]));
    // Xe đẩy ở cửa vào cho ra dáng siêu thị
    const cart = []; for (let i = 0; i < 4; i++) { const z = -3.9 + i * .34; cart.push([G.box(.7, .34, .5, .04), C.gray, -5, .72, z, { f: 'metal' }], [G.box(.05, .5, .5, .02), C.red, -5.4, .85, z], [G.box(.62, .06, .42, .02), C.steel, -5, .3, z], [G.sph(.07, 8), C.dark, -4.75, .21, z + .18], [G.sph(.07, 8), C.dark, -5.25, .21, z + .18]); }
    k.build(cart);
    k.build([[G.box(1, .03, 2.6, .02), C.mint, -5.2, .155, .4], [G.box(.14, 2.3, .14, .04), C.white, -5.7, 1.28, -.9], [G.box(.14, 2.3, .14, .04), C.white, -5.7, 1.28, 1.7], [G.box(.24, .42, 2.9, .06), C.red, -5.7, 2.55, .4]]);
    // 0 đóng, 1 đang khởi động, 2 mở, 3 đang đóng (hết khách thì tắt)
    const st = [2, 2, 0, 0, 0, 0], boot = new Float32Array(MAX);
    let mode = 'fixed', load = 30, spike = 0, acc = 0, clock = 0, calm = 0, wait = 0;
    const lb = Q.map((q, i) => k.explain(q.g, 'Quầy ' + (i + 1), () => ['đang đóng, không tốn tiền.', 'đang khởi động, chưa nhận khách được.', 'đang mở, tính tiền theo giờ.', 'phục vụ nốt khách rồi đóng.'][st[i]], stagger(k, i, 2.86)));
    const paint = i => { const q = Q[i], s = st[i]; k.state(q.g, s === 0 ? 'ghost' : s === 1 ? 'dim' : null); q.light([C.steel, C.yellow, C.mint, C.orange][s]); lb[i].text(['Đóng', 'Đang bật', 'Mở', 'Sắp đóng'][s]).cls(['off', 'yel', 'good', 'yel'][s]); };
    const pick = () => { let b = -1; for (let i = 0; i < MAX; i++) if (st[i] === 2 && (b < 0 || S.q[i].length < S.q[b].length)) b = i; return b; };
    const S = queueSim(k, { lanes, max: 38, entry: [-6.1, .4], gate: [-3.2, .4], pick, out: 5.8, cap: 9, slot: (l, i, p) => { p[0] = 3.05 - i * .64; p[1] = LZ(l); } });
    S.onDone = l => k.puff([3.3, 1.4, LZ(l)], { n: 3, color: C.yellow, size: .06 });
    const setMode = m => { mode = m; for (let i = 0; i < MAX; i++) { if (m === 'fixed') { if (i >= MIN && st[i]) { S.drop(i); st[i] = 0; } } paint(i); } S.fail = 0; };
    colors.forEach((_, i) => paint(i));
    const scale = () => {
      let open = 0, on = 0, w = 0; for (let i = 0; i < MAX; i++) { if (st[i] === 2) open++; if (st[i] === 2 || st[i] === 1) on++; w += S.q[i].length; } wait = w;
      if (mode === 'auto') {
        const avg = w / Math.max(1, open);
        if (avg > 3 && on < MAX) { const i = st.indexOf(0) >= 0 ? st.indexOf(0) : st.indexOf(3); st[i] = st[i] === 3 ? 2 : 1; boot[i] = BOOT; paint(i); calm = 0; k.note(`Hàng dài quá 3 khách, gọi thêm quầy ${i + 1}. Phải chờ nó khởi động.`); }
        else if (avg < 1.2 && open > MIN) { calm += .5; if (calm >= 3.5) { calm = 0; for (let i = MAX - 1; i >= MIN; i--) if (st[i] === 2) { st[i] = 3; paint(i); k.note('Vắng khách đủ lâu, cho một quầy nghỉ để đỡ tiền.', 'good'); break; } } } else calm = 0;
      }
      k.stat('n', on, mode === 'auto' && on > MIN ? 'warn' : ''); k.stat('w', w, w > open * 4 ? 'bad' : w > open * 2 ? 'warn' : 'good'); k.stat('f', S.fail, S.fail ? 'bad' : '');
    };
    return {
      fit: { center: [0, .9, 0], box: [12.2, 2.4, 9.8], az: -.42, pol: .88, tall: { center: [0, 1.5, 0], box: [12.2, 3.6, 9.8], az: -.3, pol: .7 } },
      stats: [['n', 'Quầy đang bật'], ['w', 'Khách chờ'], ['f', 'Khách bỏ về']],
      controls: [
        { type: 'seg', id: 'mode', options: [['fixed', 'Cố định 2'], ['auto', 'Tự co giãn']], value: 'fixed' },
        { type: 'btn', id: 'spike', label: 'Giờ cao điểm', main: true },
        { type: 'range', id: 'load', label: 'Lượng khách', min: 5, max: 100, step: 5, value: 30, format: v => v + '%' },
      ],
      hello: 'Hai quầy, ngày thường vẫn ổn. Bấm “Giờ cao điểm”.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'auto' ? 'Hàng dài thì tự gọi thêm quầy, vắng thì tự đóng. Thử cao điểm lại.' : 'Luôn đúng 2 quầy, đông hay vắng cũng vậy.', v === 'auto' ? 'good' : ''); }
        if (id === 'spike') { spike = 16; k.note(mode === 'auto' ? 'Khách tràn vào. Máy mới cần thời gian khởi động nên lúc đầu vẫn ùn.' : 'Khách tràn vào mà chỉ có 2 quầy. Chờ lâu quá thì họ bỏ về.', mode === 'auto' ? '' : 'bad'); }
        if (id === 'load') { load = v; spike = 0; }
      },
      tick(dt, t) {
        if (spike > 0) { spike -= dt; if (spike <= 0) k.note(mode === 'auto' ? 'Hết cao điểm. Chờ một lát, quầy thừa sẽ tự đóng.' : `Hết cao điểm, ${S.fail} khách đã bỏ về.`, mode === 'auto' ? '' : 'bad'); }
        acc += dt * (spike > 0 ? 4.2 : load * .042); if (acc >= 1) { acc -= 1; S.spawn(); }
        S.step(dt, t);
        for (let i = 0; i < MAX; i++) {
          if (st[i] === 1) { boot[i] -= dt; Q[i].lamp.scale.setScalar(1 + Math.sin(t * 10) * .25); if (boot[i] <= 0) { st[i] = 2; Q[i].lamp.scale.setScalar(1); paint(i); k.puff([4.2, 2.3, LZ(i)], { n: 12, color: [C.mint, C.yellow] }); } }
          else if (st[i] === 3 && !S.q[i].length) { st[i] = 0; paint(i); }
          if (st[i] >= 2) Q[i].who.position.y = .34 + (S.q[i].length ? Math.abs(Math.sin(t * 9 + i)) * .05 : 0);
        }
        clock += dt; if (clock >= .5) { clock = 0; scale(); }
      },
    };
  },
};
