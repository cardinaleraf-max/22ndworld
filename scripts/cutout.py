"""Ritaglio prodotti senza aloni.
1) flood-fill dal bordo per trovare lo sfondo (#f6f6f6)
2) sui pixel di contorno stima alpha proiettando il colore osservato sulla retta sfondo->tessuto
3) sostituisce il colore dei pixel di bordo con il colore del tessuto vicino (niente bianco che "sporca")
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

BG = np.array([246, 246, 246], np.float32)
KEY = (255, 0, 255)

def _flat(path):
    im = Image.open(path)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        if im.getextrema()[3][0] < 250:
            return im.convert("RGB"), im.getchannel("A")
        flat = Image.new("RGBA", im.size, (246, 246, 246, 255)); flat.alpha_composite(im); im = flat
    return im.convert("RGB"), None

def _bg_mask(rgb, thresh):
    fill = rgb.copy(); w, h = fill.size
    seeds = [(x, y) for x in range(0, w, 24) for y in (1, h - 2)] + [(x, y) for y in range(0, h, 24) for x in (1, w - 2)]
    for s in seeds:
        if fill.getpixel(s) != KEY:
            ImageDraw.floodfill(fill, s, KEY, thresh=thresh)
    a = np.asarray(fill)
    return (a[..., 0] == 255) & (a[..., 1] == 0) & (a[..., 2] == 255)

def _morph(mask, size, grow):
    im = Image.fromarray((mask * 255).astype(np.uint8))
    im = im.filter(ImageFilter.MaxFilter(size) if grow else ImageFilter.MinFilter(size))
    return np.asarray(im) > 127

def _blur(arr, r):
    im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    return np.asarray(im.filter(ImageFilter.BoxBlur(r))).astype(np.float32)

def _local_color(C, mask, r):
    I = mask.astype(np.float32)
    den = _blur(I * 255, r) / 255
    F = np.stack([_blur(C[..., c] * I, r) / np.maximum(den, 1e-4) for c in range(3)], -1)
    return F, den

def cut(path):
    rgb, given_alpha = _flat(path)
    C = np.asarray(rgb).astype(np.float32)
    if given_alpha is not None:
        fg = np.asarray(given_alpha) >= 128
    else:
        # passo 1: maschera prudente per stimare il colore del capo
        rough = ~_bg_mask(rgb, 12)
        core = _morph(rough, 31, False)
        Fg = np.median(C[core], axis=0) if core.any() else C[rough].mean(0)
        D = float(np.abs(Fg - BG).sum())
        # passo 2: soglia adattiva -> mangia l'alone grigio intorno ai capi scuri/saturi
        t = int(np.clip(0.35 * D, 12, 80))
        fg = ~_bg_mask(rgb, t)
    fg = _morph(_morph(fg, 3, False), 3, True)

    inner = _morph(fg, 13, False)              # 6px dentro il bordo
    F, den = _local_color(C, inner, 10)
    F2, _ = _local_color(C, inner, 40)
    F[den < 0.03] = F2[den < 0.03]

    band = _morph(fg, 5, True) & ~_morph(fg, 7, False)   # fascia di ~3px a cavallo del contorno
    d = F - BG
    d2 = (d * d).sum(-1)
    a = np.clip(((C - BG) * d).sum(-1) / np.maximum(d2, 1), 0, 1)
    weak = d2 < 28 ** 2                         # capi quasi bianchi: alpha dalla maschera ammorbidita
    soft = np.asarray(Image.fromarray((fg * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32) / 255
    a = np.where(weak, soft, a)

    # bordo netto: l'alone sfumato delle foto originali viene tagliato al ~60% della transizione
    a = np.clip((a - 0.6) / 0.28 + 0.5, 0, 1)
    alpha = fg.astype(np.float32)
    alpha[band] = a[band]
    alpha = np.asarray(Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.55))).astype(np.float32) / 255
    alpha[alpha < 0.06] = 0
    band = band | (_morph(fg, 7, True) & ~_morph(fg, 7, False))

    # unmix: colore reale = (C - (1-a)*BG) / a ; dove alpha e' bassa uso il colore locale del tessuto
    un = (C - (1 - alpha[..., None]) * BG) / np.maximum(alpha[..., None], 1e-3)
    w = np.clip((alpha - 0.35) / 0.4, 0, 1)[..., None]
    edge = np.clip(w * un + (1 - w) * F, 0, 255)
    out = C.copy()
    out[band] = edge[band]
    if given_alpha is not None:
        alpha = np.minimum(alpha, np.asarray(given_alpha).astype(np.float32) / 255)
    return Image.fromarray(np.dstack([out, alpha * 255]).astype(np.uint8), "RGBA")

def place(rgba, cw, ch, top, width, bottom_pad=0.01):
    bbox = rgba.getchannel("A").point(lambda v: 255 if v > 30 else 0).getbbox()
    rgba = rgba.crop(bbox)
    s = min(cw * width / rgba.width, ch * (1 - top - bottom_pad) / rgba.height)
    rgba = rgba.resize((round(rgba.width * s), round(rgba.height * s)), Image.LANCZOS)
    canvas = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    canvas.alpha_composite(rgba, ((cw - rgba.width) // 2, round(ch * top)))
    return canvas
