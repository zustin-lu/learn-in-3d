// Một công thức, ba nơi cần bánh: mỗi nơi tự nướng lại thì ra ba cái khác nhau, nướng một lần rồi dán số thì nơi nào cũng đúng cái đã nếm.
import { makeNode } from '../world/models.js';

export default {
  real: 'Hộp bánh dán số',
  map: [['Nướng một mẻ', 'Build'], ['Bánh đóng hộp, dán số', 'Artifact, ví dụ v42'], ['Tủ cất hộp', 'Registry'], ['Dấu riêng của từng hộp', 'Digest (sha256)']],
  plain: 'Nếm cái bánh nào thì giao đúng cái bánh đó. Đừng nếm xong rồi nướng cái khác đem giao. Nướng một lần, bỏ hộp, dán số, rồi chuyền đúng cái hộp ấy tới tay khách.',
  kid: ['Cùng một công thức thì nướng lại cũng y vậy mà?',
    ['Không chắc đâu. Chiều nay tiệm đổi loại bột, nướng lại là ra cái bánh khác rồi.', '“À, nên phải giữ đúng cái đã nếm!”'],
    ['Không, build lại thì dependency có thể đổi version, nên digest sẽ khác lần trước.', '“Đi-giét là gì ạ?” Đúng hết, nhưng Na chỉ biết bột với trứng thôi. Nói chuyện đổi bột đi.'],
    ['Đúng rồi, chung một công thức thì nướng trăm lần đều giống hệt nhau từng chút một.', '“Vậy sao hôm qua bánh xẹp ạ?” Công thức giống, nhưng bột, lò và tay người thì khác.']],
  gaps: [
    ['Dán chữ “mới nhất” lên hộp có được không?', 'Chữ đó sáng dán hộp này, chiều dán hộp khác. Hỏi khách đang ăn hộp nào thì chịu.', 'Chọn “Nhãn latest”, bấm “Ra bản v42”.'],
    ['Sao biết cái hộp chưa bị đổi ruột?', 'Mỗi hộp có một dấu riêng, tính từ chính thứ bên trong. Đổi một chút là dấu khác ngay.', 'Chọn “Số v42”, bấm “Ra bản v42”.'],
    ['Hộp cũ giữ lại làm gì ạ?', 'Để hộp mới mà dở thì lấy ngay hộp cũ ra bày, khỏi phải nướng lại.'],
  ],
  when: ['App đi qua nhiều nơi trước khi tới khách', 'Cần biết chắc khách đang dùng bản nào', 'Muốn lùi về bản cũ mà khỏi build lại'],
  cost: ['Kho đầy dần, phải đặt hạn xóa bản cũ', 'Cấu hình phải để ngoài hộp, mỗi nơi một bộ', 'Phải có quy ước đánh số, và không ai ghi đè'],
  numbers: [['Số lần build cho một bản', '1'], ['GitHub giữ artifact mặc định', '90 ngày'], ['Số v2.4.1 đọc là', 'lớn, thêm, vá']],
  say: 'Tôi build đúng một lần, gắn số phiên bản rồi đẩy lên registry. Staging và production lấy cùng một digest, chỉ khác cấu hình. Nhờ vậy thứ khách dùng đúng là thứ đã test.',
  deep: [
    ['Tag “v42” có chắc không bao giờ đổi không?', 'Theo SemVer thì đã phát hành là không được sửa nội dung. Nhưng về kỹ thuật, tag của Docker vẫn trỏ sang image khác được. Muốn chắc thì ghi thẳng digest: image@sha256:…'],
    ['Artifact khác cache ở đâu?', 'Cache là đồ ít đổi và làm lại được, mất cũng không sao, ví dụ thư viện đã tải. Artifact là kết quả của job, giữ lại để chuyển cho bước sau hoặc để giao.'],
    ['Cùng một hộp, sao chạy được cả ở staging lẫn production?', 'Vì cấu hình để ngoài: địa chỉ database, khóa, tên miền nằm trong biến môi trường của từng nơi. Twelve-factor gọi build cộng cấu hình là một release.'],
  ],
  quiz: [
    { q: 'Staging xanh, production đỏ. Ra là mỗi nơi tự cài thư viện rồi tự build. Sửa gốc ở đâu?', a: ['Build một lần, hai nơi lấy chung một bản', 'Build lại ở production cho tới khi xanh', 'Thêm test ở production sau khi build'], ok: 0, why: 'Mỗi lần build có thể ra một kết quả khác. Chỉ có một bản thì thứ đã test mới là thứ khách dùng.' },
    { q: 'Hai server cùng chạy image “latest” mà ra hai kết quả. Vì sao?', a: ['Một server có đường mạng chậm hơn', 'Docker tự sửa nội dung image sau khi tải', 'Tải lúc khác nhau, nhãn đã trỏ sang image mới'], ok: 2, why: 'latest chỉ là một cái nhãn, ai đẩy bản mới là nhãn nhảy sang bản đó. Ghi số hoặc digest thì hết lệch.' },
    { q: 'Đã phát hành v2.4.1 rồi mới thấy một lỗi nhỏ. Làm gì?', a: ['Sửa rồi đẩy đè lên v2.4.1', 'Phát hành v2.4.2 có bản sửa', 'Xóa v2.4.1 rồi đẩy lại cùng số'], ok: 1, why: 'Có người đã tải v2.4.1 rồi. Đè lên là hai người cầm hai thứ khác nhau mà cùng một tên.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [-3.7, 0, 3.7], ZF = 2.2, put = (o, x, z, s = 1) => { o.position.set(x, Y, z); o.scale.setScalar(s); return o; };
    k.platform(11.4, 6.7, '#e9dcc6', Y);
    const ovens = X.map(x => put(makeNode(k, { k: 'build' }), x, -2.1, .92)), reg = put(makeNode(k, { k: 'registry' }), 0, -2.1, .98);
    const place = [put(makeNode(k, { k: 'test' }), X[0], .35, .92), put(makeNode(k, { k: 'staging' }), X[1], .35, .92), put(k.shop(C.pink, 'cake'), X[2], .25, .7)];
    const flour = [1, 2].map(i => { const f = put(k.crate(C.red, .42), X[i] + .05, -1.75); f.position.y = 1.36; return f; }), tagS = k.sign('', 1.9, .74, { bg: C.paper, size: .27 }); tagS.position.set(0, 2.35, -1.75);
    // Bục trước mỗi nơi: bánh đặt lên trên, dấu của bánh ghi phía trước
    k.build(X.flatMap(x => [[G.cyl(.62, .68, .26, 32), C.white, x, Y + .13, ZF], [G.cyl(.56, .56, .04, 32), C.wood, x, Y + .27, ZF]]));
    const mark = X.map(x => { const s = k.sign('', 1.5, .42); s.position.set(x, .42, ZF + .8); s.rotation.x = -.5; return s; });
    const cakes = [[C.pink], [C.pink, C.yellow], [C.pink, C.yellow, C.purple]].map(cs => cs.map(c => k.cake(c))), DIG = ['9f3a', '41c7', 'e80d'];
    const ovL = ovens.map((o, i) => k.explain(o, ['Lò sáng', 'Lò chiều', 'Lò tối'][i], () => mode === 'again' ? 'nướng lại từ công thức. Thư viện lúc này có khi đã khác lúc trước.' : 'chỉ nướng một lần cho mỗi bản, rồi cất vào kho.', { y: 2.15 }));
    const regL = k.explain(reg, 'Kho hộp', 'registry: giữ từng bản đã build, kèm nhãn và dấu riêng (digest).', { y: 2.75 });
    const NAME = ['CI nếm thử', 'Tiệm thử', 'Tiệm thật'], plL = place.map((o, i) => k.explain(o, NAME[i], ['nếm đạt mới được đi tiếp. Cái đã nếm là cái có dấu 9f3a.', 'staging: thử lại ở chỗ giống tiệm thật, khách chưa vào.', 'production: khách ăn đúng cái bánh nằm trên bục này.'][i], { y: [1.75, 1.85, 2.05][i] }));

    let mode = 'again';
    const reset = () => {
      const again = mode === 'again'; ovens.forEach((o, i) => { o.visible = again || !i; ovL[i].show(o.visible); }); ovL[0].text(again ? 'Lò sáng' : 'Lò nướng'); reg.visible = !again; regL.show(!again); tagS.visible = false; flour.forEach(f => { f.visible = false; });
      ovens.forEach((o, i) => { o.position.x = X[i]; }); place.forEach((p, i) => { k.state(p, null); p.position.x = X[i]; plL[i].text(NAME[i]).cls(''); }); cakes.flat().forEach(c => { c.visible = false; }); mark.forEach(s => { s.visible = false; });
      k.stat('n', 0); k.stat('same', '–'); k.stat('prod', '–');
    };
    let builds = 0; const bake = async (i, other) => { k.shake(ovens[i], 650, .05); k.puff([X[i] + .44, 2.1, -2.4], { n: 8, color: '#ffffff', g: -.4, spread: .3, up: .6 }); await k.wait(650); if (!other) k.stat('n', ++builds, builds > 1 ? 'warn' : ''); };
    // Đưa bánh kiểu c từ lò hoặc kho tới bục i, rồi so dấu với cái đã nếm
    const serve = async (i, c, from) => { const g = cakes[i][c]; g.position.set(from, 1.5, -1.3); g.visible = true; k.pop(g); await k.hop(g, { x: X[i], y: Y + .29, z: ZF }, 1.5, 720); mark[i].set('dấu ' + DIG[c], c ? C.red : C.mint, '#ffffff'); mark[i].visible = true; };
    const finish = c => { const ok = !c; k.state(place[2], ok ? null : 'hot'); if (!ok) k.shake(place[2]); plL[2].text(ok ? 'Đúng cái đã nếm' : 'Bánh lạ!').cls(ok ? 'good' : 'hot'); k.puff([X[2], 2.2, .8], { n: 16, color: ok ? [C.mint, C.yellow, C.pink] : C.red }); k.stat('prod', ok ? 'dấu 9f3a' : 'dấu ' + DIG[c], ok ? 'good' : 'bad'); };
    const release = () => k.run(async () => {
      reset(); builds = 0;
      if (mode === 'again') {
        k.note('Buổi sáng: CI nướng một cái, nếm thấy ngon.'); await bake(0); await serve(0, 0, X[0]); plL[0].text('Nếm: đạt').cls('good'); k.stat('same', '1/1', 'good'); await k.wait(400);
        flour.forEach(f => { f.visible = true; k.pop(f); }); k.note('Buổi chiều: thư viện ra bản mới, như tiệm đổi loại bột. Tiệm thử nướng lại.'); await k.wait(500); await bake(1); await serve(1, 1, X[1]); plL[1].text('Hơi khác').cls('yel'); k.stat('same', '1/2', 'warn'); await k.wait(400);
        k.note('Buổi tối: tiệm thật lại nướng thêm lần nữa.'); await bake(2); await serve(2, 2, X[2]); k.stat('same', '1/3', 'bad'); finish(2); await k.wait(300); k.note('Ba lần nướng ra ba cái bánh. Cái khách ăn chưa có ai nếm.', 'bad'); return;
      }
      const num = mode === 'ver', T = (a, b) => { tagS.set(b ? `v42: 9f3a\nv43: 41c7` : a); tagS.visible = true; k.puff([0, 2.4, -1.5], { n: 6, color: C.yellow }); };
      k.note(num ? 'Nướng đúng một lần, dán số v42, cất vào kho.' : 'Nướng một lần, dán nhãn “latest” (mới nhất), cất vào kho.'); await bake(0); T(num ? 'v42: 9f3a' : 'latest: 9f3a'); await k.wait(500);
      await serve(0, 0, 0); plL[0].text('Nếm: đạt').cls('good'); k.stat('same', '1/1', 'good'); await serve(1, 0, 0); plL[1].text('Thử: đạt').cls('good'); k.stat('same', '2/2', 'good'); await k.wait(300);
      k.note(num ? 'An đẩy bản khác lên, bản đó mang số v43. Số v42 vẫn chỉ đúng hộp cũ.' : 'An đẩy bản khác lên. Nhãn “latest” nhảy sang hộp mới, không ai hay.', num ? '' : 'bad'); await bake(0, true); num ? T('', true) : T('latest: 41c7'); await k.wait(700);
      await serve(2, num ? 0 : 1, 0); k.stat('same', num ? '3/3' : '2/3', num ? 'good' : 'bad'); finish(num ? 0 : 1); await k.wait(300);
      k.note(num ? 'Ba nơi, một dấu. Thứ khách nhận đúng là thứ đã nếm.' : 'Tiệm thật lấy “latest” và nhận hộp của An, chưa ai nếm. Nhãn phải là số cố định.', num ? 'good' : 'bad');
    });
    reset();

    return {
      fit: { center: [0, 1, .1], box: [10.6, 2.9, 6.2], az: .08, pol: .94, tall: { box: [10.2, 2.8, 6], az: 0, pol: .82 } },
      stats: [['n', 'Lần nướng v42'], ['same', 'Giống bản thử'], ['prod', 'Khách nhận']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Cách giao bánh', options: [['again', 'Build lại mỗi nơi'], ['latest', 'Nhãn latest'], ['ver', 'Số v42']], value: 'again' },
        { type: 'btn', id: 'go', label: 'Ra bản v42', main: true },
      ],
      hello: 'Mỗi nơi đang tự nướng lại từ cùng một công thức. Bấm “Ra bản v42” rồi so ba cái bánh.',
      on(id, v) { if (id === 'go') return release(); mode = v; k.run(async () => reset()); k.note({ again: 'Nơi nào cần thì nơi đó tự build từ code.', latest: 'Build một lần, nhưng hộp chỉ dán chữ “mới nhất”.', ver: 'Build một lần, mỗi hộp một số, không bao giờ dán lại.' }[v]); },
    };
  },
};
