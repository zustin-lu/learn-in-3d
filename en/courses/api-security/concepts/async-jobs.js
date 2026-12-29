export default {
  real: 'The report counter',
  map: [['A door that shuts after 30 seconds', 'Gateway timeout'], ['A numbered claim ticket', '202 Accepted + job id'], ['A worker in the back', 'Queue and worker'], ['The now-serving board', 'Status address: GET /jobs/27']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'You ask me to print a hundred photos. Waiting on your feet is tiring, and the door may shut. So I give you claim ticket 27 and you go sit and play. When the board shows 27, you come and collect.',
  kid: ['Why don\'t you just have me stand and wait?',
    ['If it takes too long the door shuts, you think it broke, you ask again and I print twice.', '“Oh, with a number I won\'t lose my turn!”'],
    ['Because the request will time out, so return 202 with a job id and let a worker do it later.', '“Who\'s Worker?” All correct, but she only needs to hear about a numbered claim ticket.'],
    ['Because with a ticket in your hand the printer runs faster and the photos finish sooner.', '“So two minutes becomes one?” No, printing takes just as long. You don\'t stand waiting, and I don\'t print twice.']],
  gaps: [
    ['How do I know when it\'s done?', 'Watch the board for your number. Or ask me to call you when it\'s done, so you needn\'t keep looking.', 'Pick “Claim ticket”, press “Request report” and watch the board.'],
    ['What if I get impatient and ask again?', 'I see that job is already underway, so I give you the same number and don\'t redo it.', 'Pick “Claim ticket”, press “Request report”: the other two machines stay free.'],
    ['So does every job get a claim ticket?', 'No. For quick jobs, just wait. A ticket makes people come back one more time.', 'Pick “Stand and wait”, then drag “Report takes” down to 10 seconds.'],
  ],
  when: ['Exporting reports, compressing photos, importing huge files', 'Jobs that sometimes outlast the gateway timeout', 'Calls to a slow or flaky third party'],
  cost: ['You must store each job\'s state and clean up old results', 'Callers must add code to check back or receive notices', 'A job may run twice, and workers must cope'],
  numbers: [['Status code when a job is accepted', '202'], ['Nginx default timeout', '60 seconds'], ['AWS REST API gateway, default', '29 seconds']],
  say: 'For jobs over a few seconds I don\'t hold the connection. The API checks permissions, saves the job, queues it and returns 202 with a status address. A worker runs it in the back, and the client polls per Retry-After or gets a webhook. The cost: keeping state, preventing duplicates and catching stuck jobs.',
  deep: [
    ['The job is saved, but the server dies before queuing it?', 'The customer holds a ticket and nobody does the job. Write the job and the pending message in one transaction (outbox), then another process moves messages to the queue. The trap: assuming two commands side by side is safe.'],
    ['How do you stop a job running twice?', 'Caller side: POST takes an Idempotency-Key, and a known key returns the old job id. Worker side: queues usually deliver at least once, so jobs must be safe to rerun, like overwriting exactly one result file per job id.'],
    ['A job fails. What HTTP code does the status page return?', 'Usually still 200, because “how far is the job?” was answered. The body says failed, with the reason and whether to retry. Return 500 here and the client thinks the status page is broken and keeps asking.'],
  ],
  quiz: [
    { q: 'Partner B changes /jobs/27 to /jobs/28 and sees partner C\'s report. How do you fix it?', a: ['Check the job\'s owner on every view', 'Switching job ids to UUIDs is enough', 'Require all calls to use HTTPS'], ok: 0, why: 'Hard-to-guess ids only slow probing, and a leaked URL still opens. HTTPS only covers the road. You must ask: does this job belong to the caller?' },
    { q: 'A report export usually takes 3 seconds, 90 at month end, and gets retried constantly. What should you do?', a: ['Raise the gateway timeout to 120 seconds', 'Ask partners not to retry so much', 'Return 202 and do it in the background'], ok: 2, why: 'A longer timeout holds connections longer, and next year a longer report breaks again. Asking forces nobody. Moved to the back, any length of job won\'t drop the connection.' },
    { q: '500 partners check status every second and the API is about to overload. How to ease load but still report in time?', a: ['Return 403 to anyone who asks too often', 'Send Retry-After and add webhooks', 'Put the result into the 202 response'], ok: 1, why: '403 means no permission, and asking too often is 429. When 202 goes out there\'s no result to include yet. Retry-After says when to ask again, and with webhooks there\'s no need to ask.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [1.85, 3.45, 5.05], MZ = -.75, DUR = [10, 20, 60, 120, 300];
    const say = s => s < 60 ? s + ' s' : s / 60 + ' min';
    k.build([[G.box(5.6, Y, 5, .06), '#f4e3c3', -3.1, Y / 2, 0], [G.box(6, Y, 5, .06), '#d3dfe0', 2.75, Y / 2, 0]]);
    // Quầy có cửa cuốn, quay mặt về phía khách
    const q = k.build([[G.box(2.3, .92, .7, .06), C.white, 0, .46, 0], [G.box(2.6, .12, .95, .04), C.wood, 0, .98, .05], [G.box(1.9, .42, .03, .02), C.blue, 0, .48, .36], [G.box(.16, 3.1, .3, .04), C.blue, -1.27, 1.55, 0], [G.box(.16, 3.1, .3, .04), C.blue, 1.27, 1.55, 0], [G.box(2.8, .56, .56, .07), C.blue, 0, 2.94, .05]]);
    q.position.set(-.95, Y, .1); q.rotation.y = -.7;
    const plate = k.sign('Open for 30 s', 2.4, .42, { bg: C.white, fg: C.navy }); q.add(plate); plate.position.set(0, 2.94, .34);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); q.add(clerk); clerk.position.set(-.25, .5, -.55);
    const N = 11, slat = k.many(G.box(2.38, .15, .06, .02), N, { color: '#aab6b0' }); q.add(slat.mesh);
    const shut = f => { for (let i = 0; i < N; i++) { const y = 2.68 - f * 1.6 + .07 + i * .15; slat.set(i, 0, y, .12, y < 2.74 ? 1 : 0); } };
    slat.color(0, C.yellow);
    const late = k.sign('Time\'s up', 1.5, .55, { bg: C.red, fg: '#fff' }); q.add(late); late.position.set(0, 1.95, .2);
    // Bảng báo và ghế chờ
    const board = k.build([[G.box(2.5, 1.5, .12, .06), C.dark, 0, 2.25, 0], [G.cyl(.06, .06, 1.6, 10), C.steel, -.9, .8, 0], [G.cyl(.06, .06, 1.6, 10), C.steel, .9, .8, 0]]); board.position.set(-4.15, Y, -1.75); board.rotation.y = .16;
    const face = k.sign('', 2.3, .95, { bg: 'none', fg: '#fff' }), bar = k.mesh(G.box(2.1, .14, .04, .02), C.yellow, { emissive: C.yellow, glow: .35 }); board.add(face, bar); face.position.set(0, 2.36, .08); bar.position.set(0, 1.72, .08);
    const seat = k.build([[G.box(2.2, .12, .6, .04), C.wood, 0, .42, 0], [G.box(2.2, .5, .1, .03), C.wood, 0, .8, -.28], [G.box(.1, .4, .5, .02), C.woodDark, -.9, .2, 0], [G.box(.1, .4, .5, .02), C.woodDark, .9, .2, 0]]); seat.position.set(-4.15, Y, -.55); seat.rotation.y = .16;
    const me = k.person(C.orange, { hat: 'cap', hatColor: C.yellow }), AT = [-2.55, Y, 1.35], SIT = [-3.85, Y + .36, -.42];
    // Ba máy làm báo cáo và ba người thợ
    const mac = X.map(x => { const g = k.build([[G.box(1.3, 1.02, 1.05, .08), C.white, 0, .51, 0], [G.box(1.16, .26, .9, .06), C.purple, 0, 1.13, 0], [G.box(1, .05, .16, .02), C.dark, 0, 1.25, 0], [G.box(.62, .34, .04, .02), C.dark, -.2, .62, .52], [G.box(.5, .06, .02, .01), C.mint, -.2, .68, .55, { f: 'glow' }], [G.box(.32, .06, .02, .01), C.yellow, -.29, .56, .55, { f: 'glow' }], [G.cyl(.15, .15, .08, 20), C.yellow, .38, .62, .53, { rx: Math.PI / 2 }]], 'may-bao-cao'); g.position.set(x, Y, MZ); return g; });
    const man = X.map(x => { const p = k.person(C.blue, { hat: 'hard' }); p.position.set(x + .32, Y, .5); p.rotation.y = -.35; return p; });
    const doc = X.map(() => k.sign('November\nreport', 1, 1.05, { bg: '#fffaf0', fg: C.navy }));
    const slip = k.sign('November', .95, .42, { bg: C.yellow, fg: C.navy }), tick = k.sign('Ticket\n27', .72, .62, { bg: C.yellow, fg: C.navy });
    const lost = k.label([X[1], 3.15, MZ], 'Three identical copies, nobody takes them', { tone: 'hot' }).show(false);

    let mode = 'wait', D = 120, stand = 0, busy = 0, got = 0; const prog = [0, 0, 0];
    k.explain(q, 'Job counter', () => mode === 'wait' ? 'keeps the customer standing there until the report is ready, or 30 seconds pass.' : 'notes the job, hands out a numbered ticket and serves the next person.', { y: 3.4 });
    const bl = k.explain(board, 'Status board', () => mode === 'wait' ? 'not there yet, so customers can\'t tell where their job is.' : 'shows how far your job is. Only the ticket\'s owner can see it.', { y: 3.15 });
    const ml = k.explain(mac[1], 'Three report machines', 'the company has only three. If all are busy, others wait.', { y: 1.6 });
    k.explain(me, 'Speedy', 'a partner who needs the November report to pay its drivers.', { y: -.78 });
    const stats = () => { k.stat('stand', stand ? stand + ' s' : '0', stand > 30 ? 'bad' : stand === 1 ? 'good' : ''); k.stat('busy', busy + '/3', busy > 1 ? 'bad' : ''); k.stat('got', got, got ? 'good' : stand > 29 ? 'bad' : ''); };
    const paint = () => { let on = 0; doc.forEach((d, i) => { d.visible = prog[i] > 0; if (d.visible) on = 1; d.position.set(X[i], Y + .66 + Math.min(1, prog[i]) * 1.1, MZ); }); ml.show(!on); };
    const show = (t, p, c) => { face.set(t); bar.visible = p > 0; bar.scale.x = Math.max(.01, p); bar.position.x = -1.05 * (1 - p); bar.material.color.set(c || C.yellow); bar.material.emissive.set(c || C.yellow); };
    const reset = () => { stand = busy = got = 0; prog.fill(0); paint(); shut(0); doc.forEach(d => d.scale.setScalar(1)); me.position.set(...AT); me.rotation.y = 1.75; slip.visible = tick.visible = false; lost.show(late.visible = false); show('No jobs\nyet', 0); stats(); };
    const give = async i => { slip.visible = true; slip.position.set(-1.6, Y + 1.6, .9); await k.hop(slip, { x: X[i], y: Y + 1.5, z: MZ + .3 }, .9, 520); slip.visible = false; k.puff([X[i], Y + 1.5, MZ], { color: C.yellow, n: 6 }); busy++; stats(); };
    const take = async i => { prog[i] = 1; paint(); const d = doc[i]; k.move(d, { s: .7 }, 800); await k.hop(d, { x: me.position.x + .55, y: me.position.y + .85, z: me.position.z + .35 }, 1.2, 800); got = 1; busy = 0; stats(); k.puff(d.position, { color: [C.mint, C.yellow], n: 12 }); };

    const waiting = async () => {
      for (let r = 0; r < 3; r++) {
        k.note(r ? `Thinking it broke, they ask again. Machine ${r + 1} makes an identical copy!` : 'Speedy asks for a report and waits at the counter. Machine 1 starts.', r ? 'bad' : '');
        await give(r); const s0 = stand, p0 = [...prog], T = Math.min(30, D);
        await k.tween(r ? 1050 : 1700, t => { shut(t * T / 30); stand = s0 + Math.round(t * T); for (let i = 0; i <= r; i++) prog[i] = Math.min(1, p0[i] + Math.max(.02, t * T / D)); paint(); stats(); }, k.ease.lin);
        if (D <= 30) { await take(0); shut(0); k.note(`Done in ${D} seconds, before the door shut. For quick jobs, waiting is fine.`, 'good'); return; }
        late.visible = true; k.puff([-1.6, Y + 1.2, .9], { n: 10 }); k.note('30 seconds are up and the door shuts. The report is still half done.', 'bad'); await k.shake(me, r ? 500 : 1000, .04);
        if (r < 2) { late.visible = false; await k.tween(260, t => shut(1 - t)); }
      }
      const p0 = [...prog]; await k.tween(900, t => { for (let i = 0; i < 3; i++) prog[i] = p0[i] + (1 - p0[i]) * t; paint(); });
      lost.show(true); k.note(`Stood ${stand} seconds, three machines on one job, still empty-handed.`, 'bad');
    };
    const ticket = async () => {
      k.note('Speedy asks for a report. The counter notes it and hands it to a worker.'); await give(0); prog[0] = .02; paint();
      tick.visible = true; tick.position.set(-1.6, Y + 1.5, .9); stand = 1; stats(); show('Ticket 27\nworking', .02); k.note('One second later you hold ticket 27 (code 202). No standing around.', 'good');
      await k.hop(tick, { x: AT[0] + .5, y: Y + 1, z: AT[2] + .35 }, .7, 520); await k.wait(350);
      const p = { ...me.position }; me.rotation.y = -2; await k.tween(800, t => { me.position.set(p.x + (SIT[0] - p.x) * t, Y + (t > .8 ? (t - .8) * 5 * .36 : 0), p.z + (SIT[2] - p.z) * t); tick.position.set(me.position.x + .5, me.position.y + .75, me.position.z + .3); }); me.rotation.y = .25;
      const run = (a, b, ms) => k.tween(ms, t => { prog[0] = a + (b - a) * t; paint(); show('Ticket 27\nworking', prog[0]); }, k.ease.lin);
      k.note('A worker does it in the back. Check the board for progress.'); await run(.02, .5, 1500);
      k.note('Impatient, they ask again: this job exists, it\'s still ticket 27.', 'good'); k.shake(tick, 700, .05); k.send(k.path([[-3.5, Y + 1.2, -.4], [-1.5, Y + 1.7, .7]], { lift: .8 }), { color: C.yellow, speed: 7 }); await run(.5, 1, 1500);
      show('Ticket 27\ndone', 1, C.mint); k.puff([-4.1, 2.6, -1.5], { color: C.mint, n: 12 }); k.note('The board says done. Ticket 27\'s real owner can collect the report.'); await k.wait(500); tick.visible = false; await take(0);
      k.note(D > 30 ? '1 second at the counter, one machine working, two free for others.' : `A ticket for a ${D}-second job is a bit fussy. Just wait.`, D > 30 ? 'good' : '');
    };
        const go = () => k.run(async () => { reset(); await (mode === 'wait' ? waiting() : ticket()); });
    const setMode = m => { mode = m; const g = m === 'wait' ? 'ghost' : null; k.state(board, g); face.visible = m !== 'wait'; bl.text(m === 'wait' ? 'No board yet' : 'Status board'); plate.set(m === 'wait' ? 'Open for 30 s' : 'Ticket handed out', m === 'wait' ? C.white : C.yellow); k.run(async () => reset()); };
    setMode('wait');

    return {
      fit: { center: [.05, 1.5, 0], box: [11.5, 3.5, 4.4], az: -.2, pol: 1.13, tall: { box: [11.4, 3.3, 3.6], az: -.14, pol: 1.08 } },
      stats: [['stand', 'Stands at counter'], ['busy', 'Busy machines'], ['got', 'Gets it after']],
      controls: [
        { type: 'seg', id: 'mode', options: [['wait', 'Stand and wait'], ['tick', 'Claim ticket']], value: 'wait' },
        { type: 'btn', id: 'go', label: 'Request report', main: true },
        { type: 'range', id: 'dur', label: 'Report takes', min: 0, max: 4, value: 3, format: v => say(DUR[v]) },
      ],
      hello: 'The monthly report takes 2 minutes. Press “Request report” to see if the customer can wait.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'wait' ? 'The customer must stand at the counter until it\'s done.' : 'The counter hands out a numbered ticket and works later. Ask again.'); }
        if (id === 'dur') { D = DUR[v]; k.run(async () => reset()); k.note(D > 30 ? `The report takes ${say(D)}, longer than the 30 seconds the door stays open.` : `The report takes ${say(D)}, done before the door shuts.`); }
        if (id === 'go') go();
      },
      tick(dt, t) { for (let i = 0; i < 3; i++) man[i].children[0].position.y = prog[i] > 0 && prog[i] < 1 ? Math.abs(Math.sin(t * 7 + i)) * .07 : 0; },
    };
  },
};
