"""Flag offices more than 40 km from their city's centre (catches wrong-city geocodes).

City centres come from Photon (komoot, OpenStreetMap data; 1 req/s, generic User-Agent) and are cached in data/city_centres.json.
Usage: python scripts/check_coords.py [--vertical quant|ai] [--fetch] [firms.json]
"""
import json, math, time, urllib.request, urllib.parse, os, sys
sys.stdout.reconfigure(encoding="utf-8")
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from verticals import pick  # noqa: E402
args=[a for i,a in enumerate(sys.argv[1:],1) if not a.startswith('--') and sys.argv[i-1]!='--vertical']
firms=json.load(open(args[0] if args else pick()[1]['firms_path'],encoding='utf-8'))['firms']
cache_p=os.path.join(ROOT,'data','city_centres.json')
cache=json.load(open(cache_p,encoding='utf-8')) if os.path.exists(cache_p) else {}
def km(a,b):
    R=6371;p1,p2=math.radians(a[0]),math.radians(b[0]);dl=math.radians(b[1]-a[1]);dp=p2-p1
    return 2*R*math.asin(math.sqrt(math.sin(dp/2)**2+math.cos(p1)*math.cos(p2)*math.sin(dl/2)**2))
REG={'US','CA','AU'}
def key(o): return f"{o['city']}|{(o.get('region') or '') if o['country_code'] in REG else ''}|{o['country_code']}"
cities=sorted({key(o) for r in firms for o in r['offices']})
# Photon files some territories under their sovereign state.
ALT_CC = {"HK": {"CN"}, "MO": {"CN"}, "PR": {"US"}}


def photon_city(c, rg, cc):
    """City centre from Photon (komoot's OpenStreetMap geocoder); None if nothing in the right country."""
    q = ", ".join(x for x in (c, rg) if x)
    url = "https://photon.komoot.io/api/?" + urllib.parse.urlencode({"q": q, "limit": 5, "lang": "en"})
    req = urllib.request.Request(url, headers={"User-Agent": "company-globe-research/0.1"})
    feats = json.load(urllib.request.urlopen(req, timeout=20)).get("features") or []
    ok = {cc} | ALT_CC.get(cc, set())
    in_cc = [f for f in feats if (f["properties"].get("countrycode") or "").upper() in ok]
    places = [f for f in in_cc if f["properties"].get("osm_key") in ("place", "boundary")]
    hit = (places or in_cc or [None])[0]
    if not hit:
        return None
    lng, lat = hit["geometry"]["coordinates"]
    return [float(lat), float(lng)]
# New cities are looked up on Photon only with --fetch (the owner hasn't decided whether to keep using Photon).
missing=[k for k in cities if k not in cache]
if missing and '--fetch' not in sys.argv:
    print('not checked (no cached city centre; rerun with --fetch to look them up):', len(missing), missing[:20])
    missing=[]
for k in missing:
    c,rg,cc=k.split('|')
    try:
        cache[k]=photon_city(c, rg, cc)
    except Exception as e:  # network trouble: leave it uncached so a rerun retries
        print('ERR',k,e)
    time.sleep(1.0)
json.dump(cache,open(cache_p,'w',encoding='utf-8'),ensure_ascii=False)
print('unresolved',[k for k,v in cache.items() if v is None])
for r in firms:
    for o in r['offices']:
        ctr=cache.get(key(o))
        if ctr:
            x=km(ctr,(o['lat'],o['lng']))
            if x>40: print(round(x),'km |',r['name'],'|',o['city'],o['country_code'],'|',o.get('address'),o['lat'],o['lng'],o['precision'])
