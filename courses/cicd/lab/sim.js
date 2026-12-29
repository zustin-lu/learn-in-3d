// Mô phỏng dây chuyền thuần: vào là cấu hình, ra là thời gian chờ, tỉ lệ bản hỏng, chi phí và chỗ nghẽn. Số liệu là ước lượng để học, không phải đo thật.
export const TESTS = [0, 1, 2, 3], LANES = [1, 2, 4, 8], RUNNERS = [1, 2, 5, 10, 20, 40, 80, 160, 320], MODES = [0, 1, 2]; // MODES: chép tay mỗi tháng, bấm nút mỗi ngày, tự ra từng thay đổi
export const START = { team: 8, tests: 1, lanes: 1, cache: false, runners: 1, calm: false, review: false, artifact: false, staging: false, board: false, mode: 0, canary: false, monitor: false, rollback: false, expand: false, oidc: false, kill: {} };
const DAY = 1440, TEST_MIN = [0, 6, 18, 40], CATCH = [0, .45, .75, .9]; // test càng nhiều càng bắt được nhiều lỗi, và càng lâu
export const FINE = { ci: 10, lead: DAY, cfr: .15, rec: 60, hurt: 1, usd: Infinity }; // mốc của chế độ tự do

export function simulate(c, goal = FINE) {
  const k = c.kill || {}, changes = c.team, runs = changes * 2 * (k.rush ? 3 : 1); // mỗi người một thay đổi mỗi ngày, mỗi thay đổi chạy CI hai lần: lúc mở PR và lúc gộp

  // Một lượt CI
  const prep = c.cache ? 2 : k.reg ? 30 : 7, test = TEST_MIN[c.tests], flaky = c.tests ? (c.calm ? .01 : .06 * c.tests) : 0;
  const run = 2 + prep + test / c.lanes, work = (2 + prep * c.lanes + test) * (1 + flaky); // chạy song song nhanh hơn, nhưng làn nào cũng phải chuẩn bị nên tốn máy hơn
  const up = Math.max(k.half ? 0 : 1, k.half ? c.runners >> 1 : c.runners), load = up ? runs * 2 * work / 480 / up : Infinity; // giờ cao điểm đông gấp đôi trung bình ngày 8 tiếng
  const slots = Math.max(1, up / c.lanes), wait = x => run * x ** (Math.sqrt(2 * (slots + 1)) - 1) / (slots * (1 - x)); // xấp xỉ hàng đợi nhiều máy (Sakasegawa)
  const queue = !up ? 480 : Math.min(480, load < .95 ? wait(load) : wait(.95) + (load - .95) * 200), ci = Math.min(480, queue + run * (1 + flaky));

  // Từ lúc gộp tới tay khách
  const hold = c.mode === 0 ? 15 * DAY : c.mode === 1 ? DAY / 2 : 0, lead = ci * 2 + (c.review ? 180 : 0) + (c.board ? 7 * DAY : 0) + hold + (c.staging ? 15 : 0) + (c.canary ? 30 : 5);
  const batch = Math.max(1, c.mode === 0 ? changes * 20 : c.mode === 1 ? changes : 1);

  // Bản hỏng: lỗi trong từng thay đổi cộng dồn theo cỡ gói, cộng sai khác giữa nơi thử và nơi thật
  const bug = .08 * (1 - CATCH[c.tests]) * (c.review ? .7 : 1), env = (c.mode === 0 ? .12 : .06) * (c.artifact ? .4 : 1) * (c.staging ? .4 : 1);
  const cfr = 1 - (1 - bug) ** (batch ** .6) * (1 - env);

  // Khôi phục: thấy ra + chữa
  const see = c.monitor ? 5 : 120, stuck = k.db && !c.expand, back = c.rollback && !stuck ? 5 : stuck ? 360 : 150 + ci, leak = k.leak && !c.oidc, rec = see + back + (leak ? DAY : 0);
  const hurt = c.canary ? .05 : 1, usd = 200 + c.runners * 30 + (c.staging ? 120 : 0) + (c.canary ? 40 : 0) + (c.monitor ? 60 : 0) + (c.artifact ? 15 : 0);

  const r = { ci, queue, run, lead, cfr, rec, hurt, usd, load, up, batch, flaky, leak, stuck, perDay: c.mode === 0 ? 1 / 20 : c.mode === 1 ? 1 : changes };
  r.neck = neck(c, k, r, goal);
  return r;
}
export const reached = (r, g) => Object.fromEntries(Object.keys(g).map(x => [x, r[x] <= g[x] + 1e-6]));
export const won = (r, g) => Object.values(reached(r, g)).every(Boolean);

const pc = v => Math.round(v * 100) + '%', span = v => v < 90 ? Math.round(v) + ' phút' : v < DAY * 1.5 ? Math.round(v / 60) + ' giờ' : Math.round(v / DAY) + ' ngày';
// Chỗ cần sửa trước nhất: lấy mốc đầu tiên chưa đạt, kèm câu hỏi gợi ý và đáp án.
function neck(c, k, r, goal) {
  const ok = reached(r, goal), N = (at, name, why, q, a, id) => ({ at, name, why, q, a, id });
  if (!r.up) return N('ci', 'Hết máy chạy CI', 'Máy duy nhất đã tắt, việc nào cũng đứng chờ.', 'Một máy hỏng mà cả đội phải nghỉ thì sao?', 'Có từ hai máy trở lên.', 'runner');
  if (r.leak) return N('rel', 'Chìa khóa bị lộ', 'Chìa của dây chuyền dùng được mãi. Ai nhặt được cũng vào được tiệm thật, phải đi thay hết khóa.', 'Nếu chìa tự hết hạn sau vài phút thì kẻ nhặt được làm gì?', 'Bật chìa tạm: mỗi lượt chạy xin một chìa mới, chỉ mở đúng một cửa.', 'least-privilege');
  if (!c.tests) return N('ci', 'Không ai nếm thử', 'Máy chỉ đóng gói. Lỗi nào cũng đi thẳng tới khách.', 'Ai sẽ phát hiện lỗi trước khách?', 'Thêm test, bắt đầu từ những chỗ hay hỏng nhất.', 'automated-test');
  if (ok.ci === false) {
    if (k.reg && !c.cache) return N('ci', 'Kho thư viện đang ì', 'Lượt nào cũng phải tải lại mọi thư viện từ kho đang chậm.', 'Thư viện hôm qua đã tải thì hôm nay tải lại làm gì?', 'Bật cache, chỉ tải khi danh sách thư viện đổi.', 'build-cache');
    if (r.load >= .9) return !c.cache ? N('ci', 'Việc xếp hàng', `Máy bận ${pc(Math.min(9.99, r.load))}, phần lớn là tải đi tải lại thư viện.`, 'Phần việc nào lượt nào cũng làm giống hệt nhau?', 'Bật cache trước, rồi mới tính chuyện thêm máy.', 'build-cache')
      : !c.calm && c.tests > 1 ? N('test', 'Việc xếp hàng', `Máy bận ${pc(Math.min(9.99, r.load))}, có ${pc(r.flaky)} lượt phải chạy lại vì test chập chờn.`, 'Chạy lại cho tới khi xanh thì tốn của ai?', 'Cách ly test chập chờn, rồi sửa nó.', 'flaky-test')
        : N('ci', 'Việc xếp hàng', `Cần nhiều máy hơn số đang có: bận ${pc(Math.min(9.99, r.load))}.`, 'Việc vào nhanh hơn việc ra thì thiếu gì?', 'Thêm máy chạy CI. Chia thêm làn lúc này chỉ làm hàng dài hơn.', 'runner');
    if (!c.cache) return N('ci', 'CI chậm vì chuẩn bị', `Một lượt mất ${span(r.run)}, riêng tải thư viện đã ~7 phút.`, 'Thư viện hôm qua đã tải thì hôm nay tải lại làm gì?', 'Bật cache.', 'build-cache');
    if (c.lanes < 8 && c.tests > 1) return N('test', 'Test chạy nối đuôi', `Một lượt mất ${span(r.run)}, gần hết là chờ test chạy lần lượt.`, 'Các test có cần chờ nhau không?', 'Chia thêm làn chạy song song. Nhớ canh số máy, vì mỗi làn cần một máy.', 'parallel-jobs');
    return N('ci', 'CI vẫn còn chờ', `Chờ máy ${span(r.queue)}, chạy ${span(r.run)}.`, 'Giờ cao điểm thì mỗi việc cần mấy máy một lúc?', 'Thêm máy, hoặc bớt test to và chậm để đổi lấy test nhỏ.', c.tests > 2 ? 'test-pyramid' : 'runner');
  }
  if (ok.lead === false) {
    if (c.board) return N('board', 'Kẹt ở hội đồng duyệt', 'Code xong rồi mà nằm chờ họp ~7 ngày.', 'Người ngoài đội có thấy lỗi mà test và đồng đội bỏ sót không?', 'Bỏ hội đồng, thay bằng đồng đội đọc PR. Nghiên cứu của DORA không thấy duyệt nặng làm bớt bản hỏng.', 'approval');
    if (c.mode === 0) return N('rel', 'Chờ tới cuối tháng', `Mỗi tháng ra một lần, gom ~${r.batch} thay đổi.`, 'Ra bản sợ quá nên ra ít lại, hay ra ít nên mỗi lần càng sợ?', 'Làm cho ra bản chỉ còn một cái nút, ra nhỏ và ra đều.', 'continuous-delivery');
    if (c.mode === 1) return N('rel', 'Chờ người bấm nút', 'Code sẵn sàng rồi mà đợi tới giờ mới có người bấm.', 'Mọi kiểm tra đã xanh thì cái bấm nút thêm được gì?', 'Cho tự ra bản, khi test và chỗ lùi đã đủ chắc.', 'continuous-deployment');
    return N('gate', 'Chờ người đọc', 'Phần lớn thời gian là thay đổi nằm đợi có người xem.', 'PR to hay PR nhỏ thì được đọc sớm hơn?', 'Chia PR nhỏ lại và gộp mỗi ngày.', 'trunk-based');
  }
  if (ok.cfr === false) {
    if (r.batch > 1 && r.batch ** .6 > 4) return c.mode === 0 ? N('rel', 'Gói quá to', `Một bản gom ~${r.batch} thay đổi, chỉ cần một cái hỏng là hỏng cả bản.`, 'Mười thay đổi nhỏ ra mười lần, hay một lần cả mười?', 'Ra từng gói nhỏ: một nút bấm mỗi ngày, rồi tới tự ra bản.', 'continuous-delivery') : c.tests < 2 ? N('test', 'Test còn thưa', `Lỗi lọt nhiều, mà mỗi bản gom ~${r.batch} thay đổi.`, 'Chỗ nào hỏng là mất tiền ngay?', 'Thêm test cho những chỗ đó.', 'test-pyramid') : N('rel', 'Gói còn to', `Mỗi bản gom ~${r.batch} thay đổi.`, 'Hỏng thì tìm lỗi trong bao nhiêu thay đổi?', 'Cho từng thay đổi tự ra bản.', 'continuous-deployment');
    if (!c.artifact) return N('pack', 'Mỗi nơi build một kiểu', 'Thử một hộp, lại bán một hộp khác.', 'Hộp đã nếm và hộp khách nhận có phải là một?', 'Build một lần, cất vào kho, nơi nào cũng lấy đúng hộp đó.', 'artifact');
    if (c.tests < 2) return N('test', 'Test còn thưa', `Test chỉ bắt được ~${pc(CATCH[c.tests])} lỗi.`, 'Chỗ nào hỏng là mất tiền ngay?', 'Thêm test cho những chỗ đó.', 'test-pyramid');
    if (!c.staging) return N('prod', 'Khách là người thử đầu tiên', 'Chưa có nơi nào giống thật để thử trước.', 'Có thể bày thử ở một tiệm không có khách không?', 'Thêm tiệm thử (staging).', 'staging');
    if (!c.review) return N('repo', 'Không ai đọc lại', 'Test không biết công thức có hợp ý khách không.', 'Lỗi nào máy không thấy mà đồng đội thấy?', 'Bật bước người đọc PR.', 'pull-request');
    return N('test', 'Vẫn còn lọt lỗi', `${pc(r.cfr)} bản ra bị hỏng.`, 'Lỗi vừa lọt có test nào bắt được không?', 'Mỗi lỗi lọt qua thì thêm một test cho nó.', 'automated-test');
  }
  if (ok.rec === false) {
    if (!c.monitor) return N('prod', 'Khách báo mới biết', 'Bản hỏng đã ~2 giờ mà đội chưa hay.', 'Ai đang nhìn số liệu ngay sau khi ra bản?', 'Bật giám sát, so trước và sau khi ra bản.', 'monitoring');
    if (r.stuck) return N('db', 'Lùi không được', 'Bản mới đã xóa cột mà bản cũ còn cần.', 'Lẽ ra cột cũ nên xóa lúc nào?', 'Đổi database hai bước: thêm cái mới trước, xóa cái cũ ở lần ra bản sau.', 'db-migration');
    return N('prod', 'Ngồi tìm lỗi giữa giờ bán', 'Khách đang dính lỗi mà đội còn đang viết bản vá.', 'Mẻ mới hỏng thì bày gì cho khách ăn trước?', 'Bật lùi bản: bày lại hộp cũ trong kho, tìm lỗi sau.', 'rollback');
  }
  if (ok.hurt === false) return N('prod', 'Cả tiệm cùng dính', 'Bản mới tới tay 100% khách trong một lượt.', 'Mời mấy người nếm trước thì đủ biết?', 'Bật canary: ~5% khách dùng bản mới trước.', 'canary');
  if (ok.usd === false) return N('ci', 'Tốn tiền quá', `$${r.usd} mỗi tháng, máy CI chỉ bận ${pc(r.load)}.`, 'Máy nào đang ngồi chơi?', 'Bớt máy, bớt làn.', 'runner');
  return null;
}

// Nhiệm vụ: start là cấu hình ban đầu, goal là các mốc phải đạt cùng lúc.
export const MISSIONS = [
  { id: 'month', name: 'Cuối tháng mới ra bản', team: 8, text: 'Mỗi tháng ra một bản, bản nào cũng hỏng. Đưa bánh mới tới khách trong ngày.', goal: { lead: DAY, cfr: .15, usd: 500 }, start: { runners: 2, cache: true } },
  { id: 'slow', name: 'CI 49 phút', team: 15, text: 'Test nhiều thì tốt, mà đợi gần một tiếng thì ai cũng lách. Xuống dưới 10 phút, đừng bỏ bớt test.', goal: { ci: 10, cfr: .1, usd: 1700 }, start: { tests: 3, runners: 10, artifact: true, staging: true, review: true, mode: 2, calm: true } },
  { id: 'rush', name: '10 giờ sáng', team: 40, text: 'Cả đội cùng đẩy code sau buổi họp. Hàng chờ dài tới trưa.', goal: { ci: 15, cfr: .15, usd: 2000 }, start: { tests: 2, lanes: 2, runners: 10, artifact: true, staging: true, review: true, mode: 2, kill: { rush: true } } },
  { id: 'friday', name: 'Chiều thứ Sáu', team: 20, text: 'Một bản hỏng lọt ra lúc 5 giờ chiều, lại vừa xóa cột database. Đừng để cả tiệm chịu.', goal: { rec: 15, hurt: .1, usd: 900 }, start: { tests: 2, cache: true, lanes: 2, runners: 10, artifact: true, staging: true, review: true, mode: 2, rollback: true, kill: { bug: true, db: true } } },
  { id: 'bank', name: 'Ngân hàng đòi duyệt', team: 30, text: 'Hội đồng họp mỗi tuần mới cho ra bản. Vẫn phải an toàn, mà tới khách trong ngày.', goal: { lead: DAY, cfr: .1, rec: 30 }, start: { tests: 2, cache: true, lanes: 2, runners: 20, board: true, mode: 1, monitor: true } },
  { id: 'huge', name: '300 người', team: 300, text: '300 người, trăm lần ra bản mỗi ngày, và một chìa khóa vừa bị lộ. Dựng dây chuyền chịu được.', goal: { ci: 10, lead: DAY, cfr: .05, rec: 15, usd: 9000 }, start: { tests: 2, runners: 80, review: true, mode: 1, monitor: true, kill: { leak: true } } },
];
export const missionCfg = m => ({ ...START, ...m.start, team: m.team, kill: { ...m.start.kill } });
