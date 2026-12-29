// Microservices: một bếp to làm mọi món (monolith) so với khu ẩm thực nhiều quầy riêng.
export default {
  real: 'Khu ẩm thực',
  map: [['Một bếp to làm mọi món', 'Monolith'], ['Mỗi quầy một món', 'Một microservice'], ['Tủ đồ riêng của quầy', 'Database riêng'], ['Nhân viên chạy qua lại', 'Gọi nhau qua mạng (API, event)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Một cái bếp to nấu mọi món, cháy là nghỉ hết. Tách ra thành nhiều quầy, mỗi quầy một món. Quầy bánh cháy thì quầy trà vẫn bán.',
  kid: ['Vậy quán nào cũng nên tách ra ạ?',
    ['Không. Quán có ba người mà mở mười quầy thì chạy qua chạy lại hết ngày.', '“Ba người mà mười quầy, mệt xỉu!”'],
    ['Không. Team nhỏ nên giữ monolith cho đỡ overhead và khỏi gọi qua mạng.', '“Mô-nô-lít là đồ chơi ạ?” Đúng, nhưng Na không thấy cái mệt. Kể ba người chạy mười quầy đi.'],
    ['Đúng, tách càng nhiều quầy thì càng tốt, tách rồi thì chẳng tốn gì thêm.', '“Vậy ai bưng đồ qua lại ạ?” Đúng chỗ đó: các quầy phải chạy qua lại, tốn công hơn.']],
  gaps: [
    ['Khách gọi một ly trà với một cái bánh thì sao?', 'Hai quầy phải nhắn qua lại. Thêm một chỗ để chậm và để hỏng.', 'Chọn “Nhiều quầy”, bấm “Gọi một đơn”.'],
    ['Quầy trà đông quá thì sao ạ?', 'Chỉ mở thêm quầy trà, quầy bánh để yên.', 'Bấm “Đông khách trà”.'],
    ['Các quầy dùng chung một tủ đồ được không?', 'Không nên. Một quầy xếp lại tủ là quầy kia tìm không ra, coi như chưa tách.'],
  ],
  when: ['Nhiều nhóm giẫm chân nhau trên một codebase', 'Có phần cần scale khác hẳn phần còn lại', 'Muốn hỏng một phần, còn lại vẫn bán'],
  cost: ['Gọi qua mạng: chậm hơn và có thể lỗi', 'Dữ liệu nằm nhiều nơi, khó giữ khớp', 'Thêm deploy, giám sát, trace cho từng cái'],
  numbers: [['Gọi hàm nội bộ', 'vài nano giây'], ['Gọi dịch vụ khác', '~1–5 ms'], ['Một nhóm lo', '~1–3 dịch vụ']],
  say: 'Tôi bắt đầu bằng monolith chia module rõ ràng. Khi thanh toán cần deploy riêng và tìm kiếm cần scale riêng, tôi tách hai phần đó ra trước.',
  deep: [
    ['Tách dịch vụ theo ranh giới nào?', 'Theo nghiệp vụ: đơn hàng, thanh toán, kho. Hai dịch vụ luôn phải deploy cùng nhau hoặc gọi nhau liên tục là dấu hiệu tách sai.'],
    ['Các dịch vụ dùng chung database được không?', 'Không nên. Đổi một cột là hỏng cả nhóm, thành monolith rải rác. Mỗi dịch vụ giữ dữ liệu của mình, nơi khác hỏi qua API hoặc nghe event.'],
    ['Một request qua 5 dịch vụ, mỗi cái 99,9% thì sao?', 'Nối tiếp thì còn khoảng 99,5%. Vì vậy cần timeout, retry, circuit breaker, và chuyển việc không gấp sang queue.'],
  ],
  quiz: [
    { q: 'Startup 4 người, sản phẩm chưa rõ hướng. Nên chọn gì?', a: ['Monolith chia module gọn', '20 microservices cho chắc', 'Mỗi màn hình một dịch vụ'], ok: 0, why: 'Ít người mà nhiều dịch vụ thì phần lớn thời gian lo vận hành. Tách sau, khi đã đau thật.' },
    { q: 'Dịch vụ đánh giá chết. Trang sản phẩm nên làm gì?', a: ['Báo lỗi cả trang', 'Hiện trang, ẩn phần đánh giá', 'Chờ tới khi nó sống lại'], ok: 1, why: 'Đó là lợi ích của việc tách: phần phụ hỏng thì phần chính vẫn bán được hàng.' },
    { q: 'Dấu hiệu nào cho thấy đã tách sai?', a: ['Mỗi nhóm deploy riêng được', 'Mỗi dịch vụ có database riêng', 'Sửa một tính năng phải deploy 5 dịch vụ'], ok: 2, why: 'Phải deploy cùng nhau nghĩa là chúng vẫn dính chặt, chỉ thêm độ trễ mạng.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, NAME = ['Trà', 'Bánh', 'Thu ngân', 'Giao hàng'], COL = [C.mint, C.pink, C.yellow, C.sky], P = [[-3.4, -1.5], [0, -1.5], [3.4, -1.5], [3.4, 1.3]];
    k.platform(11.2, 6.8, '#f1e2c8', .14);
    // Bếp chung: một nhà, bốn khu
    const mono = k.build(() => {
      const p = [[G.box(8.4, .18, 2.7, .05), '#ffffff', 0, .09, 0], [G.box(8.4, 2, .16, .05), '#fff0d6', 0, 1.1, -1.3], [G.box(.16, 2, 2.6, .05), '#fff0d6', -4.15, 1.1, 0], [G.box(.16, 2, 2.6, .05), '#fff0d6', 4.15, 1.1, 0], [G.box(8.6, .16, .7, .05), C.red, 0, 2.15, -1.1], [G.cyl(.24, .3, .9), C.steel, 3.1, 2.6, -1.1]];
      COL.forEach((c, i) => { const x = -3.05 + i * 2.03; p.push([G.box(1.8, .74, .8, .06), c, x, .55, .55], [G.box(1.88, .09, .9, .03), '#ffffff', x, .96, .55], [G.cyl(.2, .17, .26), C.steel, x - .4, 1.13, .5, { f: 'metal' }], [G.box(.5, .3, .4, .04), '#ffffff', x + .4, 1.14, .5], [G.box(1.2, .5, .1, .03), c, x, 1.55, -1.18]); });
      return p;
    });
    mono.position.set(0, Y, -.6);
    const monoL = k.explain(mono, 'Một bếp chung', () => 'mọi món nằm chung một chỗ, chung một cầu dao.', { y: 2.75 });
    const cooks = k.crowd(4, COL); COL.forEach((c, i) => cooks.set(i, -3.05 + i * 2.03, -1.15, 0, 1, Y + .18));
    // Quầy riêng
    const stall = c => k.build(() => { const p = [[G.box(2.3, .12, 1.7, .05), '#ffffff', 0, .06, 0], [G.box(2, .78, .66, .06), c, 0, .5, .42], [G.box(2.1, .09, .78, .03), '#ffffff', 0, .93, .42], [G.box(.08, 1.9, .08, .02), C.steel, -.98, 1, .7], [G.box(.08, 1.9, .08, .02), C.steel, .98, 1, .7], [G.box(.08, 1.9, .08, .02), C.steel, -.98, 1, -.7], [G.box(.08, 1.9, .08, .02), C.steel, .98, 1, -.7], [G.cyl(.18, .15, .24), C.steel, -.5, 1.1, .4, { f: 'metal' }], [G.cyl(.26, .26, .5), C.white, .68, .37, -.42], [G.cyl(.27, .27, .06), C.yellow, .68, .64, -.42]]; for (let i = 0; i < 7; i++) p.push([G.box(.33, .07, 1.8, .02), i % 2 ? '#ffffff' : c, -.99 + i * .33, 2 + (i % 2) * .005, 0]); return p; }, 'stall' + c);
    const stalls = P.map(([x, z], i) => { const g = stall(COL[i]); g.position.set(x, Y, z); return g; }), chefs = P.map(([x, z], i) => { const p = k.person(COL[i], { hat: 'chef' }); p.position.set(x - .15, Y + .12, z - .1); return p; });
    const extra = [[-1.7, .75], [.9, 1.1]].map(([x, z]) => { const g = stall(COL[0]); g.position.set(x, Y, z); g.visible = false; return g; });
    const tags = stalls.map((s, i) => k.explain(s, NAME[i], ['tự có bếp, tự có tủ. Đông thì mở thêm riêng quầy này.', 'hỏng quầy này thì khách vẫn mua trà được.', 'giữ sổ tiền riêng, nơi khác phải hỏi qua API.', 'nghe tin “đơn đã trả tiền” rồi mới chạy.'][i], i === 3 ? { y: -.1, z: 1.2 } : { y: 2.4 }));
    const hop = [k.path([[-2.2, 1.1, -.7], [2.3, 1.1, -.7]], { lift: 1.1 }), k.path([[3.4, 1.1, -.6], [3.4, 1.2, 1]], { lift: .9 }), k.path([[-3.7, .9, 2], [-3.5, 1.1, -.6]], { lift: .8 })];
    const inside = [k.path([[-3.7, .9, 2], [-3.05, 1.2, .3]], { lift: .8 }), k.path([[-3.05, 1.3, .3], [1.01, 1.3, .3]], { lift: .4 }), k.path([[1.01, 1.3, .3], [3.04, 1.3, .3]], { lift: .4 })];
    const guest = k.person(C.purple, { hair: '#7a4b2a' }); guest.position.set(-3.8, Y, 2); const say = k.label(guest, 'Đang chờ món', { y: -.1, z: 1.35 });
    const smoke = [0, 1.6, 0];

    let micro = false, burn = null, turn = 1;
    const reset = () => {
      burn = null; mono.visible = !micro; monoL.show(!micro); COL.forEach((c, i) => { cooks.color(i, c); if (micro) cooks.hide(i); else cooks.set(i, -3.05 + i * 2.03, -1.15, 0, 1, Y + .18); }); k.state(mono, null);
      stalls.forEach((s, i) => { s.visible = chefs[i].visible = micro; k.state(s, null); chefs[i].rotation.z = 0; tags[i].show(micro).cls('').text(NAME[i]); }); extra.forEach(e => { e.visible = false; });
      say.text('Đang chờ món').cls(''); k.stat('up', '4/4 món', 'good'); k.stat('add', 0); k.stat('net', micro ? '~6 ms' : '~0 ms');
    };
    const fire = () => k.run(async () => {
      reset(); const i = micro ? turn : 1; turn = turn % 3 + 1;
      const x = micro ? P[i][0] : -1.02, z = micro ? P[i][1] : -.4; burn = [x, z]; k.puff([x, 1.4, z], { n: 24, color: [C.orange, C.red, C.yellow] });
      if (!micro) {
        k.note('Bếp bánh bốc cháy…'); k.shake(mono, 900, .05); await k.wait(1000); k.state(mono, 'hot'); await k.wait(700); k.state(mono, 'dead'); COL.forEach((c, j) => cooks.color(j, '#bab4a5')); COL.forEach((c, j) => cooks.set(j, -3.4 + j * 2.2 + 1.1, 1.7, 0, 1, Y));
        say.text('Không mua được gì').cls('hot'); k.shake(guest); k.stat('up', '0/4 món', 'bad'); k.note('Chung một bếp: một lỗi nhỏ kéo sập tất cả, kể cả trà và thu ngân.', 'bad');
      } else {
        k.state(stalls[i], 'hot'); k.shake(stalls[i], 700, .06); await k.wait(900); k.state(stalls[i], 'dead'); tags[i].text('Nghỉ').cls('hot'); chefs[i].rotation.z = .3;
        k.stat('up', '3/4 món', 'warn'); say.text(i === 2 ? 'Trả tiền sau vậy' : 'Vẫn mua được trà').cls('good'); k.note(`Chỉ quầy ${NAME[i].toLowerCase()} nghỉ. Ba quầy kia vẫn bán bình thường.`, 'good');
      }
    });
    const grow = () => k.run(async () => {
      reset(); k.note('Trưa nắng, ai cũng gọi trà. Phải tăng chỗ làm trà.'); await k.wait(700);
      if (!micro) { k.shake(mono, 500, .03); await k.move(mono, { s: 1.06 }, 300); mono.scale.setScalar(1); k.stat('add', '4 khu bếp', 'bad'); say.text('Vẫn xếp hàng').cls('hot'); k.note('Muốn thêm trà phải xây thêm cả một bếp to, có luôn khu bánh và giao hàng.', 'bad'); }
      else { for (const e of extra) { e.visible = true; await k.pop(e); k.puff(e.position, { n: 10 }); } k.stat('add', '2 quầy trà', 'good'); say.text('Có trà ngay').cls('good'); k.note('Chỉ mở thêm quầy trà. Phần khác giữ nguyên, đỡ tốn.', 'good'); }
    });
    const order = () => k.run(async () => {
      reset(); k.note('Một đơn đi qua trà, thu ngân, rồi giao hàng.'); let ms = 0; const ps = micro ? [hop[2], hop[0], hop[1]] : inside;
      for (let i = 0; i < 3; i++) { await k.send(ps[i], { color: C.yellow, size: .2, speed: micro ? 3.4 : 9 }); if (i || micro) ms += micro ? 2 : 0; k.stat('net', `~${ms} ms`, micro ? 'warn' : 'good'); if (micro) { const [x, z] = P[[0, 2, 3][i]]; k.puff([x, 1.4, z], { n: 6, color: C.yellow }); } }
      say.text('Nhận món').cls('good'); k.note(micro ? 'Mỗi lần chuyển quầy là một lần gọi qua mạng: chậm hơn và có thể rớt.' : 'Trong cùng một bếp, chuyền tay là xong. Đây là điểm mạnh của monolith.', micro ? '' : 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.1, .1], box: [10.8, 3.4, 6.2], az: .22, pol: 1, tall: { box: [10.4, 3.4, 5.8], az: .08, pol: .88 } },
      stats: [['up', 'Còn bán'], ['add', 'Phải mở thêm'], ['net', 'Trễ gọi nhau']],
      controls: [
        { type: 'seg', id: 'mode', options: [['mono', 'Bếp chung'], ['micro', 'Nhiều quầy']], value: 'mono' },
        { type: 'btn', id: 'fire', label: 'Cháy bếp bánh', main: true },
        { type: 'btn', id: 'grow', label: 'Đông khách trà' },
        { type: 'btn', id: 'order', label: 'Gọi một đơn' },
      ],
      hello: 'Bấm “Cháy bếp bánh” xem trà và thu ngân có bán tiếp được không.',
      on(id, v) { if (id === 'mode') { micro = v === 'micro'; turn = 1; k.run(async () => reset()); k.note(micro ? 'Mỗi quầy có bếp, tủ đồ và người riêng. Thử lại sự cố xem.' : 'Tất cả chung một bếp, một cầu dao.'); } if (id === 'fire') fire(); if (id === 'grow') grow(); if (id === 'order') order(); },
      tick(dt, t) { if (burn && (smoke[1] += dt) > 1.75) { smoke[1] = 1.6; smoke[0] = burn[0]; smoke[2] = burn[1]; k.puff(smoke, { n: 2, color: '#7d7a74', up: 1.6, spread: .5, g: -.5, size: .24, life: 1.4, grow: true }); } for (let i = 0; i < 4; i++) if (chefs[i].rotation.z === 0) chefs[i].children[0].position.y = Math.abs(Math.sin(t * 2.4 + i)) * .03; },
    };
  },
};
