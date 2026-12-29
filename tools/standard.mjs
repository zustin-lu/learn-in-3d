// Chuẩn chung của mọi khóa, viết thành phép kiểm. Lời giải thích và lý do: docs/LESSON.md. `npm test` chạy file này cho từng khóa, cả hai tiếng.
//   node tools/test.mjs [vi|en] [khóa]   liệt kê mọi chỗ lệch chuẩn của một khóa, kể cả khóa đang viết dở
import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { COURSES } from '../courses/list.js';
import { hard, words } from 'app/teach/words.js';
import { patch } from 'app/world/patch.js';
import { order } from 'app/ui/bits.js';
import { line, W, H } from 'app/interview/board.js';

const { COURSE: id, TREE = '' } = process.env, root = path.resolve(import.meta.dirname, '..'), dir = path.join(root, TREE, 'courses', id), home = path.join(root, 'courses', id), wide = TREE === 'en' ? 1.25 : 1; // tiếng Anh dài hơn chút
const bad = [], say = (at, ...m) => bad.push(`${at}: ${m.join(' ')}`), read = f => readFileSync(path.join(dir, f), 'utf8'), low = t => t.toLowerCase();
const fit = (at, name, t, max) => { if (!t) say(at, 'thiếu', name); else if (t.length > max * wide) say(at, `${name} dài ${t.length}, tối đa ${Math.floor(max * wide)}:`, t.slice(0, 60)); };
const part = async (name, fn) => { try { await fn(); } catch (e) { say(name, e.message.split('\n')[0], (e.stack.match(/\n\s+at .*?([\w-]+\.m?js:\d+)/) || [])[1] || ''); } };
/** Câu đúng không được lộ ra chỉ vì nó dài hơn hẳn hai câu kia. */
const fair = (at, a, ok) => { const L = a.map(x => x.length), rest = Math.max(...L.filter((_, i) => i !== ok)); if (L[ok] > 1.35 * rest && L[ok] > rest + 4) say(at, 'đáp án đúng lộ vì dài nhất', L); };
/** Mọi chuỗi hiện ra màn hình: không gạch ngang dài, không chấm phẩy, không emoji; dấu chấm than chỉ ở lời nói trong “…”. */
const clean = (at, o) => { if (typeof o === 'string') { if (/\s[—–]\s|—/.test(o)) say(at, 'gạch ngang dài:', o.slice(0, 60)); if (/;(\s|$)/.test(o)) say(at, 'chấm phẩy:', o.slice(0, 60)); if (/\p{Extended_Pictographic}/u.test(o)) say(at, 'emoji:', o.slice(0, 60)); if (/\p{L}!/u.test(o.replace(/“[^”]*”/g, ''))) say(at, 'chấm than:', o.slice(0, 60)); } else if (o && typeof o === 'object') for (const k in o) clean(at, o[k]); };

const info = COURSES.find(c => c.id === id), { CHAPTERS, CONCEPTS, byId, load } = await import('course/concepts/index.js');

await part('khóa', async () => {
  for (const f of ['course.js', 'home.js', 'island.js', 'video.js', 'world/models.js', 'journey/steps.js', 'journey/scenes.js', 'lab/lab.js', 'lab/sim.js', 'interview/problems.js', 'review/incidents.js', 'review/numbers.js', 'teach/roots.js']) if (!existsSync(path.join(dir, f))) say('khóa', 'thiếu file', f);
  for (const f of ['lab/sim.test.mjs', 'interview/grade.test.mjs']) if (!existsSync(path.join(home, f))) say('khóa', 'thiếu phép kiểm riêng', f);
  if (COURSES.filter(c => c.key === info.key).length > 1) say('khóa', 'key trùng với khóa khác, tiến độ sẽ ghi đè nhau');
  if (info.learn.length !== 6) say('khóa', 'learn cần 6 ý'); fit('khóa', 'head', info.head, 62); fit('khóa', 'gist', info.gist, 150); fit('khóa', 'seo', info.seo, 200); fit('khóa', 'share', info.share, 125); fit('khóa', 'alt', info.alt, 125); fit('khóa', 'cover', info.cover, 60);
  if (CHAPTERS.length !== 8) say('khóa', 'cần 8 chương, đang có', CHAPTERS.length); if (CONCEPTS.length < 36 || CONCEPTS.length > 40) say('khóa', 'cần 36 tới 40 khái niệm, đang có', CONCEPTS.length);
  const { VIDEO } = await import('course/video.js'); if (!VIDEO) say('khóa', 'chưa có video tiếng', TREE || 'vi');
  for (const f of globSync('video/**/*.*', { cwd: home })) if (statSync(path.join(home, f)).size > 25 * 2 ** 20) say('khóa', 'file quá 25 MiB, Cloudflare không nhận:', f);
  for (const f of ['cover.jpg', ...CONCEPTS.map(c => c.id + '.webp')]) if (!existsSync(path.join(home, 'img', TREE || 'vi', f))) say('khóa', 'thiếu ảnh', f + (f === 'cover.jpg' ? `, vẽ bằng: node tools/covers.mjs ${id} ${TREE || 'vi'}` : `, chụp bằng: node tools/shots.mjs ${id} ${TREE || 'vi'} 8080 ${f.slice(0, -5)}`));
  const others = COURSES.map(c => c.id).filter(c => c !== id).join('|');
  for (const f of globSync('**/*.{js,css}', { cwd: home })) { const s = readFileSync(path.join(home, f), 'utf8');
    if (new RegExp(`(from|import\\()\\s*['"\`][^'"\`]*/(${others})/`).test(s)) say(f, 'gọi sang khóa khác');
    for (const [, r, g, b] of s.matchAll(/#([\da-f]{2})([\da-f]{2})([\da-f]{2})\b/gi)) { const v = [r, g, b].map(x => parseInt(x, 16) / 255), hi = Math.max(...v); if (hi - Math.min(...v) > (hi === v[2] ? .5 : .6)) say(f, 'màu gắt, lấy màu trong PAL (js/three/stage.js):', '#' + r + g + b); } }
});

for (const { id: at, vi, gist } of CONCEPTS) await part(at, async () => {
  const c = await load(at), src = read(`concepts/${at}.js`), body = src.replace(/^  plain: [\s\S]*?^  \],\n(?=  when:)/m, '').replaceAll("\\'", "'");
  fit(at, 'tên', vi, 30); fit(at, 'gist', gist, 90); fit(at, 'real', c.real, 30); fit(at, 'say', c.say, 330); clean(at, [gist, { ...c, demo: null }]);
  if (c.map?.length !== 4) say(at, 'map cần 4 cặp'); for (const p of c.map) for (const x of p) fit(at, 'ô map', x, 44);
  for (const k of ['when', 'cost', 'deep', 'quiz', 'gaps']) if (c[k]?.length !== 3) say(at, k, 'cần 3 mục'); if (!(c.numbers?.length >= 2 && c.numbers.length <= 4)) say(at, 'numbers cần 2 tới 4 mục');
  for (const t of [...c.when, ...c.cost]) fit(at, 'when, cost', t, 100); for (const [q, a] of c.deep) { fit(at, 'deep hỏi', q, 85); fit(at, 'deep đáp', a, 350); }
  for (const q of c.quiz) { if (q.a.length !== 3 || !q.a[q.ok]) say(at, 'quiz cần 3 lựa chọn, 1 đúng:', q.q); fit(at, 'quiz hỏi', q.q, 140); fit(at, 'quiz why', q.why, 235); q.a.forEach(x => fit(at, 'quiz lựa chọn', x, 60)); fair(at, q.a, q.ok); }
  if (new Set(c.quiz.map(q => q.ok)).size < 2) say(at, 'ba câu quiz có đáp án đúng cùng một chỗ');
  // Dạy lại cho bé Na: không từ khó, trừ đúng câu "toàn tên gọi"
  const easy = (t, where) => { const h = hard(t); if (h.length) say(at, where, 'còn từ khó', h.map(x => x[0]).join(', ')); }, [q, ok, jargon, wrong] = c.kid, L = [ok, jargon, wrong].map(o => o[0].length);
  easy(c.plain, 'plain'); easy(q, 'kid hỏi'); easy(ok[0], 'kid đúng'); easy(wrong[0], 'kid sai'); if (!hard(jargon[0]).length) say(at, 'câu thứ hai của kid phải toàn tên gọi'); if (words(c.plain) > 48 * wide) say(at, 'plain dài', words(c.plain), 'chữ');
  if (L[0] > Math.max(L[1], L[2]) + 3 || Math.max(...L) > 1.3 * Math.min(...L)) say(at, 'kid: độ dài làm lộ câu đúng', L);
  for (const [ask, a, see] of c.gaps) { if (!ask.endsWith('?')) say(at, 'gaps phải là câu hỏi:', ask); easy(ask, 'gaps'); easy(a, 'gaps'); if (words(a) > 32 * wide) say(at, 'gaps đáp dài', words(a), 'chữ'); for (const [, l] of (see || '').matchAll(/“([^”]+)”/g)) if (!body.includes(l)) say(at, 'gaps chỉ tới nút không có trên mô hình:', l); }
  // Mô hình: bấm được, tự giải thích, có lời chào và số đo
  for (const [k, why] of [[/k\.(explain|tap)\(/, 'k.explain: khối nào cũng phải bấm vào là được giải thích'], [/controls:/, 'controls: nút để người học tự thử'], [/stats:/, 'stats: số đo đổi theo nút'], [/hello:/, 'hello: câu mời bấm thử']]) if (!k.test(src)) say(at, 'demo thiếu', why);
  for (const [, t] of src.matchAll(/k\.explain\([^,]+(?:\([^)]*\))?, '[^']*', '([^']*)'/g)) fit(at, 'explain', t, 90);
});

await part('hành trình', async () => {
  const { STEPS } = await import('course/journey/steps.js'), { SCENES } = await import('course/journey/scenes.js'), { ghost } = await import('app/journey/topo.js');
  const kinds = new Set([...read('world/models.js').split('export const KINDS')[1].matchAll(/^ {2}(\w+): \{ name/gm)].map(m => m[1])), used = new Set(); let t = { nodes: {}, links: [] };
  const good = (at, t, p) => { const N = Object.entries(t.nodes); for (const [a, b, o] of p?.links || []) if (o !== null && !(t.nodes[a] && t.nodes[b])) say(at, `đường ${a}>${b} trỏ vào khối không có`);
    N.forEach(([k, n], i) => { if (!kinds.has(n.k)) say(at, `khối ${k} thiếu loại (${n.k})`); if (!Number.isFinite(n.x + n.z)) say(at, `khối ${k} thiếu tọa độ`); if (n.c && !byId[n.c]) say(at, 'khái niệm lạ', n.c); for (const [j, m] of N.slice(i + 1)) if (Math.hypot(n.x - m.x, n.z - m.z) <= 1.9) say(at, `${k} đè ${j}`); }); };
  for (const ch of CHAPTERS) { const S = STEPS.filter(s => s.ch === ch.n); if (!S.length) { say(`chương ${ch.n}`, 'chưa có bước nào'); continue; } if (S.findIndex(s => s.boss) !== (ch.n > 1 ? S.length - 1 : -1)) say(`chương ${ch.n}`, 'từ chương 2, bước cuối là một ca trực (boss), và chỉ một'); }
  for (const s of STEPS) { const at = `bước ${s.id}`; clean(at, s);
    if (s.boss) { if (SCENES[s.id]?.length !== s.items.length) say(at, 'mỗi ca cần một cảnh trong scenes.js'); SCENES[s.id].forEach((v, i) => { const q = patch(t, v); good(`${at} cảnh ${i}`, q, v); });
      for (const q of s.items) { if (!q.o.includes(q.ok) || new Set(q.o).size !== 4 || q.o.some(c => !byId[c])) say(at, 'cần 4 khái niệm khác nhau, có đáp án:', q.s); if (byId[q.ok]?.ch > s.ch) say(at, 'hỏi thứ chưa học:', q.ok); } continue; }
    if (!byId[s.c]) say(at, 'khái niệm lạ', s.c); used.add(s.c); fit(at, 'tên', s.t, 36); fit(at, 'say', s.say, 175); fit(at, 'win', s.win, 230); fit(at, 'like', s.like, 125); if (s.m.length !== 4 || s.m2.length !== 4) say(at, 'm và m2 cần 4 số');
    if (s.pick) { fit(at, 'ask', s.ask, 70); if (s.pick.length !== 3 || s.pick.filter(p => p.ok).length !== 1) say(at, 'pick cần 3 lựa chọn, 1 đúng'); fair(at, s.pick.map(p => p.t), s.pick.findIndex(p => p.ok)); }
    for (const p of s.pick || []) { fit(at, 'lựa chọn', p.t, 62); fit(at, 'lý do', p.r, 170); if (!p.ok && !p.p) say(at, 'chọn sai mà mô hình không đổi:', p.t); }
    t = patch(t, s.top); good(at + ' lúc hỏng', t, s.top); for (const p of s.pick || []) good(at + ' chọn', patch(t, p.p), p.p); good(at + ' chỗ lắp', ghost(s.i));
    t = patch(t, s.after); good(at + ' sau khi lắp', t, s.after); if (!t.nodes[s.build]) say(at, `build ${s.build} không có sau khi lắp`); for (const p of s.try || []) good(at + ' nghịch', patch(t, p.p), p.p); }
  for (const c of CONCEPTS) if (!used.has(c.id)) say(c.id, 'hành trình chưa dạy');
});

await part('dạy lại', async () => {
  const { FACTS, ROOT } = await import('course/teach/roots.js'), used = new Set(Object.values(ROOT).flatMap(r => r[0])); clean('roots', [FACTS, ROOT]);
  if (Object.keys(FACTS).length !== 10) say('roots', 'cần đúng 10 sự thật gốc'); for (const f in FACTS) if (!used.has(f)) say('roots', 'sự thật không ai dùng:', f);
  for (const c of CONCEPTS) if (!ROOT[c.id]) say(c.id, 'chưa có trong ROOT'); for (const c in ROOT) if (!byId[c]) say('roots', 'khái niệm lạ', c); else for (const f of ROOT[c][0]) if (!FACTS[f]) say(c, 'sự thật lạ', f);
});

await part('ôn tập', async () => {
  const { INCIDENTS } = await import('course/review/incidents.js'), pos = [0, 0, 0, 0]; clean('sự cố', INCIDENTS);
  INCIDENTS.forEach((x, i) => { const at = `sự cố ${i} (${x.a[0]})`, shown = low([x.s, ...x.m.flat()].join(' ')); pos[order(x.s, 4).indexOf(0)]++; if (x.a.length !== 4 || new Set(x.a).size !== 4 || x.a.some(a => !byId[a])) return say(at, 'cần 4 khái niệm khác nhau');
    if (x.m.length !== 2 || x.m.some(p => p.length !== 2)) say(at, 'cần 2 số liệu'); fit(at, 'tình huống', x.s, 150); fit(at, 'why', x.why, 170); for (const n of [byId[x.a[0]].vi, ...byId[x.a[0]].en.split(/ & | \(|, /)]) if (shown.includes(low(n))) say(at, 'tình huống đã nói tên đáp án:', n); });
  if (new Set(INCIDENTS.map(x => x.s)).size !== INCIDENTS.length) say('sự cố', 'có hai tình huống trùng nhau'); if (pos.some(n => n < INCIDENTS.length * .1 || n > INCIDENTS.length * .45)) say('sự cố', 'đáp án đúng dồn về một chỗ', pos);
  for (const c of CONCEPTS) { if (!INCIDENTS.some(x => x.a[0] === c.id)) say(c.id, 'chưa có sự cố nào mà nó là đáp án'); if (!INCIDENTS.some(x => x.a.indexOf(c.id) > 0)) say(c.id, 'chưa từng làm đáp án nhiễu, thấy nó là biết đúng'); }
});

await part('phỏng vấn', async () => {
  const { PROBLEMS, KINDS, grade, sampleBoard } = await import('course/interview/problems.js'); if (new Set(PROBLEMS.map(p => p.id)).size !== 12) say('phỏng vấn', 'cần 12 đề khác nhau');
  const pts = d => { const v = d.match(/-?[\d.]+/g).map(Number), [p, c, q] = v.length === 6 ? [v.slice(0, 2), v.slice(2, 4), v.slice(4)] : [v.slice(0, 2), [(v[0] + v[2]) / 2, (v[1] + v[3]) / 2], v.slice(2)]; return Array.from({ length: 61 }, (_, i) => { const t = i / 60, u = 1 - t; return [0, 1].map(k => u * u * p[k] + 2 * u * t * c[k] + t * t * q[k]); }); };
  for (const p of PROBLEMS) await part('đề ' + p.id, () => { const at = 'đề ' + p.id, s = sampleBoard(p), r = grade(p, s), ids = new Set(s.n.map(n => n[0])); clean(at, p);
    if (r.score !== 100 || r.warn.length) say(at, 'bài mẫu không được 100:', r.score, r.items.filter(i => !i.ok).map(i => i.label)); if (grade(p, { n: [], e: [] }).score || grade(p, null).score) say(at, 'bảng trống mà có điểm');
    if (ids.size !== s.n.length || s.e.some(([a, b]) => !ids.has(a) || !ids.has(b)) || s.n.some(n => !KINDS[n[1]])) say(at, 'bài mẫu có khối hoặc mũi tên lạ');
    for (const w in p.waste) if (p.waste[w] && p.rubric.some(i => [i.k, i.same, i.fan, i.mid].flat().includes(w))) say(at, w, 'vừa cần vừa thừa');
    if (grade(p, { n: s.n, e: [] }).score >= 80) say(at, 'không nối gì mà điểm cao'); if (grade(p, { n: s.n, e: s.e.map(([a, b]) => [b, a]) }).score >= 100) say(at, 'mũi tên ngược vẫn đủ điểm');
    if (p.ask.length !== 7 || p.ask.filter(a => a[1]).length !== 4) say(at, 'ask cần 7 câu, 4 câu đáng hỏi'); if (p.deep.length < 3) say(at, 'deep cần ít nhất 3 câu'); for (const q of [p.est.quiz, p.dataQuiz || p.ruleQuiz]) if (q.a.length !== 3 || !q.a[q.ok] || !q.why) say(at, 'câu hỏi cần 3 lựa chọn, đáp án và lý do');
    for (const tall of [false, true]) { const { n, e } = sampleBoard(p, tall), all = n.map(([id, , x, y]) => ({ id, x, y })), by = Object.fromEntries(all.map(b => [b.id, b])), way = tall ? 'dọc' : 'ngang';
      for (const a of n) for (const b of n) if (a[0] < b[0] && Math.abs(a[2] - b[2]) < W + 16 && Math.abs(a[3] - b[3]) < H + 16) say(at, `bảng ${way}: ${a[4]} đè ${b[4]}`);
      for (const [a, b] of e) if (all.some(k => k !== by[a] && k !== by[b] && pts(line(by[a], by[b], e.some(o => o[0] === b && o[1] === a) ? 9 : 0, all)).some(([x, y]) => x > k.x && x < k.x + W && y > k.y && y < k.y + H))) say(at, `bảng ${way}: mũi tên ${a}>${b} chạy qua khối khác`); } });
});

console.log(bad.length ? `${bad.length} chỗ lệch chuẩn (docs/LESSON.md):\n  ${bad.join('\n  ')}` : `ok ${id}: ${CONCEPTS.length} khái niệm`); process.exit(bad.length ? 1 : 0);
