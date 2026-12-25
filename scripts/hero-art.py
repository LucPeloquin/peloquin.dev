"""Generates the site's original textures.

hero-art.webp: the site's own emblem smeared across a dark iridescent foil.
closing-art.webp: a quieter violet foil for the closing panel.
contours.webp: elevation lines for the contact card, used as a CSS mask.

The only input is the emblem in assets/source.
Usage: python3 scripts/hero-art.py   (needs numpy and Pillow)
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 1600, 1400
CHARCOAL = np.array([18, 17, 22.0])
# Indigo, violet, magenta, orange, pale gold: the order the foil turns through.
FOIL = np.array([[44, 48, 122], [82, 44, 170], [124, 72, 218], [168, 34, 104], [206, 92, 58], [226, 200, 122]], np.float32)
FOIL_AT = [0, 0.24, 0.46, 0.68, 0.84, 1]
rng = np.random.default_rng(23)

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)


def noise(cells_x, cells_y):
    grid = Image.fromarray((np.floor(rng.random((cells_y, cells_x)) * 255) / 255).astype(np.float32))
    return np.asarray(grid.resize((W, H), Image.BICUBIC), np.float32)


def blur(a, radius):
    img = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
    return np.asarray(img.filter(ImageFilter.GaussianBlur(radius)), np.float32) / 255


def sample(a, x, y):
    return a[np.clip(y, 0, H - 1).astype(int), np.clip(x, 0, W - 1).astype(int)]


def smear(a, angle, length, steps=48):
    dx, dy = np.cos(angle), np.sin(angle)
    return sum(sample(a, xx + dx * t, yy + dy * t) for t in np.linspace(-length, length, steps)) / steps


def smoothstep(lo, hi, v):
    t = np.clip((v - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


# The emblem, oversized and off-centre, bent out of shape before it is dragged.
source = Image.open("assets/source/tour-de-force-inverted.png").convert("RGBA").getchannel("A")
size = 1900
mark = Image.new("L", (W, H))
mark.paste(source.resize((size, size), Image.LANCZOS).rotate(-31, Image.BICUBIC), (-260, -330))
mark = np.asarray(mark, np.float32) / 255
bend_x, bend_y = noise(4, 4) - 0.5, noise(5, 4) - 0.5
mark = sample(mark, xx + bend_x * 170, yy + bend_y * 170)

# Broad light, then two directions of drag, so edges read as motion.
light = smear(noise(7, 5), 2.05, 460)
light = (light - light.min()) / (light.max() - light.min())
drag = 0.55 * smear(mark, 2.05, 150) + 0.45 * smear(mark, 2.05, 24)
field = blur(0.62 * light + 0.46 * (1 - drag), 3)

# Hard shards cut across the smear.
shards = Image.new("L", (W, H))
draw = ImageDraw.Draw(shards)
for pts, v in [
    ([(1130, 0), (1330, 0), (640, 1400), (470, 1400)], 60),
    ([(1420, 0), (1480, 0), (840, 1400), (800, 1400)], 95),
    ([(0, 300), (0, 120), (760, 760), (700, 900)], 45),
]:
    draw.polygon(pts, fill=v)
field += blur(np.asarray(shards, np.float32) / 255, 7) * 0.55
field -= smoothstep(0.35, 0, np.hypot((xx - 800) / W, (yy - 700) / H)) * 0.34  # quieter ground behind the plaque

tone = smoothstep(0.42, 0.86, field)
tone = 0.12 * smoothstep(0.2, 0.6, field) + 0.88 * tone

# Print grit: fine grain, a few specks, faint construction lines.
grain = rng.normal(0, 1, (H, W)).astype(np.float32)
tone += grain * (0.018 + 0.06 * tone * (1 - tone) * 4)
specks = blur((rng.random((H, W)) > 0.99988).astype(np.float32), 1.3) * 5
tone -= np.clip(specks, 0, 1) * 0.5 * (tone > 0.35)
lines = Image.new("L", (W, H))
draw = ImageDraw.Draw(lines)
for radius in (560, 860):
    draw.ellipse((800 - radius, 700 - radius, 800 + radius, 700 + radius), outline=255, width=2)
tone += np.asarray(lines, np.float32) / 255 * 0.14



def foil(turn):
    return np.stack([np.interp(turn, FOIL_AT, FOIL[:, c]) for c in range(3)], -1)


def contour(field, count, weight):
    """Thin even-width bands at regular steps through a smooth field."""
    steps = field * count
    slope = np.hypot(*np.gradient(steps)) + 1e-4
    return np.clip(weight - np.abs(steps - np.round(steps)) / slope, 0, 1)


def dots(fade):
    grid = np.hypot((xx % 16) - 8, (yy % 16) - 8)
    return np.clip(3.2 - grid, 0, 1) * fade


def compose(turn, tone, lines, print_dots):
    tone = np.clip(tone, 0, 1)[..., None]
    out = CHARCOAL * (1 - tone) + foil(np.clip(turn, 0, 1)) * tone
    out = out * (1 - 0.34 * lines[..., None])
    return out + (np.array([190, 178, 226]) - out) * 0.3 * print_dots[..., None]


swirl = noise(4, 3) + 0.3 * noise(8, 6)
turn = 0.02 + 0.6 * xx / W + 0.62 * (swirl - swirl.mean()) + 0.16 * (1 - yy / H)
image = compose(turn, tone, contour(swirl, 26, 1.3), dots(smoothstep(0.3, 0, xx / W)))
Image.fromarray(np.clip(image, 0, 255).astype(np.uint8)).save("public/brand/tour/hero-art.webp", quality=74, method=6)

# Closing panel: dark on the left for type, foil gathering to the right.
swirl = noise(5, 3) + 0.3 * noise(9, 5)
glow = smear(noise(6, 4), 2.05, 420)
glow = (glow - glow.min()) / (glow.max() - glow.min())
ghost = blur(1 - np.fliplr(drag), 5)
tone = 0.18 + 0.82 * smoothstep(0.42, 1.05, 0.62 * xx / W + 0.34 * glow + 0.34 * ghost) + grain * 0.02
turn = 0.1 + 0.5 * xx / W + 0.45 * (swirl - swirl.mean())
image = compose(turn, tone, contour(swirl, 30, 1.3), dots(smoothstep(0.62, 1, xx / W)))
Image.fromarray(np.clip(image, 0, 255).astype(np.uint8)).crop((0, 300, W, 1000)).save("public/brand/tour/closing-art.webp", quality=74, method=6)

# Contact card: the same lines alone, as a mask.
height = noise(5, 4) + 0.35 * noise(9, 8)
alpha = (contour(height, 15, 1.5) * 255).astype(np.uint8)
contours = np.zeros((H, W, 4), np.uint8)
contours[..., 3] = alpha
Image.fromarray(contours, "RGBA").crop((0, 0, 900, 1400)).save("public/brand/tour/contours.webp", quality=1, alpha_quality=40, method=6)
