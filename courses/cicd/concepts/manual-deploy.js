// Bưng tay từng file từ laptop sang server. Màn hình app ghép từ 4 mảnh, thiếu file nào là thiếu mảnh đó.
import { makeNode } from '../world/models.js';

export default {
  real: 'Bưng bánh ra quầy',
  map: [['Bánh ở bếp nhà', 'Code trên laptop'], ['Bưng từng khay ra tiệm', 'Chép file lên server'], ['Quên một khay', 'Thiếu file, app lỗi'], ['Khách trước quầy', 'Người dùng thật (production)']],
  plain: 'Bánh nướng ở nhà thì khách chưa mua được. Phải bưng từng khay ra quầy. Hôm nào cũng bưng tay thì sẽ có hôm quên một khay, hoặc để nhầm chỗ, và khách là người thấy đầu tiên.',
  kid: ['Cẩn thận hơn là khỏi quên, đúng không ạ?',
    ['Cẩn thận thì đỡ, nhưng bưng cả trăm lần thì kiểu gì cũng có lần sót.', '“Na đi học cũng hay quên bình nước!”'],
    ['Không, deploy thủ công lặp lại nhiều thì lỗi con người vẫn lên production.', '“Đi-ploi là đi đâu ạ?” Đúng, mà Na chưa hình dung được. Kể chuyện bưng khay bánh đi.'],
    ['Đúng, đã quen tay rồi thì bưng bao nhiêu lần cũng không bao giờ sót nữa.', '“Vậy sao mẹ vẫn quên chìa khóa ạ?” Quen tay mấy cũng có lúc quên, nhất là lúc vội.']],
  gaps: [
    ['Quên một khay thì làm sao biết?', 'Thường là khách báo. Không có ai đứng đếm khay, nên bạn chỉ biết khi có người hỏi sao trống chỗ này.', 'Chọn “Quên 1 file”, bấm “Chép lên server”.'],
    ['Để nhầm chỗ thì khác gì quên?', 'Khó thấy hơn. Quầy vẫn mở, nhìn vẫn đủ, tới lúc khách hỏi đúng món đó mới lộ ra.', 'Chọn “Chép nhầm chỗ”, bấm “Chép lên server”.'],
    ['Vậy bưng tay là luôn luôn dở ạ?', 'Không. Mới mở tiệm, lâu lâu bưng một lần thì bưng tay là nhanh nhất. Ngày nào cũng bưng mới cần máy.'],
  ],
  when: ['App mới làm, vài người dùng thử', 'Cả tháng mới ra bản một lần', 'Muốn cho người khác xem ý tưởng ngay hôm nay'],
  cost: ['Quên hay nhầm một bước là khách thấy ngay', 'Khó biết trên server đang là bản nào', 'Chỉ người nhớ các bước mới ra bản được'],
  numbers: [['Một lần chép tay', '~40 phút'], ['Tìm ra file bị thiếu', '~3 giờ'], ['Số người biết cách làm', '1']],
  say: 'Lúc mới có vài khách, tôi chép tay lên server cho nhanh. Khi tuần nào cũng ra bản thì tôi viết thành script, vì làm tay sớm muộn cũng sót một bước và không ai làm thay tôi được.',
  deep: [
    ['Đang chép dở mà khách vào thì sao?', 'Khách gặp app nửa mới nửa cũ. Cách tránh: chép bản mới vào một thư mục riêng, đủ hết rồi mới chuyển app sang thư mục đó một lần.'],
    ['Làm sao biết server đang chạy bản nào?', 'Chép tay thì phải so từng file. Về sau mỗi bản có một số riêng, lấy từ commit trong Git hoặc số phiên bản của bản build, hỏi server là biết.'],
    ['DORA khuyên gì về việc ra bản?', 'Tự động hóa nó. Nơi nào cũng deploy theo cùng một cách, dùng cùng một gói, cấu hình để bên ngoài, và script nằm trong version control.'],
  ],
  quiz: [
    { q: 'Bạn chép 12 file lên server. Trang chủ mở được, nhưng khách bấm thanh toán thì lỗi. Nghi gì trước?', a: ['Mạng của khách yếu, chờ một lúc là hết', 'Một file bị thiếu hoặc nằm sai thư mục', 'Server hỏng rồi, phải thuê máy khác'], ok: 1, why: 'Trang chủ mở được nghĩa là server còn sống. Làm tay thì thiếu hay nhầm một file là chuyện hay gặp nhất.' },
    { q: 'Tiệm ra bản 3 lần mỗi tuần, toàn chép tay, tuần rồi hỏng 2 lần. Nên làm gì trước?', a: ['Viết các bước thành một script', 'Ra bản thưa lại, mỗi tháng một lần', 'Dặn nhau tập trung hơn lúc chép'], ok: 0, why: 'Việc lặp lại thì giao cho máy. Ra bản thưa đi chỉ làm mỗi lần to hơn và khó gỡ hơn.' },
    { q: 'Khi nào chép tay lên server là lựa chọn hợp lý?', a: ['App có 10.000 khách, ngày nào cũng ra bản', 'Nhóm 5 người, ai cũng cần ra bản được', 'Bản thử cho 3 người bạn xem cuối tuần'], ok: 2, why: 'Ít người dùng, hiếm khi ra bản, hỏng cũng không sao thì chép tay là đủ. Đừng dựng máy móc quá sớm.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, N = 4, F = [['Thực đơn', C.pink], ['Ảnh bánh', C.yellow], ['Giỏ hàng', C.sky], ['Thanh toán', C.purple]];
    k.platform(11.6, 6, '#f1e2c8', Y);
    // Bàn của bạn, server, kệ 4 ngăn trên server, một thư mục khác
    const desk = k.build([[G.box(3.2, .1, 1.2, .04), C.wood, 0, .7, 0], ...[[-1.45, -.45], [1.45, -.45], [-1.45, .45], [1.45, .45]].map(([x, z]) => [G.box(.12, .66, .12, .02), C.woodDark, x, .35, z])]); desk.position.set(-3.95, Y, -1.5);
    const lap = k.laptop(); lap.position.set(-4.85, Y + .75, -1.5); k.tap(lap, () => k.note('Laptop: bản gốc nằm ở đây. App chạy ngon trên máy này chưa có nghĩa là khách dùng được.'));
    const you = k.person(C.orange);
    const sv = makeNode(k, { k: 'server' }); sv.position.set(.3, Y, -1.75);
    const rack = k.build([[G.box(2.7, .3, .6, .05), C.navy, 0, .15, 0], [G.box(2.7, .5, .06, .02), C.steel, 0, .5, -.27], ...[-1.32, -.66, 0, .66, 1.32].map(x => [G.box(.05, .5, .5, .02), C.steel, x, .5, 0])]); rack.position.set(.3, Y, .15);
    const other = k.build([[G.box(1, .08, .7, .03), C.gray, 0, .04, 0], [G.box(1, .34, .06, .02), C.steel, 0, .2, -.32], [G.box(1, .2, .06, .02), C.steel, 0, .13, .32], [G.box(.06, .3, .7, .02), C.steel, -.47, .18, 0], [G.box(.06, .3, .7, .02), C.steel, .47, .18, 0]]); other.position.set(-.75, Y, 2);
    // Màn hình app: 4 mảnh, mỗi mảnh cần đúng một file
    const board = k.build([[G.box(3, 2.5, .16, .1), C.dark, 0, 1.75, 0], [G.box(.16, .6, .16, .04), C.steel, -.9, .3, 0], [G.box(.16, .6, .16, .04), C.steel, .9, .3, 0], [G.box(2.2, .08, .7, .03), C.steel, 0, .04, 0]]); board.position.set(4.05, Y, -1.75);
    const tile = F.map(([n, c], i) => { const g = k.group(k.mesh(G.box(1.32, 1.06, .06, .05), c), k.sign(n, 1.24, .42, { bg: 'none', size: .23 })); g.children[1].position.z = .04; g.position.set(4.05 + (i % 2 ? .7 : -.7), Y + (i < 2 ? 2.32 : 1.2), -1.64); return g; });
    const blank = k.sign('Trắng trang', 2.76, 2.24, { bg: '#ffffff', fg: C.red, size: .36 }); blank.position.set(4.05, Y + 1.76, -1.56);
    const files = F.map(([n, c]) => { const f = k.build([[G.box(.46, .56, .09, .03), c, 0, .28, 0], [G.box(.34, .4, .02, .01), '#fffdf7', 0, .28, .045], [G.box(.24, .04, .02, .005), C.steel, 0, .38, .055], [G.box(.24, .04, .02, .005), C.steel, 0, .28, .055]]); k.tap(f, () => k.note(`File “${n}”: thiếu nó thì mảnh “${n}” trên app không có.`)); return f; });
    const guests = k.crowd(5), BODY = [C.yellow, C.pink, C.sky, C.orange, C.white], gx = i => 2.75 + i * .62, gz = i => .75 + (i % 2) * .55;
    k.explain(you, 'Bạn', 'tự nhớ từng bước. Buồn ngủ hay bị gọi đi là dễ sót.', { y: 1.45 });
    k.explain(sv, 'Server', 'máy chạy app cho khách thật. Nó chỉ có đúng những gì bạn chép lên.', { y: 2.15 });
    k.explain(board, 'App khách thấy', 'mỗi mảnh cần đúng một file. Thiếu file là thiếu mảnh.', { y: 3.2 });
    const guestL = k.explain([4, Y - .15, 2.35], 'Khách', 'không có ai thử trước giùm, nên họ là người thấy lỗi đầu tiên.', { y: 0 });
    const otherL = k.explain(other, 'Thư mục khác', 'file nằm ở đây thì app không tìm thấy, y như chưa chép.', { y: -.1, z: .75 });

    let mode = 'quen', last = 'none', step = 0;
    const BAD = () => ({ quen: 2, nham: 3 })[mode] ?? -1, HOME = [-3.3, -.25], AT = [-1.6, .25];
    const place = (i, w) => { const f = files[i]; f.rotation.set(0, 0, 0); f.scale.setScalar(1); if (w === 'desk') f.position.set(-3.95 + i * .5, Y + .75, -1.3); else if (w === 'slot') f.position.set(-.69 + i * .66, Y + .3, .15); else f.position.set(-.75, Y + .12, 2); };
    const stand = ([x, z], ry) => { you.position.set(x, Y, z); you.rotation.y = ry; };
    const show = (i, on) => { tile[i].visible = on; }, paint = (list, c) => { for (let i = 0; i < 5; i++) guests.color(i, list.includes(i) && c || BODY[i]); };
    const tick = () => { step++; k.stat('step', step + '/5', mode === 'ok' ? '' : 'warn'); k.stat('time', `~${step * 8} phút`); };
    const reset = () => { last = 'none'; step = 0; F.forEach((_, i) => { place(i, 'desk'); show(i, false); }); blank.visible = false; stand(HOME, -.3); for (let i = 0; i < 5; i++) guests.set(i, gx(i), gz(i), Math.PI, .9, Y); paint([]); k.state(sv, null); k.state(rack, null); guestL.text('Khách').cls(''); otherL.show(mode === 'nham'); k.stat('step', '0/5'); k.stat('time', '–'); k.stat('hurt', '–'); };
    const walk = ([x, z], ms, f) => { const a = you.position.x, b = you.position.z; you.rotation.y = Math.atan2(x - a, z - b); return k.tween(ms, t => { const X = a + (x - a) * t, Z = b + (z - b) * t; you.position.set(X, Y + Math.abs(Math.sin(t * Math.PI * 3)) * .07, Z); if (f) f.position.set(X + .36, Y + .34, Z + .1); }); };
    const bring = async (i, to = 'slot') => { const f = files[i]; await k.hop(f, { x: HOME[0] + .36, y: Y + .34, z: HOME[1] + .1 }, .35, 220); await walk(AT, 420, f); const p = to === 'slot' ? { x: -.69 + i * .66, y: Y + .3, z: .15 } : { x: -.75, y: Y + .12, z: 2 }; await k.hop(f, p, .7, 380); };
    const copy = () => k.run(async () => {
      reset(); k.note('Bạn bưng từng file từ laptop sang server, mỗi lần một cái.');
      for (let i = 0; i < N; i++) {
        if (i === BAD() && mode === 'quen') { k.shake(you, 700, .04); k.note('Điện thoại reo. Nghe xong, bạn tưởng đã chép “Giỏ hàng” rồi.'); await k.wait(1300); continue; }
        await bring(i, i === BAD() ? 'other' : 'slot'); tick(); if (i !== BAD()) { show(i, true); k.pop(tile[i]); } else k.note('Kéo thả hơi vội, “Thanh toán” rơi vào thư mục khác.');
        if (i < N - 1) await walk(HOME, 260);
      }
      await k.wait(400); k.note('Bước cuối: khởi động lại app, rồi mời khách vào.'); k.shake(sv, 600, .04); tick(); await k.wait(900); last = mode;
      if (mode === 'ok') { for (let i = 0; i < 5; i++) guests.color(i, C.mint); k.puff([4.05, 3.3, -1.3], { n: 20, color: [C.mint, C.yellow, C.pink] }); guestL.text('Đặt được bánh').cls('good'); k.stat('hurt', '0/5', 'good'); k.note('Chạy rồi! Mất ~40 phút, và lần sau lại phải nhớ đủ 5 bước.', 'good'); return; }
      if (mode === 'quen') { blank.visible = true; k.state(sv, 'hot'); paint([0, 1, 2, 3, 4], C.red); k.shake(board); k.puff([4, 1.6, 1], { color: C.red, n: 14 }); guestL.text('Mở không được!').cls('hot'); k.stat('hurt', '5/5', 'bad'); k.note('Thiếu một file, cả app trắng trang. Người báo cho bạn là khách. Bấm “Dò lại”.', 'bad'); return; }
      paint([1, 3], C.red); k.puff([4, 1.6, 1], { color: C.red, n: 8 }); guestL.text('Không trả tiền được').cls('hot'); k.stat('hurt', '2/5', 'bad'); k.note('Trang vẫn mở nên bạn yên tâm. Tới lúc trả tiền khách mới thấy hỏng. Bấm “Dò lại”.', 'bad');
    });
    const check = () => {
      if (last === 'none') return k.note('Chưa chép xong thì chưa có gì để dò. Bấm “Chép lên server” trước.');
      if (last === 'ok' || last === 'fixed') return k.note('Đủ cả 4 file, đúng chỗ. Nhưng lần sau vẫn phải dò lại từ đầu.', 'good');
      k.run(async () => {
        const b = BAD(); files.forEach((_, i) => place(i, i !== b ? 'slot' : mode === 'quen' ? 'desk' : 'other')); stand(AT, 1.57); k.note('Mở laptop, so từng file một với server…');
        for (let i = 0; i < N; i++) { if (i === b) continue; k.shake(files[i], 380, .05); await k.wait(420); }
        k.note(mode === 'quen' ? 'Đây rồi: “Giỏ hàng” còn nằm trên laptop.' : 'Đây rồi: “Thanh toán” nằm sai thư mục.');
        if (mode === 'quen') { await walk(HOME, 420); await bring(b); } else { await k.wait(500); await k.hop(files[b], { x: -.69 + b * .66, y: Y + .3, z: .15 }, 1.1, 600); }
        blank.visible = false; show(b, true); k.pop(tile[b]); k.state(sv, null); for (let i = 0; i < 5; i++) guests.color(i, C.mint); guestL.text('Đặt được bánh').cls('good'); last = 'fixed'; k.stat('time', '~3 giờ', 'bad'); k.note('Sửa được, nhưng mất ~3 giờ dò. Làm tay thì hôm khác lại quên cái khác.', 'good');
      });
    };
    reset();

    return {
      fit: { center: [0, 1.2, .25], box: [10.8, 3.5, 5.2], az: .1, pol: 1.02, tall: { center: [0, 1, .6], box: [10.7, 3, 4.8], az: 0, pol: .95 } },
      stats: [['step', 'Bước tay'], ['time', 'Mất bao lâu'], ['hurt', 'Khách thấy lỗi']],
      controls: [
        { type: 'seg', id: 'mode', options: [['ok', 'Nhớ đủ'], ['quen', 'Quên 1 file'], ['nham', 'Chép nhầm chỗ']], value: 'quen' },
        { type: 'btn', id: 'go', label: 'Chép lên server', main: true },
        { type: 'btn', id: 'check', label: 'Dò lại' },
      ],
      hello: 'Khuya rồi, bạn hơi buồn ngủ. Bấm “Chép lên server” xem khách thấy gì.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ ok: 'Hôm nay tỉnh táo, bạn nhớ hết.', quen: 'Có 4 file phải chép. Sót một cái thì sao?', nham: 'File có lên server, nhưng nằm sai thư mục.' }[v]); } if (id === 'go') copy(); if (id === 'check') check(); },
    };
  },
};
