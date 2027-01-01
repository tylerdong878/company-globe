# Tech headcounts and founded years, wave 11 (tech_figures4): notes

Output: `review.jsonl` (8 records: 7 `employees`, 1 `founded`; checker: 0 issues), `rejected.tsv` (targets checked
and left out, with what was tried). Scripts in `s/`: `grab2.py`/`grab3.py`/`grab4.py` (fetch a URL list through t.py in
8 threads, charset-aware decode, grep headcount, founding and JSON-LD `foundingDate` phrases; snippets in
`s/grab*.jsonl`), `wiki2.py` (en.wikipedia infobox Founded / Number of employees with the cell's citation; `s/wiki.jsonl`),
`ch2.py` and `chpdf.py` (Companies House accounts list, iXBRL check, PDF text check; PDFs deleted after parsing).

## Recorded (all from the firms' own pages, undated; date in `reason` is the day read, 2026-12-17)

- Palo Alto Networks 22,000 ("22K+ Employees", About Us), SailPoint 3,000 ("3K + Global employees", Company page),
  Allegro 7,000 ("~7000 people across CEE", about.allegro.eu/who-we-are), Icertis 2,000 ("Built by 2000 + Employees"),
  Acronis 1,800 ("more than 1,800 employees worldwide", Careers), Grafana Labs 1,600 ("1,600+ Global employees", Careers),
  Pleo 800 ("800+ committed people on Team Pleo", About).
- Founded: Pro Medicus 1983 ("Founded in 1983", promed.com.au/investors, from wave 10's unreviewed esg7 batch).

## Borderline calls for a human

- All seven headcounts are "N+", "NK+" or "~N" marketing figures on undated pages. Allegro's block sits beside a 2023
  MSCI rating, so the 7,000 may be a few years old. Palo Alto's 22K+ is on the same strip as "~$300B Market Cap".
- REA Group "almost 2,000 people" (about-us) and ShareChat "around 900+ associates" (an older timeline entry) were not recorded.

## Wave 10 leads followed up

- esg7 batch reviewed: only Pro Medicus (founded) and REA (approximate) had anything. OBIC's /corporate/profile/,
  /corporate/ and /company/ all return the same 37 KB page with no 従業員数 or 設立 text, even with charset-aware decoding;
  en.wikipedia "Obic" is 404. Kakao, LG, Inspur: no stated total reachable.

## Blocked or dead ends (don't repeat)

- Wikipedia infobox headcounts for US big tech are uncited in the cell (Cisco 82,400, Apple 166,000, Garmin 23,000,
  Meta 66,775 Sept 2026, Kakao 3,992) or cite a 10-K (Ubiquiti) or Business Insider (Stripe 8,500; barred). en.wikipedia
  gave 429s at t.py's 1.1 s spacing; 1.5 s extra sleep fixed it.
- Companies House: Thought Machine Group (11114277, accounts to 31 Dec 2025) and GoCardless Ltd (07495895, to 30 Jun 2025)
  group accounts are PDF-only scans (no iXBRL, no text layer).
- 403: mastercard.com, globalpayments.com, costargroup.com, chime.com, adp.com, autodesk.com, ropertech.com, adobe.com,
  supermicro.com, careers.ciena.com, careersatdoordash.com. Robots-deny: fortinet.com/corp. 503: newsroom.roku.com. 429: zerodha.com/careers.
- About and careers pages of ~70 other targets (list in rejected.tsv) have no headcount in server HTML; several
  (Meta company-info, Workday, CrowdStrike, Stripe) probably render figures with scripts.

## Not reached

- Annual reports (Japanese 有価証券報告書 for OBIC, Korean 사업보고서 for LG/Kakao, cninfo for Inspur) need direct PDF URLs.
- Founded years for Manhattan Associates, Fivetran, Notion, Doctolib, Faire, Checkr, Clio, Kavak, PointClickCare,
  Dream Games, Highspot, ShareChat, Ualá, Upstox, Guazi, Xiaohongshu (robots-deny) are still missing.
