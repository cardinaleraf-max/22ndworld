"""Archivio permanente: scarica a PIENA risoluzione tutte le foto del sito originale 22ndworld.com
(galleria di ogni prodotto, campagna, loghi) in archive/originals/. Serve quando il vecchio sito non esisterà più."""
import json, os, re, subprocess
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(__file__)
OUT = os.path.join(HERE, "..", "archive", "originals")
BASE = "https://www.22ndworld.com/cdn/shop/files/"

def gallery_rows():
    rows = []
    for p in json.load(open(os.path.join(HERE, "data", "pages-b3.json"))):
        rows.append((p["handle"], [u.split("/files/")[1] for u in p["images"]]))
    for line in open(os.path.join(HERE, "data", "pages-rest.tsv")):
        if line.strip():
            parts = line.rstrip("\n").split("\t")
            rows.append((parts[0], parts[6].split()))
    return rows

def original(name):
    path, q = name.split("?")
    stem, ext = os.path.splitext(path)
    return re.sub(r"_1024x1024$", "", stem) + ext, q

jobs = []
for handle, imgs in gallery_rows():
    for i, n in enumerate(imgs):
        fname, q = original(n)
        jobs.append((f"{BASE}{fname}?{q}", os.path.join(OUT, "products", handle, f"{i + 1:02d}-{fname}")))
for fname in ["16.9.webp?v=1794216305", "16.9_1.webp?v=1794216444", "22.png?v=1734352117"]:
    jobs.append((BASE + fname, os.path.join(OUT, "brand", fname.split("?")[0])))
jobs.append(("https://cdn.shopify.com/s/files/1/0885/5034/3000/files/logo-22nd-dark.png?v=1759926103", os.path.join(OUT, "brand", "logo-22nd-dark.png")))

def get(job):
    url, out = job
    os.makedirs(os.path.dirname(out), exist_ok=True)
    if os.path.exists(out) and os.path.getsize(out) > 2000: return True
    return subprocess.run(["curl", "-s", "-f", "-o", out, url]).returncode == 0

with ThreadPoolExecutor(8) as ex:
    ok = list(ex.map(get, jobs))
print("file", len(jobs), "ok", sum(ok), "falliti", [j[0] for j, o in zip(jobs, ok) if not o][:5])
