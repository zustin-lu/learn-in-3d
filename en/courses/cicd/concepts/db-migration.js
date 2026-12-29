// Tủ sổ đơn có ngăn “sdt”: đổi tên một phát thì bản cũ tìm không thấy, thêm ngăn mới rồi chuyển dần thì lúc nào cũng lùi được.
const V = { v59: { w: 'A', r: 'A' }, v60: { w: 'AB', r: 'A' }, v61: { w: 'AB', r: 'B' }, v62: { w: 'B', r: 'B' }, moi: { w: 'P', r: 'P' } };
const STEP = ['', '1. Add new', '2. Write both', '3. Read new', '4. Drop old'];

export default {
  real: 'Renaming a drawer',
  map: [['Order cabinet', 'Database'], ['Stick the new name over the old', 'Rename a column in one go'], ['Add a new drawer beside the old', 'Expand (add first)'], ['Remove the old drawer last', 'Contract (delete later)']],
  plain: 'The cabinet has an old drawer name everyone knows. To rename it, don\'t rip the label off. Add a new drawer beside it, file in both, move people over. Remove the old one once unused.',
  kid: ['Why not just stick the new name on? It\'s quicker.',
    ['Because a friend still looks for the old name. Change it now and they find nothing.', '“Like when Mom moved the salt jar!”'],
    ['Because old versions still run during the rollout, a schema change breaks backward compatibility.', '“What\'s a skee-ma?” True, but Na is lost. Tell about the friend looking for the old name.'],
    ['Because with a new name, all the papers in the drawer vanish and must be rewritten.', '“Where do the papers fly to?” They\'re all still there. People using the old name just can\'t find them.']],
  gaps: [
    ['When is it okay to remove the old drawer?', 'When nobody opens it anymore and you\'re sure you won\'t go back. A few extra weeks don\'t hurt.', 'Pick “Add first, delete later”, then press “Next step” four times.'],
    ['What about the old papers still in the old drawer?', 'Copy them over a few at a time so the cabinet doesn\'t jam. Then point everyone to the new drawer.'],
    ['If I switch in one go and it looks wrong, can I go back?', 'The people can, the cabinet can\'t. The old friend returns, looks for the old name and finds nothing.', 'Pick “One-shot rename”, then press “Next step”, then “Step back”.'],
  ],
  when: ['Renaming, splitting or dropping a column in use', 'Old and new versions run side by side during a release', 'You want to roll code back at any time'],
  cost: ['One change becomes three or four releases', 'For a while you have to write to both places', 'The delete step is easy to forget, leaving dead columns'],
  numbers: [['Releases needed to rename one column', '~3'], ['Steps you can easily undo', 'add, write both, read new'], ['The hard one to undo', 'dropping the old column'], ['Keep the old column another', '~a few days to weeks']],
  say: 'I change databases with expand and contract: add the new column, write both, copy old data, switch reads, then drop the old column a release later. The previous version always works. Scripts live in Git, the pipeline runs them.',
  deep: [
    ['Who runs database changes, and with what?', 'Write numbered migration scripts, keep them in Git, and let the pipeline run them with a tool like Flyway, Liquibase or Alembic. Nobody types on production by hand.'],
    ['With millions of rows, how do you copy old data without jamming things?', 'Do small batches with pauses, so it can stop and resume. Try it first on production-like data with customer details masked.'],
    ['Can\'t we just skip the delete step?', 'Better not. The Parallel Change article on Martin Fowler\'s site warns that stopping halfway can leave you worse off: two columns drift and nobody knows which is right. Plan the delete at step one.'],
  ],
  quiz: [
    { q: 'A rolling update is on. v60 renames the “tel” column to “phone” as soon as it starts. What happens?', a: ['Machines still on the old version can\'t find it', 'Nothing, the database understands both names', 'Only old orders break, new ones are fine'], ok: 0, why: 'During a rolling update, old and new versions share one database. A rename cuts off the old one.' },
    { q: 'You\'ve added a “phone” column and the app writes to both. What\'s next?', a: ['Drop the “tel” column to tidy up', 'Copy old numbers over, then read “phone”', 'Rename the “tel” column to “tel_old”'], ok: 1, why: 'Earlier orders only have “tel”. Copy them all before reading the new column, and keep the old one for rollback.' },
    { q: 'You\'ve just dropped the old column when a bad bug shows up. Can you bring the old version back?', a: ['Yes, just take the old box from storage', 'Yes, the database restores the column', 'No, it needs the column you just dropped'], ok: 2, why: 'The old box is there, but its column is gone. So delete last, once you\'re sure you won\'t go back.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, DX = { A: -.98, B: .98 }, DY = Y + .55, DZ = -.75, MX = [-3.75, 3.75];
    k.platform(10.6, 6.6, '#e9dcc3', .14);
    // Tủ sổ đơn
    k.build([[G.box(4.3, .16, 1.5, .05), C.woodDark, 0, Y + .08, -1.45], [G.box(4.3, 2.75, .12, .05), C.woodDark, 0, Y + 1.5, -2.1], ...[-2.08, 0, 2.08].map(x => [G.box(.13, 2.7, 1.3, .04), C.wood, x, 1.59, -1.45]), [G.box(4.5, .16, 1.55, .05), C.woodDark, 0, Y + 2.85, -1.42], [G.box(4.1, .12, 1.3, .03), C.wood, 0, Y + 1.62, -1.45],
      ...[-1.03, 1.03].flatMap(x => [[G.box(1.86, .98, .12, .05), C.wood, x, 2.34, -.84], [G.box(.5, .07, .12, .03), C.steel, x, 2.12, -.74]])]);
    ['name', 'item'].forEach((t, i) => { const s = k.sign(t, 1.3, .4, { bg: '#fff6df', size: .26 }); s.position.set(i ? 1.03 : -1.03, Y + 2.38, -.77); });
    const mkDrawer = q => { const s = k.sign('', 1.45, .46, { bg: '#fff6df', size: .34 }), cards = k.many(G.box(1.3, .5, .05, .015), 7), g = k.group(k.build([[G.box(1.8, .95, .12, .05), q === 'A' ? '#d8ab7a' : C.yellow, 0, .45, .62], [G.box(1.7, .08, 1.2, .02), C.woodDark, 0, .05, 0], ...[-.83, .83].map(x => [G.box(.07, .55, 1.2, .02), C.wood, x, .3, 0]), [G.box(.55, .08, .14, .03), C.steel, 0, .2, .72]]), s, cards.mesh); s.position.set(0, .58, .69); g.position.set(DX[q], DY - .3, DZ); return { g, s, fill(n) { for (let i = 0; i < 7; i++) i < n ? cards.set(i, 0, .4 + (i % 2) * .05, .42 - i * .13).color(i, i % 2 ? '#ffffff' : '#f4ead2') : cards.hide(i); } }; };
    const D = { A: mkDrawer('A'), B: mkDrawer('B') };
    const lid = k.build([[G.box(1.86, 1.42, .1, .04), C.wood, 1.03, Y + .86, -.84]]);
    const lA = k.explain([DX.A, Y + 1.5, .1], '“tel” drawer', 'where the old version writes and reads phone numbers.', { y: 0 });
    k.tap(D.A.g, () => k.note(big && step ? 'A new name was stuck over this drawer. The old version can\'t find “tel” anymore.' : '“tel” drawer: where the old version writes and reads phone numbers.')); k.tap(D.B.g, () => k.note('“phone” drawer: the new one. The old version doesn\'t know it, so adding it hurts nobody.'));
    const body = MX.map(x => ['#f3efe4', C.yellow].map(c => { const s = k.server({ h: 1.7, w: 1.15, color: c }); s.position.set(x, Y, .55); return s; }));
    const mL = MX.map((x, i) => k.explain([x, Y + 2.05, .55], 'Machine ' + (i + 1), () => about(i), { y: 0 })); body.forEach((b, i) => b.forEach(s => k.tap(s, () => k.note(`Machine ${i + 1}: ${about(i)}`))));
    const lane = MX.map(x => { const from = [x * .84, 1.1, .6], to = q => k.path([from, [DX[q], 1.25, .1]], { lift: .9 }); return { A: to('A'), P: to('A'), B: to('B'), miss: k.path([from, [x * .47, 1.3, 1], [x * .44, .24, 1.6]]) }; });
    const tiles = [1, 2, 3, 4].map(i => { const s = k.sign('', 2.25, .56, { size: .33 }); s.rotation.x = -1.1; s.position.set(-3.6 + (i - 1) * 2.4, Y + .24, 2.6); return s; });

    let big = true, step = 0; const ver = ['v59', 'v59'];
    const have = () => big ? (step ? 'P' : 'A') : ['A', 'AB', 'AB', 'AB', 'B'][step], fine = v => [...V[v].w + V[v].r].every(q => have().includes(q)), name = v => v === 'moi' ? 'v60' : v, all = f => Promise.all([0, 1].map(f));
    const about = i => { const v = ver[i], t = { v59: 'only knows the “tel” drawer.', v60: 'writes both drawers, still reads “tel”.', v61: 'writes both drawers, reads “phone”.', v62: 'only uses the “phone” drawer.', moi: 'looks for a drawer named “phone”.' }[v]; return `${name(v)}, ${t}`; };
    const paintM = () => { MX.forEach((_, i) => { const ok = fine(ver[i]), n = ver[i] === 'v59' ? 0 : 1; body[i].forEach((s, j) => { s.visible = j === n; s.scale.setScalar(1); k.state(s, ok ? null : 'hot'); }); mL[i].text(`Machine ${i + 1}: ${name(ver[i])}${ok ? '' : ' fails'}`).cls(ok ? '' : 'hot'); k.stat('m' + i, `${name(ver[i])} ${ok ? 'runs' : 'fails'}`, ok ? 'good' : 'bad'); }); };
    const target = s => big ? (s ? ['moi', 'moi'] : ['v59', 'v59']) : Array(2).fill(['v59', 'v59', 'v60', 'v61', 'v62'][s]);
    const furniture = () => { const h = have(); D.A.g.visible = h !== 'B'; D.A.g.scale.setScalar(1); D.A.g.position.set(DX.A, DY - .3, DZ); D.A.s.set(h === 'P' ? 'phone' : 'tel', h === 'P' ? C.yellow : '#fff6df'); D.A.fill(5); D.B.g.visible = !big && step > 0; D.B.g.position.set(DX.B, DY - .3, DZ); D.B.s.set('phone'); D.B.fill(step > 1 ? 5 : 0); lid.visible = !D.B.g.visible; lA.show(h === 'P').text('No “tel” drawer').cls('hot'); };
    const board = () => tiles.forEach((t, i) => { t.visible = !big || i === 0; const on = !big && i + 1 === step, done = !big && i + 1 < step; t.position.x = big ? 0 : -3.6 + i * 2.4; big ? t.set(step ? 'Drawer renamed' : 'One step: rename', step ? C.red : '#fffdf7', step ? '#ffffff' : C.navy) : t.set(STEP[i + 1], on ? C.yellow : done ? C.mint : '#fffdf7', done ? '#ffffff' : C.navy); });
    const canBack = () => k.stat('back', !step ? '–' : big || step === 4 ? 'No' : 'Yes', !step ? '' : big || step === 4 ? 'bad' : 'good');
    const show = () => { target(step).forEach((v, i) => { ver[i] = v; }); furniture(); board(); paintM(); canBack(); };
    // Vàng là ghi, xanh là đọc, đỏ là tìm không ra ngăn
    const trade = only => all(async i => { if (i !== (only ?? i)) return; const v = V[ver[i]], h = have(); if (!fine(ver[i])) { for (let n = 0; n < 2; n++) { await k.send(lane[i].miss, { color: C.red, speed: 5, size: .15 }); k.puff([MX[i] * .44, .4, 1.6], { n: 5, color: C.red, size: .06 }); } return; } await Promise.all([...v.w].filter(q => h.includes(q)).map(q => k.send(lane[i][q], { color: C.yellow, speed: 5, size: .16 }))); await k.send(lane[i][v.r], { color: C.sky, speed: 5, size: .16, rev: true }); });
    const swap = async (i, v) => { const o = body[i].find(s => s.visible); await k.move(o, { s: .05 }, 200, k.ease.in); ver[i] = v; paintM(); const n = body[i].find(s => s.visible); n.scale.setScalar(.05); await k.move(n, { s: 1 }, 300, k.ease.back); };
    const next = () => {
      if (big ? step : step === 4) { step = 0; k.run(async () => { show(); k.note('Reset. Press “Next step” to go again.'); }); return; }
      const from = step; step++;
      k.run(async () => {
        const to = step; step = from; show(); step = to; await k.wait(120);
        if (big) {
          k.note('Rename the “tel” drawer to “phone” and install v60.'); await k.shake(D.A.g, 300, .05); furniture(); board(); canBack(); await swap(1, 'moi'); k.note('Machine 2 is on v60 and works. Machine 1 is on v59 and can\'t find “tel”.', 'bad'); await trade(); await trade(0); await k.wait(400);
          await swap(0, 'moi'); await trade(); k.note('Once all are swapped it works. But what if v60 has a bug? Try “Step back”.'); return;
        }
        if (to === 1) { k.note('Add an empty “phone” drawer. The old version ignores it, so no harm.'); lid.visible = false; D.B.g.visible = true; D.B.s.set('phone'); D.B.fill(0); D.B.g.position.z = DZ - 1.2; await k.move(D.B.g, { z: DZ }, 600, k.ease.back); board(); canBack(); await trade(); k.note('v59 still runs as usual. You can go back, since the old drawer is untouched.', 'good'); return; }
        board(); canBack();
        if (to === 2) { k.note('v60 writes both drawers and still reads the old one. Swapping one machine at a time works.'); D.B.fill(0); await swap(0, 'v60'); await trade(); await swap(1, 'v60'); k.note('Copy the old slips into the new drawer.'); const cp = k.path([[DX.A, 1.3, .1], [DX.B, 1.3, .1]], { lift: 1 }); for (let i = 1; i <= 5; i++) { await k.send(cp, { color: C.white, speed: 9, size: .15 }); D.B.fill(i); } k.note('Both drawers now match. Going back to v59 still works, because “tel” is always complete.', 'good'); return; }
        if (to === 3) { k.note('v61 starts reading “phone” but still writes both.'); await swap(0, 'v61'); await swap(1, 'v61'); await trade(); k.note('Reading the new drawer works. The old one is still written, so going back to v60 loses nothing.', 'good'); return; }
        k.note('Weeks later, no going back needed. v62 stops using the old drawer, then it goes.'); await swap(0, 'v62'); await swap(1, 'v62'); lA.show(true).text('Unused').cls('off'); await k.wait(400); await k.hop(D.A.g, { y: .2, z: 3.4 }, .9, 700); await k.move(D.A.g, { s: .01 }, 250, k.ease.in); furniture(); await trade();
        k.note('Done. Only the delete is hard to undo, which is why it comes last.', 'good');
      });
    };
    const undo = () => {
      if (!step) return k.note('Nothing has changed yet, so nothing to undo. Press “Next step” first.');
      if (big) { k.run(async () => { show(); k.note('v60 has another bug. Putting v59 back…'); await all(i => swap(i, 'v59')); await trade(); k.note('Code goes back, the drawer name doesn\'t. The old version can\'t find “tel”, so both fail.', 'bad'); }); return; }
      if (step === 4) { k.run(async () => { show(); k.note('The “tel” drawer is gone, so v61 can\'t return. Delete only when you\'re sure.', 'bad'); }); return; }
      const was = step; step--; k.run(async () => { const v = target(step); if (ver[0] !== v[0]) await all(i => swap(i, v[i])); show(); await trade(); k.note(`Back from step ${was} to ${step ? 'step ' + step : 'the start'}: both machines still run, no slip lost.`, 'good'); });
    };
    show();

    return {
      fit: { center: [0, 1.2, .2], box: [10, 3, 5.4], az: 0, pol: 1.02, tall: { box: [9.7, 2.9, 5.6], az: 0, pol: .86 } },
      stats: [['m0', 'Machine 1'], ['m1', 'Machine 2'], ['back', 'Can undo?']],
      controls: [
        { type: 'seg', id: 'mode', label: 'How to change', options: [['big', 'One-shot rename'], ['step', 'Add first, delete later']], value: 'big' },
        { type: 'btn', id: 'next', label: 'Next step', main: true },
        { type: 'btn', id: 'undo', label: 'Step back' },
      ],
      hello: 'The “tel” drawer must become “phone”. Press “Next step” and watch the old-version machine.',
      on(id, v) { if (id === 'mode') { big = v === 'big'; step = 0; k.run(async () => show()); k.note(big ? 'Stick the new name over the old one, done in one go.' : 'Four small steps, and both machines keep running after each.'); } if (id === 'next') next(); if (id === 'undo') undo(); },
    };
  },
};
