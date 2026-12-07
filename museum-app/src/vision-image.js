/**
 * src/vision-image.js
 * Mook's Visual Cortex (V1) Real Pixel-Level Image Analyzer.
 *
 * When a Visitor drops, pastes, or uploads an image into chat:
 *  - Computes genuine pixel-level visual features (dominant named colors & hex swatches,
 *    warm/cool tone, brightness, contrast, saturation, aspect/framing, top-vs-bottom balance,
 *    edge/line-art density, and a 15-column V1 retinotopic signature uploaded into Mook's skull!).
 *  - Produces an honest, richly detailed visual perception object for Mook's offline Brain AND
 *    a clean base64 payload for optional multimodal LLM vision (Gemini / OpenAI / Ollama).
 */
import { studyGrid } from './gallery-studies.js';

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    else if (max === g) h = ((b - r) / d + 2) * 60;
    else h = ((r - g) / d + 4) * 60;
  }
  return { h, s, l };
}

function classifyColorBucket(r, g, b) {
  const { h, s, l } = rgbToHsl(r, g, b);
  if (l < 0.14) return { name: 'obsidian black', hex: '#1c1924', code: 9, warm: 0 };
  if (l > 0.88 && s < 0.18) return { name: 'ivory white', hex: '#f3f0ea', code: 8, warm: 0 };
  if (s < 0.14) {
    return l > 0.55
      ? { name: 'soft silver', hex: '#c8c5be', code: 8, warm: 0 }
      : { name: 'slate gray', hex: '#5f636e', code: 9, warm: 0 };
  }
  if (h < 14 || h >= 346) {
    return l > 0.65
      ? { name: 'coral pink', hex: '#ff7fa6', code: 7, warm: 1 }
      : { name: 'crimson red', hex: '#d93848', code: 1, warm: 1 };
  }
  if (h < 38) {
    return l < 0.42
      ? { name: 'warm umber', hex: '#8c5332', code: 5, warm: 1 }
      : { name: 'tangerine orange', hex: '#f0822b', code: 5, warm: 1 };
  }
  if (h < 64) {
    return { name: 'golden yellow', hex: '#e8b93a', code: 3, warm: 1 };
  }
  if (h < 88) {
    return { name: 'chartreuse', hex: '#b5d936', code: 4, warm: 0.4 };
  }
  if (h < 162) {
    return { name: 'emerald green', hex: '#39a857', code: 4, warm: -0.2 };
  }
  if (h < 198) {
    return { name: 'cyan teal', hex: '#1fb9cc', code: 0, warm: -0.8 };
  }
  if (h < 252) {
    return { name: 'cobalt blue', hex: '#2e5be6', code: 2, warm: -1 };
  }
  if (h < 298) {
    return { name: 'cosmic violet', hex: '#8642e6', code: 6, warm: -0.4 };
  }
  return { name: 'rose magenta', hex: '#e85b9c', code: 7, warm: 0.5 };
}

function cleanFilenameToTitle(name = '') {
  return String(name || '')
    .replace(/\.[a-z0-9]{2,5}$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\b(img|image|photo|screenshot|pasted|capture|pic)\s*\d*/gi, '')
    .trim();
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode image.'));
    img.src = src;
  });
}

/**
 * Reads an image File/Blob or data URL, scales it cleanly for chat display & 3D frame mounting,
 * and computes rich real pixel-level visual perception features for Mook's Visual Cortex (V1).
 */
export async function analyzeVisitorImage(fileOrDataUrl, filename = 'visitor-image.png') {
  let rawSrc = '';
  let name = filename;

  if (typeof fileOrDataUrl === 'string') {
    rawSrc = fileOrDataUrl;
  } else if (fileOrDataUrl instanceof Blob) {
    name = fileOrDataUrl.name || filename;
    rawSrc = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(fileOrDataUrl);
    });
  } else {
    throw new Error('Unsupported image input.');
  }

  const img = await loadImageElement(rawSrc);
  const natW = img.naturalWidth || img.width || 256;
  const natH = img.naturalHeight || img.height || 256;
  const aspect = Number((natW / Math.max(1, natH)).toFixed(2));

  // 1. Clean compressed display canvas (max 512px) for chat thumbnail, 3D easel frame & optional VLM upload
  const maxDim = 512;
  const scale = Math.min(1, maxDim / Math.max(natW, natH));
  const dispW = Math.max(16, Math.round(natW * scale));
  const dispH = Math.max(16, Math.round(natH * scale));
  const dispCanvas = document.createElement('canvas');
  dispCanvas.width = dispW;
  dispCanvas.height = dispH;
  const dCtx = dispCanvas.getContext('2d');
  dCtx.drawImage(img, 0, 0, dispW, dispH);
  const dataUrl = dispCanvas.toDataURL('image/jpeg', 0.84);
  const base64 = dataUrl.split(',')[1] || '';

  // 2. 90x90 analysis grid for accurate V1 color, lighting, composition & edge features
  const aw = 90;
  const ah = 90;
  const aCanvas = document.createElement('canvas');
  aCanvas.width = aw;
  aCanvas.height = ah;
  const aCtx = aCanvas.getContext('2d', { willReadFrequently: true });
  aCtx.drawImage(img, 0, 0, aw, ah);
  const { data } = aCtx.getImageData(0, 0, aw, ah);
  const sample = (x, y) => {
    const i = (Math.floor(y * ah) * aw + Math.floor(x * aw)) * 4;
    const opacity = data[i + 3] / 255;
    return [0, 1, 2].map((channel) => data[i + channel] * opacity + 255 * (1 - opacity));
  };

  const buckets = new Map();
  let sumL = 0;
  let sumL2 = 0;
  let sumSat = 0;
  let warmScore = 0;
  let topL = 0;
  let botL = 0;
  let centerSat = 0;
  let borderSat = 0;
  let centerN = 0;
  let borderN = 0;
  let edgeSum = 0;
  let edgeCount = 0;
  const v1Cols = new Float32Array(15);
  const v1Counts = new Float32Array(15);

  const lumaAt = (px, py) => {
    const idx = (py * aw + px) * 4;
    return (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
  };

  for (let y = 0; y < ah; y++) {
    for (let x = 0; x < aw; x++) {
      const idx = (y * aw + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const { s, l } = rgbToHsl(r, g, b);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      sumL += lum;
      sumL2 += lum * lum;
      sumSat += s;
      if (y < ah * 0.45) topL += lum;
      else botL += lum;

      const inCenter = x > aw * 0.25 && x < aw * 0.75 && y > ah * 0.2 && y < ah * 0.8;
      if (inCenter) {
        centerSat += s;
        centerN += 1;
      } else {
        borderSat += s;
        borderN += 1;
      }

      const bucket = classifyColorBucket(r, g, b);
      warmScore += bucket.warm;
      const prev = buckets.get(bucket.name) || { ...bucket, count: 0 };
      prev.count += 1;
      buckets.set(bucket.name, prev);

      if (x > 0 && y > 0) {
        const gx = Math.abs(lum - lumaAt(x - 1, y));
        const gy = Math.abs(lum - lumaAt(x, y - 1));
        const e = Math.min(1, (gx + gy) * 2.2);
        edgeSum += e;
        edgeCount += 1;

        const col = Math.min(14, Math.floor((x / aw) * 15));
        v1Cols[col] += 0.35 + lum * 0.45 + e * 0.35;
        v1Counts[col] += 1;
      }
    }
  }

  const totalPx = aw * ah;
  const avgL = sumL / totalPx;
  const contrast = Math.sqrt(Math.max(0, sumL2 / totalPx - avgL * avgL));
  const avgSat = sumSat / totalPx;
  const avgEdge = edgeSum / Math.max(1, edgeCount);
  const avgTopL = topL / (aw * Math.floor(ah * 0.45));
  const avgBotL = botL / (aw * (ah - Math.floor(ah * 0.45)));
  const avgCenterSat = centerSat / Math.max(1, centerN);
  const avgBorderSat = borderSat / Math.max(1, borderN);

  const v1Strip = Array.from({ length: 15 }, (_, i) =>
    Math.max(0.15, Math.min(1.0, v1Cols[i] / Math.max(1, v1Counts[i])))
  );

  // Rank dominant colors (prefer chromatic colors slightly over pure neutral backdrop if present)
  const ranked = Array.from(buckets.values())
    .map((b) => ({
      ...b,
      pct: Math.round((b.count / totalPx) * 100),
      rankScore: b.count * (b.code === 8 || b.code === 9 ? 0.55 : 1.15),
    }))
    .sort((a, b) => b.rankScore - a.rankScore);

  const dominantColors = ranked.slice(0, 3).filter((c) => c.pct >= 4);
  const primary = dominantColors[0] || { name: 'warm neutral', hex: '#d8ccb8', code: 0, pct: 50 };

  const framing = aspect > 1.25 ? 'wide landscape' : aspect < 0.82 ? 'tall portrait' : 'balanced square';
  const lighting =
    avgL > 0.72 ? 'bright and airy' : avgL < 0.30 ? 'deep and moody' : contrast > 0.25 ? 'high-contrast sunlit' : 'softly lit';
  const colorFeel =
    avgSat < 0.14
      ? 'monochrome / ink-sketch'
      : warmScore / totalPx > 0.18
        ? 'warm sunlit'
        : warmScore / totalPx < -0.18
          ? 'cool atmospheric'
          : 'balanced warm-and-cool';
  const styleGuess =
    avgSat < 0.16 && avgEdge > 0.16
      ? 'crisp line drawing or ink sketch'
      : avgEdge < 0.085
        ? 'bold graphic shapes and smooth gradients'
        : avgEdge > 0.22
          ? 'richly textured, detailed scene'
          : 'expressive illustration or photograph';

  const layoutHints = [];
  if (avgTopL - avgBotL > 0.16) layoutHints.push('bright upper sky/backdrop over a grounded lower subject');
  else if (avgBotL - avgTopL > 0.16) layoutHints.push('glowing lower foreground against a darker upper backdrop');
  if (avgCenterSat - avgBorderSat > 0.12) layoutHints.push('a vivid central focal subject framed by calmer edges');

  const colorListText = dominantColors.map((c) => `${c.name} (${c.pct}%)`).join(', ') || primary.name;
  const hintTitle = cleanFilenameToTitle(name);
  const visualSummary = [
    `a ${lighting}, ${colorFeel} ${framing} image`,
    `dominated by ${colorListText}`,
    `reading like ${styleGuess}`,
    layoutHints.length ? `with ${layoutHints.join(' and ')}` : '',
  ]
    .filter(Boolean)
    .join(', ');

  return {
    filename: name,
    hintTitle,
    width: natW,
    height: natH,
    aspect,
    dataUrl,
    base64,
    mimeType: 'image/jpeg',
    dominantColors,
    primaryColor: primary,
    alienStateCode: primary.code,
    lighting,
    colorFeel,
    framing,
    styleGuess,
    layoutHints,
    avgBrightness: Number(avgL.toFixed(2)),
    avgSaturation: Number(avgSat.toFixed(2)),
    edgeDensity: Number(avgEdge.toFixed(2)),
    grid8x8: studyGrid(sample, 8),
    v1Strip,
    visualSummary,
    paintPrompt: `${dominantColors.slice(0, 2).map((c) => c.name).join(' and ')} ${hintTitle || styleGuess}`,
    capturedAt: Date.now(),
  };
}
