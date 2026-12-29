// Chụp từng mô hình của một khóa, to và rõ, để soi xem có đẹp và có nói đúng việc của nó không.
//   npm start, rồi: PLAYWRIGHT=<đường dẫn playwright> node tools/models.mjs <khóa> <thư mục ảnh> [cổng] [trạng thái: good|hot|dead] [mô hình…]
import { mkdirSync } from 'node:fs';
const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
const [, , course, out, port = 8080, state = '', ...only] = process.argv; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=metal', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 480, height: 480 } }); p.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
await p.goto(`http://127.0.0.1:${port}/vi/${course}/`); await p.waitForFunction(() => window.__stage?.view);
const shots = await p.evaluate(async ([course, state, only]) => {
  const { Kit } = await import('app/three/kit.js'), { KINDS, makeNode } = await import(`/courses/${course}/world/models.js`), st = window.__stage, out = [], cv = st.renderer.domElement;
  st.setActive(false); Object.assign(st.host.style, { position: 'fixed', inset: 0, width: '480px', height: '480px' }); st.dpr = 1; st.resize(); st.inset = [0, 0];
  for (const id of Object.keys(KINDS).filter(i => !only.length || only.includes(i))) {
    const K = KINDS[id], k = new Kit(st), g = makeNode(k, { k: id }); if (state && state !== '-') k.state(g, state);
    // Hai góc nhìn thật của app: máy tính (-.32) và điện thoại (-1.02)
    const src = [[-.32, .98], [-1.02, .8]].map(([az, pol]) => { k.fit = { center: [0, K.h * .46, 0], box: [K.r * 2, K.h, K.r * 2], az, pol }; st.show(k, true); for (let i = 0; i < 40; i++) st.draw(.03); return cv.toDataURL('image/webp', .9); });
    let tri = 0, n = 0; g.traverse(o => { if (o.isMesh) { n++; tri += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); } });
    out.push({ id, name: K.name, what: K.what, tri: Math.round(tri), n, src }); k.dispose();
  }
  return out;
}, [course, state, only]);
await p.setViewportSize({ width: 1960, height: 1330 });
for (let i = 0; i < shots.length; i += 12) {
  await p.setContent(`<body style="margin:0;background:#fff;font:600 19px system-ui;display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${shots.slice(i, i + 12).map(s => `<div><div style="display:flex">${s.src.map(u => `<img src="${u}" style="width:50%;height:370px;object-fit:cover">`).join('')}</div>${s.id} · ${s.name} <small style="color:#888">${s.tri} tam giác, ${s.n} lưới</small><div style="font:14px system-ui">${s.what}</div></div>`).join('')}`);
  await p.screenshot({ path: `${out}/${course}${state && state !== '-' ? '-' + state : ''}-${i / 12 + 1}.jpg`, type: 'jpeg', quality: 86 });
}
console.log(`${course}: ${shots.length} mô hình, nặng nhất: ${shots.sort((a, b) => b.tri - a.tri).slice(0, 5).map(s => `${s.id} ${s.tri}`).join(', ')}`); await b.close();
const heavy = shots.filter(s => s.tri > 4000); if (heavy.length) { console.log('Quá 4.000 tam giác (docs/LESSON.md):', heavy.map(s => s.id).join(', ')); process.exitCode = 1; }
