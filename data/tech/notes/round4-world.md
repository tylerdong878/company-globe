# Wave 10: new tech companies outside the US, Europe and China (tech_cov_world)

Output: `raw.jsonl` has 9 records (`check_raw_tech.py`: 0 issues) and `rejected.tsv` has 147 rows. Scripts are in `work/`
(s1 lists, s2-s4 bulk Wikipedia and market-cap reads, build.py). Parsed extracts are in `out/` (no raw pages kept).
Everything was read 2026-12-16 between 04:01 and 04:12 UTC.

## Method
- Candidates came from companiesmarketcap.com's category rankings (tech, software, internet, e-commerce, video games,
  financial services, electronics; 197 rows in this task's regions with $5bn+). Each was checked against every
  `known_*.tsv` and `rejected_before.tsv`. I added a hand list of about 250 regional names (unicorns, Japanese hardware
  makers, Gulf, LatAm, Africa) and checked those the same way. Most big regional names are already held.
- Notability: market cap from companiesmarketcap per-company pages (year-end 2025 or the current value); headcount from
  dated English Wikipedia infobox figures; private valuations from Wikipedia's List of unicorn startup companies or the
  firm's own article. I did not use any valuation whose only cited source is barred (TechCrunch, Forbes, Inc42).
- HQ coordinates are city centres from each HQ city's English Wikipedia page (`precision: "city"`). No geocoder was
  used. Every record has only its HQ office: there was no time for careers pages.

## Records and the figure behind each
| Record | Notability | Notes |
|---|---|---|
| Recruit Holdings | companiesmarketcap: $82.05bn at end-2025 | 49,480 group employees (31 Mar 2025, Wikipedia citing the FY2024 report); HQ GranTokyo, Chiyoda |
| Naspers | companiesmarketcap: $52.77bn at end-2025 | parent of Prosus (already held, with parent Naspers); HQ Cape Town |
| Ricoh | 90,141 employees (31 Mar 2020, Wikipedia) | the headcount is old but dated; end-2025 market cap $4.96bn |
| Seiko Epson | 74,619 employees ("as 2026", Wikipedia) | HQ Owa, Suwa (registered in Shinjuku) |
| Sharp | 46,206 employees (2023, Wikipedia) | HQ Sakai per the article lead; the infobox says Chuo-ku, Osaka. Hon Hai/Foxconn entities own about 57%; `parent` left null because Foxconn is not in any known list |
| Brother Industries | 42,801 employees (2024, Wikipedia) | HQ Nagoya |
| Konica Minolta | 34,363 employees (March 2026, Wikipedia) | founded 2003 by merger, so no founders |
| Casio | 8,259 employees (2026, Wikipedia) | founders are the four Kashio brothers; founded 1946 (incorporated 1957) |
| Nuvei | taken private at a value of about $6.3bn (agreed 1 Apr 2024, completed Nov 2024; Wikipedia) | HQ Montreal; 2,357 employees (2026) |

## Borderline calls for a human
- **Recruit Holdings:** by revenue, Staffing is probably its largest segment; HR Technology (Indeed, Glassdoor) earns
  most of the profit. I filed it as `consumer_internet` (marketplace/recruitment). Indeed and Glassdoor could get their
  own records later, with parent Recruit Holdings.
- **Naspers:** an internet holding company whose value is mostly its Prosus stake. Its own operating businesses are
  in South Africa (Takealot, Media24, Property24). I filed it as `consumer_internet`.
- **Japanese printer and device makers** (Ricoh, Epson, Brother, Konica Minolta, Sharp, Casio) are filed as `big_tech`
  devices, consistent with Canon being held. A human may prefer to drop the office-equipment makers.
- **Kyocera** is rejected but qualifies on numbers ($19.11bn end-2025; 70,153 staff in 2017). Its mix of components and
  semiconductor packages with printers and phones makes the scope unclear.
- **Electronic component makers** (Murata, TDK, Taiyo Yuden, LG Innotek) are rejected as components. They are not in
  `known_semi.tsv` either, so the semiconductor agents may want them.
- **Viva Republica (Toss)** and **Karrot** have valuations above $2bn, but the only sources found are barred
  (TechCrunch, Forbes). The unicorn list shows Toss at $5.48bn (June 2021) with citation [150], which I did not open.
- **GCash (Mynt)** qualifies ($5bn valuation in August 2024, from Inquirer via Wikipedia; listed on the PSE on
  20 Oct 2026), but I found no HQ city source.
- **OfBusiness** qualifies ($5bn, December 2021, unicorn list), but it has no Wikipedia article and I did not reach
  its own site.
- **Nuvei** is private, but no total for equity raised was found, so `funding_usd_bn` is null and the take-private
  valuation is in `funding_note`.

## Sources and reliability
- companiesmarketcap.com: category ranking pages parsed fine. Rows now link to `/<slug>/overview/`, not
  `/marketcap/`; the parser in `work/s1.py` handles both. Per-company `/marketcap/` pages give year-end rows.
- en.wikipedia.org `/wiki/` pages: infoboxes worked. These titles returned 404: Toss_(company), PB_Fintech,
  Mynt_(company), Karrot_(company), M3_(company), Zozo_(company), OfBusiness, Despegar.com, Property_Finder. I did not
  open the citations behind infobox headcounts; they are mostly annual reports.
- Nothing was blocked, and robots.txt allowed every request (`t.get`).

## Not reached
- Offices beyond HQ for all 9 records (careers pages, Workday boards).
- Regional candidates not checked for lack of time: PagSeguro headcount, Despegar, Property Finder, Razer (no valuation
  source), Coda Payments, MoMo, Advance Intelligence Group, Trax, Games24x7, Mercado Bitcoin, Magazine Luiza, Cielo,
  Infomart, Nazara, Nikon (equipment; probably semi or out of scope), GMO Internet Group (no Wikipedia read).
- The financial-services list rows (banks, insurers, exchanges, lenders) are rejected in bulk under the schema's
  exclusion. Freedom Holding (Kazakhstan, brokerage group) and SBI Holdings (Japan, financial conglomerate) were judged
  financial groups rather than fintech.
