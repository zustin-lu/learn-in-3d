// Một công thức, ba nơi cần bánh: mỗi nơi tự nướng lại thì ra ba cái khác nhau, nướng một lần rồi dán số thì nơi nào cũng đúng cái đã nếm.
import { makeNode } from '../world/models.js';

export default {
  real: 'Numbered cake boxes',
  map: [['Bake one batch', 'Build'], ['Cake boxed and numbered', 'Artifact, say v42'], ['The box cabinet', 'Registry'], ['Each box\'s own mark', 'Digest (sha256)']],
  plain: 'Deliver the very cake you tasted. Don\'t taste one and then bake another to deliver. Bake once, box it, number it, and pass that exact box to the customer.',
  kid: ['Same recipe, so baking again gives the same, no?',
    ['Not for sure. If the shop changes flour this afternoon, a rebake is a different cake.', '“So we must keep the one we tasted!”'],
    ['No, rebuilding can pull a new dependency version, so the digest differs from last time.', '“What\'s die-jest?” All true, but Na only knows flour and eggs. Talk about swapping flour.'],
    ['Yes, with one recipe a hundred bakes come out exactly alike, down to the last crumb.', '“So why was yesterday\'s cake flat?” Same recipe, but flour, oven and hands differ.']],
  gaps: [
    ['Can I just label the box “newest”?', 'That label is on one box in the morning, another by afternoon. Ask which one a customer ate: no idea.', 'Pick “latest tag” and press “Release v42”.'],
    ['How do you know the box wasn\'t swapped inside?', 'Each box has its own mark, worked out from what\'s inside. Change a bit and the mark differs.', 'Pick “Number v42” and press “Release v42”.'],
    ['Why keep old boxes?', 'If a new box is bad, you put the old one out right away, no rebaking.'],
  ],
  when: ['The app passes through many places before users', 'You need to know exactly which version users have', 'You want to roll back without rebuilding'],
  cost: ['Storage fills up, so set an expiry for old versions', 'Config must stay outside the box, one set per place', 'You need a numbering rule, and no overwriting'],
  numbers: [['Builds per version', '1'], ['GitHub keeps artifacts by default', '90 days'], ['v2.4.1 reads as', 'major, minor, patch']],
  say: 'I build exactly once, add a version number and push to the registry. Staging and production pull the same digest, only the config differs. So what users get is exactly what was tested.',
  deep: [
    ['Is the tag “v42” sure never to change?', 'SemVer says a released version must not change. But technically a Docker tag can still be moved to another image. To be sure, name the digest: image@sha256:…'],
    ['How is an artifact different from a cache?', 'A cache holds things that rarely change and can be remade, like downloaded libraries. An artifact is a job\'s output, kept to pass to the next step or to ship.'],
    ['How can one box run on staging and production?', 'Config lives outside: database address, keys and domain are in each place\'s environment variables. Twelve-factor calls build plus config a release.'],
  ],
  quiz: [
    { q: 'Staging green, production red: each place installed libraries and built on its own. Root fix?', a: ['Build once, both places use that one', 'Rebuild in production until it\'s green', 'Add production tests after building'], ok: 0, why: 'Each build can give a different result. With only one, what you tested is what users use.' },
    { q: 'Two servers run the “latest” image but behave differently. Why?', a: ['One server has a slower network', 'Docker edits images after pulling', 'Pulled at different times, tag had moved'], ok: 2, why: 'latest is just a label that jumps to whatever was pushed last. Use a number or a digest to stop the mismatch.' },
    { q: 'You released v2.4.1, then spot a small bug. What now?', a: ['Fix it and overwrite v2.4.1', 'Release v2.4.2 with the fix', 'Delete v2.4.1, reuse the number'], ok: 1, why: 'Someone already has v2.4.1. Overwrite it and two people hold different things under one name.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [-3.7, 0, 3.7], ZF = 2.2, put = (o, x, z, s = 1) => { o.position.set(x, Y, z); o.scale.setScalar(s); return o; };
    k.platform(11.4, 6.7, '#e9dcc6', Y);
    const ovens = X.map(x => put(makeNode(k, { k: 'build' }), x, -2.1, .92)), reg = put(makeNode(k, { k: 'registry' }), 0, -2.1, .98);
    const place = [put(makeNode(k, { k: 'test' }), X[0], .35, .92), put(makeNode(k, { k: 'staging' }), X[1], .35, .92), put(k.shop(C.pink, 'cake'), X[2], .25, .7)];
    const flour = [1, 2].map(i => { const f = put(k.crate(C.red, .42), X[i] + .05, -1.75); f.position.y = 1.36; return f; }), tagS = k.sign('', 1.9, .74, { bg: C.paper, size: .27 }); tagS.position.set(0, 2.35, -1.75);
    // Bục trước mỗi nơi: bánh đặt lên trên, dấu của bánh ghi phía trước
    k.build(X.flatMap(x => [[G.cyl(.62, .68, .26, 32), C.white, x, Y + .13, ZF], [G.cyl(.56, .56, .04, 32), C.wood, x, Y + .27, ZF]]));
    const mark = X.map(x => { const s = k.sign('', 1.5, .42); s.position.set(x, .42, ZF + .8); s.rotation.x = -.5; return s; });
    const cakes = [[C.pink], [C.pink, C.yellow], [C.pink, C.yellow, C.purple]].map(cs => cs.map(c => k.cake(c))), DIG = ['9f3a', '41c7', 'e80d'];
    const ovL = ovens.map((o, i) => k.explain(o, ['Morning oven', 'Noon oven', 'Night oven'][i], () => mode === 'again' ? 'bakes again from the recipe. The libraries may have changed since last time.' : 'bakes each version just once, then puts it in storage.', { y: 2.15 }));
    const regL = k.explain(reg, 'Box store', 'registry: keeps every build, with its label and its own mark (digest).', { y: 2.75 });
    const NAME = ['CI tasting', 'Staging', 'Real shop'], plL = place.map((o, i) => k.explain(o, NAME[i], ['only a pass moves on. The one tasted carries mark 9f3a.', 'staging: tried again somewhere like the real shop, no customers yet.', 'production: customers eat exactly the cake on this stand.'][i], { y: [1.75, 1.85, 2.05][i] }));

    let mode = 'again';
    const reset = () => {
      const again = mode === 'again'; ovens.forEach((o, i) => { o.visible = again || !i; ovL[i].show(o.visible); }); ovL[0].text(again ? 'Morning oven' : 'Oven'); reg.visible = !again; regL.show(!again); tagS.visible = false; flour.forEach(f => { f.visible = false; });
      ovens.forEach((o, i) => { o.position.x = X[i]; }); place.forEach((p, i) => { k.state(p, null); p.position.x = X[i]; plL[i].text(NAME[i]).cls(''); }); cakes.flat().forEach(c => { c.visible = false; }); mark.forEach(s => { s.visible = false; });
      k.stat('n', 0); k.stat('same', '–'); k.stat('prod', '–');
    };
    let builds = 0; const bake = async (i, other) => { k.shake(ovens[i], 650, .05); k.puff([X[i] + .44, 2.1, -2.4], { n: 8, color: '#ffffff', g: -.4, spread: .3, up: .6 }); await k.wait(650); if (!other) k.stat('n', ++builds, builds > 1 ? 'warn' : ''); };
    // Đưa bánh kiểu c từ lò hoặc kho tới bục i, rồi so dấu với cái đã nếm
    const serve = async (i, c, from) => { const g = cakes[i][c]; g.position.set(from, 1.5, -1.3); g.visible = true; k.pop(g); await k.hop(g, { x: X[i], y: Y + .29, z: ZF }, 1.5, 720); mark[i].set('mark ' + DIG[c], c ? C.red : C.mint, '#ffffff'); mark[i].visible = true; };
    const finish = c => { const ok = !c; k.state(place[2], ok ? null : 'hot'); if (!ok) k.shake(place[2]); plL[2].text(ok ? 'The one tasted' : 'Strange cake!').cls(ok ? 'good' : 'hot'); k.puff([X[2], 2.2, .8], { n: 16, color: ok ? [C.mint, C.yellow, C.pink] : C.red }); k.stat('prod', ok ? 'mark 9f3a' : 'mark ' + DIG[c], ok ? 'good' : 'bad'); };
    const release = () => k.run(async () => {
      reset(); builds = 0;
      if (mode === 'again') {
        k.note('Morning: CI bakes one and it tastes good.'); await bake(0); await serve(0, 0, X[0]); plL[0].text('Tasting: pass').cls('good'); k.stat('same', '1/1', 'good'); await k.wait(400);
        flour.forEach(f => { f.visible = true; k.pop(f); }); k.note('Noon: a library releases a new version, like the shop changing flour. Staging rebakes.'); await k.wait(500); await bake(1); await serve(1, 1, X[1]); plL[1].text('A bit off').cls('yel'); k.stat('same', '1/2', 'warn'); await k.wait(400);
        k.note('Evening: the real shop bakes yet again.'); await bake(2); await serve(2, 2, X[2]); k.stat('same', '1/3', 'bad'); finish(2); await k.wait(300); k.note('Three bakes, three cakes. Nobody has tasted the one customers eat.', 'bad'); return;
      }
      const num = mode === 'ver', T = (a, b) => { tagS.set(b ? `v42: 9f3a\nv43: 41c7` : a); tagS.visible = true; k.puff([0, 2.4, -1.5], { n: 6, color: C.yellow }); };
      k.note(num ? 'Bake just once, number it v42, store it.' : 'Bake once, label it “latest” (newest), store it.'); await bake(0); T(num ? 'v42: 9f3a' : 'latest: 9f3a'); await k.wait(500);
      await serve(0, 0, 0); plL[0].text('Tasting: pass').cls('good'); k.stat('same', '1/1', 'good'); await serve(1, 0, 0); plL[1].text('Test: pass').cls('good'); k.stat('same', '2/2', 'good'); await k.wait(300);
      k.note(num ? 'An pushes another build, numbered v43. v42 still points to the old box.' : 'An pushes another build. The “latest” label jumps to the new box, and nobody notices.', num ? '' : 'bad'); await bake(0, true); num ? T('', true) : T('latest: 41c7'); await k.wait(700);
      await serve(2, num ? 0 : 1, 0); k.stat('same', num ? '3/3' : '2/3', num ? 'good' : 'bad'); finish(num ? 0 : 1); await k.wait(300);
      k.note(num ? 'Three places, one mark. Customers get exactly what was tasted.' : 'The real shop takes “latest” and gets An\'s untasted box. A label must be a fixed number.', num ? 'good' : 'bad');
    });
    reset();

    return {
      fit: { center: [0, 1, .1], box: [10.6, 2.9, 6.2], az: .08, pol: .94, tall: { box: [10.2, 2.8, 6], az: 0, pol: .82 } },
      stats: [['n', 'v42 bakes'], ['same', 'Same as tested'], ['prod', 'Users get']],
      controls: [
        { type: 'seg', id: 'mode', label: 'How to deliver', options: [['again', 'Rebuild each time'], ['latest', 'latest tag'], ['ver', 'Number v42']], value: 'again' },
        { type: 'btn', id: 'go', label: 'Release v42', main: true },
      ],
      hello: 'Each place rebakes from the same recipe. Press “Release v42” and compare the three cakes.',
      on(id, v) { if (id === 'go') return release(); mode = v; k.run(async () => reset()); k.note({ again: 'Each place builds its own from code when it needs it.', latest: 'Build once, but the box only says “newest”.', ver: 'Build once, one number per box, never relabeled.' }[v]); },
    };
  },
};
