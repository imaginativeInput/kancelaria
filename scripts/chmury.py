"""Draws the clouds of Przykład 12: fair-weather clouds out of noise, no photo.

Output:  src/assets/h12/chmury.webp, white with transparency, 1600x900 px. The picture joins up from
         left to right, so the page may repeat and shift it; at the top and bottom it fades out.

Run from the project folder; another seed gives another sky:
    python3 scripts/chmury.py [seed]
Needs Pillow with WebP support and numpy (python3 -m pip install Pillow numpy).
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

OUT = Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'h12' / 'chmury.webp'
W, H = 1600, 900
SEED = 5


def layer(rng, wide, high):
    """Smooth random values, one every `wide` x `high` px, that wrap round at the sides."""
    across, down = max(2, round(W / wide)), int(np.ceil(H / high)) + 3
    grid = rng.random((down, across))
    grid = np.hstack([grid[:, -3:], grid, grid[:, :3]])
    image = Image.fromarray((grid * 255).astype(np.uint8)).resize((round((across + 6) * W / across), round(down * high)), Image.BICUBIC)
    left, top = round(3 * W / across), round(high * 0.7)
    return np.asarray(image)[top:top + H, left:left + W].astype(np.float32) / 255


def noise(rng, cell, octaves, gain=0.5, flat=1.0):
    total, weight, sum_ = 0.0, 1.0, 0.0
    for _ in range(octaves):
        if cell < 3:
            break
        total = total + weight * layer(rng, cell * flat, cell)
        sum_ += weight
        weight *= gain
        cell /= 2
    return total / sum_


def clouds(seed):
    rng = np.random.default_rng(seed)
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    broad = noise(rng, 230, 3, 0.5, 1.7)
    puffs = 1 - np.abs(2 * noise(rng, 90, 6, 0.55, 1.15) - 1)
    dx, dy = noise(rng, 120, 4) - 0.5, noise(rng, 120, 4) - 0.5

    def warp(values, by):
        return values[np.clip(y + dy * by, 0, H - 1).astype(int), (x + dx * by).astype(int) % W]

    # The densest third of it is cloud.
    dense = warp(broad, 55) * 0.70 + warp(puffs, 34) * 0.30
    dense = np.clip((dense - np.quantile(dense, 0.70)) / 0.115, 0, 1)
    dense = dense * dense * (3 - 2 * dense)

    # Light from the upper left.
    wide = np.hstack([dense[:, -80:], dense, dense[:, :80]])
    blurred = Image.fromarray((wide * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(14))
    blurred = np.asarray(blurred).astype(np.float32)[:, 80:-80] / 255
    light = np.clip(0.5 + (np.roll(np.roll(blurred, 12, 0), 9, 1) - blurred) * -2.6, 0, 1)
    shade = np.clip(0.58 + 0.62 * (light - 0.5) + 0.30 * (noise(rng, 24, 4) - 0.5), 0, 1)

    fade = np.clip(np.minimum(y / 60, (H - y) / 60), 0, 1)
    rgba = np.dstack([232 + 23 * shade, 240 + 15 * shade, 246 + 9 * shade, 255 * dense * (0.55 + 0.45 * shade) * fade])
    return Image.fromarray(rgba.clip(0, 255).astype(np.uint8))


if __name__ == '__main__':
    clouds(int(sys.argv[1]) if len(sys.argv) > 1 else SEED).save(OUT, 'WEBP', quality=62, alpha_quality=70, method=5)
    print(f'{OUT.name}  {OUT.stat().st_size / 1024:.0f} KB')
