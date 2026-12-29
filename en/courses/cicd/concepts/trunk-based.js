// Ba người, ba nhánh. Kéo tuổi thọ của nhánh: để lâu thì lệch xa rồi gộp rất đau, gộp mỗi ngày thì gần như thẳng hàng.
const DAYS = 30, LIFE = [1, 2, 3, 5, 10, 15, 30], WHO = ['An', 'Binh', 'You'];
const hits = L => Math.round(L * L / 9); // số chỗ đụng mỗi lần gộp, chỉ để minh họa: để lâu gấp đôi thì đụng gấp bốn

export default {
  real: 'Copy into the book each afternoon',
  map: [['The shop\'s shared book', 'Main branch (main, trunk)'], ['A draft kept for a day', 'Short-lived branch'], ['Cover unfinished pages', 'Feature flag turned off'], ['The day everyone untangles the book', 'Merging long branches, mass conflicts']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Three people write one recipe book. Each afternoon they copy in their part, so they only fix a line or two. Wait a month and three drafts say three things. Untangling is a slog.',
  kid: ['If I copy in half a recipe and someone follows it, what then?',
    ['Tape paper over the unfinished page. It\'s in the book, but nobody can follow it yet.', '“Like a wrapped present, no opening yet!”'],
    ['The unfinished part sits behind an off feature flag, so it merges into trunk unseen.', '“What\'s a fee-chur flog?” True, but Na can\'t picture it. Tell about the paper over the page.'],
    ['No problem, if someone follows a half page and the cake flops, we just say sorry.', '“So we say sorry once a day?” Not allowed. Cover half pages so customers don\'t see them.']],
  gaps: [
    ['Doesn\'t copying every day waste time?', 'A few minutes, yes. Save up a month and you lose a whole day untangling, and it\'s easy to get wrong.', 'Drag “Branch life” to 1 d, then press “Run 30 days”.'],
    ['What if the work is too big to finish in a day?', 'Cut it up. Copy the finished parts, cover the rest and carry on tomorrow.', 'Pick “Cover it”, then press “Run 30 days”.'],
    ['If two people write the same line on the same day, won\'t they still clash?', 'They will, but just a line or two, and both remember what they wrote, so it\'s quick to fix.'],
  ],
  when: ['Many people edit the same code repo', 'CI is already fast and trusted', 'You want to release daily with no “merge day”'],
  cost: ['Work must be cut very small, and slicing is a skill', 'Hide unfinished parts with flags, remove them after', 'Slow or flaky CI jams everyone at the merge gate'],
  numbers: [['Open branches (DORA)', '3 at most'], ['Merging into main (DORA)', 'at least daily'], ['A branch lives', 'a few hours, 2 days at most'], ['CI must answer within', '~10 minutes']],
  say: 'My team merges into main daily. Branches live just hours, big work is split small and hidden behind feature flags. The price is fast, trustworthy CI and the discipline to remove old flags.',
  deep: [
    ['So are pull requests still allowed?', 'Yes. trunkbaseddevelopment.com accepts short branches: a few days at most, one person each (two if pairing), deleted right after merge. Time waiting for review counts toward the branch\'s age.'],
    ['How do you merge six weeks of work daily?', 'A feature flag hides what customers see. Dark launch runs the new part silently first. Branch by abstraction adds a middle layer, builds new beside old, then switches over. DORA advises all three.'],
    ['Should you freeze code for weeks before a release?', 'DORA says no. A freeze makes work pile up, then it floods in at once when you unfreeze, the very thing you\'re avoiding. Keep main always releasable.'],
  ],
  quiz: [
    { q: 'A loyalty card feature takes six weeks. How?', a: ['Open a six-week branch and merge once at the end', 'Slice it, merge daily, keep the rest behind a flag', 'Wait until nobody\'s editing code, then start'], ok: 1, why: 'Six weeks apart is six weeks of drifting. Small daily merges are easy every time.' },
    { q: 'A team has 12 open branches, the oldest 5 weeks. What does that say?', a: ['The team gets lots done at once', 'They need someone just to merge branches', 'Risk is piling up for merge day'], ok: 2, why: 'Each branch is work not yet tried with the rest. DORA advises three branches or fewer.' },
    { q: 'What do you need first to merge daily?', a: ['CI that is fast and trusted', 'A fixed Friday merge schedule', 'A separate main branch per team'], ok: 0, why: 'Merging often with no machine testing right away just ships bugs faster.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X0 = -4.7, W = 8.1, M = 150, X = d => X0 + d / DAYS * W, DIR = [1, -1, .5], COL = [C.pink, C.sky, C.orange];
    k.platform(11.4, 6.4, '#f1e2c8', .14);
    // Nhánh chính là một thanh gỗ dài, mỗi lần gộp để lại một nút
    const trunk = k.build([[G.box(W + .5, .2, .34, .08), C.wood, X0 + W / 2, .1, 0], [G.box(W + .5, .04, .2, .02), C.yellow, X0 + W / 2, .21, 0]]); trunk.position.y = Y;
    const knot = k.many(G.sph(.17, 14), DAYS + 1, { color: C.mint }), bead = k.many(G.sph(.075, 8), M * 3), rock = k.many(G.box(.26, .24, .26, .05), 60), folk = WHO.map((_, p) => { const o = k.person(COL[p]); o.scale.setScalar(.95); return o; });
    // Quầy ở cuối: chiếc bánh của tính năng đang làm
    const till = k.build([[G.box(1.2, .75, 1.3, .06), C.wood, 0, .38, 0], [G.box(1.35, .1, 1.45, .04), C.woodDark, 0, .8, 0], [G.cyl(.52, .52, .05, 28), C.steel, 0, .88, 0]]); till.position.set(4.6, Y, -.2); const TY = Y + .9;
    const raw = k.build([[G.cyl(.36, .36, .24, 28), '#ffe1c2', 0, .12, 0], [G.cyl(.37, .37, .05, 28), C.pink, -.06, .25, .03, { rz: .12 }]]), done = k.cake(C.pink); raw.position.set(4.6, TY, -.2); done.position.set(4.6, TY, -.2); const lid = k.build([[G.dome(.5, 24), C.steel, 0, 0, 0, { f: 'metal' }], [G.sph(.07), C.yellow, 0, .53, 0]]);
    const buyer = k.crowd(3), queue = c => { for (let i = 0; i < 3; i++) { buyer.set(i, 4 + i * .6, 1.25 + (i % 2) * .35, Math.PI, .8, Y); buyer.color(i, c || [C.mint, C.purple, C.yellow][i]); } };

    let L = 30, flag = false;
    const amp = () => .35 + 2.1 * Math.sqrt(L / DAYS), shape = q => q < .82 ? Math.sin(q / .82 * Math.PI / 2) : Math.cos((q - .82) / .18 * Math.PI / 2) ** .7, off = (p, d) => { const q = (d % L) / L; return d >= DAYS ? 0 : DIR[p] * amp() * shape(q); };
    k.explain(trunk, 'Main branch', 'the team\'s shared version. Each green dot is someone merging in.', { x: -4.3, y: -.1, z: .7 }); const nameL = folk.map((o, p) => k.explain(o, WHO[p], 'the farther from the wooden bar, the more a draft differs from the shared one.', { y: 1.3 })), tillL = k.explain(till, 'Real counter', 'whatever\'s merged can reach here.', { y: 2.05 }), at = k.group(), hitL = k.label(at, '', { y: 1.1, tone: 'hot' });
    const dot = (p, j, on) => { const d = j / (M - 1) * DAYS, i = p * M + j; bead.set(i, X(d), Y + (on ? .16 : .06), off(p, d), on ? 1 : .55); bead.color(i, on ? COL[p] : '#d8c8a6'); };
    const stand = d => folk.forEach((o, p) => { o.position.set(X(Math.min(d, DAYS)) + (d >= DAYS ? .1 : 0), Y, off(p, d) + (d >= DAYS ? [.75, -.75, 1.5][p] : 0)); });
    const reset = () => {
      for (let p = 0; p < 3; p++) { for (let j = 0; j < M; j++) dot(p, j, false); folk[p].rotation.y = Math.PI / 2; nameL[p].text(WHO[p]).cls('').show(true); } stand(0); folk.forEach((o, p) => { o.position.x = X0 - .1; o.position.z = [.75, -.75, 1.5][p]; }); for (let i = 0; i <= DAYS; i++) knot.hide(i); for (let i = 0; i < 60; i++) rock.hide(i).color(i, C.red);
      raw.visible = done.visible = false; lid.visible = false; lid.position.set(4.6, TY + .02, -.2); tillL.text('Real counter').cls(''); hitL.show(false).cls('hot'); queue(); k.stat('hit', 0); k.stat('sit', '0 h'); k.stat('see', '–');
    };
    const go = () => k.run(async () => {
      reset(); const n = DAYS / L, C1 = hits(L), long = L >= 10; if (!long) { nameL[0].text('An, Binh, You'); nameL[1].show(false); nameL[2].show(false); } let from = 0, sum = 0, r = 0;
      k.note(L === 30 ? 'Three people split up, each on their own part, to merge at month\'s end.' : L > 2 ? `Merging only every ${L} days. In between, nobody knows who changed what.` : L === 1 ? 'Merging every afternoon. Nobody gets far from the main branch.' : 'Merging every two days, drafts drift only a little.');
      for (let m = 0; m < n; m++) {
        await k.tween(4200 / n, t => { const d = (m + t * .9999) * L, to = Math.min(M, Math.ceil(d / DAYS * (M - 1)) + 1); for (; from < to; from++) for (let p = 0; p < 3; p++) dot(p, from, true); stand(d); }, k.ease.lin);
        const last = m === n - 1, x = X((m + 1) * L); stand((m + 1) * L); knot.set(m, x, Y + .3, 0, L === 30 ? 1.7 : L > 3 ? 1.2 : .75); sum += C1; const h = sum * 5 / 60; k.stat('hit', sum, sum > 20 ? 'bad' : sum ? 'warn' : 'good'); k.stat('sit', h < 1 ? (sum ? `${Math.round(h * 60)} min` : '~0 min') : `${Math.round(h)} h`, h > 3 ? 'bad' : h ? 'warn' : 'good');
        if (long) nameL.forEach(l => l.show(false)); if (C1) { const c = Math.min(Math.ceil(C1 / 4) + 1, 24); at.position.set(x, Y, 0); hitL.text(L === 30 ? `Merge day clashes: ${C1}` : `Clashes: ${C1}`).show(long); for (let i = 0; i < c && r < 60; i++, r++) { const a = i * 2.4, q = .22 + Math.sqrt(i) * .17; rock.set(r, x - .1 + Math.cos(a) * q, Y + .13 + (i % 3) * .2, Math.sin(a) * q * 1.1, .8, a); } k.puff([x, .6, 0], { n: long ? 16 : 5, color: [C.red, C.orange] }); folk.forEach(o => k.shake(o, 350, .05)); await k.wait(long ? 700 : 200); if (!last) hitL.show(false); }
        if (long && !last) nameL.forEach(l => l.show(true)); if (last || raw.visible) continue;
        raw.visible = true; if (flag) { lid.visible = true; tillL.text('Lid on').cls('good'); k.stat('see', 'as before', 'good'); k.note('The half-baked new cake is at the counter, but covered. Customers don\'t see it.'); } else { queue(C.red); tillL.text('Customers see it').cls('hot'); k.stat('see', 'a half cake', 'bad'); k.note('Merged early but forgot to cover: customers see the unfinished cake at once.', 'bad'); } await k.wait(1100);
      }
      raw.visible = false; done.visible = true; if (lid.visible) await k.move(lid, { y: TY + 1.1 }, 450); lid.visible = false; const peek = L < 30 && !flag; if (!peek) k.stat('see', L < 30 ? 'as before' : 'after a month', L < 30 ? 'good' : 'warn'); k.puff([4.6, 1.8, 0], { n: 14, color: [C.pink, C.yellow] }); tillL.text('Done').cls('good'); if (!peek || L > 2) queue();
      if (L === 30) { nameL.forEach(l => l.show(false)); k.note(`Three people untangle ${C1} clashes, losing a whole day. The longer you wait, the more it hurts.`, 'bad'); return; }
      hitL.show(false); nameL.forEach(l => l.show(false)); k.note(L > 2 ? `Better than a month, but it still adds up to ${sum} clashes. Try shorter.` : flag ? 'No merge day at all. When done, lift the lid for customers.' : 'Merging is smooth now, only the lid is missing. Pick “Cover it” and run again.', L > 2 ? '' : flag ? 'good' : 'bad');
    });
    reset();

    return {
      fit: { center: [.1, .9, 0], box: [10.8, 2.4, 5], az: .1, pol: .92, tall: { center: [.1, .8, .1], box: [10.8, 2.6, 5.4], az: 0, pol: .84 } },
      stats: [['hit', 'Clashes'], ['sit', 'Untangling'], ['see', 'Customers see']],
      controls: [
        { type: 'range', id: 'life', label: 'Branch life', min: 0, max: 6, step: 1, value: 6, format: i => LIFE[i] + ' d' },
        { type: 'btn', id: 'go', label: 'Run 30 days', main: true },
        { type: 'seg', id: 'flag', label: 'Unfinished work', options: [['no', 'Uncovered'], ['yes', 'Cover it']], value: 'no' },
      ],
      hello: 'Three branches will live apart all month. Press “Run 30 days” to see merge day.',
      on(id, v) { if (id === 'life') { L = LIFE[v]; k.run(async () => reset()); k.note(L > 5 ? `Merge every ${L} days: the path loops far out before coming back.` : L > 2 ? `Merge every ${L} days: closer, but still off.` : 'The path nearly hugs the main branch. Press “Run 30 days” to see.'); } if (id === 'flag') { flag = v === 'yes'; k.run(async () => reset()); k.note(flag ? 'Unfinished work still merges daily, but behind a switch that\'s off.' : 'Whatever you merge, customers see.'); } if (id === 'go') go(); },
    };
  },
};
