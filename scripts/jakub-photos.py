"""Makes the pictures of Przykład 6 to 13 from one portrait of Jakub Pyszyński.

Source:  src/assets/team/jakub.png (cut-out with a soft edge, not part of the build). It was made
         from the studio photo src/assets/h2/jakub-pyszynski.jpg; the face and figure are unchanged.
Output, in src/assets/team:
    jakub.webp          the portrait in natural colours (Przykład 6 to 13)
    jakub-noir.webp     black and white, only the green żabot and piping keep their colour (Przykład 6,
                        the picture of "Jeden adwokat")
    detal-*.webp        three details of the black and white portrait, on black (Przykład 6)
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


def save(image, name, quality=84):
    path = ASSETS / f'{name}.webp'
    image.save(path, 'WEBP', quality=quality, alpha_quality=100, method=6)
    print(f'{path.name:22} {image.width}x{image.height}  {path.stat().st_size / 1024:5.0f} KB', flush=True)


def main():
    portrait = Image.open(SOURCE).convert('RGBA')
    dark = noir(portrait)
    on_black = Image.new('RGBA', dark.size, 'black')
    on_black.alpha_composite(dark)
    on_black = on_black.convert('RGB')

    pictures = {
        'team/jakub': lambda: portrait,
        'team/jakub-noir': lambda: dark,
        'h9/toga-maska': lambda: cloth(portrait),
    }
    for name, (left, top, width) in DETAILS.items():
        box = (left, top, left + width, top + round(width * 4 / 3))
        pictures[f'team/{name}'] = lambda box=box: on_black.crop(box).resize(DETAIL_SIZE, Image.LANCZOS)

    # Packing the files takes the longest, so they are packed side by side.
    with ThreadPoolExecutor(max_workers=4) as pool:
        jobs = [pool.submit(lambda name=name, make=make: save(make(), name)) for name, make in pictures.items()]
        jobs.append(pool.submit(lambda: save(tones(portrait), 'h13/ryt', 66)))
        for job in jobs:
            job.result()


if __name__ == '__main__':
    main()
