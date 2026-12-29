// Nhét ảnh vào database, hay gửi ảnh vào kho riêng và chỉ giữ phiếu.
export default {
  real: 'Kho gửi đồ',
  map: [['Kho khổng lồ, ô có số', 'Object storage (S3)'], ['Món đồ gửi', 'Ảnh, video, file'], ['Phiếu gửi đồ', 'Đường dẫn trong database'], ['Vé vào kho 5 phút', 'Presigned URL']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Tủ sổ sách nhỏ mà nhét cả cái tủ lạnh vào thì hết chỗ. Nên đồ to gửi ra kho rộng ngoài kia, trong sổ chỉ dán tờ phiếu ghi ô số mấy.',
  kid: ['Sao không cất ảnh chung với sổ cho dễ tìm ạ?',
    ['Vì ảnh nặng, nhét vào thì cuốn sổ phình to, lần nào mở ra cũng ì ạch.', '“Cuốn sổ mập quá mang không nổi!”'],
    ['Vì lưu blob trong database thì tốn IOPS, backup với replication đều chậm.', '“Bờ-lóp là con gì ạ?” Đúng, nhưng Na không thấy cái gì nặng. Nói cuốn sổ phình to đi.'],
    ['Vì để chung thì ảnh sẽ bị phai màu, lâu ngày mờ dần không xem được nữa.', '“Ảnh trong máy cũng phai màu ạ?” Không phai. Chỉ là ảnh quá nặng so với chữ.']],
  gaps: [
    ['Muốn xem lại ảnh thì làm sao?', 'Mở sổ xem số ô trên phiếu, rồi ra kho đúng ô đó lấy.', 'Chọn “Kho riêng”, bấm “Xem ảnh”.'],
    ['Gửi cái tủ to thì phải khiêng qua quầy ạ?', 'Không. Quầy đưa một cái vé, bé khiêng thẳng ra kho, quầy khỏi mệt.', 'Bấm “Vé gửi thẳng”.'],
    ['Vé bị người khác nhặt được thì sao?', 'Vé chỉ mở một ô và chỉ dùng được vài phút. Hết giờ thì thành tờ giấy lộn.'],
  ],
  when: ['Ảnh, video, PDF, bản sao lưu, log', 'File đọc nguyên cả cục, ít khi sửa giữa chừng', 'Cần rẻ và lớn thêm không giới hạn'],
  cost: ['Chậm hơn đĩa gắn trong máy', 'Không query được bên trong file', 'Xóa dòng trong DB phải nhớ dọn file mồ côi'],
  numbers: [['Kho file, 1 TB mỗi tháng', '~23 $'], ['Đĩa database, 1 TB mỗi tháng', '~115 $'], ['Độ bền S3 công bố', '11 số 9']],
  say: 'Ảnh tôi để ở object storage như S3, database chỉ giữ đường dẫn. Client xin một presigned URL rồi tải thẳng lên S3, nên máy chủ không phải trung chuyển file nặng.',
  deep: [
    ['Presigned URL là gì?', 'Đường dẫn có chữ ký và hạn dùng ngắn, cho phép tải lên hoặc xuống đúng một file. Khách không cần khóa của hệ thống, máy chủ không phải đụng vào file.'],
    ['File rất lớn thì tải lên sao?', 'Dùng multipart upload: chia thành nhiều phần, tải song song, phần nào đứt thì tải lại đúng phần đó.'],
    ['Ảnh riêng tư thì bảo vệ thế nào?', 'Để bucket ở chế độ private. Máy chủ kiểm tra quyền rồi mới phát URL có hạn vài phút.'],
  ],
  quiz: [
    { q: 'App cho tải video 500 MB lên. Cách nào nhẹ cho máy chủ nhất?', a: ['Client gửi qua máy chủ, máy chủ gửi tiếp lên kho', 'Client xin presigned URL rồi tải thẳng lên kho', 'Lưu video thành một cột trong database'], ok: 1, why: 'File nặng đi thẳng từ client vào kho. Máy chủ chỉ kiểm quyền và phát vé.' },
    { q: 'Vì sao không nên cất ảnh ngay trong database?', a: ['Database phình to, sao lưu lâu, RAM tốn cho ảnh', 'Database không thể lưu được dữ liệu nhị phân', 'Ảnh cất trong database sẽ bị nén mờ dần đi'], ok: 0, why: 'Lưu được, nhưng đắt và làm chậm mọi việc khác của database.' },
    { q: 'Tải file lên kho xong nhưng ghi vào database bị lỗi. Hậu quả?', a: ['Database tự tìm và xóa file trong kho', 'Cả hai bên cùng tự quay lại như lúc đầu', 'Trong kho còn file mồ côi không ai trỏ tới'], ok: 2, why: 'Hai nơi không chung transaction. Cần tác vụ dọn định kỳ hoặc luật tự xóa file tạm.' },
  ],

  demo(k) {
    const { G, C } = k, SRV = -2.35, DB = [.15, -1.5], WX = 4;
    k.platform(13, 6, '#e9d3ae', .14);
    // Quầy tiếp nhận (máy chủ), database, kho
    const desk = k.build([[G.box(1.5, .95, .9, .06), C.white, 0, .48, 0], [G.box(1.66, .1, 1.05, .04), C.blue, 0, 1, 0], [G.box(.5, .36, .05, .02), C.dark, .35, 1.26, -.1, { rx: -.15 }], [G.box(.44, .3, .02, .01), C.sky, .35, 1.265, -.066, { rx: -.15, f: 'glow' }]]); desk.position.set(SRV, .14, 0);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); clerk.position.set(SRV - .1, .14, -.95);
    const db = k.database({ r: .6 }); db.position.set(DB[0], .14, DB[1]);
    const shed = [[G.box(3.9, .1, 2.9, .04), C.steel, WX, .2, -1], [G.box(3.9, 3.2, .1, .03), '#f1eee4', WX, 1.8, -2.4], [G.box(.12, 3.2, 1.7, .03), C.orange, WX - 1.92, 1.8, -1.6], [G.box(.12, 3.2, 1.7, .03), C.orange, WX + 1.92, 1.8, -1.6], [G.box(4.2, .14, 2.1, .04), C.orange, WX, 3.46, -1.5]];
    for (let r = 0; r < 4; r++) shed.push([G.box(3.75, .07, 1.2, .02), '#8a9c95', WX, .32 + r * .78, -1.75]);
    const house = k.build(shed), slot = i => [WX - 1.55 + (i % 6) * .62, .36 + (i / 6 | 0) * .78, -1.6];
    const taken = [0, 1, 2, 3, 5, 6, 8, 9, 10, 12, 14, 15, 17, 18, 20, 21], free = [13, 7, 16, 11, 4, 19, 22, 23];
    const boxes = k.many(G.box(.5, .5, .7, .04), 24); taken.forEach((s, i) => { const p = slot(s); boxes.set(s, p[0], p[1] + .25, p[2]).color(s, [C.wood, '#c98d55', '#e8bd8f'][i % 3]); });
    // Ảnh: khung tranh phong cảnh
    const pic = () => { const g = k.build([[G.box(.95, .74, .08, .03), C.purple, 0, .37, 0], [G.box(.82, .58, .03, .01), C.sky, 0, .39, .04], [G.cone(.24, .3, 4), '#23b57f', -.14, .29, .06, { sz: .15 }], [G.cone(.17, .22, 4), '#0b8f63', .16, .25, .065, { sz: .15 }], [G.cyl(.07, .07, .02, 18), C.yellow, .25, .53, .06, { rx: Math.PI / 2 }]], 'photo'); g.visible = false; return g; };
    const pics = [pic(), pic(), pic()], slip = k.sign('phiếu ô 13', .72, .34, { bg: C.yellow, fg: C.navy }); slip.visible = false;
    const user = k.person('#ff6b8f'), U = [-5.2, .6]; user.position.set(U[0], .14, U[1]); user.rotation.y = 1.3;
    k.explain(desk, 'Máy chủ', 'nhận yêu cầu, kiểm quyền. File nặng đi qua đây là nghẽn.', { y: 1.8, x: -.15 });
    const dbL = k.explain(db, 'Database', () => s3 ? 'chỉ giữ phiếu: tên file, chủ, đường dẫn.' : 'đang ôm cả file ảnh nên phình to.', { y: 1.85 });
    const wL = k.explain(house, 'Kho file', 'rẻ, gần như vô hạn. Mỗi file nằm ở một ô có tên.', { x: WX, y: 3.75, z: -1.5 });

    let s3 = false, n = 0, kept = 0;
    const mb = v => v < 1 ? `+${Math.round(v * 1000)} KB` : `+${Math.round(v)} MB`;
    const paint = () => { const s = s3 ? 1 : 1 + Math.min(n, 9) * .065; db.scale.setScalar(s); db.userData.s0 = s; dbL.y = 1.85 * s; dbL.k = ''; const hot = !s3 && n >= 6; k.state(db, hot ? 'hot' : null); dbL.cls(hot ? 'hot' : ''); k.stat('db', n ? mb(s3 ? n * .001 : n * 5) : '0', !n ? '' : s3 ? 'good' : 'bad'); };
    const clear = () => { pics.forEach(p => { p.visible = false; p.scale.setScalar(1); p.rotation.set(0, 0, 0); }); slip.visible = false; user.position.set(U[0], .14, U[1]); user.rotation.y = 1.3; paint(); };
    const show = (p, x, y, z, s = 1) => { p.visible = true; p.position.set(x, y, z); p.scale.setScalar(s); };
    const setMode = v => k.run(async () => { s3 = v; n = kept = 0; k.state(house, s3 ? null : 'ghost'); boxes.mesh.visible = s3; free.forEach(s => boxes.hide(s)); wL.text(s3 ? 'Kho file' : 'Chưa thuê kho'); clear(); k.stat('srv', '0'); k.stat('cost', s3 ? '~23 $' : '~115 $', s3 ? 'good' : 'bad'); });
    const store = async (p, i) => { const s = free[(kept + i) % free.length], [x, y, z] = slot(s); await k.hop(p, { x, y: y + .02, z: z + .3 }, 1.1, 800); k.puff([x, y + .3, z + .5], { n: 6, color: C.mint }); return s; };
    const upload = () => k.run(async () => {
      clear(); k.note(s3 ? 'Ảnh vào kho, database chỉ nhận tờ phiếu nhỏ.' : 'Mỗi ảnh ~5 MB, đi qua máy chủ rồi nhét vào database.');
      await Promise.all(pics.map(async (p, i) => {
        await k.wait(i * 480); show(p, U[0] + .3, 1.35, U[1] + .1, .9); await k.hop(p, { x: SRV, y: 1.3, z: .2 }, .6, 620); k.stat('srv', `${(i + 1) * 5} MB`, 'bad');
        if (s3) { await store(p, i); slip.visible = true; slip.position.set(SRV, 1.5, .2); await k.hop(slip, { x: DB[0], y: 1.7, z: DB[1] + .4 }, .6, 420); slip.visible = false; n++; paint(); }
        else { await k.hop(p, { x: DB[0], y: 1.75, z: DB[1] + .1 }, .9, 620); await k.move(p, { y: .9, s: .15 }, 260); p.visible = false; n++; paint(); await k.shake(db, 260, .06); }
      })); kept += s3 ? 3 : 0;
      k.note(s3 ? `${n} ảnh vào kho mà database chỉ thêm ${n} KB.` : n >= 6 ? 'Database phình to: sao lưu lâu, RAM bị ảnh chiếm, query khác chậm theo.' : `Database nặng thêm ${n * 5} MB chỉ vì ${n} tấm ảnh. Gửi tiếp xem sao.`, s3 ? 'good' : 'bad');
    });
    const view = () => k.run(async () => {
      clear(); const p = pics[0];
      if (!s3) { k.note('Muốn xem ảnh, database phải bê cả file ra…'); show(p, DB[0], .9, DB[1] + .1, .2); await k.move(p, { y: 1.75, s: 1 }, 420); await k.hop(p, { x: SRV, y: 1.3, z: .2 }, .7, 900); k.stat('srv', '5 MB', 'bad'); await k.hop(p, { x: U[0] + .3, y: 1.35, z: U[1] + .1 }, .5, 700); k.note('Một lần xem mà cả database lẫn máy chủ đều phải bê 5 MB.', 'bad'); return; }
      k.note('Hỏi database lấy phiếu…'); slip.visible = true; slip.position.set(DB[0], 1.7, DB[1] + .4); await k.hop(slip, { x: U[0] + .5, y: 1.5, z: U[1] }, 1, 800); k.stat('srv', '~1 KB', 'good');
      const s = slot(free[0]); show(p, s[0], s[1], s[2] + .3); k.note('…rồi lấy ảnh thẳng từ kho (thường qua CDN).'); await k.hop(p, { x: U[0] + .4, y: 1.35, z: U[1] + .3 }, 1.4, 1200); slip.visible = false; k.note('Máy chủ và database không đụng vào file nặng.', 'good');
    });
    const ticket = () => k.run(async () => {
      clear(); if (!s3) { k.note('Chưa có kho riêng để phát vé. Bật “Kho riêng” trước.', 'bad'); return; }
      const p = pics[0]; show(p, U[0] + .1, 1.3, U[1] + .3, .9); k.note('Khách xin vé, máy chủ kiểm quyền rồi phát vé có hạn.');
      slip.visible = true; slip.position.set(SRV, 1.5, .4); await k.wait(500); await k.hop(slip, { x: U[0] + .75, y: 1.65, z: U[1] }, .6, 700); k.stat('srv', '~1 KB', 'good'); k.note('Cầm vé, khách mang ảnh thẳng vào kho.');
      const X = WX - .6, Z = 1.5, a = U[0], b = U[1]; user.rotation.y = 1.45;
      await k.tween(1900, t => { const x = a + (X - a) * t, z = b + (Z - b) * Math.min(1, t * 3); user.position.x = x; user.position.z = z; p.position.set(x + .1, 1.3, z + .3); slip.position.set(x + .85, 1.6, z); });
      user.rotation.y = Math.PI; slip.visible = false; await store(p, 0); kept++; n++; paint(); k.note('Presigned URL: file nặng không hề đi qua máy chủ.', 'good');
    });
    setMode(false);

    return {
      fit: { center: [-.1, 1.75, -.2], box: [12.4, 4.2, 5], az: .16, pol: 1.08, tall: { box: [12.2, 4, 4], az: .06, pol: 1.02 } },
      stats: [['db', 'DB nặng thêm'], ['srv', 'Qua máy chủ'], ['cost', '1 TB mỗi tháng']],
      controls: [
        { type: 'seg', id: 'mode', options: [['db', 'Nhét vào DB'], ['s3', 'Kho riêng']], value: 'db' },
        { type: 'btn', id: 'up', label: 'Gửi 3 ảnh', main: true },
        { type: 'btn', id: 'view', label: 'Xem ảnh' },
        { type: 'btn', id: 'sign', label: 'Vé gửi thẳng' },
      ],
      hello: 'Gửi ảnh hai, ba lần xem database ra sao, rồi chuyển sang kho riêng.',
      on(id, v) { if (id === 'mode') { setMode(v === 's3'); k.note(s3 ? 'Ảnh vào kho, database chỉ giữ tờ phiếu.' : 'Ảnh nhét thẳng vào database.'); } if (id === 'up') upload(); if (id === 'view') view(); if (id === 'sign') ticket(); },
    };
  },
};
