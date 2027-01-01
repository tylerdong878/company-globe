# semi_cov: semiconductor coverage, wave 8 (round 4) notes

Pages read 2026-12-14. No web searches used (0 of 2). All new records are in `raw.jsonl` (`check_raw_semi.py`: 0 issues);
candidates checked and left out are in `rejected.tsv`. No `review.jsonl` (no corrections to held firms found).

## What's in raw.jsonl
- **Japan, private units and listed firms not reached before (6):** Gigaphoton (Komatsu), Asahi Kasei Microdevices (AKM),
  ABLIC (MinebeaMitsumi), MIRISE Technologies (DENSO 51% / Toyota 49%), Mimasu Semiconductor Industry, Samco.
- **Europe (7):** Acconeer, Beneq, Dynex Semiconductor (Zhuzhou CRRC Times Electric), Smart Photonics, EFFECT Photonics,
  Ferroelectric Memory Company (FMC), Paragraf.
- **Israel (2):** proteanTecs, Chain Reaction.
- **Singapore / Southeast Asia (6):** Micro-Mechanics, Oppstar, JF Technology, KESM Industries, Silicon Craft Technology
  (Thailand); Ambiq Micro is dual-listed on SGX but headquartered in Austin.
- **China / Hong Kong-listed (3):** Lightelligence (HKEX 1879), SiEngine Technology, SJ Semiconductor.
- **Private startups elsewhere (US/Canada) and Ambiq:** Retym, Axiado, nEye, Velaura AI (formerly Auradine), Ethernovia,
  ChipAgents, Stathera, DreamBig Semiconductor, Halo Industries, Reed Semiconductor, Cognichip, Celero Communications,
  QuantumDiamonds (Munich), Ambiq Micro.
- Notability: listed in a semiconductor business (criterion 1) for Samco, Acconeer, Silicon Craft, Oppstar, JF Technology,
  KESM, Micro-Mechanics, Lightelligence, Ambiq; stated headcount (criterion 2) for Gigaphoton 1,426, ABLIC 968, MIRISE 549,
  Mimasu 1,165, Lightelligence 257 (and Beneq "170+", Smart Photonics "over 190", Oppstar "over 200", Acconeer "over 50",
  which pass the 50 bar but are not exact so `employees` is null); funding (criterion 3) for the startups; named units of
  non-semiconductor groups (criterion 4) for Gigaphoton, AKM, MIRISE, Dynex.

## Sources and reliability
- **Firms' own sites** (robots obeyed via `tools/t.py`; crawler `scripts/site.py` reads the homepage plus up to five
  about/company/contact pages and keeps only short snippets): company outlines gave HQ addresses, founding dates and dated
  headcounts for the Japanese units (Gigaphoton, ABLIC and MIRISE give "as of March 31, 2026"). Reliable.
- **Wikipedia /wiki/ pages** (`scripts/wk.py`): Lightelligence (HKEX listing, founders, 257 employees 2025), Ambiq
  (NYSE, founders), Dynex (parent), SSMC. Most of the ~90 titles tried were 404 (list in `dl/wiki.json`).
- **FinSMEs WordPress REST** (`/wp-json/wp/v2/posts?search=`, 10 s crawl delay; excerpts only, article pages never opened):
  funding for every startup. Records cite the REST query URL. Totals are used only where the excerpt or the firm states
  one (Retym USD 180m, nEye USD 152m on its own site, Paragraf USD 150m on its own site, Celero USD 140m).
- **US Census geocoder**: street-and-number matches for Retym (Cupertino), Axiado, Velaura (Santa Clara), Ambiq (Austin),
  Lightelligence San Jose, Beneq Boulder, Gigaphoton Beaverton (`precision: "address"`). Every other pin is a city centre
  from the repo's city pins or the city's English Wikipedia page (`dl/cities_extra.json`).

## Borderline calls for a human
- **FinSMEs-only startups (low confidence, no website):** Ethernovia, SiEngine Technology, ChipAgents, Stathera, DreamBig,
  Halo Industries, SJ Semiconductor, Reed Semiconductor, Cognichip, Celero Communications, Chain Reaction, QuantumDiamonds.
  HQ city and description copy the FinSMEs excerpt. Categories are my reading of that one line (Halo and QuantumDiamonds
  `equipment`, SJ Semiconductor `foundry_osat`, ChipAgents and Cognichip `eda_ip`). Chain Reaction's round (Feb 2023) is
  the only one and sits at the 2023 cut-off.
- **ChipAgents is also in the AI dataset** (`known_ai.tsv`); written here as `eda_ip` under the same name.
- **MIRISE Technologies** is an R&D company owned by DENSO and Toyota; set to `idm`, confidence medium. It may count as a
  firm with no outside customers.
- **Velaura AI**: its site says "Auradine becomes Velaura AI"; the funding note lists Auradine's rounds (no stated total).
- **Micro-Mechanics**: its own text says "process-critical applications" without naming semiconductors; `equipment`,
  low confidence. Its five factories (Singapore, Malaysia, China, Philippines, US) are not pinned (no cities given).
- **KESM Industries** HQ is its registered office in Petaling Jaya; its plants are in the Penang Free Industrial Zone
  (pinned at Bayan Lepas) and Tianjin.
- **AKM founded 1983** is the year Asahi Kasei set up Asahi Microsystems and "started IC business" (own history page).
  The Nobeoka fab is not pinned (only the Fuji fab and the Miyazaki design centre).
- **Mimasu**: 1,165 employees from its Japanese company outline (no as-of date on the page); listing not in fetched text.
- **Samco** listing: its history page says the listing moved to the TSE Second Section in July 2013; current market segment
  not stated.
- **Dynex**: Wikipedia says Zhuzhou CSR Times Electric bought 75% in 2008; parent set to Zhuzhou CRRC Times Electric.
- **EFFECT Photonics**: FinSMEs gives Maynard, MA as its base in 2025; its own site says HQ Eindhoven. HQ Eindhoven, Maynard
  added as an office.
- **SSMC** (NXP/TSMC fab JV, Pasir Ris) rejected for lack of a stated headcount; could be added as a site under NXP/TSMC.

## Blocked / failed
- Robots.txt with no answer (stayed away): sedi.co.jp, greenwaves-technologies.com, akeana.com. Disallowed: quadric.io,
  panmnesia.com. sondrel.com redirects to aionsilicon.com (403). pliops.com and dustphotonics.com returned HTTP 202 with no
  content. Script-rendered or empty: ramxeed.com company page, npc.co.jp company pages, kns.com contact page.

## Not reached
- India beyond CDIL (L&T Semiconductor, CG Semi, MosChip, SPEL: no allowed source found or tried), Vietnam and the
  Philippines (Cirtek rejected), Frencken and MPI/Carsem (crawled but no facts), Kulicke & Soffa HQ, Riber/Evatec/Diotec/UMS
  headcounts, Korean private startups (HyperAccel, BOS, Silicon Mitus), Gowin/Phytium/Sophgo.
- Offices: most startups have their HQ only.
