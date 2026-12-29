// Sinh bởi tools/video/pack.py. sec: video dài bao nhiêu giây, at: mỗi chương bắt đầu ở giây nào. Chưa có video thì null.
const V = {"vi": {"sec": 474, "at": [0, 78.7, 110.7, 157.8, 171.9, 241.8, 291.5, 361.3]}, "en": {"sec": 479, "at": [0, 78.6, 112.6, 160.4, 174.7, 246.8, 296.2, 366.1]}};
export const VIDEO = V[globalThis.document?.documentElement.lang] || null;
