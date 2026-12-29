import { queueSim, stagger } from './load-balancer.js';

/** Bếp có đầu bếp, nhìn về +z. n = số lò. Dùng chung với bài nâng cấp máy. */
export function kitchen(k, n = 2) {
  const { G, C } = k, w = .5 + n * .55;
  const stove = k.build(() => {
    const p = [[G.box(w, .82, .74, .05), C.white, 0, .41, 0], [G.box(w + .1, .07, .84, .03), C.steel, 0, .85, 0, { f: 'metal' }], [G.box(w * .8, .4, .03, .02), C.dark, 0, .4, .37], [G.box(w * .72, .3, .02, .01), '#ff9838', 0, .4, .385, { f: 'glow' }], [G.box(w, .5, .06, .03), C.gray, 0, 1.12, -.36]];
    for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * .55; p.push([G.cyl(.18, .16, .2, 20), i % 2 ? C.red : C.navy, x, 1.03, .02], [G.cyl(.16, .16, .03, 20), i % 2 ? '#ffd98a' : '#a8713f', x, 1.13, .02], [G.box(.05, .04, .28, .01), C.dark, x, 1.06, .28], [G.sph(.03, 8), C.yellow, x, .72, .39, { f: 'glow' }]); }
    return p;
  }, 'stove' + n);
  const chef = k.person(C.white, { hat: 'chef' }); chef.position.set(0, 0, -.68);
  return { stove, chef, g: k.group(stove, chef), w };
}

const RPS = 500, vn = n => n.toLocaleString('vi');
export default {
  real: 'Dãy bếp',
  map: [['Một đầu bếp', 'Một server'], ['Mở thêm bếp y hệt', 'Thêm server cùng code'], ['Cháy một bếp, bếp khác nấu', 'Chịu lỗi (fault tolerance)'], ['Người chỉ khách vào bếp', 'Load balancer']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Thay vì tìm một người siêu khỏe, mình thuê mười người bình thường nấu y như nhau. Đông thì thuê thêm. Một người ốm thì chín người kia vẫn nấu.',
  kid: ['Mười người nấu thì có nhanh gấp mười không ạ?',
    ['Gần vậy, nếu họ không phải đứng chờ nhau lấy đồ ở chung một cái tủ lạnh.', '“À, tủ lạnh mà chật thì đông người cũng vậy!”'],
    ['Gần vậy, nếu server stateless và không bị bottleneck ở shared resource.', '“Bót-tồ-nách là gì ạ?” Đúng, mà Na không thấy gì. Cái tủ lạnh dùng chung dễ thấy hơn.'],
    ['Luôn luôn đúng gấp mười, cứ thêm bao nhiêu người là nhanh lên bấy nhiêu.', '“Mà có mỗi một cái tủ lạnh thì sao ạ?” Mười người xếp hàng trước một tủ thì cũng chậm.']],
  gaps: [
    ['Ai chỉ cho khách vào bếp nào?', 'Cần một người đứng cửa chia khách. Không có thì ai cũng vào bếp đầu tiên.', 'Bấm “Thêm bếp” rồi xem khách đi đâu.'],
    ['Một bếp cháy thì khách ở đó sao ạ?', 'Được chỉ qua bếp khác. Mấy bếp còn lại bận hơn một chút.', 'Bấm “Cháy một bếp”.'],
    ['Vắng khách mà vẫn mười người thì phí quá?', 'Đúng, vẫn phải trả lương đủ mười. Nên vắng thì bớt người.', 'Bấm “Bớt bếp”.'],
  ],
  when: ['Tải vượt một máy, hoặc còn tăng dài dài', 'Cần sống sót khi hỏng một máy', 'Tải lên xuống, muốn thêm bớt theo giờ'],
  cost: ['Phải có load balancer đứng trước', 'Server phải stateless, không giữ dữ liệu riêng', 'Nhiều máy thì deploy và theo dõi cực hơn'],
  numbers: [['Số máy tối thiểu nên chạy', '2–3 máy'], ['Giá so với sức', 'tăng đều']],
  say: 'Tôi scale ngang: chạy nhiều server stateless giống nhau sau load balancer. Vừa tăng sức chứa gần như tuyến tính, vừa mất một máy vẫn chạy.',
  deep: [
    ['Khi nào scale ngang không giúp gì?', 'Khi nút thắt nằm chỗ khác, thường là database. Thêm server chỉ làm database bị gọi nhiều hơn. Phải tìm đúng chỗ nghẽn trước.'],
    ['Tính số máy thế nào?', '1 triệu người, mỗi người 10 lượt một ngày là ~120 lượt/giây, cao điểm gấp 3–5 lần. Chia cho sức mỗi máy ở mức 60–70%, rồi cộng một máy phòng hỏng (N+1).'],
    ['Database có scale ngang như vậy không?', 'Không dễ, vì nó giữ dữ liệu. Đọc thì thêm replica, ghi thì phải sharding. Server web dễ hơn vì không giữ gì.'],
  ],
  quiz: [
    { q: 'Cao điểm 3.000 yêu cầu/giây, mỗi máy chịu 500. Nên chạy mấy máy?', a: ['3 máy', '6 máy', '9–10 máy'], ok: 2, why: '6 máy là chạy 100%: hỏng một cái thì 5 máy kia quá tải, sập theo. Nên để mỗi máy khoảng 60–70% và dư máy dự phòng.' },
    { q: 'Thêm 5 server mà web vẫn chậm y như cũ. Nghi ngờ đầu tiên?', a: ['Database là chỗ nghẽn', 'Cần thêm 5 server nữa', 'Người dùng có mạng yếu'], ok: 0, why: 'Thêm server chỉ giúp khi server là nút thắt. Xem CPU, kết nối và query chậm của database trước.' },
    { q: 'Điều kiện để thêm server thoải mái là gì?', a: ['Mỗi máy lưu ảnh của khách riêng', 'Máy nào cũng xử lý được mọi khách', 'Các máy phải đặt chung một phòng'], ok: 1, why: 'Đó là stateless: phiên và file để ở kho chung, nên khách vào máy nào cũng như nhau.' },
  ],

  demo(k) {
    const { G, C } = k, MAX = 5, LZ = i => (i - (MAX - 1) / 2) * 1.75;
    k.platform(12.4, 9.4, '#f6ead3', .14);
    const lanes = Array.from({ length: MAX }, () => ({ rate: .62 }));
    const K = lanes.map((_, i) => { const b = kitchen(k, 2); b.g.position.set(4.3, .14, LZ(i)); b.g.rotation.y = -Math.PI / 2; return b; });
    k.build(lanes.flatMap((_, i) => [[G.box(5, .02, .05, .01), '#dcc9a3', .7, .15, LZ(i) - .5], [G.box(5, .02, .05, .01), '#dcc9a3', .7, .15, LZ(i) + .5]]));
    k.build([[G.box(1.1, .03, 2.4, .02), C.yellow, -5.3, .155, 0], [G.box(.12, 2, .12, .03), C.navy, -5.7, 1.14, -1.2], [G.box(.12, 2, .12, .03), C.navy, -5.7, 1.14, 1.2], [G.box(.2, .3, 2.6, .05), C.pink, -5.7, 2.2, 0]]);
    let n = 1, load = 1500, acc = 0, clock = 0, burnt = -1;
    const lb = K.map((b, i) => k.explain(b.g, 'Bếp ' + (i + 1), () => i >= n ? 'chỗ trống, bấm “Thêm bếp” để mở.' : S.dead[i] ? 'đang cháy, khách phải sang bếp khác.' : 'giống hệt các bếp kia, ai vào cũng nấu được.', stagger(k, i, 2)));
    const up = i => i < n && !S.dead[i];
    const pick = () => { let b = -1; for (let i = 0; i < MAX; i++) if (up(i) && (b < 0 || S.q[i].length < S.q[b].length)) b = i; return b; };
    const S = queueSim(k, { lanes, max: 40, entry: [-6, 0], gate: [-3.6, 0], pick, out: 5.9, cap: 9, slot: (l, i, p) => { p[0] = 3 - i * .66; p[1] = LZ(l); } });
    S.onDone = l => k.puff([3.7, 1.5, LZ(l)], { n: 4, color: C.mint, size: .06 });
    const live = () => { let a = 0; for (let i = 0; i < n; i++) if (!S.dead[i]) a++; return a; };
    const paint = () => { K.forEach((b, i) => { const st = i >= n ? 'ghost' : S.dead[i] ? 'dead' : null; k.state(b.g, st); lb[i].text(i >= n ? 'Trống' : S.dead[i] ? 'Cháy' : 'Bếp ' + (i + 1)).cls(i >= n ? 'off' : S.dead[i] ? 'hot' : ''); }); show(); };
    const show = () => { const a = live(), u = a ? load / (a * RPS) : Infinity; k.stat('cap', vn(a * RPS) + '/s'); k.stat('u', a ? Math.round(u * 100) + '%' : 'sập', u > 1 ? 'bad' : u > .8 ? 'warn' : 'good'); k.stat('cost', '~' + n * 70 + ' $'); return u; };
    const say = u => u > 1 ? k.note(`${live()} bếp chịu ${vn(live() * RPS)} khách/s mà đang có ${vn(load)}. Còn thiếu bếp.`, 'bad') : load > (live() - 1) * RPS ? k.note('Đủ sức, nhưng hỏng một bếp là quá tải ngay.') : k.note('Dư sức. Hỏng một bếp thì các bếp còn lại vẫn gánh được.', 'good');
    const fix = () => { if (burnt >= 0) { S.dead[burnt] = false; burnt = -1; } };
    paint();
    return {
      fit: { center: [0, .9, 0], box: [12, 2.4, 9], az: -.42, pol: .88, tall: { center: [0, 1.4, 0], box: [12, 3.4, 9], az: -.3, pol: .72 } },
      stats: [['u', 'Tải mỗi bếp'], ['cap', 'Sức chứa'], ['cost', 'Tiền mỗi tháng']],
      controls: [
        { type: 'btn', id: 'add', label: 'Thêm bếp', main: true },
        { type: 'btn', id: 'less', label: 'Bớt bếp' },
        { type: 'btn', id: 'burn', label: 'Cháy một bếp' },
        { type: 'range', id: 'load', label: 'Khách/giây', min: 250, max: 2500, step: 250, value: 1500, format: vn },
      ],
      hello: 'Một bếp chịu 500 khách/giây, đang có 1.500. Mở thêm bếp đi.',
      on(id, v) {
        if (id === 'add') { if (n === MAX) return k.note('Hết chỗ trong mô hình này. Ngoài đời có thể thêm tới hàng nghìn máy.'); n++; paint(); k.pop(K[n - 1].g); say(show()); }
        if (id === 'less') { fix(); if (n === 1) { paint(); return k.note('Phải còn ít nhất một bếp.'); } n--; S.drop(n); paint(); say(show()); }
        if (id === 'burn') {
          if (burnt >= 0) { fix(); paint(); return k.note('Sửa xong, bếp quay lại làm việc.', 'good'); }
          burnt = 0; S.dead[0] = true; S.drop(0); paint(); k.puff([4.3, 1.5, LZ(0)], { n: 22, color: [C.steel, C.red, C.orange], up: 2.6, g: .8, life: 1.4 });
          const u = show(); k.note(n === 1 ? 'Chỉ có một bếp nên cả quán dừng. Đây là điểm chết duy nhất.' : u > 1 ? 'Các bếp khác gánh thay nhưng quá tải. Cần dư thêm bếp.' : 'Khách tự sang bếp khác, quán vẫn chạy.', n === 1 || u > 1 ? 'bad' : 'good');
        }
        if (id === 'load') { load = v; say(show()); }
      },
      tick(dt, t) {
        acc += dt * Math.min(4.5, load / RPS * .62); if (acc >= 1) { acc -= 1; S.spawn(); }
        S.step(dt, t);
        for (let i = 0; i < n; i++) if (!S.dead[i]) K[i].chef.position.y = S.q[i].length ? Math.abs(Math.sin(t * 9 + i)) * .06 : 0;
        clock += dt; if (clock > .8 && burnt >= 0) { clock = 0; k.puff([4.3, 1.2, LZ(burnt)], { n: 3, color: [C.steel, C.orange], up: 1.8, g: -.4, life: 1.1, grow: true }); }
      },
    };
  },
};
