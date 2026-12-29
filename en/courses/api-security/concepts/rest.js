export default {
  real: 'A row of counter doors',
  map: [['Doors named after things', 'Resource: /lockers, /rentals'], ['A number for each item behind a door', 'ID in the URL: /rentals/12'], ['Four buttons: view, add, edit, remove', 'GET, POST, PATCH, DELETE'], ['Every door works the same way', 'Uniform interface']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The counter has a Lockers door and an Orders door. Each has four buttons: view, add, edit, remove. Learn one door and you know them all, with no odd names to remember.',
  kid: ['Why not name doors after jobs? Wouldn\'t that be easier?',
    ['Jobs are many, and people name them their own way. Things are few, with one name each.', '“An Orders door must have orders!”'],
    ['Because under REST a URL must be a resource, a noun, and the verb is the HTTP method.', '“Rest like a nap?” Correct, but Na won\'t get it. Talk about door names and the four buttons.'],
    ['Because job names are too long to fit on the little sign that hangs above each door.', '“So a bigger sign fixes it?” No. Even short names differ from person to person, so you\'d still have to ask.']],
  gaps: [
    ['What if there\'s a new kind of thing later?', 'Add just one door with the same four buttons. Anyone who\'s used another door can use it right away.', 'Pick “Named by thing”, then press “Add new thing type”.'],
    ['What about a job that isn\'t view, add, edit or remove?', 'Turn the job into a thing. “Open locker” adds an opening to locker 12\'s records.'],
    ['Can pressing View break anything?', 'No. Viewing just views. Press it a hundred times and nothing changes, so pressing twice is fine.'],
  ],
  when: ['An API that many teams or partners call', 'Data that is clearly things: lockers, orders, customers', 'You want standard HTTP caching, retries and log reading'],
  cost: ['One screen may need to call 3 or 4 addresses', 'Jobs beyond view, add, edit, remove take more thought', 'You get the whole item, even if the app only needs its name'],
  numbers: [['Names to learn, 10 kinds of thing', '14, not 40'], ['Nesting levels in a URL', 'best ≤ 2'], ['Methods that change data', '4']],
  say: 'I name URLs with nouns and let methods do the actions: GET only reads, PUT and DELETE can be repeated safely, POST can\'t. So newcomers can guess the API, and caching and retries work properly. A job like opening a locker becomes a sub-resource: POST /lockers/12/openings. The cost: often several calls, or more data than needed.',
  deep: [
    ['How is PUT different from PATCH?', 'PUT replaces the whole item with what you send, and repeating it gives the same result. PATCH changes only what\'s sent and isn\'t idempotent by default, like “add 1 more day”. A common bug: an old app does a PUT without a newly added field, and wipes that field.'],
    ['“Open locker” isn\'t add, edit or remove. How do you design it?', 'Treat each opening as a resource: POST /lockers/12/openings, returning 201 with an opening ID. You get a history, can look up results, and can block duplicates with an Idempotency-Key. PATCHing the status to “open” works too, but it\'s hard to record who opened it and handle a stuck door.'],
    ['Is an API without HATEOAS still REST?', 'By Fielding\'s definition, no: responses must include links so the client can find its way. In practice most APIs stop at resources plus methods, and that\'s enough. Say so plainly, and add links only where they help, like pagination.'],
  ],
  quiz: [
    { q: 'A team makes GET /deleteOrder?id=12 because it\'s easy to call. What\'s likely to happen?', a: ['The server rejects it since GET can\'t take parameters', 'A browser or bot tries the link and the order is gone', 'The order is deleted more slowly than with DELETE'], ok: 1, why: 'Everyone treats GET as read-only, so browsers preload it, link scanners and proxies call it freely. GET with parameters is perfectly valid, and the speed is the same.' },
    { q: 'A partner needs the rentals of locker 12. Which address is easiest for a newcomer to guess?', a: ['GET /lockers/12/rentals', 'POST /getRentalsOfLocker', 'GET /rentalList2/locker12'], ok: 0, why: 'Read it left to right: lockers, number 12, its rentals. POST can barely be cached and nobody dares resend it, and “rentalList2” means digging through docs.' },
    { q: 'An app changes a customer\'s phone number with PUT but sends only that field. Under the standard, what happens?', a: ['Only the phone number changes, the rest stay', 'The server must return 409 for the missing fields', 'The fields not sent may be erased'], ok: 2, why: 'PUT means replace the whole item with what you sent. To change one field, use PATCH. If a required field is missing, the server may refuse, usually with 400 or 422, but no rule requires 409.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, CW = 1.76, ZW = -.5, UP = 2.02;
    k.platform(11.5, 4.3, '#e6dcc8', Y).position.z = .55;
    const wall = k.build([[G.box(10.9, 4.05, .3, .05), '#f1e7d2', 0, 2.02, 0], [G.box(11.2, .2, .5, .05), C.mint, 0, 4.1, .06], [G.box(10.9, .14, .36, .03), C.woodDark, 0, .07, .02]]); wall.position.set(0, Y, ZW - .15);
    k.tree(1).position.set(-5.35, Y, 1.75); k.tree(.8).position.set(5.3, Y, 1.9);
    // Kiểu cũ: mỗi việc một cửa, tên ai nghĩ gì đặt nấy
    const NAMES = ['getLockerNew2', 'handleOrder', 'editLocker', 'makeNew', 'openLockerNow', 'viewOrder_v2', 'update2', 'oldLocker', 'pass1', 'buyPass2', 'extend_x', 'dropPass'], DULL = ['#cdbba2', '#b7c1c4', '#c6b7c2', '#bcc7b2', '#c9c1a6'];
    const cell = i => { const c = i < 8 ? i % 4 : 4 + i % 2, r = i < 8 ? i / 4 | 0 : (i - 8) / 2 | 0; return [(c - 2.5) * CW, Y + r * UP]; };
    const doors = k.many([[G.box(1.15, 1.08, .08, .04), '#ffffff', 0, 0, 0], [G.sph(.05, 8), '#4a4a46', -.42, 0, .06]], 12);
    const tags = NAMES.map((t, i) => { const [x, y] = cell(i), s = k.sign(t, 1.62, .42, { bg: '#fffaf0', fg: C.navy, size: .285 }); s.position.set(x, y + 1.34, ZW + .04); s.rotation.z = Math.sin(i * 7) * .055; return s; });
    const loft = k.build([[G.box(10.9, .08, .56, .03), C.wood, 0, UP - .05, .27], ...[-5.38, -1.76, 1.76].map(x => [G.box(.09, UP - .1, .09, .02), C.woodDark, x, UP / 2 - .05, .48]), [G.box(.07, 2.2, .07, .02), C.woodDark, 5.06, 1, .84, { rx: -.24 }], [G.box(.07, 2.2, .07, .02), C.woodDark, 5.48, 1, .84, { rx: -.24 }], ...[.3, .7, 1.1, 1.5].map(y => [G.box(.42, .06, .07, .02), C.woodDark, 5.27, y, 1.08 - y * .245])]); loft.position.set(0, Y, ZW);
    const hole = k.build([[G.box(1.15, 1.08, .04, .02), C.dark, 0, 0, 0]]), what = k.sign('', 1.08, .96, { bg: 'none', fg: '#ffffff', size: .32 }); hole.add(what); what.position.z = .03;
    const leaf = k.mesh(G.box(1.15, 1.08, .08, .04), C.red), hinge = k.group(leaf); leaf.position.x = -.575;
    // Kiểu mới: mỗi loại đồ một cửa, cửa nào cũng bốn nút
    const BT = [['View', C.sky], ['Add', C.mint], ['Edit', C.yellow], ['Remove', C.pink]];
    const gates = [['Lockers\n/lockers', '#5f8aa8'], ['Rentals\n/rentals', '#4f8c76'], ['Passes\n/passes', '#9a7096']].map(([t, c], g) => {
      const b = k.build([[G.box(3.32, 3.62, .14, .08), c, 0, 1.84, 0], [G.box(3, 2.1, .06, .05), '#fbf6ea', 0, 1.2, .07], ...BT.map((_, i) => [G.box(1.36, .84, .1, .08), '#d8d2c2', (i % 2 ? .72 : -.72), i < 2 ? 1.72 : .74, .1])]), h = k.sign(t, 2.9, 1.1, { bg: 'none', fg: '#ffffff', size: .42 });
      b.add(h); h.position.set(0, 2.98, .09); b.position.set((g - 1) * CW * 2, Y, ZW + .06);
      b.userData.bt = BT.map(([n, bc], i) => { const s = k.sign(n, 1.28, .76, { bg: bc, fg: C.navy, size: .36 }); b.add(s); s.position.set(i % 2 ? .72 : -.72, i < 2 ? 1.72 : .74, .165); return s; }); return b;
    });
    // Bình, người mới, cầm tờ việc cần làm
    const me = k.person(C.orange, { hat: 'cap', hatColor: C.navy }), task = k.sign('Edit order 12', 1.46, .44, { bg: C.yellow, fg: C.navy }); me.add(task); task.position.set(0, .4, .34);
    const done = k.sign('Order 12\nupdated', 1.5, .84, { bg: C.mint, fg: '#ffffff' });

    let mode = 'free', added = false, miss = 0;
    k.explain(wall, 'Little Lockers counter (API)', () => mode === 'free' ? 'for any job, you must know the exact door name.' : 'know the name of the thing and you find the door.', { y: 4.25 });
    const ml = k.explain(me, 'Binh', 'a newcomer who needs to edit rental order 12. Nobody has shown the doors yet.', { x: 1.3, y: .45, z: .3 });
    const ll = k.explain(loft, 'One door per job', 'whoever builds a door names it, so you can\'t guess what\'s behind it.', { x: 2 * CW, y: 2.6, z: .1 });
    gates.forEach((g, i) => { const l = k.explain(g, ['Lockers door', 'Rentals door', 'Passes door'][i], 'named after things, with four buttons for GET, POST, PATCH, DELETE.', { y: 1.23, z: .2 }); g.userData.lb = l; g.userData.s0 = 1; });
    k.tap(doors.mesh, () => k.note('Made-up door names: after reading one you still have to open it to know what it does.'));
    const stats = () => { k.stat('miss', miss, miss ? 'bad' : ''); if (mode === 'free') k.stat('mem', (added ? 12 : 8) + ' door names', 'bad'); else k.stat('mem', (added ? 3 : 2) + ' doors, 4 buttons', 'good'); };
    const door = (i, s = 1) => { const [x, y] = cell(i); doors.set(i, x, y + .56, ZW + .04, s); tags[i].scale.setScalar(Math.max(s, 1e-4)); };
    const reset = () => {
      miss = 0; const free = mode === 'free'; loft.visible = doors.mesh.visible = free; hole.visible = hinge.visible = done.visible = false; ll.show(free && !added); ml.show(true);
      tags.forEach((t, i) => { t.visible = free && (i < 8 || added); door(i, i < 8 || added ? 1 : 0); doors.color(i, DULL[i % 5]); });
      gates.forEach((g, i) => { g.visible = !free && (i < 2 || added); g.scale.setScalar(1); g.userData.lb.show(false); g.userData.bt.forEach((s, j) => s.set(BT[j][0], BT[j][1])); });
      me.position.set(-4.3, Y, 1.75); me.rotation.y = .3; stats();
    };
    const open = async (i, text, ok) => {
      const [x, y] = cell(i), up = y > 1; me.rotation.y = 0; hole.visible = hinge.visible = false;
      await k.hop(me, { x: x - .88, y, z: up ? ZW + .32 : ZW + .8 }, up && me.position.y < 1 ? .9 : .5, 620);
      doors.hide(i); hole.position.set(x, y + .56, ZW + .03); hinge.position.set(x + .575, y + .56, ZW + .05); hinge.rotation.y = 0; leaf.material.color.set(ok ? C.mint : C.red); what.set(text); hole.visible = hinge.visible = true;
      await k.move(hinge, { ry: 1.95 }, 380); if (!ok) { miss++; stats(); k.puff([x + .2, y + .1, ZW + .6], { color: C.red, n: 8, up: .7 }); }
    };
    const shut = i => { door(i); doors.color(i, C.red); };
    const find = () => k.run(async () => {
      reset(); ml.show(false);
      if (mode === 'free') {
        k.note('Binh needs to edit order 12. Going by the names, which door is it?'); await k.wait(700);
        for (const [i, text, say] of [[1, 'order\ndeleted!', '“handleOrder” turns out to delete orders. That was nearly a lost order.'], [2, 'locker\nedited', '“editLocker” edits a locker, not an order.'], [4, 'order\nadded', '“openLockerNow” creates a new order instead.']]) { await open(i, text); k.note(say, 'bad'); await k.wait(950); shut(i); }
        await open(6, 'order\nedited', true); k.puff([cell(6)[0], cell(6)[1] + 1.7, ZW + .3], { color: C.mint, n: 12 }); k.note('The fourth door is right: “update2”. Next time you must remember it or ask.', 'bad'); return;
      }
      k.note('Edit order 12: find the Rentals door and press Edit.'); const g = gates[1], b = g.userData.bt[2]; me.rotation.y = 1.4;
      await k.move(me, { x: -.7, z: 1.25 }, 1200); me.rotation.y = Math.PI - .5; await k.wait(200);
      await k.tween(320, t => b.position.z = .165 - Math.sin(t * Math.PI) * .07, k.ease.lin); b.set('PATCH', C.navy, '#ffffff'); k.puff([-.72, Y + .8, ZW + .5], { color: C.yellow, n: 10 }); await k.wait(350);
      me.rotation.y = .3; done.visible = true; done.position.set(.9, Y + 1.2, ZW + .4); done.scale.setScalar(.3); k.move(done, { s: 1 }, 400, k.ease.back); await k.hop(done, { x: 1.1, y: Y + .5, z: 1.5 }, .6, 700);
      k.note('Right on the first try: PATCH /rentals/12. No need to ask anyone.', 'good');
    });
    const grow = () => k.run(async () => {
      added = false; reset(); ml.show(false); ll.show(false); added = true; stats();
      if (mode === 'free') { k.note('The company adds monthly passes: four more doors, four new names.', 'bad'); await Promise.all([8, 9, 10, 11].map((i, n) => k.tween(480, t => { tags[i].visible = true; door(i, Math.max(t, .01)); }, k.ease.back, n * 330))); k.note('Each new thing adds four names. 10 things means 40 names to remember.', 'bad'); return; }
      k.note('The company adds monthly passes: one new door, same four buttons.'); const g = gates[2]; g.visible = true; g.scale.setScalar(.01); await k.move(g, { s: 1 }, 700, k.ease.back); k.puff([3.5, Y + 3.2, 0], { color: C.mint, n: 14 }); await k.wait(700);
      k.note('Anyone who\'s used the Rentals door can use the Passes door right away.', 'good');
    });
    const setMode = m => { mode = m; added = false; k.run(async () => { reset(); if (m === 'noun') await Promise.all([0, 1].map(i => { gates[i].scale.setScalar(.6); return k.move(gates[i], { s: 1 }, 520, k.ease.back, i * 120); })); }); };
    reset();

    return {
      fit: { center: [0, 2.02, .3], box: [11, 4.2, 3.6], az: .08, pol: 1.17, tall: { box: [11.1, 4, 3], az: .04, pol: 1.14 } },
      stats: [['miss', 'Wrong doors'], ['mem', 'To remember']],
      controls: [
        { type: 'seg', id: 'mode', options: [['free', 'Made-up names'], ['noun', 'Named by thing']], value: 'free' },
        { type: 'btn', id: 'find', label: 'Find the edit door', main: true },
        { type: 'btn', id: 'grow', label: 'Add new thing type' },
      ],
      hello: 'Binh is new and doesn\'t know the doors. Press “Find the edit door” and count the tries.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'free' ? 'One door per job, each name made up by whoever built it.' : 'One door per thing, each with four buttons. Try the search again.'); } if (id === 'find') find(); if (id === 'grow') grow(); },
      tick(dt, t) { me.children[0].position.y = Math.abs(Math.sin(t * 2.4)) * .03; },
    };
  },
};
