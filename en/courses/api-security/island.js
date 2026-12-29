// Hòn đảo của khóa này ở trang chọn khóa.
import { makeNode } from './world/models.js';
const at = (m, x, z, s = 1) => { m.position.set(x, 0, z); m.scale.setScalar(s); return m; };
export const island = k => [at(makeNode(k, { k: 'gateway' }), -.55, -.45, .92), at(makeNode(k, { k: 'locker' }), 1.3, -.75, .8), at(makeNode(k, { k: 'vault' }), 1.05, 1.05, .8), at(makeNode(k, { k: 'app' }), -1.25, 1.2, .8)];
