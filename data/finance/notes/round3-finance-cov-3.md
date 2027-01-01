# finance_cov_3 (wave 67): notes

Started 03:41 UTC (deadline 04:22).

## Output
- `raw.jsonl`: 2 new firms, Sumitomo Mitsui Trust Group (universal_bank) and Banca Generali (asset_manager).
  `python ../check_raw_finance.py raw.jsonl`: 0 issues.
- `review.jsonl`: 6 office records for firms we hold (62 offices): Edmond de Rothschild (+15), Crédit Agricole (+15),
  Bank of China (+15), Agricultural Bank of China (+14), Handelsbanken (+2), Baillie Gifford (+1). `python ../check.py review.jsonl finance`:
  0 issues (check.py now knows the finance vertical).
- `rejected.tsv`: 13 candidates left out or held, with reasons.
- Scripts in `scripts/` (written for this folder; only this folder's paths). `scripts/gleif.jsonl` (GLEIF hits) and
  `scripts/cmc_fs.tsv` (companiesmarketcap financial-services ranking, pages 1-3) are kept as lead lists for later rounds.
  Raw page downloads (`dl/txt`, `dl/crawl.jsonl`) were deleted.

## Sources and how reliable they were
- **Lead list:** the wave-66 extract of companiesmarketcap's bank ranking (prior-tools/.../cmc.tsv) plus a fresh read of
  companiesmarketcap's financial-services ranking pages 1-3 (read 2027-01-01 03:46 UTC, i.e. the 31 Dec 2026 close),
  filtered against every known_*.tsv and rejected list. This surfaced a few large banks nobody had checked (CCB, NAB,
  Sabadell, Riyad Bank, SAB, Banca Mediolanum, SMTG, KGI, Lion Finance, Banca Generali); most turned out to be barred.
- **Sumitomo Mitsui Trust Group:** HQ from its own corporate profile ("Headquarters Location 1-4-1 Marunouchi",
  as of 20 Oct 2026) and access page, plus ISSUED GLEIF record 353800P843RLCDBLNT17. Founded 2002 (profile's date of
  establishment; the trust-bank lineage goes back to 1924-25). Bar 1: USD 27.86bn on companiesmarketcap's
  financial-services page 2 (listed as Sumitomo Mitsui Trust Holdings, 8309.T). Offices: Sumitomo Mitsui Trust Bank's
  own Global Network page (as of 1 Jul 2026): New York (Census street match), Hoboken (US bank subsidiary; GLEIF
  YVE6V0WZG64JLXC7QM27 and Census), London, Dublin, Singapore, Shanghai, Beijing, Hong Kong, Bangkok, Jakarta, Seoul,
  Sydney. HQ pin from the Japan GSI geocoder, which matched to block level (丸の内一丁目4番, no 号), the same level
  the wave-66 SocGen Tokyo pin used. Employees left null: SMTB's summary gives 13,810 employees at 31 Mar 2026,
  but that is the bank subsidiary alone, not the group or the listed parent.
- **Banca Generali:** HQ from ISSUED GLEIF record 815600903231FA2E7698 (Via Machiavelli 4, Trieste); its homepage
  answered normally but states no HQ. Founded 1998 (Wikipedia infobox). Bar 1: USD 6.87bn on companiesmarketcap's
  bank ranking page 3 (31 Dec 2026 close, wave-66 extract). Trieste city pin from its Wikipedia page.
- **Office pages (review.jsonl):** Edmond de Rothschild's "At the heart of the world" country pages and Crédit
  Agricole's Locations page give street addresses and were the best sources of the round. Agricultural Bank of China's
  English "Overseas Institutions" page lists its overseas branches with addresses; Bank of China's English Organization
  pages (aboutboc/ab6, one per region) do the same (15 hubs taken; Macau no pin, Jakarta is a BOC Hong Kong branch). Handelsbanken's Group locations
  page and Baillie Gifford's US contact page gave one or two offices each. All review offices are city-centre pins from
  ../known_pins.tsv (Monaco from Wikipedia); street addresses are kept.
- JS-rendered, no office list in the served HTML: LSEG /en/locations, Amundi contact-amundi, Cboe contact-us, DBS
  our-global-offices, ICBC and China Merchants Bank homepages (script shells), DNB offices, Azimut international-presence (map only), Aviva Investors contact, Aberdeen contact,
  ING contact, KBC (head office only), China Merchants Bank, ICBC, Bank of China, IBK English sites.

## Borderline calls for a human
- **Banca Generali category:** written as asset_manager (private bank selling managed savings through financial
  advisers, like Julius Baer and Pictet in the schema). A human may prefer universal_bank. Parent left null: Generali
  holds a large stake by common knowledge, but no page read states it.
- **SMTG employees:** null (see above); a group headcount from its integrated report would fill it.
- **Crédit Agricole offices:** the page lists about 70 CIB and CACEIS entries; only 15 CIB hubs were added because the
  group's stated headcount is a floor ("more than 160,000 employees"), so the office cap is 15 unless a dated figure is
  set. The Moscow office was left out deliberately.
- **ABC:** Taipei, Vancouver and São Paulo are representative offices (kept as offices); Macau left out (no pin in
  known_pins.tsv); Moscow subsidiary left out.
- **Handelsbanken New York and Luxembourg** are "branches" by name but wholesale (corporate/institutional) and private
  banking, not retail storefronts.
- **Lion Finance Group** and **KGI Financial Holding**: held (HQ and scope questions; see rejected.tsv).

## Refusals and blocks (this wave)
- HTTP 403 (t.py added to refused_hosts.txt): mediolanum.com, miraeasset.com.
- Radware bot-check redirect (302 to validate.perfdrive.com) on mashreq.com: added to refused_hosts.txt by hand.
- robots.txt denies us: grupbancsabadell.com (Banco Sabadell), sab.com (Saudi Awwal Bank), riyadbank.com (Riyad Bank).
- Already on barred_hosts.txt, not contacted: ccb.com (China Construction Bank), nab.com.au (National Australia Bank).

## Web searches used: 1 of 3
- Vietnamese banks' market caps (Vietnamese news domains only): no market-cap figure found.

## Not reached
- TASK leads still open: CVC, Vista, Silver Lake, Golub, PAG, Pemberton (no new HQ route; not re-checked), Federated
  Hermes (JS site; only fund-level GLEIF records found, 1001 Liberty Ave Pittsburgh), Edward Jones (GLEIF ISSUED HQ
  YZRCLX72FTV74B522G90, 12555 Manchester Road, St. Louis, found this round; still needs a dated headcount from a
  readable page), Royal London AM, Legal & General's asset-management arm (likely stays inside the insurer), Banco do
  Brasil, Banorte, Bank of Shanghai, SinoPac, the Chinese brokers, Vietcombank/VietinBank/Techcombank (no market-cap
  source), Banco Davivienda (GLEIF HQ Bogotá found; needs a bar).
- companiesmarketcap financial-services names above USD 5bn that are not banks or asset managers were not pursued:
  AmEx, Synchrony (card lenders), Bajaj Finance, Shriram, Cholamandalam, Power Finance Corp, Jio Financial (NBFCs),
  ORIX, Mitsubishi HC Capital (leasing), Freedom Holding (broker, scope), insurers (out by schema).
- Office hubs: still HQ-only for most big banks (BofA, ICBC, CCB-class Chinese banks, HDFC, ICICI, DBS, DNB, ING,
  Commerzbank, CommBank) and for LSEG, Cboe, Amundi, Franklin, DWS, Aberdeen (pages are script-rendered).
  Crédit Agricole's page has about 55 more CIB/CACEIS offices if a dated headcount lifts its cap.

Stopped at about 04:00 UTC on the coordinator's new 04:10 deadline.
