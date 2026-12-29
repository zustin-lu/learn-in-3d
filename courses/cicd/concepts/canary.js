// 100 khách thật: chọn mời bao nhiêu người sang bản mới, rồi so tỉ lệ lỗi hai bên trước khi mời thêm.
const FAIL = .2;

export default {
  real: 'Mời vài khách nếm thử',
  map: [['Vài khách nếm món mới', 'Nhóm canary, ví dụ 5%'], ['Những khách còn lại', 'Nhóm đối chứng, bản cũ'], ['So hai bên ai nhăn mặt nhiều hơn', 'So tỉ lệ lỗi, độ trễ'], ['Mời thêm từng đợt', 'Tăng dần 5%, 25%, 100%']],
  plain: 'Có món mới, đừng mời cả tiệm cùng nếm. Mời vài khách trước, rồi nhìn mặt họ xem có nhăn hơn khách ăn món cũ không. Ổn thì mời thêm. Dở thì chỉ vài người bị.',
  kid: ['Mình nếm kỹ rồi thì cần gì mời khách nếm nữa ạ?',
    ['Vì khách thật mỗi người một kiểu, mình ngồi trong bếp không nghĩ ra hết.', '“Như bạn Bi dị ứng đậu phộng!”'],
    ['Vì canary giới hạn blast radius khi bản mới có lỗi chỉ lộ ở production.', '“Ca-na-ry là con chim ạ?” Đúng, mà Na chưa hiểu. Kể người khách bị dị ứng đi.'],
    ['Vì khách nào nếm thử cũng sẽ khen ngon, nên tiệm mời để được nghe khen.', '“Lỡ họ chê thì sao ạ?” Mời là để biết họ có chê không, chứ không phải để nghe khen.']],
  gaps: [
    ['Vậy mời đúng một người thôi cho an toàn nhất nhỉ?', 'Một người thì chưa nói được gì. Người đó khen, biết đâu người thứ hai lại nhăn mặt.', 'Chọn “Tiệm vắng”, bấm “Mở bản mới”.'],
    ['Sao phải so với khách ăn món cũ?', 'Lỡ hôm đó trời nóng, ai cũng nhăn mặt thì sao. Có hai bên để so thì mới biết là tại món mới.'],
    ['Dở thì bao nhiêu người bị?', 'Chỉ những người được mời, mà cũng không phải ai trong đó cũng bị. Các bạn còn lại vẫn ăn món cũ.', 'Kéo xuống 5%, chọn “Bản mới lỗi 20%”, bấm “Mở bản mới”.'],
  ],
  when: ['Đủ đông khách để so sánh ra khác biệt', 'Thay đổi rủi ro mà test khó bắt hết', 'Đã có số liệu tách riêng cho từng bản'],
  cost: ['Hai bản chạy song song, phải hợp nhau', 'Ra bản lâu hơn, vì mỗi nấc phải chờ số liệu', 'Ít khách thì phải chờ lâu mới dám kết luận'],
  numbers: [['Nấc đầu hay chọn', '~1 tới 5%'], ['Canary 5%, bản mới lỗi 20%', 'cả tiệm lỗi 1%'], ['Mở luôn 100%', 'cả tiệm lỗi 20%'], ['Mỗi nấc theo dõi', '~vài phút tới vài giờ']],
  say: 'Tôi cho 5% lưu lượng vào bản mới, so tỉ lệ lỗi và độ trễ với nhóm còn ở bản cũ, vượt ngưỡng thì tự lùi, ổn thì tăng dần. Bản mới lỗi 20% thì cả hệ thống chỉ lỗi 1%. Ít khách quá thì tôi chờ lâu hơn hoặc dùng cách khác.',
  deep: [
    ['Vì sao phải nhìn riêng nhóm canary, không nhìn cả hệ thống?', 'Google SRE cảnh báo số trung bình cả dịch vụ che mất canary hỏng. Bản mới lỗi 20% ở 5% khách thì nhìn chung chỉ thấy 1%, dễ tưởng là bình thường.'],
    ['Ai quyết định lùi hay mở tiếp?', 'Nên để máy: đặt ngưỡng trước, số liệu của bản mới lệch quá xa nhóm đối chứng thì dừng và đưa khách về bản cũ. Martin Fowler gọi phần tự lùi này là cluster immune system.'],
    ['Khác blue-green và feature flag ra sao?', 'Blue-green chuyển 100% một lượt, được cái lùi nhanh. Canary chuyển từng phần khách sang bản mới. Feature flag thì cùng một bản, chỉ bật tắt một tính năng cho từng nhóm khách.'],
  ],
  quiz: [
    { q: 'Canary 5% khách. Bản mới lỗi 20% số lần dùng. Cả hệ thống thấy lỗi bao nhiêu?', a: ['Khoảng 20%', 'Khoảng 5%', 'Khoảng 1%'], ok: 2, why: '5% × 20% = 1%. Nhìn chung thì nhỏ xíu, nên phải xem riêng số liệu của nhóm canary.' },
    { q: 'Trang nội bộ có 40 lượt dùng mỗi ngày. Canary 5% chạy một giờ, không lỗi. Kết luận gì?', a: ['Chưa kết luận được, gần như chưa ai dùng', 'Bản mới tốt, mở luôn cho tất cả', 'Bản mới tốt hơn bản cũ, vì không lỗi'], ok: 0, why: '5% của 40 lượt là 2 lượt cả ngày. Không lỗi có thể chỉ vì chưa có ai gặp.' },
    { q: 'Nhóm canary lỗi 3%, nhóm bản cũ cũng đang lỗi 3%, hôm qua cả hai chỉ 0,2%. Nghĩ gì trước?', a: ['Bản mới hỏng, lùi ngay lập tức', 'Có chuyện chung ở cả hai bên, tìm ở đó', 'Canary đạt rồi, tăng lên 25%'], ok: 1, why: 'Hai nhóm cùng tệ đi như nhau thì không phải tại bản mới. Đừng mở rộng khi hệ thống đang có chuyện.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, M = 100, OX = -2.15, NX = 3.2, CC = [C.yellow, C.sky, C.mint, C.purple, C.orange];
    k.platform(11, 7, '#ece3cb', .14);
    k.build([[G.box(5.7, .06, 4.3, .05), '#fffdf7', OX, Y + .03, .95], [G.box(4, .06, 4.3, .05), '#fbecc4', NX, Y + .03, .95]]);
    // Hai quầy phía sau, cạnh mỗi quầy là một cây thước đo tỉ lệ lỗi
    const stall = (x, c, cake) => { const g = k.build([[G.box(2.2, .8, .7, .06), C.wood, 0, .4, 0], [G.box(2.4, .1, .9, .04), C.woodDark, 0, .84, 0], [G.box(.09, 1.25, .09, .02), C.steel, -1.05, 1.45, -.3], [G.box(.09, 1.25, .09, .02), C.steel, 1.05, 1.45, -.3], [G.box(2.5, .1, .95, .04), c, 0, 2.1, -.05]]); const ck = k.cake(cake); ck.scale.setScalar(.85); const h = k.group(g, ck); ck.position.set(-.1, .88, .05); h.position.set(x - .1, Y, -2.15); return h; };
    const oldS = stall(OX, C.pink, C.pink), newS = stall(NX, C.yellow, C.yellow);
    const oL = k.explain(oldS, 'Bản cũ', 'phần khách còn lại. Nhờ có họ mới có cái để so.', { y: 2.45 }), nL = k.explain(newS, 'Bản mới', 'chỉ nhận phần khách được mời. Hỏng thì chỉ nhóm này chịu.', { y: 2.45 });
    const gauge = (x, t) => { const p = [[G.box(.62, .16, .5, .04), C.navy, 0, .08, 0], [G.box(.56, 2.3, .1, .05), C.navy, 0, 1.2, -.1], [G.box(.38, 2.1, .06, .03), '#fffdf7', 0, 1.24, -.04]]; for (let i = 1; i < 5; i++) p.push([G.box(.12, .025, .03, .005), C.steel, .13, .24 + i * .42, 0]); k.tap(k.build(p), () => k.note(t)).position.set(x, Y, -2); const m = k.mesh(G.box(.2, 1, .08, .03), C.mint, { emissive: C.mint, glow: .3 }); m.position.set(x - .05, 0, -1.98); return v => { const h = .1 + v * 7.8, c = v > .02 ? C.red : C.mint; m.scale.y = h; m.position.y = Y + .22 + h / 2; m.material.color.set(c); m.material.emissive.set(c); }; };
    const gO = gauge(OX + 1.7, 'Thước bên trái: tỉ lệ lỗi của khách đang dùng bản cũ.'), gN = gauge(NX + 1.6, 'Thước bên phải: tỉ lệ lỗi, chỉ tính riêng khách dùng bản mới.');
    // Mỗi người là 1% khách (tiệm đông) hoặc 1 trong 20 khách (tiệm vắng)
    const people = k.crowd(M, CC), side = new Array(M).fill(0), order = Array.from({ length: M }, (_, i) => (i * 37 + 11) % M);
    const oldAt = i => [OX - 2.45 + (i % 12) * .445, -.75 + (i / 12 | 0) * .42], newAt = (j, n) => cnt > 50 ? [NX - (Math.min(n, 10) - 1) * .195 + (j % 10) * .39, -.75 + (j / 10 | 0) * .42] : [NX - 1.5 + (j % 5) * .75, -.45 + (j / 5 | 0) * .66];
    const few = [[-1.6, 0], [-.55, 0], [.5, 0], [1.55, 0]];
    let share = 100, busyShop = true, good = false, cnt = 100, inNew = [];
    const spot = i => busyShop ? oldAt(i) : [OX + few[i % 4][0], -.5 + (i / 4 | 0) * .72], sz = () => busyShop ? .56 : .8, skin = i => CC[i % 5];
    const all = () => [...Array(busyShop ? M : 20).keys()], put = (i, x, z, y = 0) => people.set(i, x, z, Math.PI, sz(), Y + .06 + y);
    const go = (list, to, ms = 800) => { const a = list.map((i, j) => { const h = people.at[i]; return [h[0], h[2], ...to(i, j)]; }); return k.tween(ms, t => list.forEach((i, j) => { const [x, z, X, Z] = a[j]; put(i, x + (X - x) * t, z + (Z - z) * t, Math.abs(Math.sin(t * Math.PI * 4)) * .1); })); };
    const pct = v => (Math.round(v * 1000) / 10).toLocaleString('vi') + '%';
    // Cứ 5 người dùng bản mới thì 1 người gặp lỗi (20%), tính theo thứ tự được mời
    const sick = () => good ? [] : inNew.filter((_, j) => j % 5 === 4);
    const reset = () => {
      cnt = busyShop ? 100 : 20; inNew = []; for (let i = 0; i < M; i++) { side[i] = 0; if (i < cnt) { put(i, ...spot(i)); people.color(i, skin(i)); } else people.hide(i); }
      gO(0); gN(0); k.state(newS.children[0], null); oL.text('Bản cũ: 100%').cls(''); nL.text('Bản mới: 0%').cls('off'); k.stat('new', '0 khách'); k.stat('rate', '–'); k.stat('hurt', '0/' + cnt);
    };
    const invite = async n => { const add = order.filter(i => i < cnt && !side[i]).slice(0, n - inNew.length); add.forEach(i => { side[i] = 1; }); inNew.push(...add); await go(inNew, (_, j) => newAt(j, n), 850); const p = Math.round(n / cnt * 100); oL.text(p === 100 ? 'Bản cũ: không còn ai' : `Bản cũ: ${100 - p}%`).cls(p === 100 ? 'off' : ''); nL.text(`Bản mới: ${p}%`).cls('yel'); k.stat('new', n + ' khách'); };
    const measure = async () => { const s = sick(), r = s.length / inNew.length; await k.tween(500, t => gN(r * t)); s.forEach(i => people.color(i, C.red)); s.slice(0, 6).forEach(i => { const h = people.at[i]; k.puff([h[0], .9, h[2]], { n: 5, color: C.red, size: .06 }); }); k.stat('rate', pct(r), r ? 'bad' : 'good'); k.stat('hurt', `${s.length}/${cnt}`, s.length > cnt * .1 ? 'bad' : s.length ? 'warn' : 'good'); return [s.length, r]; };
    const back = async () => { const l = inNew; inNew = []; l.forEach(i => { side[i] = 0; }); await go(l, i => spot(i), 800); l.forEach(i => people.color(i, skin(i))); oL.text('Bản cũ: 100%').cls('good'); nL.text('Đã rút, đang sửa').cls('off'); k.stat('new', '0 khách'); };
    const run = () => k.run(async () => {
      reset(); const n = Math.max(1, Math.round(share / 100 * cnt)); await k.wait(200);
      if (share === 100) {
        k.note(`Mở bản mới cho cả ${cnt} khách một lượt.`); await invite(cnt); await k.wait(300); const [s] = await measure(); await k.wait(400);
        if (!s) { nL.text('Bản mới: 100%').cls('good'); k.note('Lần này may, bản mới tốt. Nếu nó hỏng thì cả tiệm đã cùng chịu.'); return; }
        k.state(newS.children[0], 'hot'); nL.text('Bản mới hỏng').cls('hot'); k.note(`${s} trên ${cnt} khách gặp lỗi. Mà cũng không còn ai ở bản cũ để so. Thử kéo xuống 5%.`, 'bad'); return;
      }
      k.note(`Mời ${n} trên ${cnt} khách sang bản mới. Những người khác vẫn dùng bản cũ.`); await invite(n); await k.wait(300); const [s, r] = await measure(); await k.wait(700);
      if (s) {
        k.state(newS.children[0], 'hot'); nL.text(`Bản mới lỗi ${pct(r)}`).cls('hot'); oL.text('Bản cũ lỗi 0%').cls('good'); k.note(`So hai bên: bản mới lỗi ${pct(r)}, bản cũ 0%. Khác hẳn, dừng lại.`, 'bad'); await k.wait(1700); await back(); k.state(newS.children[0], 'dead');
        k.note(`Chỉ ${s} trên ${cnt} khách dính lỗi, tức ${pct(s / cnt)} cả tiệm. Mọi người đã về bản cũ.`, 'good'); return;
      }
      if (n < 5) { k.note(`${n} khách, chưa ai kêu. Vậy là tốt? Chưa chắc, ${n} người thì ít quá. Nhưng cứ mở hết xem.`); await k.wait(2200); await invite(cnt); await k.wait(200); const [q] = await measure(); if (q) { k.state(newS.children[0], 'hot'); nL.text('Bản mới hỏng').cls('hot'); } else nL.text('Bản mới: 100%').cls('good'); k.note(q ? `Hóa ra hỏng: ${q} khách dính. Nhóm thử quá nhỏ thì “không thấy lỗi” chưa có nghĩa là tốt.` : 'Lần này bản mới tốt thật. Nhưng lúc đó bạn chưa đủ số liệu để biết.', q ? 'bad' : ''); return; }
      for (const p of [25, 100].filter(p => p > share)) { k.note(`Hai bên như nhau. Mở lên ${p}%.`, 'good'); await invite(Math.round(p / 100 * cnt)); await measure(); await k.wait(500); }
      nL.text('Bản mới: 100%').cls('good'); k.puff([NX, 2.6, -1.6], { n: 20, color: [C.mint, C.yellow] }); k.note('Mỗi nấc đều so với bản cũ rồi mới mở tiếp. Giờ ai cũng dùng bản mới.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.05, .3], box: [10.4, 2.9, 5.6], az: 0, pol: .94, tall: { box: [10, 2.8, 5.8], az: 0, pol: .78 } },
      stats: [['new', 'Dùng bản mới'], ['rate', 'Bản mới lỗi'], ['hurt', 'Khách bị dính']],
      controls: [
        { type: 'range', id: 'share', label: 'Mời trước', min: 5, max: 100, step: 5, value: 100, format: v => v + '% khách' },
        { type: 'seg', id: 'shop', label: 'Số khách', options: [['many', 'Tiệm đông'], ['few', 'Tiệm vắng']], value: 'many' },
        { type: 'seg', id: 'good', label: 'Bản mới', options: [['no', 'Bản mới lỗi 20%'], ['yes', 'Bản mới tốt']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Mở bản mới', main: true },
      ],
      hello: 'Bản mới có lỗi chưa ai biết, và đang định mở cho 100% khách. Bấm “Mở bản mới” thử.',
      on(id, v) {
        if (id === 'share') { if (v === share) return; share = v; k.run(async () => reset()); k.note(v === 100 ? 'Mở một lượt cho tất cả.' : `Mời ${Math.max(1, Math.round(v / 100 * cnt))} trên ${cnt} khách thử trước. Bấm “Mở bản mới”.`); }
        if (id === 'shop') { busyShop = v === 'many'; k.run(async () => reset()); k.note(busyShop ? 'Tiệm đông: 100 khách, mỗi người trên hình là 1%.' : 'Tiệm vắng: chỉ có 20 khách. Mời 5% là đúng một người.'); }
        if (id === 'good') { good = v === 'yes'; k.run(async () => reset()); k.note(good ? 'Bản mới tốt thật. Nhưng trước khi ra thì chưa ai dám chắc.' : 'Cứ 5 người dùng bản mới thì 1 người gặp lỗi.'); }
        if (id === 'go') run();
      },
    };
  },
};
