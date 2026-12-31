"""Makes the pictures of Przykład 6 to 13 from one portrait of Jakub Pyszyński.

Source:  src/assets/team/jakub.png (cut-out with a soft edge, not part of the build). It was made
         from the studio photo src/assets/h2/jakub-pyszynski.jpg; the face and figure are unchanged.
Output, in src/assets/team:
    jakub-smooth.webp       the portrait in natural colours, with a clean edge around the head
                            (Przykład 6b to 13 and the list of examples)
    jakub-noir-smooth.webp  the same in black and white, only the green żabot and piping keep their
                            colour (Przykład 6)
    jakub.webp, jakub-noir.webp
                            both with the edge as it was first cut; kept, but on no page
    detal-*.webp            three details of the black and white portrait, on black (Przykład 6);
                            detal-zegarek-kolor.webp is the watch in natural colours (Przykład 6b)
and in src/assets/h9:
    toga-maska.webp     where the small print of Przykład 9 lies: the cloth of the robe, without
                        collar, cuffs, żabot, hands and watch; fainter in the shade of the folds
and in src/assets/h13:
    ryt.webp            what the engraver of Przykład 13 goes by (src/components/engraving/engrave.js):
                        three grey pictures side by side

Run from the project folder after replacing the source:
    python3 scripts/jakub-photos.py
Needs Pillow with WebP support and numpy (python3 -m pip install Pillow numpy).
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from statistics import NormalDist

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ASSETS = Path(__file__).resolve().parent.parent / 'src' / 'assets'
TEAM = ASSETS / 'team'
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

# Parts of the robe that stay plain in Przykład 9, as outlines in px of the source.
# The stripes themselves are drawn by src/components/print/stripes.js, in the same px.
COLLAR = [(445, 530), (300, 612), (250, 640), (222, 690), (206, 780), (212, 850), (235, 885), (262, 890), (300, 872),
          (340, 834), (400, 764), (440, 719), (478, 700), (505, 749), (540, 819), (575, 866), (610, 884), (650, 884),
          (700, 854), (760, 799), (812, 729), (862, 659), (910, 612), (800, 540), (690, 470), (655, 300), (430, 300)]
CUFFS = [
    [(605, 1345), (640, 1400), (700, 1487), (800, 1588), (912, 1668), (912, 1690), (790, 1850), (560, 1650), (490, 1600), (430, 1470)],
    [(134, 1486), (300, 1390), (352, 1486), (420, 1700), (150, 1770), (110, 1560)],
]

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


def soft(values, size, blur):
    """A mask of 0 to 1, cleaned of specks, grown by about size / 2 px, with a soft rim."""
    image = Image.fromarray((np.clip(values, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(size))
    return np.asarray(image.filter(ImageFilter.MaxFilter(size)).filter(ImageFilter.GaussianBlur(blur))).astype(np.float64) / 255


def cloth(portrait):
    rgb = np.asarray(portrait.convert('RGB')).astype(np.float64) / 255
    r, g, b, peak = rgb[..., 0], rgb[..., 1], rgb[..., 2], rgb.max(-1)

    green = np.clip((g - r) / np.maximum(peak, 0.04) / 0.34, 0, 1) * (g > 0.075)
    green[:600] = 0
    skin = (r - b > 0.055) & (peak > 0.10)
    bright = peak > 0.30  # lit skin and the watch
    mask = (1 - soft(green, 5, 1.2)) * (1 - soft(skin, 9, 2)) * (1 - soft(bright, 9, 2))

    plain = Image.new('L', portrait.size, 255)
    for outline in (COLLAR, *CUFFS):
        ImageDraw.Draw(plain).polygon(outline, fill=0)
    mask *= np.asarray(plain.filter(ImageFilter.GaussianBlur(1.5))).astype(np.float64) / 255

    # A little inside the figure, so that no letter hangs over its edge.
    mask *= np.asarray(portrait.getchannel('A').filter(ImageFilter.MinFilter(7)).filter(ImageFilter.GaussianBlur(2))).astype(np.float64) / 255
    mask[:600] = 0  # his hair and pupils are as dark as the robe, which starts below the collar

    light = np.clip((0.30 * r + 0.59 * g + 0.11 * b) / 0.17, 0, 1)
    light = np.asarray(Image.fromarray((light * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5))).astype(np.float64) / 255
    out = Image.new('RGBA', portrait.size)
    out.putalpha(Image.fromarray((mask * (0.34 + 0.66 * light) * 255).round().astype(np.uint8)))
    return out.resize((portrait.width // 2, portrait.height // 2), Image.LANCZOS)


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


def tones(portrait):
    """How dark the lines are to be, where the green cloth is, and the relief that bends the lines.

    The face keeps its soft shades. The robe, nearly black in the photo, is opened up so that its
    folds show. Side by side: darkness (600 px wide), green cloth (600), relief (160).
    """
    width = 740
    zoom = width / 555  # the outlines of head and collar below were measured on a picture 555 px wide
    small = portrait.resize((width, round(portrait.height * width / portrait.width)), Image.LANCZOS)
    rgba = np.asarray(small).astype(np.float32) / 255
    r, g, b, a = (rgba[..., i] for i in range(4))
    peak = rgba[..., :3].max(-1)
    light = 0.30 * r + 0.59 * g + 0.11 * b
    within = (a > 0.5).astype(np.float32)
    y, x = np.mgrid[0:small.height, 0:width]

    def inside(values, sigma):  # a blur that leaves out everything around the figure
        return gauss(values * within, sigma) / np.maximum(gauss(within, sigma), 1e-3)

    def clean(values, size):
        image = Image.fromarray((np.clip(values, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(size))
        return np.asarray(image).astype(np.float32) / 255

    skin = gauss(clean(((r - b > 0.055) & (peak > 0.13) & (a > 0.5)).astype(np.float32), 9), 2.0)
    green = np.clip((g - r) / np.maximum(peak, 0.04) / 0.34, 0, 1) * (g > 0.075) * (a > 0.6)
    green[:int(300 * zoom)] = 0
    green = gauss(clean(green, 5), 0.8)

    flat = np.clip((light - 0.03) / 0.78, 0, 1) ** 0.78
    face = np.clip(flat + (inside(flat, 1.1) - inside(flat, 9)) * 1.15, 0, 1)
    dark_face = np.clip(1.06 - face * 1.02, 0.10, 0.97)

    robe = np.clip(inside(np.clip(light, 0, 0.4), 2.1) / 0.16, 0, 1) ** 0.55
    around = inside(robe, 23)
    dark_robe = np.clip(0.74 - (robe - around) * 2.0 - (around - 0.45) * 0.55, 0.30, 1)

    hair = (y < 150 * zoom) & (x > 150 * zoom) & (x < 380 * zoom)
    dark_hair = np.clip(0.95 - (np.clip(light / 0.42, 0, 1) ** 0.6 - 0.35) * 1.15, 0.25, 1)
    hair = gauss((hair & (skin < 0.5)).astype(np.float32), 2.0)

    dark = dark_face * skin + (1 - skin) * (dark_hair * hair + dark_robe * (1 - hair))
    dark = dark * (1 - green) + np.clip(0.86 - np.clip((light - 0.05) / 0.26, 0, 1) * 0.62, 0.2, 1) * green
    relief = inside(np.where(skin > 0.5, face, np.clip(robe * 0.8, 0, 1)), 16)

    def bytes_(values):
        return (np.clip(values, 0, 1) * 255).round()

    def blurred(values, sigma):
        return np.asarray(Image.fromarray(np.clip(values, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(sigma))).astype(np.float32)

    # Around the figure the relief goes on as it is at the rim, so that no line jumps there.
    figure = (bytes_(a) > 110).astype(np.float32)
    dark = np.where(figure > 0, np.clip(bytes_(dark), 22, 255), 0)
    relief = bytes_(relief)
    near = blurred(figure * 255, 26) / 255
    relief = blurred(np.where(figure > 0, relief, np.where(near > 0.004, blurred(relief * figure, 26) / np.maximum(near, 0.004), 0)), 5)

    height = round(small.height * 600 / width)
    out = Image.new('L', (600 + 600 + 160, height), 0)
    left = 0
    for part, size in ((dark, (600, height)), (bytes_(green) * figure, (600, height)), (relief, (160, round(height * 160 / 600)))):
        out.paste(Image.fromarray(np.clip(part, 0, 255).astype(np.uint8)).resize(size, Image.LANCZOS), (left, 0))
        left += size[0]
    return out


def detail(figure, name):
    left, top, width = DETAILS[name]
    on_black = Image.new('RGBA', figure.size, 'black')
    on_black.alpha_composite(figure)
    return on_black.convert('RGB').crop((left, top, left + width, top + round(width * 4 / 3))).resize(DETAIL_SIZE, Image.LANCZOS)


def save(image, name, quality=84):
    path = ASSETS / f'{name}.webp'
    image.save(path, 'WEBP', quality=quality, alpha_quality=100, method=6)
    print(f'{path.name:22} {image.width}x{image.height}  {path.stat().st_size / 1024:5.0f} KB', flush=True)


def main():
    portrait = Image.open(SOURCE).convert('RGBA')
    clean = smooth_head(portrait)
    dark = noir(portrait)

    pictures = {
        'team/jakub': lambda: portrait,
        'team/jakub-smooth': lambda: clean,
        'team/jakub-noir': lambda: dark,
        'team/jakub-noir-smooth': lambda: noir(clean),
        'team/detal-zegarek-kolor': lambda: detail(portrait, 'detal-zegarek'),
        'h9/toga-maska': lambda: cloth(portrait),
    }
    for name in DETAILS:
        pictures[f'team/{name}'] = lambda name=name: detail(dark, name)

    # Packing the files takes the longest, so they are packed side by side.
    with ThreadPoolExecutor(max_workers=4) as pool:
        jobs = [pool.submit(lambda name=name, make=make: save(make(), name)) for name, make in pictures.items()]
        jobs.append(pool.submit(lambda: save(tones(clean), 'h13/ryt', 66)))
        for job in jobs:
            job.result()


if __name__ == '__main__':
    main()
