"""Converts the team photo cut-outs (transparent PNGs) into WebP files for the site.

Sources: the PNG originals listed in PHOTOS below (kept as they are, not part of the build).
Output:  src/assets/team/*.webp (what the pages load).

Run from the project folder after replacing a source photo:
    python3 scripts/team-photos.py
Needs Pillow with WebP support (python3 -m pip install Pillow).
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'src' / 'assets'
OUT = ASSETS / 'team'

# (source in src/assets, output name in src/assets/team, maximum width in px, crop)
# Portraits are shown at most ~400 px wide, so 1000 px covers 2x screens; the group photo can be
# shown up to ~1000 px wide. crop: width/height ratio to cut the picture to, keeping its top, so
# that all portraits share one frame (5:7); None keeps the picture as it is.
PHOTOS = [
    ('h2/adwokaci.png', 'adwokaci.webp', 2048, None),
    ('h2/jakub-pyszynski.png', 'jakub-pyszynski.webp', 1000, None),
    ('team/wiktoria.png', 'wiktoria.webp', 1000, 5 / 7),
    ('h2/beata.png', 'beata-romaszko-korzon.webp', 1000, None),
]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for src_name, out_name, max_w, crop in PHOTOS:
        src = ASSETS / src_name
        with Image.open(src) as im:
            im = im.convert('RGBA')
            if crop and im.width / im.height < crop:
                im = im.crop((0, 0, im.width, round(im.width / crop)))
            if im.width > max_w:
                im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
            out = OUT / out_name
            # Lossy colour, lossless alpha: keeps the cut-out edges clean.
            im.save(out, 'WEBP', quality=82, alpha_quality=100, method=6)
            print(f'{src_name:24} {src.stat().st_size / 1024:7.0f} KB  ->  {out_name:28} {out.stat().st_size / 1024:6.0f} KB  {im.width}x{im.height}')


if __name__ == '__main__':
    main()
