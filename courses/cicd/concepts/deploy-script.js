// Đường ray 7 ga: đi bộ thì có hôm sót một ga, tàu chạy trên ray thì ghé đủ, gặp ga hỏng là dừng.
import { makeNode } from '../world/models.js';

export default {
  real: 'Tàu chạy theo ray',
  map: [['Đường ray đặt sẵn 7 ga', 'Script ghi đủ 7 bước'], ['Đi bộ, sót một ga', 'Làm tay, quên một bước'], ['Ga hỏng thì tàu dừng', 'Bước lỗi thì script dừng'], ['Hộp bánh tới tiệm', 'Bản mới chạy trên server']],
  plain: 'Đi bộ qua bảy chỗ thì có hôm quên ghé một chỗ. Đặt đường ray một lần rồi cho tàu chạy, tàu ghé đủ bảy chỗ, hôm nào cũng vậy. Chỗ nào hỏng thì tàu dừng lại ngay.',
  kid: ['Ghi ra giấy rồi đọc theo không được ạ?',
    ['Được, và đỡ quên hơn. Nhưng mắt người vẫn nhảy dòng, tàu trên ray thì không.', '“Na đọc truyện cũng hay nhảy dòng!”'],
    ['Được, nhưng script thì chạy đủ mọi bước deploy, lần nào cũng y như nhau hết.', '“Sờ-cờ-ríp là gì ạ?” Đúng, mà Na không hiểu tên gọi. Kể chuyện đoàn tàu đi.'],
    ['Không được, viết ra giấy thì chữ sẽ mờ dần, rồi các bước tự đổi chỗ cho nhau.', '“Chữ biết chạy ạ?” Không. Ghi ra giấy vẫn tốt, chỉ là người đọc vẫn có lúc sót.']],
  gaps: [
    ['Tới chỗ thứ tư thì hỏng, tàu có nên đi tiếp không?', 'Không. Đi tiếp là giao hộp thiếu đồ. Dừng lại, báo rõ hỏng ở đâu, tiệm vẫn bán mẻ cũ.', 'Chọn “Chạy script” và “Bước 4 lỗi”, bấm “Ra bản”.'],
    ['Sửa xong cho tàu chạy lại từ đầu, có bị làm hai lần không?', 'Đặt ray khéo thì chạy lại vẫn ổn: chỗ nào xong rồi thì bỏ qua, hoặc làm lại mà không hại gì.'],
    ['Lỡ đặt đường ray sai thì sao?', 'Thì lần nào cũng sai y như nhau, nên dễ thấy. Sửa ray một lần là đúng cho mọi chuyến sau.'],
  ],
  when: ['Ra bản từ lần thứ hai trở đi', 'Muốn ai trong nhóm cũng ra bản được', 'Trước khi dựng pipeline, vì pipeline gọi lại script này'],
  cost: ['Viết và chạy thử script mất nửa buổi', 'Script sai thì sai nhanh và sai đều', 'Server đổi thì script phải đổi theo'],
  numbers: [['Làm tay 7 bước', '~40 phút'], ['Chạy script', '~10 phút'], ['Số lệnh phải nhớ', '1']],
  say: 'Tôi gom mọi bước ra bản vào một script cất chung với code. Script dừng ngay ở bước lỗi, chạy lại lần hai không gây hại, nên ai trong nhóm cũng ra bản được.',
  deep: [
    ['Chạy lại lần hai không gây hại gọi là gì?', 'Idempotent. “Tạo thư mục nếu chưa có” chạy mười lần vẫn như một lần. Còn “thêm một dòng vào cuối file” thì mỗi lần chạy lại dư thêm một dòng.'],
    ['Staging và production nên có hai script riêng không?', 'Không. DORA khuyên nơi nào cũng deploy theo cùng một cách, chỉ khác phần cấu hình. Nhờ vậy mỗi lần ra staging là một lần diễn tập cho production.'],
    ['Script chạy hết mà app vẫn hỏng thì sao?', 'Thêm bước cuối là smoke test: máy tự xem app có đang chạy không, database có nối được không. Không đạt thì script báo lỗi, chưa coi là xong.'],
  ],
  quiz: [
    { q: 'Script 7 bước gặp lỗi ở bước 4. Nó nên làm gì?', a: ['Dừng lại và báo rõ bước 4 lỗi gì', 'Bỏ qua bước 4, làm nốt cho xong', 'Làm lại bước 4 mãi tới khi được'], ok: 0, why: 'Các bước sau dựa vào bước trước. Đi tiếp là đưa một bản dở dang cho khách.' },
    { q: 'Script có bước “tạo bảng đơn hàng”. Chạy lần hai thì lỗi vì bảng đã có. Sửa sao?', a: ['Dặn cả nhóm đừng chạy script lần hai', 'Đổi thành “tạo bảng nếu chưa có”', 'Xóa bảng cũ rồi tạo lại bảng mới'], ok: 1, why: 'Chạy lại phải an toàn. Xóa bảng thì chạy lại được thật, nhưng mất sạch đơn của khách.' },
    { q: 'Chỉ Bình biết cách ra bản, và Bình sắp nghỉ hai tuần. Cách nào chắc nhất?', a: ['Bình mang laptop theo, ai cần thì gọi', 'Bình ghi 7 bước ra giấy, dán lên tường', 'Bình viết script, An chạy thử trước mặt'], ok: 2, why: 'Script cất chung với code thì ai cũng chạy được. An chạy thử để lộ ra bước nào Bình còn giữ trong đầu.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, R = 1.6, CX = 1.75, CZ = .1, X0 = -2.75, L1 = CX - X0, ARC = Math.PI * R, LEN = L1 * 2 + ARC;
    const NAME = ['Lấy code', 'Cài thư viện', 'Đóng gói', 'Chép lên', 'Đổi cấu hình', 'Chuyển bản', 'Khởi động lại'], AT = [.95, 2.4, 3.85, L1 + ARC / 2, L1 + ARC + .65, L1 + ARC + 2.1, L1 + ARC + 3.55];
    // Quên bước nào thì hỏng kiểu đó. Xếp sẵn thay vì ngẫu nhiên để lần bấm đầu chắc chắn thấy đau
    const FORGET = [7, 0, 5, 2], WHY = { 7: 'Quên bước 7, khởi động lại. Khách vẫn thấy bản cũ, tưởng bạn chưa làm gì.', 5: 'Quên bước 5, đổi cấu hình. App mới nối nhầm chỗ, khách thấy lỗi.', 2: 'Quên bước 2, cài thư viện. App mới thiếu đồ, mở không lên.' };
    k.platform(9.9, 6.6, '#f1e2c8', Y);
    // Ray chữ U: hai thanh cách nhau .36
    const rail = r => { const p = [[X0, 0, CZ - r], [X0 / 2 + CX / 2, 0, CZ - r]]; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i / 10 * Math.PI; p.push([CX + Math.cos(a) * r, 0, CZ + Math.sin(a) * r]); } return [...p, [X0 / 2 + CX / 2, 0, CZ + r], [X0, 0, CZ + r]].map(q => [q[0], Y + .07, q[2]]); };
    const at = d => { if (d < L1) return [X0 + d, CZ - R, 0]; if (d < L1 + ARC) { const a = (d - L1) / R; return [CX + Math.sin(a) * R, CZ - Math.cos(a) * R, a]; } return [CX - (d - L1 - ARC), CZ + R, Math.PI]; };
    const ties = k.many(G.box(.12, .05, .62, .01), 32, { color: C.wood }); for (let i = 0; i < 32; i++) { const [x, z, a] = at((i + .5) / 32 * LEN); ties.set(i, x, Y + .025, z, 1, -a); }
    const track = [-.18, .18].map(o => k.pipe(k.path(rail(R + o)), { color: C.steel, r: .045 }));
    // 7 ga
    const lamp = AT.map((d, i) => { const [x, z] = at(d), side = i === 3, px = side ? x + .8 : x, pz = side ? z : z - .75; k.build([[G.cyl(.05, .05, 1.2, 10), C.woodDark, 0, .6, 0], [G.cyl(.17, .2, .06, 18), C.wood, 0, .03, 0]], 'cot').position.set(px, Y, pz); const s = k.sign(i + 1, .58, .58, { bg: C.navy, fg: '#fffdf7' }); s.position.set(px, Y + .95, pz + .07); const n = k.sign(NAME[i], 1.34, .34, { size: .22 }); n.position.set(px, Y + .46, pz + .08); const l = k.mesh(G.sph(.17), C.gray); l.position.set(px, Y + 1.38, pz); k.tap(l, () => k.note(`Bước ${i + 1}: ${NAME[i].toLowerCase()}. Đủ cả 7 thì bản mới mới chạy đúng.`)); return l; });
    const light = (i, c) => { lamp[i].material.color.set(c); lamp[i].material.emissive.set(c === C.gray ? '#000' : c); lamp[i].material.emissiveIntensity = .35; if (c !== C.gray) k.pop(lamp[i]); };
    // Người đi bộ, tàu, hộp bánh, tờ script, server, khách
    const you = k.person(C.orange), train = k.build([[G.box(1, .14, .46, .04), C.navy, 0, .2, 0], [G.cyl(.19, .19, .56, 20), C.yellow, .2, .46, 0, { rz: Math.PI / 2 }], [G.box(.36, .56, .46, .05), C.yellow, -.28, .54, 0], [G.box(.44, .06, .54, .02), C.woodDark, -.28, .85, 0], [G.cyl(.09, .06, .22, 14), C.navy, .32, .73, 0], ...[-.3, .05, .36].flatMap(x => [-.22, .22].map(z => [G.cyl(.11, .11, .06, 16), C.dark, x, .14, z, { rx: Math.PI / 2 }]))]);
    const box = k.crate(C.wood, .4), scroll = makeNode(k, { k: 'script' }), sv = makeNode(k, { k: 'server' }), ver = k.sign('bản cũ', 1.1, .4), guests = k.crowd(3, [C.pink, C.sky, C.white]);
    scroll.position.set(-3.95, Y, -1.75); sv.position.set(-3.95, Y, 1.25); sv.scale.setScalar(.85); ver.position.set(-3.95, Y + .98, 1.75); you.scale.setScalar(1.15); train.scale.setScalar(1.2);
    k.explain(scroll, 'Script', () => auto ? 'bảy bước viết sẵn. Máy đọc từ trên xuống, bước nào lỗi thì dừng.' : 'chưa dùng. Các bước đang nằm hết trong đầu bạn.', { y: 2.15 });
    const youL = k.explain(you, 'Bạn', 'nhớ 7 bước bằng đầu. Hôm nào mệt là có bước bị sót.', { y: 1.6 }), trainL = k.explain(train, 'Máy', 'chạy script: ghé đủ ga, đúng thứ tự, không cần ai nhớ giùm.', { y: 1.5 });
    const svL = k.explain(sv, 'Server', 'đang chạy bản cũ cho tới khi cả 7 bước xong hết.', { y: 1.85 });

    let auto = false, fail = false, n = 0; const tally = { h: [0, 0], a: [0, 0] };
    const who = () => auto ? train : you;
    const ride = d => { const [x, z, a] = at(Math.min(d, LEN)), o = who(); o.position.set(x, auto ? Y + .09 : Y + .05 + Math.abs(Math.sin(d * 5)) * .07, z); o.rotation.y = auto ? -a : Math.PI / 2 - a; const s = auto ? 0 : .4; box.position.set(x + Math.cos(a) * s, o.position.y + (auto ? 1.05 : .5), z + Math.sin(a) * s); if (auto) box.position.x -= Math.cos(a) * .34, box.position.z -= Math.sin(a) * .34; box.rotation.y = -a; };
    const face = (c, st, t, cls, v) => { for (let i = 0; i < 3; i++) guests.color(i, c || [C.pink, C.sky, C.white][i]); k.state(sv, st); svL.text(t).cls(cls); ver.set(v, st === 'hot' ? C.red : cls === 'good' ? C.mint : C.white, st === 'hot' || cls === 'good' ? '#ffffff' : C.navy); };
    const score = () => { k.stat('h', tally.h[1] ? `${tally.h[0]}/${tally.h[1]} lần` : '–', tally.h[0] ? 'bad' : ''); k.stat('a', tally.a[1] ? `${tally.a[0]}/${tally.a[1]} lần` : '–', tally.a[1] ? 'good' : ''); };
    const reset = () => { lamp.forEach((l, i) => { light(i, C.gray); l.scale.setScalar(1); }); you.visible = !auto; train.visible = auto; youL.show(!auto); trainL.show(auto); track.forEach(t => t.material.color.set(auto ? C.navy : C.steel)); k.state(scroll, auto ? null : 'dim'); box.scale.setScalar(1); box.visible = true; ride(.15); for (let i = 0; i < 3; i++) guests.set(i, -4.55 + i * .62, 2.75, Math.PI, .85, Y); face(null, null, 'Server', '', 'bản cũ'); score(); k.stat('t', '–'); };
    const end = (bad, time) => { const t = tally[auto ? 'a' : 'h']; t[1]++; if (bad) t[0]++; score(); k.stat('t', time, auto ? 'good' : 'warn'); };
    const deliver = async () => { await k.hop(box, { x: -3.95, y: Y + 1, z: 1.25 }, 1, 550); box.visible = false; };
    const go = () => k.run(async () => {
      reset(); const skip = auto || fail ? 0 : FORGET[n++ % 4], ms = auto ? 300 : 560; let d = .15;
      k.note(auto ? 'Gõ một lệnh. Máy đọc script và làm từng bước.' : 'Bạn đi bộ qua từng bước, vừa đi vừa nhớ.');
      for (let i = 0; i < 7; i++) {
        const from = d, to = AT[i]; d = to; await k.tween(ms * (to - from) / 1.6, t => ride(from + (to - from) * t), auto ? k.ease.lin : k.ease.io);
        if (skip === i + 1) { k.shake(lamp[i], 300, .04); continue; }
        if (fail && i === 3) {
          light(i, C.red); k.puff(lamp[i], { n: 12, color: C.red });
          if (auto) { k.shake(train, 500, .05); await k.wait(500); end(false, '~5 phút'); k.note('Bước 4 lỗi: rớt mạng. Script dừng ngay, khách vẫn dùng bản cũ, không hề biết.', 'good'); return; }
          k.note('Bước 4 báo lỗi, chữ chạy vèo qua. Bạn đang vội nên không để ý.'); await k.wait(900); continue;
        }
        light(i, C.mint); k.stat('t', auto ? `~${Math.round((i + 1) * 1.4)} phút` : `~${(i + 1) * 5} phút`); if (!auto && i === 4 && !fail) k.note('Còn hai bước nữa. Nhớ là bước nào không?'); await k.wait(auto ? 60 : 110);
      }
      const from = d; await k.tween(ms, t => ride(from + (LEN - from) * t)); await deliver(); if (skip) light(skip - 1, C.red);
      if (skip === 7) { face(C.gray, 'dim', 'Vẫn là bản cũ', 'hot', 'bản cũ'); end(true, '~40 phút'); k.note(WHY[7], 'bad'); return; }
      if (skip || fail) { face(C.red, 'hot', 'App lỗi!', 'hot', 'lỗi'); k.shake(sv); end(true, '~40 phút'); k.note(skip ? WHY[skip] : 'File chép dở mà vẫn chuyển sang bản mới. Khách lãnh đủ.', 'bad'); return; }
      face(C.mint, null, 'Bản mới', 'good', 'bản mới'); k.puff([-3.95, 2, 1.3], { n: 18, color: [C.mint, C.yellow, C.pink] }); end(false, auto ? '~10 phút' : '~40 phút');
      k.note(auto ? 'Đủ 7 bước, đúng thứ tự. Lần thứ một trăm cũng y như lần này.' : 'Lần này nhớ đủ cả 7 bước. Bấm lần nữa xem có nhớ mãi được không.', 'good');
    });
    reset();

    return {
      fit: { center: [0, .9, .2], box: [9.6, 2.7, 6], az: .1, pol: .92, tall: { center: [0, .8, .3], box: [9.5, 2.4, 5.4], az: 0, pol: .84 } },
      stats: [['h', 'Tay làm hỏng'], ['a', 'Script hỏng'], ['t', 'Lần này mất']],
      controls: [
        { type: 'seg', id: 'mode', options: [['hand', 'Làm tay'], ['auto', 'Chạy script']], value: 'hand' },
        { type: 'btn', id: 'go', label: 'Ra bản', main: true },
        { type: 'seg', id: 'fail', label: 'Chuyện xảy ra', options: [['no', 'Suôn sẻ'], ['yes', 'Bước 4 lỗi']], value: 'no' },
      ],
      hello: 'Có 7 bước phải nhớ. Bấm “Ra bản” vài lần xem có lần nào sót không.',
      on(id, v) { if (id === 'mode') { auto = v === 'auto'; k.run(async () => reset()); k.note(auto ? 'Bảy bước viết thành một lệnh. Máy đi theo ray, không sót ga nào.' : 'Tự tay làm từng bước, nhớ tới đâu làm tới đó.'); } if (id === 'fail') { fail = v === 'yes'; k.run(async () => reset()); k.note(fail ? 'Bước 4 sẽ rớt mạng giữa chừng. Ai nhận ra?' : 'Mạng tốt, máy tốt. Chỉ còn chuyện nhớ hay quên.'); } if (id === 'go') go(); },
    };
  },
};
