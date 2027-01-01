# offices_semi_b (wave 47) notes

Tools: tools/g.py and tools/rec.py copied from wave 46 (no auto-redirects, per-hop robots and refusal check, domain
refusal memory in refused.txt; BARRED extended with the wave-47 list and wave-46 refusals). view.py / view2.py pull
address-like lines from saved extracts offline. scan.py wraps wave 46's scanner (homepage + up to 4 location/contact
links per firm). Stopped on the coordinator's wrap-up call at about 09:45 UTC.

## Result
review.jsonl: 5 records, 26 add_offices, checker 0 issues. All from wave 46's saved extracts (prior-data/scan), no new
fetch for the facts; pins are city centres from known_pins.tsv or the city's English Wikipedia page (Jinhua, Changzhi,
Taiyuan, Hebi, Neijiang, Changzhou fetched from Wikipedia); street addresses kept in `address` as the source gives them.
- Loongson: +11 (Nanjing, Hefei, Jinhua, Changzhi, Taiyuan, Guangzhou, Xi'an, Wuhan, Chengdu, Shenyang, Hebi) from its
  contact page's "headquarters and subsidiaries" list (good: own page, full addresses). Beijing Yizhuang = same city as HQ.
- Changchuan Technology: +11 (Seremban/EXIS, Tokyo/CCTECH Japan, Singapore/STI, Hsinchu, Neijiang, Chengdu, Changzhou,
  Shanghai, Beijing, Harbin, Suzhou) from its own global-presence and contact pages (good).
- Chipmore Technology: +Suzhou, +Hsinchu (own contact page).
- Everbright Photonics: +Shenzhen office (own contact page).
- ALT: +Hwaseong sales office (own location page).

## For a human to check
- Changchuan's Seremban, Tokyo and Singapore sites are its subsidiaries EXIS, CCTECH Japan and STI, listed on Changchuan's
  own global-presence page (so allowed under the TASK rule); a human may prefer to tag them as subsidiaries.
- Loongson's list is headed "headquarters and subsidiaries": some cities are subsidiary companies' offices, listed on
  Loongson's own page.
- AWSC: the only non-HQ address on its site (Taipei) is its stock-transfer agent (Fubon Securities): rejected.

## Refusals met (this wave)
Near-empty HTTP 200 on homepage (refusal, in refused.txt): ajinextek.com, haesungds.com, hideep.com.
No robots.txt answer (stayed away): www.huategas.com, www.sicarrier.com. tck.co.kr location page returned status 0
(no answer) and was not retried.

## Not reached
- New scan (scan/*.txt, 62 firms from targets.tsv that wave 46 never scanned) finished but was NOT read into records.
  Promising leads for the next wave (offline, no fetch needed): Fine Semitech (Hutto TX, Wuxi, Xi'an, Wuhan, Guangzhou,
  Tokyo, New Taipei, Celbridge IE, Osan R&D; Natori address is a customer factory, skip), GigaVis (Ogaki JP, Taoyuan TW,
  Shenzhen, Hanoi), DNF (4 sites incl. Daejeon HQ/R&D/plant, gas plant, sales office; cities to read), Dongwoon Anatech
  (regional offices US/Europe/China/Taiwan/Japan; cities to read), Axiado (Hyderabad, Taipei Neihu), ICTK (San Jose),
  plus LandMark, VIA Labs, iCatch, LeRain, Sinopower, Grand Process (Hsinchu only) and others.
- Wave 46 extracts read this wave with nothing new: Aehr (JS map), Taiwan Mask (Hsinchu only), Eswin, SICC, GCS (reps),
  Forehope (Yuyao only), nepes ark, Semidynamics, Signetics, AWSC (transfer agent only).
- Not started: Yangtze Memory (careers barred; left out), and all barred targets (33 firms, list in this run's console:
  Huatian, Naura, ASE, AMEC, Maxscend, Melexis, Impinj, etc.).
