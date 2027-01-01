# Wave 22: tech_recheck8 (continuing wave 21's tech_recheck7)

## Result
- raw.jsonl: 1 record (Nuvemshop). rejected.tsv: 16 lines, none a firm rejection (unsettled or not reached).
- No web searches used. Started 11:26 UTC; deadline moved to 11:35 UTC, so stopped there.

## Sources and reliability
- Nuvemshop: VEJA (17 Aug 2021) states the R$2.6bn round and the R$16bn / US$3.1bn valuation and founding in 2011; pt.wikipedia infobox gives the five founders and HQ São Paulo; nuvemshop.com.br JSON-LD foundingDate 2011. Reliable news plus own site.
- adevinta.com (allowed): /careers/locations/ names hubs Amsterdam, Barcelona, Berlin, Paris; press room paginates as /press-room/page/N/ (41 pages); 21 Jul 2025 release: sale of its Spanish business to EQT.
- gostudent.org (allowed): JSON-LD has founders, founding year and Vienna address; press list at /de-de/pressemitteilungen/.
- nl.wikipedia Picnic_(supermarkt): founders, HQ, revenue; no headcount.
- tongchengir.com: robots.txt bars us.
- topicus.com: Q3 2026 release page holds only the header in HTML; the body is not served.

## Borderline calls for a human
- Nuvemshop: category enterprise_software (merchant commerce platform). Employees null (VEJA's 'cerca de 900' for end-2021 is a projection). Only the HQ is listed: offices in Buenos Aires and Mexico City were not confirmed from a careers page. Founders taken from pt.wikipedia (VEJA calls Santiago Sosa 'um dos fundadores').

## Not reached
- Adevinta: find the 2023-24 take-private offer release (Aurelius Bidco / Permira-Blackstone) on /press-room/page/2-6/ for the deal value; check that Barcelona still belongs after the EQT sale.
- Alchemy: read alchemy.com/blog/alchemy-series-c and /blog/series-c-1 (listed in sitemap-0.xml).
- GoStudent 2022 valuation (older items in /de-de/pressemitteilungen/), Picnic headcount (picnic.app/nl/over-picnic/), Topicus, Tongcheng (HKEXnews), MoonPay, ConsenSys, wave 17's names.
- Scripts: w/f.py (bulk fetch + grep), w/links.py (link/sitemap extractor).

## Added at 11:31 UTC: Topicus.com
- topicus.com/about-us (undated, read 2026-12-19): HQ Deventer, 'over 10,000 employees', so it passes the 5,000-employee bar. employees set to 10000 from 'over 10,000' (a floor, undated): a human may prefer null. parent set to Constellation Software (joint results releases; Topicus is separately listed on TSXV as TOI and recruits under its own brand). HQ Deventer per the about page, although the legal entity's footer address is Toronto (TD Bank Tower): human check. founded, founders and products left empty (no source read). Only the HQ office is listed.
- Adevinta (still unsettled): the offer releases are on /press-room/page/4/ (permira-and-blackstone-announce-voluntary-offer-...-at-nok-115-per-share/, launch-of-voluntary-offer-...-nok-115-per-share/): read one for the total offer value next round.
- Alchemy: blog/alchemy-series-c (28 Oct 2021) says $250M Series C led by a16z but its text gives no valuation; the linked release would.
