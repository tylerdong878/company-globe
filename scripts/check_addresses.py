"""Geocode every street-level office's address and flag pins that sit far from where the address really is.

US addresses go to the Census batch geocoder in one request; the rest go to Photon (komoot's OpenStreetMap geocoder)
at 1 request/s with a generic User-Agent. Results are cached in data/address_geocodes.json so reruns only look up new
addresses. Writes a report of suspect pins to the path given (default data/address_check.json, git-ignored); nothing in
the dataset is changed. Fixes go in a data/review/*.jsonl record (or an overrides.json patch) as set_coords.

Usage: python scripts/check_addresses.py [report.json]
"""
import json, math, os, re, sys, time, urllib.parse, urllib.request

sys.stdout.reconfigure(encoding="utf-8")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FIRMS = os.path.join(ROOT, "data", "quant_firms.json")
CACHE = os.path.join(ROOT, "data", "address_geocodes.json")
REPORT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "data", "address_check.json")
UA = {"User-Agent": "company-globe-research/0.1"}

# How far a pin may sit from the geocoded point before it's flagged, by how precise the geocoder's match was.
LIMIT_KM = {"house": 0.6, "street": 2.5, "area": 15}

UNIT = re.compile(
    r"^(suite|ste\.?|floor|fl\.?|level|lvl|unit|room|rm\.?|office)\s+[\w\-/]*\d[\w\-/]*$"
    r"|^#\s*[\w\-]+$|^\d+(st|nd|rd|th)\s+floor$|^[\dA-Z\-]+/F$|^#?\d+[\-\d]*$",
    re.I,
)
# Unit tokens inside a part: the keyword must be followed by something with a digit ("Fl 3", not "Fleming").
INLINE_UNIT = re.compile(
    r"\b(suite|ste\.?|floor|fl\.?|level|unit|room|rm\.?)\s+[\w\-]*\d[\w\-]*|#\s*[\w\-]+|\b\d+/F\b|\b\d+(st|nd|rd|th)\s+floor\b",
    re.I,
)


def km(a, b):
    p1, p2 = math.radians(a[0]), math.radians(b[0])
    dp, dl = p2 - p1, math.radians(b[1] - a[1])
    return 2 * 6371 * math.asin(math.sqrt(math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2))


def clean(addr: str) -> str:
    a = re.sub(r"\([^)]*\)", "", addr)
    parts = [p.strip() for p in a.split(",")]
    parts = [INLINE_UNIT.sub("", p).strip(" -") for p in parts if p and not UNIT.match(p.strip())]
    return ", ".join(p for p in parts if p)


def street_only(addr: str) -> str | None:
    """The comma part that looks like '<number> <street>' (drops building names and units).
    Chinese addresses: everything up to the street number (…路222号), dropping building and room."""
    m = re.match(r"^(.*?\d+号)", addr)
    if m and re.search(r"[一-鿿]", addr):
        return m.group(1)
    for p in clean(addr).split(","):
        p = p.strip()
        if re.match(r"^\d+[A-Za-z]?(-\d+)?\s+\D{3,}", p):
            return p
    return None


def queries(o: dict) -> list[str]:
    city = o["city"]
    region = o.get("region") or ""
    base = clean(o["address"])
    tail = ", ".join(x for x in (city if city.lower() not in base.lower() else "", region if o["country_code"] in ("US", "CA", "AU") and region and region not in base else "") if x)
    out = [f"{base}, {tail}" if tail else base]
    st = street_only(o["address"])
    if st:
        out.append(f"{st}, {city}" + (f", {region}" if o["country_code"] in ("US", "CA", "AU") and region else ""))
    return list(dict.fromkeys(out))


CENTRES = json.load(open(os.path.join(ROOT, "data", "city_centres.json"), encoding="utf-8")) if os.path.exists(os.path.join(ROOT, "data", "city_centres.json")) else {}


def lookup(q: str, o: dict):
    """Photon (komoot's OpenStreetMap geocoder), biased toward the office's city centre; results outside the
    office's country are discarded. (Nominatim rate-limits bulk use, so it isn't used here.)"""
    cc = o["country_code"]
    params = {"q": q, "limit": 1}
    ctr = CENTRES.get(f"{o['city']}|{(o.get('region') or '') if cc in ('US', 'CA', 'AU') else ''}|{cc}")
    if ctr:
        params.update({"lat": ctr[0], "lon": ctr[1]})
    req = urllib.request.Request("https://photon.komoot.io/api/?" + urllib.parse.urlencode(params), headers=UA)
    res = json.load(urllib.request.urlopen(req, timeout=25)).get("features") or []
    time.sleep(1.0)
    if not res or (res[0]["properties"].get("countrycode") or "").upper() != cc.upper():
        return None
    pr = res[0]["properties"]
    lng, lat = res[0]["geometry"]["coordinates"]
    if pr.get("housenumber") or pr.get("type") == "house" or pr.get("osm_key") in ("building", "office", "amenity", "shop", "tourism"):
        match = "house"
    elif pr.get("type") == "street" or pr.get("osm_key") == "highway":
        match = "street"
    else:
        match = "area"
    name = ", ".join(str(pr[k]) for k in ("name", "housenumber", "street", "city", "country") if pr.get(k))
    return {"lat": float(lat), "lng": float(lng), "match": match, "name": "photon: " + name[:190]}


def census_batch(items):
    """US addresses in one request to the Census batch geocoder. items: [(cache_key, office)].
    Matches are cached as house-level; misses are cached as None so the Photon street-only fallback takes over."""
    import csv, io, uuid
    rows = io.StringIO()
    w = csv.writer(rows)
    for i, (_, o) in enumerate(items):
        street = street_only(o["address"]) or clean(o["address"]).split(",")[0]
        zips = re.findall(r"\b(\d{5})(?:-\d{4})?\b", o["address"])
        w.writerow([i, street, o["city"].split(" (")[0], o.get("region") or "", zips[-1] if zips else ""])
    boundary = uuid.uuid4().hex
    body = (
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"benchmark\"\r\n\r\nPublic_AR_Current\r\n"
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"addressFile\"; filename=\"a.csv\"\r\n"
        f"Content-Type: text/csv\r\n\r\n{rows.getvalue()}\r\n--{boundary}--\r\n"
    ).encode("utf-8")
    req = urllib.request.Request(
        "https://geocoding.geo.census.gov/geocoder/locations/addressbatch",
        data=body,
        headers={**UA, "Content-Type": f"multipart/form-data; boundary={boundary}"},
    )
    out = urllib.request.urlopen(req, timeout=600).read().decode("utf-8", "replace")
    hits = 0
    for rec in csv.reader(io.StringIO(out)):
        if len(rec) < 3 or not rec[0].isdigit():
            continue
        key, _ = items[int(rec[0])]
        if rec[2] == "Match" and len(rec) >= 6 and "," in rec[5]:
            lng, lat = map(float, rec[5].split(","))
            items_cache[key] = {"lat": lat, "lng": lng, "match": "house", "name": "census: " + rec[4][:180]}
            hits += 1
        else:
            items_cache[key] = None
    return hits


items_cache = {}


def main():
    firms = json.load(open(FIRMS, encoding="utf-8"))["firms"]
    cache = json.load(open(CACHE, encoding="utf-8")) if os.path.exists(CACHE) else {}
    offices = [(f, o) for f in firms for o in f["offices"] if o["precision"] == "address" and o.get("address")]
    todo = []
    for f, o in offices:
        for q in queries(o):
            k = f"{o['country_code']}|{q}"
            if k not in cache and k not in todo:
                todo.append(k)
            break  # only the first query up front; the street-only fallback is looked up when the first finds nothing
    us = []
    for f, o in offices:
        k = f"{o['country_code']}|{queries(o)[0]}"
        if o["country_code"] == "US" and k not in cache and all(k != x for x, _ in us):
            us.append((k, o))
    if us:
        global items_cache
        items_cache = cache
        print(f"Census batch: {len(us)} US addresses...", flush=True)
        try:
            print(f"  {census_batch(us)} matched", flush=True)
            json.dump(cache, open(CACHE, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
        except Exception as e:
            print("Census batch failed, falling back to Photon:", e, flush=True)
        todo = [k for k in todo if k not in cache]
    print(f"{len(offices)} street-level offices; {len(todo)} addresses to look up (~{len(todo) * 4 / 60:.0f} min)", flush=True)

    def resolve(o):
        for q in queries(o):
            k = f"{o['country_code']}|{q}"
            if k not in cache:
                try:
                    cache[k] = lookup(q, o)
                except Exception as e:  # network hiccup: leave uncached so a rerun retries
                    print("ERR", q, e, flush=True)
                    time.sleep(5)
                    return None, q
                resolve.n += 1
                if resolve.n % 50 == 0:
                    json.dump(cache, open(CACHE, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
                    print(f"  {resolve.n} looked up", flush=True)
            if cache[k]:
                return cache[k], q
        return None, None

    resolve.n = 0
    flagged, unresolved, ok = [], 0, 0
    for f, o in offices:
        g, q = resolve(o)
        if not g:
            unresolved += 1
            continue
        d = km((o["lat"], o["lng"]), (g["lat"], g["lng"]))
        if d > LIMIT_KM[g["match"]]:
            flagged.append({"firm": f["name"], "city": o["city"], "country_code": o["country_code"], "is_hq": o["is_hq"],
                            "address": o["address"], "pin": [o["lat"], o["lng"]], "geocoded": [g["lat"], g["lng"]],
                            "km": round(d, 2), "match": g["match"], "query": q, "osm": g["name"]})
        else:
            ok += 1
    json.dump(cache, open(CACHE, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    flagged.sort(key=lambda x: -x["km"])
    json.dump(flagged, open(REPORT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"done: {ok} agree, {len(flagged)} flagged, {unresolved} not found by the geocoder -> {REPORT}", flush=True)


if __name__ == "__main__":
    main()
