export default {
  real: 'The lock and customers\' keys',
  map: [['Keys in thousands of pockets', 'Old apps, partners\' code'], ['Change the lock, old keys fail', 'Breaking change: edit or remove'], ['Cut a new keyhole beside the old', 'Only add: optional fields, new paths'], ['v1 door: closing date, head count', 'Deprecation + Sunset, track v1 calls']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'I put in a new lock. Now the keys in everyone\'s pockets don\'t fit, and they\'re all stuck outside. I should have left the old lock, fitted a new one beside it, and removed it only once everyone had a new key.',
  kid: ['Why not just tell everyone to swap keys today?',
    ['The keys are in people\'s pockets and everyone\'s free at different times. I can only remind them.', '“Right, my mom forgets things too!”'],
    ['Because old clients haven\'t updated, a breaking change breaks the versions still running.', '“Break what?” Correct, but all big names. Talk about the keys in Mom\'s pocket.'],
    ['Because I haven\'t made enough new keys yet, so I must wait for the maker before handing them out.', '“So with enough keys you can swap now?” The keys are all ready. The holdup is people not picking them up.']],
  gaps: [
    ['Does adding a new keyhole do anything to old keys?', 'No. The old keyhole is just as before, and old keys go in like any day.', 'Pick “Add keyhole”, then press “Release”.'],
    ['So when can you remove the old lock?', 'Once you\'ve announced the date well ahead, and the count shows no one uses the old key.', 'Pick “Open v2 door”, drag “Keys swapped” to the max, then press “Drop old lock”.'],
    ['What if someone never swaps?', 'The count shows who, so call them directly. Close only on the day, and the old door must point to the new one.'],
  ],
  when: ['Apps live on customers\' phones, so you can\'t force an update right away', 'Partners like Speedy have coded against your API', 'You need to rename, retype, redefine or remove a field'],
  cost: ['Running two versions: test twice, patch security twice', 'Without counting calls you never dare turn off the old one', 'Only ever adding mixes old and new fields and bloats the API'],
  numbers: [['Common notice before shutdown (GitHub: from 24 months)', '6 to 12 months'], ['Versions to run at once (suggested)', '2'], ['Two warning headers', 'Deprecation, Sunset']],
  say: 'By default I only add: new fields, new paths, and I tell callers to ignore unknown fields, so no new version is needed. If I must change meaning or remove, I run v2 next to v1, add Deprecation and Sunset headers, count by API key who\'s still on v1, then shut it off. The cost is running two versions for a while.',
  deep: [
    ['Put the version in the path, a header or a date?', 'A /v1 path is easy to see, try and route at the gateway, good for public APIs. A header keeps the URL but is harder to try, and caches must Vary on it. Dates like Stripe pin each customer to a version, with a chain of translation layers in code, worth it for small, frequent changes.'],
    ['If you only add, can anything still break?', 'Yes. A required field added to requests breaks at once. A new status value in responses breaks apps that didn\'t expect unknown ones, and some libraries fail on unknown fields. So say it in the docs up front: ignore what you don\'t know.'],
    ['How do you dare turn off v1?', 'Track v1 calls by key and app version, and message those still on it. Near the date, switch it off for a few minutes on an announced schedule, so anyone missed shows up. When off for good, return 410 with the way to the new version, not a vague error.'],
  ],
  quiz: [
    { q: 'Speedy calls the rental API fine. Which change breaks them right away?', a: ['The response gains a “locker_color” field', 'A new path for viewing prices is added', 'The rental request now requires “email”'], ok: 2, why: 'Their code doesn\'t send “email”, so every request bounces. Most callers ignore extra response fields, and they haven\'t touched the new path.' },
    { q: 'v1 shuts off next week. The data: 2% of calls are still v1, nearly all from Speedy. What now?', a: ['Call Speedy and set a date they\'ll have moved', 'Shut off on time, since 2% hardly matters', 'Keep v1 forever so you never bother anyone'], ok: 0, why: 'That 2% could be all of their deliveries, so look by customer, not percentage. Keeping it forever means patching two versions with no end date.' },
    { q: 'The “price: 5” field now needs both amount and currency. Gentlest way?', a: ['Change the type of “price” and note it in the changelog', 'Add a “new_price” field and leave “price” as is', 'Open v2 of the whole API just for “price”'], ok: 1, why: 'With an added field, old apps read “price” as before. Changing the type breaks them, note or not. A v2 for one field makes the whole town move house, far too costly.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, slab = (w, h, d) => new THREE.BoxGeometry(w, h, d), Y = .14, N = 10, WZ = -1.25, DX = [1.2, 4.55], LX = [-.2, 3.2], LY = Y + 1.36;
    k.platform(11.6, 5.2, '#e8e0d0', Y);
    // Mặt tiền nhà tủ: hai khung cửa, bên trong là dãy tủ
    k.build(() => {
      const w = (a, b, y0, y1) => [G.box(b - a, y1 - y0, .3, .04), C.white, (a + b) / 2, Y + (y0 + y1) / 2, WZ], p = [w(-1, .6, 0, 2.7), w(1.8, 3.95, 0, 2.7), w(5.15, 5.6, 0, 2.7), w(.5, 1.9, 1.95, 2.7), w(3.85, 5.25, 1.95, 2.7),
        [G.box(6.85, .16, .62, .05), C.mint, 2.3, Y + 2.76, WZ + .1], [G.box(6.3, 2.2, .1, .03), C.dark, 2.42, Y + 1.1, WZ - 1.1], [G.box(6.6, .14, .06, .02), C.steel, 2.3, Y + .08, WZ + .16]];
      for (const x of DX) for (let i = 0; i < 6; i++) p.push([G.box(.36, .52, .06, .03), C.sky, x + (i % 3 - 1) * .4, Y + .45 + (i / 3 | 0) * .6, WZ - 1.02]);
      return p;
    });
    const name = k.sign('LITTLE LOCKERS', 1.7, .42, { bg: C.mint, fg: '#fff' }); name.position.set(2.3, Y + 3.02, WZ + .2);
    const leaf = [C.yellow, C.blue].map((c, i) => { const g = k.build([[G.box(1.16, 1.9, .1, .04), c, 0, .97, 0], [G.box(.9, .7, .03, .03), C.white, 0, 1.4, .05], [G.sph(.06, 10), C.dark, .42, .8, .08]]); g.position.set(DX[i], Y, WZ - .04); return g; });
    const plug = k.build([[G.box(1.24, 1.98, .12, .04), C.white, 0, .98, 0], [G.box(.86, 1.2, .04, .03), C.paper, 0, 1.05, .07]]), poster = k.sign('Storage\n24/7', .8, .6, { bg: 'none' }); plug.add(poster); poster.position.set(0, 1.1, .1); plug.position.set(DX[1], Y, WZ + .1);
    const tag = [k.sign('', 2.3, .46), k.sign('v2', 1.2, .46, { bg: C.blue, fg: '#fff' })]; tag.forEach((s, i) => s.position.set(i ? DX[1] : .55, Y + 2.36, WZ + .17));
    // Tấm ổ khóa và hai kiểu lỗ
    const plate = LX.map(x => { const g = k.build([[G.box(1.12, 1.62, .12, .1), C.steel, 0, 0, 0], ...[[-.46, .71], [.46, .71], [-.46, -.71], [.46, -.71]].map(([a, b]) => [G.sph(.04, 8), C.white, a, b, .06])], 'c4plate'); g.position.set(x, LY, WZ + .2); return g; });
    const hole = [k.build([[G.torus(.27, .07), C.yellow, 0, 0, 0], [G.cyl(.24, .24, .03, 24), '#1d2624', 0, 0, 0, { rx: Math.PI / 2 }]]), k.build([[G.box(.66, .66, .06, .05), C.blue, 0, 0, 0], [G.box(.46, .46, .03, .02), '#1d2624', 0, 0, .03]])];
    const put = (o, x, y) => { o.position.set(x, y, WZ + .28); o.visible = true; };
    // Mười khách, mỗi người giơ một chiếc chìa
    const ppl = k.crowd(N, [C.pink, C.mint, C.sky, C.orange, C.white, C.purple]), teeth = c => [[G.cyl(.045, .045, .42, 10), c, 0, -.3, 0], [slab(.15, .07, .06), c, .09, -.4, 0], [slab(.11, .07, .06), c, .07, -.27, 0]];
    const keys = [k.many(() => [[G.torus(.17, .055), C.yellow, 0, .06, 0], ...teeth(C.yellow)], N, { name: 'c4key1' }), k.many(() => [[slab(.4, .1, .1), C.blue, 0, .21, 0], [slab(.4, .1, .1), C.blue, 0, -.09, 0], [slab(.1, .4, .1), C.blue, -.15, .06, 0], [slab(.1, .4, .1), C.blue, .15, .06, 0], ...teeth(C.blue)], N, { name: 'c4key2' })];
    const RANK = [6, 1, 8, 3, 0, 7, 4, 9, 2, 5], home = i => [-1.55 - (i >> 1) * .82 - (i & 1) * .4, i & 1 ? 1.75 : .55], P = Array.from({ length: N }, () => ({ x: 0, z: 0, ry: 0, s: 1, kx: 0, ky: 0, kz: 0, walk: 0 }));

    let mode = 'swap', upd = 3, inn = 0, out = 0, v1 = 0, oldOk = true, newOk = false, open = [0, 0];
    const isNew = i => RANK[i] < upd, base = [C.pink, C.mint, C.sky, C.orange, C.white, C.purple];
    const dl = k.explain(leaf[0], 'The entrance', () => mode === 'v2' ? 'old version, with a closing date posted and a count of who still uses it.' : 'if the key fits, the door opens. If not, you\'re left outside.', { y: 3.4 }), d2 = k.explain(leaf[1], 'v2 door', 'new version, takes only square keys. Runs alongside v1.', { y: 3.4 });
    const pl = k.explain(plate[0], 'The lock', () => oldOk && newOk && mode === 'add' ? 'two keyholes side by side, so round or square keys both work.' : oldOk ? 'a round keyhole, a promise to every key already handed out.' : 'the round keyhole is gone and old keys are now junk.', { y: -1.55, z: .35 });
    const cl = k.explain([-3.3, Y + 1.95, .6], 'Key holders', 'the app installed on their phones. You can remind them, not swap it for them.', { y: 0 });
    const stats = () => { k.stat('in', `${inn}/${N}`, inn === N ? 'good' : ''); k.stat('out', out, out ? 'bad' : ''); k.stat('old', N - upd); dl.text(mode === 'v2' && newOk ? `v1 door: ${v1} calls` : 'The entrance'); };
    const show = i => { const p = P[i], n = isNew(i); ppl.set(i, p.x, p.z, p.ry, p.s, Y + p.walk); keys[n ? 1 : 0].set(i, p.kx, p.ky + p.walk, p.kz, p.s, 0); keys[n ? 0 : 1].hide(i); };
    const carry = p => { p.kx = p.x + .02; p.ky = Y + 1.62; p.kz = p.z; };
    const line = () => { inn = out = v1 = 0; open = [0, 0]; for (let i = 0; i < N; i++) { const p = P[i], h = home(i); p.x = h[0]; p.z = h[1]; p.ry = 1; p.s = 1; p.walk = 0; carry(p); ppl.color(i, base[i % 6]); show(i); } stats(); };
    const locks = () => {
      hole[0].visible = hole[1].visible = false; const two = mode === 'add' && newOk;
      if (oldOk) put(hole[0], LX[0], two ? LY + .36 : LY);
      if (newOk) put(hole[1], mode === 'v2' ? LX[1] : LX[0], two ? LY - .36 : LY);
      const v = mode === 'v2'; tag.forEach(t => { t.visible = v && newOk; }); plate[1].visible = v && newOk; leaf[1].visible = v && newOk; plug.visible = !(v && newOk); plug.position.y = Y; d2.show(v && newOk);
      if (v) tag[0].set(oldOk ? 'v1: ends Jun 30' : 'Closed, go v2', oldOk ? C.yellow : C.red, oldOk ? C.navy : '#fff');
      pl.text(two && oldOk ? 'Two-hole lock' : 'The lock');
    };
    const go = (i, x, z, ms, e = k.ease.lin) => { const p = P[i]; let a; return k.tween(ms, t => { a ||= [p.x, p.z, Math.atan2(x - p.x, z - p.z)]; p.ry = a[2]; p.x = a[0] + (x - a[0]) * t; p.z = a[1] + (z - a[1]) * t; p.walk = Math.abs(Math.sin(t * ms * .012)) * .07; carry(p); show(i); }, e); };
    const visit = async i => {
      const p = P[i], n = isNew(i), d = mode === 'v2' && n && newOk ? 1 : 0, ok = n ? newOk : oldOk, hx = LX[d], hy = hole[n ? 1 : 0].visible ? hole[n ? 1 : 0].position.y : LY;
      await go(i, hx, -.35, d ? 1150 : 850); p.ry = Math.PI; const f = [p.kx, p.ky, p.kz];
      const stab = t => { p.kx = f[0] + (hx - f[0]) * t; p.ky = f[1] + (hy - f[1]) * t; p.kz = f[2] + (WZ + .42 - f[2]) * t; show(i); };
      await k.tween(200, stab);
      if (ok) { open[d] = .9; if (!d && mode === 'v2') v1++; stats(); k.puff([hx, hy, WZ + .4], { color: C.mint, n: 5, size: .07 }); carry(p); await go(i, DX[d], -.75, 300); open[d] = .7; await go(i, DX[d], WZ - .7, 300); p.s = 0; show(i); inn++; stats(); return; }
      out++; ppl.color(i, C.red); stats(); k.puff([hx, hy, WZ + .4], { color: C.red, n: 7, size: .07 }); await k.tween(260, t => { stab(1); p.kx = hx + Math.sin(t * 30) * .07; show(i); }); const h = home(i); await go(i, h[0], h[1], 800); p.ry = 1; p.walk = 0; show(i);
    };
    const crowd = async () => { const all = []; for (let i = 0; i < N; i++) { all.push(visit(i)); await k.wait(400); } await Promise.all(all); };
    const before = () => { oldOk = true; newOk = false; locks(); line(); cl.show(true); };
    const done = () => {
      const o = N - upd;
      if (!out) return k.note(!oldOk ? 'Nobody holds an old key. Now removing the old lock is painless.' : mode === 'add' ? 'The old keyhole stays, a new one is added beside it. Nobody\'s left out.' : mode === 'v2' ? `Everyone gets in. ${o} still use the v1 door, so you can't close it yet.` : 'Everyone already has a new key, so the lock change goes smoothly.', 'good');
      k.note(mode === 'swap' ? `${out} people with round keys are locked out. They did nothing wrong.` : `${o} people still use round keys, yet the old lock is gone. Count before removing.`, 'bad');
    };
    const release = () => k.run(async () => {
      before(); cl.show(false); k.note(mode === 'swap' ? 'Release: out with the round lock, in with the square.' : mode === 'add' ? 'Release: cut an extra square keyhole, leave the round one.' : 'Release: open a v2 door alongside, post a closing date on v1.');
      if (mode === 'v2') await k.move(plug, { y: Y - 2.05 }, 500, k.ease.in);
      newOk = true; oldOk = mode !== 'swap'; locks(); const h = hole[1]; k.pop(h); if (mode === 'v2') tag.forEach(t => k.pop(t)); k.puff(h.position, { color: [C.sky, C.white], n: 12 });
      await k.wait(600); if (mode === 'swap') k.note('Customers come to open lockers as usual.'); await crowd(); done();
    });
    const retire = () => k.run(async () => {
      newOk = true; oldOk = mode !== 'swap'; locks(); line(); cl.show(false); k.note(mode === 'swap' ? 'This way drops the old lock from the start, telling nobody.' : mode === 'add' ? 'Plugging the round keyhole to tidy up.' : 'The date arrives, so the v1 door closes.');
      await k.wait(700); oldOk = false; k.puff([LX[0], LY, WZ + .4], { color: [C.yellow, C.white], n: 14 }); locks(); await k.wait(400); await crowd(); done();
    });
    before();

    return {
      fit: { center: [-.05, 1.6, .1], box: [11.2, 3.5, 4], az: .08, pol: 1.12, tall: { box: [11.1, 3.7, 3.4], az: .05, pol: 1.06 } },
      stats: [['in', 'Got in'], ['out', 'Locked out'], ['old', 'Old keys']],
      controls: [
        { type: 'seg', id: 'mode', label: 'How to change', options: [['swap', 'Swap lock'], ['add', 'Add keyhole'], ['v2', 'Open v2 door']], value: 'swap' },
        { type: 'btn', id: 'go', label: 'Release', main: true },
        { type: 'btn', id: 'end', label: 'Drop old lock' },
        { type: 'range', id: 'upd', label: 'Keys swapped', min: 0, max: N, value: 3, format: v => `${v}/${N}` },
      ],
      hello: 'Ten customers, each with a key. Press “Release” to see who gets in.',
      on(id, v) {
        if (id === 'mode') { mode = v; k.run(async () => before()); k.note(v === 'swap' ? 'Swap the whole lock. Try a release.' : v === 'add' ? 'Leave the round keyhole, just add a square one. Release again.' : 'For a big change, open a whole v2 door while v1 keeps running.'); }
        if (id === 'go') release(); if (id === 'end') retire();
        if (id === 'upd') { upd = v; k.run(async () => before()); k.note(v === N ? 'Everyone has a square key. Now try “Drop old lock”.' : `${v} have updated the app, ${N - v} haven't.`); }
      },
      tick(dt) {
        for (let d = 0; d < 2; d++) { open[d] = Math.max(0, open[d] - dt); const x = DX[d] - (open[d] > 0 ? 1.12 : 0), g = leaf[d]; if (Math.abs(g.position.x - x) > .002) g.position.x += (x - g.position.x) * Math.min(1, dt * 11); }
      },
    };
  },
};
