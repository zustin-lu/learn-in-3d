// Quán gọi món: thu ngân kẹp phiếu lên băng chuyền, bếp làm dần. Không có băng chuyền thì khách đứng chờ bếp.
export default {
  real: 'Phiếu trong bếp',
  map: [['Thu ngân kẹp phiếu', 'Producer'], ['Băng chuyền phiếu', 'Message queue'], ['Đầu bếp', 'Consumer (worker)'], ['Khay phiếu hỏng', 'Dead letter queue']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Cô thu ngân không đứng chờ bếp nấu xong. Cô kẹp phiếu lên dây rồi tiếp khách sau. Bếp cứ gỡ từng phiếu mà nấu, đông mấy cũng không rối.',
  kid: ['Vậy món ra có nhanh hơn không ạ?',
    ['Món vẫn nấu lâu như cũ, nhưng khách được nhận đơn ngay, khỏi đứng chờ.', '“À, được đi chơi trong lúc chờ!”'],
    ['Không, nhưng producer decouple với consumer nên response trả về sớm hơn.', '“Đi-cúp-bồ là gì ạ?” Đúng, mà Na không biết khách được lợi gì. Nói từ phía người khách đi.'],
    ['Có, treo phiếu lên dây là đầu bếp tự nhiên nấu nhanh lên gấp mười lần.', '“Sợi dây có phép thuật ạ?” Không. Bếp nấu như cũ, chỉ có khách là khỏi đứng chờ.']],
  gaps: [
    ['Phiếu treo dài quá thì sao?', 'Khách cuối phải chờ lâu. Phải thêm đầu bếp, hoặc tạm ngưng nhận đơn.', 'Bấm “8 khách” rồi “Thêm đầu bếp”.'],
    ['Phiếu viết sai, nấu mãi không được thì sao?', 'Thử vài lần rồi để sang khay riêng cho người xem lại, đừng để nó chặn cả dây.', 'Bấm “Phiếu lỗi”.'],
    ['Đầu bếp đang nấu thì ngất, phiếu đó mất luôn ạ?', 'Không. Nấu xong mới được bỏ phiếu. Chưa xong thì người khác lấy làm lại.'],
  ],
  when: ['Việc nặng khách không cần chờ: gửi mail, xử lý ảnh', 'Tải đến dồn dập, cần một chỗ hứng lại', 'Muốn một bên tắt thì bên kia vẫn chạy'],
  cost: ['Kết quả đến sau, giao diện phải biết “đang xử lý”', 'Tin có thể tới hai lần, worker phải idempotent', 'Thêm một hệ thống để theo dõi độ dài hàng'],
  numbers: [['Trả lời khách sau khi xếp hàng', '~10 ms'], ['Thử lại trước khi bỏ', '3–5 lần']],
  say: 'Đặt hàng xong tôi chỉ ghi đơn rồi đẩy một message vào hàng đợi, trả lời khách ngay. Worker gửi mail và xuất hóa đơn sau, hàng dài thì thêm worker, message lỗi nhiều lần thì vào dead letter queue.',
  deep: [
    ['Hàng cứ dài mãi thì sao?', 'Hàng chỉ hứng được đợt tăng ngắn. Dài mãi nghĩa là làm không kịp: thêm worker, hoặc chặn bớt ở cửa vào (backpressure).'],
    ['Worker chết giữa chừng? Có exactly-once không?', 'Chỉ ack sau khi làm xong, chưa ack thì hàng đợi giao lại nên không mất việc. Tin có thể tới hai lần (at-least-once). Worker idempotent thì kết quả như làm đúng một lần.'],
    ['Có giữ được thứ tự không?', 'Nhiều worker thì không chắc. Cần thứ tự thì chia theo khóa, ví dụ cùng mã đơn luôn vào một partition.'],
  ],
  quiz: [
    { q: 'Khách tải video lên, chuyển định dạng mất 5 phút. Nên trả lời khách thế nào?', a: ['Giữ kết nối mở tới khi chuyển xong', 'Báo “đang xử lý” ngay, đẩy việc vào hàng đợi', 'Bắt khách tự chuyển trước khi tải'], ok: 1, why: 'Việc dài thì nhận trước, làm sau. Khi xong thì báo lại cho khách.' },
    { q: 'Một message làm worker lỗi, cứ quay lại hàng mãi. Giải pháp?', a: ['Xóa cả hàng đợi rồi cho mọi việc chạy lại từ đầu', 'Tăng số worker lên thật nhiều để xử lý cho kịp', 'Sau vài lần thử thì chuyển vào dead letter queue'], ok: 2, why: 'Message hỏng được cất riêng để xem sau, không chặn các việc khác.' },
    { q: 'Việc nào KHÔNG nên đẩy vào hàng đợi?', a: ['Kiểm tra mật khẩu lúc đăng nhập', 'Gửi email chào mừng khách mới', 'Tạo ảnh thu nhỏ cho bài đăng'], ok: 0, why: 'Khách cần kết quả ngay để đi tiếp, nên phải làm luôn trong request.' },
  ],

  demo(k) {
    const { G, C } = k, N = 8, STOVE = [[3.6, -1.75], [4.5, 0], [3.6, 1.75]], SLOT = i => 1.7 - i * .5;
    k.platform(13, 6.4, '#e9d3ae', .14);
    // Quầy thu ngân
    const till = k.build([[G.box(1.1, .95, 1.7, .06), C.white, 0, .48, 0], [G.box(1.25, .1, 1.85, .04), C.pink, 0, 1, 0], [G.box(.42, .3, .5, .04), C.dark, .1, 1.2, .3], [G.box(.02, .2, .36, .01), C.mint, -.12, 1.24, .3, { f: 'glow' }]]); till.position.set(-3.15, .14, 0);
    const clerk = k.person('#ff9dbb', { hair: '#6b4a3a' }); clerk.position.set(-2.2, .14, -.55); clerk.rotation.y = -1.57;
    // Băng chuyền
    const bp = [[G.box(4.5, .14, .95, .05), '#3d504c', -.1, .82, 0], [G.box(4.5, .16, .09, .03), C.yellow, -.1, .88, .5], [G.box(4.5, .16, .09, .03), C.yellow, -.1, .88, -.5]]; for (const x of [-2, 0, 1.8]) bp.push([G.box(.12, .75, .8, .03), C.steel, x, .38, 0, { f: 'metal' }]); for (let i = 0; i < 9; i++) bp.push([G.box(.05, .03, .84, .01), '#6f857e', -2.1 + i * .5, .9, 0]);
    const belt = k.build(bp); belt.position.y = .14;
    const mk = c => { const g = k.build([[G.box(1.25, .85, 1, .06), '#eceae0', 0, .43, 0], [G.box(1.3, .06, 1.05, .02), C.steel, 0, .88, 0, { f: 'metal' }], [G.cyl(.27, .27, .04, 24), C.dark, -.2, .93, 0], [G.cyl(.25, .22, .2, 24), C.orange, -.2, 1.03, 0], [G.torus(.13, .03), C.red, .38, .93, .15, { rx: Math.PI / 2 }]]); g.position.set(STOVE[c][0], .14, STOVE[c][1]); return g; };
    const stoves = [0, 1, 2].map(mk), chefs = [0, 1, 2].map(c => { const p = k.person([C.blue, C.mint, C.purple][c], { hat: 'chef' }); p.position.set(STOVE[c][0] + 1.05, .14, STOVE[c][1]); p.rotation.y = -1.57; return p; });
    const dead = k.build([[G.box(1, .1, .8, .03), '#a3261a', 0, .05, 0], [G.box(1, .42, .06, .02), C.red, 0, .25, .38], [G.box(1, .42, .06, .02), C.red, 0, .25, -.38], [G.box(.06, .42, .8, .02), C.red, .48, .25, 0], [G.box(.06, .42, .8, .02), C.red, -.48, .25, 0]]); dead.position.set(.9, .14, 2.3);
    const BODY = [C.yellow, C.pink, C.mint, C.sky, C.orange, C.purple], crowd = k.crowd(N, BODY), at = [], paper = k.many(G.box(.36, .04, .5, .01), N), T = Array.from({ length: N }, () => ({ x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0, on: false }));
    const put = (i, x, z, ry) => { at[i] = [x, z, ry]; crowd.set(i, x, z, ry, .9, .14); };
    const go = (i, x, z, ms, ry = 1.57) => { const [a, b] = at[i], d = Math.atan2(x - a, z - b); return k.tween(ms, t => put(i, a + (x - a) * t, b + (z - b) * t, t < 1 ? d : ry)); };
    const line = i => [-4.35 - (i % 3) * .72, i < 3 ? 0 : i < 6 ? .85 : 1.7], seat = i => [-4.9 + i * .66, 2.6];
    const beltL = k.explain(belt, 'Hàng đợi', () => mq ? 'phiếu nằm đây tới khi có bếp rảnh.' : 'chưa bật, thu ngân phải đợi bếp từng món.', { x: .45, y: 1.5 });
    k.explain(till, 'Thu ngân', 'nhận món rồi tạo phiếu. Đây là producer.', { y: 1.75 });
    const chefL = chefs.map((p, c) => k.explain(p, 'Bếp ' + (c + 1), 'worker: lấy một phiếu, làm xong mới lấy phiếu kế.', { y: c ? 1.6 : 1.9 }));
    const deadL = k.explain(dead, 'Khay phiếu hỏng', 'dead letter queue: lỗi nhiều lần thì để riêng cho người xem.', { y: .85 });

    let mq = false, team = 1, queue = [], done = 0, total = 0, live = false;
    const stat = () => { const w = mq ? queue.length : total ? Math.max(0, total - done - 1) : 0; k.stat('q', w, w > 4 ? 'bad' : ''); k.stat('done', done); };
    const spots = () => queue.forEach((i, j) => { const t = T[i]; t.tx = SLOT(j); t.ty = 1.09; t.tz = 0; });
    const roster = () => { stoves.forEach((s, c) => { const on = c < team; k.state(s, on ? null : 'ghost'); chefs[c].visible = on; chefL[c].show(on); }); };
    const reset = () => { queue = []; done = total = 0; live = false; for (let i = 0; i < N; i++) { put(i, ...line(i), 1.57); T[i].on = T[i].bad = false; paper.hide(i).color(i, C.white); crowd.color(i, BODY[i % 6]); } k.state(belt, mq ? null : 'ghost'); dead.visible = mq; deadL.show(mq); beltL.text(mq ? 'Hàng đợi' : 'Chưa có hàng đợi'); chefs.forEach((p, c) => { p.position.x = STOVE[c][0] + 1.05; }); roster(); stat(); k.stat('wait', '–'); };
    const slip = (i, x, y, z) => { const t = T[i]; t.on = true; t.x = t.tx = x; t.y = t.ty = y; t.z = t.tz = z; };
    const cook = async (c, i, ms) => { const t = T[i]; t.tx = STOVE[c][0] - .2; t.ty = 1.45; t.tz = STOVE[c][1]; await k.wait(320); k.shake(chefs[c], ms, .05); await k.wait(ms); return !t.bad; };
    const finish = (c, i) => { T[i].on = false; paper.hide(i); done++; k.puff([STOVE[c][0], 1.4, STOVE[c][1]], { color: [C.yellow, C.mint], n: 10 }); stat(); };
    const work = async c => {
      while (live && done < total) {
        if (!queue.length) { await k.wait(140); continue; }
        const i = queue.shift(); spots(); stat();
        if (await cook(c, i, 1000)) { finish(c, i); continue; }
        T[i].tries = (T[i].tries || 0) + 1; k.puff([STOVE[c][0], 1.5, STOVE[c][1]], { color: C.red, n: 10 });
        if (T[i].tries < 3) { k.note(`Phiếu lỗi, thử lại lần ${T[i].tries + 1}…`, 'bad'); queue.push(i); spots(); stat(); continue; }
        T[i].tx = .9; T[i].ty = .55; T[i].tz = 2.3; done++; stat(); k.note('Lỗi 3 lần: chuyển vào dead letter queue.', 'good'); await k.wait(200);
      }
    };
    const rush = (n = N, bad = -1) => k.run(async () => {
      reset(); total = n; stat(); for (let i = n; i < N; i++) put(i, ...seat(i), Math.PI);
      if (bad >= 0) { T[bad].bad = true; T[bad].tries = 0; paper.color(bad, C.red); }
      if (!mq) {
        k.note('Mỗi khách phải đứng tại quầy chờ bếp nấu xong…', 'bad');
        for (let i = 0; i < n; i++) {
          await go(i, -4.05, 0, 260); slip(i, -3.1, 1.3, 0); const ok = await cook(0, i, 850); k.stat('wait', `~${(i + 1) * 5} giây`, 'bad');
          if (ok) finish(0, i); else { T[i].on = false; paper.hide(i); done++; stat(); k.note('Bếp lỗi là khách nhận lỗi luôn, đơn coi như mất.', 'bad'); crowd.color(i, C.red); await k.wait(600); crowd.color(i, BODY[i % 6]); }
          go(i, ...seat(i), 500, Math.PI); for (let j = i + 1; j < n; j++) go(j, ...line(j - i - 1), 320);
        }
        k.note(`Người cuối chờ ~${n * 5} giây. Thu ngân cũng kẹt theo, không nhận thêm được ai.`, 'bad'); return;
      }
      live = true; k.note('Nhận phiếu, trả lời khách ngay, bếp làm sau.'); const crew = Array.from({ length: team }, (_, c) => work(c));
      for (let i = 0; i < n; i++) { await go(i, -4.05, 0, 150); slip(i, -3.1, 1.3, 0); queue.push(i); spots(); stat(); k.stat('wait', '~0,1 giây', 'good'); go(i, ...seat(i), 460, Math.PI); for (let j = i + 1; j < n; j++) go(j, ...line(j - i - 1), 140); await k.wait(60); }
      if (bad < 0) k.note(team < 3 ? 'Khách ngồi hết rồi, phiếu còn dồn. Bấm “Thêm đầu bếp” ngay lúc này.' : 'Ba bếp cùng kéo phiếu, hàng vơi rất nhanh.', team < 3 ? '' : 'good');
      await Promise.race([Promise.all(crew), (async () => { while (done < total) await k.wait(200); })()]); live = false;
      if (bad < 0) k.note('Xong cả 8 món mà không ai phải đứng chờ ở quầy.', 'good');
    });
    const hire = () => { if (team === 3) { team = 1; k.note('Cho hai bếp nghỉ, còn lại một.'); if (!live) roster(); else { live = false; k.run(async () => reset()); } return; } const c = team++; roster(); k.pop(chefs[c]); k.puff(chefs[c], { n: 10 }); if (mq && live) work(c); k.note(mq ? `${team} bếp cùng lấy phiếu từ một hàng.` : 'Thêm bếp mà thu ngân vẫn đợi từng khách thì hàng không nhanh hơn.', mq ? 'good' : 'bad'); };
    k.run(async () => reset());

    return {
      fit: { center: [-.15, 1.1, .1], box: [12.4, 3, 5.9], az: .2, pol: 1, tall: { box: [12.2, 2.8, 5.2], az: .06, pol: .92 } },
      stats: [['wait', 'Khách đứng chờ'], ['q', 'Phiếu đang đợi'], ['done', 'Đã làm']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Chờ bếp xong'], ['on', 'Có hàng đợi']], value: 'off' },
        { type: 'btn', id: 'rush', label: '8 khách', main: true },
        { type: 'btn', id: 'hire', label: 'Thêm đầu bếp' },
        { type: 'btn', id: 'bad', label: 'Phiếu lỗi' },
      ],
      hello: 'Cho 8 khách gọi món cùng lúc, xem ai phải đứng chờ.',
      on(id, v) { if (id === 'mode') { mq = v === 'on'; k.run(async () => reset()); k.note(mq ? 'Thu ngân kẹp phiếu lên băng chuyền là xong.' : 'Thu ngân phải đợi bếp nấu xong từng món.'); } if (id === 'rush') rush(); if (id === 'bad') rush(4, 1); if (id === 'hire') hire(); },
      tick(dt) {
        const s = Math.min(1, dt * 9);
        for (let i = 0; i < N; i++) { const t = T[i]; if (!t.on) continue; const dx = t.tx - t.x, dy = t.ty - t.y, dz = t.tz - t.z; if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) < .002 && t.still) continue; t.x += dx * s; t.y += dy * s; t.z += dz * s; t.still = Math.abs(dx) + Math.abs(dy) + Math.abs(dz) < .002; paper.set(i, t.x, t.y, t.z); }
      },
    };
  },
};
