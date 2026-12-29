// Bản tiếng Anh sinh ra từ mã nguồn tiếng Việt + bảng dịch i18n/en/**. Không sửa tay thư mục en/.
//   node tools/i18n.mjs todo [thư mục]   ghi những câu chưa dịch ra i18n/todo/<file>.txt, mỗi dòng: số, tab, câu Việt
//   node tools/i18n.mjs take             đọc i18n/todo/<file>.en.txt (số, tab, câu Anh; "=" là giữ nguyên), kiểm rồi nhập vào bảng dịch
// Cách dịch: i18n/STYLE.md. Sinh lại en/: node tools/build.mjs
// Bảng dịch của một file: { "t": { "câu Việt": "câu Anh" }, "same": ["chữ giữ nguyên"] }.
// {0}, {1}… là chỗ chèn giá trị, đổi thứ tự được nhưng không được thiếu hay thừa.
import { parse } from 'acorn';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

export const ROOT = path.resolve(import.meta.dirname, '..');
const VI = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i, WORD = /\p{L}{2}/u, GROUP = /^[~$]?\d{1,3}(\.\d{3})+$/, DEC = /^[~<$]?\s?\d+,\d+\s?(%|s|ms|GB|MB|KB|TB|x)?$/, PRICE = /^\d+k$/;
// Chữ không dấu nhưng nhìn giống câu chữ cho người đọc: có khoảng trắng hoặc mở đầu bằng chữ hoa
const MAYBE = s => WORD.test(s) && !/^[#.][\w-]+$|^[Mm][\d.\s-]+|^https?:|^[a-z][\w-]*$|^\d*px|gradient\(|var\(--/.test(s) && (/\s/.test(s.trim()) || /^\p{Lu}/u.test(s.trim()));
const TEXT_ATTR = new Set(['aria-label', 'placeholder', 'title', 'alt', 'text', 'yes', 'no', 'label', 't']);

const walk = (n, f, up) => { if (!n || typeof n.type !== 'string') return; if (f(n, up) === false) return; for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(x => walk(x, f, n)); else if (v && typeof v.type === 'string') walk(v, f, n); } };

/** Mọi chỗ có chữ trong một file: { s, e: vị trí, key, make(bản dịch) } */
export function spots(src) {
  const ast = parse(src, { ecmaVersion: 'latest', sourceType: 'module' }), out = [], shown = new Set();
  // Chữ thường không dấu ("xanh") nhìn như tên biến; chỉ chỗ đứng cho biết nó hiện cho người đọc: k.stat(tên, chữ), .text(chữ), ['Nhãn', 'chữ']
  const show = n => { if (n?.type === 'Literal' && !/^(good|bad|hot|warn|#[\da-f]{3,8})$/i.test(n.value)) shown.add(n); if (n?.type === 'ConditionalExpression') { show(n.consequent); show(n.alternate); } };
  const holes = (t, q0, q1, from, to) => { // chuỗi thô từ `from` tới `to` của template, biểu thức thành {n}
    let key = '', at = from; const ex = [];
    t.expressions.forEach((x, i) => { const a = t.quasis[i].end, b = t.quasis[i + 1].start; if (a >= from && b <= to) { key += src.slice(at, a) + `{${ex.length}}`; ex.push([a, b]); at = b; } });
    return { key: key + src.slice(at, to), ex };
  };
  walk(ast, (n, up) => {
    if (n.type === 'ImportDeclaration' || n.type === 'ImportExpression' || n.type === 'ExportAllDeclaration' || n.type === 'ExportNamedDeclaration' && n.source) return n.type === 'ExportNamedDeclaration' && n.declaration ? undefined : false;
    if (n.type === 'CallExpression' && n.callee.name === 'cx') return false;
    const call = n.type === 'CallExpression' && n.callee.property?.name; if (call === 'stat') show(n.arguments[1]); if (call === 'text') show(n.arguments[0]);
    if (n.type === 'ArrayExpression' && n.elements.length > 1 && typeof n.elements[0]?.value === 'string' && (VI.test(n.elements[0].value) || MAYBE(n.elements[0].value))) n.elements.slice(1).forEach(show);
    if (n.regex && VI.test(n.raw)) return void out.push({ s: n.start, e: n.end, key: n.raw });
    if (n.type === 'Literal' && typeof n.value === 'string') { const q = src[n.start]; out.push({ s: n.start, e: n.end, key: n.value, make: t => q + t.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').split(q).join('\\' + q) + q, prop: up?.type === 'Property' && up.key === n, shown: shown.has(n) }); }
    if (n.type === 'TemplateLiteral' && up?.type !== 'TaggedTemplateExpression') { const h = holes(n, 0, 0, n.start + 1, n.end - 1); out.push({ s: n.start + 1, e: n.end - 1, key: h.key, ex: h.ex }); }
    if (n.type === 'TaggedTemplateExpression') {
      const t = n.quasi, from = t.start + 1, to = t.end - 1, skip = []; t.expressions.forEach((x, i) => skip.push([t.quasis[i].end, t.quasis[i + 1].start]));
      let i = from, tag = false, a = from, hop = 0; const text = (x, y) => { let s = x, e = y; while (s < e && /\s/.test(src[s])) s++; while (e > s && /\s/.test(src[e - 1])) e--; if (s < e) { const h = holes(t, 0, 0, s, e); if (h.key.replace(/\{\d+\}/g, '').trim()) out.push({ s, e, key: h.key, ex: h.ex }); } };
      while (i < to) {
        if (skip[hop] && i === skip[hop][0]) { i = skip[hop++][1]; continue; }
        const c = src[i];
        if (!tag && c === '<') { text(a, i); tag = true; i++; continue; }
        if (tag && (c === '"' || c === "'")) { let j = i + 1, hh = hop; while (src[j] !== c || skip[hh]?.[0] === j) { if (skip[hh] && j === skip[hh][0]) j = skip[hh++][1]; else j++; } const name = /([\w-]+)=$/.exec(src.slice(from, i))?.[1]; if (TEXT_ATTR.has(name) || VI.test(src.slice(i + 1, j)) && hh === hop) { const h = holes(t, 0, 0, i + 1, j); out.push({ s: i + 1, e: j, key: h.key, ex: h.ex, attr: true }); } hop = hh; i = j + 1; continue; }
        if (tag && c === '>') { tag = false; a = i + 1; }
        i++;
      }
      if (!tag) text(a, to);
    }
  });
  out.sort((a, b) => a.s - b.s || b.e - a.e); // ngoài trước trong sau, trái trước phải sau
  return out.filter(x => WORD.test(x.key) || GROUP.test(x.key) || DEC.test(x.key) || PRICE.test(x.key));
}
const auto = k => GROUP.test(k) ? k.replaceAll('.', ',') : DEC.test(k) ? k.replace(',', '.') : null;
const ids = s => (s.match(/\{\d+\}/g) || []).sort().join();

/** Dịch một file. Trả về mã mới và những câu còn thiếu. */
export function translate(src, cat) {
  const need = [], maybe = [], bad = [], list = spots(src), same = new Set(cat.same || []), T = cat.t || {};
  const render = (from, to) => { // áp các chỗ dịch nằm trong đoạn này, từ ngoài vào trong
    let out = '', at = from;
    for (const x of list) {
      if (x.s < at || x.s < from || x.e > to || x.done) continue;
      const t = Object.hasOwn(T, x.key) ? T[x.key] : auto(x.key);
      if (t == null) { if (!same.has(x.key)) (VI.test(x.key) ? need : MAYBE(x.key) || PRICE.test(x.key) || x.shown ? maybe : []).push(x.key); if (!x.ex?.length) continue; }
      if (t != null && ids(t) !== ids(x.key)) { bad.push(x.key); continue; }
      if (t == null) continue; // chưa dịch: giữ nguyên, phần lồng bên trong vẫn được xét ở vòng sau
      out += src.slice(at, x.s) + (x.make ? x.make(t) : x.ex ? t.replace(/`/g, '\\`').replace(/\{(\d+)\}/g, (_, i) => render(...x.ex[i])) : t); at = x.e; x.done = 1;
    }
    return out + src.slice(at, to);
  };
  const code = render(0, src.length).replace(/(toLocaleString|localeCompare)\(([^()]*?)'vi'/g, "$1($2'en'");
  return { code, need: [...new Set(need)], maybe: [...new Set(maybe)], bad };
}

const ls = async (dir, rel = '') => (await Promise.all((await readdir(path.join(ROOT, dir, rel), { withFileTypes: true })).map(e => e.isDirectory() ? ls(dir, path.join(rel, e.name)) : [path.join(dir, rel, e.name)]))).flat();
export const sources = async () => [...await ls('js'), ...await ls('courses')].filter(f => f.endsWith('.js')).sort();
export const table = async f => { try { return JSON.parse(await readFile(path.join(ROOT, 'i18n/en', f.replace(/\.js$/, '.json')), 'utf8')); } catch (e) { if (e.code === 'ENOENT') return {}; throw Error(`i18n/en/${f}: ${e.message}`); } };

if (process.argv[1] === import.meta.filename) {
  const [, , cmd, only = ''] = process.argv, dir = path.join(ROOT, 'i18n/todo'), flat = f => path.join(dir, f.replace(/\.js$/, '').replaceAll('/', '__')); let left = 0, wrong = 0;
  const todo = async f => { const r = translate(await readFile(path.join(ROOT, f), 'utf8'), await table(f)); return [...r.need.map(k => [k, 1]), ...r.maybe.map(k => [k, 0]), ...r.bad.map(k => [k, 1])]; };
  await mkdir(dir, { recursive: true });
  for (const f of await sources()) if (f.startsWith(only)) {
    const list = await todo(f); if (!list.length) continue;
    if (cmd === 'todo') { left += list.length; await writeFile(flat(f) + '.txt', list.map(([k, must], i) => `${i + 1}${must ? '' : '?'}\t${k.replace(/\n/g, '\\n')}`).join('\n') + '\n'); continue; }
    const en = await readFile(flat(f) + '.en.txt', 'utf8').catch(() => null); if (!en) { left += list.length; continue; }
    const got = Object.fromEntries(en.split('\n').filter(Boolean).map(l => { const m = /^(\d+)\??\t(.*)$/.exec(l); return m ? [m[1], m[2].replace(/\\n/g, '\n')] : ['', '']; })), cat = await table(f), T = cat.t || {}, same = new Set(cat.same || []);
    // Số dòng là số trong <file>.txt lúc dịch, không phải thứ tự những câu còn thiếu: nhập lần hai không bị lệch
    const no = Object.fromEntries((await readFile(flat(f) + '.txt', 'utf8')).split('\n').filter(Boolean).map(l => { const m = /^(\d+)\??\t(.*)$/.exec(l); return [m[2].replace(/\\n/g, '\n'), m[1]]; }));
    list.forEach(([k, must]) => {
      const i = no[k] ?? 'mới', v = got[i], say = why => { wrong++; console.log(`${f} ${i}: ${why}\n   ${k}\n   ${v}`); };
      if (v == null || v === '') return say('thiếu'); if (v === '=' || v === k) { if (must) return say('chưa dịch'); same.add(k); return; }
      if (ids(v) !== ids(k)) return say('sai chỗ chèn {n}'); if (VI.test(v)) return say('còn tiếng Việt'); if (/^\s/.test(k) !== /^\s/.test(v) || /\s$/.test(k) !== /\s$/.test(v)) return say('lệch khoảng trắng đầu hoặc cuối'); if (/<\/?[a-z]/.test(v) !== /<\/?[a-z]/.test(k)) return say('lệch thẻ HTML');
      T[k] = v;
    });
    const to = path.join(ROOT, 'i18n/en', f.replace(/\.js$/, '.json')); await mkdir(path.dirname(to), { recursive: true }); await writeFile(to, JSON.stringify({ t: T, ...same.size && { same: [...same] } }, null, 1) + '\n');
  }
  console.log(cmd === 'todo' ? `${left} câu, ở i18n/todo/` : `${wrong} câu cần sửa, ${left} câu chưa ai dịch`);
}
