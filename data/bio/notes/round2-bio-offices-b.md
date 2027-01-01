# bio_offices_b, wave 54 (offices for biotech and pharma firms with few sites)

Every request went through `tools/t.py` (get, post_json/workday, census). Scripts are in `scripts/` (disc.py: home page
plus up to five location/contact/careers pages per target and job-board link discovery; wd.py/wdcity.py: Workday
location facets and per-city posting checks; ats.py: Greenhouse/Ashby/Workday boards; geo.py: city pins; build.py:
writes review.jsonl). No web searches were used.

## Records written (review.jsonl)

- **Johnson & Johnson** (24 offices added; HQ New Brunswick already listed): jnj.com refuses us, so offices come from
  J&J's Workday board (jj.wd5.myworkdayjobs.com, site JJ, 1,465 postings), the lead named in TASK.md. For each city,
  wdcity.py opened postings in that location facet until it found 2 that are not field-based or remote and whose
  description names Johnson & Johnson. Every posting opened (all cities) named the firm, so the 90% rule is met on
  the sample; a full-board check was not done. Left out though they qualified: Santa Clara, Suzhou, Jacksonville,
  Grecia (MedTech-heavy or warehouse roles), to keep to 25 sites with pharma and R&D sites first.
- **AstraZeneca** (24 added; HQ Cambridge UK already listed): same method on astrazeneca.wd3/Careers (1,326
  postings). Boston postings are Alexion's (AstraZeneca Rare Disease; Alexion has no record of its own). Tarzana is a
  Los Angeles neighbourhood (cell-therapy manufacturing postings). Left out: "France - La Defense" (spans
  Courbevoie and Puteaux; no single city), "Sweden - Gärtuna" (5 postings, a Södertälje plant name), German state-level
  facets, and country-only facets ("China" 421).
- **Shimadzu** (24 added): shimadzu.com/links/location.html, the Global Network page, which names each group
  company and its address. Columbia MD, Long Beach and Canby are Census street matches (Canby matched as "1900 4TH
  AVE", the directional SE dropped); Nanuet had no Census street match (city pin from English Wikipedia's geo span). Precision of the other street pins: Shimadzu San Jose address; Shimadzu Manchester postcode; Evotec Princeton city; LEO Pharma Madison city; UCB Smyrna address; UCB Morrisville city; ITM Isotop Princeton address; Apollo The Chicago address; Encoded Th Morrisville city; Manchester (Kratos, M17 1GP) is a
  postcodes.io pin; Milton Keynes' postcode MK12 5RD answered 404 at postcodes.io, so it is a city pin. Russian
  offices were skipped. Tescan (Brno) is listed on Shimadzu's own page as a group company.
- **Bavarian Nordic** (11 added): its own Our Locations pages. Kvistgård pin from English Wikipedia's geo span.
- **LEO Pharma** (12 added, total 15): leo-pharma.com/our-locations. Cork is "LEO Pharma Cork (Wexport Ltd.)" at
  Little Island; pinned to Cork city centre.
- **UCB** (14 added, total 15): ucb.com/ucb-worldwide. Smyrna is a Census street match; Morrisville had no match
  (city pin). Slough is UCB Celltech; the page gives 208 Bath Road as the registered office, so no street address
  was kept.
- **Replimune** (Abingdon, from 24 "Milton Park" postings on its Ashby board), **BridgeBio** (San Francisco, Zug),
  **NewLimit** (South San Francisco: all 13 Greenhouse postings; our HQ says San Francisco, worth a check),
  **Beeline Medicines** (Cambridge MA), **Polpharma** (Gdańsk, Sieradz from its Workday facets), **Evotec**
  (Abingdon, Seattle, Redmond, Princeton from Workday primaryLocation facets; remote status not checked per
  posting).

## For a human to check

- **Evotec**: Toulouse (8 postings), Verona (9) and Alderley Park (7) were left out because those campuses may host
  in vivo pharmacology or safety work (sensitive-site rule); a human should decide whether they can be city pins.
- J&J and AZ boards: their own sites refuse us, so the link from the firm's site to the Workday board is unconfirmed;
  the boards count under the 90% rule on the sampled postings (all named the firm).
- Workday location facets count field-based postings too; each city added had 2 opened postings that were not
  field-based or remote.

- **Jamjoom Pharma** (5 added): contact page: Cairo office, Obour City factory, Algiers liaison office, Makkah and
  Khamis Mushait regional offices. **ITM** (Princeton NJ, US HQ), **Apollo Therapeutics** (Chicago office),
  **Scholar Rock** (Zug: 9 of 27 Lever postings; all 27 name the firm; board not seen linked from scholarrock.com),
  **Encoded Therapeutics** (Morrisville NC "Research Triangle Park Facility"; no Census match, city pin).

`python ../check.py review.jsonl bio`: 0 issues (17 records, 129 offices added).

## Sources and reliability

- Firms' own location/contact pages (Shimadzu, Bavarian Nordic, LEO, UCB, Jamjoom, ITM, Apollo, Encoded): reliable,
  current pages read 2026-12-29.
- Workday boards (J&J, AZ, Polpharma, Evotec, IDEAYA): reliable for cities; J&J and AZ were checked per city (2
  opened postings each, on-site and naming the firm). Polpharma and Evotec used facet counts only.
- Greenhouse/Lever/Ashby APIs: board slugs came from firms' careers pages (BridgeBio, Vera, Beeline, NewLimit,
  Immunovant, Replimune, MBX, Viridian) or from name guesses checked by content (Kymera, Relay, Scholar Rock, Spyre,
  Praxis, Corcept, Amylyx, Erasca, Cellarity, Dispatch, Arsenal: every posting named the firm).
- City pins: known_pins.tsv first, else English Wikipedia (wgCoordinates or the page's geo span). Known_pins'
  Titusville (Florida) and Madison (Alabama) rows were the wrong towns and were not used.

## Blocked / refused this wave

- New refusals recorded by t.py in refused_hosts.txt: bruker.com (bot-check page), biomerieux.com (403 after two pages
  had loaded), tgtherapeutics.com, cgoncology.com, admabiologics.com (403). zhifeishengwu.com: robots.txt gave no
  usable answer. jobs.arsenalbio.com: robots-denied.
- Barred on the never-contact list and not contacted: AstraZeneca, Boehringer Ingelheim, 10x Genomics, Agilent,
  Bio-Rad, Eli Lilly, Haleon, J&J (jnj.com), Mettler Toledo, Revvity, Vertex, Waters, Parexel. J&J and AZ were done
  through their Workday boards only.
- I did not guess Workday tenant names: a 401/403 from a wrong tenant would mark all of myworkdayjobs.com refused.

## Not reached

- Boehringer Ingelheim, Eli Lilly, Vertex, Waters, Agilent, Bio-Rad, Revvity, Mettler Toledo, Haleon, Parexel, 10x
  Genomics: no firm-linked board known (their sites are barred).
- Sites that render locations with JavaScript: Dr. Reddy's, Krka, Innovent, Genmab, Avantor, Orion, Menarini,
  Sysmex, ICON, bioMérieux, Samsung Bioepis (global offices tab). Their annual-report PDFs (t.pdf_text) would be the
  next source; I did not find the PDF URLs in crawlable HTML.
- Careers boards on SuccessFactors (Recordati, Tecan), jobs-aspen.com (Aspen), onlyfy (ITM), samsungcareers.com:
  not read.
- Laurus Labs, SK Biopharmaceuticals, Sino Biopharmaceutical, Sawai, Peptron, D&D Pharmatech, OliX: no location
  list found in the HTML pages read.
- AZ's Hamburg (29 postings) and other German facets were skipped by a filter meant for state-level facets; J&J's
  Latina and Ringaskiddy plants were outside the cities checked (the 25-site cap was reached anyway).

Raw downloads (dl/pages, dl/robots) were deleted after parsing; dl/*.jsonl keep the parsed extracts.
