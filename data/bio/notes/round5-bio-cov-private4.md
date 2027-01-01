# NOTES: bio_cov_private4, wave 57

## Output (updated as I go)
- raw.jsonl: 6 records: Aspen Neuroscience, Terremoto Biosciences, Hovione, Opella, Alloy Therapeutics, ElevateBio.
  `python ../check_raw_bio.py raw.jsonl`: 0 issues.
- rejected.tsv: 64 candidates checked and left out (plus the header line).
- No web searches used.

## Sources and reliability
- Leads from the wave 56 "Not reached" list: Tune Therapeutics, Noema Pharma, GRIN Therapeutics and eGenesis all rejected:
  their own releases (WordPress REST post search on tunetx.com, noemapharma.com, grintherapeutics.com; eGenesis's Series D
  release) give round sizes only, never a company total of USD 200m+. I did not add rounds up.
- FinSMEs WordPress REST (titles and excerpts only, after 2024-01-01): 13 round queries (therapeutics, biotech, biopharma,
  pharmaceutical, pharma, oncology, gene therapy, antibody, medicines, Series C, Series B, radiopharmaceutical, obesity)
  plus 8 "stated total" queries. About 100 biotech candidates of USD 100m+ were not held; I probed ~60 firms' own sites
  (WordPress post search for "total"/"financing" where the site is WordPress). Most $100-190M rounds carry no stated
  company total, so they are in rejected.tsv.
- Aspen Neuroscience: its own Series C release (20 Nov 2025) says the round "brings Aspen's total capital raised to date
  to over $340 million, including an $8 million grant from California Institute for Regenerative Medicine". That is a
  floor, so funding_usd_bn is null and the wording is in funding_note (as wave 55 did for TORL). HQ, manufacturing site and
  an additional office come from its contact page; the two La Jolla addresses are US Census street matches; 10835 Road to
  the Cure did not match, so it has a San Diego city pin.
- Terremoto Biosciences: its Series B release (31 Oct 2023) says the round "brings the total capital raised by the company
  to $250 million"; a $108M Series C followed (2 Jun 2026, no updated total). Founders Peter Thompson, Matt Jacobson and
  Jack Taunton are named as co-founders in its launch release (25 May 2022). HQ 230 East Grand Avenue, South San
  Francisco is on its contact page; US Census street match.
- Hovione: Sustainability Report FY25 (covers April 2024 to March 2025) gives "Total workforce 2619" in the workforce-by-
  category table. HQ: GLEIF record for HOVIONE FARMACIÊNCIA S.A. (LEI 2138004IJP5F97ODIH29, active, issued): Quinta São
  Pedro - Sete Casas, 2674-506 Loures. Founders and 1959 founding from English Wikipedia ("founded in Portugal in 1959 by
  Ivan Villax with his wife, Diane Villax, and two other Hungarian refugees: Nicholas de Horthy and Andrew Onody").
  Sites from its Company Profile (Dec 2025): Loures, Lumiar (Lisbon, R&D), Seixal, Cork, plus regional offices (Baar,
  Beijing, Shanghai, Hong Kong, Osaka, Mumbai). New Jersey (no town in my sources) and Macau (no Wikipedia coordinates
  returned) were left out. All pins are city pins (Portugal has no allowed geocoder).
- Opella: Sustainability Report 2025 states "Opella is headquartered in Paris, France", names CD&R as majority
  shareholder, and its regional table gives 10,568 total employees in 2025 (AMEA 3,090 + EULA 6,406 + NAM 1,072). The July
  2026 fact sheet gives "~11k employees" and 13 manufacturing sites. Manufacturing towns come from its locations page
  (Chattanooga, Ocoyoacac (the page spells it "Ocoayacac"), Suzano, Narita, Ho Chi Minh City, Virginia (Queensland),
  Megrine). Megrine got no Wikipedia coordinates and was left out; the six European plants are not named on that page.
  Products are empty: the fact sheet shows brands only as images.

- Alloy Therapeutics: its own Series E release (15 Apr 2026) says "This latest round of financing values Alloy at $1
  billion", "Since its founding in 2017" and names Errik Anderson as "Founder and CEO" (no other founder is named or
  implied). HQ and labs come from older boilerplate on its own posts (2021-22): "headquartered in Boston, MA with labs in
  Cambridge, UK; Basel, CH; San Francisco, CA; and Athens, GA". Its contact page has no address. Athens, GA was left out:
  Alloy's platform is transgenic mice, and that lab's type (possibly an animal facility) was not checked. All city pins.
  Category techbio (discovery platforms and services; the firm is not in known_ai.tsv).
- ElevateBio: its "Our journey" page says the May 2023 $401M Series D brought "total capital raised to ~$1.3 billion"
  (funding_usd_bn 1.3, "about" in the note) and that it was founded in 2017. A Sep 2026 release calls it "a
  technology-driven advanced therapy CDMO and gene editing services partner" with "sites in Waltham, Massachusetts and
  Pittsburgh, Pennsylvania", so category cdmo_cro. The contact page lists "ElevateBio 225 Wyman Street Waltham MA 02451"
  (used as HQ) and "BaseCamp 200 Smith St Waltham" (manufacturing); both US Census street matches. Pittsburgh is a city
  pin. Founders left empty (not named on the pages read).
- FinSMEs valuation sweep (8 queries) found Alloy Therapeutics; Forus, Anew Labs and Pathos AI are already in known_ai.tsv.

## Borderline calls (for a human)
- Aspen Neuroscience: its homepage links an investor-relations host (ir.aspenneuroscience.com), which answered HTTP 403;
  t.py then marked the whole domain refused (no further contact). All Aspen facts were read before that refusal. The IR host
  may mean a listing is planned or done; its latest release I read (Nov 2025) calls it private. If it is now listed, it
  needs the market-cap bar instead.
- Opella: consumer health (OTC medicines plus vitamins and supplements); categorised generics_specialty with tag
  consumer_health, like Haleon/Kenvue. Sanofi's remaining stake is not stated in my sources, so it is not mentioned.
- D3 Bio (rejected): launched with a US$200M investment (2020) and raised a $108M Series B (Dec 2025), so it likely meets
  the bar, but its site states no headquarters (it lists Wuxi and Shanghai offices). Left out for a human.
- Medochemie (rejected): 2,000 employees on an undated homepage key-figure block.
- ElevateBio: HQ taken from the contact page's company address (225 Wyman Street) plus the Waltham datelines; no page
  says "headquarters" in words.
- Alloy Therapeutics: the Boston HQ statement is from 2021-22 posts; the current HQ may have moved.
- National Resilience (rejected): HQ Blue Ash, Ohio is on its site, but only a debt facility (up to $825M) was found; its
  equity rounds (2020-21) and headcount were not read from an allowed source.

## Blocked this wave
- aspenneuroscience.com (403 from its IR host; whole domain refused), avencell.com (HTTP 202), ems.com.br (bot-check page).
- Robots deny: angitia.com, minghuipharma.com, syneronbio.com, kinasetx.com, trivenibio.com, crayrx.com, stipplebio.com,
  pharmascience.com, neurosterix.com's /wp-json/.

## Not reached
- About 40 of the FinSMEs $100-190M candidates were not probed (for example Callio, Obsidian, ARTBIO, Pheon,
  Axonis, Navigator Medicines, Slate Medicines, Create Medicines, Atavistik, Pelage, Glycomine, Expedition, Claris,
  Coultreon, Epana, BrainChild, Ritzey, Caldera, Tortugas, Seawolf, Delix, Addition, OTR, Ambrosia, Nilo, Judo Bio,
  Pathalys, Oricell). Most of these need a later round with a stated total to qualify.
- Aktis Oncology: may now be listed; not checked against the market-cap bar.
- Listed leads from wave 56 (Anthem Biosciences, Vazyme, Dian Diagnostics, Adicon, KingMed) were not reached; they need the
  companiesmarketcap chart-data check and are outside this private slice.
- Hovione's New Jersey (East Windsor) and Macau plants, Opella's six European plants and Megrine, and products for Opella
  were not added.
