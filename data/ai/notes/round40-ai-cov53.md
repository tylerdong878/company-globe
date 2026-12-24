# ai_cov53, wave 38 (2026-12-22, 12:31-12:40 UTC)

## Outcome
- `raw.jsonl`: 3 records (Proxima, JLK, Fortell). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 17 rows (Deepnoid, Netic, General Translation, ConductorAI, Worldover, Air Street Hedera/Villa/Unit/
  Optimal/Quest/Tachyon, a16z Infinite Machine, Index Alta, and Letta/Ello/Undermind/Scite pointing to earlier rejections).
- Web searches: 2 of 2 (Netic funding, Fortell funding). No barred hosts, no archives. businesswire.com is robots-denied
  (t.py ROBOTS_DENY), so the Proxima press releases were not read. Pages parsed in memory; only robots files saved (dl/robots).
- Scripts in `work/`: grab.py, links.py, rawgrep.py, sect.py, kgrep.py, hist.py, batch.py, fx.py, addr.py (Fortell
  JSON-LD addresses), geo.py/geo2.py (Census + GSI), w1-w3.py (record writers).

## Sources and reliability
- Proxima (proximabio.com, read 2026-12-22): the site now serves full pages. /contact gives 116 East 16th Street, 12th Floor,
  New York, NY 10003 (Census match, address precision); /team names Zachary Carpenter (Co-founder & CEO) and Luca Naef
  (Co-founder & CTO); /news lists "Proxima Raises $80 Million Led by DCVC" (2026-01-13, "$80 million seed round backed by
  DCVC, Nvidia, and others"); its older items link to businesswire URLs titled "VantAI-and-Halda..." (the VantAI alias).
  /neo-1 introduces Neo-1. Not in Epoch. Founded year and headcount not found (dcvc.com has no Proxima article at the
  guessed URL: 404). funding_usd_bn left null because no source states a total; the $80M seed is in funding_note.
- JLK (jlkgroup.com/en, read 2026-12-22): /about table gives JLK, Inc., CEO Dongmin Kim, KOSDAQ listed Dec. 2019,
  established Feb. 14, 2014, "Headcount 90+", location JLK Tower, 5 Teheran-ro 33-gil, Gangnam-gu, Seoul 06141. /contact lists
  Seoul (AI R&D Center), Cheongju (JLK, Inc. registered address, Ochang), Santa Clara (JLK US, Inc.) and Tokyo (JLK Japan,
  Nihonbashi Muromachi Mitsui Tower; Japan GSI street match). /stock gives ticker 322510.
- Fortell (fortell.com, read 2026-12-22): /about-us "Matt, Igor, Andy & Cole, Co-founders of Fortell"; full names Matthew
  de Jonge and Cole Morris from Princeton Alumni Weekly (2026-07-02), hence "and others". Clinic addresses from each
  /locations/<city> page's JSON-LD (New York 530 Park Ave, Boston 2 Newbury St, Greenwich 380 Greenwich Ave, Palm Beach
  Gardens 100 Village Square Crossing), all Census street matches. Palo Alto and San Francisco location pages give no address
  and were left out. Funding: clearhealthcosts.com (Jan 2026, linked from Fortell's own site) "bringing the funding to $150
  million"; tractionwire.com (2026-09-16) and innohub.fi (2026-09-28) say "$163 million in backing" / "just raised $163M".
- Deepnoid: deepnoid.com footer gives (주)딥노이드, 서울 구로구 디지털로33길 48, 19층 (08377); about page "Founder & CEO
  Woosik Choi"; history JSON: KOSDAQ listing 2021.08, Dubai branch 2024. ko.wikipedia infobox: founded 2008-02-04 (as Open
  Business Solution Korea, renamed 2018), founders 최우식 and 김태규, employees blank. IR page shows "KOSDAQ: 121800" while
  ko.wikipedia gives 315640: a mismatch to check if it is added later.
- Epoch all_ai_models.csv checked: no Deepnoid, JLK, VantAI/Proxima or Neo-1 entries.

## Borderline calls for a human
- JLK: in on the firm's own "Headcount 90+" (shows 50+), but employees stays null because it is a floor. ko.wikipedia's
  "90명 (2025년)" has no citation on that field, so it was not used. Category applied_ai (medical imaging AI). No founders
  set (the site names only the CEO).
- Fortell (confidence low): scope (AI hearing aids, i.e. a hardware medical device whose core is its own AI) and funding source
  quality. funding_usd_bn 0.15 is from a health-costs blog the firm links; the later $163M figure appears only in minor
  outlets and in Yahoo/TechCrunch/Forbes items, which are barred, so it was not used as the figure. HQ is set to the New York
  clinic at 530 Park Ave; ClearHealthCosts (Jan 2026) calls the Manhattan site the headquarters and says offices were
  earlier in Soho. Check whether 530 Park Ave is the HQ or only a clinic.
- Proxima: name collisions are possible ("Proxima" is common); website proximabio.com. funding_usd_bn null although the
  single $80M seed exceeds the bar.
- Deepnoid was rejected only for lack of a stated headcount; a DART business report (직원 현황) would likely settle it.
  A second founder, 김태규, has no Latin-script form in any source read, so he could not be listed.

## Not reached
- Deepnoid headcount from DART (dart.fss.or.kr allows the root by robots.txt; its search is POST-driven and was not tried).
- Index Alta's own site (alta.finance) and Handshake AI (division scope question) were not probed.
- Wave-35 leads outside this slice (GC 1001 Ai, Afori, Aurelius Systems, Brainly, Cambridge Mobile Telematics) untouched.
