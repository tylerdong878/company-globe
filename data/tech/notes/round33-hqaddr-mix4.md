# hqaddr_mix4, wave 39 (started 13:02 UTC, deadline 13:30)

`targets.tsv` again has no AI rows (112 aero, 95 semi, 71 tech, 26 quantum), so one review file per dataset
(`review_aero.jsonl`, `review_semi.jsonl`, `review_tech.jsonl`; no quantum record this time, so no
`review_quantum.jsonl`). `dl/` keeps only extracts (no page bodies) plus t.py's robots cache.

## Method
- `scripts/prev.py`: re-read wv37's crawl extracts (`wv37/hqaddr_mix3/dl/crawl*.jsonl`, `jb.jsonl`; read only) for
  current targets that wv37 neither picked nor rejected. Found Sangfor and Wix (no new fetches).
- `scripts/cr3.py` (wv37's city-window pass, never run before; PID in `dl/cr3.pid`): re-fetches pages wv37 found for 61
  non-US firms and keeps text windows around the HQ city name (English and native script) that contain digits.
  Added a per-host refusal memory (403/429/430/empty 202/bot-check page stops all further requests to that host).
- `scripts/cr2b.py` (PID in `dl/cr2b.pid`): wv37's second pass (fixed contact/legal/privacy paths + own JS bundles) for
  the firms wv37's cr2 never reached (cut off), US firms first; same refusal memory.
- `scripts/wr.py` (from wv37): approved geocoders only, house-number check, 30 km rule; otherwise city precision with
  the address text. Skip list in `scripts/skip.txt` (sensitive defense/shipyard/munitions firms, refusing hosts,
  firms already handled).

## Log
- 13:04 cr3.py launched; thalesgroup.com answered 403 on its first request (no further requests; don't retry).
- 13:05 first 8 records written (all city precision: CN/IL/IN/IT/SE/NL have no approved geocoder).
- 13:06 crn.py (wv37's cr.py link-discovery pass, PID in `dl/crn.pid`) on 9 targets wv37 never crawled (TOTVS, Thinkon,
  Zbit, Dahua, Luxshare, Exosens, NextSilicon, BrowserStack, Traveloka). OGMA (Alverca, beside an air-force depot)
  and EDePro (rocket propulsion) left out as possibly sensitive sites.
- 13:07 fx.py: a few guessed contact URLs (Tower, Classiq, Bombardier, Taalas, Tekever, Wiliot, NextSilicon, Glovo):
  404s or JS pages with no address. www.quantum-art.tech served a bot-check page: refusal, not contacted again.
- 13:07 Companies House search for Olix, Agon, Kraken Technology: no entity that clearly matches (see rejected).
- 13:08 sm.py (new angle: each site's /sitemap.xml -> up to 5 contact/legal/about URLs -> address patterns and
  city-name windows; PID in `dl/sm.pid`). I stopped my own sm.py once by its PID (6052) to drop D-Wave and FICO,
  which wv35 had seen answer 403, then relaunched it skipping firms already done. Both sites had already been
  fetched by then (they answered 200); nothing from them is used, and they were not fetched again after that.
- 13:11 fx.py on investor-relations hosts: ir.bilibili.com is robots-barred for us; investors.ke.com and
  investor.pddholdings.com answered 403 (refusals: don't contact again).
- 13:12 crn.py again for 5 sites that timed out or 404'd in wv37 (QuantumCTek, GalaxyCore, Huatian, Tokai Carbon Korea,
  Lightelligence).

## Outcome (records written by `scripts/wr.py` from `picks.jsonl`)
- Street level (approved geocoder, street-and-number match, within 30 km): Shield AI (600 W Broadway, San Diego; own
  privacy policy; Census), Honeywell Aerospace (1944 E Sky Harbor Circle N, Phoenix; own privacy statement names it
  "Honeywell Aerospace Headquarters"; Census), REGENT (200 Callahan Road, North Kingstown; own privacy policy and contact page; Census),
  BWX Technologies (800 Main Street, Lynchburg; own privacy policy; Census), Exosens (18 Avenue Pythagore, Mérignac;
  own privacy page "head office"; IGN housenumber score 0.969).
- City precision with the address text (no approved geocoder for the country): Dahua, Sangfor, Thinkon, Zbit, Luxshare,
  Anker, SG Micro (CN); Wix, Wiliot, Tower Semiconductor (IL); SASMOS HET, BrowserStack (IN); Micro-Mechanics, Traveloka, Agoda (SG); Unisem (MY);
  Mecaer (IT); SSC Space (SE); Miro (NL); ams OSRAM (AT); Tokai Carbon Korea (KR).
- City precision with the address text (US, no exact Census street match): Cirrus Aircraft (4515 Taylor Circle, Duluth).

## A human should check
- Cirrus Aircraft: Census matched only "4515 TAYLOR ST" for the firm's "4515 Taylor Circle" (same number and ZIP, 9.7 km
  from the city pin), so I kept city precision with the address text; a human may accept the Census point.
- Luxshare: the address used is the registered address (注册地址) in Shenzhen from its privacy policy; its contact
  page lists Dongguan (清溪镇铁松北环路313号) first, which may be the operating HQ.
- Sangfor: home-page footer address (学苑大道1001号南山智园A1栋); an anti-corruption page gives 深信服科技大厦,
  仙洞路16号 (audit department), which may be the newer HQ building.
- Miro: Singel 542, Amsterdam is RealtimeBoard BV, named in the privacy policy as Miro's EU representative.
- BrowserStack: the home page JSON-LD lists San Francisco, Mumbai and Dublin offices; the Mumbai one was used.
- Traveloka: address of the contracting entity (Singapore reg. 201509260N) in its terms.
- Zbit Semi: Hefei address names a park building (中科大校友创新园11栋) with no street number.
- SSC Space: head-office visiting address Torggatan 15, Solna (postal P.O. Box 4207); its Esrange range is not pinned.
- Tokai Carbon Korea: the Anseong address (개정산업단지로 71) is in an industrial complex and is probably also its plant;
  used because the home-page footer gives it with the main phone line (as wv37 did for S&S Tech).
- BWX Technologies and Shield AI are defence suppliers; only their downtown corporate offices were pinned.
- HQ city differs on the firm's own page (not moved): Olix (registered office St Albans), Nubank (Zug entity in its
  global terms), OPPO (Dongguan on its legal page), Photonic (Coquitlam fragment), Epirus (Redondo Beach fragment).
- D-Wave and FICO (wv35 saw 403 from them) were fetched once by sm.py before I excluded them; they answered 200 and
  nothing from them is used.

- 13:13 pp.py (hosted privacy-policy links, e.g. Termly/iubenda, on 34 US start-up home pages): only Firehawk and
  Epirus link Termly documents, which are JavaScript-rendered; no addresses.

- 13:14 fx.py on four contact pages: Tower's facilities page gives its World Headquarters (written); Lalamove's HK
  contact page gives only a driver centre (rejected); Telechips and Classiq pages gave no address.

- 13:14 Agoda's privacy policy gives Agoda Company Pte. Ltd., 36 Robinson Road, #20-01 City House (written); Coda's
  privacy policy names the entity but no address.

- 13:19 crn.py (PID 17888) finished Dahua after honouring its 100 s crawl delay: privacy-policy mailing address
  written (city precision).

## Blocked or refused this wave (don't contact again)
- www.thalesgroup.com (403), www.quantum-art.tech (bot-check page), investors.ke.com (403), investor.pddholdings.com
  (403), www.ht-tech.com (Huatian, 403). ir.bilibili.com is robots-barred for us. www.dahuatech.com sets
  Crawl-delay: 100 (crn.py honoured it, so Dahua was slow).
- Background processes I started: cr3.py, cr2b.py, sm.py (PID 6052, stopped by me and relaunched), crn.py (PID 17888)
  and a second crn.py (PID 24148). PIDs were also written to `dl/*.pid` (the second crn.py overwrote `dl/crn.pid`).

## Not reached
- About 190 targets still lack a street address. Mostly US start-ups whose sites are JavaScript-only with no address
  in sitemap pages or bundles (Albedo, Apex, CHAOS, Saronic, Neros, Northwood, Mach, Groq (P.O. Box only), Mercury,
  Substrate, Volantis, ClickHouse, Fivetran, Chargebee...), CN firms whose pages give no street (Meituan, Bilibili,
  CXMT, miHoYo, OmniVision, Moore Threads, Biren, T-Head, AutoFlight, Allwinner, Spacety, SpinQ, Hygon, 3PEAK's Suzhou
  HQ), KR/TW firms whose robots.txt gave no answer (stayed away; listed in prior notes), and IL firms (Classiq, Speedata, QuamCore, NextSilicon) whose pages gave none.
- Canada (NRCan): Bombardier, Taalas, Photonic gave no usable address on fetched pages. Spain (CartoCiudad): Glovo's
  legal page is JS-rendered. Hong Kong (ALS): Lalamove, D-Robotics gave none.
- Skipped as sensitive (as in wv37's list) plus OGMA and EDePro.
