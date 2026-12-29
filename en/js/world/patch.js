/** Áp một bản vá lên sơ đồ: nodes gộp theo id (null = bỏ), links gộp theo cặp ([a,b,null] = bỏ). */
export function patch(t, p) {
  if (!p) return t;
  const nodes = p.only ? Object.fromEntries(p.only.filter(id => t.nodes[id]).map(id => [id, t.nodes[id]])) : { ...t.nodes };
  for (const id in p.nodes) { if (p.nodes[id] === null) delete nodes[id]; else { nodes[id] = { ...nodes[id], ...p.nodes[id] }; } }
  const links = (p.clear ? [] : t.links).filter(([a, b]) => nodes[a] && nodes[b]).map(l => [...l]);
  for (const [a, b, o] of p.links || []) { const i = links.findIndex(l => l[0] === a && l[1] === b); if (o === null) { if (i >= 0) links.splice(i, 1); } else if (i >= 0) links[i] = [a, b, { ...links[i][2], ...o }]; else links.push([a, b, o || {}]); }
  return { nodes, links };
}
