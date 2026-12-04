"""Colour options for the site: re-hue the indigo family, keep every accent.

Each option keeps the lightness of the original colour (dark tones can be pushed a little darker),
swaps the hue and scales the colourfulness, in OKLCH, then clamps to what a screen can show.
"""
import math

# every colour in the design that belongs to the indigo family (backgrounds, text tints, lines, shadows)
FAMILY = ['#3A2BD9', '#2A1FA8', '#1A1446', '#120D36', '#2B2370', '#2E2670', '#2E2860', '#3A3470', '#4A4480',
          '#5A4CE8', '#8F86E8', '#C9C2F5', '#E4DFFB', '#DAD5FB', '#EFE8FF']
SHADOWS = [(26, 20, 70), (15, 8, 90), (10, 5, 60)]

# name: (file stem, title, hue in degrees, colourfulness factor, how much darker the dark tones go)
PALETTES = {
    'indigo': ('Colours-01-Indigo', 'Indigo (the original)', None, 1.0, 0.0),
    'cobalt': ('Colours-02-Cobalt', 'Cobalt blue', 257, 0.82, -0.02),
    'navy': ('Colours-03-Navy', 'Midnight navy', 262, 0.5, -0.07),
    'teal': ('Colours-04-Teal', 'Deep teal', 205, 0.6, -0.05),
    'forest': ('Colours-05-Forest', 'Forest green', 165, 0.6, -0.05),
    'charcoal': ('Colours-06-Charcoal', 'Charcoal', 285, 0.07, -0.10),
    'espresso': ('Colours-07-Espresso', 'Espresso brown', 55, 0.3, -0.08),
    'burgundy': ('Colours-08-Burgundy', 'Burgundy', 18, 0.6, -0.06),
    'plum': ('Colours-09-Plum', 'Plum', 350, 0.6, -0.06),
    'purple': ('Colours-10-Purple', 'Royal purple', 308, 0.72, -0.04),
}


def _lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def _gam(c):
    return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def to_oklch(rgb):
    r, g, b = (_lin(v) for v in rgb)
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = l ** (1 / 3), m ** (1 / 3), s ** (1 / 3)
    L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    b2 = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    return L, math.hypot(a, b2), math.degrees(math.atan2(b2, a)) % 360


def _to_linear(L, C, h):
    a, b = C * math.cos(math.radians(h)), C * math.sin(math.radians(h))
    l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    return (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)


def to_rgb(L, C, h):
    lo, hi = 0.0, C
    for _ in range(24):  # shrink the colourfulness until the colour fits the screen
        lin = _to_linear(L, hi, h)
        if all(-1e-4 <= v <= 1 + 1e-4 for v in lin):
            break
        mid = (lo + hi) / 2
        if all(-1e-4 <= v <= 1 + 1e-4 for v in _to_linear(L, mid, h)):
            lo = mid
        else:
            hi = mid
        if hi - lo < 1e-4:
            hi = lo
    return tuple(max(0, min(255, round(_gam(max(0, min(1, v))) * 255))) for v in _to_linear(L, hi, h))


def hex_rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def shift(rgb, hue, cf, dl):
    if hue is None:
        return rgb
    L, C, _ = to_oklch(rgb)
    return to_rgb(max(0.06, L + dl) if L < 0.62 else L, C * cf, hue)


def mapping(name):
    """{old hex: new hex} and {old rgba triplet: new triplet} for one option."""
    _, _, hue, cf, dl = PALETTES[name]
    hexes = {h: '#%02X%02X%02X' % shift(hex_rgb(h), hue, cf, dl) for h in FAMILY}
    shadows = {s: shift(s, hue, cf, dl) for s in SHADOWS}
    return hexes, shadows


def contrast(a, b):
    def lum(h):
        r, g, bl = (_lin(v) for v in hex_rgb(h))
        return 0.2126 * r + 0.7152 * g + 0.0722 * bl
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + 0.05) / (y + 0.05)


if __name__ == '__main__':
    for name in PALETTES:
        m, _ = mapping(name)
        p, d, ink, muted, soft, line = (m[k] for k in ('#3A2BD9', '#2A1FA8', '#1A1446', '#4A4480', '#C9C2F5', '#5A4CE8'))
        print(f'{name:9} primary {p} deep {d} ink {ink} muted {muted} soft {soft} line {line}')
        print('          cream on primary %.1f, yellow on primary %.1f, soft on primary %.1f, soft on deep %.1f, muted on cream %.1f, yellow on ink %.1f, mint on primary %.1f'
              % (contrast('#FFF6E6', p), contrast('#FFD23F', p), contrast(soft, p), contrast(soft, d), contrast(muted, '#FFF6E6'), contrast('#FFD23F', ink), contrast('#3DDBA5', p)))
