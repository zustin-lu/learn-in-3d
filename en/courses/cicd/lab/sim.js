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

const pc = v => Math.round(v * 100) + '%', span = v => v < 90 ? Math.round(v) + ' min' : v < DAY * 1.5 ? Math.round(v / 60) + ' h' : Math.round(v / DAY) + ' d';
// Chỗ cần sửa trước nhất: lấy mốc đầu tiên chưa đạt, kèm câu hỏi gợi ý và đáp án.
function neck(c, k, r, goal) {
  const ok = reached(r, goal), N = (at, name, why, q, a, id) => ({ at, name, why, q, a, id });
  if (!r.up) return N('ci', 'No CI machines left', 'The only machine is off, and every job just waits.', 'What if one broken machine stops the whole team?', 'Have two machines or more.', 'runner');
  if (r.leak) return N('rel', 'The key leaked', 'The pipeline\'s key never expires. Whoever finds it can get into the real shop, so every lock must be changed.', 'If the key expired by itself in minutes, what could the finder do?', 'Turn on temporary keys: each run asks for a new key that opens just one door.', 'least-privilege');
  if (!c.tests) return N('ci', 'Nobody tastes it', 'The machine only packs. Every bug goes straight to customers.', 'Who will find bugs before customers do?', 'Add tests, starting where things break most.', 'automated-test');
  if (ok.ci === false) {
    if (k.reg && !c.cache) return N('ci', 'Library registry is crawling', 'Every run downloads every library again from a slow registry.', 'You downloaded those libraries yesterday. Why again today?', 'Turn on the cache, download only when the library list changes.', 'build-cache');
    if (r.load >= .9) return !c.cache ? N('ci', 'Jobs are queuing', `Machines are ${pc(Math.min(9.99, r.load))} busy, mostly downloading libraries over and over.`, 'Which work is exactly the same on every run?', 'Turn on the cache first, then think about more machines.', 'build-cache')
      : !c.calm && c.tests > 1 ? N('test', 'Jobs are queuing', `Machines are ${pc(Math.min(9.99, r.load))} busy, and ${pc(r.flaky)} of runs are redone because of flaky tests.`, 'Who pays for rerunning until green?', 'Quarantine the flaky tests, then fix them.', 'flaky-test')
        : N('ci', 'Jobs are queuing', `You need more machines than you have: ${pc(Math.min(9.99, r.load))} busy.`, 'When work arrives faster than it leaves, what\'s missing?', 'Add CI machines. More lanes now only makes the line longer.', 'runner');
    if (!c.cache) return N('ci', 'CI is slow to get ready', `A run takes ${span(r.run)}, and downloading libraries alone is ~7 minutes.`, 'You downloaded those libraries yesterday. Why again today?', 'Turn on the cache.', 'build-cache');
    if (c.lanes < 8 && c.tests > 1) return N('test', 'Tests run one by one', `A run takes ${span(r.run)}, almost all of it waiting for tests in turn.`, 'Do the tests need to wait for each other?', 'Add parallel lanes. Watch the machine count, since each lane needs one.', 'parallel-jobs');
    return N('ci', 'CI still waits', `Waiting for a machine ${span(r.queue)}, running ${span(r.run)}.`, 'At peak time, how many machines does each job need at once?', 'Add machines, or trade big slow tests for small ones.', c.tests > 2 ? 'test-pyramid' : 'runner');
  }
  if (ok.lead === false) {
    if (c.board) return N('board', 'Stuck at the review board', 'The code is done but waits ~7 days for a meeting.', 'Do outsiders catch bugs that tests and teammates miss?', 'Drop the board and have a teammate read the PR. DORA\'s research found no drop in bad releases from heavy approval.', 'approval');
    if (c.mode === 0) return N('rel', 'Waiting for month\'s end', `One release a month, with ~${r.batch} changes.`, 'Do you release rarely because it\'s scary, or is it scary because it\'s rare?', 'Make releasing a single button, small and regular.', 'continuous-delivery');
    if (c.mode === 1) return N('rel', 'Waiting for the button', 'The code is ready but sits until someone presses.', 'If every check is green, what does the button press add?', 'Let it release itself, once tests and rollback are solid enough.', 'continuous-deployment');
    return N('gate', 'Waiting for a reader', 'Most of the time, changes just sit waiting for someone to look.', 'Which gets read sooner, a big PR or a small one?', 'Split into small PRs and merge daily.', 'trunk-based');
  }
  if (ok.cfr === false) {
    if (r.batch > 1 && r.batch ** .6 > 4) return c.mode === 0 ? N('rel', 'Batch too big', `One release carries ~${r.batch} changes, and one bad one breaks it all.`, 'Ten small changes: ten releases, or all ten at once?', 'Ship small batches: a button every day, then automatic releases.', 'continuous-delivery') : c.tests < 2 ? N('test', 'Tests are thin', `Many bugs slip through, and each release has ~${r.batch} changes.`, 'Where would a break cost money right away?', 'Add tests for those places.', 'test-pyramid') : N('rel', 'Batch still big', `Each release has ~${r.batch} changes.`, 'When it breaks, how many changes must you search?', 'Let each change release on its own.', 'continuous-deployment');
    if (!c.artifact) return N('pack', 'Built differently everywhere', 'You test one box, then sell another.', 'Is the box you tasted the box the customer gets?', 'Build once, store it, and every place pulls that same box.', 'artifact');
    if (c.tests < 2) return N('test', 'Tests are thin', `Tests only catch ~${pc(CATCH[c.tests])} of bugs.`, 'Where would a break cost money right away?', 'Add tests for those places.', 'test-pyramid');
    if (!c.staging) return N('prod', 'Customers try it first', 'There\'s nowhere realistic to try it beforehand.', 'Could you try it in a shop with no customers?', 'Add staging, the practice shop.', 'staging');
    if (!c.review) return N('repo', 'Nobody reads it over', 'Tests don\'t know whether the recipe suits customers.', 'What can a teammate see that a machine can\'t?', 'Turn on the PR reviewer step.', 'pull-request');
    return N('test', 'Bugs still slip through', `${pc(r.cfr)} of releases are broken.`, 'Is there a test that catches the bug that just got out?', 'For each bug that slips through, add a test for it.', 'automated-test');
  }
  if (ok.rec === false) {
    if (!c.monitor) return N('prod', 'You hear it from customers', 'A bad release has been out ~2 hours and the team doesn\'t know.', 'Who watches the numbers right after a release?', 'Turn on monitoring, compare before and after each release.', 'monitoring');
    if (r.stuck) return N('db', 'Can\'t roll back', 'The new version dropped a column the old one still needs.', 'When should the old column have been deleted?', 'Change the database in two steps: add the new first, delete the old a release later.', 'db-migration');
    return N('prod', 'Debugging in sales hours', 'Customers are hitting the bug while the team is still writing a patch.', 'The new batch is bad. What do you serve customers first?', 'Turn on rollback: put the old box back, find the bug later.', 'rollback');
  }
  if (ok.hurt === false) return N('prod', 'The whole shop gets hit', 'The new version reaches 100% of customers in one go.', 'Would a few early tasters be enough to know?', 'Turn on canary: ~5% of customers get the new version first.', 'canary');
  if (ok.usd === false) return N('ci', 'Costs too much', `$${r.usd} a month, and CI machines are only ${pc(r.load)} busy.`, 'Which machines are sitting idle?', 'Fewer machines, fewer lanes.', 'runner');
  return null;
}

// Nhiệm vụ: start là cấu hình ban đầu, goal là các mốc phải đạt cùng lúc.
export const MISSIONS = [
  { id: 'month', name: 'Month-end releases', team: 8, text: 'One release a month, and every one breaks. Get new cakes to customers within a day.', goal: { lead: DAY, cfr: .15, usd: 500 }, start: { runners: 2, cache: true } },
  { id: 'slow', name: '49-minute CI', team: 15, text: 'Lots of tests are good, but nearly an hour\'s wait makes people dodge them. Get under 10 minutes without cutting tests.', goal: { ci: 10, cfr: .1, usd: 1700 }, start: { tests: 3, runners: 10, artifact: true, staging: true, review: true, mode: 2, calm: true } },
  { id: 'rush', name: '10 a.m.', team: 40, text: 'The whole team pushes after a meeting. The queue runs until noon.', goal: { ci: 15, cfr: .15, usd: 2000 }, start: { tests: 2, lanes: 2, runners: 10, artifact: true, staging: true, review: true, mode: 2, kill: { rush: true } } },
  { id: 'friday', name: 'Friday afternoon', team: 20, text: 'A bad release gets out at 5 p.m. and has just dropped a column. Don\'t let the whole shop suffer.', goal: { rec: 15, hurt: .1, usd: 900 }, start: { tests: 2, cache: true, lanes: 2, runners: 10, artifact: true, staging: true, review: true, mode: 2, rollback: true, kill: { bug: true, db: true } } },
  { id: 'bank', name: 'The bank wants approval', team: 30, text: 'A board meets weekly to allow releases. Stay safe, and still reach customers within a day.', goal: { lead: DAY, cfr: .1, rec: 30 }, start: { tests: 2, cache: true, lanes: 2, runners: 20, board: true, mode: 1, monitor: true } },
  { id: 'huge', name: '300 people', team: 300, text: '300 people, a hundred releases a day, and a key just leaked. Build a pipeline that can take it.', goal: { ci: 10, lead: DAY, cfr: .05, rec: 15, usd: 9000 }, start: { tests: 2, runners: 80, review: true, mode: 1, monitor: true, kill: { leak: true } } },
];
export const missionCfg = m => ({ ...START, ...m.start, team: m.team, kill: { ...m.start.kill } });
