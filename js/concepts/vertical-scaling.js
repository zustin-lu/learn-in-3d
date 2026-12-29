import { kitchen } from './horizontal-scaling.js';
import { queueSim } from './load-balancer.js';

const vn = n => n.toLocaleString('vi');
// Giá đi thẳng theo CPU (AWS m5: ~35 $ mỗi CPU mỗi tháng, 2 lên 96 CPU là 48 lần). Sức thật chỉ tăng ~24 lần vì khóa và phần code chạy một luồng.
const LV = [{ n: 1, cpu: 2, cap: 500, cost: 70, vis: .7, s: 1 }, { n: 2, cpu: 8, cap: 2000, cost: 280, vis: 1.6, s: 1.22 }, { n: 4, cpu: 32, cap: 6000, cost: 1120, vis: 2.8, s: 1.48 }, { n: 6, cpu: 96, cap: 12000, cost: 3360, vis: 4, s: 1.8 }];
export default {
  real: 'Bếp một người',
  map: [['Đầu bếp khỏe hơn', 'CPU mạnh hơn'], ['Mặt bếp rộng hơn', 'Nhiều RAM hơn'], ['Đóng bếp để thay lò', 'Downtime khi nâng cấp'], ['Đầu bếp ốm là nghỉ bán', 'Một điểm chết duy nhất']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Một đầu bếp nấu không kịp thì mình đổi người khỏe hơn, bếp to hơn. Dễ lắm. Nhưng người khỏe nhất cũng chỉ có hai tay, và người đó ốm là quán nghỉ.',
  kid: ['Cứ đổi người khỏe hơn mãi được không ạ?',
    ['Không. Tới lúc không còn ai khỏe hơn nữa, mà giá lại đắt kinh khủng.', '“Giống siêu nhân, có mỗi một người!”'],
    ['Không. Vertical scaling có giới hạn và là single point of failure.', '“Xinh-gồ gì ạ?” Đúng hết, nhưng Na không hình dung ra. Thử nói về một đầu bếp chỉ có hai tay.'],
    ['Được. Cứ trả thêm tiền thì lúc nào cũng tìm được người khỏe hơn nữa.', '“Có ai nấu một lúc nghìn món không ạ?” Không có. Nhiều tiền mấy cũng chạm trần.']],
  gaps: [
    ['Đổi bếp thì quán có phải nghỉ không?', 'Thường phải đóng một lúc để thay, nên hay làm lúc vắng khách.', 'Bấm “Nâng cấp máy”.'],
    ['Người đó ốm thì ai nấu?', 'Không ai cả. Chỉ có một người nên quán nghỉ luôn.', 'Bấm “Làm hỏng máy”.'],
    ['Vậy sao không thuê nhiều người ngay từ đầu?', 'Vì đổi một người khỏe hơn thì nhanh, khỏi bày thêm việc chia khách. Quán còn nhỏ thì vậy là đủ.'],
  ],
  when: ['Mới bắt đầu, cần cứu gấp trong hôm nay', 'Database: nâng máy dễ hơn sharding nhiều', 'Phần mềm chưa chạy được trên nhiều máy'],
  cost: ['Có trần, máy to nhất cũng có hạn', 'Càng to càng đắt, mà sức thật thường tăng ít hơn giá', 'Vẫn chỉ một máy, hỏng là sập cả web'],
  numbers: [['Giá máy 96 CPU so với 2 CPU (AWS m5)', '48 lần'], ['Sức thật trong mô hình này', '~24 lần']],
  say: 'Bước đầu tôi nâng cấp máy vì nhanh và không phải sửa code. Nhưng nó có trần và vẫn là một điểm chết, nên tôi sẽ chuyển sang scale ngang khi tải tăng tiếp.',
  deep: [
    ['Sao không scale ngang luôn từ đầu?', 'Vì phải thêm load balancer, tách phiên đăng nhập, lo deploy nhiều máy. Vài nghìn người dùng thì một máy tốt là đủ và rẻ hơn.'],
    ['Nâng máy có phải tắt web không?', 'Thường có, vài phút để khởi động lại. Với database thì nâng bản sao trước, rồi chuyển nó lên làm máy chính để gần như không gián đoạn.'],
    ['Tăng CPU gấp đôi có nhanh gấp đôi?', 'Không chắc. Nếu nghẽn ở ổ đĩa, khóa, hay code chỉ chạy một luồng thì thêm CPU gần như vô ích. Đo trước rồi mới nâng.'],
  ],
  quiz: [
    { q: 'Startup có 3.000 người dùng, web chậm vì CPU server đầy, tối nay phải ổn. Làm gì trước?', a: ['Viết lại code cho nhẹ hơn', 'Nâng lên máy mạnh hơn', 'Nâng cấp máy của database'], ok: 1, why: 'Nâng máy mất vài phút, viết lại code mất nhiều ngày, còn database không nghẽn. Qua tối nay rồi mới tính scale ngang.' },
    { q: 'Điều nào nâng cấp máy KHÔNG giải quyết được?', a: ['CPU đang chạy 100%', 'Thiếu RAM nên hay bị treo', 'Máy hỏng là cả web chết'], ok: 2, why: 'Dù to cỡ nào vẫn chỉ là một máy. Muốn chịu được hỏng máy thì phải có từ hai máy trở lên.' },
    { q: 'CPU mới dùng 15%, ổ đĩa 100%, web chậm. Mua thêm CPU thì sao?', a: ['Gần như không đổi gì', 'Nhanh lên khoảng gấp đôi', 'Nhanh hơn một chút xíu'], ok: 0, why: 'Phải nâng đúng chỗ nghẽn. Ở đây là ổ đĩa, nên thêm index, thêm cache hoặc đổi ổ nhanh hơn.' },
  ],

  demo(k) {
    const { G, C } = k;
    k.platform(12, 6.4, '#f6ead3', .14);
    k.build([[G.box(.14, 3.4, 5.6, .04), C.white, 5.7, 1.84, 0], [G.box(.18, .16, 5.7, .04), C.pink, 5.7, 3.56, 0]]);
    // Bốn cỡ bếp dựng sẵn, chỉ hiện một
    const K = LV.map(l => { const b = kitchen(k, l.n); b.g.remove(b.chef); b.chef.removeFromParent(); b.g.rotation.y = -Math.PI / 2; b.g.visible = false; return b; });
    const chef = k.person(C.white, { hat: 'chef' }), arms = k.build(() => [[G.sph(.13, 12), '#ffd2ab', -.3, .5, .08], [G.sph(.13, 12), '#ffd2ab', .3, .5, .08]]), body = k.group(chef, arms), spot = k.group(body);
    spot.position.set(4.75, .14, 0); body.rotation.y = -Math.PI / 2;
    const hood = k.build([[G.cyl(.34, .8, .5, 4), C.gray, 0, 0, 0, { ry: Math.PI / 4, f: 'metal' }], [G.box(.42, .9, .42, .04), C.gray, 0, .65, 0, { f: 'metal' }]]); hood.position.set(4.1, 3.3, 0);
    let lv = 0, load = 1200, acc = 0, clock = 0, state = 'on';
    const lanes = [{ rate: LV[0].vis }];
    const S = queueSim(k, { lanes, max: 40, entry: [-5.8, 2.4], gate: [-4.6, 2.2], pick: () => state === 'broken' ? -1 : 0, out: 5.4, cap: 34, speed: 4.4,
      slot: (l, i, p) => { const r = i / 9 | 0, c = i % 9; p[0] = 2.75 - (r % 2 ? 8 - c : c) * .78; p[1] = r * .84; } });
    S.onDone = () => k.puff([3.3, 1.6, 0], { n: 4, color: C.mint, size: .06 });
    k.explain(spot, 'Đầu bếp', () => state === 'broken' ? 'nghỉ ốm. Chỉ có một người nên quán đóng cửa.' : `CPU của server, đang có ${LV[lv].cpu} nhân.`, { y: -9 }).show(false);
    const range = k.group(...K.map(b => b.g)); range.position.set(3.9, .14, 0);
    const machine = k.explain(range, 'Cỡ máy', 'bếp càng rộng (RAM, CPU) thì càng nấu được nhiều món cùng lúc.', { y: 2.76, tone: 'yel' });
    const use = () => load / LV[lv].cap;
    const show = () => { const u = use(), off = state !== 'on'; k.stat('u', off ? 'dừng' : Math.round(u * 100) + '%', off || u > 1 ? 'bad' : u > .8 ? 'warn' : 'good'); k.stat('cap', vn(LV[lv].cap) + '/s'); k.stat('cost', '~' + vn(LV[lv].cost) + ' $'); machine.text(state === 'broken' ? 'Máy hỏng' : state === 'swap' ? 'Đang thay máy…' : `${LV[lv].cpu} CPU`).cls(off ? 'hot' : u > 1 ? 'hot' : 'yel'); };
    const setLv = i => { lv = i; lanes[0].rate = LV[i].vis; K.forEach((b, j) => { b.g.visible = j === i; }); k.stage.shadowFrames = 2; };
    const power = st => { state = st; S.dead[0] = false; lanes[0].rate = st === 'on' ? LV[lv].vis : 0; k.state(K[lv].g, st === 'on' ? null : 'dead'); k.state(body, st === 'on' ? null : 'dead'); show(); };
    const say = () => use() > 1 ? k.note(`Máy chịu ${vn(LV[lv].cap)} khách/s mà đang có ${vn(load)}. Hàng cứ dài ra.`, 'bad') : k.note(`Dùng ${Math.round(use() * 100)}% sức, hàng vơi dần. Giá giờ ~${vn(LV[lv].cost)} $ mỗi tháng.`, 'good');
    const swap = i => k.run(async () => {
      power('swap'); k.note('Thay máy phải dừng phục vụ vài phút (downtime).', 'bad'); k.puff([3.9, 1.2, 0], { n: 16, color: ['#ffffff', C.gray], up: 1.6 });
      await k.move(K[lv].g, { y: -1.8 }, 450, k.ease.in); K[lv].g.position.y = 0; k.state(K[lv].g, null); setLv(i); K[i].g.position.y = 2.5;
      k.move(body, { s: LV[i].s }, 700, k.ease.back); await k.move(K[i].g, { y: 0 }, 700, k.ease.bounce); body.scale.setScalar(LV[i].s); await k.wait(500);
      power('on'); say();
    });
    setLv(0); show();
    return {
      fit: { center: [0, 1.5, 0], box: [11.6, 3.6, 6], az: -.5, pol: 1, tall: { az: -.42, pol: .85 } },
      stats: [['u', 'Tải của máy'], ['cap', 'Sức chứa'], ['cost', 'Tiền mỗi tháng']],
      controls: [
        { type: 'btn', id: 'up', label: 'Nâng cấp máy', main: true },
        { type: 'btn', id: 'break', label: 'Làm hỏng máy' },
        { type: 'btn', id: 'back', label: 'Về máy nhỏ' },
        { type: 'range', id: 'load', label: 'Khách/giây', min: 400, max: 14000, step: 400, value: 1200, format: vn },
      ],
      hello: 'Một bếp nhỏ, khách xếp hàng dài. Thử nâng cấp máy.',
      on(id, v) {
        if (id === 'up') { if (state === 'swap') return; if (lv === LV.length - 1) return k.note('Hết máy to hơn để mua. Đây là trần của cách này, phải thêm máy.', 'bad'); swap(lv + 1); }
        if (id === 'back' && state !== 'swap') swap(0);
        if (id === 'break') {
          if (state === 'swap') return;
          if (state === 'broken') { power('on'); return say(); }
          power('broken'); S.drop(0); k.puff([4, 1.6, 0], { n: 24, color: [C.steel, C.red, C.orange], up: 2.6, g: .8, life: 1.4 }); k.note('Máy to cỡ nào mà chỉ có một thì hỏng là đóng cửa. Bấm lần nữa để sửa.', 'bad');
        }
        if (id === 'load') { load = v; show(); if (state === 'on') say(); }
      },
      tick(dt, t) {
        acc += dt * Math.min(5, use() * LV[lv].vis); if (acc >= 1) { acc -= 1; S.spawn(); }
        S.step(dt, t);
        chef.position.y = arms.position.y = state === 'on' ? Math.abs(Math.sin(t * (use() > 1 ? 13 : 6))) * .05 : 0;
        clock += dt; if (clock > .5) { clock = 0; if (state === 'on' && use() > 1) k.puff([4.7, 2.2 * LV[lv].s, 0], { n: 2, color: '#9fd4ff', up: 1.2, size: .05, life: .5 }); }
      },
    };
  },
};
