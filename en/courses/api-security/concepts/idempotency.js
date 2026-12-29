// Thuê tủ trong thang máy: mất sóng, bấm lại, mỗi lần bấm khóa thêm một ngăn. Có mã trên phiếu thì cuộn sổ nhận ra.
export default {
  real: 'Renting a locker in a lift',
  map: [['Tapping again with no reply', 'Client retry'], ['A code printed on the slip', 'Idempotency-Key header'], ['A roll logging codes and results', 'Stored key + response table'], ['Reading the old line on the roll', 'Returning the first response again']],
  plain: 'You ask me to hold a locker for you. The lift is noisy, you don\'t hear my answer and ask again. Your slip says number 7. I check the roll: number 7 already has a locker. I read the old answer out again and don\'t lock another.',
  kid: ['What if I really do want one more locker?',
    ['Take a new slip with a new number. When I see a number I don\'t know, I hold one more.', '“Oh, a new number means I want more!”'],
    ['The client generates a new idempotency key, so the server treats it as a separate request.', '“Who\'s Cly-ent?” Correct, but all big names. Just mention a slip with a new number.'],
    ['Hand me the old slip a few more times, and if I see many, I\'ll hold more.', '“So if it\'s noisy and I hand it three times?” Three lockers. An old slip is an old job. More needs a new number.']],
  gaps: [
    ['You held the locker. How come I don\'t know?', 'The answer got lost on the way. Silence can mean it wasn\'t done, or that it was.', 'Pick “Plain slip”, press “Rent locker” and watch the reply fall.'],
    ['What if you lock the locker but haven\'t written it down yet?', 'Next time I\'d lock another. So locking and writing must be one job: both happen, or neither does.'],
    ['Do you have to keep that roll forever?', 'No, about a day is enough. An endless roll is slow to search, and hardly anyone resends yesterday\'s slip.', 'Pick “Coded slip”, press “Rent locker” and watch line A7 on the roll.'],
  ],
  when: ['Renting, paying, booking: doing it twice does harm', 'Apps on mobile networks that resend when signal drops', 'Webhooks or queue messages, which can arrive twice'],
  cost: ['You store keys with results, often for 24 hours. After that, an old key counts as new', 'Each command costs an extra write and a unique constraint', 'The app must keep the key until it knows the result, even if it gets closed'],
  numbers: [['Common key lifetime', '24 hours'], ['Method that needs a key', 'POST, PATCH'], ['Is this header an RFC?', 'not yet, still a draft']],
  say: 'When signal drops, the app can\'t tell if the command ran, so resending must be safe. It makes one Idempotency-Key per rental and reuses it on retries. The server saves key and result in the same transaction as the locker hold, and returns that result for a known key. The cost: storing keys a while, and handling two at once.',
  deep: [
    ['Two requests with the same key arrive milliseconds apart. What happens?', 'Write the key first, with a unique constraint and an “in progress” state that expires, so a server dying midway doesn\'t leave it stuck. The one that writes it runs. The other gets 409 to retry later, or waits and reads the result. Checking “is it there?” and then writing leaves a gap, since both see nothing.'],
    ['Same key, different body. What do you return?', 'Don\'t return the old result, or the customer thinks the new request ran. Also store a hash of the body, and on mismatch return 422, as the IETF draft suggests. Tie each key to its customer too, or a duplicate key gets someone else\'s result.'],
    ['If the first attempt fails, do you store that result?', 'It depends how far it got. Cleanly rolled back: drop the key so it runs again. Payment gateway called with an unclear result: keep the key pending and ask the gateway with that same code. Some store errors too, like Stripe API v1 replaying the same 500: it surely won\'t run twice, but the customer must check whether it happened.'],
  ],
  quiz: [
    { q: 'An taps rent, and the app closes before any reply. Minutes later it reopens. What should it do?', a: ['Resend with the same saved code', 'Make a new code and resend to be safe', 'Drop it and assume that rental failed'], ok: 0, why: 'Nobody knows if the first try finished. The old code lets the server recognize it and return the result. A new code could lock a second locker. Assuming failure could cost An money without An knowing.' },
    { q: 'So apps needn\'t send a code, the server joins “phone number + locker number” as one, kept 24 hours. What breaks?', a: ['Two different customers easily get the same code', 'Renting that locker again that afternoon is ignored', 'The code is so long that lookups get slow'], ok: 1, why: 'Renting again in the afternoon is a new rental, but the code comes out the same, so the server thinks it\'s a repeat. A code must be per rental, not per content. Two customers have different numbers, so they don\'t clash, and a few dozen characters look up fast.' },
    { q: 'Which of these does harm if run twice, so needs a code?', a: ['PUT setting locker 12\'s return time to 18:00', 'DELETE canceling rental number 305', 'POST extending locker 12 by one hour'], ok: 2, why: 'Extending twice adds two hours and charges twice. Setting it to 18:00 gives 18:00 every time. Canceling rental 305 a second time may get 404, but still only that rental is canceled.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, N = 8;
    k.platform(11, 4.6, '#e8dfc6', Y);
    // Thang máy: giếng thang đứng yên, buồng thang chở An chạy lên
    const LX = -3.75, LZ = -.55, shaft = k.build([[G.box(2.7, 4.5, .14, .04), '#b9c4b8', 0, 2.25, -.85], [G.box(.2, 4.5, 1.7, .04), C.navy, -1.35, 2.25, 0], [G.box(.2, 4.5, 1.7, .04), C.navy, 1.35, 2.25, 0], [G.box(2.95, .22, 1.85, .05), C.navy, 0, 4.55, 0], [G.cyl(.03, .03, 4.4, 8), C.dark, 0, 2.2, -.7], [G.box(2.5, .1, .1, .02), C.yellow, 0, 2.3, -.74]]);
    shaft.position.set(LX, Y, LZ);
    const cab = k.build([[G.box(2.4, .12, 1.4, .04), C.steel, 0, .06, 0], [G.box(2.4, .12, 1.4, .04), C.steel, 0, 2.12, 0], [G.box(2.4, 2, .08, .02), '#f0e2c4', 0, 1.1, -.64]]);
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.position.set(-.62, .12, .1); an.rotation.y = .35; an.scale.setScalar(1.1);
    const phone = k.build([[G.box(1.1, 1.62, .1, .1), C.dark, 0, .81, 0], [G.box(.98, 1.46, .02, .05), C.white, 0, .81, .05, { f: 'glow' }]]); phone.position.set(.52, .22, .3); phone.rotation.y = .06;
    const scr = k.sign('', .94, .62, { bg: 'none' }), btn = k.sign('Rent locker', .9, .4, { bg: C.yellow }); phone.add(scr, btn); scr.position.set(0, 1.12, .07); btn.position.set(0, .42, .075);
    cab.add(an, phone); cab.position.set(LX, Y, LZ);
    // Cột sóng trên nóc
    const bars = k.many(G.box(.16, .5, .16, .04), 3); const wave = on => { for (let i = 0; i < 3; i++) bars.set(i, LX - .25 + i * .25, Y + 4.82 + i * .06, LZ, .6 + i * .2).color(i, on ? C.mint : C.red); };
    // Quầy nhận phiếu và cuộn sổ mã
    const KX = -.72, KZ = .1, desk = k.build([[G.box(1.25, 1.05, .85, .07), C.blue, 0, .53, 0], [G.box(1.4, .1, 1, .04), C.wood, 0, 1.1, 0], [G.box(.72, .08, .1, .02), C.dark, 0, .78, .42], [G.box(.5, .14, .06, .02), C.white, 0, .5, .43]]); desk.position.set(KX, Y, KZ);
    const roll = k.build([[G.box(1.7, .08, .5, .03), C.woodDark, 0, 1.18, -.1], [G.cyl(.05, .05, 1.75, 10), C.woodDark, -.82, 2.05, -.1], [G.cyl(.05, .05, 1.75, 10), C.woodDark, .82, 2.05, -.1], [G.cyl(.17, .17, 1.5, 20), C.paper, 0, 2.9, -.1, { rz: Math.PI / 2 }], [G.cyl(.06, .06, 1.84, 12), C.red, 0, 2.9, -.1, { rz: Math.PI / 2 }], [G.box(1.44, 1.5, .03, .01), C.paper, 0, 2.1, .06]]); roll.position.set(KX, Y, KZ - .1);
    const lines = [0, 1].map(i => { const s = k.sign('', 1.4, .62, { bg: 'none' }); roll.add(s); s.position.set(0, 2.42 - i * .68, .09); return s; });
    // Dãy tủ: 8 ngăn, 2 ngăn người khác đã thuê
    const W = 1.08, H = 1.42, DX = .72, DZ = -.35, lx = i => DX + (i % 4) * W, ly = i => Y + .28 + (i < 4 ? 1 : 0) * H;
    k.build(() => { const p = [[G.box(4 * W + .22, 2 * H + .2, .12, .04), C.navy, 0, H + .1, -.45], [G.box(4 * W + .3, .16, 1.1, .04), C.navy, 0, 2 * H + .22, 0], [G.box(4 * W + .3, .2, 1.1, .04), C.navy, 0, .08, 0], [G.box(4 * W, .08, .9, .02), C.navy, 0, H + .14, 0]]; for (let i = 0; i < 5; i++) p.push([G.box(.09, 2 * H, .95, .02), C.navy, (i - 2) * W, H + .14, 0]); return p; }).position.set(DX + 2 * W, Y, DZ - .5);
    const doors = k.many(() => [[G.box(W - .1, H - .1, .07, .03), '#ffffff', W / 2, H / 2, 0], [G.box(.07, .3, .08, .02), C.steel, W - .2, H / 2, .05], [G.box(.46, .035, .02, .008), '#b8bfb4', W / 2, H - .22, .04]], N, { name: 'tu-canh' });
    const locks = k.many(() => [[G.box(.34, .28, .14, .04), '#ffffff', 0, 0, 0], [G.torus(.11, .032, Math.PI), '#d8d8d0', 0, .13, 0]], N, { name: 'tu-khoa' });
    const tags = [0, 1, 2, 3].map(() => { const s = k.sign('An', .62, .36, { bg: C.white }); s.visible = false; return s; });
    const other = [0, 7], plan = [1, 2, 3, 5], door = (i, o) => doors.set(i, lx(i) + .02, ly(i), DZ + .02, 1, -1.15 * o), lock = (i, s, c) => locks.set(i, lx(i) + W / 2, ly(i) + .42, DZ + .13, s).color(i, c);
    // Phiếu, câu trả lời, đồng xu
    const slip = k.sign('', 1.3, .62, { bg: C.yellow }), ans = k.sign('', 1.2, .46, { bg: C.mint, fg: '#fff' }), coin = k.coin(.24), v = new THREE.Vector3(); slip.position.z = ans.position.z = 1;
    const fly = (o, a, b, ms, e) => { o.visible = true; const y0 = cab.position.y + 1.2; return k.tween(ms, t => { const q = a + (b - a) * t; o.position.set(LX + .9 + (KX - LX - .9) * q, y0 + (1.55 - y0) * q + Math.sin(q * Math.PI) * .7, .75); }, e); };

    let mode = 'no', own = 0, taps = 0, paid = 0;
    const lost = k.label([LX, 5.75, LZ], 'No signal', { tone: 'hot' }).show(false), purse = k.explain([LX, -.1, 1.15], 'An\'s wallet', () => `$${100 - paid * 20} left. An needs just one locker, at $20.`, { y: 0 }); k.tap(an, () => k.note('An needs just one locker. The extra taps are only because no reply came.'));
    k.explain(desk, 'Server', () => mode === 'no' ? 'locks one more locker for every slip it gets.' : 'checks the code on the roll first, and if it\'s there, just reads it back.', { y: -.25, z: 1.05 });
    const rl = k.explain(roll, 'Code roll', () => mode === 'no' ? 'doesn\'t exist yet, so nobody knows which slips are repeats.' : 'records each slip code with its first result, for about 24 hours.', { y: 3.2 });
    k.explain([DX + 2 * W, 3.55, DZ], 'Lockers', 'once a locker is locked, nobody else can rent it.', { y: 0 });
    const stats = () => { k.stat('tap', taps); k.stat('box', own, own > 1 && mode === 'no' ? 'bad' : own ? 'good' : ''); k.stat('cut', `$${paid * 20}`, paid > 1 && mode === 'no' ? 'bad' : paid ? 'good' : ''); purse.text(`An's wallet $${100 - paid * 20}`); purse.cls(paid > 1 && mode === 'no' ? 'hot' : ''); };
    const note = i => lines[i].set(`${['A7', 'B2'][i]}: locker ${plan[i] + 1}`, 'none');
    const settle = () => { paid = own; // dựng lại đúng theo số ngăn đang có, dù lần chạy trước bị ngắt giữa chừng
      for (let i = 0; i < N; i++) { const o = other.includes(i), m = plan.indexOf(i), mine = m >= 0 && m < own; door(i, o || mine ? 0 : 1); doors.color(i, o ? '#aab3aa' : mine ? C.pink : '#f3efe4'); lock(i, o || mine ? 1 : 0, o ? '#8d978f' : C.yellow); }
      tags.forEach((s, m) => { s.visible = m < own; s.position.set(lx(plan[m]) + W / 2, ly(plan[m]) + .84, DZ + .09); }); lines.forEach((l, i) => mode === 'key' && i < own ? note(i) : l.set('', 'none'));
      slip.visible = ans.visible = coin.visible = false; ans.rotation.z = 0; lost.show(false); wave(true); btn.scale.setScalar(1); stats();
    };
    const reset = () => { own = taps = paid = 0; cab.position.y = Y; scr.set('Small locker\n$20'); settle(); };
    const press = async (code, sp) => { taps++; stats(); scr.set('Sending…'); k.tween(240, t => btn.scale.setScalar(1 - Math.sin(t * Math.PI) * .2), k.ease.lin); slip.set(mode === 'no' ? 'Rent 1 locker' : `Rent 1 locker
code ${code}`); await fly(slip, 0, 1, 800 * sp); slip.visible = false; };
    const take = async sp => {
      const m = own++, i = plan[m], c = [LX + 1.2, cab.position.y + .6]; coin.visible = true; doors.color(i, C.pink);
      k.tween(520 * sp, t => coin.position.set(c[0] + (KX - c[0]) * t, c[1] + (Y + 1.2 - c[1]) * t + Math.sin(t * Math.PI) * .6, 1)).then(() => { coin.visible = false; });
      await k.tween(420 * sp, t => door(i, 1 - t), k.ease.in); paid++; stats(); k.puff([lx(i) + W / 2, ly(i) + .5, DZ + .3], { color: C.yellow, n: 8 }); tags[m].visible = true; await k.tween(260 * sp, t => lock(i, t, C.yellow), k.ease.back);
    };
    const drop = async () => { const a = ans.position.clone(); lost.show(true); k.puff(a, { color: [C.red, C.white], n: 10 }); await k.tween(520, t => { ans.position.set(a.x + t * .25, a.y + (Y + .1 - a.y) * t * t, a.z + .3 * t); ans.rotation.z = -t * 1.2; }, k.ease.lin); ans.visible = false; ans.rotation.z = 0; };

    const rent = () => k.run(async () => {
      reset(); wave(false); lost.show(true);
      for (let i = 0; i < 3; i++) {
        const sp = [1, .8, .7][i]; k.move(cab, { y: Y + (i + 1) * .6 }, 2300 * sp, k.ease.lin);
        k.note(i ? `Still silence. That's tap ${i + 1} from An, who still wants just one locker.` : 'Signal is patchy in the lift. An taps “Rent locker”.'); await press('A7', sp);
        if (mode === 'no') { k.note(i ? `The counter thinks it's a new order and locks locker number ${i + 1}!` : 'The counter locks one locker, takes $20, then replies.', i ? 'bad' : ''); await take(sp); }
        else if (!i) { k.note('Code A7 isn\'t on the roll: lock the locker and write it down together.'); note(0); await take(sp); }
        else { k.note('A7 is on the roll: read back the old result, lock nothing more.', 'good'); lines[0].set('A7: locker 2', C.mint, '#fff'); k.puff([KX, 2.6, .5], { color: C.mint, n: 8 }); await k.wait(650); note(0); }
        ans.set(mode === 'no' ? `An's locker ${plan[i] + 1}` : 'An\'s locker 2'); if (i < 2) { await fly(ans, 1, .22, 480 * sp); await drop(); }
      }
      wave(true); lost.show(false); await fly(ans, 1, 0, 700); ans.visible = false; scr.set(mode === 'no' ? 'Got locker 4' : 'Got locker 2');
      if (mode === 'no') { k.note('An needed one locker, but three got locked and $60 is gone.', 'bad'); k.shake(cab, 500, .04); } else { k.note('Three sends, one locker, one charge.', 'good'); k.hop(an, { y: .12 }, .3, 420); }
    });
    const more = () => k.run(async () => {
      if (mode === 'no' || own !== 1) reset(); else settle(); const i = own; k.note(mode === 'no' ? 'Good signal, An rents one locker.' : i ? 'This time An really wants another, so the app prints a new slip coded B2.' : 'Good signal. The first slip has code A7.');
      await press(i ? 'B2' : 'A7', 1); if (mode === 'key') note(i); await take(1); ans.set(`An's locker ${plan[i] + 1}`); await fly(ans, 1, 0, 800); ans.visible = false; scr.set(`Got locker ${plan[i] + 1}`);
      k.note(mode === 'no' ? 'With good signal all is well. The bug only shows when signal drops.' : i ? 'Code B2 isn\'t on the roll, so the counter really does lock one more.' : 'Press “Rent another” again and see the slip get a new code.', mode === 'no' ? '' : 'good');
    });
    const setMode = m => { mode = m; k.state(roll, m === 'no' ? 'ghost' : null); lines.forEach(l => { l.visible = m !== 'no'; }); rl.text(m === 'no' ? 'No code roll' : 'Code roll'); k.run(async () => reset()); };
    k.tap(btn, rent); setMode('no');

    return {
      fit: { center: [-.1, 2.45, 0], box: [10.6, 5.2, 3.4], az: .12, pol: 1.2, tall: { box: [10.3, 5, 2.6], az: .08, pol: 1.18 } },
      stats: [['tap', 'Taps'], ['box', 'Lockers locked'], ['cut', 'Charged']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Plain slip'], ['key', 'Coded slip']], value: 'no' },
        { type: 'btn', id: 'rent', label: 'Rent locker', main: true },
        { type: 'btn', id: 'more', label: 'Rent another' },
      ],
      hello: 'An is in a lift with patchy signal. Press “Rent locker”.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'key' ? 'The slip has a printed code, and resends keep it. Rent again.' : 'The slip has no code. Try renting and count the locked lockers.'); } if (id === 'rent') rent(); if (id === 'more') more(); },
      tick(dt, t) { an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .025; },
    };
  },
};
