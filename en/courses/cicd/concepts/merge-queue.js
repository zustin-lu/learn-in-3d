// Bốn thay đổi, cái nào thử một mình cũng xanh. Gộp thẳng thì nhánh chính đỏ, xếp hàng thì cái hỏng bị loại ngay trong hàng.
const WHO = ['An', 'Binh', 'Chi', 'Dung'];

export default {
  real: 'Tasting it in one shared pot',
  map: [['Tasting each spice alone', 'CI running on each PR'], ['The shop\'s shared soup pot', 'Main branch (main)'], ['A small pot to try it together', 'Temporary branch (merge group)'], ['Scoop out the bad spice, carry on', 'Failing PR removed, the rest retested']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Four people each bring a spice for the shared soup. Each is tasty alone, but together maybe awful. So line up and try it in a small pot first. Whoever spoils it drops out.',
  kid: ['Each one tastes good alone, so why is it bad when mixed?',
    ['Because two things clash. Apart they\'re fine, and you only find out when they meet.', '“Like me drinking milk then eating an orange!”'],
    ['Because CI runs on each PR alone, and Git can\'t see two PRs clash in logic.', '“Who\'s Pia?” True, but Na doesn\'t know. Tell the story of two spices that clash.'],
    ['Because the cook didn\'t taste carefully. Taste each one a few more times and it\'ll show.', '“I tasted it ten times and it\'s still yummy?” Right. Alone, it stays tasty every time.']],
  gaps: [
    ['Do people have to wait a long time in line?', 'A bit longer. But four small pots are seasoned at once, so no waiting one by one.', 'Pick “Queue up”, then press “Merge four changes”.'],
    ['What happens after Binh gets scooped out?', 'Binh fixes it and lines up again. The other three still go into the pot as usual.', 'Pick “Binh fixed it”, then press “Merge four changes”.'],
    ['A shop with only two people, does it need a queue?', 'Not yet. With few people, they rarely pour at once, and one quick question sorts it.'],
  ],
  when: ['Many people merge into one branch every day', 'Main often turns red though every PR was green', 'Requiring up-to-date PRs has everyone rerunning CI'],
  cost: ['Each change runs CI once more in the queue', 'A flaky test kicks people out of line unfairly', 'Workflows must also run on the merge_group event'],
  numbers: [['Processing order', 'first in, first out'], ['Each PR is tested with', 'main + every PR ahead'], ['A failing PR', 'removed, rest rebuilt'], ['A team of 300', '~60 merges an hour']],
  say: 'A PR green alone may not be green with others. A merge queue tests each PR on main plus those ahead, exactly what\'s about to become main. Failures drop out, the line keeps moving, main stays green.',
  deep: [
    ['Git says no conflict, so how can it still break?', 'Git only compares lines. An renames a function in one file, Binh calls the old name in another. No lines overlap, so it merges cleanly. Only a build and test of the combination catch it.'],
    ['Is requiring PRs to be up to date with main enough?', 'Correct but costly. Each merge makes all other PRs stale, so everyone updates and reruns CI. The queue does that for you, and authors don\'t update branches by hand.'],
    ['Why can\'t PRs get in after turning on merge queue?', 'Most common: the workflow doesn\'t listen for merge_group, so required checks never report and the merge fails. External CI must run on pushes to gh-readonly-queue/… branches.'],
  ],
  quiz: [
    { q: 'Two PRs are green, main turns red after merging. What happened?', a: ['Each PR was only tested on its own', 'CI ran wrong and needs a rerun', 'Git merged a few lines of code wrong'], ok: 0, why: 'Green alone only says “me plus main a while ago is fine”. Nobody tried the two side by side.' },
    { q: 'The queue has An, Binh, Chi. Binh fails. What about Chi?', a: ['Kicked out together with Binh', 'Retested on main + An', 'Goes into main since Chi is fine'], ok: 1, why: 'Chi\'s earlier run included Binh, so it\'s dropped. Rebuild without Binh, and if green, it goes in.' },
    { q: 'What if a test is 5% flaky and the queue is on?', a: ['The queue spots it and skips it', 'No effect, the PR was already green', 'Good PRs get kicked out, the rest rebuild'], ok: 2, why: 'The queue only sees green or red. A false red still ejects and reruns everyone after, so fix tests first.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, H = .46, BASE = Y + .5, XS = [-4.35, -2.75, -1.15, .45], MX = 3.75, COL = [C.sky, C.orange, C.purple, C.yellow], OK = '#4fb286', BAD = '#d9705a';
    k.platform(11.4, 5.6, '#f1e2c8', .14);
    // Bốn bàn thử, bên phải là nhánh chính. Khối lego chồng lên nhau là các thay đổi đứng chung
    const bench = XS.map(x => { const o = k.build([[G.box(1.25, .14, 1.15, .05), C.white, 0, .07, 0], [G.box(.98, .36, .84, .06), C.steel, 0, .3, 0]]); o.position.set(x, Y, 0); return o; }), lampAt = (x, z, r = .15) => { const m = k.mesh(G.sph(r), C.gray); m.position.set(x, Y + .3, z); return m; }, lamps = XS.map(x => lampAt(x, .6));
    const main = k.build([[G.box(2.3, .16, 1.9, .06), C.wood, 0, .08, 0], [G.box(1.5, .34, 1.2, .06), C.green || '#4fb286', 0, .32, 0]]); main.position.set(MX, Y, 0); const mainLamp = lampAt(MX, .98, .2);
    const crew = k.crowd(12), bricks = k.many(G.box(.92, H - .04, .78, .07), 14), studs = k.many(G.cyl(.15, .15, .09, 14), 28);
    const put = (n, x, y, z, c, s = 1) => { bricks.set(n, x, y + H / 2, z, s).color(n, c); for (const j of [0, 1]) studs.set(n * 2 + j, x + (j ? .22 : -.22) * s, y + H * s, z, s).color(n * 2 + j, c); }, gone = n => { bricks.hide(n); studs.hide(n * 2).hide(n * 2 + 1); };
    // Chỗ của từng khối: khối i của lần thử ở bàn t. Chỉ số 0..9 là bậc thang, 10..13 là khối vào nhánh chính
    const at = (t, i) => t * (t + 1) / 2 + i, pal = i => COL[i];

    let mode = 'direct', fixed = false;
    const benchL = bench.map((o, i) => k.explain(o, WHO[i], ['renames a function. On its own: green.', 'calls that function. Alone it\'s green, next to An it breaks.', 'edits the about page, touches nobody.', 'adds a button, touches nobody.'][i], { y: -.05, z: 1.1 })), mainL = k.explain(main, 'Main branch', 'the whole team pulls code from here. If it\'s red, everyone\'s stuck.', { y: -.05, z: 1.45 }), at2 = k.group(), badL = k.label(at2, '', { y: 0, tone: 'hot' });
    const light = (m, c) => { m.material.color.set(c || C.gray); m.material.emissive.set(c || '#000'); m.material.emissiveIntensity = .55; };
    const team = c => { for (let i = 0; i < 12; i++) { crew.set(i, 2.55 + (i % 6) * .5, -1.45 - (i / 6 | 0) * .5, 0, .62, Y); crew.color(i, c || [C.mint, C.pink, C.sky][i % 3]); } };
    const reset = () => {
      for (let i = 0; i < 14; i++) gone(i); WHO.forEach((w, i) => { put(at(i, i), XS[i], BASE, 0, pal(i)); benchL[i].text(w).cls(''); light(lamps[i], null); }); light(mainLamp, OK); team(); badL.show(false); mainL.text('Main branch: green').cls('good'); k.state(main, null); main.position.x = MX; bench.forEach((o, i) => { o.position.x = XS[i]; }); k.stat('main', 'green', 'good'); k.stat('in', '0/4'); k.stat('stuck', '0 people');
    };
    const spin = async (list, ms) => k.tween(ms, t => list.forEach(i => light(lamps[i], Math.sin(t * 26) > 0 ? C.yellow : null)));
    // Khối bay từ bàn sang đỉnh tháp của nhánh chính
    const land = async (i, h) => { const a = [XS[i], BASE, 0], y = Y + .5 + h * H; for (let j = 0; j <= i; j++) gone(at(i, j)); await k.tween(520, t => put(10 + i, a[0] + (MX - a[0]) * t, a[1] + (y - a[1]) * t + Math.sin(t * Math.PI) * 1.5, 0, pal(i))); put(10 + i, MX, y, 0, pal(i)); light(lamps[i], null); };
    const direct = async () => {
      k.note('CI tests each change alone, each on the old main branch.'); await spin([0, 1, 2, 3], 1300); WHO.forEach((w, i) => { light(lamps[i], OK); benchL[i].cls('good'); }); k.note('All four are green. Everyone presses merge.', 'good'); await k.wait(1100);
      for (let i = 0; i < 4; i++) {
        await land(i, i); k.stat('in', `${i + 1}/4`); benchL[i].text(WHO[i]).cls('off');
        if (i === 1 && !fixed) { light(mainLamp, BAD); k.state(main, 'hot'); k.shake(main, 500, .08); mainL.text('Main branch: red').cls('hot'); put(11, MX, Y + .5 + H, 0, BAD); at2.position.set(MX, Y + 3.1, 0); badL.text('An renamed it, Binh uses the old name').show(true); team(BAD); k.stat('main', 'red', 'bad'); k.stat('stuck', '300 people', 'bad'); k.note('Two greens met and turned red. Everyone who pulls the code now breaks.', 'bad'); await k.wait(1500); }
      }
      if (fixed) { k.stat('stuck', '0 people', 'good'); k.note('Lucky, the four get along. But nobody tried them together.'); return; }
      k.note('Chi and Dung merged on top. Now you have to dig to find which of the four broke it.', 'bad');
    };
    const queue = async () => {
      k.note('Each bench is prebuilt: main, plus every change ahead, then this one.');
      for (let t = 1; t < 4; t++) { put(at(t, t), XS[t], BASE + t * H, 0, pal(t)); for (let i = 0; i < t; i++) put(at(t, i), XS[t], BASE + i * H, 0, pal(i)); await k.wait(300); }
      await spin([0, 1, 2, 3], 1500); light(lamps[0], OK); benchL[0].cls('good');
      if (fixed) { for (const i of [1, 2, 3]) { light(lamps[i], OK); benchL[i].cls('good'); } k.note('All four benches are green, and this time green together.', 'good'); await k.wait(900); for (let i = 0; i < 4; i++) { await land(i, i); k.stat('in', `${i + 1}/4`); benchL[i].cls('off'); } k.stat('stuck', '0 people', 'good'); k.note('All four go into main in order. What goes in is exactly what was tested.', 'good'); return; }
      for (const i of [1, 2, 3]) light(lamps[i], BAD); put(at(1, 1), XS[1], BASE + H, 0, BAD); benchL[1].cls('hot'); at2.position.set(XS[1], BASE + 2.75 * H + .3, 0); badL.text('Breaks next to An').show(true); k.shake(bench[1], 450, .06); k.note('Red right in the queue, never touching main. Binh is shown out.', 'bad'); await k.wait(1500);
      badL.show(false); gone(at(1, 0)); await k.tween(500, t => put(at(1, 1), XS[1], BASE + H * (1 - t), t * 2.05, BAD, 1 - t * .25)); benchL[1].text('Fixing').cls('yel'); light(lamps[1], null); await land(0, 0); k.stat('in', '1/4'); benchL[0].cls('off');
      k.note('The queue rebuilds for Chi and Dung, this time without Binh.'); for (const t of [2, 3]) gone(at(t, 1)); await k.tween(420, q => { put(at(2, 2), XS[2], BASE + (2 - q) * H, 0, pal(2)); put(at(3, 2), XS[3], BASE + (2 - q) * H, 0, pal(2)); put(at(3, 3), XS[3], BASE + (3 - q) * H, 0, pal(3)); }); await spin([2, 3], 1100); for (const i of [2, 3]) { light(lamps[i], OK); benchL[i].cls('good'); } await k.wait(450);
      await land(2, 1); k.stat('in', '2/4'); benchL[2].cls('off'); await land(3, 2); k.stat('in', '3/4', 'good'); benchL[3].cls('off'); k.stat('stuck', '0 people', 'good'); k.note('Three in, one back for fixing. Main was never red.', 'good');
    };
    reset();

    return {
      fit: { center: [-.1, 1.15, 0], box: [10.8, 3, 4], az: .12, pol: 1.02, tall: { center: [-.1, 1.2, .2], box: [10.9, 3.2, 4.4], az: .04, pol: .98 } },
      stats: [['main', 'Main branch'], ['in', 'Merged'], ['stuck', 'Stuck']],
      controls: [
        { type: 'seg', id: 'mode', options: [['direct', 'Merge directly'], ['queue', 'Queue up']], value: 'direct' },
        { type: 'btn', id: 'go', label: 'Merge four changes', main: true },
        { type: 'seg', id: 'fix', label: 'Binh\'s change', options: [['no', 'Binh uses the old name'], ['yes', 'Binh fixed it']], value: 'no' },
      ],
      hello: 'Four changes, each fine on its own. Press “Merge four changes”.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note(v === 'queue' ? 'Green still means lining up, tested with those ahead.' : 'Green merges right away, nobody tests them together.'); } if (id === 'fix') { fixed = v === 'yes'; k.run(async () => reset()); k.note(fixed ? 'Binh switched to the new function name. Now the four get along.' : 'Binh still calls the old name, which An just renamed.'); } if (id === 'go') k.run(async () => { reset(); await (mode === 'queue' ? queue() : direct()); }); },
    };
  },
};
