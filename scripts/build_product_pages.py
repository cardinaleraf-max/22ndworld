"""Schede prodotto: unisce i dati letti da 22ndworld.com (scripts/data) e scarica TUTTE le foto della galleria.
Output: public/gallery/<handle>/NN.webp + lib/product-pages.json
"""
import json, os, re, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

HERE = os.path.dirname(__file__)
ROOT = os.path.join(HERE, "..")
BASE = "https://www.22ndworld.com/cdn/shop/files/"
SIZES6 = [{"label": s, "available": None} for s in ["XS", "S", "M", "L", "XL", "XXL"]]

rows = []
for p in json.load(open(os.path.join(HERE, "data", "pages-b3.json"))):
    rows.append(dict(handle=p["handle"], label=p["color_label"], sku=p["sku"], sizes=p["sizes"],
                     composition=p["composition"], made=p["made_in"],
                     images=[u.split("/files/")[1] for u in p["images"]]))
for line in open(os.path.join(HERE, "data", "pages-rest.tsv")):
    if not line.strip(): continue
    h, label, sku, sz, comp, made, imgs = line.rstrip("\n").split("\t")
    sizes = {"S6": SIZES6, "U": [{"label": "Taglia Unica", "available": None}],
             "SOCK": [{"label": "41/45", "available": None}], "NONE": []}[sz]
    rows.append(dict(handle=h, label=None if label == "-" else label, sku=sku, sizes=sizes,
                     composition=None if comp == "-" else comp, made=None if made == "-" else made,
                     images=imgs.split()))

def original(name):
    # "...-A_1024x1024.jpg?v=1" -> "...-A.jpg?v=1" (toglie solo l'ultimo suffisso di miniatura)
    path, q = name.split("?")
    stem, ext = os.path.splitext(path)
    stem = re.sub(r"_1024x1024$", "", stem)
    return f"{stem}{ext}?{q}"

def fetch(job):
    handle, i, name = job
    out_dir = os.path.join(ROOT, "public", "gallery", handle)
    os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, f"{i:02d}.webp")
    if os.path.exists(out): return out, True
    tmp = out + ".src"
    ok = subprocess.run(["curl", "-s", "-f", "-o", tmp, f"{BASE}{original(name)}&width=1600"]).returncode == 0
    if not ok:  # ripiego: la miniatura 1024 indicata dalla pagina
        ok = subprocess.run(["curl", "-s", "-f", "-o", tmp, f"{BASE}{name}"]).returncode == 0
    if not ok: return out, False
    im = Image.open(tmp)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA"); bg = Image.new("RGBA", im.size, (246, 246, 246, 255)); bg.alpha_composite(im); im = bg
    im = im.convert("RGB"); im.thumbnail((1400, 2100), Image.LANCZOS)
    im.save(out, "WEBP", quality=84, method=6); os.remove(tmp)
    return out, True

jobs = [(r["handle"], i + 1, n) for r in rows for i, n in enumerate(r["images"])]
with ThreadPoolExecutor(8) as ex:
    results = list(ex.map(fetch, jobs))
failed = [o for o, ok in results if not ok]
print("immagini", len(jobs), "fallite", len(failed), failed[:5])

pages = {}
for r in rows:
    imgs = [f"/gallery/{r['handle']}/{i + 1:02d}.webp" for i in range(len(r["images"]))
            if os.path.exists(os.path.join(ROOT, "public", "gallery", r["handle"], f"{i + 1:02d}.webp"))]
    pages[r["handle"]] = dict(title=None, price=None, colorLabel=r["label"], sku=r["sku"], sizes=r["sizes"],
                              composition=r["composition"], madeIn=(r["made"] or "").replace("Made in: ", "") or None,
                              description=None, images=imgs)
json.dump(pages, open(os.path.join(ROOT, "lib", "product-pages.json"), "w"), indent=1, ensure_ascii=False)
print("schede", len(pages))
