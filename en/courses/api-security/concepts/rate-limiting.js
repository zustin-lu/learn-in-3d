export default {
  real: 'Ticket gate at the station',
  map: [['Each customer\'s own token tray', 'Token bucket per account or partner'], ['Tokens refill at a steady pace', 'Refill rate (calls/s)'], ['Most tokens the tray holds', 'Burst: calls saved up'], ['Out of tokens, wait a few seconds', '429 + Retry-After']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'At the gate, each kid has their own tray of coins. One ride costs one coin, and coins come back after a while. A naughty machine that taps and taps runs out and has to stand and wait. Everyone else still has coins, so they still get through.',
  kid: ['Why not just kick the naughty machine out?',
    ['It looks just like a real customer at first. So count taps, and whoever overdoes it waits.', '“Oh, counting shows who taps nonstop!”'],
    ['Because you rate limit by API key first, and over quota you return 429 to the client.', '“Rate what?” Correct, but all big names. Tell her about the coin tray.'],
    ['Because the more the machine taps, the busier the company looks, so let it keep tapping.', '“So An just waits forever?” It hogs the gate and drops off nothing. The real customers are the ones pushed out.']],
  gaps: [
    ['Why not one shared tray for the whole station?', 'Because the machine uses up everyone\'s tokens. Real customers find an empty tray and get turned away unfairly.', 'Pick “By IP”, then press “Bot attack”.'],
    ['Why does the tray hold several tokens, not just one?', 'Real people often tap a few times, then stop. With a few tokens ready, they go without waiting for each one.', 'Too big is bad too: pick “By customer”, drag “Tray size” to 10, press “Bot attack”.'],
    ['What if the machine changes its name to get a new tray?', 'Then count at the locker too: too many wrong codes on one locker and it rests a while, whoever\'s tapping.'],
  ],
  when: ['APIs open to the outside: app, web, partners', 'Places where codes get guessed: unlock, login, texts', 'Heavy or costly work on every call'],
  cost: ['Too strict and real customers get blocked at rush hour', 'Many servers must share a count, usually in Redis, about 1 ms extra (estimate)', 'If the counter fails, you choose: let all in or block all'],
  numbers: [['Status code when out of calls', '429'], ['Most that gets in over 60 s (tray 5, 1/s refill)', '65 calls'], ['4-digit code at 1 try/s lasts', '< 3 hours']],
  say: 'I put a token bucket at the API gateway, one per account or partner, counted in shared Redis: it allows short bursts, holds a steady long-run pace and returns 429 with Retry-After when empty. IP is only an outer layer, as many people share one. For code entry, I count per locker too. The tradeoff: too strict blocks customers.',
  deep: [
    ['Count by API key, account or IP?', 'An API key names the partner, but add up all their keys, or asking for more keys buys more calls. For logged-in users, count by account. Use IP only when you don\'t know who it is, and keep it loose: a whole station or carrier may share one, while bad guys have thousands. In X-Forwarded-For, trust only the part your own proxy wrote.'],
    ['What if a bot keeps changing keys and IPs?', 'Count the target too: 5 wrong codes on locker 12 and it rests, whoever calls. The trap: a bad guy can enter wrong codes on purpose to lock others out, so rest briefly at first, then longer, and give the owner another way in.'],
    ['Many servers count together. Where does it go wrong?', 'Reading the count and then subtracting is two steps, so two machines reading at once both let the call through. Make it one step in Redis, usually with a Lua script. If Redis dies, most APIs should let calls in and count per machine for now, but code entry should block, or count in the database.'],
  ],
  quiz: [
    { q: 'At rush hour a whole apartment block gets 429 though each person tapped once or twice. You count by IP. Why?', a: ['The whole block shares one IP, so one tray', 'Customers tapped faster than the set limit', 'Redis counts slowly and blocked early calls'], ok: 0, why: 'Many devices behind one router usually have one public IP, so they share a tray. Each tapped only once or twice, so nobody overdid it, and a slow Redis adds delay, not extra token costs.' },
    { q: 'A full tray of 5 tokens refills 1 per second. A bot calls 10 times a second for 10 seconds. Roughly how many get in?', a: ['About 10 calls', 'About 50 calls', 'About 15 calls'], ok: 2, why: '5 tokens ready plus 1 per second for 10 seconds. Guessing 10 forgets the savings, and 50 assumes all 5 refill every second.' },
    { q: 'Thousands of apps get 429 with “Retry-After: 8”. What should an app do?', a: ['Resend right away until it gets through', 'Wait 8 seconds plus a random bit, resend', 'Wait exactly 8 seconds, then all resend'], ok: 1, why: 'Resending at once only piles up blocked calls. If all wait exactly 8 seconds, they rush back in step. A bit of randomness spreads them out.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, GX = 1.35, SP = .335, CAP = 12, MAX = 10, BELT = Y + .72;
    k.platform(11.6, 5, '#e9e1cf', Y);
    // Đồ đứng yên gộp một lưới: vạch vàng, băng thẻ, nhà tủ, hành lý, bệ nút
    const x0 = GX - .45 - CAP * SP, AT = [[-4.4, 1.6], [-1.85, 1.6], [-4.1, -.45]], BOT = 2, WX = 4.05;
    k.build(() => {
      const p = [[G.box(11.2, .03, .3, .01), C.yellow, 0, Y + .01, 2.2], [G.box(GX - x0, .16, .62, .05), C.steel, (GX + x0) / 2 - .2, Y + .36, 0], [G.box(GX - x0 - .1, .04, .5, .01), C.dark, (GX + x0) / 2 - .2, Y + .45, 0], [G.box(3, 2.5, .7, .08), C.white, WX, Y + 1.25, -1.05], [G.box(3.1, .14, .8, .04), C.mint, WX, Y + 2.55, -1.05],
        [G.box(.42, .52, .26, .06), C.orange, -4.95, Y + .29, 1.62], [G.torus(.1, .02), C.dark, -4.95, Y + .58, 1.62], [G.box(.44, .44, .44, .05), C.wood, -1.28, Y + .22, 1.62], [G.cyl(.24, .3, .62), C.white, AT[BOT][0], Y + .31, AT[BOT][1]], [G.cyl(.2, .2, .12), C.red, AT[BOT][0], Y + .67, AT[BOT][1]]];
      for (let i = 0; i < 4; i++) p.push([G.box(.12, .32, .5, .03), C.dark, x0 + .3 + i * 1.2, Y + .16, 0]);
      return p;
    });
    const gate = k.build([[G.box(1.05, 1.5, .42, .1), C.blue, 0, .75, -.66], [G.box(1.05, .72, .42, .1), C.blue, 0, .36, .66], [G.box(.9, .06, .3, .02), C.white, 0, .74, .66], [G.box(.3, .3, .02, .01), C.mint, 0, 1.24, -.44, { f: 'glow' }], [G.box(.7, .16, .02, .01), C.white, 0, .42, .88]]);
    gate.position.set(GX, Y, 0);
    const spin = k.build([0, 1, 2].map(i => [G.cyl(.05, .05, .66, 10), C.yellow, 0, Math.cos(i * 2.094) * .33, Math.sin(i * 2.094) * .33, { rx: i * 2.094 }])); spin.position.set(GX, Y + .74, 0);
    // Dãy tủ: 12 ngăn
    const top = k.sign('LITTLE LOCKERS', 1.7, .42, { bg: C.mint, fg: '#fff' }); top.position.set(WX, Y + 2.86, -.9);
    const doors = k.many(() => [[G.box(.62, .68, .07, .04), '#ffffff', 0, 0, 0], [G.box(.07, .16, .05, .02), '#5b6964', .2, 0, .05]], 12, { name: 'c4locker' }), DX = i => 3.03 + (i % 4) * .68, DY = i => Y + .5 + (i / 4 | 0) * .76, hot = new Float32Array(12), HOME = [6, 9];
    const door = (i, open) => { if (open) doors.set(i, DX(i) - .28, DY(i), -.42, 1, -1.15).color(i, C.mint); else doors.set(i, DX(i), DY(i), -.68, 1, 0).color(i, C.sky); };
    // Kệ khay thẻ: mỗi hàng một khay
    const RX = -1.6, RZ = -1.6, ROW = [3.36, 2.69, 2.02], TX = i => RX - 1.13 + i * .37;
    const rack = k.build([[G.box(5, 2.16, .14, .08), C.wood, 0, 2.69, -.1], [G.box(.14, 1.8, .14, .04), C.woodDark, -2.1, .9, -.1], [G.box(.14, 1.8, .14, .04), C.woodDark, 2.1, .9, -.1]]); rack.position.set(RX, Y, RZ);
    const lanes = k.many(G.box(4.8, .58, .1, .06), 3, { color: '#57483a' }), used = [false, false, false];
    const names = ['An', 'Binh', 'Bot'].map((n, i) => { const s = k.sign(n, 1.1, .46, { bg: 'none', fg: '#fdf3dc' }); s.position.set(RX - 1.84, Y + ROW[i], RZ + .09); return s; });
    const same = k.sign('An, Binh and the bot share one IP online', 4.5, .46, { bg: 'none' }); same.position.set(RX, Y + ROW[0], RZ + .06);
    const slots = k.many(() => [[G.cyl(.16, .16, .03, 20), '#3f342a', 0, 0, 0, { rx: Math.PI / 2 }]], 3 * MAX, { name: 'c4slot', shadow: false }), chips = k.many(() => [[G.cyl(.16, .16, .08, 20), C.yellow, 0, 0, 0, { rx: Math.PI / 2 }], [G.cyl(.1, .1, .1, 16), '#f7dc9a', 0, 0, 0, { rx: Math.PI / 2 }]], 3 * MAX, { name: 'c4chip' });
    // Khách và máy bấm
    const who = [k.person(C.pink, { hair: '#4b2f2a' }), k.person(C.sky)];
    who.forEach((p, i) => { p.position.set(AT[i][0], Y, AT[i][1]); p.rotation.y = .5; });
    const robo = k.build([[G.box(.95, .22, .7, .1), C.dark, 0, .13, 0], [G.box(.72, .72, .56, .12), C.purple, 0, .62, 0], [G.box(.82, .5, .6, .14), C.dark, 0, 1.28, 0], [G.box(.62, .22, .03, .02), '#1c2422', .04, 1.3, .3], [G.sph(.07, 10), C.red, -.12, 1.3, .32, { f: 'glow' }], [G.sph(.07, 10), C.red, .2, 1.3, .32, { f: 'glow' }], [G.cyl(.02, .02, .3, 8), C.steel, 0, 1.66, 0], [G.sph(.07, 10), C.red, 0, 1.84, 0, { f: 'glow' }]]);
    robo.position.set(-4.95, Y, -.55); robo.rotation.y = .25;
    const arm = k.build([[G.box(.75, .14, .14, .05), C.steel, -.36, .3, -.03], [G.cyl(.07, .09, .34, 12), C.steel, 0, .16, 0]]); arm.position.set(AT[2][0], Y + .92, AT[2][1]);

    let mode = 'off', size = 5, rate = 1, bot = 0, next = 0, gt = 0, turn = 0, inn = 0, pass = 0, no = 0, kick = 0, dn = 0;
    const N = 44, cards = k.many(new k.THREE.BoxGeometry(.25, .44, .06), N), P = Array.from({ length: N }, () => ({ st: 0, w: 0, x: 0, y: 0, z: 0, ax: 0, az: 0, t: 0, d: 0, late: false })), line = [], tok = [5, 5, 5], shown = [-1, -1, -1], wait = [-1, -1], cl = [C.pink, C.sky, C.red];
    const drop = ROW.map(y => k.path([[RX, Y + y, RZ + .2], [x0 + .1, BELT + .3, 0]], { lift: .3 }));
    const lb = [k.explain(who[0], 'An', 'a real customer, needs just one call to open the locker.', { y: -.55 }), k.explain(who[1], 'Binh', 'a real customer, on the same station wifi as the bot.', { y: -.55 }), k.explain(robo, 'Bot', 'a bot guessing unlock codes, 7 calls a second, tireless.', { y: 2.1 })];
    const rl = k.explain(rack, 'Tray shelf', () => mode === 'off' ? 'not in use, so anyone can tap any amount and get in line.' : `each tray holds ${size} tokens and refills ${rate} a second. One ride costs one.`, { y: 3.95 });
    k.explain(gate, 'Turnstile', 'limited capacity, lets only 2 through per second.', { y: 1.7 }); k.tap(doors.mesh, () => k.note('Lockers: a flashing red door just got a wrong code.'));
    const lane = w => mode === 'ip' ? 1 : w;
    const stats = () => { k.stat('in', inn + '/2', inn === 2 ? 'good' : dn ? 'bad' : ''); k.stat('bot', pass, pass > 12 ? 'bad' : ''); k.stat('no', no); };
    const layout = () => {
      for (let r = 0; r < 3; r++) { const on = mode === 'key' || mode === 'ip' && r === 1; used[r] = names[r].visible = on; lanes.set(r, RX, Y + ROW[r], RZ + .02, on ? 1 : 0); tok[r] = Math.min(tok[r], size); shown[r] = -1; for (let i = 0; i < MAX; i++) { slots.set(r * MAX + i, TX(i), Y + ROW[r], RZ + .09, on && i < size ? 1 : 0); chips.hide(r * MAX + i); } }
      same.visible = mode === 'ip'; names[1].set(mode === 'ip' ? 'Station IP' : 'Binh'); k.state(rack, mode === 'off' ? 'dim' : null); rl.text(mode === 'off' ? 'No counting' : mode === 'ip' ? 'One tray for the station' : 'A tray per customer');
    };
    const reset = () => { bot = next = gt = inn = pass = no = kick = dn = 0; line.length = 0; tok.fill(size); shown.fill(-1); wait.fill(-1); P.forEach((p, i) => { p.st = 0; cards.hide(i); }); hot.fill(0); for (let i = 0; i < 12; i++) door(i); lb[0].text('An').cls(''); lb[1].text('Binh').cls(''); lb[2].text('Bot').cls(''); who.forEach(p => k.state(p, null)); arm.position.y = Y + .92; stats(); };
    const send = w => { const p = P.find(p => !p.st); if (!p) return; p.st = 1; p.w = w; p.t = 0; p.late = false; p.ax = AT[w][0] + .2; p.az = AT[w][1]; cards.color(P.indexOf(p), cl[w]); };
    const fail = (w, t) => { dn++; wait[w] = -1; lb[w].text(t).cls('hot'); k.state(who[w], 'hot'); stats(); };
    // Thẻ tới đầu băng: soát khay trước, còn thẻ mới cho lên băng
    const arrive = (p, i) => {
      const w = p.w;
      if (mode !== 'off') {
        if (tok[lane(w)] < 1) { p.st = 4; p.t = 0; no++; cards.color(i, C.red); if (w === BOT) { kick = .6; if (lb[BOT].el.textContent !== '429') { lb[BOT].text('429').cls('hot'); k.note(`Bot out of tokens: 429, Retry-After ${Math.ceil(1 / rate)} s.`); } } else { fail(w, '429 unfairly'); k.note('The bot used the whole station\'s tokens, so real customers get 429 too.', 'bad'); } stats(); return; }
        tok[lane(w)]--; k.send(drop[lane(w)], { color: C.yellow, speed: 9, size: .12 });
      }
      if (line.length >= CAP) { if (w !== BOT) fail(w, 'No room'); p.st = 0; cards.hide(i); return; }
      p.st = 2; p.x = x0; line.push(i);
      if (w !== BOT) { wait[w] = 0; const n = line.length - 1; k.note(n > 5 ? `${w ? 'Binh' : 'An'} must queue behind ${n} of the bot's calls.` : `${w ? 'Binh' : 'An'} has tokens left, so gets in line right away.`, n > 5 ? 'bad' : 'good'); }
    };
    const go = () => k.run(async () => {
      reset(); bot = 5.6; k.note('The bot guesses unlock codes, 7 calls a second.');
      await k.wait(1700); send(0); await k.wait(1000); send(1); await k.wait(2900); await k.wait(1500);
      if (inn === 2) k.note(`Both customers got their lockers open. The bot got only ${pass} calls in.`, 'good');
      else k.note(mode === 'off' ? 'The bot hogs the gate. Real customers give up and leave.' : mode === 'ip' ? 'Counting by IP: one machine misbehaves and everyone is wrongly blocked.' : 'Give too many tokens and the bot still clogs the gate.', 'bad');
    });
    const setMode = m => { mode = m; layout(); k.run(async () => reset()); };
    setMode('off');

    return {
      fit: { center: [-.05, 1.8, 0], box: [11.2, 3.7, 4], az: .1, pol: 1.1, tall: { box: [11.1, 3.7, 3.4], az: .07, pol: 1.05 } },
      stats: [['in', 'Customers in'], ['bot', 'Bot got in'], ['no', 'Blocked (429)']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Count by', options: [['off', 'No count'], ['ip', 'By IP'], ['key', 'By customer']], value: 'off' },
        { type: 'btn', id: 'go', label: 'Bot attack', main: true },
        { type: 'range', id: 'size', label: 'Tray size', min: 2, max: MAX, value: 5 },
        { type: 'range', id: 'rate', label: 'Refill per second', min: 1, max: 6, value: 1 },
      ],
      hello: 'An and Binh are about to open lockers. Press “Bot attack” and see if they get in.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'off' ? 'Nobody counts. Whoever taps fastest takes the gate.' : v === 'ip' ? 'The station wifi means one IP, so one tray.' : 'A tray per customer, counted by account or partner. Try again.'); }
        if (id === 'go') go();
        if (id === 'size') { size = v; for (let i = 0; i < 3; i++) if (!bot) tok[i] = v; layout(); k.note(`A ${v}-token tray: up to ${v} calls in one burst.`); }
        if (id === 'rate') { rate = v; k.note(`Over time each tray gets at most ${v} calls a second.`); }
      },
      tick(dt, t) {
        if (bot > 0) { bot -= dt; next -= dt; if (next <= 0) { next += .14; send(BOT); } arm.position.y = Y + .82 + Math.abs(Math.sin(t * 22)) * .16; }
        if (mode !== 'off') for (let r = 0; r < 3; r++) {
          if (!used[r]) continue;
          tok[r] = Math.min(size, tok[r] + dt * rate); if (tok[r] === shown[r]) continue; shown[r] = tok[r]; const f = Math.floor(tok[r]);
          for (let i = 0; i < size; i++) chips.set(r * MAX + i, TX(i), Y + ROW[r], RZ + .13, i < f ? 1 : i === f ? (tok[r] - f) * .8 : 0);
        }
        gt -= dt;
        if (gt <= 0 && line.length && P[line[0]].x > GX - .5) {
          const i = line.shift(), p = P[i]; gt = .5; turn = .3; p.st = 3; p.t = 0; p.ax = p.x; p.d = p.w === BOT ? (i * 5 + 1) % 12 : HOME[p.w]; if (p.w === BOT && (p.d === 6 || p.d === 9)) p.d++;
          if (p.w === BOT) { pass++; stats(); }
        }
        if (turn > 0) { turn -= dt; spin.rotation.x -= dt * 7; }
        for (let j = 0; j < 2; j++) if (wait[j] >= 0) { wait[j] += dt; if (wait[j] > 3) { for (let q = 0; q < line.length; q++) if (P[line[q]].w === j) { P[line[q]].late = true; cards.color(line[q], C.steel); } fail(j, 'Gave up'); } }
        if (kick > 0) { kick -= dt; if (kick <= 0) lb[BOT].text('Bot').cls(''); }
        for (let i = 0; i < N; i++) {
          const p = P[i]; if (!p.st) continue; let s = 1; p.t += dt;
          if (p.st === 1) { const q = Math.min(1, p.t / .45); p.x = p.ax + (x0 - p.ax) * q; p.z = p.az * (1 - q); p.y = Y + .95 + (BELT - Y - .95) * q + Math.sin(q * 3.14) * .55; if (q === 1) { p.y = BELT; p.z = 0; arrive(p, i); if (!p.st) continue; } }
          else if (p.st === 2) { const e = GX - .45 - line.indexOf(i) * SP; p.x = Math.min(e, p.x + dt * 5); }
          else if (p.st === 3) {
            const q = Math.min(1, p.t / .6); p.x = p.ax + (DX(p.d) - p.ax) * q; p.z = -.5 * q; p.y = BELT + (DY(p.d) - BELT) * q + Math.sin(q * 3.14) * .3; s = 1 - q * .3;
            if (q === 1) { p.st = 0; cards.hide(i); if (p.w === BOT) { hot[p.d] = .35; doors.color(p.d, C.red); } else if (!p.late) { wait[p.w] = -1; inn++; door(p.d, true); lb[p.w].text(p.w ? 'Binh: done' : 'An: done').cls('good'); k.puff([DX(p.d), DY(p.d), -.3], { color: C.mint, n: 9 }); stats(); } continue; }
          } else { const q = Math.min(1, p.t / .55); p.x = x0 + (AT[p.w][0] - .1 - x0) * q; p.z = (AT[p.w][1] + .5) * q; p.y = BELT + Math.sin(q * 3.14) * .75 - q * .4; s = 1 - q * .6; if (q === 1) { p.st = 0; cards.hide(i); continue; } }
          cards.set(i, p.x, p.y, p.z, s, 0);
        }
        for (let i = 0; i < 12; i++) if (hot[i] > 0) { hot[i] -= dt; if (hot[i] <= 0) doors.color(i, C.sky); }
        k.live = bot > 0 || line.length > 0;
      },
    };
  },
};
