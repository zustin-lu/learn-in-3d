// Đường băng cho từng máy CI: việc nào làm cùng lúc được, việc nào phải chờ, và vì sao thêm máy tới lúc hết nhanh.
import { makeNode } from '../world/models.js';
const L = 6, WAIT = 2; // số đường băng; phút đóng hộp

export default {
  real: 'Three people, three ovens',
  map: [['One oven each', 'One machine per job (runner)'], ['Cake, cream and tea made at once', 'Jobs running in parallel'], ['Box it only when all are ready', 'A job that declares needs'], ['The slowest item', 'The longest path (critical path)']],
  plain: 'Bake cakes, whip cream, brew tea. One person does them one after another. Three people at once only wait for the slowest. Boxing, though, has to wait until all three are ready.',
  kid: ['So if we call a hundred people, it\'s done right away?',
    ['No. The cake still needs its full baking time, and extra people just stand watching the oven.', '“Ninety-seven people staring at an oven!”'],
    ['No. If the critical path stays put, any number of extra runners leaves the pipeline as is.', '“What\'s crit-i-cal?” True, but Na is lost. Tell about the crowd watching one oven.'],
    ['Yes. The more people, the hotter the oven gets, so the cake bakes a hundred times faster.', '“Do lots of people heat the oven?” No. A cake takes as long as it takes.']],
  gaps: [
    ['The slowest item is still slow. How to go faster?', 'Split that item into parts, one per person. More people without splitting is useless.', 'Pick “6 machines” and “Split in 4”, then press “Run CI”.'],
    ['So why not split it tiny, into a hundred parts?', 'Everyone has to wash hands and tie an apron. Split too small and getting ready takes longer than working.', 'Pick “1 machine” and “Split in 4”, then press “Run CI”.'],
    ['Would starting the boxing right away be faster?', 'Box what, with no cake yet? A task that needs another\'s result just has to wait.'],
  ],
  when: ['Tasks that don\'t need each other\'s results', 'One task is too slow and can be split', 'One test set must run on many versions'],
  cost: ['Faster, not cheaper: the machine minutes are the same', 'Every machine costs startup and setup time', 'Tests sharing data will step on each other'],
  numbers: [['Three test layers in a row', '15 minutes'], ['Three test layers at once', '8 minutes'], ['Starting one machine', '~1 minute'], ['Max jobs in one matrix (GitHub)', '256']],
  say: 'I run jobs in parallel and use needs only where one truly needs an earlier result. To go faster I look at the longest path and split it, rather than throwing machines at it.',
  deep: [
    ['In what order does GitHub Actions run jobs?', 'In parallel by default, each on a clean machine. To wait, declare needs. Since machines differ, files made in one job reach another as artifacts.'],
    ['What is a matrix?', 'One job copied with different parameters: three Node versions times two operating systems is six jobs. GitHub allows up to 256 jobs in one matrix.'],
    ['How do you split tests evenly?', 'Split by last run\'s timings, not by test count. If one part is twice as long, the other machines finish early and still wait for it.'],
  ],
  quiz: [
    { q: 'Four parallel jobs take 2, 3, 4 and 12 minutes. How do you get CI done sooner?', a: ['Add four more machines', 'Split the 12-minute job', 'Merge the three short jobs'], ok: 1, why: 'The whole run waits on that 12-minute job. New machines would sit idle, and merging short jobs still leaves 12 minutes.' },
    { q: 'Some days the boxing job finishes before the tests and packs a broken version. Fix?', a: ['Add needs so it waits for the test job', 'Make it sleep 10 minutes before running', 'Make every job run one after another'], ok: 0, why: 'Only this spot needs the test result. Sleeping 10 minutes fails on a slow day, and chaining everything makes all wait.' },
    { q: 'Tests split over 4 machines fail randomly, but pass on one. What do you suspect first?', a: ['New machines are weaker than old ones', 'The split still isn\'t small enough', 'The four parts share one database'], ok: 2, why: 'One part creates an order and another deletes it. Each machine needs its own data to run at the same time.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X0 = -3.55, U = .4, Z = l => -2.45 + l * .96, H = .4;
    const JOB = { nho: ['Unit tests', 1, C.sky], ghep: ['Integration', 6, C.yellow], app: ['End-to-end', 8, C.orange], hop: ['Boxing', WAIT, C.wood] };
    k.platform(11.4, 7, '#f1e2c8', .14);
    // Đường băng, lò và vạch phút
    const lane = k.many(G.box(8.7, .06, .78, .03), L); for (let l = 0; l < L; l++) lane.set(l, X0 + 4.35, Y + .03, Z(l));
    const oven = Array.from({ length: L }, (_, l) => { const g = makeNode(k, { k: 'build' }); g.scale.setScalar(.45); g.position.set(-4.3, Y, Z(l)); g.rotation.y = .5; return g; });
    const ovenL = k.explain(oven[0], 'Machine', 'each machine does one task at a time. Tasks without a machine have to queue.', { y: -.1, z: .85 }); ovenL.target = oven[L - 1];
    k.build([0, 5, 10, 15, 20].map(m => [G.box(.03, .02, 5.75, .005), '#c9a97c', X0 + m * U, Y + .07, Z(2.5)]));
    [0, 5, 10, 15, 20].forEach(m => { const s = k.sign(m ? m + '’' : '0', .62, .34, { bg: 'none', fg: C.navy }); s.rotation.x = -1; s.position.set(X0 + m * U, Y + .14, 3.2); });
    // Thanh việc: dài bao nhiêu là bấy nhiêu phút
    const bars = Array.from({ length: 7 }, () => { const m = k.mesh(G.box(1, H, .66, .05), C.white), g = k.group(m); g.userData.m = m; return g; });
    const ABOUT = ['', 'can run alongside the other test layers, since they don\'t need each other\'s results.', 'has needs: it can\'t start until every test is green.'];
    let now = []; const tag = bars.map((b, i) => k.explain(b, 'Task', () => ABOUT[now[i]?.id === 'hop' ? 2 : 1], { y: .1, z: .5 }));
    const hand = k.mesh(G.box(.05, .7, 5.9, .02), C.navy, { opacity: .45 }); const clock = k.label(hand, '0 minutes', { y: .5, z: -3, tone: 'navy' });
    const grow = (i, f) => { const j = now[i], b = bars[i], d = Math.max(Math.min(f - j.s, j.d), 0); b.visible = d > 0; b.userData.m.scale.x = Math.max(d * U - .05, .02); b.position.set(X0 + (j.s + d / 2) * U, Y + .06 + H / 2, Z(j.l)); tag[i].x = j.l === now.at(-1).l && j.id !== 'hop' ? 0 : d * U / 2 + .95; };

    let team = 1, split = false;
    // Xếp việc: ai rảnh sớm nhất thì nhận việc kế. Đóng hộp chờ tất cả nên nằm ngay sau việc xong cuối cùng.
    const plan = () => {
      const free = Array(team).fill(0), list = ['nho', 'ghep', ...(split ? [1, 2, 3, 4].map(n => 'app' + n) : ['app'])].map(id => { const [n, d, c] = JOB[id.slice(0, 3) === 'app' ? 'app' : id], l = free.indexOf(Math.min(...free)), s = free[l], len = split && c === C.orange ? 3 : d; free[l] += len; return { id, n: id.length > 4 || id === 'ghep' || id === 'nho' || id === 'app' ? n : 'End-to-end, in 4', d: len, c, s, l }; });
      const end = Math.max(...free), l = free.indexOf(end); return [...list, { id: 'hop', n: 'Boxing', d: WAIT, c: C.wood, s: end, l }];
    };
    const reset = () => {
      now = plan(); ovenL.text(`${team} machines`); for (let l = 0; l < L; l++) { lane.color(l, l < team ? C.paper : '#e3d2b4'); k.state(oven[l], l < team ? null : 'ghost'); }
      bars.forEach((b, i) => { b.visible = false; const m = b.userData.m.material; m.emissive.set('#000000'); m.opacity = 1; tag[i].show(false).cls(''); if (now[i]) m.color.set(now[i].c); }); hand.position.set(X0, Y + .42, Z(2.5)); clock.text('0 minutes').cls('navy'); k.stat('all', '–'); k.stat('idle', '–'); k.stat('cpu', '–');
    };
    const run = () => k.run(async () => {
      reset(); const end = now.at(-1).s + WAIT, started = new Set(); let busy = team;
      k.note(team === 1 ? 'One machine: each task waits for the one before, though they don\'t need each other.' : `${team} machines: anything that doesn't need to wait starts right away.`);
      await k.tween(end * 330, f => {
        const t = f * end; hand.position.x = X0 + t * U; clock.text(Math.floor(t) + ' minutes');
        now.forEach((j, i) => { grow(i, t); if (t >= j.s && !started.has(i)) { started.add(i); tag[i].text(j.n).show(!split || !(i > 2 && i < 6)); if (j.id === 'hop') { tag[i].text('Boxing'); k.note('All tests are green, so the boxing job can start.'); } } });
        const b = now.filter(j => t >= j.s && t < j.s + j.d).length; if (b !== busy) { busy = b; k.stat('idle', `${team - b}/${team}`); }
      }, k.ease.lin);
      // Đường dài nhất: cả chuỗi việc nằm trên máy xong sau cùng
      const key = now.at(-1).l; now.forEach((j, i) => { const m = bars[i].userData.m.material; if (j.l === key) { m.emissive.set(C.yellow); m.emissiveIntensity = .28; k.puff([X0 + (j.s + j.d / 2) * U, .9, Z(j.l)], { n: 6, color: C.yellow }); } else m.color.lerp(new k.THREE.Color('#e3d2b4'), .35); });
      const cpu = now.reduce((a, j) => a + j.d, 0), rest = team - new Set(now.map(j => j.l)).size, big = split ? team > 3 : team === 3; clock.text(`Done: ${end} minutes`).cls(big ? 'good' : 'navy');
      k.stat('all', end + ' minutes', big ? 'good' : end > 10 ? 'bad' : ''); k.stat('idle', rest ? `${rest} machines` : 'none', rest ? 'bad' : ''); k.stat('cpu', cpu + ' minutes', split && team === 1 ? 'bad' : ''); await k.wait(300);
      k.note(split ? { 1: 'Splitting on one machine is slower: each part costs ~1 minute of startup.', 3: 'Split but short of machines, the last parts still queue. It only saves 1 minute.', 6: 'Split the slowest task: down to 8 minutes. Now integration tests are the longest path.' }[team] : { 1: 'Three test layers in a row take 15 minutes, plus 2 to box. Yet they don\'t need each other.', 3: 'The three layers now take 8 minutes, not 15: you only wait for the slowest.', 6: 'Three more machines and still 10 minutes. With the longest path unchanged, they just sit idle.' }[team], big ? 'good' : team === 1 || !split ? 'bad' : '');
    });
    reset();

    return {
      fit: { center: [-.05, .5, .15], box: [10.8, 1.2, 6.8], az: .12, pol: .72, tall: { box: [9.9, .9, 6.5], az: 0, pol: .5 } },
      stats: [['all', 'Wait for result'], ['idle', 'Idle machines'], ['cpu', 'Machine minutes']],
      controls: [
        { type: 'seg', id: 'team', options: [['1', '1 machine'], ['3', '3 machines'], ['6', '6 machines']], value: '1' },
        { type: 'btn', id: 'go', label: 'Run CI', main: true },
        { type: 'seg', id: 'split', label: 'End-to-end', options: [['no', 'Leave as is'], ['yes', 'Split in 4']], value: 'no' },
      ],
      hello: 'Four tasks, one machine. Press “Run CI”, then add machines and see the time left.',
      on(id, v) {
        if (id === 'go') return run();
        if (id === 'team') team = +v; else split = v === 'yes';
        k.run(async () => reset()); k.note(id === 'split' ? (split ? 'The 8-minute end-to-end test split in 4 takes ~3 minutes a part, as each machine must start up.' : 'The end-to-end test runs as one 8-minute block.') : team === 1 ? 'One machine left, so everything queues.' : `${team} machines run at once.`);
      },
    };
  },
};
