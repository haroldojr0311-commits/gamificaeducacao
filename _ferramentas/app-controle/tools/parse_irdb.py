"""Converte arquivos .ir (Flipper-IRDB) em um JSON compacto para o app."""
import json, os, re, sys

SRC = sys.argv[1]
OUT = sys.argv[2]
CATS = {"tv": "TVs", "proj": "Projectors", "ac": "ACs"}
OK = {"NEC", "NECext", "Samsung32", "RC5", "RC5X", "RC6", "SIRC", "SIRC15", "SIRC20", "Kaseikyo"}


def hexle(s):
    b = [int(x, 16) for x in s.split()]
    return sum(v << (8 * i) for i, v in enumerate(b))


def parse(path):
    sigs, cur = [], {}
    for line in open(path, encoding="utf-8", errors="ignore"):
        line = line.strip()
        if not line or line.startswith("#") or ":" not in line:
            continue
        k, v = line.split(":", 1)
        k, v = k.strip(), v.strip()
        if k == "name":
            if cur:
                sigs.append(cur)
            cur = {"name": v}
        elif cur is not None:
            cur[k] = (cur.get(k, "") + " " + v).strip() if k == "data" else v
    if cur:
        sigs.append(cur)
    out, seen = [], set()
    for s in sigs:
        n = s.get("name", "")[:24]
        if not n or n.lower() in seen:
            continue
        if s.get("type") == "parsed" and s.get("protocol") in OK:
            try:
                out.append([n, s["protocol"], hexle(s["address"]), hexle(s["command"])])
            except Exception:
                continue
        elif s.get("type") == "raw" and "data" in s:
            try:
                d = [int(x) for x in s["data"].split()]
                f = int(float(s.get("frequency", 38000)))
            except Exception:
                continue
            if len(d) < 4 or len(d) > 1200 or not (25000 <= f <= 60000):
                continue
            out.append([n, "raw", f, d])
        else:
            continue
        seen.add(n.lower())
    return out


db = {}
for cat, folder in CATS.items():
    brands = {}
    base = os.path.join(SRC, folder)
    for brand in sorted(os.listdir(base)):
        bdir = os.path.join(base, brand)
        if not os.path.isdir(bdir):
            continue
        models = []
        for root, _, files in os.walk(bdir):
            for f in sorted(files):
                if not f.endswith(".ir"):
                    continue
                b = parse(os.path.join(root, f))
                if len(b) >= 1:
                    name = re.sub(r"[_]+", " ", f[:-3]).strip()
                    models.append({"m": name, "b": b})
        if models:
            nice = brand.replace("_", " ")
            brands[nice] = brands.get(nice, []) + models
    db[cat] = brands
    print(cat, len(brands), "marcas", sum(len(v) for v in brands.values()), "modelos")

json.dump(db, open(OUT, "w"), separators=(",", ":"))
print("tamanho", os.path.getsize(OUT) // 1024, "KB")
