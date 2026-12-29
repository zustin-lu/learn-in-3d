// Mô phỏng 12 khách gọi lại một tổng đài vừa sập. Trả về mỗi nhịp: ai gọi, ai được nghe.
const N = 12, T = 16, CAP = 4;
export function simulate(mode, rand = Math.random) {
  const at = Array(N).fill(0), n = Array(N).fill(0), done = Array(N).fill(false), out = []; let calm = false;
  for (let t = 0; t < T; t++) {
    const who = at.map((a, i) => !done[i] && a === t ? i : -1).filter(i => i >= 0);
    // Tổng đài sập tới nhịp 3 và chỉ đứng dậy được sau một nhịp đỡ đông.
    if (t >= 3 && who.length <= CAP + 2) calm = true;
    const ok = t >= 3 && calm ? who.slice(0, CAP) : [];
    ok.forEach(i => { done[i] = true; });
    for (const i of who) if (!done[i]) { const cap = 2 ** Math.min(n[i], 3); n[i]++; at[i] = t + (mode === 'now' ? 1 : mode === 'back' ? cap : 1 + Math.floor(rand() * cap * 1.5)); }
    out.push({ who, ok });
  }
  return out;
}

export default {
  real: 'Tổng đài bán vé',
  map: [['Máy bận, bấm gọi lại', 'Retry'], ['Mỗi lần chờ lâu gấp đôi', 'Exponential backoff'], ['Mỗi người chờ lệch nhau một chút', 'Jitter'], ['Gọi vài lần không được thì thôi', 'Max retries']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Gọi mua vé mà máy bận thì lát nữa gọi lại. Lần đầu chờ một chút, lần sau chờ lâu hơn. Mỗi người chờ lệch nhau, để đường dây khỏi nghẽn nữa.',
  kid: ['Sao không gọi lại liên tục cho mau được ạ?',
    ['Vì ai cũng gọi liên tục thì đường dây càng nghẽn, không ai gọi được.', '“Giống cả lớp cùng giơ tay la lên!”'],
    ['Vì retry dồn dập làm tăng tải, phải có backoff kết hợp với jitter.', '“Dít-tơ là gì ạ?” Đúng, nhưng Na không thấy cảnh nghẽn. Kể chuyện cả nghìn người cùng gọi đi.'],
    ['Vì gọi nhiều quá thì cái điện thoại của mình sẽ hết pin giữa chừng.', '“Cắm sạc rồi gọi tiếp được không ạ?” Không phải chuyện pin. Bên kia đang quá tải.']],
  gaps: [
    ['Sao phải chờ lệch nhau?', 'Cùng chờ đúng hai giây thì lại cùng gọi một lúc, nghẽn y như cũ.', 'So “Chờ dần” với “+ Lệch nhịp”.'],
    ['Gọi mãi không được thì sao?', 'Vài lần thôi rồi dừng, báo cho người ta biết. Gọi hoài không giúp gì.', 'Bấm “Tổng đài sập”.'],
    ['Người ta bảo “sai số rồi” thì có gọi lại không?', 'Không. Sai số thì gọi lại vẫn sai. Chỉ gọi lại khi máy bận.'],
  ],
  when: ['Lỗi thoáng qua: rớt mạng, 503, 429', 'Việc gọi lại không gây hại (idempotent)', 'Còn thời gian trước khi khách bỏ đi'],
  cost: ['Retry dồn dập có thể đánh sập service vừa dậy', 'Khách chờ lâu hơn', 'Nhiều tầng cùng retry thì số lượt nhân lên'],
  numbers: [['Số lần thử thường dùng', '3 lần'], ['Chờ lần đầu', '~100 ms'], ['3 tầng, mỗi tầng gọi 3 lần', '27 lượt']],
  say: 'Tôi chỉ retry lỗi tạm thời và thao tác idempotent, tối đa 3 lần, dùng exponential backoff kèm jitter để các client không gọi lại cùng một lúc.',
  deep: [
    ['Lỗi nào không nên retry?', '400, 401, 403, 404: gọi lại vẫn sai. Chỉ thử lại với timeout, 429, 502, 503, 504, và nghe theo Retry-After nếu có.'],
    ['Đã có backoff sao còn cần jitter?', 'Các client hỏng cùng lúc sẽ chờ 1, 2, 4 giây giống hệt nhau nên vẫn ùa vào thành sóng. Jitter rải chúng ra.'],
    ['Retry budget là gì?', 'Giới hạn retry ở khoảng 10% tổng lưu lượng. Khi service hỏng nặng, retry tự tắt bớt thay vì nhân tải lên.'],
  ],
  quiz: [
    { q: 'API trả 400 Bad Request. Client nên làm gì?', a: ['Thử lại ngay 3 lần', 'Dừng lại, sửa dữ liệu gửi', 'Chờ lâu dần rồi thử lại'], ok: 1, why: '400 nghĩa là dữ liệu sai. Gửi lại y hệt thì vẫn sai, chỉ tốn tải.' },
    { q: '10.000 máy mất kết nối cùng lúc, đều chờ 1, 2, 4 giây rồi gọi lại. Thiếu gì?', a: ['Jitter để lệch nhịp nhau', 'Thêm nhiều lần thử hơn', 'Thời gian chờ ngắn hơn'], ok: 0, why: 'Chờ giống nhau thì vẫn tới cùng lúc. Cộng thêm một khoảng ngẫu nhiên là sóng tan.' },
    { q: 'Service A gọi B, B gọi C, C gọi D. Mỗi tầng gọi tối đa 3 lần. D hỏng thì nhận tối đa bao nhiêu lượt?', a: ['3 lượt', '9 lượt', '27 lượt'], ok: 2, why: 'Số lượt nhân qua từng tầng: 3 × 3 × 3. Chỉ nên retry ở một tầng.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SX = i => -4.65 + i * .62;
    k.platform(11.6, 5.4, '#e9e2ff', Y);
    // Bảng đếm cuộc gọi theo thời gian
    k.build([[G.box(10.6, 2.9, .14, .06), C.navy, 0, 1.62, -2.3], [G.box(10.3, .08, .5, .02), C.gray, 0, .22, -2.05], ...[1, 2, 3].map(i => [G.box(10.1, .015, .02, .005), C.blue, 0, .28 + i * .76, -2.21])]);
    const cap = k.build([[G.box(10.1, .035, .03, .01), C.mint, 0, .28 + CAP * .19, -1.78, { f: 'glow' }]]);
    const cubes = k.many(new k.THREE.BoxGeometry(.43, .165, .33), N * T);
    const ttl = k.sign('Số cuộc gọi mỗi nhịp', 3, .32, { bg: 'none', fg: '#ffffff' }); ttl.position.set(-3.4, 2.82, -2.2);
    const lim = k.sign('Sức nghe: 4', 1.5, .3, { bg: 'none', fg: C.mint }); lim.position.set(4.2, .28 + CAP * .19 + .2, -2.1);
    // 12 khách và tổng đài
    const ppl = k.crowd(N), POS = Array.from({ length: N }, (_, i) => [-4.9 + (i % 6) * .85 + (i > 5 ? .4 : 0), i > 5 ? 1.9 : .75]);
    const phone = k.many(G.box(.1, .26, .1, .04), N, { color: C.dark });
    const desk = k.build([[G.box(2.2, .85, .8, .08), C.white, 0, .43, 0], [G.box(2.35, .09, .95, .04), C.wood, 0, .9, 0], [G.box(.5, .2, .4, .06), C.red, .55, 1.04, .05], [G.box(.6, .1, .14, .05), C.red, .55, 1.19, .05], [G.box(.7, .5, .06, .03), C.dark, -.4, 1.25, -.1], [G.box(.62, .42, .02, .01), C.sky, -.4, 1.25, -.06, { f: 'glow' }], [G.box(1.7, .3, .03, .02), C.purple, 0, .45, .41]]);
    desk.position.set(3.9, Y, 1.35);
    const op = k.person(C.purple, { hair: '#7a3b2e' }); op.position.set(3.9, Y + .45, .55);
    const paths = POS.map(p => k.path([[p[0], 1.5, p[1]], [3.7, 1.5, 1.3]], { lift: .8 }));
    const st = k.explain(desk, 'Tổng đài', 'vừa sập, cần một nhịp bớt đông mới đứng dậy nổi.', { y: 1.95, x: .1 });
    k.tap(cap, () => k.note('Vạch xanh: mỗi nhịp tổng đài chỉ nghe được 4 cuộc.'));

    let mode = 'now', peak = 0, tot = 0, done = 0;
    const face = (i, c) => ppl.color(i, c);
    const stats = () => { k.stat('peak', peak, peak > 9 ? 'bad' : 'good'); k.stat('tot', tot, tot > 60 ? 'bad' : ''); k.stat('done', `${done}/${N}`, done === N ? 'good' : done ? '' : 'bad'); };
    const reset = () => { peak = tot = done = 0; for (let i = 0; i < N * T; i++) cubes.hide(i); POS.forEach((p, i) => { ppl.set(i, p[0], p[1], 1.35, .92, Y); phone.set(i, p[0] + .2, Y + .82, p[1] + .12, 1, .3); face(i, C.yellow); }); k.state(desk, null); st.text('Tổng đài').cls(''); stats(); };
    const NOTE = { now: 'Ai cũng gọi lại ngay lập tức.', back: 'Chờ lâu gấp đôi sau mỗi lần, nhưng ai cũng chờ giống nhau.', jit: 'Chờ lâu dần, mỗi người lệch đi một chút ngẫu nhiên.' };
    const go = () => k.run(async () => {
      reset(); k.note(NOTE[mode]); const plan = simulate(mode); let up = false;
      for (let t = 0; t < T; t++) {
        const { who, ok } = plan[t]; tot += who.length; if (t) peak = Math.max(peak, who.length);
        who.forEach(i => k.send(paths[i], { color: ok.includes(i) ? C.mint : C.red, speed: 15, size: .11 }));
        if (!up && ok.length) { up = true; k.state(desk, null); st.text('Đã dậy').cls('good'); } else if (!up) { k.state(desk, who.length > 6 ? 'hot' : null); st.text('Quá tải').cls('hot'); if (who.length > 6) k.shake(desk, 300, .05); }
        await k.tween(400, q => who.forEach((i, j) => { const s = q * who.length > j ? 1 : 0; cubes.set(t * N + j, SX(t), .36 + j * .19, -1.98, s); }), k.ease.lin);
        who.forEach((i, j) => { const good = ok.includes(i); cubes.set(t * N + j, SX(t), .36 + j * .19, -1.98, 1).color(t * N + j, good ? C.mint : C.red); if (good) { done++; face(i, C.mint); } else face(i, C.red); });
        stats(); if (done === N) break;
      }
      await k.wait(300);
      k.note(mode === 'now' ? 'Lúc nào cũng 12 cuộc dồn vào, tổng đài không ngóc đầu lên được.' : mode === 'back' ? 'Có khoảng nghỉ, nhưng cứ tới giờ là cả 12 người ùa vào cùng lúc.' : 'Sóng tan ra thành từng nhóm nhỏ, tổng đài nghe kịp.', mode === 'jit' ? 'good' : 'bad');
    });
    for (let i = 0; i < N * T; i++) cubes.color(i, C.red);
    k.run(async () => reset());

    return {
      fit: { center: [0, 1.5, -.1], box: [11.2, 3.1, 4.9], az: .1, pol: 1.08, tall: { box: [11, 3, 4.6], az: .05, pol: 1.02 } },
      stats: [['peak', 'Đỉnh gọi lại'], ['tot', 'Tổng cuộc gọi'], ['done', 'Gọi được']],
      controls: [
        { type: 'seg', id: 'mode', options: [['now', 'Gọi ngay'], ['back', 'Chờ dần'], ['jit', '+ Lệch nhịp']], value: 'now' },
        { type: 'btn', id: 'go', label: 'Tổng đài sập', main: true },
      ],
      hello: 'Bấm “Tổng đài sập”: 12 người cùng gọi lại.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => { reset(); k.note(NOTE[v]); }); } if (id === 'go') go(); },
      tick(dt, t) { op.rotation.y = Math.sin(t * 1.3) * .2; },
    };
  },
};
