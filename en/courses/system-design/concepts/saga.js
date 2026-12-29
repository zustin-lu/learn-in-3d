// Saga: đặt tour gồm 3 dịch vụ độc lập. Hỏng giữa chừng thì chạy bước hoàn tác theo thứ tự ngược.
const vnd = n => n.toLocaleString('en') + ' tr';

export default {
  real: 'Đặt tour du lịch',
  map: [['Quầy vé, khách sạn, xe', 'Ba dịch vụ, ba database'], ['Người dẫn tour', 'Orchestrator'], ['Đặt chỗ xong từng nơi', 'Local transaction'], ['Quay lại từng nơi xin hủy', 'Compensating action']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Đi chơi phải đặt vé, đặt phòng, thuê xe ở ba chỗ khác nhau. Hết xe thì mình quay lại hủy phòng, rồi hủy vé. Không ai mất tiền oan.',
  kid: ['Sao không đặt cả ba chỗ trong một lần luôn ạ?',
    ['Vì ba chỗ, ba cuốn sổ, không ai ghi giùm cả ba trong một lần được.', '“Mỗi chỗ một cô, không cô nào giữ hết sổ!”'],
    ['Vì mỗi service có database riêng, không chung một transaction được.', '“Xơ-vít là dịch vụ gì ạ?” Đúng, nhưng Na chưa hình dung ra. Nói về ba quầy, ba cuốn sổ đi.'],
    ['Vì đặt cùng một lúc thì bị tính giá gấp ba, đặt lần lượt thì rẻ hơn.', '“Sao lại mắc hơn ạ?” Không phải chuyện giá. Ba nơi giữ ba cuốn sổ riêng.']],
  gaps: [
    ['Hết xe mà quên hủy thì sao ạ?', 'Vé và phòng vẫn bị giữ, tiền vẫn mất mà không đi được.', 'Chọn “Không hoàn tác”, bấm “Đặt tour”.'],
    ['Hủy lại theo thứ tự nào ạ?', 'Ngược lại: làm sau thì gỡ trước, như cởi giày rồi mới cởi vớ.', 'Chọn “Có saga”, đổi “Hỏng ở”, bấm “Đặt tour”.'],
    ['Đang hủy mà cũng hỏng thì sao?', 'Thử hủy lại tới khi được. Vì vậy hủy hai lần cũng phải như một.'],
  ],
  when: ['Một việc đi qua nhiều dịch vụ, nhiều database', 'Bước nào cũng có cách làm ngược lại', 'Chấp nhận dở dang trong vài giây'],
  cost: ['Phải viết thêm bước hoàn tác cho từng bước', 'Có lúc người khác thấy trạng thái dở dang', 'Có việc không hủy được, như email đã gửi'],
  numbers: [['Số bước hoàn tác', '= bước đã xong'], ['Mỗi bước cần', 'idempotent']],
  say: 'Đơn hàng đi qua ba dịch vụ có database riêng nên tôi dùng saga. Mỗi bước commit cục bộ và có bước hoàn tác, bước xe hỏng thì hủy khách sạn rồi hủy vé.',
  deep: [
    ['Orchestration hay choreography?', 'Orchestration: một dịch vụ điều phối gọi từng bước, dễ theo dõi. Choreography: dịch vụ nghe event của nhau, ít phụ thuộc nhưng khó lần khi nhiều bước.'],
    ['Sao không dùng two-phase commit?', '2PC khóa dữ liệu ở mọi nơi tới khi ai cũng đồng ý. Một nơi chậm là cả nhóm chờ, và nhiều API ngoài không hỗ trợ.'],
    ['Bước hoàn tác cũng hỏng thì sao?', 'Thử lại tới khi được, nên bước hoàn tác phải idempotent. Hỏng mãi thì đưa vào dead letter queue để người xử lý.'],
  ],
  quiz: [
    { q: 'Đặt tour: vé xong, khách sạn xong, xe hỏng. Saga hoàn tác theo thứ tự nào?', a: ['Hủy vé rồi hủy khách sạn', 'Hủy khách sạn rồi hủy vé', 'Chỉ cần hủy bước xe'], ok: 1, why: 'Hoàn tác đi ngược thứ tự đã làm. Bước xe chưa thành nên không cần hủy.' },
    { q: 'Vì sao bước hoàn tác phải idempotent?', a: ['Vì nó có thể bị gọi lại nhiều lần', 'Vì nó chạy trước các bước khác', 'Vì nó không cần database'], ok: 0, why: 'Mạng chập chờn thì hệ thống sẽ thử lại. Hoàn tiền hai lần là mất tiền thật.' },
    { q: 'Hai bảng nằm chung một database. Có cần saga không?', a: ['Có, luôn cần saga', 'Không, một transaction là đủ', 'Có, nhưng chỉ cho bước ghi'], ok: 1, why: 'Cùng một database thì ACID lo trọn, đơn giản và chắc hơn nhiều.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [-3.6, 0, 3.6], NAME = ['Vé máy bay', 'Khách sạn', 'Thuê xe'], COST = [3, 2, 1];
    k.platform(11.4, 6.2, '#f6ead0', .14);
    k.build([[G.box(10.6, .03, 1.1, .01), '#b9ae9a', 0, Y + .015, 1.05], ...[-4.6, -3.1, -1.6, -.1, 1.4, 2.9, 4.4].map(x => [G.box(.6, .035, .07, .01), '#ffffff', x, Y + .02, 1.05])]);
    // Ba nơi đặt chỗ
    const plane = k.build([[G.cap(.34, 1.7), '#ffffff', 0, .98, 0, { rz: Math.PI / 2 }], [G.box(.62, .07, 2.5, .03), C.blue, .05, .9, 0], [G.box(.42, .06, 1, .03), C.blue, -1.02, 1.08, 0], [G.box(.42, .62, .07, .03), C.red, -1.06, 1.38, 0, { rz: .3 }], [G.box(.2, .16, .4, .04), C.navy, 1.02, 1.08, 0], [G.cyl(.13, .13, .4, 14), C.gray, .15, .72, .7, { rz: Math.PI / 2 }], [G.cyl(.13, .13, .4, 14), C.gray, .15, .72, -.7, { rz: Math.PI / 2 }], [G.cyl(.05, .05, .6, 8), C.steel, .7, .36, 0], [G.cyl(.05, .05, .6, 8), C.steel, -.3, .36, .3], [G.cyl(.05, .05, .6, 8), C.steel, -.3, .36, -.3], ...[-.6, -.3, 0, .3, .6].map(x => [G.box(.13, .13, .04, .03), C.navy, x, 1.06, .33])]);
    plane.position.set(X[0], Y, -1.25); plane.rotation.y = -.2;
    const hotel = [[G.box(2.1, 2.3, 1.3, .07), '#ffe0b0', 0, 1.15, 0], [G.box(2.24, .14, 1.44, .04), C.red, 0, 2.36, 0], [G.box(.5, .7, .06, .03), C.woodDark, 0, .36, .66], [G.box(1, .08, .5, .03), C.red, 0, .82, .82]];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) if (r) hotel.push([G.box(.3, .36, .05, .02), (r + c) % 3 ? '#fff3b8' : C.sky, -.72 + c * .48, .64 + r * .6, .65, { f: 'glow' }]);
    const hot = k.build(hotel); hot.position.set(X[1], Y, -1.35);
    const car = k.build([[G.box(1.9, .42, .9, .12), C.orange, 0, .46, 0], [G.box(1.1, .42, .78, .14), C.orange, -.08, .84, 0], [G.box(1.02, .28, .8, .04), C.dark, -.08, .86, 0], [G.box(.06, .12, .2, .02), '#fff6c8', .96, .5, .28, { f: 'glow' }], [G.box(.06, .12, .2, .02), '#fff6c8', .96, .5, -.28, { f: 'glow' }], ...[[-.6, .42], [.6, .42], [-.6, -.42], [.6, -.42]].flatMap(([x, z]) => [[G.cyl(.23, .23, .14, 20), C.dark, x, .23, z, { rx: Math.PI / 2 }], [G.cyl(.11, .11, .16, 12), C.gray, x, .23, z, { rx: Math.PI / 2 }]])]);
    car.position.set(X[2], Y, -1.1); car.rotation.y = -.35;
    const model = [plane, hot, car], tag = model.map((m, i) => k.explain(m, NAME[i], ['dịch vụ vé, có database riêng. Đã xuất vé thì phải gọi hủy.', 'dịch vụ phòng, commit xong là giữ phòng thật.', 'dịch vụ xe. Hết xe thì cả tour coi như hỏng.'][i], { y: [1.95, 2.85, 1.6][i] }));
    const pads = k.many(G.cyl(.52, .56, .06, 32), 3, { shadow: false }), bill = X.map((x, i) => { const s = k.sign('Chưa đặt', 1.3, .4); s.position.set(x - 1.05, Y + .62, .22); return s; });
    X.forEach(x => k.build([[G.box(.07, .5, .05, .02), C.steel, 0, .25, 0], [G.box(1.38, .48, .05, .03), C.navy, 0, .62, -.03]], 'billpost').position.set(x - 1.05, Y, .2));
    const guide = k.person(C.yellow, { hat: 'cap', hatColor: C.blue }), home = [-4.2, Y, 1.8]; const say = k.explain(guide, 'Người dẫn tour', 'orchestrator: nhớ đã làm tới bước nào để còn hoàn tác.', { x: .35, y: -.12, z: 1.25 });
    const coin = k.coin(.26); coin.visible = false;

    let saga = false, bad = 3, paid = 0;
    const money = (d, tone) => { paid += d; k.stat('paid', vnd(paid), tone || (paid ? 'warn' : '')); };
    const reset = () => { paid = 0; money(0); guide.position.set(...home); guide.rotation.set(0, 0, 0); coin.visible = false; say.text('Người dẫn tour').cls(''); X.forEach((x, i) => { pads.set(i, x, Y + .03, 1.05).color(i, '#ffffff'); bill[i].set('Chưa đặt'); k.state(model[i], null); }); k.stat('step', '0/3'); k.stat('st', 'Chờ'); };
    const walk = async x => { guide.rotation.y = x > guide.position.x ? Math.PI / 2 : -Math.PI / 2; await k.move(guide, { x, z: 1.05 }, 380 + Math.abs(x - guide.position.x) * 110); guide.rotation.y = Math.PI; };
    const pay = async (i, back) => { coin.visible = true; const a = [X[i], Y + 1, 1], b = [X[i] - 1.05, Y + .8, .1], [f, t] = back ? [b, a] : [a, b]; coin.position.set(...f); await k.hop(coin, { x: t[0], y: t[1], z: t[2] }, .7, 420); coin.visible = false; };
    const book = () => k.run(async () => {
      reset(); k.stat('st', 'Đang đặt'); k.note(saga ? 'Có saga: mỗi bước xong đều ghi lại cách hủy.' : 'Đặt lần lượt ba nơi. Mỗi nơi trừ tiền ngay khi xong.');
      for (let i = 0; i < 3; i++) {
        await walk(X[i]);
        if (bad === i + 1) {
          k.state(model[i], 'hot'); pads.color(i, C.red); bill[i].set('Hết chỗ!', C.red, '#fff'); k.shake(model[i], 600, .07); k.puff([X[i], 1.6, -.6], { color: [C.red, C.orange], n: 16 }); await k.wait(700);
          if (!i) { say.text('Dừng luôn').cls(''); k.stat('st', 'Chưa mất gì', 'good'); k.note('Hỏng ngay bước đầu thì chưa có gì để hoàn tác.', 'good'); return; }
          if (!saga) { say.text('Tiền đâu rồi?').cls('hot'); guide.rotation.y = 0; k.shake(guide); money(0, 'bad'); k.stat('st', 'Dở dang', 'bad'); k.note(`Không có tour, nhưng ${vnd(paid)}iệu đã bị trừ. Dữ liệu kẹt nửa chừng.`, 'bad'); return; }
          k.note(`${NAME[i]} hỏng. Quay đầu, hủy ngược từng bước.`); k.stat('st', 'Hoàn tác', 'warn'); say.text('Quay lại hủy').cls('yel');
          for (let j = i - 1; j >= 0; j--) { await walk(X[j]); await pay(j, true); bill[j].set('Đã hủy', C.sky); pads.color(j, C.sky); money(-COST[j]); k.stat('step', `${j}/3`); await k.wait(200); }
          guide.rotation.y = 0; say.text('Hoàn đủ tiền').cls('good'); k.stat('st', 'Sạch sẽ', 'good'); k.stat('paid', vnd(0), 'good'); k.note('Tour không thành, nhưng tiền về đủ và không nơi nào giữ chỗ oan.', 'good'); return;
        }
        await pay(i); bill[i].set('Đã đặt', C.mint); pads.color(i, C.mint); money(COST[i]); k.stat('step', `${i + 1}/3`); await k.wait(180);
      }
      guide.rotation.y = 0; say.text('Lên đường!').cls('good'); k.stat('st', 'Thành công', 'good'); k.puff(guide.position.clone().setY(1.6), { n: 22, color: [C.yellow, C.mint, C.pink] }); k.note('Cả ba bước đều xong. Thử cho một bước hỏng xem sao.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.2, .1], box: [11, 3.4, 5.6], az: .16, pol: 1.08, tall: { box: [10.4, 3.2, 5], az: 0, pol: .95 } },
      stats: [['step', 'Bước đã xong'], ['paid', 'Tiền bị trừ'], ['st', 'Kết quả']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Không hoàn tác'], ['yes', 'Có saga']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Đặt tour', main: true },
        { type: 'range', id: 'bad', label: 'Hỏng ở', min: 1, max: 4, value: 3, format: v => ['vé', 'khách sạn', 'xe', 'không đâu'][v - 1] },
      ],
      hello: 'Bấm “Đặt tour”. Xe sẽ hết chỗ, để ý số tiền bị trừ.',
      on(id, v) { if (id === 'mode') { saga = v === 'yes'; k.run(async () => reset()); k.note(saga ? 'Mỗi bước giờ có thêm một bước hủy đi kèm. Đặt lại xem.' : 'Hỏng thì dừng tại chỗ, không ai dọn.'); } if (id === 'bad') bad = v; if (id === 'go') book(); },
      tick(dt, t) { plane.position.y = Y + Math.sin(t * 1.4) * .04 + .04; },
    };
  },
};
