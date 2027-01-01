# offices_ai_g (wave 55) notes

Method: every request through tools/t.py (get(), post_json()); scripts in scripts/ (scan.py, boards.py, lines.py,
ctx.py, rawgrep.py, abn.py, comeet.py, wcoord.py, write.py), all written fresh for this folder and run in the
foreground from it (no prior-tools script run; grep confirms no other wave's path in scripts/). One background run
(scan.py, moved to background by the harness, finished on its own). Extracts in work/.
Office rule: a city the firm's own page lists as an office, or 2+ on-site/hybrid postings in a city on a firm-linked
board. No data centres.

## Order of work
1. scan.py: home, /careers, /contact, /about, /company, /contact-us, /about-us, /jobs, /locations for all 57
   targets (13 barred, skipped before any request), collecting ATS links.
2. boards.py: the 18 firm-linked Greenhouse/Ashby/Lever boards found, plus guessed slugs (Greenhouse board names
   checked through the board API; Ashby 'magic' turned out to be another company).
3. lines.py / rawgrep.py: office text from contact/about/careers pages, including JSON embedded in JS-rendered pages
   (Abnormal open roles, WeRide, Comeet pages for AI21 and Navina).

## Results
- review.jsonl: 4 records, 16 added offices (checker: 0 issues).
  - Appen +11: Exeter, Shanghai, Beijing, Wuxi, Dalian, Chongqing, Huainan, Tokyo, Imus (Cavite), Hyderabad, Hanoi,
    from appen.com/about-us 'Offices' (says '14 offices across six countries' but lists 13 addresses incl. Kirkland
    and Sydney).
  - PolyAI +3: San Mateo, Belgrade, Toronto, from poly.ai/contact 'Our offices'.
  - Pibit.ai +1: Bengaluru, from 10+ Bengaluru roles on pibit.ai/jobs (one says 'Onsite, Bengaluru').
  - Airdoc +1: Shanghai, from the '上海公司' tab on airdoc.com/contact.
- rejected.tsv: 53 rows (13 barred, 40 checked with no new office).
- Pins: city centres from known_pins.tsv; Exeter, Huainan and Imus from their English Wikipedia pages (3 requests,
  3.2 s apart, no 429). No geocoder used.

## Sources and reliability
- Firms' own pages answered 200 throughout; several are JavaScript-only shells (moonshot.ai, ubie.life,
  datacanvas.com, stability.ai, sima.ai, tensorwave.com, iflytek.com/en) with no office text in the HTML.
- Greenhouse, Lever, api.ashbyhq.com and comeet.com public pages answered normally.
- app.mokahr.com (WeRide's China board) is in barred_hosts.txt: t.py returned BARRED, nothing was sent.
- No refusals met; refused_hosts.txt stayed empty.

## For a human to check
- PolyAI: the 'San Francisco' office's address is 4 West 4th Avenue, San Mateo, so it was pinned in San Mateo; the
  San Mateo and Toronto (240 Richmond St. West) street addresses were left out of `address` because they may be
  shared/coworking buildings. Belgrade keeps PC Ušće, Bulevar Mihajla Pupina 6/19.
- Appen Tokyo: the listed address (9F Shin Marunouchi Building, 1-5-1 Marunouchi) was left out of `address` in case
  it is a serviced office; Imus is the city of the Cavite 'BPO building 1, Suntech iPark' office.
- Airdoc Shanghai rests on a contact-page tab label ('上海公司'); its address loads by script and was not seen.
- Magic: magic.dev/careers now redirects to longrun.com/careers; the website/name may need updating.
- Abnormal AI: 3 hybrid roles in 'Bay Area, CA' (no city named); its old San Francisco office is not confirmed.
- TensorWave: Miami, Tucson and New Kensington appear only on data-centre roles (not added).

## Not reached
- iFlytek, Z.ai, Biren, Axera, WeRide (China board barred), Moonshot AI, Ubie, Konan Technology, SiMa.ai (Jobvite
  iframe): offices beyond those on record would need Chinese/Korean/Japanese pages, exchange filings or JS boards.
- No HKEX or annual-report PDFs were read this wave. Tier IV's IR page (tier4.co.jp/ir/securities) lists its
  securities reports without PDF links in the HTML, so its facilities section was not read.
- Note: dl/robots was deleted once mid-run and recreated for t.py; it was deleted again at the end.
