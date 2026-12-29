// Hòn đảo của khóa này ở trang chọn khóa.
import { makeNode } from './world/models.js';
const at = (m, x, z, s = 1) => { m.position.set(x, 0, z); m.scale.setScalar(s); return m; };
export const island = k => [at(k.shop(k.C.sky, 'cake'), -.85, -.6, 1), at(makeNode(k, { k: 'ci' }), .95, .8, .85), at(makeNode(k, { k: 'repo' }), 1.4, -.8, .8), at(makeNode(k, { k: 'box' }), -.9, 1.3, .9)];
