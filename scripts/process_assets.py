"""Ottimizza le foto prodotto (WebP) e crea i cut-out trasparenti per la rella 3D."""
import json, os
from PIL import Image, ImageDraw, ImageFilter, ImageChops

HERE = os.path.dirname(__file__)
RAW = os.path.join(HERE, "..", ".assets-raw")
PUB = os.path.join(HERE, "..", "public")
os.makedirs(os.path.join(PUB, "products"), exist_ok=True)
os.makedirs(os.path.join(PUB, "rail"), exist_ok=True)
BG = (246, 246, 246)
manifest = json.load(open(os.path.join(RAW, "manifest.json")))

def load_flat(path):
    im = Image.open(path)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA"); flat = Image.new("RGBA", im.size, BG + (255,)); flat.alpha_composite(im); return flat.convert("RGB")
    return im.convert("RGB")

from cutout import cut, place
from catalog import label
from concurrent.futures import ProcessPoolExecutor

# 1) Cut-out trasparenti di tutti i prodotti (griglia shop): 900x1125 (4:5)
def job(args):
    handle, side, src = args
    out = os.path.join(PUB, "products", f"{handle}-{side}.webp")
    if os.path.exists(out): return
    place(cut(os.path.join(RAW, src)), 900, 1125, 0.07, 0.84, 0.07).save(out, "WEBP", quality=86, method=6)

CW, CH = 800, 1141
RAIL = [
 "jersey-t-shirt-unisex-off-white-f4ttmath004-002",
 "sweatshirt-unisex-cielo-sky-f4ttmasw003-186",
 "hoodie-unisex-bordeaux-f4ttmahs002-177",
 "sweatshirt-unisex-tiffany-f4ttmasw003-114",
 "hoodie-zip-unisex-grigio-melange-melange-gray-f4ttmazh001-101",
 "jersey-t-shirt-unisex-nero-black-f4ttmath004-110",
 "hoodie-unisex-tabacco-tobacco-f4ttmahs002-097",
 "sweatshirt-unisex-verde-green-f4ttmasw003-080",
 "hoodie-unisex-crema-cream-f4ttmahs002-013",
 "hoodie-zip-unisex-blu-blue-f4ttmazh001-060",
]
by = {p["handle"]: p for p in manifest}
def rail_job(args):
    h, side = args
    out = os.path.join(PUB, "rail", f"{h}-{side[0]}.webp")
    place(cut(os.path.join(RAW, by[h][side])), CW, CH, 0.035, 0.9).save(out, "WEBP", quality=88, method=6)

if __name__ == "__main__":
    jobs = [(p["handle"], side[0], p[side]) for p in manifest for side in ("front", "back") if p[side]]
    with ProcessPoolExecutor() as ex:
        list(ex.map(job, jobs))
        list(ex.map(rail_job, [(h, s) for h in RAIL for s in ("front", "back")]))
    print("cutouts", len(jobs))

    # 3) Loghi: versione leggera
    for n in ("logo-22", "logo-22nd-dark"):
        im = Image.open(os.path.join(PUB, "brand", f"{n}.png")); im.thumbnail((1200, 1200), Image.LANCZOS)
        im.save(os.path.join(PUB, "brand", f"{n}.png"), optimize=True)
    # 4) Colore swatch: mediana della zona centrale della foto
    def swatch(path):
        im = load_flat(path); w, h = im.size
        box = im.crop((int(w*.32), int(h*.42), int(w*.46), int(h*.56))).resize((1, 1), Image.BOX)
        return "#%02x%02x%02x" % box.getpixel((0, 0))
    for p in manifest:
        p["swatch"] = swatch(os.path.join(RAW, p["back"] if p["family"] in ("beanie", "socks") else (p["front"] or p["back"])))
        p["rail"] = p["handle"] in RAIL
        p["color"] = label(p["handle"])
    json.dump(manifest, open(os.path.join(HERE, "..", "lib", "catalog.json"), "w"), indent=1, ensure_ascii=False)
