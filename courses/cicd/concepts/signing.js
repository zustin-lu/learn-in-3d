// Hộp bánh bị tráo giữa đường. Số trên hộp vẫn y nguyên, chỉ con tem mới nói được hộp nào là thật.
import { makeNode } from '../world/models.js';

export default {
  real: 'Tem trên hộp sữa',
  map: [['Tem niêm phong', 'Chữ ký số trên artifact'], ['Dấu riêng của cái hộp', 'Digest (sha256)'], ['Dòng “làm ở đâu, bếp nào”', 'Provenance: commit nào, máy nào build'], ['Người soi tem ở cửa', 'Kiểm chữ ký trước khi deploy']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bánh nướng xong, bếp đóng hộp rồi dán con tem riêng, trên tem ghi bếp nào, theo công thức nào. Ai mở hộp hay tráo hộp là tem không khớp nữa. Cô bán hàng soi tem trước, không khớp thì không bày.',
  kid: ['Trên hộp có ghi số rồi, cần tem làm gì nữa ạ?',
    ['Vì số thì ai viết lên cũng được. Con tem thì chỉ bếp mình mới làm ra được.', '“Na cũng viết số 90 lên hộp được nè!”'],
    ['Vì tag sửa được, còn signature gắn với digest nên đổi một byte là lộ ngay.', '“Đai-gét là cái gì ạ?” Đúng, mà Na không biết byte là gì. Đố Na viết số 90 lên một cái hộp khác đi.'],
    ['Vì dán tem vào thì bánh bên trong sẽ ngon hơn và để được lâu hơn hẳn.', '“Vậy dán hai cái cho ngon gấp đôi ạ?” Không. Tem chỉ nói bánh của ai, không làm bánh ngon.']],
  gaps: [
    ['Có tem mà cô bán hàng quên soi thì sao ạ?', 'Thì như không có. Tem chỉ có ích khi có người soi ngay trước lúc bày ra.', 'Chọn “Có tem, không soi”, bấm “Giao hộp v90”.'],
    ['Hộp có tem thật thì bánh chắc chắn ngon hả cô?', 'Không. Tem chỉ nói đúng là bánh của bếp mình. Bếp mình nướng mặn thì vẫn mặn.', 'Chọn “Hàng thật, có lỗi”, bấm “Giao hộp v90”.'],
    ['Kẻ xấu tự làm một con tem giả thì sao?', 'Nó thiếu con dấu của bếp nên tem làm ra không khớp. Vì vậy con dấu phải giữ rất kỹ.'],
  ],
  when: ['Bản build đi qua kho chung, nhiều người vào được', 'Khách hàng hoặc luật đòi chứng minh nguồn gốc phần mềm', 'Phát hành phần mềm cho người ngoài tải về'],
  cost: ['Phải kiểm ở cửa vào production, ký không thì vô ích', 'Khóa ký dài hạn mà lộ thì tem giả thành tem thật', 'Lúc chữa cháy, bản build tay không có tem sẽ bị chặn'],
  numbers: [['SLSA mức 1', 'có lai lịch, vẫn làm giả được'], ['SLSA mức 2', 'dịch vụ build tự ký lai lịch'], ['SLSA mức 3', 'chống can thiệp lúc đang build'], ['GitHub attestation', 'đạt sẵn mức 2']],
  say: 'CI build xong thì ký image theo digest và kèm provenance: commit nào, workflow nào. Trước khi chạy, cụm máy kiểm chữ ký, không khớp thì từ chối. Chữ ký nói đúng nguồn, còn chất lượng vẫn là việc của test.',
  deep: [
    ['Ký mà không phải giữ khóa thì làm thế nào?', 'Cosign có kiểu keyless: job chứng minh mình là ai qua OIDC, Fulcio cấp một chứng chỉ ngắn hạn cho cái khóa dùng một lần, còn Rekor ghi lại vào sổ công khai để ai cũng tra được.'],
    ['Provenance khác chữ ký ở đâu?', 'Chữ ký trả lời “có đúng hàng của mình không, có bị sửa không”. Provenance kể lai lịch: ai build, bằng quy trình nào, từ những đầu vào nào. Provenance cũng phải được ký, không thì ai viết cũng được.'],
    ['Vì sao deploy nên ghi digest thay vì tag?', 'Tag của image trỏ lại được, hôm nay v90 là cái này, mai là cái khác. Digest (@sha256:…) tính ra từ nội dung nên lần nào kéo về cũng đúng một cái.'],
  ],
  quiz: [
    { q: 'Kẻ gian vào được kho image, đẩy đè lên tag v90. Cái gì cứu bạn?', a: ['Đặt số phiên bản dài và khó đoán hơn', 'Quét lỗ hổng của image mỗi tuần', 'Kiểm chữ ký theo digest trước khi chạy'], ok: 2, why: 'Tag ai có quyền ghi cũng đổi được. Đổi nội dung là đổi digest, chữ ký cũ không khớp nữa.' },
    { q: 'Image có chữ ký hợp lệ của CI nhà bạn mà chạy lên vẫn sập. Vì sao?', a: ['Chữ ký chỉ chứng minh nguồn gốc', 'Chữ ký đã hết hạn sử dụng', 'Có người giả được chữ ký'], ok: 0, why: 'Tem đúng nghĩa là đúng hộp do CI làm ra. Code có lỗi thì hộp thật vẫn có lỗi.' },
    { q: 'Đội bạn ký mọi image nhưng không nơi nào kiểm. Lợi ích hiện tại?', a: ['Kẻ gian thấy có tem nên không dám tráo', 'Gần như bằng không, cho tới khi có chỗ kiểm', 'Image an toàn hơn nhờ đã được mã hóa'], ok: 1, why: 'Ký không che nội dung và cũng không tự chặn gì cả. Phải có cửa từ chối image không khớp.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, Z = .95, BY = Y + .52, H = Math.PI / 2;
    k.platform(11.2, 6, '#f1e2c8', .14);
    const oven = makeNode(k, { k: 'build' }); oven.position.set(-4.35, Y, -1.1); const stamp = makeNode(k, { k: 'seal' }); stamp.position.set(-1.95, Y, -.85); stamp.scale.setScalar(1.1); const store = makeNode(k, { k: 'registry' }); store.position.set(.55, Y, -1.15);
    const belt = k.build([[G.box(6.9, .14, 1.05, .05), C.dark, 0, .43, 0], [G.box(6.9, .1, .08, .03), C.yellow, 0, .5, .54], [G.box(6.9, .1, .08, .03), C.yellow, 0, .5, -.54], ...[-3.1, -1, 1, 3.1].map(x => [G.box(.14, .38, .9, .03), C.steel, x, .2, 0])]); belt.position.set(-1.6, Y, Z);
    const shop = k.shop(C.pink, 'cake'); shop.scale.setScalar(.84); shop.position.set(4.1, Y, .1); shop.rotation.y = -.25;
    // Cửa vào tiệm: có thanh chắn và kính soi
    const door = k.build([[G.box(.26, 2, .26, .05), C.white, 0, 1, -.85], [G.box(.26, 2, .26, .05), C.white, 0, 1, .85], [G.box(.34, .3, 2, .07), C.blue, 0, 2.05, 0]]); door.position.set(2.15, Y, Z);
    const lens = k.build([[G.torus(.3, .06), C.steel, 0, 0, 0, { f: 'metal' }], [G.cyl(.28, .28, .03, 24), C.sky, 0, 0, 0, { rx: H, f: 'glass' }], [G.cyl(.05, .06, .4, 12), C.red, .3, -.36, 0, { rz: .7 }]]); const lamp = k.mesh(G.sph(.13), C.steel); lamp.position.set(2.15, Y + 2.33, Z); const arm = k.build([[G.box(.1, .12, 1.5, .03), C.red, 0, 0, .72], [G.box(.11, .13, .26, .03), '#ffffff', 0, 0, .5], [G.box(.11, .13, .26, .03), '#ffffff', 0, 0, 1.05]]); arm.position.set(2.15, Y + .95, Z - .75);
    const thief = makeNode(k, { k: 'thief' }); thief.scale.setScalar(1.15);
    const mkBox = () => { const g = k.group(k.crate(C.wood, .82)), s = k.sign('v90', .5, .3); s.position.set(-.13, .56, .425); g.add(s); return g; };
    const mkSeal = (c, ok) => k.build([[G.cyl(.19, .19, .05, 24), c, 0, 0, 0, { rx: H }], ...(ok ? [[G.box(.06, .13, .03, .01), C.white, -.05, -.015, .03, { rz: .8 }], [G.box(.06, .22, .03, .01), C.white, .04, .02, .03, { rz: -.6 }]] : [[G.box(.22, .05, .03, .01), C.white, 0, 0, .03]])]);
    const real = mkBox(), fake = mkBox(), sealR = mkSeal(C.mint, true), sealF = mkSeal(C.orange, false); [[real, sealR], [fake, sealF]].forEach(([b, q]) => { b.add(q); q.position.set(.22, .24, .43); }); const rot = k.build([[G.box(.5, .5, .5, .06), C.red, 0, .25, 0], [G.sph(.08), C.dark, -.12, .32, .24], [G.sph(.08), C.dark, .12, .32, .24]]);

    let mode = 'none', what = 'swap';
    k.explain(oven, 'Máy build', 'nướng và đóng hộp v90 từ đúng công thức trong kho code.', { y: 2.2 });
    const stampL = k.explain(stamp, 'Máy niêm phong', 'dán chữ ký tính từ nội dung hộp, ghi thêm commit nào, máy nào build.', { y: 1.95 }), storeL = k.explain(store, 'Kho', 'mọi hộp nằm ở đây chờ giao. Ai có quyền ghi thì đổi được hộp.', { y: 2 }), doorL = k.explain(door, 'Cửa vào tiệm', 'soi tem rồi mới mở. Không khớp thì hộp đứng ngoài.', { y: 2.55 }), shopL = k.explain(shop, 'Tiệm thật', 'chạy bất cứ hộp nào lọt qua cửa.', { y: 2.75 }), thiefL = k.label(thief, 'Kẻ gian', { y: 1.3, tone: 'hot' }), boxL = k.label(real, '', { y: -.5, z: .5 });
    const glow = c => { lamp.material.color.set(c || C.steel); lamp.material.emissive.set(c || '#000'); lamp.material.emissiveIntensity = .5; };
    const reset = () => {
      const seal = mode !== 'none', look = mode === 'check'; k.state(stamp, seal ? null : 'dim'); stampL.text(seal ? 'Máy niêm phong' : 'Chưa niêm phong').cls(seal ? '' : 'off'); lens.visible = look; lens.position.set(2.0, Y + 1.5, Z + .5); doorL.text(look ? 'Cửa có soi tem' : 'Cửa không soi').cls(look ? '' : 'off');
      [real, fake].forEach(b => { b.visible = false; b.rotation.set(0, 0, 0); b.scale.setScalar(1); }); real.position.set(-4.35, BY, Z); fake.position.set(1, Y, 3.6); sealR.visible = false; sealF.visible = seal; rot.visible = false; arm.rotation.x = 0; glow(); thief.visible = false; thief.position.set(1.4, Y, 4.2); thiefL.show(false); boxL.show(false).cls(''); boxL.target = real; k.state(shop, null); shopL.text('Tiệm thật: v89').cls(''); storeL.text('Kho').cls('');
      shop.position.x = 4.1; stamp.position.x = -1.95; k.stat('run', 'v89'); k.stat('know', '–'); k.stat('from', '–');
    };
    const deliver = () => k.run(async () => {
      reset(); const seal = mode !== 'none', look = mode === 'check', swap = what === 'swap'; let b = real;
      k.note(swap ? 'Hộp v90 vừa đóng xong ở máy build, lên băng chuyền ra tiệm.' : 'Hộp v90 đúng là hàng của mình, nhưng công thức có một lỗi tính tiền.'); real.visible = true; k.pop(real); k.puff([-4.35, 1.3, Z], { n: 8, color: C.yellow }); await k.wait(550); await k.move(real, { x: -1.95 }, 750);
      if (seal) { k.shake(stamp, 350, .05); await k.wait(300); sealR.visible = true; k.puff([-1.8, 1.1, 1.5], { n: 8, color: C.mint }); boxL.text('Tem: commit 3f2a, máy CI').cls('good').show(true); k.note('Dán tem: chữ ký tính từ chính nội dung hộp, kèm lai lịch.'); await k.wait(1200); boxL.show(false); }
      await k.move(real, { x: .55 }, 700);
      if (swap) {
        thief.visible = true; thief.rotation.y = Math.PI; thiefL.show(true); k.note('Kẻ gian vào được kho, đặt hộp của nó vào chỗ hộp thật. Cũng ghi v90.', 'bad'); fake.visible = true; fake.position.set(.7, Y, 3.1); await Promise.all([k.move(thief, { x: 1.35, z: 2.2 }, 600), k.move(fake, { x: .4, z: 2.35 }, 600)]);
        k.hop(real, { x: 2.1, y: Y, z: 2.6 }, 1.1, 550); await k.hop(fake, { x: .55, y: BY, z: Z }, .8, 550); real.visible = false; b = fake; boxL.target = fake; storeL.text('Kho: v90 bị tráo').cls('hot'); k.note('Hộp giả nằm đúng chỗ hộp thật. Nhìn ngoài thì y hệt nhau.', 'bad'); await k.wait(400); k.move(thief, { x: 1.9, z: 4.4 }, 600).then(() => { thief.visible = false; thiefL.show(false); }); await k.wait(350);
      }
      await k.move(b, { x: 1.55 }, 450);
      if (look) {
        glow(C.yellow); k.note('Cửa soi tem, so với nội dung thật bên trong hộp.'); await k.move(lens, { x: 1.7, y: Y + 1.05, z: Z + .75 }, 350); await k.wait(700);
        if (swap) { glow(C.red); boxL.text('Tem không khớp').cls('hot').show(true); k.shake(b, 400, .06); k.stat('know', 'ngay ở cửa', 'good'); k.stat('from', 'không rõ', 'bad'); await k.wait(900); await k.move(b, { x: .7 }, 400); k.state(shop, 'good'); shopL.text('Tiệm vẫn chạy v89').cls('good'); k.stat('run', 'v89', 'good'); k.note('Số thì chép được, tem thì không. Hộp giả đứng ngoài, khách không hề hay biết.', 'good'); return; }
        glow(C.mint); boxL.text('Khớp: đúng hàng nhà').cls('good').show(true); k.stat('from', 'rõ', 'good'); await k.wait(800); boxL.show(false);
      }
      await k.move(arm, { rx: -1.35 }, 300); await k.hop(b, { x: 3.7, y: Y + .3, z: 1.35 }, .7, 600); b.visible = false; k.move(arm, { rx: 0 }, 300); if (!look) k.stat('from', seal ? 'có, không ai xem' : 'không có', 'bad');
      k.stat('run', 'v90'); shopL.text('Tiệm thật: v90').cls(''); k.puff([3.9, 1.6, 1.4], { n: 10, color: C.yellow }); k.note('Số khớp, cửa mở, tiệm bày ra bán.'); await k.wait(1100); k.state(shop, 'hot'); k.shake(shop);
      if (swap) { rot.position.set(3.2, Y, 1.9); rot.visible = true; k.pop(rot); shopL.text('Đang chạy hộp giả').cls('hot'); k.stat('run', 'hộp giả', 'bad'); k.stat('know', '~1 ngày', 'bad'); k.note(seal ? 'Tem có đó mà không ai soi, nên cũng như không có.' : 'Hộp giả chạy trong tiệm thật cả ngày. Nhìn số v90 thì chẳng ai nghi.', 'bad'); return; }
      shopL.text('v90 tính sai tiền').cls('hot'); k.stat('run', 'v90, có lỗi', 'bad'); k.stat('know', 'khách báo', 'warn'); k.note(look ? 'Tem đúng, hộp đúng, mà bánh vẫn dở. Tem nói hàng của ai, còn ngon dở là việc của test.' : 'Hàng thật mà vẫn lỗi. Chuyện này tem không giúp được, phải nhờ test.', 'bad');
    });
    reset();

    return {
      fit: { center: [0, 1.25, .2], box: [10.6, 3, 4.6], az: .1, pol: 1.05, tall: { center: [0, 1.1, .3], box: [10.4, 3.2, 4.8], az: 0, pol: .98 } },
      stats: [['run', 'Tiệm đang chạy'], ['know', 'Phát hiện'], ['from', 'Lai lịch']],
      controls: [
        { type: 'seg', id: 'mode', options: [['none', 'Không tem'], ['seal', 'Có tem, không soi'], ['check', 'Có soi tem']], value: 'none' },
        { type: 'btn', id: 'go', label: 'Giao hộp v90', main: true },
        { type: 'seg', id: 'what', label: 'Chuyện gì xảy ra', options: [['swap', 'Hộp bị tráo'], ['bug', 'Hàng thật, có lỗi']], value: 'swap' },
      ],
      hello: 'Có kẻ gian rình ở kho. Bấm “Giao hộp v90” xem tiệm thật chạy cái gì.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ none: 'Hộp chỉ có con số. Ai viết số lên hộp cũng được.', seal: 'Bếp có dán tem, nhưng ở cửa không ai soi.', check: 'Dán tem lúc build, soi tem trước khi chạy.' }[v]); } if (id === 'what') { what = v; k.run(async () => reset()); k.note(v === 'swap' ? 'Kẻ gian sẽ tráo hộp ở kho, giữ nguyên số v90.' : 'Không ai tráo gì cả, nhưng code của mình có một lỗi.'); } if (id === 'go') deliver(); },
    };
  },
};
