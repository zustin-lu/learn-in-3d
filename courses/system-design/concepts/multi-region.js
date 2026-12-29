// Nhiều vùng: một vùng, có vùng dự phòng (active-passive), hoặc cùng phục vụ (active-active).
export default {
  real: 'Hai hòn đảo',
  map: [['Mỗi đảo một kho hàng', 'Một region đầy đủ'], ['Cáp nối hai đảo', 'Đồng bộ dữ liệu giữa vùng'], ['Biển chỉ đường cho khách', 'GeoDNS, anycast'], ['Đảo mất điện', 'Mất cả một region']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Tiệm mở trên hai đảo, đảo nào cũng bán đủ món. Nhà gần đảo nào thì qua đảo đó cho nhanh. Đảo này mất điện thì chèo qua đảo kia.',
  kid: ['Vừa ghi đơn ở đảo này thì mất điện, đảo kia có biết không ạ?',
    ['Có thể chưa kịp biết, vì tin nhắn còn đang trên đường qua bên kia biển.', '“Con tàu chở thư chưa tới nơi!”'],
    ['Tùy replication đồng bộ hay không, nếu không thì RPO bằng độ trễ sao chép.', '“A-pê-ô là gì ạ?” Đúng, nhưng Na chỉ hỏi có biết hay không. Trả lời thẳng: có thể chưa.'],
    ['Biết chứ, hai đảo lúc nào cũng giống hệt nhau, không sai lấy một giây.', '“Tin bay qua biển nhanh vậy ạ?” Không. Bản sao luôn trễ một nhịp.']],
  gaps: [
    ['Đảo kia chỉ ngồi chờ thì phí quá?', 'Đúng là tốn tiền. Đổi lại đỡ rối, vì chỉ một nơi được ghi sổ.', 'So “Dự phòng” với “Cùng chạy”.'],
    ['Cả hai đảo cùng sửa một đơn thì sao?', 'Hai sổ khác nhau. Phải có luật chọn bản nào, hoặc mỗi đơn chỉ một đảo được sửa.'],
    ['Mất điện thì bao lâu mới qua đảo kia được?', 'Phải biết chắc là mất điện, rồi đổi biển chỉ đường. Có tập trước thì mới nhanh.', 'Bấm “Cúp Singapore”.'],
  ],
  when: ['Khách ở nhiều châu lục, cần nhanh', 'Không được chết dù mất cả một vùng', 'Luật bắt dữ liệu nằm trong nước'],
  cost: ['Tiền máy và băng thông gần gấp đôi', 'Dữ liệu sang vùng kia luôn trễ một chút', 'Hai nơi cùng sửa một dòng thì phải phân xử'],
  numbers: [['Trong một vùng', '~1 ms'], ['Singapore tới Frankfurt', '~160 ms'], ['Chuyển sang dự phòng', '~1–5 phút']],
  say: 'Tôi chạy active-passive trước: vùng chính ghi, vùng phụ nhận bản sao bất đồng bộ. Mất vùng chính thì đổi DNS, chấp nhận mất vài giây dữ liệu cuối.',
  deep: [
    ['RTO và RPO là gì?', 'RTO: hỏng rồi bao lâu thì chạy lại. RPO: được phép mất bao nhiêu dữ liệu. Sao chép bất đồng bộ cho RPO vài giây, đồng bộ cho RPO 0 nhưng ghi chậm.'],
    ['Active-active, hai vùng cùng sửa một dòng thì sao?', 'Chia người dùng về một vùng nhà để tránh đụng. Không tránh được thì last-write-wins, CRDT, hoặc database như Spanner.'],
    ['Sao không ghi đồng bộ qua hai châu lục?', 'Mỗi lần ghi phải chờ tín hiệu đi về, khoảng 160 ms. Đơn thanh toán có thể chấp nhận, lượt thích thì không đáng.'],
  ],
  quiz: [
    { q: 'Mọi khách ở Việt Nam, app nội bộ, được phép dừng 1 giờ. Cần nhiều vùng không?', a: ['Không, một vùng là đủ', 'Cần active-active cho chắc', 'Cần ít nhất 3 vùng'], ok: 0, why: 'Một vùng có vài trung tâm dữ liệu tách nhau (zone), mất một cái vẫn chạy. Rẻ và đơn giản hơn nhiều.' },
    { q: 'Active-passive, sao chép bất đồng bộ trễ 5 giây. Vùng chính cháy. Mất gì?', a: ['Không mất gì, vì đã có bản sao', 'Tối đa khoảng 5 giây ghi cuối', 'Toàn bộ dữ liệu của ngày hôm đó'], ok: 1, why: 'Phần chưa kịp chép sang là mất. Đó chính là RPO.' },
    { q: 'Vì sao phải tập chuyển vùng định kỳ?', a: ['Để máy dự phòng đỡ rảnh, khỏi phí tiền thuê', 'Để dữ liệu hai vùng luôn giống hệt nhau', 'Vì đường dự phòng không tập thường hỏng lúc cần'], ok: 2, why: 'Cấu hình lệch, quyền thiếu, DNS cũ: chỉ lộ ra khi chuyển thật. Hãy tập trước.' },
  ],

  demo(k) {
    const { G, C } = k, X = [-3.6, 3.6], Y = .34, NAME = ['Singapore', 'Frankfurt'];
    const island = c => k.build(() => [[G.cyl(2.55, 2.75, .2, 40), '#ffe9b8', 0, .1, 0], [G.cyl(2.3, 2.42, .16, 40), c, 0, .26, 0]], 'isle' + c);
    const isles = ['#8fe0ad', '#a8d8f0'].map((c, i) => { const g = island(c); g.position.x = X[i]; return g; });
    const house = (x, z, c, s = 1) => { const g = k.build(() => [[G.box(.7, .55, .6, .04), '#fff6e6', 0, .28, 0], [G.cone(.6, .42, 4), c, 0, .75, 0, { ry: Math.PI / 4 }], [G.box(.16, .3, .03, .01), C.woodDark, .1, .15, .31], [G.box(.16, .16, .03, .01), '#ffe28a', -.16, .32, .31, { f: 'glow' }]], 'hut' + c); g.position.set(x, Y, z); g.scale.setScalar(s); return g; };
    house(-5.3, .1, C.red); house(-4.9, -1.2, C.orange, .85); house(5.3, .1, C.blue); house(5, -1.2, C.purple, .85);
    [[-2, .95], [-5.35, .95], [1.95, .9], [5.4, .95]].forEach(([x, z]) => k.tree(.75).position.set(x, Y, z));
    const dc = X.map((x, i) => { const s = i ? -1 : 1, a = k.server({ h: 1.7, w: .9 }), b = k.server({ h: 1.7, w: .9 }), d = k.database({ r: .52, n: 2 }); a.position.set(-.75, 0, -.55); b.position.set(.25, 0, -.55); d.position.set(s * 1.25, 0, .15); const g = k.group(a, b, d); g.position.set(x, Y, 0); return g; });
    const tag = dc.map((g, i) => k.explain(g, NAME[i], () => mode === 'one' && i ? 'chưa có máy ở đây, khách châu Âu phải gọi sang Singapore.' : ['vùng chính: máy chủ và database đầy đủ.', 'một bản đầy đủ khác, cách nửa vòng trái đất.'][i], { y: 2.35 }));
    const crowd = k.crowd(10); for (let i = 0; i < 10; i++) { const s = i / 5 | 0; crowd.set(i, X[s] - 1.24 + (i % 5) * .62, 1.55 - Math.abs(i % 5 - 2) * .1, Math.PI, .8, Y); }
    const lag = X.map((x, i) => k.label([x, .2, 2.55], '', {}));
    // Đường đi: khách → máy chủ gần, khách → máy chủ xa, đồng bộ
    const from = X.map(x => [x, .9, 1.4]), srv = X.map(x => [x - .2, 1.2, -.05]), near = X.map((x, i) => k.path([from[i], srv[i]], { lift: .3 })), far = X.map((x, i) => k.path([from[i], [0, 2.6, 1.2], srv[1 - i]], { tension: .5 }));
    const db = [[X[0] + 1.25, 1, .15], [X[1] - 1.25, 1, .15]], sync = k.path([db[0], [0, .35, .15], db[1]], { tension: .5 }), cable = k.pipe(sync, { color: C.navy, r: .06 });
    const col = [C.yellow, C.pink], sNear = near.map((p, i) => k.stream(p, { rate: 0, speed: 3, color: col[i], size: .11 })), sFar = far.map((p, i) => k.stream(p, { rate: 0, speed: 3.2, color: col[i], size: .11 })), sSync = k.stream(sync, { rate: 0, speed: 3, color: C.yellow, size: .12 });
    const cableL = k.explain(k.group(), 'Đồng bộ', 'chép dữ liệu qua cáp sang bên kia, luôn chậm hơn một nhịp.', { y: -.05, z: .75 });

    let mode = 'one', down = false;
    // to[i]: vùng đang phục vụ nhóm khách i, -1 là không ai
    const route = to => {
      const c = n => n < 0 ? ['Không vào được', 'hot'] : null; let ok = 0;
      to.forEach((t, i) => { sNear[i].rate = t === i ? 4 : 0; sFar[i].rate = t === 1 - i ? 4 : 0; if (t >= 0) ok++; const ms = t === i ? 'Trễ ~20 ms' : 'Trễ ~180 ms'; const [txt, tone] = c(t) || [ms, t === i ? 'good' : 'yel']; lag[i].text(txt).cls(tone); k.stat(i ? 'eu' : 'as', t < 0 ? 'mất kết nối' : t === i ? '~20 ms' : '~180 ms', t < 0 ? 'bad' : t === i ? 'good' : 'warn'); for (let j = 0; j < 5; j++) crowd.color(i * 5 + j, t < 0 ? C.red : [C.yellow, C.orange, C.sky, C.pink, C.purple][j]); });
      k.stat('ok', ok * 50 + '%', ok === 2 ? 'good' : 'bad');
    };
    const reset = () => {
      down = false; k.state(dc[0], null); k.state(dc[1], mode === 'one' ? 'ghost' : null); tag[0].text(mode === 'one' ? 'Singapore' : mode === 'pas' ? 'Singapore, chính' : 'Singapore').cls(''); tag[1].text(mode === 'one' ? 'Chưa có máy' : mode === 'pas' ? 'Frankfurt, dự phòng' : 'Frankfurt').cls(mode === 'one' ? 'off' : '');
      cable.visible = mode !== 'one'; cableL.show(mode !== 'one'); sSync.rate = mode === 'one' ? 0 : 2.5; route(mode === 'act' ? [0, 1] : [0, 0]);
    };
    const boom = () => { down = true; k.state(dc[0], 'dead'); tag[0].text('Mất điện!').cls('hot'); sSync.rate = 0; k.puff([X[0], 2, 0], { n: 26, color: [C.orange, C.red, '#7d7a74'] }); k.shake(isles[0], 600, .06); };
    const rescue = async () => {
      if (mode === 'one') { route([-1, -1]); k.note('Chỉ có một vùng. Nó tắt là cả thế giới không vào được.', 'bad'); return; }
      if (mode === 'pas') { route([-1, -1]); k.note('Vùng chính tắt. Đang đưa Frankfurt lên thay, chờ DNS đổi hướng…', 'bad'); tag[1].text('Đang lên thay…').cls('yel'); await k.wait(2600); tag[1].text('Frankfurt, chính').cls('good'); route([1, 1]); k.note('Sống lại sau ~1–5 phút. Khách châu Á chậm hơn, nhưng vẫn mua được.', 'good'); return; }
      route([-1, 1]); k.note('Khách châu Âu không hề hay biết. Khách châu Á đang được chuyển hướng.'); await k.wait(1200); route([1, 1]); k.note('Khoảng một phút là xong: Frankfurt vốn đang chạy, chỉ chờ DNS đổi hướng. Nhớ chừa sức gánh cả hai.', 'good');
    };
    const kill = () => k.run(async () => { if (down) { reset(); k.note('Có điện lại. Dữ liệu được chép bù rồi mọi thứ về như cũ.'); return; } reset(); boom(); await k.wait(600); await rescue(); });
    const write = () => k.run(async () => {
      reset(); sSync.rate = 0; k.note('Khách vừa đặt đơn #99 ở Singapore. Đơn đang chép qua cáp…'); await k.send(near[0], { color: '#ffffff', size: .22, speed: 3 }); k.puff([db[0][0], 1.6, .15], { n: 10, color: C.mint });
      if (mode === 'one') { await k.wait(500); boom(); route([-1, -1]); k.note('Cúp điện. Đơn #99 chỉ nằm ở một nơi, ổ đĩa hỏng là mất luôn.', 'bad'); return; }
      k.send(sync, { color: C.orange, size: .24, speed: 2 }); await k.wait(1100); boom(); route(mode === 'act' ? [-1, 1] : [-1, -1]); k.pk.a = k.pk.a.filter(p => p.path !== sync); k.puff([-.6, .6, .15], { n: 16, color: [C.orange, C.red] }); await k.wait(1300);
      k.note('Đơn #99 rơi giữa đường: khách thấy “đã đặt”, Frankfurt thì không biết. Đó là RPO.', 'bad'); await k.wait(2600); await rescue();
    });
    reset();

    return {
      fit: { center: [0, 1.1, .1], box: [12.2, 3, 4.8], az: .1, pol: 1, tall: { box: [12, 3.2, 4.8], az: 0, pol: .92 } },
      stats: [['as', 'Khách châu Á'], ['eu', 'Khách châu Âu'], ['ok', 'Còn phục vụ']],
      controls: [
        { type: 'seg', id: 'mode', options: [['one', '1 vùng'], ['pas', 'Dự phòng'], ['act', 'Cùng chạy']], value: 'one' },
        { type: 'btn', id: 'kill', label: 'Cúp Singapore', main: true },
        { type: 'btn', id: 'write', label: 'Đặt đơn rồi cúp' },
      ],
      hello: 'Khách châu Âu đang chờ lâu. Bấm “Cúp Singapore” xem còn gì hoạt động.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ one: 'Mọi thứ ở Singapore. Khách châu Âu gọi xa nên chậm.', pas: 'Active-passive: Frankfurt chép dữ liệu, ngồi chờ, chưa phục vụ ai.', act: 'Active-active: ai ở gần đâu thì vào đó.' }[v]); } if (id === 'kill') kill(); if (id === 'write') write(); },
    };
  },
};
