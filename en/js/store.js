// Tiến độ học: chỉ lưu trong trình duyệt của người học, mỗi khóa một ngăn.
import { course } from 'course/course.js';
const KEY = course.key, PREF = 'xuong:prefs'; // âm thanh, đồng hồ khung hình: chung cho mọi khóa
const blank = () => ({ t: 0, j: { s: 0, b: 0, max: 0, done: {} }, seen: {}, srs: {}, xp: 0, days: [], iv: {}, teach: {}, sound: true, fps: false });
const kind = v => (Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v);
const read = () => {
  const d = blank(); try { const o = JSON.parse(localStorage.getItem(KEY)) || {}; for (const k in d) if (kind(o[k]) === kind(d[k])) d[k] = o[k]; } catch { /* dữ liệu hỏng: bắt đầu lại */ }
  try { const p = JSON.parse(localStorage.getItem(PREF)) || {}; for (const k of ['sound', 'fps']) if (typeof p[k] === 'boolean') d[k] = p[k]; } catch { /* như trên */ }
  const { s, b, max, done } = d.j; d.j = { s: s | 0, b: b | 0, max: max | 0, done: done || Object.fromEntries(Array.from({ length: max | 0 }, (_, i) => [i, 1])) }; return d;
};
export let S = read();
const subs = new Set();
export const subscribe = f => { subs.add(f); return () => subs.delete(f); };
globalThis.addEventListener?.('storage', e => { if (e.key === KEY) { S = read(); subs.forEach(f => f()); } });
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); localStorage.setItem(PREF, JSON.stringify({ sound: S.sound, fps: S.fps })); } catch { /* chế độ riêng tư: chỉ giữ trong phiên */ } };
export function update(fn) {
  const n = structuredClone(S); fn(n); n.t = Date.now(); S = n; persist(); subs.forEach(f => f());
}
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const award = xp => update(s => { s.xp += xp; const d = today(); if (!s.days.includes(d)) s.days = [...s.days, d].slice(-400); });
export const markSeen = id => { if (!S.seen[id]) { update(s => { s.seen[id] = Date.now(); }); award(5); } };
export function streak(days = S.days) { const set = new Set(days), d = new Date(); let n = 0; if (!set.has(today(d))) d.setDate(d.getDate() - 1); while (set.has(today(d))) { n++; d.setDate(d.getDate() - 1); } return n; }

// Ôn cách quãng (Leitner 6 hộp): đúng thì lên hộp, sai thì về hộp 1.
export const GAPS = [0, 1, 3, 7, 16, 40];
export const DAY = 864e5;
export const grade = (box, ok) => ok ? Math.min(5, (box || 0) + 1) : 0;
export function review(card, ok, now = Date.now()) {
  const c = S.srs[card], early = ok && c?.box > 0 && c.due > now; // chưa tới hạn mà đúng: không lên hộp, không cộng điểm
  if (!early) update(s => { const box = grade(c?.box, ok), d = new Date(now); d.setHours(4, 0, 0, 0); d.setDate(d.getDate() + GAPS[box]); s.srs[card] = { box, due: ok ? +d : now + 6e5, n: (c?.n || 0) + 1, bad: (c?.bad || 0) + (ok ? 0 : 1), d: c ? c.d : today() }; });
  award(early ? 0 : ok ? 5 : 1);
}

export const LEVELS = [[0, 'Intern'], [120, 'Junior'], [350, 'Mid-level'], [750, 'Senior'], [1300, 'Staff'], [2000, 'Principal']];
export function level(xp = S.xp) { let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++; const a = LEVELS[i][0], next = LEVELS[i + 1]; return { i, name: LEVELS[i][1], pct: next ? (xp - a) / (next[0] - a) : 1, next }; }
