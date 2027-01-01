# figures_tech, wave 54: notes

No prior-notes or prior-tools in this folder; started fresh. All requests through tools/t.py.

## Method
- scripts/wiki_scan.py: English Wikipedia infobox (employees row, its citation URL, founded, website) for all 228 targets, one request per 3.3 s.
- scripts/site_scan.py: the firm's own about/company pages (/about, /about-us, /company, ...) plus a few known fact pages; grep for stated headcounts.
- scripts/ar_scan.py: listed firms' homepages -> investor/sustainability/about links -> report PDFs (pdf_text), grep for headcounts. 10-K/20-F/40-F/proxy PDFs skipped.
- scripts/ch_scan.py, ch_pdf2.py: UK Companies House for UK-HQ private firms.

## Rules applied
- TASK.md says both 'an "N+" figure the firm states is recorded as N' and 'Headcounts given only as a floor stay null'; the brief (wave 38 and wave 52 project decision) says floors stay null in every dataset. I followed the brief: "N+", "over N", "more than N" stay null and go to rejected.tsv. A human may want to revisit those listed with "floor only".
- Wikipedia infobox headcounts are used only when the infobox cites an allowed source; most targets' infobox headcounts carry no citation or cite an SEC 10-K, so they were not used.

## Findings log

### Written (review.jsonl, 10 records, all `employees`)
- Meta 66,775 (Sept 30, 2026): Q3 2026 results press release on investor.atmeta.com. Reliable (firm's own release, not the 10-K).
- LG Electronics 74,007 (2025): 2025-2026 Sustainability Report, employees-by-region total (male + female table agrees). Reliable.
- Qihoo 360 5,273 and Insta360 3,952 (end of 2025): 2025 annual reports on cninfo (static.cninfo.com.cn). Reliable; the pdftotext layout scrambles the employee table, so I took the staff-composition 合计 total (it matches the education-table total).
- Paytm 10,587 (Mar 31, 2026): FY2026 annual report, BRSR. **Check:** the same report says 3,551 on the listed company's own rolls after about 6,000 moved to group entities; the BRSR figure looks group-wide.
- Pro Medicus 153 (June 30, 2026): Annual Report 2026 highlights ("from 135 employees to 153").
- monday.com 2,479 (Sept 30, 2026): ir.monday.com company highlights. **Check:** monday.com/w/ai-info says "~3200" (undated) and Wikipedia (20-F) 3,155 for 2025.
- Collibra 1,000: "~1000 global employees" on its who-we-are page (undated, read 2026-12-29).
- Airtable 700: "700 people, 5 offices" on airtable.com/about (undated). **Check:** may predate the Bending Spoons takeover (Sept 2026).
- Constellation Software 64,000: English Wikipedia infobox citing CSU's Annual Information Form of March 31, 2025. **Check:** the cited PDF now returns 404, so I could not re-read it.

### Sources: what worked and what didn't
- English Wikipedia infoboxes (228 pages, no 429s): most targets' headcounts are uncited or cite a 10-K/20-F, and a few cite barred sources (Reuters, CNBC, Business Insider, TechCrunch, Forbes, PitchBook, Calcalist, bizjournals) or aggregators (TickerStat, macrotrends, annualreports.com). Only CSU's citation was usable.
- Own about pages: mostly floors ("N+", "over N"), which stay null under the brief. They are listed in rejected.tsv with the quote, in case a human applies TASK.md's "N+ recorded as N" line instead.
- Homepage-to-report crawl: worked for LG, Paytm, Pro Medicus, Ciena, Constellation (quarterly reports only), Cloudflare and Okta (no total in the latter two). Most IR/ESG pages (Garmin, Sea, Kakao, TOTVS, Pine Labs, Groww, Physics Wallah, PhonePe, Full Truck Alliance, Insta360 CSR) are script-rendered, with no PDF links in the HTML. Several report PDFs came back empty, probably over curl's 40 MB cap (Workday global impact, EA, Block, Zscaler, Gen Digital, Procore ESG, Inventec).
- cninfo fulltextSearch (GET JSON) plus static.cninfo.com.cn PDFs: worked well for A-shares.
- Companies House: Thought Machine's group accounts are scanned images; GoCardless's filing history gave a 502.
- Other-language Wikipedia (de, fr, pt, es, tr, ja, ko, vi): no cited headcounts; founded dates only.

### Refusals recorded by t.py this wave (refused_hosts.txt)
supermicro.com (HTTP 403), dell.com (HTTP 403), cisco.com (HTTP 403), adobe.com (HTTP 403), adp.com (HTTP 403), costargroup.com (HTTP 403), rubrik.com (HTTP 403), guidewire.com (HTTP 429), netapp.com (HTTP 403), sentinelone.com (HTTP 429), godaddy.com (HTTP 403), cohesity.com (HTTP 403), uber.com (HTTP 406), chime.com (HTTP 403), meesho.com (HTTP 403), krafton.com (HTTP 403), notion.com (HTTP 401), contentful.com (HTTP 429), wellhub.com (HTTP 403), clio.com (HTTP 403), doordash.com (HTTP 403), paypal.com (HTTP 403), zerodha.com (HTTP 429), booking.com (HTTP 202), corpay.com (HTTP 403), nutanix.com (HTTP 403), zscaler.com (HTTP 403), draftkings.com (HTTP 403), crowdstrike.com (HTTP 403), q4cdn.com (HTTP 403), pineperks.in (HTTP 403), wayfair.com (HTTP 429), chewy.com (HTTP 429), twilio.com (HTTP 403), servicetitan.com (HTTP 403), dnib.com (HTTP 403), affirm.com (HTTP 403), pinduoduo.com (HTTP 403), bseindia.com (HTTP 403).
hp.com robots.txt answered 503, so I stayed away. No block pages were added by hand.

### Not reached or not found
- founded is still missing for Duck Creek Technologies, Clio, Karrot, Sky Mavis and Highspot: no English Wikipedia page under those titles, no JSON-LD foundingDate or founding text on their own pages, and clio.com refused us.
- Big US firms (Apple, Google/Alphabet, Cisco, HP, Dell, Adobe, ADP, PayPal, DoorDash, Uber, etc.): their headcounts are only in 10-Ks or on sites that refused us. Sustainability reports might state totals, but I found no reachable PDF.
- Indian IPO firms (Pine Labs, Meesho, Groww, Physics Wallah, Nykaa): the BSE API refused us (403); their own IR pages are script-rendered. NSE was not tried.
- Korean firms (Kakao, Krafton, Kakao Mobility, Toss, Karrot): DART is barred, krafton.com refused, and the other pages are script-rendered.
- Not attempted: Japanese EDINET (PayPay), Brazil CVM (TOTVS), NSE archives.
