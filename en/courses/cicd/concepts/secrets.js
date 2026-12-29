// Chìa dán trên trang công thức: ai chép kho về cũng có. Xóa trang không xóa được lịch sử, chỉ đổi ổ khóa mới cứu được. Cất két thì chìa ra ngoài vài giây.
import { makeNode } from '../world/models.js';

export default {
  real: 'A key taped to the recipe',
  map: [['A recipe everyone copies', 'Code repo (Git)'], ['The key stuck right on the page', 'Password written in the code'], ['The safe', 'Secret store'], ['Change the lock', 'Change the key (rotate)']],
  plain: 'The owner taped the house key to a recipe and photocopied it for the whole street. Tear the key off the new sheet and old copies still have it. Change the lock, and put the new key in the safe.',
  kid: ['Can\'t we just peel the key off the paper?',
    ['Not enough. People already took copies of the old sheet home. Only a new lock makes it safe.', '“So the old key is just a bit of metal!”'],
    ['No, the old commit is still in Git history, you must rotate the credential first.', '“What\'s row-tate?” True, but Na doesn\'t see why. Tell about the copies all over the street.'],
    ['Done, tear it off fast and nobody sees it, and the old copies lose their keys by themselves.', '“Do papers at other homes lose it?” No. Once it\'s copied, we can\'t reach that sheet anymore.']],
  gaps: [
    ['Who can open the safe?', 'Only the right person, for the job at hand. Lend the key briefly and take it back after.', 'Pick “Store in vault” and press “Push code”.'],
    ['If a key leaks, what do you do first?', 'Change the lock at once. Finding who took it and cleaning old papers can wait.', 'Press “Push code”, then “Rotate key”.'],
    ['Can one key open every door, for convenience?', 'Handy for you is handy for a thief. One key per door means a lost key risks one door.'],
  ],
  when: ['The app needs a database password or an API key', 'CI must log in to a server or an image registry', 'Several environments, each with its own keys'],
  cost: ['It adds one more system that must stay up', 'You must rotate keys and know who uses them', 'Keys can still slip into logs, don\'t trust masking'],
  numbers: [['When a key leaks, the first move is', 'rotate it'], ['Max size of a GitHub secret', '48 KB'], ['Each repo can hold', '100 secrets']],
  say: 'Keys live in a secret store, and the pipeline only gets that job\'s key while it runs. If one lands in Git, I rotate it first, then clean history, since deleting a line doesn\'t delete copies.',
  deep: [
    ['Does CI hide keys in logs?', 'GitHub Actions masks them, but no guarantee: a transformed key, say base64, can slip through. Don\'t print it. If you did, rotate it.'],
    ['Can a stranger\'s fork pull request read secrets?', 'On GitHub Actions, workflows run for pull requests from forks get no secrets, only GITHUB_TOKEN.'],
    ['Can CI avoid storing long-lived keys at all?', 'Use OIDC: the job shows its ID, the cloud checks it and hands that job a short-lived key. GitHub no longer holds any long-lived cloud key.'],
  ],
  quiz: [
    { q: 'An pushed an API key to a public repo 10 minutes ago. What first?', a: ['Delete the line and push a new commit', 'Make the repo private right away', 'Revoke that key and create a new one'], ok: 2, why: 'Assume someone copied it. Once the old key is dead, what\'s left in history is harmless.' },
    { q: 'You forgot the value of a secret saved in GitHub. Can you view it?', a: ['No, you can only overwrite it with a new one', 'Yes, the REST API returns the old value', 'Yes, if you\'re the owner of the repo'], ok: 0, why: 'GitHub returns only the name and update date, never the value.' },
    { q: 'Staging and production share one database password. What\'s the biggest problem?', a: ['Two places logging in hangs the database', 'A leak in staging loses production too', 'Each password change means two edits'], ok: 1, why: 'More people use staging, so leaks are likelier. One key per place limits a loss to that place.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, FRONT = [-4.45, Y, 1.05], BACK = [-3.75, Y, -1.1], AT = [[-2.15, -1.6], [-1.15, .1], [-1.95, 2]], LOCK = [4.05, .95], CI = [1.75, .95];
    k.platform(11.8, 6.3, '#e8dbc6', Y);
    // Trang code: trang mới đứng trước, trang cũ lùi ra sau thành lịch sử
    const page = () => { const s = k.sign('', 1.5, .8, { bg: 'none', size: .23 }), g = k.group(k.build([[G.box(1.75, 1.4, .1, .05), C.paper, 0, .78, 0], [G.box(1.85, .1, .5, .03), C.navy, 0, .05, 0], [G.box(1.2, .05, .02, .01), C.steel, -.1, 1.36, .06]], 'sec-page'), s); s.position.set(0, .92, .07); g.userData.s = s; return g; };
    const now = page(), old = page(); old.userData.s.set('password:\ncake1');
    const folk = [k.person(C.mint), k.person(C.orange, { hair: '#6b4a3a' }), makeNode(k, { k: 'thief' })];
    const vault = makeNode(k, { k: 'vault' }), ci = makeNode(k, { k: 'ci' }), db = makeNode(k, { k: 'db' }); vault.position.set(.55, Y, -1.7); ci.position.set(CI[0], Y, CI[1]); ci.scale.setScalar(.8); db.position.set(4.05, Y, -.95);
    const body = k.mesh(G.box(.8, .62, .34, .08), C.yellow), hole = k.build([[G.cyl(.09, .09, .05, 16), C.dark, 0, .04, .18, { rx: Math.PI / 2 }], [G.box(.07, .2, .05, .02), C.dark, 0, -.1, .18]]), bow = k.build([[G.torus(.25, .06, Math.PI), C.steel, 0, 0, 0, { f: 'metal' }], [G.cyl(.06, .06, .22, 12), C.steel, -.25, -.1, 0, { f: 'metal' }], [G.cyl(.06, .06, .22, 12), C.steel, .25, -.1, 0, { f: 'metal' }]]), lock = k.group(body, hole, bow); lock.position.set(LOCK[0], Y + .34, LOCK[1]);
    // Chìa: 0 trên trang, 1 An, 2 Bình, 3 người lạ, 4 chìa do két giữ
    const key = k.many(() => [[G.torus(.15, .05), '#ffffff', 0, .22, 0], [G.box(.08, .4, .07, .02), '#ffffff', 0, -.1, 0], [G.box(.15, .07, .07, .02), '#ffffff', .1, -.25, 0], [G.box(.11, .07, .07, .02), '#ffffff', .08, -.12, 0]], 5, { name: 'sec-key' }), copy = k.many(G.box(.42, .54, .04, .02), 3, { color: C.paper });
    const nowL = k.explain(now, 'Latest code', () => mode === 'vault' ? 'only names the key, while the real key sits in the safe.' : 'a page anyone can see and copy.', { y: 1.85 }), oldL = k.explain(old, 'Old page', 'Git history keeps every change, even lines you deleted.', { y: 1.95 });
    k.explain(folk[0], 'The team', 'whoever copies the repo has everything in it.', { y: 1.4 }); k.tap(folk[1], folk[0].userData.tap); const thiefL = k.explain(folk[2], 'Stranger', 'a public repo lets strangers copy too, like anyone.', { y: 1.45 });
    const vaultL = k.explain(vault, 'Vault', 'secret store: gives the right key to the right job, only when needed.', { y: 1.85 }), ciL = k.explain(ci, 'CI machine', 'runs the release and needs a key to get into the database.', { y: 1.65 }), dbL = k.explain(db, 'Database', 'the order book. The lock in front takes only one kind of key.', { y: 2.15 });

    let mode = 'code', leak = false, cut = false, rot = false, carry = false;
    const hang = (o, [x, y, z]) => o.position.set(x, y, z), pin = ([x, , z], c) => key.set(0, x + .68, Y + 1.32, z + .14).color(0, c);
    const shut = c => { body.material.color.set(c); bow.position.set(0, .38, 0); bow.rotation.z = 0; };
    const open = async () => { await k.move(bow, { y: .56, rz: -.35 }, 260); };
    const give = i => { const [x, z] = AT[i]; copy.set(i, x + .38, Y + .62, z + .3); if (mode === 'code') key.set(i + 1, x + .42, Y + .72, z + .4, .8).color(i + 1, rot ? C.steel : C.yellow); };
    // Vẽ lại đúng tình trạng hiện tại, bấm giữa chừng cũng không dở dang
    const base = () => {
      const code = mode === 'code'; hang(now, FRONT); hang(old, BACK); now.visible = true; old.visible = cut; oldL.show(cut); now.userData.s.set(!code ? 'password:\nask vault' : cut ? 'password:\n(deleted)' : 'password:\ncake1');
      for (let i = 0; i < 5; i++) key.hide(i); for (let i = 0; i < 3; i++) copy.hide(i); if (code) pin(cut ? BACK : FRONT, rot ? C.steel : C.yellow);
      folk.forEach((p, i) => { p.position.set(AT[i][0], Y, AT[i][1]); p.rotation.y = .4; if (leak) give(i); }); carry = leak; shut(rot ? C.sky : C.yellow); lock.position.x = LOCK[0];
      k.state(vault, code && !rot ? 'ghost' : null); vaultL.text('Vault').cls('').show(!code || rot); k.state(db, null); ciL.text('CI machine').cls('').show(!code); dbL.text('Database').cls(''); thiefL.text('Stranger').cls(''); nowL.text('Latest code').cls('');
      const bad = code && leak && !rot; k.stat('who', bad ? '3 people' : leak ? '0 people' : '–', bad ? 'bad' : leak ? 'good' : ''); k.stat('old', !leak ? '–' : !code ? 'none' : rot ? 'useless' : 'still opens', !leak ? '' : bad ? 'bad' : 'good'); k.stat('in', '–');
    };
    const walk = async () => { const t = folk[2]; await k.move(t, { x: 1.4, z: 2.4, ry: 1.3 }, 650, k.ease.lin); await k.move(t, { x: LOCK[0] - .9, z: LOCK[1] + .75, ry: .9 }, 550, k.ease.lin); };
    const breakIn = async () => { await walk(); await open(); k.state(db, 'hot'); dbL.text('Being read').cls('hot'); thiefL.text('I\'m in').cls('hot'); k.stat('in', 'got in', 'bad'); k.puff([4.05, 2, -.5], { n: 14, color: C.red }); };
    const spread = async () => { for (let i = 0; i < 3; i++) { const [x, z] = AT[i], path = k.path([[FRONT[0] + .6, 1.1, FRONT[2]], [x + .3, 1, z + .2]], { lift: .9 }); k.send(path, { color: C.paper, speed: 5, size: .16 }).then(() => { give(i); if (i === 2) carry = true; if (mode === 'code') k.stat('who', `${i + 1} people`, 'bad'); }); await k.wait(260); } await k.wait(900); };
    const push = () => k.run(async () => {
      leak = cut = rot = false; base(); k.pop(now); leak = true;
      if (mode === 'code') { k.note('The password is written into the code, then pushed to a public repo.'); await k.wait(600); await spread(); k.note('Whoever copies the repo gets the key too, strangers included.', 'bad'); k.stat('old', 'still opens', 'bad'); await breakIn(); k.note('The stranger can read the orders. Try “Delete that line” and see if it saves you.', 'bad'); return; }
      k.note('The code just says “ask vault”. Whoever copies it only sees the key\'s name.'); await k.wait(600); await spread(); k.stat('who', '0 people', 'good'); k.stat('old', 'none', 'good'); thiefL.text('No key').cls('off'); await k.wait(300);
      k.note('The CI machine needs the database. The vault gives that job its key.'); ciL.text('Releasing').cls('yel'); key.color(4, rot ? C.sky : C.yellow); const go = (a, b, ms) => k.tween(ms, t => key.set(4, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * .4, a[2] + (b[2] - a[2]) * t, 1.25));
      await go([.55, 1.1, -1], [CI[0], 1.75, CI[1] + .3], 650); await k.wait(200); await go([CI[0], 1.75, CI[1] + .3], [LOCK[0], .55, LOCK[1] + .35], 650); await open(); k.state(db, 'good'); dbL.text('Right one in').cls('good'); await k.wait(500);
      key.hide(4); shut(C.yellow); ciL.text('Job done').cls('good'); k.stat('in', 'kept out', 'good'); k.note('The key is only out while the job runs, then gone. A stranger copying the repo gets nothing.', 'good');
    });
    const erase = () => k.run(async () => {
      base(); if (mode === 'vault') { k.note('There\'s no key in the code to delete. Just the line “ask vault”.', 'good'); return; } if (!leak) { k.note('Nothing leaks until code is pushed. Press “Push code” first.'); return; }
      if (cut) { k.note(rot ? 'The old page is still there, but its key no longer works.' : 'Deleting again still leaves the old page in history.', rot ? 'good' : 'bad'); return; }
      cut = true; const old0 = rot ? C.steel : C.yellow; oldL.show(true); old.visible = true; now.visible = false; k.note('Push a new page without the key. The old page moves back into history.'); await k.tween(700, t => { const p = FRONT.map((v, i) => v + (BACK[i] - v) * t); hang(old, p); pin(p, old0); }); now.visible = true; now.userData.s.set('password:\n(deleted)'); k.pop(now); await k.wait(600);
      if (rot) { k.note('The key is rotated, so the old page leaking doesn\'t matter.', 'good'); return; }
      k.note('But Git remembers every change, and people already copied it.', 'bad'); await breakIn(); k.note('The old key still opens the door. Make it useless: press “Rotate key”.', 'bad');
    });
    const rotate = () => k.run(async () => {
      base(); if (mode === 'vault') { k.note('Only one place changes, the vault. The next run picks up the new key, code unchanged.', 'good'); await k.tween(600, t => { lock.rotation.y = t * Math.PI * 2; }); shut(C.sky); await k.wait(700); lock.rotation.y = 0; return; }
      if (!leak) { k.note('Nothing leaked, so no rush. Press “Push code” and see what happens.'); return; } if (rot) { k.note('The key is rotated. Now pick “Store in vault” so it can\'t leak again.', 'good'); return; }
      rot = true; k.note('New lock first, everything else later.'); await k.tween(700, t => { lock.rotation.y = t * Math.PI * 2; if (t > .5) body.material.color.set(C.sky); }); lock.rotation.y = 0; for (let i = 0; i < 4; i++) key.color(i, C.steel); k.puff([LOCK[0], 1.2, LOCK[1]], { n: 14, color: C.sky }); k.stat('who', '0 people', 'good'); k.stat('old', 'useless', 'good'); await k.wait(300);
      await walk(); k.shake(lock, 500, .07); thiefL.text('Can\'t open').cls('good'); k.stat('in', 'kept out', 'good'); await k.wait(500); k.state(vault, null); k.pop(vault); vaultL.text('New key here').cls('good').show(true); k.note('The old key is scrap. Don\'t stick the new one on paper. Pick “Store in vault”.', 'good');
    });
    base();

    return {
      fit: { center: [-.1, 1, .1], box: [11.1, 2.7, 5.6], az: .1, pol: 1, tall: { box: [11.2, 2.6, 5.4], az: 0, pol: .88 } },
      stats: [['who', 'Hold a key'], ['old', 'Leaked key'], ['in', 'Stranger']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Where keys go', options: [['code', 'Paste in code'], ['vault', 'Store in vault']], value: 'code' },
        { type: 'btn', id: 'push', label: 'Push code', main: true },
        { type: 'btn', id: 'erase', label: 'Delete that line' },
        { type: 'btn', id: 'rotate', label: 'Rotate key' },
      ],
      hello: 'The database password is right in the code. Press “Push code” to see who gets it.',
      on(id, v) { if (id === 'push') return push(); if (id === 'erase') return erase(); if (id === 'rotate') return rotate(); mode = v; leak = cut = rot = false; k.run(async () => { lock.rotation.y = 0; base(); }); k.note(mode === 'vault' ? 'The key sits in the vault. The code only has its name.' : 'The key is stuck right on the code page, for convenience.'); },
      tick() { if (!carry) return; const { x, z } = folk[2].position; copy.set(2, x + .38, Y + .62, z + .3); if (mode === 'code') key.set(3, x + .45, Y + .78, z + .42, .9); },
    };
  },
};
