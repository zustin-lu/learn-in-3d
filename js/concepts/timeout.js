export default {
  real: 'Quầy điện thoại',
  map: [['Người đang giữ máy chờ', 'Thread, connection bị giữ'], ['Đồng hồ đếm giờ trên máy', 'Timeout'], ['Hàng người đứng sau', 'Request dồn lại'], ['Cúp máy, trả lời khác', 'Lỗi nhanh hoặc fallback']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bé gọi điện mà không ai nghe. Cứ ôm máy thì người xếp hàng sau không gọi được. Nên đếm tới mười, không ai nghe thì cúp.',
  kid: ['Lỡ người ta sắp nghe máy mà mình cúp mất thì sao ạ?',
    ['Có thể vậy. Nên xem thường ngày bao lâu họ nghe, rồi chờ dư một chút.', '“Bà ngoại đi chậm, phải chờ lâu hơn!”'],
    ['Nên đặt timeout dựa theo p99 latency bình thường, cộng thêm một khoảng dư.', '“Pê chín chín là số nhà ạ?” Đúng cách tính, nhưng Na không hiểu số ở đâu ra. Nói “thường ngày họ nghe trong bao lâu”.'],
    ['Không bao giờ có chuyện đó, hễ quá giờ thì chắc chắn bên kia đã hỏng rồi.', '“Lỡ bà đang trong nhà tắm thì sao ạ?” Đúng, có thể họ chỉ chậm. Im lặng không nói lên điều gì.']],
  gaps: [
    ['Cúp máy rồi thì nói gì với khách đang chờ?', 'Nói thật là đang bận, hoặc đưa tạm thông tin cũ. Đừng bắt họ chờ trong im lặng.', 'Chọn “Có timeout”, bấm “Kho bị treo”.'],
    ['Cúp rồi thì có chắc bên kia chưa làm việc mình nhờ không?', 'Không chắc. Họ có thể làm xong rồi mà mình chưa kịp nghe. Nhờ lại phải coi chừng thành làm hai lần.'],
    ['Chờ mãi thì hại gì ạ?', 'Ai cũng ôm máy chờ thì không còn ai tiếp khách mới, cả tiệm đứng hình.', 'Chọn “Chờ mãi”, bấm “Kho bị treo”.'],
  ],
  when: ['Mọi lời gọi qua mạng: API, database, Redis', 'Gọi bên thứ ba mà mình không kiểm soát', 'Chuỗi nhiều service gọi nhau'],
  cost: ['Ngắn quá thì cắt nhầm việc sắp xong', 'Dài quá thì kẹt vẫn lan ra', 'Đã cúp nhưng bên kia có thể vẫn làm xong'],
  numbers: [['Kết nối (connect)', '~1 giây'], ['Chờ API nội bộ (p99: 99% lượt nhanh hơn mức này)', '~p99 × 2'], ['Mặc định nhiều thư viện', 'vô hạn']],
  say: 'Mọi lời gọi ra ngoài đều phải có timeout, đặt khoảng gấp đôi p99 của service đó. Không có timeout thì một service chậm sẽ giữ hết thread và kéo sập luôn service của tôi.',
  deep: [
    ['Chọn số giây thế nào?', 'Nhìn p99 lúc bình thường rồi nhân khoảng 2. Lời gọi trong phải ngắn hơn lời gọi ngoài, để ngoài còn kịp trả lời.'],
    ['Connect timeout khác read timeout?', 'Connect là chờ bắt được máy, nên ngắn, khoảng 1 giây. Read là chờ bên kia nói, dài tùy việc nặng hay nhẹ.'],
    ['Deadline propagation là gì?', 'Truyền kèm hạn chót còn lại qua từng service. Khách đã bỏ đi thì các service sau dừng luôn, khỏi làm việc thừa.'],
  ],
  quiz: [
    { q: 'Service Kho chậm từ 50 ms lên 30 giây, bạn không đặt timeout. Điều gì xảy ra trước?', a: ['Hết chỗ nhận request mới', 'Database tự khởi động lại', 'Load balancer thêm máy mới'], ok: 0, why: 'Mỗi request giữ một chỗ (một thread) suốt 30 giây. Hết chỗ thì cả trang không liên quan tới Kho cũng treo.' },
    { q: 'Khách chờ gateway tối đa 3 giây. Gateway gọi service A nên đặt hạn bao nhiêu?', a: ['Khoảng 10 giây cho chắc', 'Khoảng 2 giây', 'Không cần đặt hạn'], ok: 1, why: 'Bên trong phải ngắn hơn bên ngoài thì mới còn thời gian trả fallback cho khách.' },
    { q: 'Lệnh trừ tiền bị timeout. Kết luận nào đúng?', a: ['Chắc chắn chưa trừ tiền', 'Chắc chắn đã trừ tiền', 'Chưa biết đã trừ hay chưa'], ok: 2, why: 'Timeout chỉ nói mình thôi chờ. Bên kia có thể đã làm xong, nên cần idempotency key khi gửi lại.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, BX = [-2.6, -.4, 1.8], BZ = -1;
    k.platform(12, 5, '#ffe9d6', Y);
    // Ba bốt điện thoại = ba thread
    const booths = BX.map((x, i) => {
      const b = k.build([[G.box(1.3, .12, 1.2, .04), C.red, 0, .06, 0], [G.box(1.3, 2.3, .1, .04), C.red, 0, 1.2, -.55], [G.box(.1, 2.3, .1, .03), C.red, -.6, 1.2, .5], [G.box(.1, 2.3, .1, .03), C.red, .6, 1.2, .5], [G.box(1.42, .34, 1.32, .08), C.red, 0, 2.48, 0], [G.box(1, .2, .03, .02), '#ffffff', 0, 2.48, .67],
        [G.box(.05, 1.9, .95, .01), C.sky, -.61, 1.2, -.02, { f: 'glass' }], [G.box(.05, 1.9, .95, .01), C.sky, .61, 1.2, -.02, { f: 'glass' }], [G.box(.42, .56, .16, .04), C.dark, .2, 1.3, -.44], [G.box(.12, .44, .12, .05), C.yellow, -.14, 1.3, -.4], [G.box(.24, .14, .02, .01), C.mint, .22, 1.44, -.35, { f: 'glow' }]], 'booth-to');
      b.position.set(x, Y, BZ);
      return { b, who: -1, t: 0, l: k.explain(b, 'Rảnh', 'một thread. Đang giữ máy thì không phục vụ ai khác.', { y: 3.05 }) };
    });
    // Kho ở đầu dây bên kia
    const kho = k.build([[G.box(2.3, 1.5, 1.8, .06), C.white, 0, .75, 0], [G.box(2.5, .16, 2, .05), C.orange, 0, 1.56, 0], [G.box(1.5, 1.05, .06, .02), C.steel, 0, .58, .9], [G.box(1.4, .05, .03, .01), C.gray, 0, .35, .94], [G.box(1.4, .05, .03, .01), C.gray, 0, .6, .94], [G.box(1.4, .05, .03, .01), C.gray, 0, .85, .94], [G.box(.5, .5, .5, .04), C.wood, -.8, .25, 1.35], [G.box(.4, .4, .4, .04), C.wood, -.25, .2, 1.4]]);
    kho.position.set(4.6, Y, -.9);
    const lines = BX.map(x => k.path([[x, 2.75, BZ], [4.6, 1.8, -.9]], { lift: 1 })); lines.forEach(l => k.pipe(l, { r: .022, color: C.dark }));
    const khoL = k.explain(kho, 'Kho', () => hung ? 'đang treo: nhấc máy rồi im lặng, không báo lỗi.' : 'service khác, trả lời sau khoảng 0,7 giây.', { y: 1.95 });

    const N = 16, ppl = k.crowd(N), P = Array.from({ length: N }, () => ({ st: 0, x: 0, z: 0, w: 0, h: 0 })), cl = [C.yellow, C.pink, C.sky, C.mint, C.white];
    const slot = i => i < 9 ? [2.4 - i * .8, 1] : [-4 + (i - 9) * .8, 1.75];
    let mode = 'no', hung = false, limit = 2, q = [], next = .2, ok = 0, fb = 0, worst = 0, tone = 0;
    const stats = () => { k.stat('q', q.length, q.length > 5 ? 'bad' : ''); k.stat('ok', ok + fb, ''); k.stat('w', worst.toFixed(0) + ' giây', worst > 6 ? 'bad' : 'good'); };
    const reset = () => { q = []; ok = fb = worst = 0; tone = 0; P.forEach((p, i) => { p.st = 0; ppl.hide(i); }); booths.forEach(b => { b.who = -1; b.l.text('Rảnh').cls(''); k.state(b.b, null); }); stats(); };
    const setHung = h => { hung = h; tone = 0; k.state(kho, h ? 'dead' : null); khoL.text(h ? 'Kho bị treo' : 'Kho').cls(h ? 'hot' : ''); if (h) k.puff([4.6, 2.1, -.9], { n: 14, color: [C.steel, '#66756f'], g: -.5, up: .8, size: .16, life: 1.4, grow: true }); };
    reset(); let said = 0;
    const add = () => { const i = P.findIndex(p => !p.st); if (i < 0) return; const p = P[i]; p.st = 1; p.x = -6; p.z = 1.6; p.w = 0; p.h = 0; ppl.color(i, cl[i % 5]); q.push(i); };
    const leave = (i, good) => { const p = P[i]; p.st = 3; ppl.color(i, good ? C.mint : C.orange); };

    return {
      fit: { center: [0, 1.5, 0], box: [11.8, 3.4, 4.4], az: .18, pol: 1.08, tall: { center: [0, 1.7, 0], box: [11.6, 3.8, 3.6], az: .1, pol: 1.02 } },
      stats: [['q', 'Đang xếp hàng'], ['ok', 'Đã trả lời'], ['w', 'Chờ lâu nhất']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Chờ mãi'], ['to', 'Có timeout']], value: 'no' },
        { type: 'btn', id: 'hang', label: 'Kho bị treo', main: true },
        { type: 'btn', id: 'fix', label: 'Kho khỏe lại' },
        { type: 'range', id: 'limit', label: 'Hạn chờ', min: 1, max: 8, value: 2, format: v => v + ' giây' },
      ],
      hello: 'Mọi thứ đang chạy tốt. Bấm “Kho bị treo” và nhìn hàng người.',
      on(id, v) {
        if (id === 'mode') { mode = v; said = 0; reset(); k.note(v === 'to' ? `Quá ${limit} giây không nghe gì thì cúp, trả lời khách: “thử lại sau nhé”.` : 'Không đặt hạn: giữ máy tới khi bên kia trả lời.'); }
        if (id === 'hang') { said = 0; reset(); setHung(true); k.note('Kho nhấc máy rồi im lặng…'); }
        if (id === 'fix') { setHung(false); k.note('Kho trả lời lại bình thường, hàng người vơi dần.', 'good'); }
        if (id === 'limit') { limit = v; k.note(mode === 'to' ? (v > 2 ? `Chờ tới ${v} giây: 3 máy không kịp, hàng vẫn dài ra.` : `Chờ tối đa ${v} giây rồi cúp.`) : 'Bật “Có timeout” để dùng hạn chờ này.', mode === 'to' && v > 2 ? 'bad' : ''); }
      },
      tick(dt, t) {
        next -= dt; if (next <= 0) { add(); next = 1; }
        for (const [b, B] of booths.entries()) {
          if (B.who < 0) { if (q.length && P[q[0]].x > -4.6) { B.who = q.shift(); B.t = 0; P[B.who].st = 2; P[B.who].b = b; } continue; }
          const p = P[B.who], there = Math.abs(p.x - BX[b]) + Math.abs(p.z - BZ) < .25;
          if (!there) continue;
          if (!B.t) k.pk.add({ path: lines[b], t: 0, v: 1.3, size: .13, color: C.yellow });
          B.t += dt;
          const dead = hung || p.h; if (hung) p.h = 1;
          if (!dead && B.t > .75 || p.h && !hung) { ok++; leave(B.who, true); k.pk.add({ path: lines[b], t: 0, v: 1.6, size: .13, color: C.mint, rev: true }); B.who = -1; B.t = 0; B.l.text('Rảnh').cls(''); k.state(B.b, null); stats(); continue; }
          if (hung) {
            worst = Math.max(worst, B.t); B.l.text(B.t.toFixed(0) + ' giây').cls(B.t > 2.5 ? 'hot' : 'yel');
            if (mode === 'to' && B.t >= limit) { fb++; leave(B.who, false); k.puff([BX[b], 1.6, BZ + .4], { color: C.orange, n: 6 }); B.who = -1; B.t = 0; B.l.text('Rảnh').cls(''); if (said < 1) { said = 1; k.note('Hết hạn thì cúp máy. Khách nhận “thử lại sau”, máy lại trống.', 'good'); } } else if (B.t > 2.5 && mode === 'no' && !B.hot) { k.state(B.b, 'hot'); }
          } else B.l.text('Bận').cls('good');
        }
        if (hung && mode === 'no' && said < 2 && q.length > 5) { said = 2; k.note('Cả 3 máy bị giữ. Khách hỏi việc khác cũng không gọi được.', 'bad'); }
        for (let i = 0; i < N; i++) {
          const p = P[i]; if (!p.st) continue; let tx, tz;
          if (p.st === 1) { const s = slot(q.indexOf(i)); tx = s[0]; tz = s[1]; p.w += dt; } else if (p.st === 2) { tx = BX[p.b]; tz = BZ; if (Math.abs(p.x - tx) > .3) tz = .35; } else { tz = 2.15; tx = p.z > 1.8 ? 7 : p.x; if (p.x > 5.8) { p.st = 0; ppl.hide(i); continue; } }
          const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz), s = Math.min(d, dt * 4.2); if (d > .01) { p.x += dx / d * s; p.z += dz / d * s; }
          const mv = d > .06; ppl.set(i, p.x, p.z, mv ? Math.atan2(dx, dz) : Math.PI, 1, Y + (mv ? Math.abs(Math.sin(t * 9 + i)) * .06 : 0) + (p.st === 2 && !mv ? .1 : 0));
        }
        if ((tone += dt) > .3) { tone = 0; stats(); k.stage.shadowFrames = 1; }
      },
    };
  },
};
