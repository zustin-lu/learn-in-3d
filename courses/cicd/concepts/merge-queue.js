// Bốn thay đổi, cái nào thử một mình cũng xanh. Gộp thẳng thì nhánh chính đỏ, xếp hàng thì cái hỏng bị loại ngay trong hàng.
const WHO = ['An', 'Bình', 'Chi', 'Dũng'];

export default {
  real: 'Thử nêm chung một nồi',
  map: [['Nếm riêng từng gia vị', 'CI chạy trên từng PR'], ['Nồi canh chung của tiệm', 'Nhánh chính (main)'], ['Nồi nhỏ thử nêm chung', 'Nhánh tạm (merge group)'], ['Vớt gia vị hỏng, nêm tiếp', 'PR lỗi bị loại, phần sau thử lại']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bốn người, mỗi người mang một gia vị cho nồi canh chung. Nếm riêng thì cái nào cũng ngon, mà đổ chung có khi dở tệ. Vậy thì xếp hàng, nêm thử vào nồi nhỏ trước. Ai làm hỏng vị thì bước ra, người sau vào tiếp.',
  kid: ['Nếm riêng ngon hết rồi, sao đổ chung lại dở ạ?',
    ['Vì có hai món kỵ nhau. Để riêng thì không sao, gặp nhau mới biết.', '“Như con uống sữa xong ăn cam liền!”'],
    ['Vì CI chạy trên từng PR riêng, còn hai PR đụng nhau về logic thì Git không biết.', '“Pi-a là ai ạ?” Đúng, mà Na không biết đó là ai. Kể chuyện hai gia vị kỵ nhau đi.'],
    ['Vì người nấu nếm chưa kỹ. Nếm riêng thêm vài lần nữa là sẽ thấy dở ngay.', '“Con nếm mười lần rồi, vẫn ngon mà?” Đúng vậy. Để riêng thì nếm mấy lần cũng ngon.']],
  gaps: [
    ['Xếp hàng thì có phải đợi lâu không ạ?', 'Có đợi thêm một chút. Nhưng bốn nồi nhỏ nêm cùng lúc, nên không phải đợi từng người một.', 'Chọn “Xếp hàng”, bấm “Gộp bốn thay đổi”.'],
    ['Bạn Bình bị vớt ra rồi thì sao?', 'Bình về sửa lại rồi xếp hàng lần nữa. Ba người kia vẫn vào nồi bình thường.', 'Chọn “Bình đã sửa”, bấm “Gộp bốn thay đổi”.'],
    ['Tiệm chỉ có hai người thì có cần xếp hàng không?', 'Chưa cần. Ít người thì ít khi đổ vào cùng lúc, hỏi nhau một câu là xong.'],
  ],
  when: ['Nhiều người gộp vào một nhánh mỗi ngày', 'Nhánh chính hay đỏ dù PR nào cũng xanh', 'Bắt PR phải mới nhất nên ai cũng chạy lại CI hoài'],
  cost: ['Mỗi thay đổi chạy CI thêm một lần trong hàng', 'Test chập chờn là đá oan người ta khỏi hàng', 'Phải cho workflow chạy cả ở sự kiện merge_group'],
  numbers: [['Thứ tự xử lý', 'vào trước, ra trước'], ['Mỗi PR được thử cùng', 'main + mọi PR đứng trước'], ['PR hỏng', 'bị loại, phần sau dựng lại'], ['Đội 300 người', '~60 lần gộp mỗi giờ']],
  say: 'PR xanh riêng lẻ chưa chắc xanh khi đứng chung. Merge queue thử từng PR trên nhánh chính cộng các PR xếp trước, đúng thứ sắp thành main. Cái nào hỏng thì loại, hàng vẫn chạy, main luôn xanh.',
  deep: [
    ['Git báo không conflict mà sao vẫn hỏng?', 'Git chỉ so từng dòng. An đổi tên một hàm ở file này, Bình gọi tên cũ ở file kia, không dòng nào trùng nên gộp êm. Chỉ có build và test trên bản đã ghép mới thấy.'],
    ['Bật tùy chọn bắt PR phải cập nhật với main có đủ không?', 'Đúng nhưng tốn. Cứ một PR vào là mọi PR còn lại thành cũ, ai cũng phải cập nhật rồi chạy CI lại. Hàng đợi làm việc đó thay, tác giả không phải tự cập nhật nhánh.'],
    ['Vì sao bật merge queue xong mà PR không vào được?', 'Hay gặp nhất: workflow chưa nghe sự kiện merge_group nên check bắt buộc không bao giờ báo về, và lần gộp hỏng. CI bên ngoài thì phải chạy khi có push vào nhánh gh-readonly-queue/….'],
  ],
  quiz: [
    { q: 'Hai PR đều xanh, gộp xong main đỏ. Chuyện gì xảy ra?', a: ['Mỗi PR chỉ được thử một mình', 'CI chạy sai, cần chạy lại', 'Git gộp nhầm vài dòng code'], ok: 0, why: 'Xanh riêng chỉ nói “tôi cộng main lúc nãy là ổn”. Chưa ai thử hai cái đứng cạnh nhau.' },
    { q: 'Hàng có An, Bình, Chi. Bình hỏng. Chi thế nào?', a: ['Bị loại cùng với Bình', 'Được thử lại trên main + An', 'Vào main luôn vì Chi không có lỗi'], ok: 1, why: 'Lần thử trước của Chi có lẫn Bình nên bỏ. Dựng lại không có Bình, xanh thì vào.' },
    { q: 'Test chập chờn 5% mà bật hàng đợi thì sao?', a: ['Hàng đợi tự nhận ra và bỏ qua', 'Không ảnh hưởng vì PR đã xanh trước', 'PR tốt bị loại oan, phần sau dựng lại'], ok: 2, why: 'Hàng chỉ biết xanh hay đỏ. Đỏ oan cũng bị đá ra và kéo cả đoạn sau chạy lại, nên chữa test trước.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, H = .46, BASE = Y + .5, XS = [-4.35, -2.75, -1.15, .45], MX = 3.75, COL = [C.sky, C.orange, C.purple, C.yellow], OK = '#4fb286', BAD = '#d9705a';
    k.platform(11.4, 5.6, '#f1e2c8', .14);
    // Bốn bàn thử, bên phải là nhánh chính. Khối lego chồng lên nhau là các thay đổi đứng chung
    const bench = XS.map(x => { const o = k.build([[G.box(1.25, .14, 1.15, .05), C.white, 0, .07, 0], [G.box(.98, .36, .84, .06), C.steel, 0, .3, 0]]); o.position.set(x, Y, 0); return o; }), lampAt = (x, z, r = .15) => { const m = k.mesh(G.sph(r), C.gray); m.position.set(x, Y + .3, z); return m; }, lamps = XS.map(x => lampAt(x, .6));
    const main = k.build([[G.box(2.3, .16, 1.9, .06), C.wood, 0, .08, 0], [G.box(1.5, .34, 1.2, .06), C.green || '#4fb286', 0, .32, 0]]); main.position.set(MX, Y, 0); const mainLamp = lampAt(MX, .98, .2);
    const crew = k.crowd(12), bricks = k.many(G.box(.92, H - .04, .78, .07), 14), studs = k.many(G.cyl(.15, .15, .09, 14), 28);
    const put = (n, x, y, z, c, s = 1) => { bricks.set(n, x, y + H / 2, z, s).color(n, c); for (const j of [0, 1]) studs.set(n * 2 + j, x + (j ? .22 : -.22) * s, y + H * s, z, s).color(n * 2 + j, c); }, gone = n => { bricks.hide(n); studs.hide(n * 2).hide(n * 2 + 1); };
    // Chỗ của từng khối: khối i của lần thử ở bàn t. Chỉ số 0..9 là bậc thang, 10..13 là khối vào nhánh chính
    const at = (t, i) => t * (t + 1) / 2 + i, pal = i => COL[i];

    let mode = 'direct', fixed = false;
    const benchL = bench.map((o, i) => k.explain(o, WHO[i], ['đổi tên một hàm. Chạy một mình: xanh.', 'gọi hàm đó. Một mình thì xanh, đứng cạnh An thì hỏng.', 'sửa trang giới thiệu, không dính ai.', 'thêm một nút bấm, không dính ai.'][i], { y: -.05, z: 1.1 })), mainL = k.explain(main, 'Nhánh chính', 'cả đội lấy code từ đây. Nó đỏ thì ai cũng kẹt.', { y: -.05, z: 1.45 }), at2 = k.group(), badL = k.label(at2, '', { y: 0, tone: 'hot' });
    const light = (m, c) => { m.material.color.set(c || C.gray); m.material.emissive.set(c || '#000'); m.material.emissiveIntensity = .55; };
    const team = c => { for (let i = 0; i < 12; i++) { crew.set(i, 2.55 + (i % 6) * .5, -1.45 - (i / 6 | 0) * .5, 0, .62, Y); crew.color(i, c || [C.mint, C.pink, C.sky][i % 3]); } };
    const reset = () => {
      for (let i = 0; i < 14; i++) gone(i); WHO.forEach((w, i) => { put(at(i, i), XS[i], BASE, 0, pal(i)); benchL[i].text(w).cls(''); light(lamps[i], null); }); light(mainLamp, OK); team(); badL.show(false); mainL.text('Nhánh chính: xanh').cls('good'); k.state(main, null); main.position.x = MX; bench.forEach((o, i) => { o.position.x = XS[i]; }); k.stat('main', 'xanh', 'good'); k.stat('in', '0/4'); k.stat('stuck', '0 người');
    };
    const spin = async (list, ms) => k.tween(ms, t => list.forEach(i => light(lamps[i], Math.sin(t * 26) > 0 ? C.yellow : null)));
    // Khối bay từ bàn sang đỉnh tháp của nhánh chính
    const land = async (i, h) => { const a = [XS[i], BASE, 0], y = Y + .5 + h * H; for (let j = 0; j <= i; j++) gone(at(i, j)); await k.tween(520, t => put(10 + i, a[0] + (MX - a[0]) * t, a[1] + (y - a[1]) * t + Math.sin(t * Math.PI) * 1.5, 0, pal(i))); put(10 + i, MX, y, 0, pal(i)); light(lamps[i], null); };
    const direct = async () => {
      k.note('CI thử từng thay đổi một mình, mỗi cái đứng trên nhánh chính cũ.'); await spin([0, 1, 2, 3], 1300); WHO.forEach((w, i) => { light(lamps[i], OK); benchL[i].cls('good'); }); k.note('Cả bốn đều xanh. Ai cũng bấm gộp.', 'good'); await k.wait(1100);
      for (let i = 0; i < 4; i++) {
        await land(i, i); k.stat('in', `${i + 1}/4`); benchL[i].text(WHO[i]).cls('off');
        if (i === 1 && !fixed) { light(mainLamp, BAD); k.state(main, 'hot'); k.shake(main, 500, .08); mainL.text('Nhánh chính: đỏ').cls('hot'); put(11, MX, Y + .5 + H, 0, BAD); at2.position.set(MX, Y + 3.1, 0); badL.text('An đổi tên, Bình gọi tên cũ').show(true); team(BAD); k.stat('main', 'đỏ', 'bad'); k.stat('stuck', '300 người', 'bad'); k.note('Hai cái xanh gặp nhau thành đỏ. Cả đội lấy code về là hỏng.', 'bad'); await k.wait(1500); }
      }
      if (fixed) { k.stat('stuck', '0 người', 'good'); k.note('Lần này may, bốn cái hợp nhau. Nhưng chưa ai thử chúng đứng chung cả.'); return; }
      k.note('Chi và Dũng gộp chồng lên. Giờ phải mò xem cái nào trong bốn cái làm hỏng.', 'bad');
    };
    const queue = async () => {
      k.note('Mỗi bàn dựng sẵn: nhánh chính cộng mọi thay đổi đứng trước, rồi tới mình.');
      for (let t = 1; t < 4; t++) { put(at(t, t), XS[t], BASE + t * H, 0, pal(t)); for (let i = 0; i < t; i++) put(at(t, i), XS[t], BASE + i * H, 0, pal(i)); await k.wait(300); }
      await spin([0, 1, 2, 3], 1500); light(lamps[0], OK); benchL[0].cls('good');
      if (fixed) { for (const i of [1, 2, 3]) { light(lamps[i], OK); benchL[i].cls('good'); } k.note('Bốn bàn đều xanh, và lần này là xanh khi đứng chung.', 'good'); await k.wait(900); for (let i = 0; i < 4; i++) { await land(i, i); k.stat('in', `${i + 1}/4`); benchL[i].cls('off'); } k.stat('stuck', '0 người', 'good'); k.note('Cả bốn vào nhánh chính theo thứ tự. Thứ vào đúng là thứ đã thử.', 'good'); return; }
      for (const i of [1, 2, 3]) light(lamps[i], BAD); put(at(1, 1), XS[1], BASE + H, 0, BAD); benchL[1].cls('hot'); at2.position.set(XS[1], BASE + 2.75 * H + .3, 0); badL.text('Hỏng khi đứng cạnh An').show(true); k.shake(bench[1], 450, .06); k.note('Đỏ ngay trong hàng, chưa chạm tới nhánh chính. Bình bị mời ra.', 'bad'); await k.wait(1500);
      badL.show(false); gone(at(1, 0)); await k.tween(500, t => put(at(1, 1), XS[1], BASE + H * (1 - t), t * 2.05, BAD, 1 - t * .25)); benchL[1].text('Về sửa').cls('yel'); light(lamps[1], null); await land(0, 0); k.stat('in', '1/4'); benchL[0].cls('off');
      k.note('Hàng tự dựng lại cho Chi và Dũng, lần này không có Bình.'); for (const t of [2, 3]) gone(at(t, 1)); await k.tween(420, q => { put(at(2, 2), XS[2], BASE + (2 - q) * H, 0, pal(2)); put(at(3, 2), XS[3], BASE + (2 - q) * H, 0, pal(2)); put(at(3, 3), XS[3], BASE + (3 - q) * H, 0, pal(3)); }); await spin([2, 3], 1100); for (const i of [2, 3]) { light(lamps[i], OK); benchL[i].cls('good'); } await k.wait(450);
      await land(2, 1); k.stat('in', '2/4'); benchL[2].cls('off'); await land(3, 2); k.stat('in', '3/4', 'good'); benchL[3].cls('off'); k.stat('stuck', '0 người', 'good'); k.note('Ba cái vào, một cái về sửa. Nhánh chính chưa đỏ lúc nào.', 'good');
    };
    reset();

    return {
      fit: { center: [-.1, 1.15, 0], box: [10.8, 3, 4], az: .12, pol: 1.02, tall: { center: [-.1, 1.2, .2], box: [10.9, 3.2, 4.4], az: .04, pol: .98 } },
      stats: [['main', 'Nhánh chính'], ['in', 'Đã vào'], ['stuck', 'Đang kẹt']],
      controls: [
        { type: 'seg', id: 'mode', options: [['direct', 'Gộp thẳng'], ['queue', 'Xếp hàng']], value: 'direct' },
        { type: 'btn', id: 'go', label: 'Gộp bốn thay đổi', main: true },
        { type: 'seg', id: 'fix', label: 'Thay đổi của Bình', options: [['no', 'Bình gọi tên cũ'], ['yes', 'Bình đã sửa']], value: 'no' },
      ],
      hello: 'Bốn thay đổi, cái nào cũng ổn khi đứng một mình. Bấm “Gộp bốn thay đổi”.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note(v === 'queue' ? 'Xanh rồi vẫn phải xếp hàng, thử chung với người đứng trước.' : 'Xanh là gộp luôn, không ai thử chung.'); } if (id === 'fix') { fixed = v === 'yes'; k.run(async () => reset()); k.note(fixed ? 'Bình đã đổi sang tên hàm mới. Bốn cái giờ hợp nhau.' : 'Bình vẫn gọi tên hàm cũ, mà An vừa đổi tên hàm đó.'); } if (id === 'go') k.run(async () => { reset(); await (mode === 'queue' ? queue() : direct()); }); },
    };
  },
};
