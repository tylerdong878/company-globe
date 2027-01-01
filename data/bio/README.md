# Biotech and pharma dataset

**460 companies · 2,606 offices · 1,092 cities · 78 countries and territories** (12 research rounds, 2026-12-28 to 2027-01-01)

Drug makers and the companies that develop, make, test and measure medicines. `SCHEMA.md` has the inclusion rule. In
short, a company must be in one of six categories and be notable, meaning any of these:
- listed, with a market capitalisation of $2bn or more at some date in 2025 or 2026
- private, with $200m or more raised in total and a round since 2022, or valued at $1bn or more since 2021
- 2,000+ staff

Medical-device makers, hospitals and care providers, pharmacies, wholesalers and distributors, insurers, digital
health, cannabis, supplements and cosmetics are out, as are Russian and Belarusian companies. Animal health is in
(tagged `animal_health`). AI-native drug-discovery
companies already in the AI dataset (Isomorphic Labs, Xaira, Insilico Medicine, Recursion and others) stay there.

**Sensitive sites.** Animal-research, animal-breeding and primate facilities, toxicology and preclinical-safety sites
and BSL-3/4 laboratories are never pinned. Charles River Laboratories, whose main business is research models and
preclinical services, keeps its HQ city only. Bavarian Nordic (smallpox and mpox vaccines for governments) is HQ-only
on purpose, with no careers counts by city. Serum Institute of India (which also makes antisera from animals), the
animal-health makers Ceva and Vetoquinol, and the preclinical CROs Medicilon and Joinn keep their HQ city only. LFB's
rabbit facility in Charlton, Massachusetts was removed. Makers of abortion medication would get their HQ city only, and only where their own site states it.

## Coverage

| Category | Companies |
|---|---|
| `biotech`: drug developers, from clinical-stage startups to large commercial biotechs | 197 |
| `generics_specialty`: generic, biosimilar, specialty and consumer-health drug makers | 107 |
| `tools_dx`: life-science tools, lab instruments, sequencing and diagnostics | 60 |
| `cdmo_cro`: contract development, manufacturing and research | 58 |
| `big_pharma`: the largest research-based drug groups | 17 |
| `techbio`: platform drug discovery and synthetic biology | 6 |

Headquarters: United States 193, China 49, India 36, Japan 29, Switzerland 15, France 14, Germany 14, South Korea 13,
Denmark 9, United Kingdom 9, others 64. 352 are listed. All 445 have a website, 339 a founding year, 194 founders, 154
products and 194 a headcount. 281 offices (131 of them HQs) are pinned at a street address through official geocoders (US Census, Japan
GSI, geo.admin.ch and others); the rest are city centres (`precision: "city"`), with the street address kept where a
source gave one. 147 companies have only their headquarters. `careers.json` has careers links for 293 companies, 161
of them with a count of open roles.

## Round 1 (2026-12-28)

Wave 53 ran 13 coverage agents in about 40 minutes, each on one slice: big pharma in the US and Europe
(`raw/b1_bio_pharma_west.jsonl`, 15) and in Asia (`b1_bio_pharma_east`, 17); US-listed biotechs at $10bn+
(`b1_bio_us_large`, 20) and at $2-10bn (`b1_bio_us_mid`, 49); US private biotechs (`b1_bio_us_private`, 19); European,
UK, Israeli and Australian listed firms (`b1_bio_europe`, 31); private firms outside the US (`b1_bio_europe_private`,
11); China and Hong Kong (`b1_bio_china`, 10); Japan and Korea (`b1_bio_japan_korea`, 17); India and the rest of the
world (`b1_bio_india_row`, 18); CDMOs and CROs (`b1_bio_cdmo_cro`, 25); tools and diagnostics (`b1_bio_tools_dx`, 29);
and techbio (`b1_bio_techbio`, 4). Notes are in `notes/round1-*.md` and rejections, with reasons, in `rejected/b1_*.tsv`
(326 in all). Legend Biotech came from two slices and was merged.

- **Notability:** market caps from companiesmarketcap.com (December 2026); valuations and funding totals from the
  firms' own announcements and FinSMEs; headcounts from the firms' own pages, non-SEC annual reports and Wikipedia
  infoboxes that cite a dated source. Headcounts that come only from 10-K or 20-F filings stay null, as do floors
  ("over 10,000").
- **Sites that refused us:** about 30 firms' own sites answered 403, 429 or a bot check (Pfizer, Lilly, J&J,
  AstraZeneca, Novartis, Bayer, BMS, Boehringer Ingelheim, Vertex, Regeneron, Lonza, Danaher, Agilent and others).
  Their records rest on Wikipedia and the market-cap figure, with the HQ only and confidence "medium". Firms whose
  robots.txt bars us are out: Grifols, WuXi Biologics, Catalent, BGI Genomics, Akeso, Alkem, Gland Pharma and others.
- **Merge-time calls:** Shanghai Pharmaceuticals (mostly drug distribution) and Rohto (mostly skin care) were left
  out under the largest-segment rule. Torrent's Indrad and Sikkim plants were dropped because they had been pinned at
  towns 25-35 km away.

## Round 2 (2026-12-29)

Wave 54 ran 10 bio agents. Four coverage slices added 52 companies: US firms and animal health
(`raw/b2_bio_cov_us.jsonl`, 12: Viatris, Zoetis, Elanco, IDEXX, Revolution Medicines and others), Europe
(`b2_bio_cov_europe`, 14: Merz, Medac, LFB, Alvotech, Idorsia, Ceva, Vetoquinol and others), Asia and the rest of the
world (`b2_bio_cov_asia`, 10: Henlius, DualityBio, Natco, PeptiDream, Serum Institute of India and others) and services,
tools and diagnostics (`b2_bio_cov_services`, 16: Werfen, Novotech, Piramal Pharma, Azenta, Oxford Nanopore and others).
Two offices agents added offices from the firms' own location pages (523 offices in all
were added this round), two careers agents read the firms' job
boards (144 careers lines), and a figures agent and a profiles agent filled headcounts, founding years, founders and
product brands (`review/b2-*.jsonl`). Notes are in `notes/round2-*.md`; rejections, with reasons, in
`rejected/b2_*.tsv`.

- **Merge-time calls:** founder lists that ended "and others" were dropped (16 firms), since a list must not leave out
  known founders. Samsung Biologics' "products" (named service platforms) were dropped. Roche's uncited and Vetter's
  full-time-equivalent headcounts were dropped. Vaxcyte's Visp postings (at Lonza, its manufacturing partner) are not
  a Vaxcyte office. ICON's job count was held as a possible display cap.

## Round 3 (2026-12-29)

Wave 55 ran 10 bio agents; the last ones stopped early at 10:30 UTC when usage ran short. The two listed-company
slices walked companiesmarketcap's biotech, pharmaceutical and healthcare rankings page by page instead of working
from memory: the US and Canada (`raw/b3_bio_cov_us2.jsonl`, 24: Xenon, Biohaven, Intellia, BioCryst, Novavax, Vir
and others) and the rest of the world (`b3_bio_cov_world2`, 14: PharmaEssentia, ALK-Abelló, uniQure, Perrigo,
PolyPeptide, PharmaMar and others). Services (`b3_bio_cov_services2`, 9: Asymchem, Tigermed, Joinn, Sonic
Healthcare, Twist, Maravai and others) and private groups (`b3_bio_cov_private2`, 4: Zambon, Cadila, Théa, TORL)
added the rest. Two offices agents read annual-report PDFs (Novo Nordisk, Recordati, Servier, Lundbeck, Zydus), two
careers agents added 81 lines, and the figures agent read Hong Kong and cninfo annual reports for 18 headcounts.

- **Merge-time calls:** Regencell (traditional Chinese medicine, no approved product, a market-cap spike) was left
  out; Virbac's board cities were not added (animal-health site types unchecked); QuidelOrtho's 14-posting board was
  held as partial; Genentech's approximate US-only headcount and Novavax's and NeoGenomics' uncited Wikipedia
  headcounts were dropped; Alfasigma keeps no founding year or founder (a 2015 merger).

## Round 4 (2026-12-29 to 12-30)

Wave 56 ran 8 bio agents. The machine slept for about two hours mid-run, so every agent woke past its deadline and
stopped early with what it had. Coverage added 6 companies: Kiniksa and Sionna (`raw/b4_bio_cov_us3.jsonl`), Snibe,
China Resources Sanjiu and Vimian (`b4_bio_cov_world3`) and Delpharm (`b4_bio_cov_private3`). Two offices agents added
48 offices (DiaSorin's plants and branches, Dr. Reddy's sites, Jubilant Pharmova's plants, BML's regional labs and
others), a careers agent added 39 lines, and the figures and profiles agents added Vetter's headcount and Bausch
Health's brands (`review/b4-*.jsonl`).

- **Merge-time calls:** Fareva was left out (its stated HQ is a Luxembourg registered office, and cosmetics may be its
  largest line); Delpharm's undated headcount and uniQure's headcount (10-K wording) were dropped; Bora's Rockville
  postings were not added as an office until the site's type is checked; Jubilant's Bengaluru discovery centre (it has
  a vivarium) was not added.

## Round 5 (2026-12-30)

Wave 57 ran 10 bio agents, most continuing wave 56's unfinished lists. Coverage added 48 companies: US listed firms
(`raw/b5_bio_cov_us4.jsonl`, 15: Structure, Syndax, Supernus, Nektar, Geron, Ionis, Dyne, Adaptive and others), Chinese,
Indian and Egyptian drug makers that pass on a dated 2,000+ headcount from their HKEX or Indian annual reports
(`b5_bio_cov_world4`, 13: Livzon, Simcere, Luye, Hepalink, Sunshine Lake, Indoco, FDC, EIPICO and others), listed CDMOs,
CROs and labs (`b5_bio_cov_services3`, 14: CMIC, WuXi XDC, GenScript, Synlab, Adicon, Dian, Akums and others) and private
firms (`b5_bio_cov_private4`, 6: Hovione, Opella, ElevateBio, Alloy and others). Two offices agents added 102 offices
from annual reports and location pages (STADA, Ipca, ICON, Orion, Krka, Fosun and others), the figures agent read 22
dated headcounts and founding years, the profiles agent 19 founder and brand lists, and the careers agent 7 lines.

- **Merge-time calls:** China Medical System, Grand Pharma and China TCM were held (their stated HQ is a Hong Kong
  office suite, the listing's "principal place of business"); Zydus's and Lupin's headcounts (conflicting or undated),
  Alfasigma's and Pharvaris' founding years and Cadila's one-name founder list were dropped; Maravai's business units,
  and Sandoz's and Dr. Reddy's recent launches, were not written as products; Ultragenyx's and Vimian's job counts were
  held as possibly partial; STADA's Preston and Turda and Ipca's Hingni plant (pinned 25 km away) were dropped.

## Round 6 (2026-12-30)

Wave 58 was cut short after about ten minutes when usage ran out. It added Maze, BillionToOne and Immunome
(`raw/b6_bio_cov_us5.jsonl`), Euroapi (`b6_bio_cov_services4`) and Grand Pharmaceutical, now with its Wuhan HQ
(`b6_bio_cov_world5`); 21 offices (Precision for Medicine, Hepalink, Livzon, EPS); and 22 careers lines for the
firms wave 57 added. Left out at merge: Liquidia (HQ only from a lapsed GLEIF record), and PiSA and Getz (they
pass only on undated headcount floors).

## Round 7 (2026-12-31)

Wave 59 ran for about fifteen minutes. It added Orifarm and Laboratorios Normon (`raw/b7_bio_cov_private6.jsonl`);
Sansure Biotech, PharmaBlock and Chemexpress, each with a headcount from its 2025 annual report
(`b7_bio_cov_services5`); and Biotest (`b7_bio_cov_world6`). It also added 31 offices for Opella, Menarini, Grand
Pharmaceutical and Alivus (`review/b7-bio-offices-j.jsonl`), and headcounts for Insud, Square, Fagron, Lakefront and
China Resources Sanjiu (`b7-bio-figures5`). Left out at merge: Snibe's undated headcount, and Biotest's 2,698, which
counts full-time equivalents rather than people.

## Round 8 (2026-12-31)

Wave 60 ran for about ten minutes. It added Renata (`raw/b8_bio_cov_world7.jsonl`); Taiho Pharmaceutical and Otsuka
Pharmaceutical Factory (`b8_bio_cov_private7`); and Zhejiang Orient Gene, Kindstar Globalgene, Apeloa and Zhejiang
Jiuzhou (`b8_bio_cov_services6`). It also added 18 offices for Aspen, Consun, EPS and Sunshine Lake
(`review/b8-bio-offices-k.jsonl`) plus Orifarm's Leverkusen office; headcounts for Aspen, Mankind (the listed company
alone) and Luye; and 11 careers lines for the firms added in waves 58 and 59. Left out at merge: Pharma Mar (its only
source for an HQ is Wikipedia, and its own site refused us) and PharmaEssentia's headcount (it is unclear what the figure covers).

## Round 9 (2026-12-31)

Wave 61 added Cosmo Pharmaceuticals, Boiron and Viyash Scientific (`raw/b9_bio_cov_world8.jsonl`); Novogene, Beijing
Wantai and SMO ClinPlus (`b9_bio_cov_services7`); and HIPRA (`b9_bio_cov_private8`, an animal-health vaccine maker,
HQ city only). It also added headcounts for Oxford Nanopore, Zentiva, Eppendorf, Samsung Bioepis and Piramal Pharma
(`review/b9-bio-figures7.jsonl`). Left out at merge: AusperBio (its HQ comes only from a news site's "based in" line)
and Shin Nippon Biomedical Laboratories (its 3,001 staff include equity-method affiliates; the company alone has 1,436).

## Gaps

- **Missing companies:** Merck KGaA (its site is on our never-contact list); Hengrui, Sun Pharma, Cipla, BeOne
  (BeiGene), Alteogen and Neuren (their sites refused us); Dermapharm and Esteve (robots.txt
  bars us); Kalbe, HanAll, Beximco and Dechra (held for a human).
- **Offices:** most large firms list their sites only in script-rendered maps or PDFs.
- **Brand lists** for about 20 big-pharma and generics groups (GSK, Takeda, Roche, Sanofi, Teva and others) whose
  product pages do not mark brands; founders of Japanese firms with no English Wikipedia page.

## Open questions

- **Scope calls:** Galderma (injectable aesthetics, partly fillers, is its largest line), Haleon (consumer health),
  Kobayashi (household products as well as over-the-counter medicines), Quest and Labcorp (diagnostic labs, in
  `tools_dx`), Exact Sciences (now part of Abbott: kept as a division), Phibro (feed additives as well as animal
  drugs).
- **Round 2 HQ calls:** Verdiva Bio at London (from its press-release datelines), Alvotech at Reykjavík, Revolution
  Medicines at a city pin from a lapsed GLEIF record, Insud Pharma at its HQ city only.
- **Round 3 scope calls:** clinical-lab chains (Sonic Healthcare, Dr Lal PathLabs, H.U. Group, BML) are in `tools_dx`
  beside Quest and Labcorp; Harrow (ophthalmics, with a compounding pharmacy) is in; Precision for Medicine and Exact
  Sciences may now be parts of McKesson and Abbott; Lakefront's HQ (Mechelen) against its US-only job board.
- **HQ calls:** Zai Lab at Shanghai (it names Cambridge MA too), Bristol Myers Squibb at Lawrenceville, argenx at Ghent,
  Kedrion at its footer address, Recipharm at Baar, Curia at Albany, Porton at Chongqing, Immunovant at Durham NC (its
  own site's first address).

## Round 10 (2026-12-31, wave 63)

Three agents (worldwide, services, private) wrote 16 records (the dataset grew by 15 after merging): Guerbet, Faes Farma, The Searle Company, DHG Pharma; seven Chinese API makers and CROs from their 2025 annual reports (Sinopep, Zhejiang Tianyu, Ningbo Menovo, Zhejiang Hisoar, Hubei Hongyuan, Guobang, R&G PharmaStudies) and Resilience; Apollo Therapeutics, Rakuten Medical, Arbor Biotechnologies and Nobel İlaç. Strides Pharma Science was held back (only an approximate headcount). The companiesmarketcap pharma and biotech walk outside the US, Canada and Russia is now finished.

## Round 11 (2026-12-31, wave 64)

First offices wave under the new caps and second-site rule: Merck & Co. +37 (from MSD's worldwide locations page, now at the 50-office cap), Sanofi +14 (its France and Germany site lists), GSK +5 including two labelled second sites in Cambridge, MA (Binney Street, Tech Square, Cambridge Park Drive). Offices found only on Wikipedia for Novartis, Bayer and AstraZeneca were left out because their own sites bar us; Marcy-l'Étoile (vaccine production) was left out.

## Round 12 (2027-01-01, wave 66)

Second offices wave for the largest drug makers, all from their own pages: IQVIA +26 (now at its 50 cap), Eurofins +49, AbbVie +19, Novo Nordisk +30, Takeda +12 (with labelled second sites in Osaka and Cambridge, MA), GSK +20 (now at its 50 cap) and Sanofi +13. Left out as sensitive: Eurofins BioPharma and Agroscience sites, Novo's Måløv preclinical site, Takeda's Singen dengue-vaccine plant and its Shonan research park, and two Sanofi plants in Italy, one of which makes vaccines.
