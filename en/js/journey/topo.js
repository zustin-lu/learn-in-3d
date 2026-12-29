// Tính sẵn sơ đồ của từng bước: base (trước), top (lúc gặp sự cố), aft (sau khi lắp).
import { patch } from '../world/patch.js';
import { STEPS } from 'course/journey/steps.js';

export const TOPO = []; let t = { nodes: {}, links: [] }, m = STEPS[0].m;
for (const s of STEPS) {
  if (s.boss) { TOPO.push({ base: t, top: t, aft: t, m }); continue; }
  const top = patch(t, s.top), aft = patch(top, s.after); TOPO.push({ base: t, top, aft, m }); t = aft; m = s.m2;
}
/** Sơ đồ lúc mời lắp: khối mới hiện mờ, khối cũ nhường chỗ sẵn. */
export function ghost(i) {
  const s = STEPS[i], { top } = TOPO[i], nodes = {};
  if (s.mark) return patch(top, { nodes: { [s.build]: { cta: s.cta } } });
  for (const id in s.after.nodes) { const a = s.after.nodes[id]; if (a && top.nodes[id] && !s.gh) nodes[id] = { x: a.x ?? top.nodes[id].x, z: a.z ?? top.nodes[id].z }; }
  nodes[s.build] = { ...s.after.nodes[s.build], st: 'ghost', load: null, name: s.cta, ...s.gh };
  return patch(top, { nodes });
}
