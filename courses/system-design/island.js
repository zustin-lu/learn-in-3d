// Hòn đảo của khóa này ở trang chọn khóa.
import { makeNode } from './world/models.js';
const at = (m, x, z, s = 1) => { m.position.set(x, 0, z); m.scale.setScalar(s); return m; };
export const island = k => [at(k.shop(), -.95, -.55, 1.05), at(makeNode(k, { k: 'lb' }), .75, .95, .8), at(makeNode(k, { k: 'server' }), 1.5, -.7, .85), at(makeNode(k, { k: 'db' }), -.95, 1.35, .72)];
