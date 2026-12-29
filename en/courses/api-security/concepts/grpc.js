export default {
  real: 'Two factories side by side',
  map: [['A mold both sides keep', '.proto file'], ['A tray with numbered slots', 'Protocol Buffers, field numbers'], ['A multi-lane air tube', 'HTTP/2: many streams, one connection'], ['A word label on every item', 'Field names in JSON']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Two factories next door send things all day. Word labels on every item take too long. So both keep the same mold: slot 1 is the locker number, slot 2 the hours. Put it in the right slot and the other side gets it.',
  kid: ['Without labels, how do they know which is which?',
    ['Just look at the slot. Both keep the same mold, and slot 1 is always the locker number.', '“Like the lunch tray at school!”'],
    ['Because both services share a proto file, so they decode by field number.', '“What\'s decode?” Correct, but Na only needs to hear about the tray and slot numbers.'],
    ['The other side opens it and guesses: whatever looks like a locker number is the locker number.', '“What if the guess is wrong?” A 3 is just a 3 anywhere. You go by slot number, never guessing.']],
  gaps: [
    ['What if one side swaps two slots?', 'The other still uses the old mold and reads it wrong, sometimes with nobody making a sound.', 'Pick “gRPC tray”, then press “Swap slots”.'],
    ['What if I want to send something new?', 'Add a new slot with a new number. Whoever has the old mold ignores it, and old slots still work.'],
    ['Why not use this tray for people on the street too?', 'People outside don\'t keep the mold and can\'t read a tray of bare numbers. For them, stick on word labels.'],
  ],
  when: ['Internal services that call each other a lot and need speed and size', 'Many languages, with code for both ends made from one mold', 'A steady stream of messages, one way or both'],
  cost: ['Browsers can\'t call it directly: needs gRPC-Web or a bridge', 'Binary messages: without the mold you see only slot numbers', 'Long-lived connections let a layer 4 load balancer pile onto one machine'],
  numbers: [['The model\'s message, as JSON', '32 bytes'], ['Same message, Protocol Buffers (without gRPC\'s 5-byte frame)', '6 bytes'], ['Slot numbers that take just 1 byte', '1 to 15']],
  say: 'For chatty internal services, I use gRPC: a .proto file generates code for both ends, binary messages are compact, and many calls share one HTTP/2 connection. The cost: hard to read by eye, browsers need a bridge, removed field numbers can\'t be reused, and load must be balanced per call. Outside APIs stay REST.',
  deep: [
    ['How do you change the schema without breaking the other side?', 'New fields get new numbers: old code skips them, new code uses defaults when missing. Never change a number or type, and mark removed fields reserved so nobody reuses the number. Renaming keeps binary readable but breaks generated code and JSON.'],
    ['Why does load still pile on one machine after adding more?', 'gRPC keeps one HTTP/2 connection for a long time. A layer 4 load balancer picks a machine only when the connection opens, so every later call sticks there. You need a layer 7 balancer that understands HTTP/2, or client-side balancing.'],
    ['REST over HTTP/2 has many lanes too. So what does gRPC add?', 'Right, multiplexing comes from HTTP/2, and one lost TCP packet still stalls every lane. gRPC adds a shared schema, generated code, streaming and per-call deadlines. With rare calls, or compressed JSON on kept connections, the speed gain is hard to see.'],
  ],
  quiz: [
    { q: 'You delete field 4, “note”. Next month you need a “discount code” field. What number?', a: ['4, since that spot is free', 'A new number, and reserve 4', 'Any number, if the name differs'], ok: 1, why: 'Old versions and saved messages still read 4 as “note”, so reusing it silently misreads. Names aren\'t in the message, so a different name doesn\'t help.' },
    { q: 'The Storage service runs 5 copies behind a layer 4 load balancer. With gRPC, one is hot and four idle. Why?', a: ['One connection opens and stays in use', 'Binary messages are heavy and hard to split', 'The other four still have the old schema'], ok: 0, why: 'Layer 4 splits by connection, and gRPC puts every call on one. Binary messages are lighter, and an old schema skips unknown fields rather than refusing work.' },
    { q: 'Hundreds of partners with all sorts of tech need the locker booking API. What do you offer?', a: ['gRPC, since it\'s compact and fastest', 'gRPC-Web, since anyone can call it', 'REST with JSON, plus an OpenAPI file'], ok: 2, why: 'Outsiders need it readable, easy to try and callable from any tool. gRPC makes them keep the schema and generate code, and gRPC-Web is just a browser bridge.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, HX = 4.5, X = 3.3, F = [['locker', 'locker', C.yellow], ['hours', 'hours', C.sky], ['fee', 'fee', C.pink]], CALLS = [[12, 3, 15], [18, 2, 10], [30, 5, 25]];
    k.platform(11.8, 5, '#e7e8da', Y).position.z = .2;
    // Hai nhà máy: tường, mái răng cưa, ống khói, màn hình
    const plant = (x, c) => { const g = k.build([[G.box(2.3, 3, 1.9, .06), C.white, 0, 1.5, 0], [G.box(2.4, .3, 2, .05), c, 0, .15, 0], [G.roof(1.2, .5, 2), c, -.58, 3.24, 0], [G.roof(1.2, .5, 2), c, .58, 3.24, 0], [G.cyl(.15, .19, 1), C.woodDark, x < 0 ? -.8 : .8, 3.6, -.55], [G.box(2, 1.44, .06, .05), C.dark, 0, 2.08, .95]]); g.position.set(x, Y, -.75); return g; };
    const from = plant(-HX, C.blue), to = plant(HX, C.orange), show = [k.sign('', 1.86, 1.3), k.sign('', 1.86, 1.3)];
    show.forEach((s, i) => s.position.set(i ? HX : -HX, Y + 2.08, .24));
    // Băng chuyền một làn cho gói có nhãn
    const belt = k.build(() => { const p = [[G.box(6.7, .14, .74, .05), C.dark, 0, .5, 0], [G.box(6.7, .07, .08, .02), C.steel, 0, .56, .38, { f: 'metal' }]]; for (const x of [-2.5, 0, 2.5]) p.push([G.box(.14, .45, .6, .03), C.steel, x, .24, 0]); return p; }); belt.position.set(0, Y, .15);
    const parcels = F.map(([n, , c]) => { const b = k.build([[G.box(.42, .38, .4, .04), c, 0, .19, 0], [G.box(.44, .39, .09, .01), '#fff', 0, .19, 0], [G.box(.04, .4, .04, .01), C.woodDark, 0, .52, 0]]), s = k.sign('', 1.62, .56, { bg: '#fffaf0', fg: C.navy }); b.add(s); s.position.set(0, .86, .04); b.sign = s; return b; });
    // Ống khí nén ba làn
    const LY = [1.5, 2.2, 2.9], LZ = -.75, tubes = k.build(() => LY.flatMap(y => [[G.cyl(.32, .32, 6.7, 24), '#dcecf2', 0, y, 0, { rz: Math.PI / 2, f: 'glass' }], ...[-3.2, -1.1, 1.1, 3.2].map(x => [G.torus(.33, .035), C.steel, x, y, 0, { ry: Math.PI / 2 }])])); tubes.position.set(0, Y, LZ);
    // Khay ba ngăn: màu là loại món, vị trí là số ngăn
    const tray = order => { const g = k.build([[G.box(1.14, .1, .36, .03), C.navy, 0, -.17, 0], ...order.map((f, i) => [G.box(.31, .3, .3, .04), F[f][2], (i - 1) * .36, .02, 0])], 'khay' + order), d = order.map((f, i) => { const s = k.sign('', .3, .28, { bg: 'none', fg: C.navy }); g.add(s); s.position.set((i - 1) * .36, .02, .16); return s; }); g.nums = v => order.forEach((f, i) => d[i].set(v[f])); g.visible = false; return g; };
    const trays = [0, 1, 2].map(() => tray([0, 1, 2])), odd = tray([0, 2, 1]);
    // Hai tấm khuôn giống nhau trước cửa
    const mold = x => { const g = k.build([[G.box(2.16, 1.3, .12, .06), C.navy, 0, 0, 0], [G.box(1.96, .5, .04, .03), C.dark, 0, .33, .06], [G.box(.12, .5, .4, .03), C.woodDark, -.8, -.55, -.25], [G.box(.12, .5, .4, .03), C.woodDark, .8, -.55, -.25]]); g.position.set(x, Y + .72, 1.75); g.rotation.x = -.3; g.slot = [0, 1, 2].map(i => { const s = k.sign('', .6, .56, { fg: C.navy }); g.add(s); s.position.set((i - 1) * .65, -.28, .08); return s; }); g.fill = o => o.forEach((f, i) => g.slot[i].set(`${i + 1}\n${F[f][1]}`, F[f][2])); g.fill([0, 1, 2]); return g; };
    const mA = mold(-HX), mB = mold(HX), wire = k.path([[X, .95, .15], [-X, .95, .15]]);

    let mode = 'json', got = 0, bad = 0, smoke = 0;
    const text = (a, b, c) => `Locker ${a}
${b} h
$${c}`, stats = () => { k.stat('size', mode === 'json' ? '32 bytes' : '6 bytes', mode === 'json' ? '' : 'good'); k.stat('got', got); k.stat('bad', bad, bad ? 'bad' : ''); };
    k.explain(from, 'Booking service', 'the sender. The screen shows what it means to say.', { y: 3.75 });
    k.explain(to, 'Storage service', 'the receiver. The screen shows what it reads out.', { y: 3.75 });
    const ml = k.explain(mA, 'Mold', () => mode === 'json' ? 'none yet, so every item must carry its own label.' : '.proto file: what goes in each numbered slot, identical on both sides.', { y: -.95, z: 1.3 });
    const mr = k.explain(mB, 'Mold', () => mode === 'json' ? 'none yet, so it has to read every label.' : 'understands each item by the slot it sits in.', { y: -.95, z: 1.3 });
    const tl = k.explain(tubes, 'Three-lane tube', () => mode === 'json' ? 'not open. Using a one-lane conveyor belt.' : 'HTTP/2: one connection, many calls at once.', { y: 3.5 });
    k.tap(belt, () => k.note('This is HTTP/1.1: one call finishes before the next. JSON can use HTTP/2 too.'));
    const reset = () => { got = bad = 0; parcels.forEach(p => { p.visible = false; }); [...trays, odd].forEach(t => { t.visible = false; t.scale.setScalar(1); }); show[0].set('Waiting', C.dark, '#fff'); show[1].set('Nothing yet', C.dark, '#fff'); mA.fill([0, 1, 2]); mA.slot.concat(mB.slot).forEach(s => { s.visible = mode === 'pb'; }); stats(); };
    const arrive = (v, wrong) => { got++; if (wrong) bad++; show[1].set(text(...v), wrong ? C.red : '#bfe0cd', wrong ? '#fff' : C.navy); stats(); k.puff([HX, 2.2, .6], { color: wrong ? C.red : C.mint, n: 8 }); };
    // JSON: từng món một gói, một nhãn, nối đuôi trên một làn
    const json = async (c, order = [0, 1, 2]) => {
      const v = CALLS[c], seen = ['?', '?', '?']; show[0].set(text(...v), C.white, C.navy); show[1].set(text(...seen), C.dark, '#fff');
      await Promise.all(order.map((f, i) => { const p = parcels[f]; p.sign.set(`"${F[f][0]}": ${v[f]}`); p.position.set(-X, Y + .57, .15); return k.tween(1350, t => { p.visible = t > 0 && t < 1; p.position.x = -X + 2 * X * t; }, k.ease.lin, i * 380).then(() => { p.visible = false; seen[f] = v[f]; show[1].set(text(...seen), C.dark, '#fff'); }); }));
      arrive(v); await k.send(wire, { color: C.mint, speed: 16, size: .15 });
    };
    // Protocol Buffers: cả tin là một khay, chui vào làn riêng, tới nơi thì úp lên khuôn
    const pipe = async (g, lane, v, ms, read) => {
      g.nums(v); g.rotation.x = 0; g.scale.setScalar(1); g.position.set(-X, Y + LY[lane], LZ + .2); g.visible = true;
      await k.tween(ms, t => { g.position.x = -X + (2 * X - .5) * t; }, k.ease.io);
      // Ra khỏi ống: vòng qua trước mặt tường rồi mới sang ngang
      const p = g.position, x0 = p.x, y0 = p.y, z0 = p.z; await k.tween(620, t => { const q = k.ease.out(t); g.scale.setScalar(1 + t * .75); g.rotation.x = -.3 * t; p.set(x0 + (HX - x0) * t * t * (3 - 2 * t) * t, y0 + (Y + 1.21 - y0) * t, z0 + (1.86 - z0) * q); }, k.ease.lin); arrive(read || v, !!read);
    };
    const go = () => k.run(async () => {
      reset();
      if (mode === 'json') {
        k.note('Each item wrapped alone, with a long word label.'); await json(0);
        k.note('Finish one call, hear the answer, then send the next.'); await json(1); await json(2);
        k.note('3 calls in a line. Each message is 32 bytes, mostly labels.', 'bad');
      } else {
        k.note('The whole message fits one tray. Three lanes run at once.'); show[0].set('3 calls\nat once', C.white, C.navy);
        await Promise.all([1700, 1000, 2400].map((ms, i) => pipe(trays[i], i, CALLS[i], ms).then(() => k.wait(420)).then(() => { trays[i].visible = i === 2; if (i === 1) k.note('The middle lane lands first, without waiting on any other.'); })));
        k.note('3 calls back in one beat. Each body is 6 bytes, not counting frames and headers.', 'good');
      }
    });
    const swap = () => k.run(async () => {
      reset(); const v = CALLS[0];
      if (mode === 'json') { k.note('Changing the packing order: fee first, hours after.'); await json(0, [0, 2, 1]); k.note('Still read right, since each item has its label. The cost is a big message.', 'good'); return; }
      k.note('One side changes its mold: slot 2 becomes fee, slot 3 hours.'); show[0].set(text(...v), C.white, C.navy); await k.wait(300); await k.move(mA, { s: 1.12 }, 260); mA.fill([0, 2, 1]); await k.move(mA, { s: 1 }, 260); await k.wait(700);
      k.note('Storage has no idea and lays the tray on its old mold.'); await pipe(odd, 1, v, 1500, [v[0], v[2], v[1]]); k.shake(mB, 500);
      k.note('Read as 15 hours, $3. Every slot is a number, so no error.', 'bad');
    });
    const setMode = m => { mode = m; const j = m === 'json'; k.state(tubes, j ? 'ghost' : null); k.state(belt, j ? null : 'ghost'); [mA, mB].forEach(g => k.state(g, j ? 'ghost' : null)); ml.text(j ? 'No mold' : 'Mold'); mr.text(j ? 'No mold' : 'Mold'); tl.show(!j); k.run(async () => reset()); };
    setMode('json');

    return {
      fit: { center: [0, 1.75, .2], box: [11.4, 4.4, 4.2], az: .06, pol: 1.16, tall: { box: [11.4, 4.2, 3.2], az: .03, pol: 1.12 } },
      stats: [['size', 'Body size'], ['got', 'Received'], ['bad', 'Misread']],
      controls: [
        { type: 'seg', id: 'mode', options: [['json', 'JSON labels'], ['pb', 'gRPC tray']], value: 'json' },
        { type: 'btn', id: 'go', label: 'Send 3 calls', main: true },
        { type: 'btn', id: 'swap', label: 'Swap slots' },
      ],
      hello: 'Press “Send 3 calls” and notice the labels are bigger than the goods.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'pb' ? 'Both sides share one mold. Send 3 calls again.' : 'No mold, so every item carries its own label. Try sending.'); } if (id === 'go') go(); if (id === 'swap') swap(); },
      tick(dt) { smoke += dt; if (smoke > .9) { smoke = 0; k.puff([-HX - .8, Y + 4.2, -1.3], { n: 1, color: C.gray, g: -.3, up: .5, spread: .12, size: .15, life: 1.6, grow: true }); k.puff([HX + .8, Y + 4.2, -1.3], { n: 1, color: C.gray, g: -.3, up: .5, spread: .12, size: .15, life: 1.6, grow: true }); } },
    };
  },
};
