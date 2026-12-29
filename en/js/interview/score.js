// Điểm từng phần của một đề, giữ lần tốt nhất.
import { S, update, award } from '../store.js';
import { MAX } from 'course/interview/parts.js';

export const total = r => Object.values(r?.parts || {}).reduce((a, b) => a + b, 0);
export const save = (id, fn) => update(s => { const r = s.iv[id] = { best: 0, step: 0, ...s.iv[id] }; r.parts ||= {}; fn(r); });
export function score(id, part, ratio) {
  const before = S.iv[id]?.best || 0;
  save(id, r => { r.parts[part] = Math.round(MAX[part] * ratio); r.best = Math.max(r.best, total(r)); });
  const gain = S.iv[id].best - before; if (gain > 0) award(Math.ceil(gain / 2));
}
