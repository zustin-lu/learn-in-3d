// Cảnh 3D cho từng sự cố trong ca trực đêm, viết cạnh các bước của chương đó.
import { CHAPTER_FILES } from './steps.js';
export const SCENES = Object.assign({}, ...CHAPTER_FILES.map(c => c.scenes));
