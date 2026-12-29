// Gửi mỗi code thì máy nào cài khác là hỏng. Gửi cả thùng đủ đồ nghề thì ba máy ra một vị, và thùng xếp lớp nên sửa code chỉ làm lại lớp trên.
import { makeNode } from '../world/models.js';

export default {
  real: 'Bánh kèm cả bếp',
  map: [['Công thức', 'Code của app'], ['Cỡ lò, loại bột', 'Node 22, thư viện hệ thống'], ['Thùng bánh kèm cái lò nhỏ', 'Container image'], ['Từng lớp xếp trong thùng', 'Layer của image']],
  plain: 'Bánh nướng ở nhà An thì nở, đem công thức sang bếp khác lại xẹp, vì lò khác nhau. Nên An gói luôn cái lò nhỏ với bột vào thùng. Mang đi đâu, bánh cũng ra y như ở nhà An.',
  kid: ['Sao không bảo bếp kia mua lò giống nhà An ạ?',
    ['Hôm nay giống, mai lại lệch chỗ khác. Mang theo lò thì khỏi trông vào bếp người ta.', '“Giống đi ngủ nhờ mang theo gối của mình!”'],
    ['Vì đồng bộ server bằng tay sẽ lệch dần, còn container đóng gói luôn cả runtime.', '“Răn-tham là gì ạ?” Đúng đấy, nhưng Na chỉ thấy bánh xẹp thôi. Nói về cái lò đi.'],
    ['Vì lò nhà An là lò tốt nhất, nướng bằng lò khác thì bánh không bao giờ chín nổi.', '“Thế bếp khác đừng nướng nữa ạ?” Lò An không tốt hơn. Chỉ là bánh này cần đúng một kiểu lò.']],
  gaps: [
    ['Gói cả lò thì thùng nặng lắm?', 'Nặng hơn thật. Nên xếp thành từng lớp, lớp nào chưa đổi thì dùng lại, khỏi làm lại cả thùng.', 'Chọn “Gửi container”, bấm “Sửa một dòng code”.'],
    ['Mỗi thùng là một căn bếp riêng hẳn ạ?', 'Gần vậy. Các thùng vẫn chung điện nước của tòa nhà, nên nhẹ hơn xây hẳn một căn bếp mới.'],
    ['Bỏ luôn chìa khóa nhà vào thùng cho tiện?', 'Đừng. Ai nhận thùng cũng mở ra xem được. Chìa thì đưa riêng, lúc nào cần mới đưa.'],
  ],
  when: ['Cùng một app chạy ở laptop, máy CI và server', 'Mỗi app cần một phiên bản Node, Python khác nhau', 'Muốn bật thêm máy nhanh lúc đông khách'],
  cost: ['Image phình to nếu không dọn đồ thừa', 'Phải vá cả phần hệ điều hành nằm trong image', 'Dùng chung nhân với máy chủ, cách ly kém máy ảo'],
  numbers: [['Mỗi lệnh trong Dockerfile là', '1 lớp'], ['Một lớp đổi thì làm lại', 'lớp đó và mọi lớp trên nó'], ['Không ghi nhãn, Docker hiểu là', 'latest']],
  say: 'Tôi đóng app cùng đúng phiên bản Node và thư viện hệ thống vào một image. CI test image nào thì server chạy đúng image đó, nên hết chuyện máy tôi chạy được mà server thì không.',
  deep: [
    ['Container khác máy ảo thế nào?', 'Các container dùng chung nhân hệ điều hành của máy chủ nên nhẹ. Máy ảo khởi động cả hệ điều hành riêng, nặng hơn nhưng cách ly chặt hơn.'],
    ['Vì sao chép package.json trước, chép code sau?', 'Một lớp đổi thì mọi lớp sau nó phải làm lại. Code đổi cả ngày, danh sách thư viện thì ít. Để code sau cùng thì lớp cài thư viện được dùng lại.'],
    ['Làm sao cho image nhỏ lại?', 'Multi-stage build: chặng đầu để build, chặng cuối chỉ chép kết quả sang. Trình biên dịch và đồ nghề không theo vào image đem giao.'],
  ],
  quiz: [
    { q: 'App chạy tốt trên laptop An, lên server báo thiếu một thư viện hệ thống. Cách sửa tận gốc?', a: ['Cài tay thư viện đó lên server', 'Đóng app và thư viện vào một image', 'Nhờ An gửi lại bản code mới nhất'], ok: 1, why: 'Cài tay thì lần sau lại thiếu thứ khác. Image mang theo mọi thứ app cần nên không trông vào máy nữa.' },
    { q: 'Sửa một dòng code mà build image lại mất 6 phút cài thư viện. Đổi gì trong Dockerfile?', a: ['Chép danh sách thư viện và cài trước, chép code sau', 'Chép toàn bộ code lên đầu rồi mới cài thư viện', 'Đổi nhãn image từ v42 sang latest cho nhanh'], ok: 0, why: 'Code để sau cùng thì sửa code chỉ làm lại lớp cuối. Lớp cài thư viện nằm trước nó được dùng lại.' },
    { q: 'Cần chạy code của người lạ, cách ly thật chặt kể cả khi nhân hệ điều hành có lỗ hổng. Container thường đủ chưa?', a: ['Đủ, mỗi container có nhân riêng', 'Đủ, miễn là mỗi người một image', 'Chưa, vì chúng dùng chung một nhân'], ok: 2, why: 'Container trên cùng một máy dùng chung nhân. Cần tường dày hơn thì dùng máy ảo.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [-.75, 1.95, 4.65], ZF = 1.75, ST = [-4.05, -.2];
    k.platform(12, 5.9, '#eadcc4', Y);
    // Ba máy: laptop của An, máy CI, server. Bảng phía trước ghi máy đó đang cài gì
    const desk = k.group(k.build([[G.box(1.7, .1, 1.1, .04), C.wood, 0, .7, .1], ...[[-.72, -.3], [.72, -.3], [-.72, .5], [.72, .5]].map(([x, z]) => [G.box(.1, .66, .1, .02), C.woodDark, x, .35, z])])), lap = k.laptop(), an = k.person(C.mint); desk.add(lap, an); lap.position.set(0, .75, .1); lap.scale.setScalar(.95); an.position.set(-1.1, 0, .25); an.rotation.y = .7;
    const ms = [desk, makeNode(k, { k: 'ci' }), makeNode(k, { k: 'server' })]; ms.forEach((m, i) => m.position.set(X[i], Y, -.9));
    const has = X.map(x => { const s = k.sign('', 1.5, .4, { size: .24 }); s.position.set(x, .42, .55); s.rotation.x = -.45; return s; });
    const NAME = ['Máy An', 'Máy CI', 'Server'], NODE = [22, 22, 18], msL = ms.map((m, i) => k.explain(m, NAME[i], ['An viết app ở đây, máy đang cài Node 22.', 'nơi test chạy, cũng cài Node 22.', 'cài từ năm ngoái, vẫn là Node 18. Không ai để ý.'][i], { y: [1.75, 2, 2.15][i] }));
    // Chồng lớp bên trái: dưới là thứ ít đổi, trên cùng là code
    const LAY = [['Hệ điều hành', C.steel], ['Node 22', C.sky], ['Thư viện', C.wood], ['Code', C.yellow]], lay = LAY.map(([t, c]) => { const m = k.mesh(G.box(2.3, .4, 1.5, .06), c), s = k.sign(t, 2, .32, { bg: 'none', size: .23 }); s.position.set(0, 0, .77); m.add(s); m.userData.s = s; k.tap(m, () => k.note(`${t}: ${['đáy thùng, gần như không đổi.', 'đúng phiên bản app cần, không nhờ máy bên dưới.', 'đồ mua ngoài, lâu lâu mới đổi.', 'thứ bạn sửa mỗi ngày, nên xếp trên cùng.'][LAY.findIndex(l => l[0] === t)]}`)); return m; });
    const spot = k.group(); spot.position.set(ST[0], Y, ST[1]); const stL = k.explain(spot, 'Code', () => box ? 'container image: app và mọi thứ nó cần, xếp thành từng lớp.' : 'chỉ có công thức. Chạy bằng Node nào là tùy máy bên kia.', { y: 2.3 });
    const imgs = X.map(() => { const g = makeNode(k, { k: 'image' }); g.visible = false; return g; }), notes = X.map(() => { const m = k.mesh(G.box(.8, .16, .6, .04), C.yellow); m.visible = false; return m; });
    const good = X.map(() => k.cake(C.pink)), flat = k.cake(C.pink), sad = k.group(flat); flat.scale.set(1.15, .32, 1.15);

    let box = false, first = true;
    const reset = () => {
      lay.forEach((m, i) => { m.visible = box || i === 3; m.position.set(ST[0], Y + (box ? .24 + i * .44 : .24), ST[1]); m.rotation.set(0, 0, 0); m.material.color.set(LAY[i][1]); m.material.emissive.set('#000'); m.userData.s.set(LAY[i][0]); });
      stL.text(box ? 'Thùng 4 lớp' : 'Code').cls(''); stL.y = box ? 2.35 : 1.05; stL.k = '';
      ms.forEach((m, i) => { k.state(m, null); m.position.x = X[i]; msL[i].text(NAME[i]).cls(''); has[i].set('có Node ' + NODE[i], C.white, C.navy).position.set(X[i], .42, .55); }); [...imgs, ...notes, ...good, sad].forEach(o => { o.visible = false; });
      k.stat('ok', '–'); k.stat('node', '–'); k.stat('lay', '–');
    };
    const send = async () => {
      const list = box ? imgs : notes; list.forEach((o, i) => { o.position.set(ST[0], Y + (box ? 1.2 : .5), ST[1] + .3); if (box) k.pop(o, 0, .62); o.visible = true; k.hop(o, { x: X[i], y: Y + (box ? 0 : .1), z: ZF }, 1.6, 850, i * 260); }); await k.wait(1500);
      let ok = 0;
      for (let i = 0; i < 3; i++) {
        const fine = box || NODE[i] === 22, c = fine ? good[i] : sad; if (box) has[i].set('hộp: Node 22', C.blue, '#ffffff').position.set(X[i], .36, 2.72); c.position.set(X[i], Y + (box ? .73 : .2), ZF); c.visible = true; k.pop(c, 0, fine ? .85 : 1);
        if (fine) { k.stat('ok', ++ok + '/3', 'good'); msL[i].text('Chạy tốt').cls('good'); k.puff([X[i], 1.4, ZF], { n: 8, color: [C.mint, C.yellow] }); }
        else { k.state(ms[i], 'hot'); k.shake(ms[i]); has[i].set('có Node 18', C.red, '#ffffff'); msL[i].text('Không chạy').cls('hot'); k.stat('ok', ok + '/3', 'bad'); k.puff([X[i], 1.2, ZF], { n: 12, color: C.red }); }
        if (i === 2) k.stat('node', box ? '22, trong hộp' : '18', box ? 'good' : 'bad'); await k.wait(520);
      }
    };
    const run = () => k.run(async () => {
      reset();
      if (!box) { k.note('Gửi mỗi công thức. Máy nào nướng bằng lò của máy đó.'); await send(); k.note('App cần Node 22, server chỉ có 18. Cùng một code mà ở đó thì hỏng.', 'bad'); return; }
      k.note('Xếp hệ điều hành, Node, thư viện, code thành một thùng.'); lay.forEach(m => { m.visible = false; }); for (let i = 0; i < 4; i++) { const y = lay[i].position.y; lay[i].position.y = y + 1.2; lay[i].visible = true; await k.move(lay[i], { y }, 260); } k.stat('lay', '4/4'); first = false;
      await send(); k.note('Ba máy cùng mở một thùng, chạy cùng Node 22. Máy bên dưới cài Node nào cũng được.', 'good');
    });
    const edit = () => k.run(async () => {
      reset(); const m = lay[3], y = m.position.y;
      if (!box) { k.note('Sửa code rồi gửi lại. Nhưng chỗ sai đâu nằm trong code.'); await k.hop(m, { y }, .6, 500); await send(); k.note('Sửa code mấy cũng vậy, server vẫn là Node 18. Chọn “Gửi container” thử.', 'bad'); return; }
      if (first) { k.note('Chưa đóng thùng lần nào. Bấm “Chạy ở 3 máy” trước đã.'); return; }
      k.note('Sửa một dòng code: chỉ lớp trên cùng phải làm lại.'); await k.move(m, { y: y + 1.1, rz: .12 }, 450); m.material.color.set(C.orange); m.userData.s.set('Code mới'); k.puff([ST[0], y + 1.2, ST[1]], { n: 10, color: C.orange }); await k.wait(300); await k.move(m, { y, rz: 0 }, 400);
      for (let i = 0; i < 3; i++) { lay[i].userData.s.set(LAY[i][0] + ': dùng lại'); lay[i].material.emissive.set(C.mint); lay[i].material.emissiveIntensity = .28; await k.wait(180); } k.stat('lay', '1/4', 'good'); await k.wait(500);
      await send(); k.note('Ba lớp dưới dùng lại nguyên. Vì vậy thứ hay đổi thì xếp trên cùng.', 'good');
    });
    reset();

    return {
      fit: { center: [-.1, 1, .15], box: [11.6, 2.6, 5.2], az: .1, pol: 1.02, tall: { box: [11.6, 2.4, 5.2], az: 0, pol: .88 } },
      stats: [['ok', 'Máy chạy được'], ['node', 'Node ở server'], ['lay', 'Lớp làm lại']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Gửi gì đi', options: [['code', 'Chỉ gửi code'], ['box', 'Gửi container']], value: 'code' },
        { type: 'btn', id: 'go', label: 'Chạy ở 3 máy', main: true },
        { type: 'btn', id: 'edit', label: 'Sửa một dòng code' },
      ],
      hello: 'Cùng một công thức, gửi cho ba máy. Bấm “Chạy ở 3 máy” xem máy nào ra bánh xẹp.',
      on(id, v) { if (id === 'go') return run(); if (id === 'edit') return edit(); box = v === 'box'; k.run(async () => reset()); k.note(box ? 'Đóng app cùng mọi thứ nó cần vào một thùng.' : 'Chỉ gửi code, còn Node thì dùng cái máy bên kia có sẵn.'); },
    };
  },
};
