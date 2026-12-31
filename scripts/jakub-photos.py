"""Makes the pictures of Przykład 6 to 10 from one portrait of Jakub Pyszyński.

Source:  src/assets/team/jakub.png (cut-out with a soft edge, not part of the build). It was made
         from the studio photo src/assets/h2/jakub-pyszynski.jpg; the face and figure are unchanged.
Output, in src/assets/team:
    jakub-smooth.webp       the portrait in natural colours, with a clean edge around the head
                            (Przykład 6b to 10 and the list of examples)
    jakub-noir-smooth.webp  the same in black and white, only the green żabot and piping keep their
                            colour (Przykład 6)
    jakub.webp, jakub-noir.webp
                            both with the edge as it was first cut; kept, but on no page
    detal-*.webp            three details of the black and white portrait, on black (Przykład 6);
                            detal-zegarek-kolor.webp is the watch in natural colours (Przykład 6b)

Run from the project folder after replacing the source:
    python3 scripts/jakub-photos.py
Needs Pillow with WebP support and numpy (python3 -m pip install Pillow numpy).
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from statistics import NormalDist

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

TEAM = Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'team'
SOURCE = TEAM / 'jakub.png'

# The green of Przykład 6 (--green in Przyklad6.vue). The żabot is brought to it, so that the
# cloth in the photo and the buttons on the page are one colour.
GREEN = (30, 116, 96)

# Details: name -> left, top, width in px of the source. Every detail is 3:4.
DETAILS = {
    'detal-zabot': (151, 676, 560),
    'detal-mankiet': (560, 1290, 400),
    'detal-zegarek': (165, 1325, 430),
}
DETAIL_SIZE = (660, 880)

# The top of the ear on the left, up to the hair, traced from the studio photo, in px of the source.
# The cut-out has a wedge of the studio wall there and misses the rounding of the ear.
EAR_BOX = (350, 265, 410, 305)
EAR = [(370.6, 296), (370.2, 292), (369.5, 289), (369.9, 286.2), (371.4, 284.3), (373.8, 283.2), (377.2, 282.9),
       (380.4, 284), (383.4, 286.2), (386, 288.8), (387.9, 290.2), (388.6, 288), (388.2, 282), (387.4, 276),
       (386.6, 270), (386, 264), (410, 264), (410, 305), (371, 305)]


def noir(portrait):
    rgb = np.asarray(portrait.convert('RGB')).astype(np.float64) / 255
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]

    # Green cloth: green clearly leads red. Softened, so that its rim has no hard steps.
    lead = np.clip((g - r) / np.maximum(rgb.max(-1), 0.04) / 0.34, 0, 1) * (g > 0.075)
    lead[:600] = 0  # above the collar there is only skin and hair
    mask = Image.fromarray((lead * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5))
    mask = np.asarray(mask.filter(ImageFilter.GaussianBlur(1.1))).astype(np.float64)[..., None] / 255

    # Black and white: a little more red and contrast than plain grey keeps skin light, robe deep.
    grey = 0.42 * r + 0.48 * g + 0.10 * b
    grey = np.clip((grey - 0.028) * 1.10, 0, 1)
    grey = grey + 0.10 * np.sin((grey - 0.5) * 2 * np.pi) * -0.55

    cloth = 0.30 * r + 0.59 * g + 0.11 * b
    level = np.percentile(cloth[mask[..., 0] > 0.9], 80)  # the lit, flat part of the żabot
    target = np.array(GREEN) / 255
    green = np.clip(target * (cloth / level)[..., None], 0, 1)

    out = grey[..., None] * (1 - mask) + green * mask
    out = Image.fromarray((np.clip(out, 0, 1) * 255).round().astype(np.uint8))
    out.putalpha(portrait.getchannel('A'))
    return out


def gauss(values, sigma):
    n = int(3 * sigma) + 1
    kernel = np.exp(-0.5 * (np.arange(-n, n + 1) / sigma) ** 2)
    kernel = (kernel / kernel.sum()).astype(np.float32)
    for _ in range(2):  # down the columns, then along the rows
        padded = np.pad(values, ((n, n), (0, 0)), 'edge')
        values = sum(k * padded[i:i + values.shape[0]] for i, k in enumerate(kernel)).T
    return values.astype(np.float32)


def ramp(values, start, end):
    """0 up to start, 1 from end on, with a soft climb between."""
    t = np.clip((values - start) / (end - start), 0, 1)
    return (t * t * (3 - 2 * t)).astype(np.float32)


def smooth_head(portrait):
    """The portrait with a clean edge from the temples down to the collar.

    The cut-out goes round the head in steps of a pixel and keeps a thin dark rim of the studio wall.
    Here the outline is drawn again as an even line, and the rim takes its colour from just inside it.
    The hair on top, the robe and everything further inside stay as they are.
    """
    rgba = np.asarray(portrait).astype(np.float32)
    rgb, a = rgba[..., :3], rgba[..., 3] / 255
    y, x = np.mgrid[0:portrait.height, 0:portrait.width].astype(np.float32)
    left = x < 540  # the nose

    share = np.linspace(0.0005, 0.9995, 2000)
    sigmas = np.array([NormalDist().inv_cdf(value) for value in share])

    def depth(mask, sigma):  # px inside the edge of the mask, evened out over about sigma px
        return np.interp(gauss(mask, sigma), share, sigmas).astype(np.float32) * sigma

    # Ear, cheek and neck in the light: skin is where red leads blue, which the grey wall never does.
    inner = depth(a, 2)
    warm = np.clip(rgb[..., 0] - rgb[..., 2], 0, None) * (a > 0.5)
    deep = (inner > 4).astype(np.float32)
    usual = gauss(warm * deep, 3) / np.maximum(gauss(deep, 3), 1e-3)
    skin = np.clip((gauss(warm, 0.7) / np.maximum(usual, 12) - 0.5) * 1.6 + 0.5, 0, 1)
    skin = np.maximum(np.minimum(a, skin), inner > 5)
    by_skin = left * ramp(y, 290, 294) * (1 - ramp(y, 512, 524))
    shape = a * (1 - by_skin) + skin * by_skin

    # The top of that ear goes by its outline.
    x0, y0, x1, y1 = EAR_BOX
    outline = Image.new('L', ((x1 - x0) * 8, (y1 - y0) * 8), 0)
    ImageDraw.Draw(outline).polygon([((u - x0) * 8, (v - y0) * 8) for u, v in EAR], fill=255)
    ear = np.zeros_like(a)
    ear[y0:y1, x0:x1] = np.asarray(outline.resize((x1 - x0, y1 - y0), Image.BOX)).astype(np.float32) / 255
    by_outline = (x >= x0) * (x < 392) * (y > 274) * (1 - ramp(y, 291, 295))
    shape = (shape * (1 - by_outline) + ear * by_outline).astype(np.float32)
    exact = np.maximum(by_skin, by_outline).astype(np.float32)

    # Long runs are evened out over 5 px, corners (ears, collar) far less, so that they stay corners.
    # Where the outline still is that of the cut-out, it moves 1 px inwards, off the dark rim.
    inset = 1 - 0.8 * gauss(exact, 2)
    fine = depth(shape, 2) * (1 - exact) + depth(shape, 1.3) * exact - inset
    wide = depth(shape, 5) - inset
    corner = ramp(np.abs(np.clip(fine, -4, 4) - np.clip(wide, -4, 4)), 0.8, 1.8)
    corner = np.clip(gauss(corner, 2) * 1.6, 0, 1)
    inside = wide * (1 - corner) + fine * corner

    # Where all this applies. The hair on the right was cut softly and is left alone.
    part = np.where(left, ramp(y, 104, 140), ramp(y, 215, 265)) * (1 - ramp(y, 520, 560))
    alpha = a * (1 - part) + np.clip(inside / 1.9 + 0.5, 0, 1) * part

    clean = (inside > 2.6).astype(np.float32)
    fill = np.zeros_like(rgb)
    filled = np.zeros(a.shape, bool)
    for sigma in (1.2, 2, 4):  # from the nearest clean pixels, further out from further away
        weight = gauss(clean, sigma)
        colour = np.stack([gauss(rgb[..., i] * clean, sigma) for i in range(3)], -1) / np.maximum(weight, 1e-4)[..., None]
        use = ~filled & (weight > 0.02)
        fill[use] = colour[use]
        filled |= use
    mix = ((1 - ramp(inside, 1.1, 3.6)) * part * filled)[..., None]
    out = np.dstack([rgb * (1 - mix) + fill * mix, alpha * 255])
    return Image.fromarray(out.round().clip(0, 255).astype(np.uint8))


def detail(figure, name):
    left, top, width = DETAILS[name]
    on_black = Image.new('RGBA', figure.size, 'black')
    on_black.alpha_composite(figure)
    return on_black.convert('RGB').crop((left, top, left + width, top + round(width * 4 / 3))).resize(DETAIL_SIZE, Image.LANCZOS)


def save(image, name):
    path = TEAM / f'{name}.webp'
    image.save(path, 'WEBP', quality=84, alpha_quality=100, method=6)
    print(f'{path.name:22} {image.width}x{image.height}  {path.stat().st_size / 1024:5.0f} KB', flush=True)


def main():
    portrait = Image.open(SOURCE).convert('RGBA')
    clean = smooth_head(portrait)
    dark = noir(portrait)

    pictures = {
        'jakub': lambda: portrait,
        'jakub-smooth': lambda: clean,
        'jakub-noir': lambda: dark,
        'jakub-noir-smooth': lambda: noir(clean),
        'detal-zegarek-kolor': lambda: detail(portrait, 'detal-zegarek'),
    }
    for name in DETAILS:
        pictures[name] = lambda name=name: detail(dark, name)

    # Packing the files takes the longest, so they are packed side by side.
    with ThreadPoolExecutor(max_workers=4) as pool:
        jobs = [pool.submit(lambda name=name, make=make: save(make(), name)) for name, make in pictures.items()]
        for job in jobs:
            job.result()


if __name__ == '__main__':
    main()
