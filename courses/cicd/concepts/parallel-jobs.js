// Đường băng cho từng máy CI: việc nào làm cùng lúc được, việc nào phải chờ, và vì sao thêm máy tới lúc hết nhanh.
import { makeNode } from '../world/models.js';
const L = 6, WAIT = 2; // số đường băng; phút đóng hộp

export default {
  real: 'Ba người, ba lò',
  map: [['Mỗi người một lò', 'Mỗi job một máy (runner)'], ['Bánh, kem, trà làm cùng lúc', 'Các job chạy song song'], ['Đủ món mới được đóng hộp', 'Job khai báo needs'], ['Món làm lâu nhất', 'Đường dài nhất (critical path)']],
  plain: 'Nướng bánh, đánh kem, pha trà. Một người làm thì xong món này mới tới món kia. Ba người làm cùng lúc thì chỉ phải chờ món lâu nhất. Riêng đóng hộp thì phải đợi đủ cả ba.',
  kid: ['Vậy gọi một trăm người tới là xong liền ạ?',
    ['Không. Bánh vẫn phải nướng đủ lâu, thêm người thì họ chỉ đứng nhìn cái lò thôi.', '“Chín mươi bảy người đứng nhìn lò!”'],
    ['Không. Critical path giữ nguyên thì thêm bao nhiêu runner pipeline cũng vậy thôi.', '“Cờ-ri-ti-cồ là gì ạ?” Đúng, mà Na không hiểu. Kể chuyện cả đám người đứng nhìn một cái lò đi.'],
    ['Đúng rồi. Càng đông người thì lò càng nóng, bánh chín nhanh gấp cả trăm lần luôn.', '“Đông người thì lò nóng lên ạ?” Không. Cái bánh cần bao lâu thì vẫn cần bấy lâu.']],
  gaps: [
    ['Món lâu nhất vẫn lâu, muốn nhanh nữa thì sao?', 'Chẻ món đó ra nhiều phần, mỗi người lo một phần. Thêm người mà không chẻ thì vô ích.', 'Chọn “6 máy” và “Chẻ làm 4”, bấm “Chạy CI”.'],
    ['Vậy chẻ thật nhỏ, một trăm phần luôn được không?', 'Ai tới cũng phải rửa tay, đeo tạp dề. Chẻ nhỏ quá thì lo chuẩn bị còn lâu hơn làm.', 'Chọn “1 máy” và “Chẻ làm 4”, bấm “Chạy CI”.'],
    ['Cho đóng hộp làm luôn từ đầu có nhanh hơn không?', 'Chưa có bánh thì đóng cái gì? Việc nào cần kết quả của việc khác thì đành phải chờ.'],
  ],
  when: ['Các việc không cần kết quả của nhau', 'Một việc quá lâu mà chẻ ra được', 'Cùng bộ test phải chạy trên nhiều phiên bản'],
  cost: ['Nhanh hơn chứ không rẻ hơn: phút máy vẫn chừng đó', 'Máy nào cũng tốn công khởi động và cài đồ', 'Test dùng chung dữ liệu sẽ giẫm lên nhau'],
  numbers: [['Ba tầng test nối đuôi', '15 phút'], ['Ba tầng test cùng lúc', '8 phút'], ['Khởi động một máy', '~1 phút'], ['Job tối đa trong một matrix (GitHub)', '256']],
  say: 'Tôi để các job chạy song song, chỉ dùng needs ở chỗ thật sự cần kết quả của job trước. Muốn nhanh hơn nữa thì tôi nhìn đường dài nhất và chẻ nó ra, chứ không thêm máy bừa.',
  deep: [
    ['GitHub Actions chạy các job theo thứ tự nào?', 'Mặc định là chạy song song, mỗi job một máy sạch. Muốn chờ thì khai needs. Vì là máy khác nhau nên file làm ra ở job này phải chuyển sang job kia bằng artifact.'],
    ['Matrix là gì?', 'Một job nhân ra nhiều bản với tham số khác nhau: ba phiên bản Node nhân hai hệ điều hành là sáu job. GitHub cho tối đa 256 job trong một matrix.'],
    ['Chẻ test sao cho đều?', 'Chia theo thời gian chạy của lần trước, đừng chia theo số bài. Có một phần dài gấp đôi thì các máy kia xong sớm cũng phải ngồi chờ nó.'],
  ],
  quiz: [
    { q: 'Bốn job chạy song song: 2, 3, 4 và 12 phút. Muốn CI xong sớm hơn thì làm gì?', a: ['Thêm bốn máy nữa', 'Chẻ job 12 phút ra', 'Gộp ba job ngắn lại'], ok: 1, why: 'Cả lượt đang chờ đúng job 12 phút. Thêm máy thì máy đó ngồi không, gộp mấy job ngắn thì vẫn 12 phút.' },
    { q: 'Job đóng hộp có hôm chạy xong trước cả test, đóng luôn bản hỏng. Sửa sao?', a: ['Khai needs để nó chờ job test', 'Cho nó ngủ 10 phút rồi mới chạy', 'Bắt mọi job chạy nối đuôi nhau'], ok: 0, why: 'Chỉ đúng chỗ này cần kết quả của test. Ngủ 10 phút thì hôm test chậm lại hỏng, còn nối đuôi hết thì ai cũng phải chờ oan.' },
    { q: 'Chẻ test ra 4 máy thì đỏ lung tung, chạy trên một máy lại xanh. Nghi gì trước?', a: ['Máy mới chạy yếu hơn máy cũ', 'Chẻ như vậy vẫn chưa đủ nhỏ', 'Bốn phần chung một database'], ok: 2, why: 'Phần này vừa tạo đơn thì phần kia xóa mất. Mỗi máy cần dữ liệu riêng của nó thì mới chạy cùng lúc được.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X0 = -3.55, U = .4, Z = l => -2.45 + l * .96, H = .4;
    const JOB = { nho: ['Test nhỏ', 1, C.sky], ghep: ['Test ghép', 6, C.yellow], app: ['Test cả app', 8, C.orange], hop: ['Đóng hộp', WAIT, C.wood] };
    k.platform(11.4, 7, '#f1e2c8', .14);
    // Đường băng, lò và vạch phút
    const lane = k.many(G.box(8.7, .06, .78, .03), L); for (let l = 0; l < L; l++) lane.set(l, X0 + 4.35, Y + .03, Z(l));
    const oven = Array.from({ length: L }, (_, l) => { const g = makeNode(k, { k: 'build' }); g.scale.setScalar(.45); g.position.set(-4.3, Y, Z(l)); g.rotation.y = .5; return g; });
    const ovenL = k.explain(oven[0], 'Máy chạy', 'mỗi máy làm một việc một lúc. Việc chưa có máy thì phải xếp hàng.', { y: -.1, z: .85 }); ovenL.target = oven[L - 1];
    k.build([0, 5, 10, 15, 20].map(m => [G.box(.03, .02, 5.75, .005), '#c9a97c', X0 + m * U, Y + .07, Z(2.5)]));
    [0, 5, 10, 15, 20].forEach(m => { const s = k.sign(m ? m + '’' : '0', .62, .34, { bg: 'none', fg: C.navy }); s.rotation.x = -1; s.position.set(X0 + m * U, Y + .14, 3.2); });
    // Thanh việc: dài bao nhiêu là bấy nhiêu phút
    const bars = Array.from({ length: 7 }, () => { const m = k.mesh(G.box(1, H, .66, .05), C.white), g = k.group(m); g.userData.m = m; return g; });
    const ABOUT = ['', 'chạy cùng lúc với mấy tầng test khác được, vì không cần kết quả của nhau.', 'có needs: đủ mọi bài test xanh rồi mới được bắt đầu.'];
    let now = []; const tag = bars.map((b, i) => k.explain(b, 'Việc', () => ABOUT[now[i]?.id === 'hop' ? 2 : 1], { y: .1, z: .5 }));
    const hand = k.mesh(G.box(.05, .7, 5.9, .02), C.navy, { opacity: .45 }); const clock = k.label(hand, '0 phút', { y: .5, z: -3, tone: 'navy' });
    const grow = (i, f) => { const j = now[i], b = bars[i], d = Math.max(Math.min(f - j.s, j.d), 0); b.visible = d > 0; b.userData.m.scale.x = Math.max(d * U - .05, .02); b.position.set(X0 + (j.s + d / 2) * U, Y + .06 + H / 2, Z(j.l)); tag[i].x = j.l === now.at(-1).l && j.id !== 'hop' ? 0 : d * U / 2 + .95; };

    let team = 1, split = false;
    // Xếp việc: ai rảnh sớm nhất thì nhận việc kế. Đóng hộp chờ tất cả nên nằm ngay sau việc xong cuối cùng.
    const plan = () => {
      const free = Array(team).fill(0), list = ['nho', 'ghep', ...(split ? [1, 2, 3, 4].map(n => 'app' + n) : ['app'])].map(id => { const [n, d, c] = JOB[id.slice(0, 3) === 'app' ? 'app' : id], l = free.indexOf(Math.min(...free)), s = free[l], len = split && c === C.orange ? 3 : d; free[l] += len; return { id, n: id.length > 4 || id === 'ghep' || id === 'nho' || id === 'app' ? n : 'Cả app, chia 4', d: len, c, s, l }; });
      const end = Math.max(...free), l = free.indexOf(end); return [...list, { id: 'hop', n: 'Đóng hộp', d: WAIT, c: C.wood, s: end, l }];
    };
    const reset = () => {
      now = plan(); ovenL.text(`${team} máy`); for (let l = 0; l < L; l++) { lane.color(l, l < team ? C.paper : '#e3d2b4'); k.state(oven[l], l < team ? null : 'ghost'); }
      bars.forEach((b, i) => { b.visible = false; const m = b.userData.m.material; m.emissive.set('#000000'); m.opacity = 1; tag[i].show(false).cls(''); if (now[i]) m.color.set(now[i].c); }); hand.position.set(X0, Y + .42, Z(2.5)); clock.text('0 phút').cls('navy'); k.stat('all', '–'); k.stat('idle', '–'); k.stat('cpu', '–');
    };
    const run = () => k.run(async () => {
      reset(); const end = now.at(-1).s + WAIT, started = new Set(); let busy = team;
      k.note(team === 1 ? 'Một máy: xong việc này mới tới việc kia, dù chúng chẳng cần gì nhau.' : `${team} máy: việc nào không cần chờ ai thì bắt đầu ngay.`);
      await k.tween(end * 330, f => {
        const t = f * end; hand.position.x = X0 + t * U; clock.text(Math.floor(t) + ' phút');
        now.forEach((j, i) => { grow(i, t); if (t >= j.s && !started.has(i)) { started.add(i); tag[i].text(j.n).show(!split || !(i > 2 && i < 6)); if (j.id === 'hop') { tag[i].text('Đóng hộp'); k.note('Đủ test xanh hết rồi, job đóng hộp mới được bắt đầu.'); } } });
        const b = now.filter(j => t >= j.s && t < j.s + j.d).length; if (b !== busy) { busy = b; k.stat('idle', `${team - b}/${team}`); }
      }, k.ease.lin);
      // Đường dài nhất: cả chuỗi việc nằm trên máy xong sau cùng
      const key = now.at(-1).l; now.forEach((j, i) => { const m = bars[i].userData.m.material; if (j.l === key) { m.emissive.set(C.yellow); m.emissiveIntensity = .28; k.puff([X0 + (j.s + j.d / 2) * U, .9, Z(j.l)], { n: 6, color: C.yellow }); } else m.color.lerp(new k.THREE.Color('#e3d2b4'), .35); });
      const cpu = now.reduce((a, j) => a + j.d, 0), rest = team - new Set(now.map(j => j.l)).size, big = split ? team > 3 : team === 3; clock.text(`Xong: ${end} phút`).cls(big ? 'good' : 'navy');
      k.stat('all', end + ' phút', big ? 'good' : end > 10 ? 'bad' : ''); k.stat('idle', rest ? `${rest} máy` : 'không', rest ? 'bad' : ''); k.stat('cpu', cpu + ' phút', split && team === 1 ? 'bad' : ''); await k.wait(300);
      k.note(split ? { 1: 'Một máy mà còn chẻ thì chậm thêm: phần nào cũng tốn ~1 phút khởi động.', 3: 'Chẻ ra nhưng thiếu máy, mấy phần sau vẫn phải xếp hàng. Chỉ đỡ được 1 phút.', 6: 'Chẻ đúng việc dài nhất: còn 8 phút. Giờ tới lượt test ghép là đường dài nhất.' }[team] : { 1: 'Ba tầng test nối đuôi mất 15 phút, cộng 2 phút đóng hộp. Mà chúng có cần nhau đâu.', 3: 'Ba tầng test còn 8 phút thay vì 15: chỉ phải chờ tầng lâu nhất.', 6: 'Thêm ba máy mà vẫn 10 phút. Đường dài nhất còn đó thì máy thêm chỉ ngồi chơi.' }[team], big ? 'good' : team === 1 || !split ? 'bad' : '');
    });
    reset();

    return {
      fit: { center: [-.05, .5, .15], box: [10.8, 1.2, 6.8], az: .12, pol: .72, tall: { box: [9.9, .9, 6.5], az: 0, pol: .5 } },
      stats: [['all', 'Chờ kết quả'], ['idle', 'Máy ngồi chơi'], ['cpu', 'Tổng phút máy']],
      controls: [
        { type: 'seg', id: 'team', options: [['1', '1 máy'], ['3', '3 máy'], ['6', '6 máy']], value: '1' },
        { type: 'btn', id: 'go', label: 'Chạy CI', main: true },
        { type: 'seg', id: 'split', label: 'Test cả app', options: [['no', 'Để nguyên'], ['yes', 'Chẻ làm 4']], value: 'no' },
      ],
      hello: 'Bốn việc, một máy. Bấm “Chạy CI”, rồi thêm máy xem còn mấy phút.',
      on(id, v) {
        if (id === 'go') return run();
        if (id === 'team') team = +v; else split = v === 'yes';
        k.run(async () => reset()); k.note(id === 'split' ? (split ? 'Test cả app 8 phút chẻ làm 4 phần, mỗi phần ~3 phút vì máy nào cũng phải khởi động.' : 'Test cả app chạy nguyên một khối 8 phút.') : team === 1 ? 'Còn một máy, mọi việc xếp hàng.' : `Có ${team} máy cùng chạy một lúc.`);
      },
    };
  },
};
