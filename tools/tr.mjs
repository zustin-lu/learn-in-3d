// Dùng trong *.test.mjs: câu tiếng Việt đổi sang câu tiếng Anh của khóa đang kiểm khi TREE=en, còn lại giữ nguyên
import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
const { TREE = '', COURSE = '' } = process.env, dir = path.join(import.meta.dirname, '..', 'i18n/en/courses', COURSE), T = {};
if (TREE) for (const f of globSync('**/*.json', { cwd: dir })) Object.assign(T, JSON.parse(readFileSync(path.join(dir, f), 'utf8')).t);
export const tr = k => { if (TREE && !(k in T)) throw Error('chưa có bản dịch: ' + k); return TREE ? T[k] : k; };
