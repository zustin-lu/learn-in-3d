// Kẻ gian giật được chìa của dây chuyền: chìa tổng mở bốn cửa mãi mãi, chìa tạm mở một cửa rồi tắt.
import { makeNode } from '../world/models.js';
const DOOR = ['Box storage', 'Real shop', 'Order book', 'Cash till'];

export default {
  real: 'The plumber\'s card',
  map: [['Master key on a hook', 'Long-lived key stored in CI'], ['A card desk that checks ID', 'OIDC: cloud verifies the job\'s identity'], ['Card dies when time is up', 'Short-lived token, one job only'], ['Opens only the kitchen door', 'Just enough access (least privilege)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'A plumber comes to fix the tap. Mom doesn\'t hand over every key, only a card that opens the kitchen and dies by evening. If it\'s dropped on the street, the finder can\'t get in.',
  kid: ['Just hand over the whole bunch, it\'s quicker. What\'s the harm?',
    ['Lots. Drop the whole bunch and the finder can open every room, for as long as they like.', '“So if a dead card gets dropped, who cares!”'],
    ['Yes, a leaked long-lived credential loses everything. So use OIDC and minimal permissions.', '“Is Oh-eye-dee-see the plumber\'s name?” True, but Na is lost. Tell about the kitchen card.'],
    ['Yes, keys used a lot wear down, and worn keys jam every door in the house.', '“So make keys of hard iron, done?” It\'s not the wear. It\'s that losing one loses everything.']],
  gaps: [
    ['What if a bad person picks up the card while it still works?', 'They get into one door, for a short while. Still worrying, but far better than the whole house.', 'Pick “Temp key, one door”, then press “Thief grabs key”.'],
    ['Can we just change all the keys every month?', 'Better than never. But a bad person needs only minutes, and they\'d have half a month.'],
    ['What if someone pretends to be the plumber and asks for a card?', 'The card desk has to check ID closely: who sent them, for what. A quick glance lets anyone get one.'],
  ],
  when: ['CI needs to reach the cloud, image storage or production', 'You use actions or plugins written by outsiders', 'Many teams share one pipeline'],
  cost: ['You have to work out what each job needs', 'Too little access turns jobs red, so add bit by bit', 'A loose rule for issuing keys lets anyone get one'],
  numbers: [['The tj-actions attack (March 2025)', 'over 23,000 code repos'], ['The malware sat in tags', 'March 14 and 15, 2025'], ['GITHUB_TOKEN', 'one per job, expires when done'], ['Full commit SHA', '40 characters']],
  say: 'I keep no cloud keys in CI. Each job uses OIDC to get a short-lived token with just the access its work needs. Permissions default to read only, and outside actions are pinned to a full commit SHA.',
  deep: [
    ['How does OIDC work in GitHub Actions?', 'The job gets an OIDC token saying who it is: repo, branch, workflow. The cloud checks it against your trust policy and, on a match, issues a short-lived access token for that job. No cloud key left in GitHub to steal.'],
    ['What was the tj-actions/changed-files attack?', 'In March 2025 an attacker repointed this action\'s old tags to a malicious commit (CVE-2025-30066). It read secrets from the runner\'s memory and logged them as base64. Public repos\' logs are readable by anyone. Victims had to rotate every key.'],
    ['Why pin actions to a commit SHA?', 'A tag can be repointed anywhere by the repo owner, or whoever takes over. A full SHA is always that exact content. Check the SHA is in the real repo, not a fork.'],
  ],
  quiz: [
    { q: 'A workflow only reads code and runs tests. What should permissions be?', a: ['write-all, to avoid trouble later', 'contents: read, and nothing else', 'Leave it empty, it\'ll work it out'], ok: 1, why: 'Declare one and every undeclared one becomes none. Need more? Add exactly that.' },
    { q: 'Which line is safest for using an outsider\'s action?', a: ['uses: ho/action@v45 (latest tag)', 'uses: ho/action@main (main branch)', 'uses: ho/action@3b1f… (full 40-char SHA)'], ok: 2, why: 'v45 and main can both be repointed. In the tj-actions attack, anyone using tags pulled malware.' },
    { q: 'A public CI log just printed a long-lived cloud key. First move?', a: ['Revoke that key and issue a new one now', 'Delete the log line and keep watching', 'Make the code repo private'], ok: 0, why: 'Assume someone already copied it. Deleting logs or hiding the repo won\'t stop the key working.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, DX = i => -.95 + i * 1.88, DZ = -1.35, H = Math.PI / 2;
    k.platform(11.2, 6, '#f1e2c8', .14);
    const wall = k.build([[G.box(7.7, .2, .5, .05), C.woodDark, 1.87, 2.62, DZ - .1], ...[0, 1, 2, 3, 4].map(i => [G.box(.44, 2.6, .5, .05), C.wood, -1.89 + i * 1.88, 1.3, DZ - .1]), ...[0, 1, 2, 3].map(i => [G.box(1.46, 2.5, .06, .02), C.dark, DX(i), 1.25, DZ - .32])]); wall.position.y = Y;
    // Đồ quý sau cánh cửa
    const loot = [k.crate(C.wood, .8), k.cake(C.pink), k.book(C.blue, .3), k.coin(.42)]; loot.forEach((o, i) => { o.position.set(DX(i), Y + (i === 2 ? .35 : .15), DZ - .12); if (i === 1) o.scale.setScalar(1.5); if (i === 2) { o.scale.setScalar(1.5); o.rotation.y = -1; } });
    const leaf = DOOR.map((n, i) => { const d = k.build([[G.box(1.42, 2.46, .09, .03), [C.orange, C.pink, C.sky, C.mint][i], .71, 1.25, 0], [G.box(1.1, .8, .03, .03), C.white, .71, 1.75, .05], [G.cyl(.09, .09, .06), C.yellow, 1.22, 1.05, .07, { rx: H }], [G.box(.05, .12, .03, .01), C.dark, 1.22, 1.03, .11]]), s = k.sign(n, 1.04, .42, { bg: 'none' }); s.position.set(.71, 1.75, .075); const g = k.group(d, s); g.position.set(DX(i) - .71, Y, DZ + .2); g.userData.d = d; return g; });
    const lamp = DOOR.map((_, i) => { const m = k.mesh(G.sph(.13), C.steel); m.position.set(DX(i), Y + 2.62, DZ + .2); return m; });
    const ABOUT = ['where every packed cake box is stored.', 'the only door a release needs to open.', 'customers\' names, addresses, orders. Releasing never needs to get in here.', 'the shop\'s money. The pipeline has no reason to enter.'];
    leaf.forEach((g, i) => k.explain(g, DOOR[i], ABOUT[i]).show(false));
    const ci = makeNode(k, { k: 'ci' }); ci.position.set(-4.2, Y, -1.45); const idp = makeNode(k, { k: 'idp' }); idp.position.set(-3.6, Y, 1.95); idp.rotation.y = .35;
    const thief = makeNode(k, { k: 'thief' }); thief.scale.setScalar(1.25);
    const mkKey = (c, big) => { const g = k.build([[G.torus(.2, .06), c, 0, 0, 0, { f: big ? 'metal' : 'soft' }], [G.box(.62, .1, .1, .03), c, .48, 0, 0], [G.box(.1, .2, .09, .02), c, .58, -.12, 0], [G.box(.1, .26, .09, .02), c, .74, -.15, 0], ...(big ? [[G.box(.1, .2, .09, .02), c, .42, .12, 0], [G.box(.1, .2, .09, .02), c, .66, .12, 0]] : [])]); g.scale.setScalar(big ? 1.35 : 1.05); return g; };
    const master = mkKey(C.yellow, true), temp = mkKey(C.mint), card = k.build([[G.box(.62, .42, .04, .03), C.white, 0, 0, 0], [G.sph(.09), C.blue, -.16, .03, .03, { sz: .3 }], [G.box(.24, .05, .02, .01), C.steel, .12, .08, .03], [G.box(.24, .05, .02, .01), C.steel, .12, -.04, .03]]), box = k.crate(C.wood, .46);

    let mode = 'big', late = false; const key = () => mode === 'big' ? master : temp;
    k.explain(ci, 'CI machine', () => mode === 'big' ? 'the master key hangs right here. Any CI step can reach it.' : 'holds no keys. It asks when it needs one.', { y: .1, z: .8, x: -.3 });
    const idpL = k.explain(idp, 'Card desk', 'the cloud checks which repo and branch the job is from, then gives a temporary key (OIDC).', { y: -.1, z: 1 }), thiefL = k.explain(thief, 'Thief', 'secretly edits a CI step borrowed from outside, then waits for a key to pass by.', { y: -.1, z: .75 }), keyL = [k.explain(master, 'Master key', 'opens every door, never expires.', { y: .35, x: .4 }), k.explain(temp, 'Temp key', 'opens only “Real shop”, expires when done.', { y: .35, x: .4 })];
    const reset = () => {
      const big = mode === 'big'; leaf.forEach((g, i) => { loot[i].visible = false; g.rotation.y = 0; g.position.x = DX(i) - .71; k.state(g.userData.d, null); }); lamp.forEach(m => { m.material.color.set(C.steel); m.material.emissive.set('#000'); });
      ci.position.x = -4.2; idp.position.x = -3.6; master.visible = big; temp.visible = card.visible = box.visible = false; keyL[0].show(big).text('Master key').cls('yel'); keyL[1].show(false).text('Temp key').cls('good'); k.state(temp, null); master.position.set(-4.5, Y + 2.35, -1.1); temp.position.set(-3.9, Y + 1.5, 2.1); [master, temp].forEach(q => { q.rotation.set(0, 0, 0); }); card.position.set(-4.1, Y + 1.7, -.7);
      k.state(idp, big ? 'dim' : null); idpL.text(big ? 'Not used yet' : 'Card desk').cls(big ? 'off' : ''); thief.position.set(5.9, Y, 2.2); thief.rotation.y = -1; thief.visible = false; thiefL.show(false).text('Thief').cls('hot'); k.stat('open', '0/4'); k.stat('life', big ? 'never expires' : '–', big ? 'bad' : ''); k.stat('fix', '–');
    };
    const light = (i, c) => { lamp[i].material.color.set(c); lamp[i].material.emissive.set(c); lamp[i].material.emissiveIntensity = .5; };
    const swing = async (i, on, ms = 380) => { if (on) loot[i].visible = true; await k.move(leaf[i], { ry: on ? -1.9 : 0 }, ms, on ? k.ease.out : k.ease.io); loot[i].visible = on; };
    const steal = () => k.run(async () => {
      reset(); const big = mode === 'big', q = key(), live = big || !late;
      if (big) { k.note('Release: CI takes the master key, opens the “Real shop” door, then hangs it back.'); }
      else { k.note('CI shows its card: “I\'m this repo\'s release job”. The desk checks it and hands a temporary key.'); card.visible = true; await k.hop(card, { x: -3.75, y: Y + 1.4, z: 1.9 }, .5, 650); k.shake(idp, 250, .04); await k.wait(250); card.visible = false; temp.visible = true; keyL[1].show(true); k.stat('life', 'one job', 'good'); k.puff([-3.7, 1.6, 2.1], { n: 8, color: C.mint }); await k.wait(250); }
      await k.hop(q, { x: DX(1) - .5, y: Y + 1.15, z: DZ + 1 }, .5, 700); await swing(1, true); light(1, C.mint); box.visible = true; box.position.set(-3.2, Y, -.6); await k.hop(box, { x: DX(1), y: Y, z: DZ + .5 }, .8, 500); await k.wait(150); box.visible = false; swing(1, false); lamp[1].material.color.set(C.steel); lamp[1].material.emissive.set('#000');
      await k.hop(q, big ? { x: -4.5, y: Y + 2.35, z: -1.1 } : { x: -3.7, y: Y + 1.9, z: -.3 }, .5, 600);
      if (late) { if (!big) { k.state(temp, 'dead'); keyL[1].text('Expired').cls('off'); } k.note(big ? 'Next day the master key still hangs there, still opening every door.' : 'Job done, key dies. By the next day it\'s just a bit of metal.', big ? 'bad' : ''); await k.wait(1300); }
      thief.visible = true; thiefL.show(true); k.note('A CI step borrowed from outside was secretly edited. The key falls to the thief.', 'bad'); await k.move(thief, { x: -2.6, z: .5 }, 700); await k.hop(q, { x: -2.9, y: Y + 2, z: .6 }, .5, 350); let n = 0;
      for (let i = 0; i < 4; i++) {
        thief.rotation.y = Math.PI - .3; await Promise.all([k.move(thief, { x: DX(i) - .1, z: DZ + 1.55 }, 420), k.move(q, { x: DX(i) - .45, y: Y + 1.95, z: DZ + 1.6 }, 420)]);
        if (live && (big || i === 1)) { n++; light(i, C.red); k.stat('open', `${n}/4`, 'bad'); await swing(i, true, 300); k.puff([DX(i), 1.2, DZ + .5], { n: 8, color: C.red }); }
        else { light(i, C.mint); k.shake(leaf[i], 260, .04); if (!i) k.note(live ? 'The “Box storage” door rejects this key. Try the next one.' : 'It won\'t turn in any lock.'); await k.wait(300); }
      }
      if (live) k.state(thief, null); thief.rotation.y = 0; k.stat('open', `${n}/4`, n > 1 ? 'bad' : n ? 'warn' : 'good'); k.stat('fix', big ? '~5 days' : n ? '~20 min' : '0 min', big ? 'bad' : 'good');
      if (!big && live) { await k.wait(450); k.state(temp, 'dead'); keyL[1].text('Expired').cls('off'); await swing(1, false); }
      k.note(big ? 'One leaked key loses all four doors, until someone notices and changes every key.' : n ? 'One door slips, briefly, then the key dies. It hurts, but the shop isn\'t lost.' : 'All four doors stay shut. The thief holds a useless key.', big ? 'bad' : 'good');
    });
    reset();

    return {
      fit: { center: [.1, 1.25, -.1], box: [10.6, 3, 4.6], az: .1, pol: 1.08, tall: { center: [.1, 1.2, .1], box: [10.4, 3.1, 4.8], az: 0, pol: 1 } },
      stats: [['open', 'Doors opened'], ['life', 'Key lasts'], ['fix', 'Cleanup']],
      controls: [
        { type: 'seg', id: 'mode', options: [['big', 'Master key ready'], ['temp', 'Temp key, one door']], value: 'big' },
        { type: 'btn', id: 'go', label: 'Thief grabs key', main: true },
        { type: 'seg', id: 'late', label: 'When the thief uses it', options: [['now', 'Right away'], ['late', 'Next day']], value: 'now' },
      ],
      hello: 'CI keeps the master key handy. Press “Thief grabs key” and see how many doors are lost.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note(v === 'big' ? 'One key opens every door, hanging in CI, never expiring.' : 'CI holds no keys. Each job asks for one that opens just one door.'); } if (id === 'late') { late = v === 'late'; k.run(async () => reset()); k.note(late ? 'The thief keeps the key and uses it the next day.' : 'The thief uses it the moment it\'s taken.'); } if (id === 'go') steal(); },
    };
  },
};
