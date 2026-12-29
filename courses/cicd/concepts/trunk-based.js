// Ba người, ba nhánh. Kéo tuổi thọ của nhánh: để lâu thì lệch xa rồi gộp rất đau, gộp mỗi ngày thì gần như thẳng hàng.
const DAYS = 30, LIFE = [1, 2, 3, 5, 10, 15, 30], WHO = ['An', 'Bình', 'Bạn'];
const hits = L => Math.round(L * L / 9); // số chỗ đụng mỗi lần gộp, chỉ để minh họa: để lâu gấp đôi thì đụng gấp bốn

export default {
  real: 'Chép vào sổ mỗi chiều',
  map: [['Cuốn sổ chung của tiệm', 'Nhánh chính (main, trunk)'], ['Tờ nháp giữ trong ngày', 'Nhánh sống ngắn'], ['Trang chưa xong thì che lại', 'Feature flag đang tắt'], ['Ngày cả tiệm ngồi gỡ sổ', 'Gộp nhánh dài, conflict hàng loạt']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Ba người cùng viết một cuốn sổ công thức. Chiều nào cũng chép phần mình vào sổ, nên mỗi hôm chỉ phải sửa một hai dòng. Đợi cả tháng mới chép thì ba tờ nháp nói ba kiểu, ngồi gỡ mệt nghỉ.',
  kid: ['Viết chưa xong đã chép vào sổ, lỡ có người làm theo thì sao ạ?',
    ['Trang chưa xong thì dán giấy che lại. Nó nằm trong sổ mà chưa ai làm theo được.', '“Như món quà gói sẵn, chưa cho mở!”'],
    ['Phần dở nằm sau feature flag đang tắt, nên merge vào trunk mà khách không thấy.', '“Phích-chờ-phờ-lát là gì ạ?” Đúng, mà Na không hình dung được. Kể chuyện tờ giấy che trang đi.'],
    ['Không sao, ai lỡ làm theo trang dở mà bánh hỏng thì mình xin lỗi khách là được.', '“Vậy mỗi ngày xin lỗi một lần ạ?” Đâu được. Trang dở phải che lại, khách không được thấy.']],
  gaps: [
    ['Ngày nào cũng chép thì có mất thời gian không ạ?', 'Có, vài phút. Còn để dồn cả tháng thì mất cả ngày ngồi gỡ, mà gỡ còn dễ sai.', 'Kéo “Nhánh sống” về 1 ngày, bấm “Chạy 30 ngày”.'],
    ['Việc to quá, một ngày làm không xong thì sao?', 'Cắt nhỏ ra. Phần nào xong thì chép, phần chưa xong thì che lại rồi mai làm tiếp.', 'Chọn “Che phần dở”, bấm “Chạy 30 ngày”.'],
    ['Cùng ngày mà hai người viết trúng một dòng thì vẫn đụng mà?', 'Vẫn đụng, nhưng chỉ một hai dòng, và ai cũng còn nhớ mình vừa viết gì nên gỡ rất nhanh.'],
  ],
  when: ['Nhiều người cùng sửa một kho code', 'CI đã nhanh và đáng tin', 'Muốn ra bản mỗi ngày, không có “ngày gộp”'],
  cost: ['Phải chia việc thật nhỏ, và chia việc là một kỹ năng', 'Phần dở phải che bằng flag, xong thì nhớ gỡ flag', 'CI chậm hoặc chập chờn là cả đội kẹt ở cửa gộp'],
  numbers: [['Nhánh cùng mở (DORA)', 'tối đa 3'], ['Gộp vào nhánh chính (DORA)', 'ít nhất mỗi ngày'], ['Một nhánh sống', 'vài giờ, cùng lắm 2 ngày'], ['CI phải trả lời trong', '~10 phút']],
  say: 'Đội tôi gộp vào nhánh chính mỗi ngày. Nhánh chỉ sống vài giờ, việc lớn thì chia nhỏ và che bằng feature flag. Đổi lại phải có CI nhanh, đáng tin, và kỷ luật gỡ flag cũ.',
  deep: [
    ['Vậy còn được dùng pull request không?', 'Được. Trang trunkbaseddevelopment.com chấp nhận nhánh ngắn: sống tối đa vài ngày, mỗi nhánh một người (hai người nếu ngồi cặp), gộp xong xóa ngay. Thời gian nằm chờ review cũng tính vào tuổi của nhánh.'],
    ['Việc làm sáu tuần thì gộp mỗi ngày kiểu gì?', 'Feature flag che phần khách nhìn thấy. Dark launch cho phần mới chạy ngầm trước. Branch by abstraction đặt một lớp trung gian, xây phần mới cạnh phần cũ rồi chuyển sang dần. Cả ba đều nằm trong lời khuyên của DORA.'],
    ['Có nên khóa code vài tuần trước ngày ra bản không?', 'DORA khuyên không. Khóa thì mọi người dồn việc lại, mở khóa là ùa vào cùng lúc, đúng thứ mình đang tránh. Nên giữ nhánh chính lúc nào cũng ra bản được.'],
  ],
  quiz: [
    { q: 'Tính năng thẻ thành viên cần sáu tuần. Làm thế nào?', a: ['Mở một nhánh sáu tuần, xong hết rồi gộp một lần', 'Chia nhỏ, gộp mỗi ngày, phần dở nằm sau flag', 'Chờ lúc không ai sửa code rồi mới bắt đầu'], ok: 1, why: 'Sáu tuần để riêng là sáu tuần lệch xa. Gộp nhỏ mỗi ngày thì lần nào cũng dễ.' },
    { q: 'Đội có 12 nhánh đang mở, già nhất 5 tuần. Điều đó nói lên gì?', a: ['Đội làm được nhiều việc cùng lúc', 'Cần một người chuyên ngồi gộp nhánh', 'Rủi ro đang dồn lại cho ngày gộp'], ok: 2, why: 'Mỗi nhánh là phần việc chưa ai thử chung với phần còn lại. DORA khuyên giữ từ ba nhánh trở xuống.' },
    { q: 'Muốn gộp mỗi ngày thì phải có gì trước?', a: ['CI nhanh, đáng tin', 'Lịch gộp cố định vào thứ Sáu', 'Mỗi đội một nhánh chính riêng'], ok: 0, why: 'Gộp nhiều mà không có máy thử ngay thì chỉ là đưa lỗi vào nhanh hơn.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X0 = -4.7, W = 8.1, M = 150, X = d => X0 + d / DAYS * W, DIR = [1, -1, .5], COL = [C.pink, C.sky, C.orange];
    k.platform(11.4, 6.4, '#f1e2c8', .14);
    // Nhánh chính là một thanh gỗ dài, mỗi lần gộp để lại một nút
    const trunk = k.build([[G.box(W + .5, .2, .34, .08), C.wood, X0 + W / 2, .1, 0], [G.box(W + .5, .04, .2, .02), C.yellow, X0 + W / 2, .21, 0]]); trunk.position.y = Y;
    const knot = k.many(G.sph(.17, 14), DAYS + 1, { color: C.mint }), bead = k.many(G.sph(.075, 8), M * 3), rock = k.many(G.box(.26, .24, .26, .05), 60), folk = WHO.map((_, p) => { const o = k.person(COL[p]); o.scale.setScalar(.95); return o; });
    // Quầy ở cuối: chiếc bánh của tính năng đang làm
    const till = k.build([[G.box(1.2, .75, 1.3, .06), C.wood, 0, .38, 0], [G.box(1.35, .1, 1.45, .04), C.woodDark, 0, .8, 0], [G.cyl(.52, .52, .05, 28), C.steel, 0, .88, 0]]); till.position.set(4.6, Y, -.2); const TY = Y + .9;
    const raw = k.build([[G.cyl(.36, .36, .24, 28), '#ffe1c2', 0, .12, 0], [G.cyl(.37, .37, .05, 28), C.pink, -.06, .25, .03, { rz: .12 }]]), done = k.cake(C.pink); raw.position.set(4.6, TY, -.2); done.position.set(4.6, TY, -.2); const lid = k.build([[G.dome(.5, 24), C.steel, 0, 0, 0, { f: 'metal' }], [G.sph(.07), C.yellow, 0, .53, 0]]);
    const buyer = k.crowd(3), queue = c => { for (let i = 0; i < 3; i++) { buyer.set(i, 4 + i * .6, 1.25 + (i % 2) * .35, Math.PI, .8, Y); buyer.color(i, c || [C.mint, C.purple, C.yellow][i]); } };

    let L = 30, flag = false;
    const amp = () => .35 + 2.1 * Math.sqrt(L / DAYS), shape = q => q < .82 ? Math.sin(q / .82 * Math.PI / 2) : Math.cos((q - .82) / .18 * Math.PI / 2) ** .7, off = (p, d) => { const q = (d % L) / L; return d >= DAYS ? 0 : DIR[p] * amp() * shape(q); };
    k.explain(trunk, 'Nhánh chính', 'bản chung của cả đội. Mỗi nút xanh là một lần có người gộp vào.', { x: -4.3, y: -.1, z: .7 }); const nameL = folk.map((o, p) => k.explain(o, WHO[p], 'càng đi xa thanh gỗ thì tờ nháp càng khác bản chung.', { y: 1.3 })), tillL = k.explain(till, 'Quầy thật', 'cái gì đã gộp là có thể ra tới đây.', { y: 2.05 }), at = k.group(), hitL = k.label(at, '', { y: 1.1, tone: 'hot' });
    const dot = (p, j, on) => { const d = j / (M - 1) * DAYS, i = p * M + j; bead.set(i, X(d), Y + (on ? .16 : .06), off(p, d), on ? 1 : .55); bead.color(i, on ? COL[p] : '#d8c8a6'); };
    const stand = d => folk.forEach((o, p) => { o.position.set(X(Math.min(d, DAYS)) + (d >= DAYS ? .1 : 0), Y, off(p, d) + (d >= DAYS ? [.75, -.75, 1.5][p] : 0)); });
    const reset = () => {
      for (let p = 0; p < 3; p++) { for (let j = 0; j < M; j++) dot(p, j, false); folk[p].rotation.y = Math.PI / 2; nameL[p].text(WHO[p]).cls('').show(true); } stand(0); folk.forEach((o, p) => { o.position.x = X0 - .1; o.position.z = [.75, -.75, 1.5][p]; }); for (let i = 0; i <= DAYS; i++) knot.hide(i); for (let i = 0; i < 60; i++) rock.hide(i).color(i, C.red);
      raw.visible = done.visible = false; lid.visible = false; lid.position.set(4.6, TY + .02, -.2); tillL.text('Quầy thật').cls(''); hitL.show(false).cls('hot'); queue(); k.stat('hit', 0); k.stat('sit', '0 giờ'); k.stat('see', '–');
    };
    const go = () => k.run(async () => {
      reset(); const n = DAYS / L, C1 = hits(L), long = L >= 10; if (!long) { nameL[0].text('An, Bình, Bạn'); nameL[1].show(false); nameL[2].show(false); } let from = 0, sum = 0, r = 0;
      k.note(L === 30 ? 'Ba người tách ra, ai làm phần nấy, hẹn cuối tháng gộp.' : L > 2 ? `Cứ ${L} ngày mới gộp một lần. Giữa hai lần thì không ai biết ai đổi gì.` : L === 1 ? 'Chiều nào cũng gộp. Chẳng ai kịp đi xa nhánh chính.' : 'Hai ngày gộp một lần, tờ nháp chỉ lệch chút xíu.');
      for (let m = 0; m < n; m++) {
        await k.tween(4200 / n, t => { const d = (m + t * .9999) * L, to = Math.min(M, Math.ceil(d / DAYS * (M - 1)) + 1); for (; from < to; from++) for (let p = 0; p < 3; p++) dot(p, from, true); stand(d); }, k.ease.lin);
        const last = m === n - 1, x = X((m + 1) * L); stand((m + 1) * L); knot.set(m, x, Y + .3, 0, L === 30 ? 1.7 : L > 3 ? 1.2 : .75); sum += C1; const h = sum * 5 / 60; k.stat('hit', sum, sum > 20 ? 'bad' : sum ? 'warn' : 'good'); k.stat('sit', h < 1 ? (sum ? `${Math.round(h * 60)} phút` : '~0 phút') : `${Math.round(h)} giờ`, h > 3 ? 'bad' : h ? 'warn' : 'good');
        if (long) nameL.forEach(l => l.show(false)); if (C1) { const c = Math.min(Math.ceil(C1 / 4) + 1, 24); at.position.set(x, Y, 0); hitL.text(L === 30 ? `Ngày gộp: ${C1} chỗ đụng` : `${C1} chỗ đụng`).show(long); for (let i = 0; i < c && r < 60; i++, r++) { const a = i * 2.4, q = .22 + Math.sqrt(i) * .17; rock.set(r, x - .1 + Math.cos(a) * q, Y + .13 + (i % 3) * .2, Math.sin(a) * q * 1.1, .8, a); } k.puff([x, .6, 0], { n: long ? 16 : 5, color: [C.red, C.orange] }); folk.forEach(o => k.shake(o, 350, .05)); await k.wait(long ? 700 : 200); if (!last) hitL.show(false); }
        if (long && !last) nameL.forEach(l => l.show(true)); if (last || raw.visible) continue;
        raw.visible = true; if (flag) { lid.visible = true; tillL.text('Đang đậy nắp').cls('good'); k.stat('see', 'như cũ', 'good'); k.note('Bánh mới làm dở đã nằm ở quầy, nhưng đậy nắp. Khách không thấy.'); } else { queue(C.red); tillL.text('Khách thấy bánh dở').cls('hot'); k.stat('see', 'bánh dở', 'bad'); k.note('Gộp sớm nhưng quên che: khách thấy ngay cái bánh chưa làm xong.', 'bad'); } await k.wait(1100);
      }
      raw.visible = false; done.visible = true; if (lid.visible) await k.move(lid, { y: TY + 1.1 }, 450); lid.visible = false; const peek = L < 30 && !flag; if (!peek) k.stat('see', L < 30 ? 'như cũ' : 'chờ 1 tháng', L < 30 ? 'good' : 'warn'); k.puff([4.6, 1.8, 0], { n: 14, color: [C.pink, C.yellow] }); tillL.text('Đã xong').cls('good'); if (!peek || L > 2) queue();
      if (L === 30) { nameL.forEach(l => l.show(false)); k.note(`Ba người ngồi gỡ ${C1} chỗ đụng, mất cả ngày. Để càng lâu thì gộp càng đau.`, 'bad'); return; }
      hitL.show(false); nameL.forEach(l => l.show(false)); k.note(L > 2 ? `Đỡ hơn cả tháng, nhưng cộng lại vẫn ${sum} chỗ đụng. Thử kéo ngắn nữa xem.` : flag ? 'Không có ngày gộp nào cả. Xong thì mở nắp cho khách thấy.' : 'Gộp thì êm rồi, chỉ còn thiếu cái nắp. Chọn “Che phần dở” rồi chạy lại.', L > 2 ? '' : flag ? 'good' : 'bad');
    });
    reset();

    return {
      fit: { center: [.1, .9, 0], box: [10.8, 2.4, 5], az: .1, pol: .92, tall: { center: [.1, .8, .1], box: [10.8, 2.6, 5.4], az: 0, pol: .84 } },
      stats: [['hit', 'Chỗ đụng'], ['sit', 'Ngồi gỡ'], ['see', 'Khách thấy']],
      controls: [
        { type: 'range', id: 'life', label: 'Nhánh sống', min: 0, max: 6, step: 1, value: 6, format: i => LIFE[i] + ' ngày' },
        { type: 'btn', id: 'go', label: 'Chạy 30 ngày', main: true },
        { type: 'seg', id: 'flag', label: 'Phần làm dở', options: [['no', 'Không che'], ['yes', 'Che phần dở']], value: 'no' },
      ],
      hello: 'Ba nhánh sẽ sống riêng cả tháng. Bấm “Chạy 30 ngày” xem ngày gộp ra sao.',
      on(id, v) { if (id === 'life') { L = LIFE[v]; k.run(async () => reset()); k.note(L > 5 ? `Gộp mỗi ${L} ngày: đường đi vòng ra rất xa rồi mới quay về.` : L > 2 ? `Gộp mỗi ${L} ngày: gần hơn, nhưng vẫn còn lệch.` : 'Đường đi gần như dính sát nhánh chính. Bấm “Chạy 30 ngày” xem.'); } if (id === 'flag') { flag = v === 'yes'; k.run(async () => reset()); k.note(flag ? 'Phần làm dở vẫn gộp mỗi ngày, nhưng nằm sau một công tắc đang tắt.' : 'Gộp gì là khách thấy nấy.'); } if (id === 'go') go(); },
    };
  },
};
