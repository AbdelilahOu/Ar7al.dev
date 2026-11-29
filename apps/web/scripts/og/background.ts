import { join } from "node:path";

import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;
const CELL = 3;
const PAPER = [250, 249, 246];
const INK = [28, 27, 25];
const START = 0.68;

const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];

function field(x: number, y: number): number {
  const ramp = Math.max(0, (x - START) / (1 - START));
  const wave = 0.12 * Math.sin(y * 7 + x * 3);
  return Math.min(0.9, Math.max(0, ramp + wave * ramp));
}

const cols = Math.ceil(WIDTH / CELL);
const rows = Math.ceil(HEIGHT / CELL);
const pixels = Buffer.alloc(WIDTH * HEIGHT * 3);

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const on = field(col / cols, row / rows) > (BAYER[row % 8][col % 8] + 0.5) / 64;
    const color = on ? INK : PAPER;
    for (let dy = 0; dy < CELL; dy++) {
      for (let dx = 0; dx < CELL; dx++) {
        const x = col * CELL + dx;
        const y = row * CELL + dy;
        if (x >= WIDTH || y >= HEIGHT) continue;
        const index = (y * WIDTH + x) * 3;
        pixels[index] = color[0];
        pixels[index + 1] = color[1];
        pixels[index + 2] = color[2];
      }
    }
  }
}

const out = join(import.meta.dir, "../../src/lib/assets/og/dither-light.png");
await sharp(pixels, { raw: { width: WIDTH, height: HEIGHT, channels: 3 } })
  .png({ palette: true, colours: 2, effort: 10 })
  .toFile(out);

console.log(`Wrote ${out}`);
