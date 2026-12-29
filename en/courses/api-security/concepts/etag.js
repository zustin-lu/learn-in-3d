// Hai nhân viên cùng cầm bản chép của một tờ giá. Không số bản: người sau đè mất người trước. Có số bản: nộp bản cũ bị mời đọc lại.
export default {
  real: 'The price sheet at the counter',
  map: [['A version number stamped on it', 'ETag, often a version column'], ['“I edited version 7”', 'Header If-Match: "7"'], ['Old version? Read it again', '412 Precondition Failed'], ['The later save wipes the earlier', 'Lost update']],
  plain: 'Two kids copy the same sheet to edit it. Whoever hands in second wipes out the first one\'s writing. So the sheet gets a number stamped on it. Hand in an old number and I say: read the new sheet and edit again, please.',
  kid: ['Why not make the second kid wait till the first is done?',
    ['Because if the first kid wanders off with the sheet, the whole class waits forever.', '“Yeah, if they doze off we\'re stuck!”'],
    ['Because holding a lock long causes a jam, while optimistic locking holds no lock.', '“Opti-what?” Correct, but all big names. Tell the story of a kid who takes the sheet and wanders off.'],
    ['Because whoever hands in second always edits better, so just keep the second sheet.', '“So the first kid\'s writing is just gone?” Second only means later, not more right.']],
  gaps: [
    ['If there\'s no number, who loses out?', 'The one who handed in first. Their writing vanishes and nobody notices, not even the second.', 'Pick “No version”, press “Both edit” and watch the “Small” line.'],
    ['They edited two different lines. Why is one still asked to reread?', 'Because the number is for the whole sheet, so I can\'t tell who changed which line. Split each line into its own sheet to fix that.'],
    ['Does that number help with anything else?', 'Yes. Ask “is 7 still new?” and if so, keep using your copy without copying again.', 'Pick “With version”, then press “Reread price sheet”.'],
  ],
  when: ['Many people editing one thing: prices, profiles, settings', 'Opened, edited for minutes, then saved', 'Apps rereading rarely changed data: send If-None-Match, get 304 if unchanged'],
  cost: ['The app must keep the version and handle 412', 'Under heavy contention you keep getting rejected and retrying', 'Every write path must bump the version, miss one and there\'s a gap'],
  numbers: [['Saving an old version', '412'], ['If-Match required but missing', '428'], ['Rereading unchanged data', '304']],
  say: 'If two people read, then save, the later one silently wipes the earlier. I return an ETag on read and require it in If-Match on save. On mismatch I return 412, so the app rereads and merges. No lock is held, so it suits low contention. Under heavy contention I use a conditional add or subtract statement, or a short lock.',
  deep: [
    ['How do you write it in the database with no gap?', 'Put check and write in one UPDATE: bump version, where id and version match what the client read. No rows changed means someone edited first (412) or it was deleted (404). Reading the version and comparing in code leaves a gap between compare and write.'],
    ['The app gets 412. What next?', 'Read the new version and compare first: maybe your last save went through and only the reply was lost. If not, merge your changes: different fields merge automatically, same field means asking the user. Don\'t just grab the new ETag and resend the old content, that overwrites as if there were no ETag.'],
    ['How do strong and weak ETags differ?', 'Strong means byte-for-byte identical. Weak (W/ prefix) only says the content is equivalent. If-Match needs strong, so a weak ETag always fails. A common trap: nginx or a CDN compresses the response and weakens the ETag, so reads work but every save gets 412. Fix: put the version in the response body too, and have the app use that in If-Match.'],
  ],
  quiz: [
    { q: 'Binh saves a customer\'s new phone number. Chi had the profile open from before, saves a note, and the old number comes back. How do you stop it?', a: ['Require the version on save, return 412 on mismatch', 'Make Chi\'s screen autosave every 5 seconds', 'Compare save times and keep whichever arrives last'], ok: 0, why: 'Chi saved the whole profile from an old copy without knowing. Autosaving more just overwrites sooner. Keeping the last arrival is exactly what just happened.' },
    { q: 'To handle 412, a colleague wrote: get the new ETag and resend the old content unchanged. Result?', a: ['412 forever, since the content hasn\'t changed', 'It saves, and both people\'s edits survive', 'It saves, but wipes the recent edit'], ok: 2, why: 'The server compares only versions, not content. The version now matches so it saves, but the content still comes from the old copy. Merge your changes into the new version, then send.' },
    { q: 'At rush hour, 500 people decrement one stop\'s “free lockers” count. With versions they keep getting rejected. Switch to what?', a: ['Let them retry up to 50 times before an error', 'One direct subtract statement, only if any are free', 'Just drop the version check during rush hour'], ok: 1, why: 'Subtracting straight in the database needs no read first, so there\'s no stale copy. More retries only worsen the jam. Dropping the check rents out more lockers than you have.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, OLD = ['Small $10', 'Large $20'], BIN = 'Small $12', CHI = 'Large $25', MY = Y + 2;
    k.platform(10.3, 4.5, '#e8dfc6', Y);
    // Dãy tủ phía sau cho ra dáng một quầy Tủ Nhỏ
    k.build(() => { const p = [[G.box(9.2, 3.1, .7, .05), C.navy, 0, 1.6, 0], [G.box(9.4, .14, .85, .04), C.wood, 0, 3.2, 0]]; for (let i = 0; i < 16; i++) { const x = -3.99 + (i % 8) * 1.14, y = .88 + (i / 8 | 0) * 1.44; p.push([G.box(1.04, 1.34, .06, .03), i % 5 === 2 ? C.sky : '#cfd8cb', x, y, .36], [G.box(.07, .28, .06, .02), C.steel, x + .36, y, .41]); } return p; }).position.set(0, Y, -1.75);
    // Một tờ giá: giấy, hai dòng chữ, con dấu số bản
    const sheet = w => {
      const h = w * .92, g = k.build([[G.box(w, h, .05, .03), C.paper, 0, 0, 0], [G.box(w * .9, .03, .02, .008), '#cfc3a4', 0, h * .02, .03]]), L = [0, 1].map(i => { const s = k.sign('', w * .86, h * .27, { bg: 'none' }); g.add(s); s.position.set(0, h * (.18 - i * .3), .035); return s; });
      const no = k.sign('', w * .46, h * .2, { bg: C.blue, fg: '#fff' }); g.add(no); no.position.set(w * .3, h * .43, .05); g.L = L; g.no = no; g.v = 7; g.t = [...OLD];
      g.put = (i, t, bg = 'none', fg) => { g.t[i] = t; L[i].set(t, bg, fg); return g; }; g.stamp = (v, bg) => { g.v = v; no.set('ver. ' + v, bg); return g; }; return g;
    };
    const board = k.build([[G.box(3.4, 3.4, .12, .06), C.woodDark, 0, 0, 0], [G.box(3.2, 3.2, .04, .03), C.dark, 0, 0, .06]]); board.position.set(0, Y + 2.2, -1.05);
    const main = sheet(2.85); main.position.set(0, MY, -.93); const head = k.sign('RENTAL PRICES', 1.7, .4, { bg: 'none', fg: '#fff' }); head.position.set(-.6, Y + 3.6, -.95);
    // Con dấu đóng số bản
    const seal = k.build([[G.cyl(.3, .32, .2, 24), C.blue, 0, 0, 0, { rx: Math.PI / 2 }], [G.cyl(.09, .14, .4, 16), C.wood, 0, 0, .28, { rx: Math.PI / 2 }], [G.sph(.17), C.wood, 0, 0, .52]]), SEAL = [2.25, Y + 2.75, -.6];
    // Hai nhân viên, mỗi người một giá đỡ
    const X = 3.2, Z = .7, EY = Y + 1.32, mk = (dir, color, o, name) => {
      const p = k.person(color, o); p.position.set(dir * (X + 1.32), Y, Z - .1); p.rotation.y = -dir * .5; p.scale.setScalar(1.15);
      const e = k.build([[G.box(1.95, 1.8, .08, .04), C.wood, 0, 1.2, -.08, { rx: -.12 }], [G.box(1.95, .1, .24, .03), C.woodDark, 0, .4, .08], [G.box(.1, .42, .1, .02), C.woodDark, -.7, .2, .05], [G.box(.1, .42, .1, .02), C.woodDark, .7, .2, .05], [G.box(.1, 1.3, .1, .02), C.woodDark, 0, .55, -.45, { rx: .35 }]]); e.position.set(dir * X, Y, Z);
      const s = sheet(1.7); s.home = [dir * X, EY, Z + .06]; return { p, e, s, name, dir };
    };
    const binh = mk(-1, C.blue, { hat: 'cap', hatColor: C.yellow }, 'Binh'), chi = mk(1, C.orange, { hair: '#5a3a2a' }, 'Chi'), ask = k.sign('', .95, .44, { bg: C.sky }); ask.visible = false;

    let mode = 'no', lost = 0, again = 0;
    const cmp = k.label([0, Y + 4.4, -.9], '', { tone: 'hot' }).show(false);
    const bl = k.explain(board, 'Shared board (server)', () => mode === 'no' ? 'accepts any sheet over the old one, never asking when it was copied.' : 'only accepts a sheet with the same version as the posted one.', { y: 1.85 });
    for (const w of [binh, chi]) k.explain(w.p, w.name, `copy the price sheet, edit one line, then hand the whole sheet back.`, { y: 1.42 });
    const sl = k.explain(seal, 'Stamp', 'after each save, stamps a new version on the price sheet.', { y: .82, x: .75 });
    k.tap(main, () => k.note(mode === 'no' ? 'This price sheet has no version, so nobody knows their copy is old.' : `The posted sheet is version ${main.v}.`));
    const stats = () => { k.stat('ver', mode === 'no' ? 'no number' : 'ver. ' + main.v); k.stat('lost', lost, lost ? 'bad' : ''); k.stat('again', again, again ? 'warn' : ''); };
    const fly = (o, to, s, ms, lift = .7) => { const a = o.position.clone(), s0 = o.scale.x; return k.tween(ms, t => { o.position.set(a.x + (to[0] - a.x) * t, a.y + (to[1] - a.y) * t + Math.sin(t * Math.PI) * lift, a.z + (to[2] - a.z) * t); o.scale.setScalar(s0 + (s - s0) * t); }); };
    const FRONT = [0, MY - .62, -.35], SIDE = [-.45, MY + 1.13, -.6];
    // Chép bảng chung về giá đỡ của một người
    const copy = async (w, ms = 750) => { const s = w.s; s.position.set(0, MY, -.8); s.scale.setScalar(1.6); s.visible = true; [0, 1].forEach(i => s.put(i, main.t[i])); s.stamp(main.v); s.no.visible = mode !== 'no'; await fly(s, s.home, 1, ms); };
    const edit = async (w, i, t) => { k.shake(w.p, 500, .05); await k.wait(350); w.s.put(i, t, C.yellow); k.puff([w.s.home[0], EY + .1, Z + .3], { color: C.yellow, n: 6 }); };
    const save = async (w, i) => { // dán đè cả tờ lên bảng
      [0, 1].forEach(j => { const back = w.s.t[j] === OLD[j] && main.t[j] !== OLD[j]; main.put(j, w.s.t[j], back ? C.red : j === i ? C.mint : 'none', back || j === i ? '#fff' : undefined); }); w.s.visible = false;
      if (mode === 'no') return; await k.move(seal, { x: main.position.x + .86, y: MY + 1.13, z: -.72 }, 260, k.ease.in); main.stamp(main.v + 1, C.mint); stats(); k.puff([.86, MY + 1.1, -.7], { color: C.mint, n: 8 }); await k.move(seal, { x: SEAL[0], y: SEAL[1], z: SEAL[2] }, 320);
    };
    const reset = () => {
      lost = again = 0; OLD.forEach((t, i) => { main.put(i, t); for (const w of [binh, chi]) w.s.put(i, t); }); main.stamp(7, C.blue); main.no.visible = mode !== 'no';
      for (const w of [binh, chi]) { w.s.visible = false; w.s.stamp(7, C.blue); k.state(w.e, null); w.p.position.set(w.dir * (X + 1.32), Y, Z - .1); } seal.position.set(...SEAL); ask.visible = false; cmp.show(false); stats();
    };

    const both = () => k.run(async () => {
      const ver = mode === 'ver'; reset(); k.note(ver ? 'Binh and Chi copy the price sheet. Both copies are stamped “version 7”.' : 'Binh and Chi both copy the price sheet to edit.'); await Promise.all([copy(binh), copy(chi)]);
      k.note('Binh changes the small locker to $12. Chi changes the large one to $25.'); await Promise.all([edit(binh, 0, BIN), k.wait(300).then(() => edit(chi, 1, CHI))]); await k.wait(700);
      k.note(ver ? 'Binh hands in first: copy says 7, board says 7, so it\'s accepted.' : 'Binh hands in first and the board shows $12.', ver ? 'good' : ''); await fly(binh.s, FRONT, 1.3, 700); if (ver) { cmp.text('ver. 7 = ver. 7').cls('good').show(true); await k.wait(350); } await save(binh, 0); await k.wait(350); cmp.show(false);
      k.note('Now Chi\'s turn. That copy still has the old small locker price.'); await fly(chi.s, FRONT, 1.3, 750);
      if (!ver) { await save(chi, 1); lost = 1; stats(); k.puff([0, Y + 2.4, -.6], { color: C.red, n: 14 }); k.note('Binh\'s $12 is gone. Nobody saw an error.', 'bad'); await k.shake(binh.p, 700, .08); return; }
      cmp.text('412: ver. 7 ≠ ver. 8').cls('hot').show(true); again = 1; stats(); chi.s.no.set('ver. 7', C.red); k.note('Chi\'s copy is version 7 but the board is at 8: rejected, read it again.', 'bad'); await k.shake(chi.s, 450, .08); await fly(chi.s, chi.s.home, 1, 600); await k.wait(450); cmp.show(false);
      chi.s.no.set('ver. 7', C.blue); k.note('Chi rereads version 8, sees Binh\'s $12, then redoes the other line.'); await copy(chi, 650); await edit(chi, 1, CHI); await k.wait(350);
      await fly(chi.s, FRONT, 1.3, 650); cmp.text('ver. 8 = ver. 8').cls('good').show(true); await save(chi, 1); main.put(0, BIN, C.mint, '#fff'); k.note('Version 9 has both Binh\'s $12 and Chi\'s $25.', 'good'); await k.wait(900); cmp.show(false);
    });
    // Đọc lại: có số bản thì chỉ hỏi "còn mới không"
    const reread = () => k.run(async () => {
      reset(); await copy(chi, 600);
      if (mode === 'no') { k.note('Later Chi wants to check the price. With no version, that means recopying the sheet.'); await k.wait(700); await copy(chi, 1100); k.note('Copied the whole sheet again, and not one word differs.', 'bad'); return; }
      const h = [chi.s.home[0] - .75, EY + 1.12, Z + .3]; k.note('Later Chi just asks: “I have version 7, is it still current?”'); ask.set('ver. 7?', C.yellow); ask.visible = true; ask.scale.setScalar(1); ask.position.set(...h); await fly(ask, SIDE, 1, 800);
      ask.set('304', C.mint, '#fff'); await k.wait(350); await fly(ask, h, 1, 800); k.note('304: nothing changed, Chi keeps using the same copy. No recopying.', 'good');
    });
    const setMode = m => { mode = m; k.state(seal, m === 'no' ? 'ghost' : null); sl.text(m === 'no' ? 'No stamp' : 'Stamp'); k.run(async () => reset()); };
    setMode('no');

    return {
      fit: { center: [0, 2.15, -.1], box: [10, 4.5, 3.4], az: .1, pol: 1.2, tall: { box: [9.8, 4.4, 2.4], az: .05, pol: 1.18 } },
      stats: [['ver', 'Shared board'], ['lost', 'Lost edits'], ['again', 'Asked to reread']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'No version'], ['ver', 'With version']], value: 'no' },
        { type: 'btn', id: 'both', label: 'Both edit', main: true },
        { type: 'btn', id: 'read', label: 'Reread price sheet' },
      ],
      hello: 'Binh and Chi edit one price sheet. Press “Both edit” and see what\'s left.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'ver' ? 'The sheet is stamped with a version, which must match on return. Let the two edit again.' : 'The sheet has no number. Whoever hands in last wins.'); } if (id === 'both') both(); if (id === 'read') reread(); },
      tick(dt, t) { binh.p.children[0].position.y = Math.abs(Math.sin(t * 2)) * .025; chi.p.children[0].position.y = Math.abs(Math.sin(t * 2 + 1)) * .025; },
    };
  },
};
