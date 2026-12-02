"""Scarica gli asset di 22ndworld.com in alta qualita' (CDN pubblico Shopify)."""
import json, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from catalog import P

BASE = "https://www.22ndworld.com/cdn/shop/files/"
ROOT = os.path.join(os.path.dirname(__file__), "..", "public")
RAW = os.path.join(os.path.dirname(__file__), "..", ".assets-raw")
os.makedirs(RAW, exist_ok=True)

def get(url, out):
    if os.path.exists(out) and os.path.getsize(out) > 2000: return True
    r = subprocess.run(["curl", "-s", "-f", "-o", out, url])
    ok = r.returncode == 0 and os.path.getsize(out) > 2000 if os.path.exists(out) else False
    if not ok and os.path.exists(out): os.remove(out)
    return ok

def front_of(fname):
    name, q = fname.split("?")
    cands = []
    for a, b in [("-B.", "-A."), ("-B_", "-A_"), ("---B-", "---A-"), ("---B2", "---A2"), ("---B.", "---A."), ("b_2.", "_2."), ("-B-", "-A-")]:
        if a in name: cands.append(name.replace(a, b, 1))
    return cands

manifest = []
for fam, color, handle, fname, price, sold in P:
    name, q = fname.split("?")
    ext = os.path.splitext(name)[1].lower()
    back = os.path.join(RAW, f"{handle}-b{ext}")
    ok_b = get(f"{BASE}{name}?{q}&width=1600", back)
    front = None
    for c in front_of(fname):
        cext = os.path.splitext(c)[1].lower()
        out = os.path.join(RAW, f"{handle}-a{cext}")
        if get(f"{BASE}{c}?width=1600", out): front = out; break
    print(("OK " if ok_b else "XX ") + ("A+B " if front else "B   ") + handle, flush=True)
    manifest.append(dict(family=fam, color=color, handle=handle, price=price, soldOut=sold,
                         back=os.path.basename(back) if ok_b else None,
                         front=os.path.basename(front) if front else None))
json.dump(manifest, open(os.path.join(RAW, "manifest.json"), "w"), indent=1)

# Brand / campagna
brand = {
 "hero-wall.jpg": "16.9.webp?v=1794216305&width=3200",
 "new-chapter.jpg": "16.9_1.webp?v=1794216444&width=3200",
 "edit-1.jpg": "F4TTMAHS002-SKY-A.jpg?v=1736328439&width=1600",
 "edit-2.png": "Felpamarronecacaocondettaglibianchi.png?v=1794814396&width=1600",
 "edit-3.png": "F4TTMAHS002-402_2.png?v=1794297874&width=1600",
 "edit-4.jpg": "F4TTMAHS002---MELANGE-GREY---A2.jpg?v=1760338123&width=1600",
 "edit-5.jpg": "F4TTMAHS002-BLACK-A.jpg?v=1736328458&width=1600",
 "edit-6.jpg": "F4TTMAHS002-BORDEAUX-A.jpg?v=1740667508&width=1600",
 "logo-22.png": "22.png?v=1734352117",
}
os.makedirs(os.path.join(ROOT, "brand"), exist_ok=True)
for out, src in brand.items():
    print(("OK " if get(BASE + src, os.path.join(ROOT, "brand", out)) else "XX ") + out)
print("OK " if get("https://cdn.shopify.com/s/files/1/0885/5034/3000/files/logo-22nd-dark.png?v=1759926103", os.path.join(ROOT, "brand", "logo-22nd-dark.png")) else "XX logo-dark")
