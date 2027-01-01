# bio_pharma_east, wave 53 (round 1 of the bio dataset)

Scripts in `scripts/` (all requests through `tools/t.py` get()): `wiki.py` (Wikipedia infoboxes, 3.2 s apart, no 429s),
`site1.py` / `site2.py` / `site3.py` (firms' own home, profile, office and plant pages), `coords.py` (city centres from
English Wikipedia pages), `build.py` + `firms.py` (writes `raw.jsonl` from the facts gathered). Coordinates: city
centres from `../known_pins.tsv` or the city's English Wikipedia page; every pin is `precision: "city"`, street
addresses kept in `address` (no geocoder was used).

## Sources and reliability
- Firms' own company-profile / office / plant pages (Takeda, Astellas, Daiichi Sankyo, Chugai, Otsuka, Eisai, Shionogi,
  Ono, Kyowa Kirin, Sumitomo Pharma, Santen, Fosun, Dr. Reddy's, Sino Biopharm, CSPC): good; headcounts mostly
  consolidated and dated on the page.
- English Wikipedia infoboxes: founders, founding year for merger firms, listings, product brands (Astellas, Eisai,
  Sumitomo), and three headcounts (see below).
- companiesmarketcap.com: market caps for Sino Biopharmaceutical (USD 13.79bn), CSPC (USD 11.53bn) and Hanmi Pharm
  (USD 4.23bn, ticker 128940.KS), all "as of December 2026": the notability proof for those three (none states a
  headcount on a page I could read).
- ko.wikipedia.org infoboxes (one request each, 3.2 s apart): GC Biopharma 2,076 employees (Dec 2020) and HQ address;
  Daewoong 1,395 employees (Dec 2018).

## Blocked / refused (this wave)
- www.yuhan.co.kr: robots.txt `User-agent: * / Disallow: /` -> Yuhan left out.
- www.hengrui.com: no robots.txt answer (status 0) -> stayed away; Hengrui left out.
- sunpharma.com: HTTP 403 on the first request (t.py marked the domain refused) -> Sun Pharma left out.
- www.cipla.com: 4 KB JS bot-check page ("fake_image" challenge); marked refused by hand -> Cipla left out.
- www.drreddys.com/sitemap.xml is robots-disallowed (not fetched).

## Items for a human to check
- Astellas employees 14,484 is Wikipedia's infobox figure "(2023)"; its citation was not opened.
- Dr. Reddy's employees 27,527 ("permanent employees, 31 March 2026") is from Wikipedia's infobox; citation not opened.
- Sumitomo Pharma employees 6,250 (consolidated, 31 March 2023) is Wikipedia's infobox, citing the firm's IR PDF.
- Daiichi Sankyo 20,171 "Group employees" (about_us page) and Shionogi 6,223 / Ono 4,206 (consolidated) carry no
  "as of" date on the page.
- Category calls: Japanese originator firms outside the schema's big-pharma list (Chugai, Otsuka, Eisai, Shionogi, Ono,
  Kyowa Kirin, Sumitomo Pharma) = `biotech`; Santen (ophthalmic specialty) = `generics_specialty`. Fosun Pharma, Sino
  Biopharmaceutical and CSPC = `generics_specialty` (large generic and bulk-drug lines, though each now stresses
  innovative drugs; no revenue split was read) - could be `biotech`.
- Sino Biopharmaceutical lists both a Beijing HQ (北京总部) and a Hong Kong company address; HQ set to Beijing.
- Otsuka Pharmaceutical recorded with `parent: Otsuka Holdings` (group name also in aliases); Kyowa Kirin with
  `parent: Kirin Holdings`; Chugai with `parent: Roche` (Wikipedia: Roche holds 61.62%).
- Takeda: its site has no location list; Cambridge MA (Kendall Square campus, release of 22 June 2022), Hikari plant
  and Grange Castle, Dublin (release of 28 April 2021) come from Takeda's own news releases.
- Astellas plants: the manufacturing page's site panels name "Sanford Technology Center in Sanford, North Carolina"
  and "Dublin, Ireland" (checked).
- Eisai's Kawashima Industrial Park and Kashima Plant, Santen's Noto Plant and Otsuka's Itano/Wajiki factories are named
  with prefecture only (or no city) on the firms' pages: not pinned.
- GC Biopharma: notability rests on ko.wikipedia's 2,076 employees dated Dec 2020 (old figure; no newer source read).
  Parent is the GC holding company (ko.wikipedia: 모기업 GC, 51.39%); `parent` left null. No listing source read, so
  `funding_note` is null although it is listed in Korea.
- Hanmi Pharmaceutical: www.hanmi.co.kr is a JS app (robots allow us, but no readable text); HQ city (Seoul), founding
  year and founder come from English Wikipedia, the description from the site's own meta description. Confidence low.
- Shanghai Pharmaceuticals: written because TASK lists it ("pharma side"), but Wikipedia says it "develops and
  distributes pharmaceutical products"; if distribution is its largest line by revenue, the schema's wholesaler
  exclusion may apply. HQ city and the 48,164 headcount (2023) are from English Wikipedia; sphchina.com is Chinese-only
  with no address on the page read. Confidence low.
- Santen's Nara Research and Development Center is pinned at Ikoma (Wikipedia's photo caption places the R&D centre
  in Ikoma, Nara); Santen's own page names the centre without a city.

## Not reached / thin
- Records with HQ only or very few sites: Fosun Pharma (member-companies page is JS-rendered), Dr. Reddy's (no plant
  list on the pages read; sitemap is robots-disallowed), Hanmi, Shanghai Pharmaceuticals, Kyowa Kirin (HQ + Takasaki;
  its new Sanford, NC plant is "under construction", so not pinned), Sino Biopharmaceutical (Beijing + Hong Kong only).
- Takeda: no product brands written (none read on its own pages); Daiichi Sankyo, Chugai, Ono, Shionogi, Kyowa Kirin,
  Otsuka, Fosun, Dr. Reddy's: products left empty for the same reason.
- No street-level geocoding was done (time): every pin is a city centre.

## Counts
- raw.jsonl: 18 records (checker: 0 issues). rejected.tsv: 5 (Yuhan, Hengrui, Sun Pharma, Cipla, Daewoong).
