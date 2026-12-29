// Ai bấm nút, và mỗi lần ra bao nhiêu: gom 80 thay đổi ra giữa đêm, vài thay đổi chờ sẵn sau nút (delivery), hay không còn nút nào (deployment).
import { makeNode } from '../world/models.js';

export default {
  real: 'Bánh luôn sẵn trong tủ',
  map: [['Dồn cả tháng mới bày một lần', 'Release theo tháng'], ['Bánh nếm xong, để sẵn trong tủ', 'Nhánh chính luôn ra bản được'], ['Cô chủ bảo “bày đi”', 'Người bấm nút ra bản'], ['Bánh đạt thì tự ra quầy', 'Continuous deployment']],
  plain: 'Dồn trăm cái bánh rồi bày ra trong một đêm thì mệt, cái nào hỏng cũng không biết. Mỗi ngày vài cái, nếm xong để sẵn trong tủ. Cô chủ muốn bày lúc nào cũng được.',
  kid: ['Dồn lại làm một lần cho đỡ mất công chứ ạ?',
    ['Dồn lại thì lúc có cái hỏng phải tìm trong cả đống. Mỗi lần vài cái thì thấy ngay.', '“Giống dọn phòng mỗi ngày, khỏi để cả tháng!”'],
    ['Không, release nhỏ thì dễ tìm lỗi, rollback cũng nhẹ hơn một release thật lớn.', '“Rô-bách là ai ạ?” Đúng, mà Na không thấy cái đống đâu. Kể chuyện dọn phòng đi.'],
    ['Vì bánh để qua một tháng thì tự đổi công thức, nên phải bày ra càng sớm càng tốt.', '“Bánh biết tự đổi ạ?” Không. Để lâu thì nhiều thứ dồn vào một lúc, nên khó tìm cái hỏng.']],
  gaps: [
    ['Vậy ngày nào cũng phải bày ra ạ?', 'Không bắt buộc. Quan trọng là lúc nào cũng bày được, còn hôm nay hay ngày mai là cô chủ chọn.', 'Chọn “Chờ bấm nút”, bấm “Ra bản”.'],
    ['Bánh sẵn rồi mà cô chủ quên bấm thì sao?', 'Thì lại dồn thành đống như cũ. Sẵn rồi thì nên bày đều tay.', 'Chọn “Chờ bấm nút”, bấm “Gộp thêm code” vài lần.'],
    ['Để máy tự bày luôn có được không?', 'Được, khi đã tin khâu nếm. Lúc đó không còn ai bấm, cái nào đạt là tự ra quầy.', 'Chọn “Tự ra luôn”.'],
  ],
  when: ['Đang ra bản theo tháng và lần nào cũng sợ', 'Muốn tự chọn giờ ra: tránh giờ đông, chờ chiến dịch', 'Có luật bắt phải có người đồng ý trước khi ra'],
  cost: ['Nhánh chính đỏ là cả đội phải dừng lại sửa', 'Phải tự động hết từ build, test tới deploy', 'Việc dở dang phải che bằng công tắc tính năng'],
  numbers: [['DORA 2024: nhóm nhanh nhất ra bản', 'nhiều lần mỗi ngày'], ['Nhóm chậm nhất', '1 tới 6 tháng một lần'], ['Mỗi mẻ thay đổi nên làm trong', 'vài giờ tới vài ngày']],
  say: 'Continuous delivery nghĩa là nhánh chính lúc nào cũng ra bản được, còn ra lúc nào thì người quyết. Tôi chia nhỏ thay đổi, tự động từ build tới staging, production chỉ còn một nút bấm. Bỏ luôn nút đó thì thành continuous deployment.',
  deep: [
    ['Continuous delivery khác continuous deployment chỗ nào?', 'Delivery: thay đổi qua hết kiểm tra thì chờ sẵn, người quyết lúc nào ra. Deployment: qua hết kiểm tra là tự ra, không ai bấm. Phải làm được cái đầu thì mới tới cái sau.'],
    ['Tính năng làm hai tuần mới xong thì sao nhánh chính luôn sẵn sàng?', 'Gộp từng phần nhỏ nhưng che sau feature flag. Code đã lên production mà khách chưa thấy, làm xong thì bật.'],
    ['Ra bản nhiều lần hơn thì có hỏng nhiều hơn không?', 'Báo cáo DORA 2024 cho thấy ngược lại: nhóm ra nhiều lần mỗi ngày có 5% lần ra bản bị hỏng, nhóm 1 tới 6 tháng một lần là 40%. Mỗi lần ra ít thì dễ tìm lỗi, dễ lùi.'],
  ],
  quiz: [
    { q: 'Đội ra bản mỗi quý, lần nào cũng hỏng và thức đêm. Nên thử gì trước?', a: ['Giãn ra nửa năm một lần để kiểm tra kỹ hơn', 'Ra từng ít một, thường hơn, máy lo các bước', 'Cấm gộp code trong một tuần trước ngày ra'], ok: 1, why: 'Càng gom càng khó tìm lỗi. Mỗi lần ra nhỏ lại thì ngày ra bản thành chuyện bình thường.' },
    { q: 'Thay đổi nào cũng qua đủ kiểm tra và ra được ngay, nhưng trưởng nhóm chỉ bấm nút chiều thứ Hai. Gọi là gì?', a: ['Continuous delivery', 'Continuous deployment', 'Chưa phải cái nào cả'], ok: 0, why: 'Luôn sẵn sàng là đủ gọi là delivery, nhịp ra do người chọn. Deployment thì không còn ai bấm.' },
    { q: 'Ra một lúc 80 thay đổi thì hỏng. Vì sao tìm lỗi lâu thế?', a: ['Vì test chạy chậm nên báo không kịp', 'Vì database không giữ lại lịch sử', 'Vì cái nào trong 80 cái cũng đáng nghi'], ok: 2, why: 'Nhiều thứ đổi cùng lúc thì phải loại dần từng cái. Ra 4 cái thì chỉ có 4 chỗ để nhìn.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, MAX = 96, DAY = '#ecdcc0', NIGHT = '#98a3aa', SHOP = [4.1, -1.35], BX = 1.35, MIX = [C.yellow, C.sky, C.orange, C.purple, C.pink, C.wood];
    const floor = k.mesh(G.box(11.8, Y, 6.2, .07), DAY); floor.position.y = Y / 2;
    const ci = makeNode(k, { k: 'ci' }), btn = makeNode(k, { k: 'button' }), bot = makeNode(k, { k: 'bot' }), shop = k.shop(C.pink, 'cake'), boss = k.person(C.navy); ci.position.set(-4.7, Y, -.5); btn.position.set(BX, Y, .75); bot.position.set(BX, Y, .75); shop.position.set(SHOP[0], Y, SHOP[1]); shop.scale.setScalar(.88); boss.position.set(BX - .95, Y, 1.75); boss.rotation.y = .9;
    const tray = k.build([[G.box(2.5, .1, 2.2, .04), C.wood, 0, .34, 0], ...[[-1.1, -.95], [1.1, -.95], [-1.1, .95], [1.1, .95]].map(([x, z]) => [G.box(.12, .32, .12, .02), C.woodDark, x, .16, z])]); tray.position.set(-1.6, Y, .1);
    // Mặt trời hay mặt trăng: ra bản lúc nào trong ngày
    const pole = k.build([[G.box(.1, 1.9, .1, .03), C.woodDark, 0, .95, 0], [G.box(1.9, .62, .1, .06), C.wood, 0, 2.05, 0]]); pole.position.set(-1.6, Y, -2.35); const clock = k.sign('', 1.74, .48, { bg: C.navy }); clock.position.set(-1.6, Y + 2.05, -2.28);
    const sun = k.mesh(G.sph(.3), C.yellow, { emissive: C.yellow, glow: .5 }); sun.position.set(-.2, Y + 2.1, -2.35);
    const box = k.many(G.box(.34, .3, .34, .04), MAX), crowd = k.crowd(8), face = c => { for (let i = 0; i < 8; i++) crowd.color(i, c || MIX[i % 6]); }; for (let i = 0; i < 8; i++) crowd.set(i, 2.75 + (i % 4) * .8 + (i > 3 ? .3 : 0), 1.2 + (i >> 2) * .8, Math.PI - .2, .82, Y);
    const spot = i => mode === 'month' ? [-2.55 + (i % 5) * .47, Y + .54 + (i / 20 | 0) * .31, -.65 + ((i / 5 | 0) % 4) * .5] : [-2.5 + (i % 4) * .6, Y + .54 + (i / 16 | 0) * .31, -.65 + ((i >> 2) % 4) * .5];
    k.explain(ci, 'Dây chuyền', 'build và test từng thay đổi ngay khi được gộp vào nhánh chính.', { y: 2.15 });
    const trayL = k.explain(tray, 'Đang chờ', () => mode === 'month' ? 'mọi thay đổi trong tháng dồn vào một đống.' : mode === 'ready' ? 'đã qua hết kiểm tra, ra lúc nào cũng được.' : 'không có gì đứng chờ ở đây cả.', { y: 1.2, x: -.5 });
    const btnL = k.explain(btn, 'Nút ra bản', () => mode === 'month' ? 'mỗi tháng mới dám bấm một lần.' : 'người bấm lúc nào thì ra lúc đó. Đây là continuous delivery.', { y: 1.65 }), botL = k.explain(bot, 'Không còn nút', 'qua hết kiểm tra là robot đưa ra luôn. Đây là continuous deployment.', { y: 2.3 }), shopL = k.explain(shop, 'Tiệm thật', 'production, nơi khách đang mua bánh.', { y: 2.55 });

    let mode = 'month', w = 80, bad = true;
    const tick = (m, night) => clock.set(`${!night ? '' : m < 60 ? 'Đêm 30, ' : 'Sáng sau, '}${String(((night ? 23 : 14) + (m / 60 | 0)) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, C.navy, night ? '#cfe0ee' : '#ffe9a8'), dur = m => m < 60 ? `~${m} phút` : `~${Math.round(m / 60)} giờ`;
    const lay = (n, color) => { for (let i = 0; i < MAX; i++) i < n ? box.set(i, ...spot(i)).color(i, color || MIX[i * 7 % 6]) : box.hide(i); };
    const calm = () => { k.state(shop, null); shop.position.x = SHOP[0]; shopL.text('Tiệm thật').cls(''); face(); };
    const wait = n => { k.stat('wait', n, n > 11 ? 'bad' : n ? '' : 'good'); trayL.text(mode === 'auto' ? 'Không phải chờ' : `Đang chờ: ${n}`).cls(n > 11 ? 'hot' : mode === 'month' ? '' : 'good'); };
    const sky = night => { floor.material.color.set(night ? NIGHT : DAY); sun.material.color.set(night ? '#eef0e2' : C.yellow); sun.material.emissive.set(night ? '#8f9aa3' : C.yellow); };
    const base = (n = w) => { const night = mode === 'month', auto = mode === 'auto'; calm(); lay(n); sky(night); btn.position.y = Y; btn.visible = boss.visible = !auto; bot.visible = auto; btnL.show(!auto); botL.show(auto); tick(0, night); wait(n); k.stat('size', '–'); k.stat('find', '–'); };
    // Bay từ khay (hoặc dây chuyền) tới đích, lệch nhau một chút
    const fly = (ids, from, to, ms, lift = 1.6, gone) => k.tween(ms, t => ids.forEach((i, j) => { const q = Math.min(1, Math.max(0, t * 1.5 - j / ids.length * .5)), a = from(i), b = to(i); box.set(i, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + Math.sin(q * Math.PI) * lift, a[2] + (b[2] - a[2]) * q, gone && q >= 1 ? 0 : 1); }), k.ease.lin);
    const door = () => [SHOP[0] - .3, 1.1, SHOP[1] + .6], range = n => [...Array(n).keys()];
    const broke = () => { k.state(shop, 'hot'); k.shake(shop); shopL.text('Tiệm hỏng!').cls('hot'); face(C.red); k.puff([SHOP[0], 2.2, -.6], { n: 16, color: C.red }); };
    const release = () => {
      if (mode === 'auto') return flow('Bấm hụt rồi, ở đây không còn nút. Cái nào đạt là tự ra.');
      if (mode === 'month') { w = 80; bad = true; } const n = w, night = mode === 'month', fail = bad; w = night ? 80 : 4; if (!night) bad = !bad;
      return k.run(async () => {
        base(n); k.note(night ? 'Cả tháng gom 80 thay đổi, nửa đêm mới dám bấm.' : `${n} thay đổi đã qua hết kiểm tra. Bấm nút giữa giờ chiều.`); k.shake(boss, 300, .04); await k.move(btn, { y: Y - .07 }, 130); await k.move(btn, { y: Y }, 180);
        await fly(range(n), spot, door, night ? 1500 : 900, 1.6, true); wait(0); k.stat('size', n, n > 11 ? 'bad' : 'good'); await k.wait(300);
        if (fail) {
          broke(); const culprit = Math.round(n * .7), cost = n * 6; k.note(night ? 'Tiệm hỏng. Tại cái nào trong 80 cái?' : `Tiệm hỏng. Chỉ có ${n} cái để nghi.`, 'bad'); await k.wait(700); lay(n, C.red); trayL.text(`${n} cái đáng nghi`).cls('hot'); await k.wait(400);
          let last = 0; await k.tween(600 + n * 17, t => { const j = Math.min(culprit, Math.floor(t * culprit + .001)); while (last < j) box.color(last++, C.steel); tick(Math.round(cost * t), night); k.stat('find', dur(Math.round(cost * t))); }, k.ease.lin);
          for (let i = culprit + 1; i < n; i++) box.color(i, C.steel); const [x, y, z] = spot(culprit); box.set(culprit, x, y + .3, z, 1.5); k.puff([x, y + .4, z], { n: 10, color: C.red }); k.stat('find', dur(cost), night ? 'bad' : n > 11 ? 'warn' : 'good'); trayL.text('Tại cái này!').cls('hot'); await k.wait(900); calm();
          if (night) { sky(false); k.note('Trời sáng mới tìm ra cái hỏng. Tháng sau lại 80 cái nữa.', 'bad'); return; } k.note(`Tìm ra sau ${dur(cost)}, lùi đúng cái đó. Cả đội vẫn về đúng giờ.`, 'good'); await k.wait(1100);
        } else { shopL.text('Chạy ổn').cls('good'); k.stat('find', 'không lỗi', 'good'); k.puff([SHOP[0], 2.6, -.6], { n: 18, color: [C.mint, C.yellow, C.pink] }); k.note(n > 11 ? 'Lần này êm. Nhưng gom nhiều thế thì hỏng là khó tìm lắm.' : 'Êm. Ra bản giờ là chuyện của một buổi chiều bình thường.', 'good'); await k.wait(900); }
        lay(4); await fly(range(4), () => [-4, 1.3, .2], spot, 700, .7); wait(4); trayL.text('Lại có 4 cái sẵn').cls('good');
      });
    };
    const add = () => {
      if (mode === 'auto') return flow('Vừa gộp xong là đi thẳng ra tiệm.');
      const from = Math.min(w, mode === 'month' ? 92 : 28), n = w = from + 4;
      return k.run(async () => { base(from); await fly(range(n).slice(from), () => [-4, 1.3, .2], spot, 750, .8); for (let i = from; i < n; i++) box.color(i, MIX[i * 7 % 6]); wait(n); if (n > 80 && mode === 'month') k.note(`Dồn thêm, giờ là ${n} cái. Đêm ra bản càng đáng sợ.`, 'bad'); else k.note(n > 11 ? `Sẵn sàng mà không bấm thì vẫn dồn đống: ${n} cái rồi. Bấm “Ra bản” đi.` : `Qua kiểm tra xong là vào khay chờ. Giờ có ${n} cái, muốn ra lúc nào cũng được.`, n > 11 ? 'bad' : 'good'); });
    };
    const flow = first => k.run(async () => {
      base(0); k.note(first);
      for (let i = 0; i < 5; i++) { box.color(i, MIX[i]); await fly([i], () => [-4, 1.3, .2], () => [BX, 2.35, .75], 520, .7); k.shake(bot, 200, .04); await fly([i], () => [BX, 2.35, .75], door, 480, .8, true); k.stat('size', 1, 'good'); tick(i * 9, false);
        if (i === 2) { broke(); k.note('Cái thứ ba hỏng. Chỉ có một cái vừa ra, khỏi phải tìm.', 'bad'); await k.wait(1000); k.stat('find', '~6 phút', 'good'); calm(); } else { shopL.text('Vừa có bản mới').cls('good'); await k.wait(180); } }
      k.note('Không ai bấm nút: đó là deployment. Còn delivery thì sẵn sàng, chờ người bấm.', 'good');
    });
    base();

    return {
      fit: { center: [-.1, 1.05, -.15], box: [11.6, 2.9, 5.6], az: .1, pol: 1, tall: { box: [11.6, 2.8, 5.4], az: 0, pol: .88 } },
      stats: [['wait', 'Đang chờ ra'], ['size', 'Mỗi lần ra'], ['find', 'Tìm ra lỗi']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Nhịp ra bản', options: [['month', 'Gom cả tháng'], ['ready', 'Chờ bấm nút'], ['auto', 'Tự ra luôn']], value: 'month' },
        { type: 'btn', id: 'go', label: 'Ra bản', main: true },
        { type: 'btn', id: 'add', label: 'Gộp thêm code' },
      ],
      hello: 'Cả tháng dồn được 80 thay đổi, đêm nay ra một lần. Bấm “Ra bản” thử.',
      on(id, v) { if (id === 'go') return release(); if (id === 'add') return add(); mode = v; w = { month: 80, ready: 4, auto: 0 }[v]; bad = true; if (v === 'auto') return flow('Không còn nút. Thay đổi nào qua kiểm tra là tự ra.'); k.run(async () => base()); k.note(v === 'month' ? 'Dồn cả tháng, chờ tới đêm 30.' : 'Delivery: cái nào cũng qua kiểm tra rồi, chỉ chờ bạn bấm.'); },
    };
  },
};
