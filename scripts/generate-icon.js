/**
 * Generates a 128x128 PNG icon for the extension.
 * Run: node scripts/generate-icon.js
 */
const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');

const SIZE = 128;
const OUT_DIR = path.join(__dirname, '..', 'images');
const OUT_FILE = path.join(OUT_DIR, 'icon.png');

// IntelliJ / JetBrains style purple
const BG_R = 0x2d;
const BG_G = 0x2e;
const BG_B = 0x82;
const FG_R = 0xff;
const FG_G = 0xff;
const FG_B = 0xff;

const png = new PNG({ width: SIZE, height: SIZE, filterType: -1 });

for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    const idx = (SIZE * y + x) << 2;
    // Letter "I" as a simple shape: vertical bar + top/bottom serifs
    const pad = 24;
    const barW = 20;
    const barLeft = (SIZE - barW) >> 1;
    const inBar = x >= barLeft && x < barLeft + barW;
    const inTop = y >= pad && y < pad + 12;
    const inBottom = y >= SIZE - pad - 12 && y < SIZE - pad;
    const inStem = y >= pad + 12 && y < SIZE - pad - 12;
    const isWhite = inBar && (inTop || inBottom || inStem);

    if (isWhite) {
      png.data[idx] = FG_R;
      png.data[idx + 1] = FG_G;
      png.data[idx + 2] = FG_B;
      png.data[idx + 3] = 255;
    } else {
      png.data[idx] = BG_R;
      png.data[idx + 1] = BG_G;
      png.data[idx + 2] = BG_B;
      png.data[idx + 3] = 255;
    }
  }
}

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

png.pack().pipe(fs.createWriteStream(OUT_FILE)).on('finish', () => {
  console.log('Created', OUT_FILE);
});
