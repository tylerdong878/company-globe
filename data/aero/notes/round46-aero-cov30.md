# aero_cov30 (wave 46) notes

Run 09:23-09:29 UTC (by `date -u`). The coordinator called wrap-up at about 09:29 (usage budget), so I stopped fetching at once.
Every request went through work/lib.py (wave 45's wrapper, path changed, barred list extended with the wave-46 refusals): robots.txt
via t.robots before each host, curl without -L, each redirect hop checked against the barred list, the domain-level refusal memory
(work/refused.json) and its robots before following. Web searches used: 2 of 2. Wikipedia: none. No background processes started.
dl/ holds only the robots cache; no full pages were saved.

## Records
- raw.jsonl: 1. **Mbryonics** (Galway, IE; category spacecraft). Headcount 100 from its own 2025-09-04 release ("MBRYONICS currently has a
  headcount of 100 employees", mbryonics.com/mbryonics-announces-the-creation-of-125-jobs-in-galway-to-power-internet-in-space/), so
  criterion 2 is met (the site's ">100 employees" counter is a floor and was not used). Founded 2014 (our-company page and the release).
  HQ address from the site's JSON-LD (Galway Business Park, Upper Newcastle Road, Dangan, H91 RWF1); pinned at Galway city centre from
  ../known_pins.tsv (no allowed Irish geocoder). Products from the site menu (STARCOM, STARGATE, STARLIGHT, TeraBIX, PakPIC; written in
  the release's StarCom style). Funding: Silicon Republic (2025-09-04) says it received a €17.5m EIC investment "last year" (2024); no
  total stated, so funding_usd_bn null. The Photon-2 Shannon site is only "secured", so not listed as an office.
  check_raw_aero: 0 issues.
- review.jsonl: none.
- rejected.tsv: 6 rows (Aurelius Systems, Dragoon Technology, Skycutter, Sightec, Vertaxi, Covenant).

## For a human to check
- Mbryonics founders: the release names David Mackey (CTO) and Ruth Mackey (CSO/COO) as "Co-Founder"; CEO John Mackey is not called a
  founder in what I read, so the list is ["David Mackey", "Ruth Mackey", "and others"]. Confirm whether John Mackey is a founder.
- Mbryonics employees = 100 is dated 2025-09-04 (with 125 jobs planned over two years); a newer figure may exist.
- Covenant: still no own website (DefMatch profile lists no URL). The Business Wire release (businesswire.com/news/home/20261204257926/en/)
  was not read; it may give the firm's URL.
- Aurelius Systems: 19 employees and a $40M Series A (defensemarket.com); no source states a total of $50M+, so it stays out.

## Refusals and blocks met
- sightec.com answered HTTP 202 (refusal; recorded in work/refused.json).
- breakingdefense.com /wp-json/wp/v2/search answered 401 and ?s=...&feed=rss2 gave a 404; no other Breaking Defense page tried.
- robots.txt disallowed us: citybiz.co article path, ventureburn.com article path, hugedomains.com (landers for skycutter.com and
  dragoontechnology.com).
- robots.txt gave no answer (stayed away): skycutter.co.uk, skycutter.aero, skycutter.io, skycutter.tech, skycutter.uk, sightec.co.il,
  vertaxi.com, vertaxi.aero, vertaxi.tech, vertaxi.io, dragoon.aero.
- dragoon.com answered 200 with an empty body (not the firm; treated as a refusal, nothing taken).

## Not reached
- **USD 50m+ round sweep**: defenserounds.com/deals/ (Sentry Media Group; a deal log of 22 pages, 10 rows each, with round, investors and
  amount, each linked to a source) answered normally and is the best bulk lead source found. A scraper is ready at work/dr.py (pages
  1-22, writes work/dr_rows.jsonl) but was not run before wrap-up. Filter rows to equity rounds of $50M+ and check names against
  ../known_*.tsv.
- Norwegian legal-name screen (Eidsvoll Electronics, Vinghøg, Nordic Air Defence): not started.
- From wave 45, still open: VMZ Sopot headcount, STM (stm.com.tr bars us), Wingtra founding year (Zefix).
