// Sinh bởi tools/video/pack.py. sec: video dài bao nhiêu giây, at: mỗi chương bắt đầu ở giây nào. Chưa có video thì null.
const V = {"vi": {"sec": 412, "at": [0, 61.5, 128.8, 209.9, 230.8, 266.4, 310.9, 344.9]}};
export const VIDEO = V[globalThis.document?.documentElement.lang] || null;
