/*
  Line engraving, the way portraits are drawn on banknotes, for Przykład 13: one set of parallel
  lines that bend round the figure and swell where the picture is dark. Under them the green of
  the robe (żabot and piping) is printed as a flat colour.

  What to draw comes from a tone map (src/assets/h13/ryt.webp, made by scripts/jakub-photos.py):
  three grey pictures side by side,
    600 px  darkness of the portrait, from white (no line) to black (almost solid)
    600 px  where the green cloth is
    160 px  relief: how light it is there in general; the lines rise over what is light
*/
const SHARP = 600;
const SOFT = 160;

function plane(pixels, width, height, left, columns) {
  const out = new Float32Array(columns * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < columns; x++) out[y * columns + x] = pixels[(y * width + left + x) * 4] / 255;
  }
  // value at x, y, both in shares of the width of the figure
  return (u, v) => {
    const a = u * columns - 0.5;
    const b = v * columns - 0.5;
    if (a < 0 || b < 0 || a >= columns - 1 || b >= height - 1) return 0;
    const x = a | 0;
    const y = b | 0;
    const i = y * columns + x;
    const p = a - x;
    const q = b - y;
    return (out[i] * (1 - p) + out[i + 1] * p) * (1 - q) + (out[i + columns] * (1 - p) + out[i + columns + 1] * p) * q;
  };
}

export async function loadTones(src) {
  const image = new Image();
  image.src = src;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(image, 0, 0);
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);

  const cloth = document.createElement('canvas'); // the green parts as a stencil, tinted when drawn
  cloth.width = SHARP;
  cloth.height = height;
  const stencil = cloth.getContext('2d');
  const mask = stencil.createImageData(SHARP, height);
  for (let i = 0; i < SHARP * height; i++) {
    const value = data[(((i / SHARP) | 0) * width + SHARP + (i % SHARP)) * 4] / 255;
    mask.data[i * 4 + 3] = 255 * Math.min(1, Math.max(0, (value - 0.36) / 0.28));
  }
  stencil.putImageData(mask, 0, 0);

  return {
    ratio: height / SHARP,
    dark: plane(data, width, height, 0, SHARP),
    relief: plane(data, width, height, SHARP * 2, SOFT),
    cloth,
  };
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// How far a line sinks at u, v: a globe for the head, a barrel for the body.
function form(u, v) {
  const head = 1 - smooth(0.42, 0.56, v);
  const hx = (u - 0.485) / 0.165;
  const bx = (u - 0.49) / 0.62;
  return (
    head * (1 / (1 + 0.55 * hx * hx + 0.45 * hx ** 4)) * ((v - 0.262) / 0.225) * 0.05 +
    (1 - head) * Math.sqrt(Math.max(0, 1 - bx * bx)) * 0.062
  );
}

/**
 * Draws the portrait `width` px wide with its top left corner at 0, 0; one line for every next().
 *   pitch   distance of the lines in px      ink, foil   colours of the lines and of the cloth
 *   height  how far down to draw, in px      negative    true for light lines on a dark page
 *   scale   device pixels in one px
 */
export function* engrave(ctx, tones, { width, height, pitch, ink, foil, scale = 1, negative = false }) {
  const bottom = Math.min(height, tones.ratio * width);

  const tint = document.createElement('canvas');
  tint.width = tones.cloth.width;
  tint.height = tones.cloth.height;
  const t = tint.getContext('2d');
  t.drawImage(tones.cloth, 0, 0);
  t.globalCompositeOperation = 'source-in';
  t.fillStyle = foil;
  t.fillRect(0, 0, tint.width, tint.height);

  const step = Math.max(1, pitch * 0.42);
  const lift = 0.0145; // how much the relief raises a line, in shares of the width
  const row = tint.width / width;
  ctx.imageSmoothingQuality = 'high';
  let printed = 0; // the flat colour runs a little ahead of the lines, in strips of whole pixels

  for (let y = -0.07 * width; y < bottom + 0.03 * width; y += pitch) {
    const strip = Math.min(bottom, Math.round((y + 0.08 * width) * scale) / scale);
    if (strip > printed) ctx.drawImage(tint, 0, printed * row, tint.width, (strip - printed) * row, 0, printed, width, strip - printed);
    printed = Math.max(printed, strip);

    ctx.fillStyle = ink;
    let run = [];
    const flush = () => {
      if (run.length > 6) {
        ctx.beginPath();
        ctx.moveTo(run[0], run[1] - run[2]);
        for (let i = 3; i < run.length; i += 3) ctx.lineTo(run[i], run[i + 1] - run[i + 2]);
        for (let i = run.length - 3; i >= 0; i -= 3) ctx.lineTo(run[i], run[i + 1] + run[i + 2]);
        ctx.fill();
      }
      run = [];
    };
    for (let x = 0; x <= width; x += step) {
      const u = x / width;
      const sunk = y + form(u, y / width) * width;
      const v = sunk / width;
      const dark = tones.dark(u, v);
      if (dark < 0.055) {
        flush();
        continue;
      }
      // a line thins out where it leaves the figure
      const rim = Math.min(tones.dark(u - 0.011, v), tones.dark(u + 0.011, v)) < 0.055 ? 0.45 : 1;
      const tone = negative ? 1.04 - dark : dark;
      const half = Math.min(0.93, Math.max(0.09, tone)) * pitch * 0.5 * rim;
      run.push(x, sunk - tones.relief(u, v) * lift * width, half);
    }
    flush();
    yield y;
  }
}
