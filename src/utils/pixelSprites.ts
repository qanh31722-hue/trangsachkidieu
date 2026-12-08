export const MAIN_BOY_SPRITE_SRC = '/assets/aistudio/Screenshot_2026-11-26_135620_09dae525.png';
export const MOM_PORTRAIT_SRC = '/assets/aistudio/Screenshot_2026-11-26_143536_bc61f0d7.png';
export const GUIDE_CAT_SPRITE_SRC = '/src/assets/images/pixel_guide_cat_sprite_1795875443874.jpg';
export const BAC_MICE_SPRITE_SRC = '/src/assets/images/pixel_bac_mice_sprite_1795876628804.jpg';
export const YOUNG_GIRL_SPRITE_SRC = '/src/assets/images/pixel_young_girl_sprite_1796047138345.jpg';
export const MINH_SPRITE_SRC = '/src/assets/images/pixel_minh_sprite_1796403184993.jpg';

// Extract transparent pixel boy sprite by flood-filling dark screenshot checkerboard from borders
export function extractTransparentBoySprite(img: HTMLImageElement): HTMLCanvasElement {
  const w = img.naturalWidth;
  const cropBottom = Math.floor(img.naturalHeight * 0.92);
  const off = document.createElement('canvas');
  off.width = w;
  off.height = cropBottom;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  ctx.drawImage(img, 0, 0, w, cropBottom, 0, 0, w, cropBottom);
  const imgData = ctx.getImageData(0, 0, w, cropBottom);
  const data = imgData.data;

  const isBg = (idx: number) => {
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return maxC < 56 && maxC - minC < 14;
  };

  const visited = new Uint8Array(w * cropBottom);
  const queue = new Int32Array(w * cropBottom);
  let head = 0;
  let tail = 0;

  const pushIfBg = (x: number, y: number) => {
    const p = y * w + x;
    if (visited[p]) return;
    if (isBg(p * 4)) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < w; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, cropBottom - 1);
  }
  for (let y = 0; y < cropBottom; y++) {
    pushIfBg(0, y);
    pushIfBg(w - 1, y);
  }

  while (head < tail) {
    const p = queue[head++];
    data[p * 4 + 3] = 0;
    const px = p % w;
    const py = (p - px) / w;
    if (px > 0) pushIfBg(px - 1, py);
    if (px + 1 < w) pushIfBg(px + 1, py);
    if (py > 0) pushIfBg(px, py - 1);
    if (py + 1 < cropBottom) pushIfBg(px, py + 1);
  }

  ctx.putImageData(imgData, 0, 0);

  let minX = w;
  let minY = cropBottom;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < cropBottom; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) return off;
  const trimmed = document.createElement('canvas');
  trimmed.width = maxX - minX + 1;
  trimmed.height = maxY - minY + 1;
  const tCtx = trimmed.getContext('2d');
  tCtx?.drawImage(
    off,
    minX,
    minY,
    trimmed.width,
    trimmed.height,
    0,
    0,
    trimmed.width,
    trimmed.height
  );
  return trimmed;
}

// Extract transparent pixel sprite by flood-filling pure white backdrop from image borders
export function extractTransparentWhiteBgSprite(
  img: HTMLImageElement,
  clearEnclosedLowerWhite = false
): HTMLCanvasElement {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  ctx.drawImage(img, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  const isBg = (idx: number) => {
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    return r > 228 && g > 228 && b > 228;
  };

  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const pushIfBg = (x: number, y: number) => {
    const p = y * w + x;
    if (visited[p]) return;
    if (isBg(p * 4)) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < w; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    pushIfBg(0, y);
    pushIfBg(w - 1, y);
  }

  while (head < tail) {
    const p = queue[head++];
    data[p * 4 + 3] = 0;
    const px = p % w;
    const py = (p - px) / w;
    if (px > 0) pushIfBg(px - 1, py);
    if (px + 1 < w) pushIfBg(px + 1, py);
    if (py > 0) pushIfBg(px, py - 1);
    if (py + 1 < h) pushIfBg(px, py + 1);
  }

  if (clearEnclosedLowerWhite) {
    const startY = Math.floor(h * 0.72);
    for (let y = startY; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        if (data[idx] > 238 && data[idx + 1] > 238 && data[idx + 2] > 238) {
          data[idx + 3] = 0;
        }
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);

  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) return off;
  const trimmed = document.createElement('canvas');
  trimmed.width = maxX - minX + 1;
  trimmed.height = maxY - minY + 1;
  const tCtx = trimmed.getContext('2d');
  tCtx?.drawImage(
    off,
    minX,
    minY,
    trimmed.width,
    trimmed.height,
    0,
    0,
    trimmed.width,
    trimmed.height
  );
  return trimmed;
}
