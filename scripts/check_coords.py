"""Flag offices more than 40 km from their city's centre (catches wrong-city geocodes).

City centres come from Nominatim (1 req/s, generic User-Agent) and are cached in data/city_centres.json.
Usage: python scripts/check_coords.py [data/quant_firms.json]
"""
import json, math, time, urllib.request, urllib.parse, os, sys
sys.stdout.reconfigure(encoding="utf-8")
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
firms=json.load(open(sys.argv[1] if len(sys.argv)>1 else os.path.join(ROOT,'data','quant_firms.json'),encoding='utf-8'))['firms']
cache_p=os.path.join(ROOT,'data','city_centres.json')
cache=json.load(open(cache_p,encoding='utf-8')) if os.path.exists(cache_p) else {}
def km(a,b):
    R=6371;p1,p2=math.radians(a[0]),math.radians(b[0]);dl=math.radians(b[1]-a[1]);dp=p2-p1
    return 2*R*math.asin(math.sqrt(math.sin(dp/2)**2+math.cos(p1)*math.cos(p2)*math.sin(dl/2)**2))
REG={'US','CA','AU'}
def key(o): return f"{o['city']}|{(o.get('region') or '') if o['country_code'] in REG else ''}|{o['country_code']}"
cities=sorted({key(o) for r in firms for o in r['offices']})
for k in cities:
    c,rg,cc=k.split('|')
    if k in cache: continue
    q=urllib.parse.urlencode(dict({'city':c,'countrycodes':cc.lower(),'format':'json','limit':1},**({'state':rg} if rg else {})))
    try:
        req=urllib.request.Request('https://nominatim.openstreetmap.org/search?'+q,headers={'User-Agent':'company-globe-research/0.1'})
        res=json.load(urllib.request.urlopen(req,timeout=20))
        if not res:
            q=urllib.parse.urlencode({'q':c+(', '+rg if rg else ''),'countrycodes':cc.lower(),'format':'json','limit':1})
            req=urllib.request.Request('https://nominatim.openstreetmap.org/search?'+q,headers={'User-Agent':'company-globe-research/0.1'})
            time.sleep(1.1); res=json.load(urllib.request.urlopen(req,timeout=20))
        cache[k]=[float(res[0]['lat']),float(res[0]['lon'])] if res else None
    except Exception as e:
        cache[k]=None; print('ERR',k,e)
    time.sleep(1.1)
json.dump(cache,open(cache_p,'w',encoding='utf-8'),ensure_ascii=False)
print('unresolved',[k for k,v in cache.items() if v is None])
for r in firms:
    for o in r['offices']:
        ctr=cache.get(key(o))
        if ctr:
            x=km(ctr,(o['lat'],o['lng']))
            if x>40: print(round(x),'km |',r['name'],'|',o['city'],o['country_code'],'|',o.get('address'),o['lat'],o['lng'],o['precision'])
