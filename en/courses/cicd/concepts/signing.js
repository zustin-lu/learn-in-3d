// Hộp bánh bị tráo giữa đường. Số trên hộp vẫn y nguyên, chỉ con tem mới nói được hộp nào là thật.
import { makeNode } from '../world/models.js';

export default {
  real: 'The seal on a milk carton',
  map: [['Tamper seal', 'Digital signature on the artifact'], ['The box\'s own fingerprint', 'Digest (sha256)'], ['A “made where, which kitchen” line', 'Provenance: which commit, which machine'], ['Someone checking seals at the door', 'Verify the signature before deploy']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'The kitchen boxes the baked cake and sticks on its own seal, naming the kitchen and recipe. Open or swap the box and the seal won\'t match. The seller checks it first. No match, no sale.',
  kid: ['The box already has a number. Why a seal too?',
    ['Because anyone can write a number. Only our kitchen can make that seal.', '“Na can write 90 on a box too!”'],
    ['Because tags can be edited, but a signature is tied to the digest, so one byte shows.', '“What\'s a die-jest?” True, but Na doesn\'t know bytes. Dare Na to write 90 on another box.'],
    ['Because putting a seal on makes the cake inside taste better and last much longer.', '“So two seals for twice as yummy?” No. The seal only says whose cake it is, not how tasty.']],
  gaps: [
    ['What if there\'s a seal but the seller forgets to check?', 'Then it\'s as good as none. A seal helps only if someone checks it right before selling.', 'Pick “Sealed, no check”, then press “Deliver v90”.'],
    ['If the box has a real seal, is the cake surely good?', 'No. The seal only says it\'s from our kitchen. If our kitchen oversalted it, it\'s still salty.', 'Pick “Real box, has a bug”, then press “Deliver v90”.'],
    ['What if a bad person makes a fake seal?', 'It lacks the kitchen\'s stamp, so the fake won\'t match. That\'s why the stamp is guarded tightly.'],
  ],
  when: ['Builds pass through shared storage many can access', 'Customers or laws demand proof of where software came from', 'You publish software for outsiders to download'],
  cost: ['Verify at the door into production, or signing is useless', 'A leaked long-lived signing key makes fake seals real', 'In a fire, a hand-made unsealed build gets blocked'],
  numbers: [['SLSA level 1', 'has provenance, still forgeable'], ['SLSA level 2', 'build service signs provenance'], ['SLSA level 3', 'tamper-proof during build'], ['GitHub attestation', 'gives level 2 out of the box']],
  say: 'After the CI build, I sign the image by digest and attach provenance: which commit, which workflow. Before running, the cluster verifies and rejects mismatches. A signature proves origin, quality is still the tests\' job.',
  deep: [
    ['How do you sign without keeping a key?', 'Cosign has a keyless mode: the job proves who it is via OIDC, Fulcio issues a short-lived certificate for a one-time key, and Rekor records it in a public log anyone can search.'],
    ['How does provenance differ from a signature?', 'A signature answers “is it ours, was it changed?”. Provenance tells the history: who built it, by what process, from which inputs. Provenance must be signed too, or anyone could write it.'],
    ['Why should deploys name a digest instead of a tag?', 'An image tag can be repointed: v90 is this today, another tomorrow. A digest (@sha256:…) is computed from the content, so every pull gets exactly the same thing.'],
  ],
  quiz: [
    { q: 'A thief gets into image storage and pushes over tag v90. What saves you?', a: ['Use longer, harder-to-guess version numbers', 'Scan the image for vulnerabilities weekly', 'Verify the signature by digest before running'], ok: 2, why: 'Anyone with write access can move a tag. New content means a new digest, and the old signature won\'t match.' },
    { q: 'An image with a valid signature from your CI still crashes. Why?', a: ['A signature only proves origin', 'The signature has passed its expiry', 'Someone managed to fake the signature'], ok: 0, why: 'A good seal means it\'s the box CI made. If the code has a bug, the real box has it too.' },
    { q: 'You sign every image but nothing checks. What\'s the benefit now?', a: ['Thieves see a seal and don\'t dare swap', 'Close to none, until somewhere verifies', 'The image is safer because it\'s encrypted'], ok: 1, why: 'Signing doesn\'t hide content or block anything by itself. A door has to reject mismatched images.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, Z = .95, BY = Y + .52, H = Math.PI / 2;
    k.platform(11.2, 6, '#f1e2c8', .14);
    const oven = makeNode(k, { k: 'build' }); oven.position.set(-4.35, Y, -1.1); const stamp = makeNode(k, { k: 'seal' }); stamp.position.set(-1.95, Y, -.85); stamp.scale.setScalar(1.1); const store = makeNode(k, { k: 'registry' }); store.position.set(.55, Y, -1.15);
    const belt = k.build([[G.box(6.9, .14, 1.05, .05), C.dark, 0, .43, 0], [G.box(6.9, .1, .08, .03), C.yellow, 0, .5, .54], [G.box(6.9, .1, .08, .03), C.yellow, 0, .5, -.54], ...[-3.1, -1, 1, 3.1].map(x => [G.box(.14, .38, .9, .03), C.steel, x, .2, 0])]); belt.position.set(-1.6, Y, Z);
    const shop = k.shop(C.pink, 'cake'); shop.scale.setScalar(.84); shop.position.set(4.1, Y, .1); shop.rotation.y = -.25;
    // Cửa vào tiệm: có thanh chắn và kính soi
    const door = k.build([[G.box(.26, 2, .26, .05), C.white, 0, 1, -.85], [G.box(.26, 2, .26, .05), C.white, 0, 1, .85], [G.box(.34, .3, 2, .07), C.blue, 0, 2.05, 0]]); door.position.set(2.15, Y, Z);
    const lens = k.build([[G.torus(.3, .06), C.steel, 0, 0, 0, { f: 'metal' }], [G.cyl(.28, .28, .03, 24), C.sky, 0, 0, 0, { rx: H, f: 'glass' }], [G.cyl(.05, .06, .4, 12), C.red, .3, -.36, 0, { rz: .7 }]]); const lamp = k.mesh(G.sph(.13), C.steel); lamp.position.set(2.15, Y + 2.33, Z); const arm = k.build([[G.box(.1, .12, 1.5, .03), C.red, 0, 0, .72], [G.box(.11, .13, .26, .03), '#ffffff', 0, 0, .5], [G.box(.11, .13, .26, .03), '#ffffff', 0, 0, 1.05]]); arm.position.set(2.15, Y + .95, Z - .75);
    const thief = makeNode(k, { k: 'thief' }); thief.scale.setScalar(1.15);
    const mkBox = () => { const g = k.group(k.crate(C.wood, .82)), s = k.sign('v90', .5, .3); s.position.set(-.13, .56, .425); g.add(s); return g; };
    const mkSeal = (c, ok) => k.build([[G.cyl(.19, .19, .05, 24), c, 0, 0, 0, { rx: H }], ...(ok ? [[G.box(.06, .13, .03, .01), C.white, -.05, -.015, .03, { rz: .8 }], [G.box(.06, .22, .03, .01), C.white, .04, .02, .03, { rz: -.6 }]] : [[G.box(.22, .05, .03, .01), C.white, 0, 0, .03]])]);
    const real = mkBox(), fake = mkBox(), sealR = mkSeal(C.mint, true), sealF = mkSeal(C.orange, false); [[real, sealR], [fake, sealF]].forEach(([b, q]) => { b.add(q); q.position.set(.22, .24, .43); }); const rot = k.build([[G.box(.5, .5, .5, .06), C.red, 0, .25, 0], [G.sph(.08), C.dark, -.12, .32, .24], [G.sph(.08), C.dark, .12, .32, .24]]);

    let mode = 'none', what = 'swap';
    k.explain(oven, 'Build machine', 'bakes and boxes v90 from the exact recipe in the code repo.', { y: 2.2 });
    const stampL = k.explain(stamp, 'Sealing machine', 'adds a signature computed from the box\'s contents, plus which commit and machine.', { y: 1.95 }), storeL = k.explain(store, 'Storage', 'every box waits here for delivery. Anyone with write access can swap one.', { y: 2 }), doorL = k.explain(door, 'Shop door', 'checks the seal before opening. No match, the box stays out.', { y: 2.55 }), shopL = k.explain(shop, 'Real shop', 'runs whatever box gets through the door.', { y: 2.75 }), thiefL = k.label(thief, 'Thief', { y: 1.3, tone: 'hot' }), boxL = k.label(real, '', { y: -.5, z: .5 });
    const glow = c => { lamp.material.color.set(c || C.steel); lamp.material.emissive.set(c || '#000'); lamp.material.emissiveIntensity = .5; };
    const reset = () => {
      const seal = mode !== 'none', look = mode === 'check'; k.state(stamp, seal ? null : 'dim'); stampL.text(seal ? 'Sealing machine' : 'Not sealing').cls(seal ? '' : 'off'); lens.visible = look; lens.position.set(2.0, Y + 1.5, Z + .5); doorL.text(look ? 'Door checks seals' : 'Door doesn\'t check').cls(look ? '' : 'off');
      [real, fake].forEach(b => { b.visible = false; b.rotation.set(0, 0, 0); b.scale.setScalar(1); }); real.position.set(-4.35, BY, Z); fake.position.set(1, Y, 3.6); sealR.visible = false; sealF.visible = seal; rot.visible = false; arm.rotation.x = 0; glow(); thief.visible = false; thief.position.set(1.4, Y, 4.2); thiefL.show(false); boxL.show(false).cls(''); boxL.target = real; k.state(shop, null); shopL.text('Real shop: v89').cls(''); storeL.text('Storage').cls('');
      shop.position.x = 4.1; stamp.position.x = -1.95; k.stat('run', 'v89'); k.stat('know', '–'); k.stat('from', '–');
    };
    const deliver = () => k.run(async () => {
      reset(); const seal = mode !== 'none', look = mode === 'check', swap = what === 'swap'; let b = real;
      k.note(swap ? 'The v90 box just left the build machine, riding the belt to the shop.' : 'The v90 box really is ours, but the recipe has a billing bug.'); real.visible = true; k.pop(real); k.puff([-4.35, 1.3, Z], { n: 8, color: C.yellow }); await k.wait(550); await k.move(real, { x: -1.95 }, 750);
      if (seal) { k.shake(stamp, 350, .05); await k.wait(300); sealR.visible = true; k.puff([-1.8, 1.1, 1.5], { n: 8, color: C.mint }); boxL.text('Seal: commit 3f2a, CI').cls('good').show(true); k.note('Seal it: a signature computed from the box\'s own contents, with its history.'); await k.wait(1200); boxL.show(false); }
      await k.move(real, { x: .55 }, 700);
      if (swap) {
        thief.visible = true; thief.rotation.y = Math.PI; thiefL.show(true); k.note('A thief gets into storage and puts their box where ours was. Also marked v90.', 'bad'); fake.visible = true; fake.position.set(.7, Y, 3.1); await Promise.all([k.move(thief, { x: 1.35, z: 2.2 }, 600), k.move(fake, { x: .4, z: 2.35 }, 600)]);
        k.hop(real, { x: 2.1, y: Y, z: 2.6 }, 1.1, 550); await k.hop(fake, { x: .55, y: BY, z: Z }, .8, 550); real.visible = false; b = fake; boxL.target = fake; storeL.text('Storage: v90 swapped').cls('hot'); k.note('The fake sits right where the real one was. From outside they look identical.', 'bad'); await k.wait(400); k.move(thief, { x: 1.9, z: 4.4 }, 600).then(() => { thief.visible = false; thiefL.show(false); }); await k.wait(350);
      }
      await k.move(b, { x: 1.55 }, 450);
      if (look) {
        glow(C.yellow); k.note('The door checks the seal against what\'s actually in the box.'); await k.move(lens, { x: 1.7, y: Y + 1.05, z: Z + .75 }, 350); await k.wait(700);
        if (swap) { glow(C.red); boxL.text('Seal mismatch').cls('hot').show(true); k.shake(b, 400, .06); k.stat('know', 'at the door', 'good'); k.stat('from', 'unknown', 'bad'); await k.wait(900); await k.move(b, { x: .7 }, 400); k.state(shop, 'good'); shopL.text('Shop still on v89').cls('good'); k.stat('run', 'v89', 'good'); k.note('Numbers can be copied, seals can\'t. The fake stays out and customers never notice.', 'good'); return; }
        glow(C.mint); boxL.text('Match: it\'s ours').cls('good').show(true); k.stat('from', 'known', 'good'); await k.wait(800); boxL.show(false);
      }
      await k.move(arm, { rx: -1.35 }, 300); await k.hop(b, { x: 3.7, y: Y + .3, z: 1.35 }, .7, 600); b.visible = false; k.move(arm, { rx: 0 }, 300); if (!look) k.stat('from', seal ? 'there, unchecked' : 'none', 'bad');
      k.stat('run', 'v90'); shopL.text('Real shop: v90').cls(''); k.puff([3.9, 1.6, 1.4], { n: 10, color: C.yellow }); k.note('Number matches, door opens, the shop starts selling.'); await k.wait(1100); k.state(shop, 'hot'); k.shake(shop);
      if (swap) { rot.position.set(3.2, Y, 1.9); rot.visible = true; k.pop(rot); shopL.text('Running a fake').cls('hot'); k.stat('run', 'fake box', 'bad'); k.stat('know', '~1 day', 'bad'); k.note(seal ? 'There\'s a seal but nobody checks, so it\'s as good as none.' : 'The fake ran in the real shop all day. The number says v90, so nobody suspects.', 'bad'); return; }
      shopL.text('v90 charges wrong').cls('hot'); k.stat('run', 'v90, buggy', 'bad'); k.stat('know', 'complaints', 'warn'); k.note(look ? 'Right seal, right box, still a bad cake. The seal says whose it is. Tests judge quality.' : 'Real box, still a bug. A seal can\'t help here, tests have to.', 'bad');
    });
    reset();

    return {
      fit: { center: [0, 1.25, .2], box: [10.6, 3, 4.6], az: .1, pol: 1.05, tall: { center: [0, 1.1, .3], box: [10.4, 3.2, 4.8], az: 0, pol: .98 } },
      stats: [['run', 'Shop runs'], ['know', 'Noticed'], ['from', 'Provenance']],
      controls: [
        { type: 'seg', id: 'mode', options: [['none', 'No seal'], ['seal', 'Sealed, no check'], ['check', 'Seal checked']], value: 'none' },
        { type: 'btn', id: 'go', label: 'Deliver v90', main: true },
        { type: 'seg', id: 'what', label: 'What happens', options: [['swap', 'Box swapped'], ['bug', 'Real box, has a bug']], value: 'swap' },
      ],
      hello: 'A thief is lurking at storage. Press “Deliver v90” and see what the real shop runs.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note({ none: 'The box only has a number. Anyone can write one on.', seal: 'The kitchen seals it, but nobody checks at the door.', check: 'Seal at build, check before running.' }[v]); } if (id === 'what') { what = v; k.run(async () => reset()); k.note(v === 'swap' ? 'The thief will swap the box in storage and keep the number v90.' : 'Nobody swaps anything, but our code has a bug.'); } if (id === 'go') deliver(); },
    };
  },
};
