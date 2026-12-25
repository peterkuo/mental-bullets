// Generates cool-gray Muji index-card PNG icons for Mental Bullets (zero external dependencies).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function blend(bg, fg, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  return [
    Math.round(bg[0] * (1 - a) + fg[0] * a),
    Math.round(bg[1] * (1 - a) + fg[1] * a),
    Math.round(bg[2] * (1 - a) + fg[2] * a)
  ];
}

function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax, pay = py - ay;
  const bax = bx - ax, bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

const bgSlate = [0x2c, 0x42, 0x57];     // cool blueprint steel-navy cover
const cardPaper = [0xf5, 0xf7, 0xf9];   // crisp cool-gray index note paper
const backCard = [0xd6, 0xdd, 0xe4];    // stacked slate card behind
const ink = [0x1a, 0x20, 0x28];         // carbon ink
const inkMuted = [0x58, 0x64, 0x73];    // graphite ruling
const stampRed = [0xa8, 0x48, 0x35];    // restrained vermilion index stamp

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const raw = Buffer.alloc((n * 3 + 1) * n);
  const aa = 1.6 / n;
  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    raw[rowOffset] = 0;
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n - 0.5;
      const v = (y + 0.5) / n - 0.5;
      let col = bgSlate;

      // Offset back index card for crisp paper stack feel
      const dBack = sdRoundedBox(u - 0.032, v + 0.028, 0.255, 0.305, 0.032);
      if (dBack < aa) col = blend(col, backCard, 0.42 * (0.5 - dBack / aa + 0.5));

      // Front cool-gray index card
      const dCard = sdRoundedBox(u + 0.012, v - 0.012, 0.255, 0.305, 0.032);
      if (dCard < aa) {
        col = blend(col, cardPaper, 0.5 - dCard / (aa * 1.1));
        // Subtle graph dot grid inside card
        const gx = Math.abs((((u + 0.5) * 14) % 1) - 0.5);
        const gy = Math.abs((((v + 0.5) * 14) % 1) - 0.5);
        if (Math.hypot(gx, gy) < 0.08 && dCard < -0.025) {
          col = blend(col, [0xc2, 0xcb, 0xd4], 0.55);
        }
      }

      // Precision crosshair / bullet-point ring mark at upper center
      const mx = u + 0.012;
      const my = v + 0.095;
      const dRing = Math.abs(Math.hypot(mx, my) - 0.082) - 0.012;
      const dDot = Math.hypot(mx, my) - 0.028;
      const dTickT = sdSegment(mx, my, 0, -0.118, 0, -0.056) - 0.009;
      const dTickB = sdSegment(mx, my, 0, 0.056, 0, 0.118) - 0.009;
      const dTickL = sdSegment(mx, my, -0.118, 0, -0.056, 0) - 0.009;
      const dTickR = sdSegment(mx, my, 0.056, 0, 0.118, 0) - 0.009;
      const dMark = Math.min(dRing, dTickT, dTickB, dTickL, dTickR);
      if (dMark < aa) col = blend(col, bgSlate, 0.92 * (0.5 - dMark / aa));
      if (dDot < aa) col = blend(col, stampRed, 0.98 * (0.5 - dDot / aa));

      // Crisp left-aligned index text rules
      const dLine1 = sdSegment(u + 0.012, v, -0.145, 0.115, 0.145, 0.115) - 0.013;
      const dLine2 = sdSegment(u + 0.012, v, -0.145, 0.175, 0.095, 0.175) - 0.009;
      const dLine3 = sdSegment(u + 0.012, v, -0.145, 0.225, 0.025, 0.225) - 0.009;
      if (dLine1 < aa) col = blend(col, ink, 0.88 * (0.5 - dLine1 / aa));
      if (dLine2 < aa) col = blend(col, inkMuted, 0.72 * (0.5 - dLine2 / aa));
      if (dLine3 < aa) col = blend(col, inkMuted, 0.55 * (0.5 - dLine3 / aa));

      const px = rowOffset + 1 + x * 3;
      raw[px] = col[0];
      raw[px + 1] = col[1];
      raw[px + 2] = col[2];
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
console.log('Generated icons/app-180.png, app-192.png, app-512.png');
