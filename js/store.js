// Tiến độ học: chỉ lưu trong trình duyệt của người học.
const KEY = 'xuong-he-thong:v1';
const blank = () => ({ t: 0, j: { s: 0, b: 0, max: 0 }, seen: {}, srs: {}, xp: 0, days: [], iv: {}, sound: true, fps: false });
const read = () => { try { return { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return blank(); } };
export let S = read();
const subs = new Set();
export const subscribe = f => { subs.add(f); return () => subs.delete(f); };
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* chế độ riêng tư: chỉ giữ trong phiên */ } };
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
  update(s => { const box = grade(s.srs[card]?.box, ok); s.srs[card] = { box, due: ok ? now + GAPS[box] * DAY : now + 6e5, n: (s.srs[card]?.n || 0) + 1, bad: (s.srs[card]?.bad || 0) + (ok ? 0 : 1) }; });
  award(ok ? 5 : 1);
}

export const LEVELS = [[0, 'Thực tập'], [120, 'Junior'], [350, 'Middle'], [750, 'Senior'], [1300, 'Staff'], [2000, 'Principal']];
export function level(xp = S.xp) { let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++; const a = LEVELS[i][0], b = LEVELS[i + 1]?.[0]; return { i, name: LEVELS[i][1], pct: b ? (xp - a) / (b - a) : 1, next: b }; }
