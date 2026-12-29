export default {
  real: 'Cổng công viên',
  map: [['Ống thẻ ở cổng', 'Token bucket'], ['Máy rót thẻ đều đều', 'Refill rate (lượt/giây)'], ['Ống chứa được mấy thẻ', 'Burst: số lượt dồn cho phép'], ['Hết thẻ, mời quay lại sau', 'HTTP 429 + Retry-After']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Vào chơi phải có thẻ. Cái ống cứ mỗi giây rót ra vài thẻ, ai lấy hết thì đứng chờ thẻ mới. Nhờ vậy một bạn không chiếm hết cầu trượt.',
  kid: ['Bé ngoan mà sao cũng bị đếm thẻ ạ?',
    ['Vì cổng không biết ai ngoan. Đếm đều thì không ai chiếm hết chỗ của ai.', '“Công bằng! Ai cũng được chơi.”'],
    ['Vì mỗi client có một quota token riêng, vượt là bị từ chối request ngay.', '“Cô-ta là cô nào ạ?” Đúng, nhưng Na chưa hiểu vì sao phải đếm. Nói về cầu trượt đi.'],
    ['Vì bé ngoan thì càng phải chờ lâu hơn, để nhường chỗ cho mấy bạn hư.', '“Sao kỳ vậy ạ?” Không phải nhường. Ai cũng được đếm như nhau.']],
  gaps: [
    ['Hết thẻ thì bị đuổi luôn ạ?', 'Không. Cổng chỉ bảo chờ mấy giây rồi quay lại.', 'Chọn “Có thẻ”, bấm “Dồn 20 lượt”.'],
    ['Sao ống chứa được nhiều thẻ một lúc?', 'Để ai lâu lâu mới tới thì được đi liền vài lượt, khỏi chờ từng thẻ.', 'Kéo “Cỡ ống” rồi bấm “Dồn 20 lượt”.'],
    ['Có mười cái cổng, mỗi cổng đếm riêng thì sao?', 'Một người đi vòng mười cổng là được gấp mười. Phải đếm chung một sổ.'],
  ],
  when: ['API công khai, chặn spam và bot', 'Đăng nhập, gửi OTP: chống dò mật khẩu', 'Chia công bằng, không để một khách chiếm hết'],
  cost: ['Đặt thấp quá thì chặn nhầm khách thật', 'Nhiều máy phải đếm chung, thường ở Redis', 'Redis chậm hoặc chết thì phải chọn cho qua hay chặn'],
  numbers: [['Mã trả về khi quá lượt', '429'], ['Ví dụ hạn mức một user', '~10 lượt/giây'], ['Thêm trễ khi đếm ở Redis', '~1 ms']],
  say: 'Tôi đặt rate limit ở gateway theo user hoặc API key, dùng token bucket trong Redis: cho phép dồn một ít, còn trung bình thì giữ đều. Quá thì trả 429 kèm Retry-After.',
  deep: [
    ['Token bucket khác sliding window thế nào?', 'Token bucket cho dồn tới cỡ xô rồi về nhịp đều, chỉ lưu 2 số. Sliding window log đếm chính xác nhưng tốn bộ nhớ, bản counter nhẹ hơn và gần đúng.'],
    ['Fixed window có lỗ hổng gì?', 'Khách gọi hết lượt cuối phút này rồi gọi tiếp đầu phút sau, thành gấp đôi hạn mức trong vài giây.'],
    ['20 máy chủ thì đếm sao cho đúng?', 'Đếm ở Redis bằng Lua script để đọc và trừ là một bước. Cần nhanh hơn thì chia hạn mức cho từng máy và chấp nhận lệch chút.'],
  ],
  quiz: [
    { q: 'Khách được dồn tối đa 10 lượt, mỗi giây hồi 2, đang đủ 10. Gọi 15 lượt cùng lúc thì sao?', a: ['Cho qua 2, chặn 13', 'Cho qua 10, chặn 5', 'Cho qua cả 15 lượt'], ok: 1, why: 'Đang đủ 10 nên 10 lượt qua ngay. 5 lượt còn lại nhận 429 vì chưa kịp hồi thêm.' },
    { q: 'Mười máy chủ, mỗi máy tự đếm trong RAM với hạn 100 lượt/phút. Vấn đề?', a: ['Một khách có thể gọi tới 1.000 lượt', 'Khách nào cũng chỉ được 10 lượt', 'Các máy sẽ báo lỗi trùng bộ đếm'], ok: 0, why: 'Load balancer rải lượt ra 10 máy, mỗi máy cho 100. Cần bộ đếm chung.' },
    { q: 'API gửi OTP nên giới hạn theo gì?', a: ['Chỉ tổng lượt của toàn hệ thống', 'Chỉ theo giờ trong ngày', 'Theo số điện thoại và theo IP'], ok: 2, why: 'Theo số để không ai bị dội tin, theo IP để một máy không quét nhiều số.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, GX = -.4, MAX = 12;
    k.platform(12.4, 4.8, '#fff0cc', Y);
    // Cổng xoay
    const gate = k.build([[G.box(.5, 1.05, .5, .1), C.blue, 0, .53, -.75], [G.box(.5, 1.05, .5, .1), C.blue, 0, .53, .85], [G.box(.24, 2.3, .24, .05), C.white, 0, 1.15, -.98], [G.box(.24, 2.3, .24, .05), C.white, 0, 1.15, 1.08], [G.box(.5, .56, 2.5, .08), C.blue, 0, 2.45, .05], [G.sph(.05, 8), C.mint, .2, 1.1, .85, { f: 'glow' }]]);
    gate.position.set(GX, Y, 0);
    const spin = k.build([[G.cyl(.07, .07, .9, 12), C.steel, 0, 0, 0, { f: 'metal' }], [G.box(.07, .07, .62, .02), C.gray, 0, .1, .3, { f: 'metal' }], [G.box(.07, .07, .62, .02), C.gray, .27, .1, -.16, { ry: 2.09, f: 'metal' }], [G.box(.07, .07, .62, .02), C.gray, -.27, .1, -.16, { ry: -2.09, f: 'metal' }]]); spin.position.set(GX, Y + .6, -.3);
    // Ống thẻ và máy rót
    const TX = -2.5, TZ = -1.35, TY = Y + 1.3, DY = .13, tokens = k.many(G.cyl(.4, .4, .11), MAX, { color: C.yellow });
    k.build([[G.cyl(.6, .72, 1.24), C.blue, TX, Y + .62, TZ], [G.cyl(.62, .62, .1), C.white, TX, Y + 1.24, TZ], [G.box(.14, 3.5, .14, .04), C.steel, TX - .75, Y + 1.75, TZ - .3, { f: 'metal' }], [G.box(1.1, .3, .5, .08), C.red, TX - .3, Y + 3.45, TZ - .15], [G.cyl(.2, .13, .3), C.steel, TX, Y + 3.2, TZ, { f: 'metal' }]]);
    const tube = k.mesh(G.cyl(.5, .5, 1), '#ffffff', { opacity: .3, rough: .05 }), rim = k.build([[G.torus(.5, .045), C.red, 0, 0, 0, { rx: Math.PI / 2 }]]); tube.position.set(TX, 0, TZ);
    const drop = k.build([[G.cyl(.4, .4, .11), C.yellow, 0, 0, 0]]); drop.visible = false;
    // Máy chủ bên trong
    const srv = k.server({ h: 1.9, w: 1.2 }); srv.position.set(4.7, Y, -.5); srv.rotation.y = -.35;
    k.tree(1.1).position.set(2.4, Y, -1.8); k.tree(.8).position.set(5.6, Y, 1.7); k.tree(.9).position.set(-5.5, Y, -1.8);

    let mode = 'off', rate = 2, size = 5, tok = 5, ok = 0, no = 0, burst = 0, next = .4, load = 0, hot = false, flash = 0, free = 0, dirty = true, showT = -1;
    const N = 34, ppl = k.crowd(N), P = Array.from({ length: N }, () => ({ st: 0, x: 0, z: 0 })), colors = [C.yellow, C.pink, C.sky, C.orange, C.white];
    const no429 = k.label([GX, 3.35, .4], '429', { tone: 'hot' }).show(false);
    const tl = k.explain(rim, 'Ống thẻ', () => mode === 'off' ? 'chưa dùng, ai vào cũng được.' : `chứa tối đa ${size} thẻ, mỗi giây rót thêm ${rate} thẻ.`, { y: .5 });
    k.explain(srv, 'Máy chủ', 'chịu được khoảng 5 lượt mỗi giây.', { y: 2.2 });
    k.tap(gate, () => k.note('Cổng: mỗi lượt vào phải lấy một thẻ. Hết thẻ thì trả 429.'));
    const drawTok = () => { const n = mode === 'on' ? Math.floor(tok) : 0; if (n === showT) return; showT = n; for (let i = 0; i < MAX; i++) tokens.set(i, TX, TY + .08 + i * DY, TZ, i < n ? 1 : 0); k.stat('tok', mode === 'on' ? n : '∞', mode === 'on' && n < 1 ? 'bad' : ''); k.stage.shadowFrames = 1; };
    const layout = () => { const h = size * DY + .1; tube.scale.y = h; tube.position.y = TY + h / 2; rim.position.set(TX, TY + h, TZ); tok = Math.min(tok, size); showT = -1; drawTok(); };
    const stats = () => { k.stat('ok', ok, 'good'); k.stat('no', no, no ? 'bad' : ''); };
    const spawn = () => { const i = P.findIndex(p => !p.st); if (i < 0) return; const p = P[i]; p.st = 1; p.x = -6; p.z = .05 + (Math.random() - .5) * .3; ppl.color(i, colors[(ok + no + i) % 5]); };
    const reset = () => { ok = no = burst = 0; tok = size; load = 0; hot = false; P.forEach((p, i) => { p.st = 0; ppl.hide(i); }); k.state(srv, null); no429.show(false); drop.visible = false; stats(); drawTok(); };
    const setMode = m => { mode = m; tube.visible = m === 'on'; k.state(rim, m === 'on' ? null : 'ghost'); tl.text(m === 'on' ? 'Ống thẻ' : 'Chưa phát thẻ'); showT = -1; k.run(async () => reset()); };
    layout(); setMode('off');

    return {
      fit: { center: [-.2, 1.5, 0], box: [11.6, 3.7, 4.2], az: .2, pol: 1.08, tall: { box: [11, 3.6, 3.4], az: .12, pol: 1.02 } },
      stats: [['tok', 'Thẻ còn'], ['ok', 'Cho vào'], ['no', 'Chặn (429)']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Thả cửa'], ['on', 'Có thẻ']], value: 'off' },
        { type: 'btn', id: 'burst', label: 'Dồn 20 lượt', main: true },
        { type: 'range', id: 'rate', label: 'Rót mỗi giây', min: 1, max: 6, value: 2 },
        { type: 'range', id: 'size', label: 'Cỡ ống', min: 2, max: MAX, value: 5 },
      ],
      hello: 'Bấm “Dồn 20 lượt” khi chưa có giới hạn.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'on' ? 'Giờ mỗi lượt tốn một thẻ. Dồn 20 lượt lần nữa xem.' : 'Không ai cản nữa. Dồn 20 lượt thử xem.'); }
        if (id === 'burst') { burst = Math.min(20, burst + 20); next = 0; k.note(mode === 'off' ? '20 lượt ùa vào cùng lúc, không ai cản.' : '20 lượt ùa tới. Có thẻ thì vào, hết thẻ thì quay về.'); }
        if (id === 'rate') { rate = v; k.note(`Trung bình lâu dài: tối đa ${v} lượt mỗi giây.`); }
        if (id === 'size') { size = v; layout(); k.note(`Lúc vắng để dành được ${v} thẻ, nên cho dồn tối đa ${v} lượt.`); }
      },
      tick(dt, t) {
        if (mode === 'on') { tok = Math.min(size, tok + dt * rate); drawTok(); }
        next -= dt; if (next <= 0) { spawn(); if (burst > 0) { burst--; next = .13; dirty = true; } else next = 1.5; }
        load *= Math.exp(-dt * .9);
        for (let i = 0; i < N; i++) {
          const p = P[i]; if (!p.st) continue;
          const bob = Math.abs(Math.sin(t * 9 + i)) * .06; let ry = Math.PI / 2;
          if (p.st === 1) {
            p.x += dt * 3.4;
            if (p.x >= GX - .55) {
              if (mode === 'off' || tok >= 1) {
                p.st = 2; ok++; load++; free = .3;
                if (mode === 'on') { tok -= 1; drawTok(); drop.visible = true; drop.position.set(TX, TY, TZ); flash = .35; }
              } else { p.st = 3; no++; ppl.color(i, C.red); no429.show(true); free = 0; p.t = .9; }
              stats();
            }
          } else if (p.st === 2) { p.x += dt * 3.4; if (p.x > GX + 1) p.z += (-.1 - p.z) * dt * 2; if (p.x > 3.9) { p.st = 0; ppl.hide(i); continue; } } else { p.z += (1.75 - p.z) * dt * 4; if (p.z > 1.2) p.x -= dt * 3.4; ry = p.z > 1.2 ? -Math.PI / 2 : 0; p.t -= dt; if (p.t <= 0 && p.t > -1) { no429.show(false); p.t = -2; } if (p.x < -5.8) { p.st = 0; ppl.hide(i); continue; } }
          ppl.set(i, p.x, p.z, ry, 1, Y + bob);
        }
        if (free > 0) { free -= dt; spin.rotation.y += dt * 9; }
        if (flash > 0) { flash -= dt; const q = 1 - flash / .35; drop.position.set(TX + (GX - TX) * q, TY + .2 + Math.sin(q * 3.14) * .8 + q * .4, TZ + (-.4 - TZ) * q); drop.rotation.x = q * 6; if (flash <= 0) drop.visible = false; }
        const h = load > 7; if (h !== hot) { hot = h; k.state(srv, h ? 'hot' : null); if (h) k.note('Máy chủ ngộp: mọi khách đều chậm, kể cả khách tử tế.', 'bad'); }
        if (hot) { srv.position.x = 4.7 + Math.sin(t * 60) * .035; if (Math.random() < dt * 8) k.puff([4.7, 2.3, -.5], { n: 1, color: C.steel, g: -.6, up: .6, spread: .3, size: .18, life: 1.2, grow: true }); }
        if (dirty && burst === 0 && !P.some(p => p.st === 1 && p.x > -5)) { dirty = false; if (mode === 'on') k.note(`Vào ${ok}, chặn ${no}. Máy chủ vẫn thong thả.`, 'good'); }
      },
    };
  },
};
