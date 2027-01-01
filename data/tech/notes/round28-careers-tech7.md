# careers_tech7, wave 34 (05:14-05:30 UTC, 2026-12-21)

Method: listed the targets.tsv firms that no earlier wave had written or rejected (30, all "no line"); work/s1.py fetched
their careers pages (robots-aware tools/t.py), scanned for job-board markers and tried Greenhouse/Lever/Ashby slugs
(60% naming rule); s2 followed leads (Phenom page, Teamtailor list, Rippling's own ATS API, PhonePe/Tabby pages);
w1/w2 wrote the lines. Second pass (s3-s7) on earlier "no count" dead ends with a broader ATS marker list and
alternative slugs, plus Eightfold/Jibe/TalentBrew endpoints. All reads 2026-12-21. Web searches: 0. Wikipedia: 2.

## Results
- careers.jsonl: 29 lines.
  - New lines with counts (firms had no line): Agoda (Greenhouse agoda, 296, 38 early), Ripple (GH ripple, 99,
    linked), SolarWinds (GH solarwinds, 76), Gong (GH gongio, 65), Chainguard (GH chainguard, 95, all remote),
    Fireblocks (GH, 37, linked), Razorpay (GH razorpaysoftwareprivatelimited, 23, linked), Collibra (GH, 20),
    Airtable (GH, 11), Groww (GH, 10, linked), Cockroach Labs (GH cockroachlabs, 7), Meesho (Lever, 64; 61/64 name
    Meesho), JumpCloud (Lever, 31, all remote), MoonPay (Lever, 23, linked), ActiveCampaign (Lever, 7), Pennylane
    (Ashby, 208, linked), Alchemy (Ashby, 14, linked), Consensys (Ashby, 3, linked), Rippling (own ATS API, 431
    unique postings), Blue Yonder (Phenom, 136), PayFit (Teamtailor, 12).
  - New link-only lines: Talabat (careers.deliveryhero.com/talabat), Kingdee, Sangfor Technologies, PhonePe, Tabby.
  - Count added to firms that had a link-only line (existing fields repeated): Mews (Greenhouse mewssystems, 39),
    Bilt Rewards (Gem board bilt, 31, linked; all 'in_office'), NetApp (Radancy TalentBrew, 325, 15 early).
- review.jsonl: 7 records, 24 offices. Airtable +Austin +London; ActiveCampaign +São Paulo; Pennylane +Berlin;
  Meesho +Mumbai; SolarWinds +San Francisco; Rippling +New York +Seattle +Dublin +Chicago +Toronto +Sydney +Berlin
  +Austin +London; NetApp +Morrisville +Bengaluru +Cork +Boulder +New York +Waltham +Wichita +Vienna (VA) +Schiphol-Rijk. Checker: 0 issues.
- rejected.tsv: 27 rows (OpenSea, Ellucian, Medallia, Hundsun, Consensys GH board, HiBob, and 21 second-pass misses).

## Sources and reliability
- Greenhouse/Lever/Ashby/Gem APIs and Rippling's board API: direct reads of live boards; snapshot of 2026-12-21.
  Where no link from the firm's site was seen (careers pages load lists by script), the board was kept on the naming
  rule (every posting's text names the firm, Meesho 95%); evidence says which.
- Blue Yonder: blueyonder.com/about/careers redirects to careers.blueyonder.com (Phenom); total and city facet from
  the site's own search API (POST /widgets, refineSearch; robots checked by t.post_json).
- NetApp: careers.netapp.com/search-jobs (TalentBrew) states data-total-results="325"; facets parsed from the page.
- Rippling: api.rippling.com/platform/api/ats/v1/board/rippling/jobs returns one row per posting and location (753
  rows, 431 unique uuids); ats.rippling.com/rippling/jobs redirects to rippling.com/careers/open-roles.

## For a human
- Rippling offices: the API carries no remote flag; cities were added from location labels with 4+ postings.
  Left out: Washington DC 3, Boston 3, Montreal 3, Nashville 2, Mexico City 2 (could be field roles).
- NetApp offices come from a city facet that does not mark hybrid/field roles; added only cities with 12+ postings.
  Not added: Windsor, England (21; unclear office). Vienna, Virginia (20) and Schiphol-Rijk (12) were pinned from their
  English Wikipedia pages (2 requests, no 429); Munich 9, Tokyo 9, Cranberry Township 9, Bellevue 7 and others below 12.
- Gong: 19 postings at 'Salt Lake City' and 5 at 'Tel Aviv'; we list Lehi and Ramat Gan. Possibly moved or same
  office; not added.
- SolarWinds: 14 postings at 'Manila, Philippines'; we list Taguig (Metro Manila). Not added.
- Blue Yonder: 10 postings at 'San Pedro Garza García' (Monterrey) and 7 at Dallas; office list already at the
  15-office cap. Not added. jobs_early left null (the API returns titles 10 at a time).
- Pennylane: 2-3 non-remote postings each in Bordeaux, Lille, Brest, Nantes, Metz, Nancy, Strasbourg (likely regional
  field roles); only Berlin ('Berlin Office', 7) added.
- PayFit: Teamtailor page shows Barcelona/London jobs; jobs_by_city left null (no reliable per-job location field).
- Mews: its Greenhouse board gives countries, not cities; jobs_by_city holds country names as given.
- Airtable's known_tech parent is Bending Spoons; its board postings still name Airtable.
- Agoda jobs_by_city keeps the board's variant names ('Bangkok, Thailand' 105 and 'Bangkok' 70 separately).
- Consensys has a Greenhouse board 'consensys' with 9 postings whose text never names Consensys: not used.

## Blocked / dead ends (new)
- Robots-barred: opensea.io (/careers), careers.ellucian.com, jobs.medallia.com, jobs.booking.com, careers.procore.com.
- HiBob careers site API /api/job-ad 401. ADP and Nutanix: no /api/jobs or /search-jobs (404).
- www.hundsun.com: 5.7 KB script shell, no careers link.
- No board marker or alternative slug found: Unity (unity3d, unitytechnologies), Glovo, Sea, Upstox, Arista, Deel,
  Whatnot, Dream Sports, ShareChat, Ualá, Moon Active, Zerodha, Nykaa, CARS24, Acronis, Rapyd, Tipalti, Tradeshift,
  Flutterwave, Nexthink, BharatPe.

## Not reached
- Chinese own recruiting APIs (JD, Kuaishou, Xiaomi, ZTE, Hikvision, Kingdee, Sangfor, Hundsun): not read.
- Talabat count (Delivery Hero careers site); PhonePe and Tabby script-loaded lists.
- Workday site-name guesses for Sage, Fanatics, Booking Holdings, Dassault, Experian (not retried).
