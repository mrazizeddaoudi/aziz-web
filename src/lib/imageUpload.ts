const MAX_RAW_FILE_BYTES = 20 * 1024 * 1024; // 20 MB before client-side resize/compression
const MAX_TARGET_DATA_URL_LENGTH = 260_000; // ~195 KB binary JPEG for fast loading across devices
const HARD_MAX_DATA_URL_LENGTH = 650_000; // Safe margin below Firestore's 1 MiB document limit

const RASTER_DATA_URL_RE = /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/;

export function isSafeImageDataUrl(raw: string | undefined | null): boolean {
  if (!raw) return false;
  return RASTER_DATA_URL_RE.test(raw.trim());
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('IMAGE_DECODE_FAILED'));
    img.src = src;
  });
}

function renderJpegDataUrl(img: HTMLImageElement, maxSide: number, quality: number): string {
  const naturalW = img.naturalWidth || img.width;
  const naturalH = img.naturalHeight || img.height;
  const scale = Math.min(1, maxSide / Math.max(naturalW, naturalH, 1));
  const targetW = Math.max(1, Math.round(naturalW * scale));
  const targetH = Math.max(1, Math.round(naturalH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('CANVAS_UNAVAILABLE');

  // Fill white backing so transparent PNGs convert cleanly to JPEG
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, targetW, targetH);
  ctx.drawImage(img, 0, 0, targetW, targetH);

  return canvas.toDataURL('image/jpeg', quality);
}

/**
 * Resizes and compresses a photo picked from a phone or computer into a safe,
 * Firestore-compatible JPEG data URL so uploads persist across all devices.
 */
export async function compressImageFile(file: File): Promise<string> {
  if (!file.type || !file.type.startsWith('image/')) {
    throw new Error('INVALID_TYPE');
  }
  if (file.type === 'image/svg+xml') {
    throw new Error('SVG_NOT_ALLOWED');
  }
  if (file.size > MAX_RAW_FILE_BYTES) {
    throw new Error('FILE_TOO_LARGE');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(objectUrl);

    const attempts: Array<{ maxSide: number; quality: number }> = [
      { maxSide: 1280, quality: 0.8 },
      { maxSide: 1280, quality: 0.68 },
      { maxSide: 1080, quality: 0.62 },
      { maxSide: 960, quality: 0.55 },
      { maxSide: 820, quality: 0.48 },
    ];

    let dataUrl = '';
    for (const attempt of attempts) {
      dataUrl = renderJpegDataUrl(img, attempt.maxSide, attempt.quality);
      if (dataUrl.length <= MAX_TARGET_DATA_URL_LENGTH) {
        return dataUrl;
      }
    }

    if (dataUrl.length <= HARD_MAX_DATA_URL_LENGTH && isSafeImageDataUrl(dataUrl)) {
      return dataUrl;
    }

    throw new Error('STILL_TOO_LARGE');
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
