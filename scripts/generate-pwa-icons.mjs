import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

// Minimal pure-Node PNG encoder with anti-aliased polygon rasterizer for VIKTRY geometric V icon
function createPNG(width, height, isMaskable = false) {
  const rawData = Buffer.alloc(height * (1 + width * 4));

  // Scale coordinates from 512x512 virtual canvas
  // If maskable, apply 14% safe-zone padding around the emblem
  const pad = isMaskable ? 0.14 : 0.0;
  const innerScale = 1 - pad * 2;

  // Point-in-polygon helper
  function pointInPoly(px, py, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect = ((yi > py) !== (yj > py)) &&
        (px < (xj - xi) * (py - yi) / (yj - yi + 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  const leftWing = [[96, 128], [204, 128], [256, 320], [212, 396]];
  const rightWing = [[416, 128], [308, 128], [236, 396], [284, 396]];
  const diamond = [[256, 112], [284, 168], [256, 224], [228, 168]];

  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + width * 4);
    rawData[rowStart] = 0; // filter type 0

    for (let x = 0; x < width; x++) {
      const idx = rowStart + 1 + x * 4;

      // Normalized 0..512 coordinates
      const u = (x / width);
      const v = (y / height);

      // Background: #080A0F with subtle radial glow
      const dx = u - 0.5;
      const dy = v - 0.5;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const glow = Math.max(0, 1 - dist * 1.8);

      let r = Math.round(8 + glow * 10);
      let g = Math.round(10 + glow * 16);
      let b = Math.round(15 + glow * 22);
      const a = 255;

      // Map to 512 virtual space with safe zone padding
      const vx = ((u - pad) / innerScale) * 512;
      const vy = ((v - pad) / innerScale) * 512;

      if (vx >= 0 && vx <= 512 && vy >= 0 && vy <= 512) {
        if (pointInPoly(vx, vy, diamond)) {
          // Electric Acid Lime #C6FF00
          r = 198;
          g = 255;
          b = 0;
        } else if (pointInPoly(vx, vy, leftWing)) {
          // Gradient from #C6FF00 (top) to #00E5FF (bottom)
          const t = Math.min(1, Math.max(0, (vy - 128) / (396 - 128)));
          r = Math.round(198 * (1 - t) + 0 * t);
          g = Math.round(255 * (1 - t) + 229 * t);
          b = Math.round(0 * (1 - t) + 255 * t);
        } else if (pointInPoly(vx, vy, rightWing)) {
          // Titanium White #F8FAFC
          r = 248;
          g = 250;
          b = 252;
        }
      }

      rawData[idx] = r;
      rawData[idx + 1] = g;
      rawData[idx + 2] = b;
      rawData[idx + 3] = a;
    }
  }

  const compressed = zlib.deflateSync(rawData, { level: 9 });

  function crc32(buf) {
    let crc = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
      crc ^= buf[i];
      for (let j = 0; j < 8; j++) {
        crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
      }
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function chunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crcBuf = Buffer.alloc(4);
    const combined = Buffer.concat([typeBuf, data]);
    crcBuf.writeUInt32BE(crc32(combined), 0);
    return Buffer.concat([len, combined, crcBuf]);
  }

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', compressed),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

const publicDir = path.resolve(process.cwd(), 'public');
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), createPNG(180, 180, false));
fs.writeFileSync(path.join(publicDir, 'pwa-192x192.png'), createPNG(192, 192, false));
fs.writeFileSync(path.join(publicDir, 'pwa-512x512.png'), createPNG(512, 512, false));
fs.writeFileSync(path.join(publicDir, 'pwa-maskable-512x512.png'), createPNG(512, 512, true));

console.log('Generated VIKTRY PWA & iOS PNG icons in /public');
