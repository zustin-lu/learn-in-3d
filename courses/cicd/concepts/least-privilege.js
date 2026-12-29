// Kẻ gian giật được chìa của dây chuyền: chìa tổng mở bốn cửa mãi mãi, chìa tạm mở một cửa rồi tắt.
import { makeNode } from '../world/models.js';
const DOOR = ['Kho hộp', 'Tiệm thật', 'Sổ đơn', 'Két tiền'];

export default {
  real: 'Thẻ của thợ sửa ống nước',
  map: [['Chìa tổng treo sẵn', 'Khóa dài hạn cất trong CI'], ['Bàn phát thẻ, xem giấy tờ', 'OIDC: cloud kiểm danh tính của job'], ['Thẻ hết giờ là tắt', 'Token ngắn hạn, chỉ cho một job'], ['Chỉ mở cửa bếp', 'Quyền vừa đủ (least privilege)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Chú thợ tới sửa vòi nước. Mẹ không đưa cả chùm chìa, chỉ đưa cái thẻ mở đúng cửa bếp, hết buổi là thẻ tắt. Chú có làm rơi ngoài đường thì người nhặt được cũng chẳng vào nhà mình được.',
  kid: ['Đưa luôn cả chùm chìa cho nhanh, có sao đâu ạ?',
    ['Có chứ. Lỡ rơi cả chùm thì người nhặt mở được hết mọi phòng, bao lâu cũng được.', '“Vậy rơi cái thẻ hết giờ thì thôi, kệ nó!”'],
    ['Có, credential dài hạn mà lộ thì mất hết. Nên dùng OIDC và permission tối thiểu.', '“Ô-ai-đi-xi là tên chú thợ ạ?” Đúng, mà Na không theo kịp. Kể chuyện cái thẻ mở cửa bếp đi.'],
    ['Có, vì chìa dùng nhiều thì mòn, mòn rồi thì cửa nào trong nhà cũng kẹt hết.', '“Vậy làm chìa bằng sắt cứng là xong ạ?” Không phải tại mòn. Tại lỡ mất thì mất hết.']],
  gaps: [
    ['Kẻ xấu nhặt được cái thẻ ngay lúc còn giờ thì sao?', 'Nó vào được đúng một cửa, trong chốc lát. Vẫn phải lo, nhưng đỡ hơn mất cả nhà.', 'Chọn “Chìa tạm, một cửa”, bấm “Kẻ gian lấy chìa”.'],
    ['Đổi hết chìa mỗi tháng có được không?', 'Đỡ hơn không đổi. Nhưng kẻ xấu chỉ cần vài phút, mà nó có tới nửa tháng.'],
    ['Lỡ có người giả làm chú thợ tới xin thẻ thì sao?', 'Bàn phát thẻ phải xem giấy tờ thật kỹ: ai sai tới, làm việc gì. Xem qua loa thì ai cũng xin được.'],
  ],
  when: ['CI cần vào cloud, kho image hay production', 'Dùng action hoặc plugin do người ngoài viết', 'Nhiều đội dùng chung một dây chuyền'],
  cost: ['Phải ngồi tính từng việc cần đúng quyền gì', 'Thiếu quyền thì job đỏ, phải thêm từng chút', 'Điều kiện phát chìa viết rộng quá thì ai cũng xin được'],
  numbers: [['Vụ tj-actions (3/2025)', 'hơn 23.000 kho code'], ['Mã độc nằm trong tag', '14 và 15/3/2025'], ['GITHUB_TOKEN', 'mỗi job một cái, xong là hết hạn'], ['Commit SHA đầy đủ', '40 ký tự']],
  say: 'Tôi không để khóa cloud trong CI. Mỗi job dùng OIDC để xin token ngắn hạn, chỉ đủ quyền cho việc của nó. Permissions mặc định chỉ đọc, action bên ngoài thì ghim theo commit SHA đầy đủ.',
  deep: [
    ['OIDC trong GitHub Actions chạy thế nào?', 'Job lấy một token OIDC ghi nó là ai: kho nào, nhánh nào, workflow nào. Cloud so với điều kiện bạn đặt trước (trust policy), khớp thì phát access token ngắn hạn cho đúng job đó. Trong GitHub không còn khóa cloud nào để mà trộm.'],
    ['Vụ tj-actions/changed-files là gì?', 'Tháng 3/2025, kẻ tấn công trỏ các tag cũ của action này sang một commit độc (CVE-2025-30066). Nó đọc secrets trong bộ nhớ của runner rồi in ra log dạng base64. Kho công khai thì ai cũng đọc được log. Ai dính phải đổi hết khóa.'],
    ['Vì sao phải ghim action theo commit SHA?', 'Tag thì chủ kho, hoặc kẻ chiếm được kho, trỏ đi đâu cũng được. SHA đầy đủ luôn là đúng nội dung đó. Nhớ kiểm SHA nằm trong kho thật, không phải bản fork.'],
  ],
  quiz: [
    { q: 'Workflow chỉ cần đọc code rồi chạy test. permissions nên để gì?', a: ['write-all, để khỏi vướng về sau', 'contents: read, và chỉ vậy thôi', 'Cứ bỏ trống, máy tự biết'], ok: 1, why: 'Khai một mục thì các mục không khai thành none. Cần thêm gì thì thêm đúng cái đó.' },
    { q: 'Dòng nào an toàn nhất khi mượn action của người ngoài?', a: ['uses: ho/action@v45 (tag mới nhất)', 'uses: ho/action@main (nhánh chính)', 'uses: ho/action@3b1f… (SHA đủ 40 ký tự)'], ok: 2, why: 'v45 và main đều trỏ lại được. Trong vụ tj-actions, ai dùng tag là tự động kéo mã độc về.' },
    { q: 'Log CI công khai vừa in ra một khóa cloud dài hạn. Việc đầu tiên?', a: ['Hủy khóa đó và cấp khóa mới ngay', 'Xóa dòng log rồi theo dõi thêm', 'Chuyển kho code sang chế độ riêng tư'], ok: 0, why: 'Coi như đã có người chép rồi. Xóa log hay đóng kho không làm cái khóa hết mở được cửa.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, DX = i => -.95 + i * 1.88, DZ = -1.35, H = Math.PI / 2;
    k.platform(11.2, 6, '#f1e2c8', .14);
    const wall = k.build([[G.box(7.7, .2, .5, .05), C.woodDark, 1.87, 2.62, DZ - .1], ...[0, 1, 2, 3, 4].map(i => [G.box(.44, 2.6, .5, .05), C.wood, -1.89 + i * 1.88, 1.3, DZ - .1]), ...[0, 1, 2, 3].map(i => [G.box(1.46, 2.5, .06, .02), C.dark, DX(i), 1.25, DZ - .32])]); wall.position.y = Y;
    // Đồ quý sau cánh cửa
    const loot = [k.crate(C.wood, .8), k.cake(C.pink), k.book(C.blue, .3), k.coin(.42)]; loot.forEach((o, i) => { o.position.set(DX(i), Y + (i === 2 ? .35 : .15), DZ - .12); if (i === 1) o.scale.setScalar(1.5); if (i === 2) { o.scale.setScalar(1.5); o.rotation.y = -1; } });
    const leaf = DOOR.map((n, i) => { const d = k.build([[G.box(1.42, 2.46, .09, .03), [C.orange, C.pink, C.sky, C.mint][i], .71, 1.25, 0], [G.box(1.1, .8, .03, .03), C.white, .71, 1.75, .05], [G.cyl(.09, .09, .06), C.yellow, 1.22, 1.05, .07, { rx: H }], [G.box(.05, .12, .03, .01), C.dark, 1.22, 1.03, .11]]), s = k.sign(n, 1.04, .42, { bg: 'none' }); s.position.set(.71, 1.75, .075); const g = k.group(d, s); g.position.set(DX(i) - .71, Y, DZ + .2); g.userData.d = d; return g; });
    const lamp = DOOR.map((_, i) => { const m = k.mesh(G.sph(.13), C.steel); m.position.set(DX(i), Y + 2.62, DZ + .2); return m; });
    const ABOUT = ['nơi cất mọi hộp bánh đã đóng.', 'cửa duy nhất mà việc ra bản cần mở.', 'tên, địa chỉ, đơn hàng của khách. Ra bản không cần vào đây.', 'tiền của tiệm. Dây chuyền chẳng có lý do gì để vào.'];
    leaf.forEach((g, i) => k.explain(g, DOOR[i], ABOUT[i]).show(false));
    const ci = makeNode(k, { k: 'ci' }); ci.position.set(-4.2, Y, -1.45); const idp = makeNode(k, { k: 'idp' }); idp.position.set(-3.6, Y, 1.95); idp.rotation.y = .35;
    const thief = makeNode(k, { k: 'thief' }); thief.scale.setScalar(1.25);
    const mkKey = (c, big) => { const g = k.build([[G.torus(.2, .06), c, 0, 0, 0, { f: big ? 'metal' : 'soft' }], [G.box(.62, .1, .1, .03), c, .48, 0, 0], [G.box(.1, .2, .09, .02), c, .58, -.12, 0], [G.box(.1, .26, .09, .02), c, .74, -.15, 0], ...(big ? [[G.box(.1, .2, .09, .02), c, .42, .12, 0], [G.box(.1, .2, .09, .02), c, .66, .12, 0]] : [])]); g.scale.setScalar(big ? 1.35 : 1.05); return g; };
    const master = mkKey(C.yellow, true), temp = mkKey(C.mint), card = k.build([[G.box(.62, .42, .04, .03), C.white, 0, 0, 0], [G.sph(.09), C.blue, -.16, .03, .03, { sz: .3 }], [G.box(.24, .05, .02, .01), C.steel, .12, .08, .03], [G.box(.24, .05, .02, .01), C.steel, .12, -.04, .03]]), box = k.crate(C.wood, .46);

    let mode = 'big', late = false; const key = () => mode === 'big' ? master : temp;
    k.explain(ci, 'Máy CI', () => mode === 'big' ? 'chìa tổng treo sẵn ở đây. Bước CI nào chạy cũng với tay tới được.' : 'không giữ chìa nào. Cần thì mới đi xin.', { y: .1, z: .8, x: -.3 });
    const idpL = k.explain(idp, 'Bàn phát thẻ', 'cloud xem job này của kho nào, nhánh nào, đúng thì mới đưa chìa tạm (OIDC).', { y: -.1, z: 1 }), thiefL = k.explain(thief, 'Kẻ gian', 'sửa lén một bước CI mượn của người ngoài, rồi chờ chìa đi ngang qua.', { y: -.1, z: .75 }), keyL = [k.explain(master, 'Chìa tổng', 'mở được mọi cửa, không có ngày hết hạn.', { y: .35, x: .4 }), k.explain(temp, 'Chìa tạm', 'chỉ mở “Tiệm thật”, xong việc là hết hạn.', { y: .35, x: .4 })];
    const reset = () => {
      const big = mode === 'big'; leaf.forEach((g, i) => { loot[i].visible = false; g.rotation.y = 0; g.position.x = DX(i) - .71; k.state(g.userData.d, null); }); lamp.forEach(m => { m.material.color.set(C.steel); m.material.emissive.set('#000'); });
      ci.position.x = -4.2; idp.position.x = -3.6; master.visible = big; temp.visible = card.visible = box.visible = false; keyL[0].show(big).text('Chìa tổng').cls('yel'); keyL[1].show(false).text('Chìa tạm').cls('good'); k.state(temp, null); master.position.set(-4.5, Y + 2.35, -1.1); temp.position.set(-3.9, Y + 1.5, 2.1); [master, temp].forEach(q => { q.rotation.set(0, 0, 0); }); card.position.set(-4.1, Y + 1.7, -.7);
      k.state(idp, big ? 'dim' : null); idpL.text(big ? 'Chưa dùng tới' : 'Bàn phát thẻ').cls(big ? 'off' : ''); thief.position.set(5.9, Y, 2.2); thief.rotation.y = -1; thief.visible = false; thiefL.show(false).text('Kẻ gian').cls('hot'); k.stat('open', '0/4'); k.stat('life', big ? 'không hết hạn' : '–', big ? 'bad' : ''); k.stat('fix', '–');
    };
    const light = (i, c) => { lamp[i].material.color.set(c); lamp[i].material.emissive.set(c); lamp[i].material.emissiveIntensity = .5; };
    const swing = async (i, on, ms = 380) => { if (on) loot[i].visible = true; await k.move(leaf[i], { ry: on ? -1.9 : 0 }, ms, on ? k.ease.out : k.ease.io); loot[i].visible = on; };
    const steal = () => k.run(async () => {
      reset(); const big = mode === 'big', q = key(), live = big || !late;
      if (big) { k.note('Ra bản: CI lấy chìa tổng mở cửa “Tiệm thật”. Xong lại treo chìa về chỗ cũ.'); }
      else { k.note('CI trình thẻ: “tôi là việc ra bản của kho này”. Bàn phát thẻ xem rồi đưa chìa tạm.'); card.visible = true; await k.hop(card, { x: -3.75, y: Y + 1.4, z: 1.9 }, .5, 650); k.shake(idp, 250, .04); await k.wait(250); card.visible = false; temp.visible = true; keyL[1].show(true); k.stat('life', 'một job', 'good'); k.puff([-3.7, 1.6, 2.1], { n: 8, color: C.mint }); await k.wait(250); }
      await k.hop(q, { x: DX(1) - .5, y: Y + 1.15, z: DZ + 1 }, .5, 700); await swing(1, true); light(1, C.mint); box.visible = true; box.position.set(-3.2, Y, -.6); await k.hop(box, { x: DX(1), y: Y, z: DZ + .5 }, .8, 500); await k.wait(150); box.visible = false; swing(1, false); lamp[1].material.color.set(C.steel); lamp[1].material.emissive.set('#000');
      await k.hop(q, big ? { x: -4.5, y: Y + 2.35, z: -1.1 } : { x: -3.7, y: Y + 1.9, z: -.3 }, .5, 600);
      if (late) { if (!big) { k.state(temp, 'dead'); keyL[1].text('Hết hạn').cls('off'); } k.note(big ? 'Qua hôm sau, chìa tổng vẫn treo ở đó, vẫn mở được mọi cửa.' : 'Việc xong là chìa tắt. Qua hôm sau nó chỉ còn là miếng sắt.', big ? 'bad' : ''); await k.wait(1300); }
      thief.visible = true; thiefL.show(true); k.note('Một bước CI mượn của người ngoài bị sửa lén. Chìa lọt vào tay kẻ gian.', 'bad'); await k.move(thief, { x: -2.6, z: .5 }, 700); await k.hop(q, { x: -2.9, y: Y + 2, z: .6 }, .5, 350); let n = 0;
      for (let i = 0; i < 4; i++) {
        thief.rotation.y = Math.PI - .3; await Promise.all([k.move(thief, { x: DX(i) - .1, z: DZ + 1.55 }, 420), k.move(q, { x: DX(i) - .45, y: Y + 1.95, z: DZ + 1.6 }, 420)]);
        if (live && (big || i === 1)) { n++; light(i, C.red); k.stat('open', `${n}/4`, 'bad'); await swing(i, true, 300); k.puff([DX(i), 1.2, DZ + .5], { n: 8, color: C.red }); }
        else { light(i, C.mint); k.shake(leaf[i], 260, .04); if (!i) k.note(live ? 'Cửa “Kho hộp” không nhận chìa này. Thử cửa kế.' : 'Tra vào ổ nào cũng không xoay.'); await k.wait(300); }
      }
      if (live) k.state(thief, null); thief.rotation.y = 0; k.stat('open', `${n}/4`, n > 1 ? 'bad' : n ? 'warn' : 'good'); k.stat('fix', big ? '~5 ngày' : n ? '~20 phút' : '0 phút', big ? 'bad' : 'good');
      if (!big && live) { await k.wait(450); k.state(temp, 'dead'); keyL[1].text('Hết hạn').cls('off'); await swing(1, false); }
      k.note(big ? 'Một chìa lộ là mất cả bốn cửa, và mất tới khi có người phát hiện rồi đổi hết khóa.' : n ? 'Lọt đúng một cửa, trong chốc lát, rồi chìa tắt. Đau, nhưng không mất cả tiệm.' : 'Bốn cửa đều không nhúc nhích. Kẻ gian cầm một cái chìa vô dụng.', big ? 'bad' : 'good');
    });
    reset();

    return {
      fit: { center: [.1, 1.25, -.1], box: [10.6, 3, 4.6], az: .1, pol: 1.08, tall: { center: [.1, 1.2, .1], box: [10.4, 3.1, 4.8], az: 0, pol: 1 } },
      stats: [['open', 'Cửa bị mở'], ['life', 'Chìa sống'], ['fix', 'Dọn hậu quả']],
      controls: [
        { type: 'seg', id: 'mode', options: [['big', 'Chìa tổng để sẵn'], ['temp', 'Chìa tạm, một cửa']], value: 'big' },
        { type: 'btn', id: 'go', label: 'Kẻ gian lấy chìa', main: true },
        { type: 'seg', id: 'late', label: 'Kẻ gian dùng chìa lúc nào', options: [['now', 'Dùng ngay'], ['late', 'Để hôm sau']], value: 'now' },
      ],
      hello: 'CI giữ sẵn chìa tổng cho tiện. Bấm “Kẻ gian lấy chìa” xem mất mấy cửa.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note(v === 'big' ? 'Một chìa mở mọi cửa, treo sẵn trong CI, không bao giờ hết hạn.' : 'CI không giữ chìa. Mỗi việc xin một chìa, chỉ mở đúng một cửa.'); } if (id === 'late') { late = v === 'late'; k.run(async () => reset()); k.note(late ? 'Kẻ gian giữ chìa, hôm sau mới mang ra dùng.' : 'Kẻ gian vừa lấy được là dùng liền.'); } if (id === 'go') steal(); },
    };
  },
};
