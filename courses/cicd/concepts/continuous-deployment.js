// Băng chuyền vòng tròn: sáu thay đổi nhỏ tự chạy ra quầy, cái hỏng tự quay về. Bật tắt từng lớp lưới để thấy vì sao cần lưới.
import { makeNode } from '../world/models.js';
const N = 6, BUG = { 1: 'test', 3: 'live' }, CX = -.55, RX = 3.35, RZ = 2.1, CZ = .1, A = { an: Math.PI, test: 1.3 * Math.PI, gate: 1.7 * Math.PI, shop: 2 * Math.PI, home: 3 * Math.PI };

export default {
  real: 'Băng chuyền ra quầy',
  map: [['Nếm xong là bánh tự ra quầy', 'Continuous deployment'], ['Chờ người bấm mới ra', 'Continuous delivery'], ['Người nếm', 'Test tự động'], ['Người canh quầy, dở thì rút về', 'Giám sát + tự lùi']],
  plain: 'Cái bánh nào nếm xong thấy ngon là tự chạy ra quầy, không ai phải đứng bấm nút. Bánh ra từng cái một, nên lỡ có cái dở thì biết ngay là cái nào, rút đúng cái đó về.',
  kid: ['Không ai bấm nút, lỡ bánh dở chạy ra thì sao ạ?',
    ['Có người nếm trước, có người canh quầy. Cái nào dở thì rút cái đó về.', '“Có một cái thôi, dễ tìm!”'],
    ['Có test tự động, monitoring và auto rollback nên change fail rate thấp.', '“Mo-ni-to là gì ạ?” Đúng, mà Na không hiểu. Kể người nếm và người canh quầy đi.'],
    ['Máy làm thì không bao giờ sai, chỉ có người bấm nút mới hay nhầm thôi.', '“Máy không sai thật ạ?” Có chứ. Máy chỉ chặn được cái nó biết nếm, nên mới cần người canh quầy.']],
  gaps: [
    ['Vậy cứ bỏ người bấm nút là xong à?', 'Chưa. Phải nếm kỹ và canh quầy trước đã. Chưa có hai việc đó mà bỏ người bấm thì bánh dở ra cũng nhanh y vậy.', 'Chọn “Tự ra bản” và “Không lưới”, bấm “Gộp 6 thay đổi”.'],
    ['Sao không gom nhiều cái rồi ra một lần cho gọn?', 'Gom lại thì một cái dở là phải rút cả mâm, mà cũng không biết cái nào dở.', 'Chọn “Chờ người bấm” và “Nếm + canh quầy”, bấm “Gộp 6 thay đổi”.'],
    ['Có món nào vẫn nên để người gật đầu không?', 'Có. Món dính tới tiền hay luật thì nên giữ một người xem lại. Món khác cứ cho chạy thẳng.'],
  ],
  when: ['Test đủ tin để không cần ai xem lại lần nữa', 'Đã có giám sát và lùi tự động', 'Muốn ra từng thay đổi nhỏ ngay trong ngày'],
  cost: ['Test yếu thì lỗi tới khách cũng nhanh y vậy', 'Việc làm dở phải che sau công tắc', 'Không hợp nơi luật bắt duyệt từng lần'],
  numbers: [['Số lần người phải bấm ở bước cuối', '0'], ['Trong chuyện này: gộp xong tới tay khách', '2 ngày còn ~2 giờ'], ['Nhóm elite (DORA 2024): gộp tới khách', 'dưới 1 ngày'], ['Cũng nhóm đó: bản ra bị hỏng', '~5%']],
  say: 'Delivery là lúc nào cũng ra bản được, nhưng người bấm nút. Deployment bỏ luôn nút đó: qua hết pipeline là tới khách. Tôi chỉ bật khi test đáng tin, có giám sát và tự lùi. Phần dính tới tiền hay luật thì vẫn giữ người duyệt.',
  deep: [
    ['Delivery khác deployment đúng chỗ nào?', 'Ở bước cuối. Theo Martin Fowler, deployment là mọi thay đổi qua hết pipeline đều tự ra production. Delivery là có khả năng đó, nhưng được chọn ra chậm hơn vì lý do kinh doanh.'],
    ['Muốn bỏ nút bấm thì cần gì trước?', 'Test nhanh và đáng tin, thay đổi nhỏ, việc dở che sau feature flag, ra dần cho ít khách trước, và tự lùi khi tỉ lệ lỗi tăng. Thiếu cái nào thì giữ nút lại, làm cái đó trước.'],
    ['Hai thay đổi gộp sát nhau thì sao?', 'Cho các lượt ra bản xếp hàng, mỗi lúc chỉ chạy một lượt, để bản cũ không đè lên bản mới hơn. Trên GitHub Actions thì dùng concurrency group.'],
  ],
  quiz: [
    { q: 'Đội có dây chuyền xanh là ra được bất cứ lúc nào, nhưng luôn có người bấm nút. Đó là gì?', a: ['Continuous deployment', 'Continuous delivery', 'Continuous integration'], ok: 1, why: 'Còn người bấm là delivery. Bỏ nút đó, xanh là ra thẳng tới khách, mới là deployment.' },
    { q: 'Test còn thưa, chưa có giám sát. Sếp muốn bỏ nút bấm cho nhanh. Nên làm gì?', a: ['Bỏ luôn, có lỗi thì khách sẽ báo', 'Thêm hai người cùng bấm cho chắc', 'Giữ nút, làm test và giám sát trước'], ok: 2, why: 'Bỏ nút lúc này thì lỗi cũng tự động tới khách. Có lưới rồi thì cái nút mới thành thừa.' },
    { q: 'Vì sao ra từng thay đổi nhỏ dễ tìm lỗi hơn gom 14 cái?', a: ['Vừa ra cái nào mà hỏng thì nhìn cái đó', 'Thay đổi nhỏ thì không bao giờ có lỗi', 'Mỗi lần ra bản máy tự sửa lỗi giúp'], ok: 0, why: 'Nhỏ vẫn có thể hỏng, nhưng chỉ có một thứ để nghi, và lùi lại cũng chỉ mất một thứ.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, H = Y + .32, CC = [C.yellow, C.sky, C.mint, C.orange, C.purple];
    const P = a => [CX + RX * Math.cos(a), CZ + RZ * Math.sin(a)];
    k.platform(11, 7, '#e4e2cd', .14);
    // Vòng băng chuyền: nửa sau đi ra quầy, nửa trước là đường quay về
    const ring = (a0, a1, c) => k.build(Array.from({ length: 24 }, (_, i) => { const a = a0 + (a1 - a0) * (i + .5) / 24, [x, z] = P(a), t = Math.atan2(RZ * Math.cos(a), -RX * Math.sin(a)); return [[G.box(.52, .2, .72, .03), C.steel, x, Y + .1, z, { ry: -t }], [G.box(.46, .06, .56, .02), c, x, Y + .22, z, { ry: -t }]]; }).flat());
    ring(A.an, A.shop, C.navy); const back = ring(A.shop, A.home, C.yellow);
    const backL = k.explain([CX, .55, CZ + RZ + .5], 'Đường tự lùi', 'cái nào ra quầy mà hỏng thì chạy về đây, không chờ ai bấm.', { y: 0 });
    const an = k.person(C.purple); an.position.set(-4.75, Y, .1); an.rotation.y = .5; an.scale.setScalar(1.15);
    const anL = k.explain(an, 'An', 'sửa xong cái nào gộp cái đó, mỗi cái nhỏ thôi.', { y: 1.35 });
    const node = (kind, a, s, dz) => { const g = makeNode(k, { k: kind }), [x, z] = P(a); g.scale.setScalar(s); g.position.set(x, Y, z + dz); return g; };
    const test = node('test', A.test, .85, -1.05), btn = node('button', A.gate, .8, -1.05), mon = makeNode(k, { k: 'monitor' }); mon.scale.setScalar(.95); mon.position.set(CX, Y, .2);
    const testL = k.explain(test, 'Bàn nếm', 'test tự động, chặn được những lỗi đã biết cách thử.', { y: 1.95 }), btnL = k.explain(btn, 'Nút ra bản', () => auto ? 'không cần ai bấm nữa. Qua bàn nếm là đi thẳng.' : 'bản nào cũng nằm đây chờ có người rảnh để bấm.', { y: 1.7 }), monL = k.explain(mon, 'Canh quầy', 'nhìn số khách gặp lỗi. Tăng lên là rút cái vừa ra về liền.', { y: 2.15 });
    // Thanh chắn trước nút: hạ xuống khi phải chờ người
    const bar = k.build([[G.box(.12, .12, 1.1, .03), C.red, 0, .62, 0], [G.box(.13, .13, .26, .03), C.white, 0, .62, .1], [G.cyl(.06, .06, .7, 10), C.steel, 0, .35, -.55]]), [bx, bz] = P(A.gate - .06); bar.position.set(bx, Y, bz); bar.rotation.y = -.55;
    const stall = k.build([[G.box(1.5, .8, .95, .05), C.wood, 0, .4, 0], [G.box(1.65, .09, 1.1, .03), C.woodDark, 0, .84, 0], [G.box(1.8, .1, 1.1, .03), C.pink, 0, 2.15, -.05], ...[-.75, .75].map(x => [G.box(.08, 1.3, .08, .02), C.steel, x, 1.5, -.35])]); stall.position.set(4.3, Y, -.75);
    const stallL = k.explain(stall, 'Quầy thật', 'khách dùng ngay cái vừa ra.', { y: 2.4 }), cake = k.cake(C.pink); cake.position.set(4.72, 1.03, -.8);
    const crowd = k.crowd(9); for (let i = 0; i < 9; i++) crowd.set(i, 3.55 + (i % 3) * .72, .75 + (i / 3 | 0) * .78, Math.PI, .9, Y);
    const crates = Array.from({ length: N }, (_, i) => k.group(k.crate([C.yellow, C.pink, C.mint, C.orange, C.purple, C.sky][i], .46))), HOME = i => [-5.1 + (i % 3) * .49, Y + (i / 3 | 0) * .47, 1.55];
    crates.forEach((c, i) => k.tap(c, () => k.note(`Thay đổi số ${i + 1}: nhỏ thôi, cỡ sửa một chữ hay chỉnh một nút.`)));

    let auto = false, net = 'test'; const T = () => net !== 'none', W = () => net === 'both';
    const ride = (i, a, b, ms) => k.tween(ms, t => { const [x, z] = P(a + (b - a) * t); crates[i].position.set(x, H, z); crates[i].rotation.y = -(a + (b - a) * t) + Math.PI / 2; }, k.ease.lin);
    const sad = n => { for (let i = 0; i < 9; i++) crowd.color(i, (i * 4) % 9 < n ? C.red : CC[i % 5]); k.state(stall, n ? 'hot' : null); stallL.text(n ? 'Khách gặp lỗi' : 'Quầy thật').cls(n ? 'hot' : ''); };
    const reset = () => { crates.forEach((c, i) => { c.visible = true; c.position.set(...HOME(i)); c.rotation.set(0, 0, 0); c.scale.setScalar(1); k.state(c, null); }); sad(0); bar.visible = !auto; k.state(btn, auto ? 'ghost' : null); btnL.text(auto ? 'Không cần bấm' : 'Chờ người bấm').cls(auto ? 'off' : 'yel'); k.state(test, T() ? null : 'ghost'); testL.text(T() ? 'Bàn nếm' : 'Không ai nếm').cls(T() ? '' : 'off'); k.state(mon, null); mon.visible = W(); monL.show(W()); back.visible = W(); backL.show(W()); anL.text('An').cls(''); k.stat('t', '–'); k.stat('slip', 0); k.stat('hurt', '–'); };
    const home = (i, from) => { k.state(crates[i], 'hot'); return from === 'test' ? k.hop(crates[i], { x: HOME(i)[0], y: HOME(i)[1], z: HOME(i)[2] }, 1.6, 850) : ride(i, A.shop, A.home, 1300).then(() => k.hop(crates[i], { x: HOME(i)[0], y: HOME(i)[1], z: HOME(i)[2] }, .5, 350)); };
    // Qua bàn nếm; trả về false nếu bị chặn
    const taste = async i => { await ride(i, A.an, A.test, 700); if (!T()) return true; if (BUG[i] !== 'test') { k.puff([P(A.test)[0], 1, P(A.test)[1]], { n: 5, color: C.mint, size: .06 }); return true; } k.note('Bàn nếm chặn được một cái hỏng, trả về cho An.'); await home(i, 'test'); return false; };
    const sell = async i => { await k.hop(crates[i], { x: 3.92, y: 1.04, z: -.6 }, .8, 380); crates[i].visible = false; };
    let slip = 0; const broke = i => { slip++; k.stat('slip', slip, W() ? 'warn' : 'bad'); sad(slip * 4); k.puff([4.1, 1.6, .2], { n: 12, color: C.red }); };
    const run = () => k.run(async () => {
      reset(); slip = 0; await k.wait(200); k.note('An gộp sáu thay đổi nhỏ, có cái chỉ sửa một chữ.');
      if (auto) {
        await Promise.all(crates.map(async (_, i) => {
          await k.wait(i * 720); if (!await taste(i)) return; await ride(i, A.test, A.shop, 1100); if (!i) k.stat('t', '~2 giờ', 'good'); await sell(i); if (!BUG[i]) return; broke(i);
          if (!W()) { k.note(BUG[i] === 'test' ? 'Cái này nếm là biết hỏng, mà không ai nếm. Khách lãnh.' : 'Lỗi này chỉ lộ khi khách dùng thật. Không ai canh nên không ai hay.', 'bad'); return; }
          k.note('Khách vừa gặp lỗi. Người canh quầy rút đúng cái vừa ra về.', 'bad'); k.state(mon, 'hot'); await k.wait(450); crates[i].visible = true; sad(0); k.stat('hurt', '~5 phút', 'good'); k.state(mon, null); await home(i, 'shop');
        }));
        await k.wait(500); if (!W()) k.stat('hurt', '~nửa ngày', 'bad');
        k.note({ none: 'Nhanh thật, mà lỗi cũng tới tay khách nhanh y vậy. Chưa có lưới thì đừng bỏ nút.', test: 'Nếm kỹ chặn được một cái, còn một cái vẫn lọt. Thiếu người canh quầy.', both: 'Không ai bấm nút: bốn cái tốt ra ngay, hai cái hỏng tự quay về.' }[net], W() ? 'good' : 'bad'); return;
      }
      const wait = []; await Promise.all(crates.map(async (_, i) => { await k.wait(i * 330); if (!await taste(i)) return; const n = wait.push(i) - 1; await ride(i, A.test, A.gate - .16 - n * .165, 700); }));
      k.note('Xong hết rồi mà phải nằm chờ người rảnh để bấm.'); for (const t of ['nửa ngày', '1 ngày', '2 ngày']) { await k.wait(520); k.stat('t', t, t === '2 ngày' ? 'bad' : 'warn'); anL.text('Chờ ' + t).cls('hot'); }
      k.note(`Có người bấm. ${wait.length} thay đổi ra cùng một lượt.`); bar.visible = false; await k.shake(btn, 250, .04); await Promise.all(wait.map(async (i, n) => { await k.wait(n * 130); await ride(i, A.gate - .16 - n * .165, A.shop, 700); await sell(i); if (BUG[i]) broke(i); })); anL.text('An').cls(''); await k.wait(700);
      if (W()) { k.state(mon, 'hot'); k.note('Có lỗi. Mà năm cái ra chung, biết cái nào hỏng? Đành rút hết về.', 'bad'); await k.wait(900); sad(0); k.stat('hurt', '~5 phút', 'good'); k.state(mon, null); await Promise.all(wait.map(async (i, n) => { await k.wait(n * 190); crates[i].visible = true; await home(i, 'shop'); })); k.note('Bốn cái tốt cũng phải quay về theo. Ra từng cái nhỏ thì chỉ rút đúng một cái.', 'bad'); return; }
      k.stat('hurt', '~nửa ngày', 'bad'); k.note(T() ? 'Chờ 2 ngày để được bấm, mà lỗi vẫn lọt. Cái nút không nếm bánh giúp ai.' : 'Chờ 2 ngày mà cả hai lỗi vẫn lọt. Người bấm nút đâu có nếm từng cái.', 'bad');
    });
    reset();

    return {
      fit: { center: [0, .95, 0], box: [10.6, 2.6, 6.2], az: 0, pol: .95, tall: { box: [10.4, 2.6, 6.2], az: 0, pol: .8 } },
      stats: [['t', 'Tới tay khách'], ['slip', 'Lỗi lọt'], ['hurt', 'Khách chịu']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Bước cuối', options: [['wait', 'Chờ người bấm'], ['auto', 'Tự ra bản']], value: 'wait' },
        { type: 'btn', id: 'go', label: 'Gộp 6 thay đổi', main: true },
        { type: 'seg', id: 'net', label: 'Lưới', options: [['none', 'Không lưới'], ['test', 'Nếm kỹ'], ['both', 'Nếm + canh quầy']], value: 'test' },
      ],
      hello: 'Sáu thay đổi nhỏ đã xong. Bấm “Gộp 6 thay đổi” xem bao lâu tới tay khách.',
      on(id, v) { if (id === 'go') return run(); if (id === 'mode') auto = v === 'auto'; if (id === 'net') net = v; k.run(async () => reset()); k.note(id === 'mode' ? (auto ? 'Qua bàn nếm là đi thẳng ra quầy, không ai bấm.' : 'Bản nào cũng dừng trước nút, chờ người bấm.') : { none: 'Không nếm, không canh. Cứ thế mà ra.', test: 'Máy nếm từng cái trước khi cho đi tiếp.', both: 'Nếm trước khi ra, canh quầy sau khi ra, hỏng thì tự lùi.' }[net]); },
    };
  },
};
