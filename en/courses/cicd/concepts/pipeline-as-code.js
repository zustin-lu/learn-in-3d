// Dây chuyền chỉnh bằng nút bấm trên máy, so với tờ ghi các bước cất chung với code: ai đó đổi, rồi mất luôn cái máy.
import { makeNode } from '../world/models.js';
const STEPS = ['Oven: 180 degrees', 'Taste: 3 items', 'Boxing up'];

export default {
  real: 'Buttons or a written sheet',
  map: [['The button panel on the machine', 'The CI machine\'s settings page'], ['A sheet with the steps', 'Pipeline file (YAML)'], ['Clipped into the recipe notebook', 'Kept in the repo with the code'], ['To change it, show someone', 'Change the pipeline by pull request']],
  plain: 'The cake machine has a dozen buttons anyone can press, so cakes burn and nobody knows why. So write the steps on a sheet in the notebook, sign any change, and hand the sheet to a new machine if this one dies.',
  kid: ['Can\'t we just take a photo of the buttons to keep?',
    ['The photo is out of date once someone presses something else. And the machine can\'t read it.', '“Right, machines have no eyes!”'],
    ['A photo can\'t be diffed or reviewed, while the runner just reads a YAML file and runs it.', '“What are diff and rev-you?” True, but Na is lost. Say what a sheet can do that a photo can\'t.'],
    ['Sure you can, stick the photo on the wall and the machine looks up and presses the same buttons.', '“Can machines see pictures?” No. It has to be written in a way the machine can read before it will follow.']],
  gaps: [
    ['What if someone scribbles nonsense on the sheet?', 'The new sheet must be trial-run and shown to someone else first. If it\'s bad, drop it. The old one is intact.', 'Pick “As a file” and “A change”, then press “Try it”.'],
    ['If the machine burns down, must we remember it all?', 'No. The steps are in the notebook, not the machine. Give the sheet to a new one and it does the same.', 'Pick “CI machine dies”, then try both “Buttons” and “As a file”.'],
    ['So let\'s write the shop\'s password on the sheet too?', 'No. Many people read the notebook. Keys stay in the safe, and the sheet only names the key it needs.'],
  ],
  when: ['Two or more people touch the pipeline', 'Different branches may need different steps', 'You want to rebuild it on a new machine fast'],
  cost: ['One wrong indent in YAML breaks the whole run', 'The file grows, so split and tidy it like code', 'Secrets and machine settings live outside the file'],
  numbers: [['Rebuild on a new machine', '~a few minutes'], ['Passwords written in the file', '0'], ['Max job run (GitHub-hosted)', '6 hours']],
  say: 'My pipeline is a file in the same repo as the code. Every change goes through a pull request, so we know who and why, and can roll back. Secrets stay in the CI vault, and the file only names them.',
  deep: [
    ['What if an attacker\'s pull request edits the pipeline file?', 'OWASP has a name for that attack: poisoned pipeline execution. GitHub gives no secrets to pull requests from forks. Insiders still need approval, and tokens should have minimal permissions.'],
    ['How should you reference other people\'s actions?', 'Pin to the full commit hash (SHA), not a tag. A tag can be moved to other code. In 2025 tj-actions/changed-files was hit exactly that way, affecting over 23,000 repos.'],
    ['Push three times in a row and CI runs three at once?', 'By default, yes. Set concurrency with one group and cancel-in-progress: true, and a new run cancels the old one still going, saving machine time.'],
  ],
  quiz: [
    { q: 'This morning every build is red though nobody touched the app code. The pipeline is a file. What do you check first?', a: ['Ask everyone on the team who changed it', 'The Git history of the pipeline file', 'Reinstall the CI machine from scratch'], ok: 1, why: 'With the file in Git, who changed which line and when is all there. Find the bad line and revert just that.' },
    { q: 'A new branch needs an extra test step, but other branches don\'t yet. How?', a: ['Edit the pipeline file in the new branch', 'Change the shared settings, then undo it', 'Set up a separate CI machine for it'], ok: 0, why: 'Each branch carries its own file. Merge it into main and the new step comes too. Nobody is affected before that.' },
    { q: 'A coworker writes the database password straight into the pipeline file to save time. What do you say?', a: ['Fine, it\'s a private repo after all', 'Fine, if you delete it next commit', 'Put it in the secrets vault and change it'], ok: 2, why: 'Git remembers every change, so a later delete leaves it in history. Once exposed, set a new password.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [.35, 2.55, 4.55], SZ = -.95, BZ = 1.05, LX = -4;
    k.platform(11.6, 6.2, '#f1e2c8', .14);
    // Ba khâu và băng chuyền
    const st = ['build', 'test', 'box'].map((n, i) => { const g = makeNode(k, { k: n }); g.position.set(X[i], Y, SZ); g.scale.setScalar(.95); return g; });
    const stL = [k.explain(st[0], 'Build', 'bakes at the temperature in the settings.', { y: 2.15 }), k.explain(st[1], 'Test', 'tastes each one before boxing.', { y: 1.8 }), k.explain(st[2], 'Boxing up', 'only what passes every stage goes in the box.', { y: 1.4 })];
    k.build([[G.box(6.7, .16, .95, .06), C.dark, 2.35, .62, 0], [G.box(6.74, .1, .1, .03), C.yellow, 2.35, .68, .5], [G.box(6.74, .1, .1, .03), C.yellow, 2.35, .68, -.5], ...[-.6, 1.4, 3.4, 5.3].map(x => [G.box(.12, .5, .8, .03), C.steel, x, .35, 0])]).position.set(0, Y, BZ);
    const cake = k.cake(C.pink), HOME = [-.7, Y + .7, BZ]; cake.scale.setScalar(.95);
    // Bảng nút trên máy
    const panel = k.build([[G.box(2.3, .3, 1, .06), C.steel, 0, .15, 0], [G.box(2.1, 2.2, .7, .1), C.white, 0, 1.35, 0], [G.box(1.9, 1.35, .06, .05), C.dark, 0, 1.6, .35], ...[0, 1, 2].map(i => [G.cyl(.13, .13, .1, 20), [C.orange, C.yellow, C.mint][i], -.55 + i * .55, .66, .37, { rx: 1.57 }])]); panel.position.set(LX, Y, -.9); panel.rotation.y = .22;
    // Tờ ghi các bước, kẹp trên cuốn sổ code
    const book = makeNode(k, { k: 'repo' }), sheet = k.build([[G.box(.12, .7, .12, .03), C.woodDark, 0, .35, -.1], [G.box(2, 1.7, .09, .05), C.paper, 0, 1.5, 0], [G.box(.6, .18, .18, .05), C.woodDark, 0, 2.38, .02]]), file = k.group(book, sheet); book.position.set(-.75, 0, -1.25); sheet.position.set(.1, 0, .35); file.position.set(LX, Y, -.75); file.rotation.y = .22;
    const mkRows = (bg, fg, y, z, par) => { const s = k.sign('', 1.75, 1.2, { bg, fg, size: .27 }); par.add(s); s.position.set(par === file ? .1 : 0, y, z); return s; };
    const scr = mkRows(C.dark, '#ffffff', 1.6, .4, panel), txt = mkRows('none', C.navy, 1.45, .41, file);
    const setL = [k.explain(panel, 'Settings page', 'anyone with access can change it. The old value is then gone.', { y: 2.75 }), k.explain(file, 'Pipeline file', 'kept in the code repo. The CI machine reads this sheet and follows it.', { y: 2.9 })];
    const who = k.person(C.steel), an = k.person(C.pink), whoL = k.label(who, 'Someone', { y: 1.35, tone: 'off' }).show(false), anL = k.label(an, 'An', { y: 1.35 }).show(false);
    const diff = k.sign('', 2, .95, { bg: '#fff6df' }); diff.position.set(-1.5, 2.3, .2);
    const feed = X.map((x, i) => k.path([[LX + .9, 1.7, -.4], [x, i ? 1.4 : 1.7, SZ]], { lift: .9 }));

    let asFile = false, lost = false;
    const rows = (a = STEPS) => { scr.set(a.join('\n')); txt.set(a.join('\n')); };
    const reset = () => {
      rows(); panel.visible = !asFile; file.visible = asFile; setL[0].show(!asFile).text('Settings page').cls(''); setL[1].show(asFile).text('Pipeline file').cls(''); k.state(panel, null); scr.visible = true;
      st.forEach((s, i) => { k.state(s, null); s.position.y = Y; stL[i].text(['Build', 'Test', 'Boxing up'][i]).cls(''); }); cake.position.set(...HOME); k.state(cake, null); cake.visible = true; diff.scale.setScalar(1e-4);
      for (const [p, l] of [[who, whoL], [an, anL]]) { p.position.set(-5.6, Y, 2.6); p.visible = false; l.show(false); } k.stat('who', '–'); k.stat('red', 0); k.stat('back', '–');
    };
    const walk = (p, x, z, ms, ry) => { const dx = x - p.position.x, dz = z - p.position.z; p.rotation.y = Math.atan2(dx, dz); return k.move(p, { x, z }, ms).then(() => { if (ry != null) p.rotation.y = ry; }); };
    const roll = async (hot, skip) => { // một cái bánh đi hết băng chuyền; hot: lò quá nóng thì khét ngay khâu đầu
      cake.position.set(...HOME); k.state(cake, null);
      for (let i = 0; i < 3; i++) { await k.move(cake, { x: X[i] }, 420); if (skip === i) continue; await k.hop(cake, { x: X[i] }, .3, 260); if (hot) { k.state(cake, 'dead'); k.state(st[0], 'hot'); k.puff([X[0], 1.3, BZ], { color: C.dark, n: 14, up: 2, g: .4, grow: true }); return; } k.puff([X[i], 1.4, BZ], { n: 5, color: C.mint }); }
    };
    const change = async () => {
      if (!asFile) {
        who.visible = true; whoL.show(true); k.note('Someone drops by, changes one box, and leaves.'); await walk(who, LX + .5, .75, 750, Math.PI); k.shake(panel, 350, .04); rows(['Oven: 280 degrees', STEPS[1], STEPS[2]]); await k.wait(450); await walk(who, -5.9, 2.7, 650); who.visible = false; whoL.show(false);
        for (let n = 1; n < 4; n++) { await roll(true); k.stat('red', n, 'bad'); stL[0].text('Build red').cls('hot'); if (n === 1) k.note('Every cake comes out burnt. Yet nobody changed a recipe today.', 'bad'); await k.wait(260); }
        setL[0].text('Who changed it?').cls('hot'); k.stat('who', '?', 'bad'); k.stat('red', 'all of them', 'bad'); k.note('Eight people, no one owns up. Nobody remembers the old number either.', 'bad'); return;
      }
      an.visible = true; anL.show(true); k.note('An wants a new oven heat: edits the sheet on a branch, then opens a pull request.'); await walk(an, -1.75, 2.1, 750, .3); diff.set('An, 9:05 AM\nOven: 180 → 280 degrees', '#fff6df'); await k.move(diff, { s: 1 }, 400, k.ease.back); await k.wait(650);
      stL[0].text('Trying An\'s sheet').cls('yel'); await roll(true); stL[0].text('An\'s branch: red').cls('hot'); diff.set('CI red, unmerged\nOven: 180 → 280 degrees', C.red, '#ffffff'); k.stat('who', 'An, 9:05', 'good'); k.stat('red', '1, a trial', 'good'); k.note('The machine trial-runs An\'s new sheet: burnt. It\'s red on the pull request, and nobody is hit.'); await k.wait(1500);
      k.state(st[0], null); stL[0].text('Build').cls(''); setL[1].text('Main: still 180 degrees').cls('good'); await roll(false); k.note('The main sheet is unchanged and cakes keep coming out fine. Who changed which line is on record.', 'good');
    };
    const fire = async () => {
      k.note('The CI machine\'s disk dies and everything is wiped.', 'bad'); st.forEach(s => k.state(s, 'dead')); cake.visible = false; k.puff([2.4, 1.6, SZ], { n: 26, color: C.dark, up: 2, g: .4, grow: true, spread: 2.4 }); if (!asFile) { k.state(panel, 'dead'); rows(['?', '?', '?']); setL[0].text('Settings lost').cls('hot'); } st.forEach(s => k.shake(s, 500)); await k.wait(1300);
      if (asFile) {
        setL[1].text('Sheet is safe').cls('good'); k.note('The sheet lives in the code repo, not in the machine. Set up a new one and give it the sheet.');
        for (let i = 0; i < 3; i++) { await k.send(feed[i], { color: C.yellow, speed: 8 }); k.state(st[i], null); st[i].position.y = Y + .5; await k.move(st[i], { y: Y }, 260, k.ease.out); }
        cake.visible = true; await roll(false); k.stat('back', '~a few minutes', 'good'); k.note('All three stages, the right heat, same as before. Nobody had to remember a thing.', 'good'); return;
      }
      k.note('The team tries to recall each box. “I think the oven was 200?”'); await k.wait(1300); k.state(panel, null); rows(['Oven: 200 ?', '…', 'Boxing up']);
      for (const i of [0, 2]) { k.state(st[i], null); st[i].position.y = Y + .5; await k.move(st[i], { y: Y }, 420, k.ease.out); await k.wait(250); }
      k.state(st[1], 'ghost'); stL[1].text('Forgot this one').cls('hot'); k.stat('back', '~2 days', 'bad'); k.note('Two days later the pipeline runs again, but the tasting stage is missing.', 'bad'); cake.visible = true; await roll(false, 1); await k.wait(500); setL[0].text('From memory, 2 wrong').cls('hot'); k.note('Untasted cakes go straight into boxes. What lives only in heads gets dropped.', 'bad');
    };
    reset();

    return {
      fit: { center: [-.05, 1.4, .15], box: [11.2, 3.5, 4.6], az: .1, pol: 1.05, tall: { box: [11, 3.3, 4.2], az: .04, pol: .98 } },
      stats: [['who', 'Who did it?'], ['red', 'Burnt cakes'], ['back', 'Rebuild time']],
      controls: [
        { type: 'seg', id: 'mode', options: [['ui', 'Buttons'], ['file', 'As a file']], value: 'ui' },
        { type: 'btn', id: 'go', label: 'Try it', main: true },
        { type: 'seg', id: 'ev', label: 'What happens', options: [['edit', 'A change'], ['lost', 'CI machine dies']], value: 'edit' },
      ],
      hello: 'This morning someone will change one setting. Press “Try it”, then work out who.',
      on(id, v) {
        if (id === 'go') return k.run(async () => { reset(); await (lost ? fire() : change()); });
        if (id === 'mode') asFile = v === 'file'; else lost = v === 'lost';
        k.run(async () => reset()); k.note(id === 'ev' ? (lost ? 'The machine holding the pipeline is about to die.' : 'Someone wants to change the oven heat.') : asFile ? 'The steps are written in a file, in the same repo as the code.' : 'The steps are boxes you tick, inside the CI machine.');
      },
    };
  },
};
