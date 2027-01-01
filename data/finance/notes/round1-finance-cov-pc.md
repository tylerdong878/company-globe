# finance_cov_pc, wave 63: private equity, private credit, infrastructure, largest VCs

Output: `raw.jsonl` (33 records, check_raw_finance.py: 0 issues), `rejected.tsv` (63 candidates). Stopped at about 20:23 UTC when the coordinator asked us to wrap up.

## Method and sources
- Firms' own sites through tools/t.py: a crawl of the homepage plus about, office, contact and history links (scripts/crawl.py). Raw downloads were deleted after parsing.
- AUM: only dated figures from the firm's own pages (homepage key figures, about pages, one GA press release). Every figure carries its date in `aum_note`. No SEC data. EUR figures (Tikehau, Antin) are converted at the ECB reference rate for the figure's date (ecb.europa.eu eurofxref-hist.xml: 1.1355 on 30 Sep 2026, 1.175 on 31 Dec 2025).
- HQ: a page calling the office HQ or head office (Blackstone, Apollo, Blue Owl, TPG, Partners Group, Sixth Street, ICG, Hamilton Lane, Adams Street, Stonepeak, Cerberus, Starwood, Crescent, New Mountain, Monroe, Pantheon, BAM's "headquartered in New York"). Otherwise the GLEIF headquartersAddress field (KKR, H&F, Thoma Bravo, Advent, Bain, Ardian, GA, a16z, Tikehau, Antin, HarbourVest, OHA, General Catalyst, EQT at city level). LGP and Veritas each say they have a single office.
- Founders and founding years: firms' own history pages where they give them. Otherwise English Wikipedia infobox founders (Blackstone, Apollo, Blue Owl, Partners Group, Thoma Bravo, Bain, Sixth Street, a16z, EQT). Wikipedia was fetched sequentially at a pace of more than 3 s per request, with no 429s.
- Coordinates: US Census geocoder for US street addresses, postcodes.io for UK postcodes, IGN Géoplateforme for Paris, geo.admin.ch for Baar. All other offices are city pins from ../known_pins.tsv. Census missed 30 Hudson Yards (KKR) and One Vanderbilt (OHA), so those HQs are city pins with the address kept.
- Market caps from companiesmarketcap.com (Dec 2026): Apollo USD 66.25bn, BAM USD 80.86bn, Partners Group USD 17.48bn, 3i USD 33.91bn. Slug guesses for KKR all returned 404.

## Borderline calls for a human
- KKR: no firm-wide AUM total on its site (segments only: PE USD 256B, credit USD 300B, infrastructure USD 121B, real estate USD 84B at 30 Sep 2026). We did not add them up, so aum is null; notability rests on the NYSE listing (no market-cap page found).
- Apollo and KKR: by GAAP revenue their insurance arms (Athene, Global Atlantic) may be larger than asset management. The TASK and SCHEMA name both firms as private_capital, so I kept them there.
- TPG says it is headquartered in both San Francisco and Fort Worth. I used San Francisco as hq_city, with Fort Worth as an office.
- Partners Group: AUM USD 186bn is shown with no date, so aum is null; notability rests on its SIX listing and the USD 17.48bn market cap. Its offices page labels the HQ "Zug (HQ)" but the address is Unternehmer-Park 3, Baar, so hq_city is Baar.
- Monroe Capital: parent set to Wendel ("an affiliate of the Wendel Group" on its about page). OHA: parent T. Rowe Price (stated on its site). Pantheon (possibly AMG) and Crescent (possibly Sun Life): no parent stated on the pages fetched, so parent is null.
- Golub: "capital under management" is gross and includes leverage. It is held anyway (HQ unclear).
- Cerberus' AUM is dated 31 Mar 2024, the latest it states. Its locations page describes "affiliate and advisory offices", so confidence is medium and only main cities are listed.
- Thoma Bravo (175+), Sixth Street (140+), Vista and a16z (100+) and BAM (over 1tn) state AUM as floors. Each value is the stated figure, and the note keeps the wording.
- Held (in rejected.tsv): CVC (HQ not stated; GLEIF says St Helier), Vista (Austin vs Oakland), Silver Lake (no HQ source), HPS (BlackRock parent not named on its site), Golub (NY vs Chicago), PAG and Pemberton (HQ unclear), CapitaLand Investment (scope).

## Blocked or refused (domain marked in refused_hosts.txt)
carlyle.com 403, warburgpincus.com 403, bridgepointgroup.com 403, stepstonegroup.com bot check, kayneanderson.com 403, astorg.com 429, hines.com 403, gawcapital.com 403. robots.txt bars us on aresmgmt.com and accel.com. clearlake.com is on the barred list, so it was not contacted. thrivecap.com returned an almost empty homepage, which we did not use.

## Not reached
- Batch ready but unwritten (facts found): 3i Group (head office 1 Knightsbridge, London; market cap USD 33.91bn Dec 2026; 223 employees), Investcorp (GLEIF HQ Manama; AUM over USD 65bn at 30 Sep 2026), IFM Investors (Melbourne; USD 208.3bn invested for clients at 30 Sep 2026, infrastructure equity USD 99.9bn), ESR Group (GLEIF HQ Two Exchange Square, Hong Kong; total AUM USD 60.9bn at 30 Jun 2026), Hayfin (65 Davies Street, London; about EUR 41bn at 30 Sep 2026; founded 2009).
- Need a dated AUM or HQ source: Oaktree, CD&R, Hg, Apax, BC Partners, Eurazeo, Permira, Cinven, Platinum Equity, I Squared, H.I.G., Genstar, American Securities, Summit, Lightspeed, Bessemer, Patria, Fortress, Benefit Street, Pemberton, PAG.
- Not tried: Clayton-style US mid-caps (KPS, Stone Point, Kohlberg is below the bar), Asian firms (Hillhouse, Primavera, CITIC Capital, Hony, Boyu), NEA, Greylock, Khosla, IVP (crawled, no AUM found), Vinci Compass, Onex (site gave no text), LGT Capital Partners, Capital Dynamics, Investindustrial, Nordic Capital (no AUM in pages fetched).
