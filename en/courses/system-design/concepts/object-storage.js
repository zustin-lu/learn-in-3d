// Nhét ảnh vào database, hay gửi ảnh vào kho riêng và chỉ giữ phiếu.
export default {
  real: 'Storage warehouse',
  map: [['Huge warehouse, numbered bays', 'Object storage (S3)'], ['Stored item', 'Photos, video, files'], ['Claim slip', 'Path in the database'], ['5-minute warehouse pass', 'Presigned URL']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Cram a whole fridge into a small record cabinet and there\'s no room left. So big things go to a roomy warehouse, and the book just keeps a slip with the bay number.',
  kid: ['Why not keep photos with the book, so they\'re easy to find?',
    ['Because photos are heavy. Stuff them in and the book bloats, slow every time you open it.', '“The book gets so fat you can\'t carry it!”'],
    ['Because storing blobs in the database eats IOPS and makes backups and replication slow.', '“Is a blob a monster?” Correct, but Na doesn\'t see what\'s heavy. Talk about the book getting fat.'],
    ['Because kept together, the photos would fade and slowly become impossible to see.', '“Do phone photos fade too?” They don\'t. Photos are just much heavier than text.']],
  gaps: [
    ['How do you view the photo again?', 'Check the bay number on the slip in the book, then fetch it from that bay.', 'Pick “Separate storage”, then press “View photo”.'],
    ['Do I have to lug a big wardrobe past the counter?', 'No. The counter gives you a pass, you carry it straight to the warehouse, and the counter rests.', 'Press “Direct upload pass”.'],
    ['What if someone else picks up the pass?', 'It opens only one bay for a few minutes. After that it\'s just scrap paper.'],
  ],
  when: ['Photos, video, PDFs, backups, logs', 'Files read whole and rarely changed partway', 'You need cheap storage that grows without limit'],
  cost: ['Slower than a disk inside the machine', 'You can\'t query inside the files', 'Deleting a DB row means cleaning up orphan files'],
  numbers: [['File storage, 1 TB per month', '~23 $'], ['Database disk, 1 TB per month', '~115 $'], ['S3\'s stated durability', '11 nines']],
  say: 'Photos go in object storage like S3, and the database keeps only the path. The client gets a presigned URL and uploads straight to S3, so the server never relays heavy files.',
  deep: [
    ['What is a presigned URL?', 'A signed, short-lived link to upload or download exactly one file. Users need none of your keys, and the server never touches the file.'],
    ['How do you upload very large files?', 'Use multipart upload: split into parts, send in parallel, and resend only the part that failed.'],
    ['How do you protect private photos?', 'Keep the bucket private. The server checks permission, then hands out a URL that expires in minutes.'],
  ],
  quiz: [
    { q: 'An app lets users upload 500 MB videos. What\'s easiest on the server?', a: ['The client sends to the server, which forwards it', 'The client gets a presigned URL and uploads directly', 'Store the video as a column in the database'], ok: 1, why: 'Heavy files go straight from client to storage. The server only checks permission and issues the pass.' },
    { q: 'Why not keep photos right in the database?', a: ['It bloats, backups drag, photos eat RAM', 'A database can\'t store binary data at all', 'Photos kept in a database slowly fade out'], ok: 0, why: 'It works, but it\'s costly and slows down everything else the database does.' },
    { q: 'The file uploads but the database write fails. What happens?', a: ['The database finds and deletes the file itself', 'Both sides roll back to how they were before', 'An orphan file sits there with nothing pointing to it'], ok: 2, why: 'The two don\'t share a transaction. You need a regular cleanup job or a rule that deletes temp files.' },
  ],

  demo(k) {
    const { G, C } = k, SRV = -2.35, DB = [.15, -1.5], WX = 4;
    k.platform(13, 6, '#e9d3ae', .14);
    // Quầy tiếp nhận (máy chủ), database, kho
    const desk = k.build([[G.box(1.5, .95, .9, .06), C.white, 0, .48, 0], [G.box(1.66, .1, 1.05, .04), C.blue, 0, 1, 0], [G.box(.5, .36, .05, .02), C.dark, .35, 1.26, -.1, { rx: -.15 }], [G.box(.44, .3, .02, .01), C.sky, .35, 1.265, -.066, { rx: -.15, f: 'glow' }]]); desk.position.set(SRV, .14, 0);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); clerk.position.set(SRV - .1, .14, -.95);
    const db = k.database({ r: .6 }); db.position.set(DB[0], .14, DB[1]);
    const shed = [[G.box(3.9, .1, 2.9, .04), C.steel, WX, .2, -1], [G.box(3.9, 3.2, .1, .03), '#f1eee4', WX, 1.8, -2.4], [G.box(.12, 3.2, 1.7, .03), C.orange, WX - 1.92, 1.8, -1.6], [G.box(.12, 3.2, 1.7, .03), C.orange, WX + 1.92, 1.8, -1.6], [G.box(4.2, .14, 2.1, .04), C.orange, WX, 3.46, -1.5]];
    for (let r = 0; r < 4; r++) shed.push([G.box(3.75, .07, 1.2, .02), '#8a9c95', WX, .32 + r * .78, -1.75]);
    const house = k.build(shed), slot = i => [WX - 1.55 + (i % 6) * .62, .36 + (i / 6 | 0) * .78, -1.6];
    const taken = [0, 1, 2, 3, 5, 6, 8, 9, 10, 12, 14, 15, 17, 18, 20, 21], free = [13, 7, 16, 11, 4, 19, 22, 23];
    const boxes = k.many(G.box(.5, .5, .7, .04), 24); taken.forEach((s, i) => { const p = slot(s); boxes.set(s, p[0], p[1] + .25, p[2]).color(s, [C.wood, '#c98d55', '#e8bd8f'][i % 3]); });
    // Ảnh: khung tranh phong cảnh
    const pic = () => { const g = k.build([[G.box(.95, .74, .08, .03), C.purple, 0, .37, 0], [G.box(.82, .58, .03, .01), C.sky, 0, .39, .04], [G.cone(.24, .3, 4), '#23b57f', -.14, .29, .06, { sz: .15 }], [G.cone(.17, .22, 4), '#0b8f63', .16, .25, .065, { sz: .15 }], [G.cyl(.07, .07, .02, 18), C.yellow, .25, .53, .06, { rx: Math.PI / 2 }]], 'photo'); g.visible = false; return g; };
    const pics = [pic(), pic(), pic()], slip = k.sign('slip: bay 13', .72, .34, { bg: C.yellow, fg: C.navy }); slip.visible = false;
    const user = k.person('#ff6b8f'), U = [-5.2, .6]; user.position.set(U[0], .14, U[1]); user.rotation.y = 1.3;
    k.explain(desk, 'Server', 'takes requests and checks permissions. Heavy files through here jam it.', { y: 1.8, x: -.15 });
    const dbL = k.explain(db, 'Database', () => s3 ? 'keeps only the slip: file name, owner, path.' : 'is holding whole photo files, so it bloats.', { y: 1.85 });
    const wL = k.explain(house, 'File storage', 'cheap, nearly endless. Each file sits in a named bay.', { x: WX, y: 3.75, z: -1.5 });

    let s3 = false, n = 0, kept = 0;
    const mb = v => v < 1 ? `+${Math.round(v * 1000)} KB` : `+${Math.round(v)} MB`;
    const paint = () => { const s = s3 ? 1 : 1 + Math.min(n, 9) * .065; db.scale.setScalar(s); db.userData.s0 = s; dbL.y = 1.85 * s; dbL.k = ''; const hot = !s3 && n >= 6; k.state(db, hot ? 'hot' : null); dbL.cls(hot ? 'hot' : ''); k.stat('db', n ? mb(s3 ? n * .001 : n * 5) : '0', !n ? '' : s3 ? 'good' : 'bad'); };
    const clear = () => { pics.forEach(p => { p.visible = false; p.scale.setScalar(1); p.rotation.set(0, 0, 0); }); slip.visible = false; user.position.set(U[0], .14, U[1]); user.rotation.y = 1.3; paint(); };
    const show = (p, x, y, z, s = 1) => { p.visible = true; p.position.set(x, y, z); p.scale.setScalar(s); };
    const setMode = v => k.run(async () => { s3 = v; n = kept = 0; k.state(house, s3 ? null : 'ghost'); boxes.mesh.visible = s3; free.forEach(s => boxes.hide(s)); wL.text(s3 ? 'File storage' : 'No warehouse yet'); clear(); k.stat('srv', '0'); k.stat('cost', s3 ? '~23 $' : '~115 $', s3 ? 'good' : 'bad'); });
    const store = async (p, i) => { const s = free[(kept + i) % free.length], [x, y, z] = slot(s); await k.hop(p, { x, y: y + .02, z: z + .3 }, 1.1, 800); k.puff([x, y + .3, z + .5], { n: 6, color: C.mint }); return s; };
    const upload = () => k.run(async () => {
      clear(); k.note(s3 ? 'The photo goes to the warehouse, the database only gets a small slip.' : 'Each photo is ~5 MB, passing through the server into the database.');
      await Promise.all(pics.map(async (p, i) => {
        await k.wait(i * 480); show(p, U[0] + .3, 1.35, U[1] + .1, .9); await k.hop(p, { x: SRV, y: 1.3, z: .2 }, .6, 620); k.stat('srv', `${(i + 1) * 5} MB`, 'bad');
        if (s3) { await store(p, i); slip.visible = true; slip.position.set(SRV, 1.5, .2); await k.hop(slip, { x: DB[0], y: 1.7, z: DB[1] + .4 }, .6, 420); slip.visible = false; n++; paint(); }
        else { await k.hop(p, { x: DB[0], y: 1.75, z: DB[1] + .1 }, .9, 620); await k.move(p, { y: .9, s: .15 }, 260); p.visible = false; n++; paint(); await k.shake(db, 260, .06); }
      })); kept += s3 ? 3 : 0;
      k.note(s3 ? `Photos in storage: ${n}, yet the database grew only ${n} KB.` : n >= 6 ? 'A bloated database: slow backups, RAM full of photos, other queries crawl.' : `The database grew ${n * 5} MB just for ${n} photos. Send more and see.`, s3 ? 'good' : 'bad');
    });
    const view = () => k.run(async () => {
      clear(); const p = pics[0];
      if (!s3) { k.note('To show a photo, the database has to haul the whole file out…'); show(p, DB[0], .9, DB[1] + .1, .2); await k.move(p, { y: 1.75, s: 1 }, 420); await k.hop(p, { x: SRV, y: 1.3, z: .2 }, .7, 900); k.stat('srv', '5 MB', 'bad'); await k.hop(p, { x: U[0] + .3, y: 1.35, z: U[1] + .1 }, .5, 700); k.note('One view makes both database and server carry 5 MB.', 'bad'); return; }
      k.note('Asking the database for the slip…'); slip.visible = true; slip.position.set(DB[0], 1.7, DB[1] + .4); await k.hop(slip, { x: U[0] + .5, y: 1.5, z: U[1] }, 1, 800); k.stat('srv', '~1 KB', 'good');
      const s = slot(free[0]); show(p, s[0], s[1], s[2] + .3); k.note('…then getting the photo straight from storage (usually via CDN).'); await k.hop(p, { x: U[0] + .4, y: 1.35, z: U[1] + .3 }, 1.4, 1200); slip.visible = false; k.note('The server and database never touch the heavy file.', 'good');
    });
    const ticket = () => k.run(async () => {
      clear(); if (!s3) { k.note('No separate storage to issue passes yet. Turn on “Separate storage” first.', 'bad'); return; }
      const p = pics[0]; show(p, U[0] + .1, 1.3, U[1] + .3, .9); k.note('The customer asks for a pass, the server checks and issues a short-lived one.');
      slip.visible = true; slip.position.set(SRV, 1.5, .4); await k.wait(500); await k.hop(slip, { x: U[0] + .75, y: 1.65, z: U[1] }, .6, 700); k.stat('srv', '~1 KB', 'good'); k.note('With the pass, the customer takes the photo straight to the warehouse.');
      const X = WX - .6, Z = 1.5, a = U[0], b = U[1]; user.rotation.y = 1.45;
      await k.tween(1900, t => { const x = a + (X - a) * t, z = b + (Z - b) * Math.min(1, t * 3); user.position.x = x; user.position.z = z; p.position.set(x + .1, 1.3, z + .3); slip.position.set(x + .85, 1.6, z); });
      user.rotation.y = Math.PI; slip.visible = false; await store(p, 0); kept++; n++; paint(); k.note('Presigned URL: the heavy file never goes through the server.', 'good');
    });
    setMode(false);

    return {
      fit: { center: [-.1, 1.75, -.2], box: [12.4, 4.2, 5], az: .16, pol: 1.08, tall: { box: [12.2, 4, 4], az: .06, pol: 1.02 } },
      stats: [['db', 'DB grew'], ['srv', 'Through server'], ['cost', '1 TB per month']],
      controls: [
        { type: 'seg', id: 'mode', options: [['db', 'Stuff into DB'], ['s3', 'Separate storage']], value: 'db' },
        { type: 'btn', id: 'up', label: 'Send 3 photos', main: true },
        { type: 'btn', id: 'view', label: 'View photo' },
        { type: 'btn', id: 'sign', label: 'Direct upload pass' },
      ],
      hello: 'Send photos a few times and watch the database, then switch to separate storage.',
      on(id, v) { if (id === 'mode') { setMode(v === 's3'); k.note(s3 ? 'Photos go to storage, the database keeps just a slip.' : 'Photos stuffed right into the database.'); } if (id === 'up') upload(); if (id === 'view') view(); if (id === 'sign') ticket(); },
    };
  },
};
