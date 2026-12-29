export default {
  real: 'Buồng lái máy bay',
  map: [['Cơ trưởng', 'Primary'], ['Cơ phó ngồi sẵn', 'Standby'], ['Hỏi thăm nhau mỗi giây', 'Heartbeat, health check'], ['Bản lưu sổ bay dưới đất', 'Backup']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Máy bay có hai người lái. Người chính ngất thì người phụ lái tiếp. Còn cuốn sổ bay thì chép thêm một bản cất dưới đất, lỡ ai xé nhầm thì còn bản đó.',
  kid: ['Có người lái phụ rồi thì cần gì bản chép dưới đất ạ?',
    ['Vì người phụ chép theo y hệt. Sổ bị xóa nhầm thì bên đó cũng mất theo.', '“Bắt chước cả lúc làm sai luôn!”'],
    ['Vì replication chép cả lệnh DELETE, nên vẫn cần backup để khôi phục.', '“Bách-ấp là gì ạ?” Đúng, nhưng Na chưa thấy nguy ở đâu. Kể chuyện xóa nhầm cuốn sổ đi.'],
    ['Không cần nữa. Có người phụ ngồi sẵn là an toàn trong mọi trường hợp.', '“Lỡ xóa nhầm cả hai cuốn thì sao ạ?” Đúng rồi, lúc đó người phụ không cứu được.']],
  gaps: [
    ['Sao biết cơ trưởng ngất thật hay chỉ hắt hơi?', 'Hỏi vài lần liền không đáp mới tính là ngất. Vội quá thì có lúc hai người giành lái.', 'Chọn “Có cơ phó”, bấm “Cơ trưởng ngất”.'],
    ['Chép sổ mỗi đêm mà trưa mai mất sổ thì sao?', 'Mất phần từ đêm qua tới trưa. Chép càng dày thì mất càng ít.', 'Kéo “Chép mỗi”, bấm “Xóa nhầm sổ”.'],
    ['Làm sao biết bản chép dùng được?', 'Phải lấy ra đọc thử. Chưa thử lần nào thì coi như chưa có.'],
  ],
  when: ['Database chính, load balancer: chết là dừng hết', 'Cam kết chạy 99,9% trở lên', 'Dữ liệu không được phép mất'],
  cost: ['Trả tiền cho máy ngồi chờ', 'Chép trễ thì mất vài giây dữ liệu cuối', 'Hai máy cùng tưởng mình là chính (split-brain)'],
  numbers: [['Chuyển máy tự động', '~30–120 giây'], ['99,9% mỗi năm được chết', '~8,8 giờ'], ['99,99%', '~53 phút']],
  say: 'Primary có một standby ở zone khác, mất heartbeat thì tự failover. Mục tiêu là RTO khoảng 1–2 phút, RPO gần 0 nhờ chép đồng bộ. Vẫn backup hằng ngày kèm lưu log liên tục, vì replica không cứu được lệnh xóa nhầm.',
  deep: [
    ['RTO và RPO khác nhau sao?', 'RTO: chết bao lâu thì chạy lại. RPO: được phép mất bao nhiêu dữ liệu gần nhất. Hai số này quyết định chi phí.'],
    ['Có replica rồi, cần backup làm gì?', 'Lệnh xóa nhầm hoặc dữ liệu hỏng cũng được chép sang replica ngay. Backup kèm log lưu liên tục (PITR) mới quay lại được đúng lúc trước khi xóa.'],
    ['Split-brain là gì, tránh thế nào?', 'Mạng đứt làm hai máy cùng nhận là primary. Tránh bằng bỏ phiếu đa số và fencing: chặn máy cũ trước khi cho máy mới lên.'],
  ],
  quiz: [
    { q: 'Có người chạy nhầm DELETE không có WHERE. Thứ gì cứu được bạn?', a: ['Read replica', 'Standby chép đồng bộ', 'Backup theo thời điểm'], ok: 2, why: 'Hai loại đầu chép luôn lệnh xóa. Backup kèm log thì quay lại được ngay trước lúc đó.' },
    { q: 'Backup mỗi đêm lúc 0 giờ, máy hỏng lúc 18 giờ, không có replica. RPO thực tế?', a: ['Khoảng 18 giờ dữ liệu', 'Khoảng 24 phút dữ liệu', 'Không mất dữ liệu nào'], ok: 0, why: 'Mọi thứ ghi sau lần backup cuối đều mất: từ 0 giờ tới 18 giờ.' },
    { q: 'Vì sao đặt health check nhạy tới 200 ms là ý tồi?', a: ['Tốn quá nhiều ổ đĩa', 'Mạng chớp nháy cũng đổi máy', 'Standby không kịp chép dữ liệu'], ok: 1, why: 'Đổi primary oan gây gián đoạn và dễ split-brain. Thường đợi vài lần trượt liên tiếp mới đổi.' },
  ],

  demo(k) {
    const { G, C } = k, PY = 2.55, PI = Math.PI;
    // Máy bay đồ chơi, buồng lái hở để thấy hai phi công
    const plane = k.build([[G.cap(.95, 4.6), C.white, 0, 0, 0, { rz: PI / 2 }], [G.box(4.9, .16, .06, .03), C.blue, -.3, .12, .94], [G.box(4.9, .16, .06, .03), C.blue, -.3, .12, -.94], [G.box(1.35, .14, 6.4, .06), C.blue, -.2, -.35, 0], [G.box(.9, 1.5, .14, .06), C.blue, -2.75, 1.15, 0, { rz: .3 }], [G.box(.8, .1, 2.5, .04), C.blue, -2.8, .3, 0],
      [G.cyl(.34, .3, 1.1, 20), C.steel, .1, -.72, 1.9, { rz: PI / 2 }], [G.cyl(.34, .3, 1.1, 20), C.steel, .1, -.72, -1.9, { rz: PI / 2 }], [G.cyl(.76, .76, .2, 30), C.dark, 1.55, .84, 0], [G.box(.08, .44, 1.3, .03), C.sky, 2.26, 1.02, 0, { rz: .5, f: 'glass' }], [G.sph(.1), C.yellow, 3.2, -.1, 0]]);
    for (let i = 0; i < 4; i++) { const w = k.mesh(G.cyl(.15, .15, .05, 18), C.navy); w.rotation.x = PI / 2; plane.add(w); w.position.set(-1.9 + i * .62, .42, .85); }
    plane.position.y = PY;
    const pilot = (c, z) => { const p = k.person(c, { hat: 'cap', hatColor: C.navy }); plane.add(p); p.scale.setScalar(1.1); p.position.set(1.5, .5, z); p.rotation.y = .5; return p; };
    const cap = pilot(C.yellow, .38), co = pilot(C.mint, -.38);
    const prop = [1.9, -1.9].map(z => { const p = k.build([[G.box(.05, .95, .12, .02), C.dark, 0, 0, 0], [G.box(.05, .12, .95, .02), C.dark, 0, 0, 0]], 'prop'); plane.add(p); p.position.set(.72, -.72, z); return p; });
    // Mây trôi và kho lưu dưới đất
    const cl = k.many([[G.sph(.5, 12), C.white, 0, 0, 0], [G.sph(.38, 12), C.white, .5, -.08, .1], [G.sph(.36, 12), C.white, -.5, -.1, 0]], 7), CX = Array.from({ length: 7 }, (_, i) => -7 + i * 2.1), CZ = [-2.9, 4.1, -3.3, -2.6, 4.2, -3, -2.7], CY = [.9, .5, 1.7, .6, .7, 1.2, .5];
    const tower = k.build([[G.cyl(1.05, 1.15, .14, 28), C.steel, 0, .07, 0], [G.box(1.3, .95, 1, .06), C.orange, 0, .6, 0], [G.box(1.44, .12, 1.14, .04), C.white, 0, 1.12, 0], [G.box(.8, .6, .05, .02), C.dark, 0, .5, .5], [G.box(.7, .1, .03, .01), C.yellow, 0, .64, .53, { f: 'glow' }], [G.box(.7, .1, .03, .01), C.yellow, 0, .42, .53, { f: 'glow' }]]); tower.position.set(-3.9, 0, 2.3);
    const tape = k.sign('Bản lưu', .9, .44, { bg: C.orange, fg: C.navy }); tape.visible = false;

    let spare = false, every = 2, n = 120, copy = 120, saved = 100, acc = 0, since = 0, cT = 0, st = 'fly', down = 0, tgt = PY, pitch = 0, beat = 0;
    const main = k.label(plane, 'Sổ chính: 120', { x: -2.9, y: 2.35, tone: 'navy' }), dup = k.label(plane, 'Bản chép: 120', { x: 1, y: -1.6 });
    const capL = k.explain(cap, 'Cơ trưởng', 'primary: người duy nhất được ghi vào sổ chính.', { y: 1.65, z: .3 });
    k.tap(plane, () => k.note('Máy bay là hệ thống: phải luôn có người lái.'));
    k.tap(co, () => k.note('Cơ phó: standby, chép sổ và chờ thay.'));
    k.explain(tower, 'Kho bản lưu', () => `bản chụp đêm qua, có ${saved} dòng. Chậm nhưng không bị xóa theo.`, { y: 1.6 });
    const show = () => { main.text(`Sổ chính: ${n}`); dup.text(`Bản chép: ${copy}`); };
    const reset = () => { st = 'fly'; n = copy = 120; acc = since = down = cT = 0; tgt = PY; pitch = 0; k.state(cap, null); cap.position.set(1.5, .5, .38); cap.rotation.set(0, .5, 0); k.state(co, null); capL.text('Cơ trưởng').cls(''); main.cls('navy'); dup.cls(''); tape.visible = false; plane.position.x = 0; show(); k.stat('rto', '0 giây', 'good'); k.stat('rpo', '0 dòng', 'good'); };
    const beatP = k.path([[1.7, 1.9, .5], [1.7, 1.9, -.5]], { lift: .35 });
    const faint = () => k.run(async () => {
      reset(); await k.wait(500); st = 'down'; k.state(cap, 'dead'); capL.text('Đã ngất').cls('hot'); main.cls('hot'); k.move(cap, { rx: .9, y: .3 }, 500); k.note('Cơ trưởng ngất! Không ai cầm lái.', 'bad'); tgt = spare ? 1.75 : 1.15; pitch = spare ? -.14 : -.2;
      if (!spare) { await k.wait(3600); st = 'dead'; k.puff([1.5, .3, 0], { n: 16, color: [C.steel, C.white], g: -.3, up: .7, size: .2, life: 1.6, grow: true }); pitch = 0; k.stat('rto', 'nhiều giờ', 'bad'); k.stat('rpo', `${n} dòng`, 'bad'); k.note('Đáp khẩn. Phải chờ người tới sửa, sổ trên máy bay coi như mất.', 'bad'); return; }
      k.note('Cơ phó hỏi thăm ba lần không thấy trả lời…');
      for (let i = 0; i < 3; i++) { k.puff([1.6, plane.position.y + 1.9, -.4], { n: 3, color: C.red, up: 1.2 }); await k.wait(750); }
      const lost = n - copy; st = 'fly2'; k.state(co, 'good'); n = copy; tgt = PY; pitch = 0; dup.cls('good'); show(); main.text('Sổ chính: hỏng'); k.stat('rpo', `${lost} dòng`, lost ? 'warn' : 'good');
      k.note(lost ? `Cơ phó lên thay, ngoài đời mất khoảng 30–120 giây. Mất ${lost} dòng chưa kịp chép.` : 'Cơ phó lên thay, không mất dòng nào.', 'good');
    });
    const wipe = () => k.run(async () => {
      reset(); await k.wait(300); k.note('Ai đó xóa nhầm cả sổ…'); st = 'wipe'; n = 0; show(); main.cls('hot'); k.stat('rpo', 'mất hết', 'bad'); await k.wait(1000);
      if (spare) { copy = 0; show(); dup.cls('hot'); k.note('Bản chép cũng trống trơn: lệnh xóa được chép theo luôn.', 'bad'); await k.wait(1900); }
      k.note('Lấy bản lưu dưới đất lên.'); tape.visible = true; tape.position.set(-3.9, 1.3, 2.8); await k.hop(tape, { x: 1.2, y: PY + 1.5, z: .9 }, 1.1, 1500); tape.visible = false; n = copy = saved; show(); main.cls('navy'); dup.cls(''); k.stat('rpo', '20 dòng', 'warn');
      k.note('Bản lưu cứu được 100 dòng, chỉ mất phần sau đêm qua.', 'good');
    });
    const setSpare = v => { spare = v; co.visible = v; dup.show(v); k.run(async () => reset()); };
    setSpare(false);

    return {
      fit: { center: [-.3, 2.05, .1], box: [9.4, 4.3, 5.6], az: .5, pol: 1.12, tall: { box: [9.6, 4.2, 4.6], az: .42, pol: 1.12 } },
      stats: [['rto', 'Chết bao lâu'], ['rpo', 'Mất dữ liệu']],
      controls: [
        { type: 'seg', id: 'spare', options: [['no', 'Một người lái'], ['yes', 'Có cơ phó']], value: 'no' },
        { type: 'btn', id: 'faint', label: 'Cơ trưởng ngất', main: true },
        { type: 'btn', id: 'wipe', label: 'Xóa nhầm sổ' },
        { type: 'range', id: 'every', label: 'Chép mỗi', min: 0, max: 8, value: 2, format: v => v ? v + ' giây' : 'tức thì' },
      ],
      hello: 'Chỉ một người lái. Bấm “Cơ trưởng ngất”.',
      on(id, v) {
        if (id === 'spare') { setSpare(v === 'yes'); k.note(v === 'yes' ? 'Cơ phó ngồi cạnh, chép sổ đều và hỏi thăm mỗi giây.' : 'Không ai thay được cơ trưởng.'); }
        if (id === 'faint') faint(); if (id === 'wipe') wipe();
        if (id === 'every') { every = v; k.note(v ? `Chép mỗi ${v} giây: lúc hỏng có thể mất tới ${v} giây dữ liệu.` : 'Chép đồng bộ: không mất gì, nhưng mỗi lần ghi đều phải chờ.'); }
      },
      tick(dt, t) {
        const p = plane.position, dead = st === 'dead';
        p.y += (tgt - p.y) * (1 - Math.exp(-dt * 1.3)); if (!dead) p.y += Math.sin(t * 1.4) * dt * .12;
        plane.rotation.z += (pitch - plane.rotation.z) * (1 - Math.exp(-dt * 2)); plane.rotation.x = dead ? 0 : Math.sin(t * .9) * .025;
        if (!dead) prop.forEach(q => { q.rotation.x += dt * 16; });
        for (let i = 0; i < 7; i++) { if (!dead) { CX[i] -= dt * 1.5; if (CX[i] < -7.5) CX[i] += 14.7; } const e = Math.min(1, (7.5 - Math.abs(CX[i])) * .7); cl.set(i, CX[i], CY[i], CZ[i], Math.max(0, e) * .85); }
        if (st === 'fly' || st === 'fly2') {
          acc += dt * 4; if (acc >= 1) { acc -= 1; n++; if (st === 'fly2') { copy = n; main.text('Sổ chính: hỏng'); dup.text(`Bản chép: ${n}`); } else { since += .25; if (every === 0 || since >= every) { copy = n; since = 0; } show(); } }
          if (spare && st === 'fly' && (beat += dt) > 1) { beat = 0; k.pk.add({ path: beatP, t: 0, v: 1.8, size: .07, color: C.mint }); }
        }
        if (st === 'down') { down += dt; k.stat('rto', down.toFixed(0) + ' giây', 'bad'); }
        k.stage.shadowFrames = 1;
      },
    };
  },
};
