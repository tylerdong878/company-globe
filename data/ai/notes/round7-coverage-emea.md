# Round 7, cov_emea: notes

Task: AI labs and AI-native companies headquartered in Europe, Israel, the Middle East, Africa, Latin America,
Australia and New Zealand, missing from `known.tsv` and `rejected_before.tsv`. I read every page on 2026-12-07.
The run was cut short twice: a service outage stopped it mid-way, and the coordinator then cut the budget to
about 25 more tool calls, so coverage is partial (see "Not reached").

## Outputs (this folder)

- `raw.jsonl`: new firms as full SCHEMA.md records (count in the final reply).
- `raw-evidence.tsv`: per firm, the notability criterion and the quotes and dates behind it, kept out of the
  records so they keep the schema's key set.
- `rejected.tsv`: candidates checked and left out, HOLD rows included.
- `tools/`: `t.py` (robots-aware fetch; now honours `Crawl-delay` and follows redirects by hand, so each new host's
  robots.txt is read before any request to it), `fin_scan.py` / `fin_filter.py` (FinSMEs REST scan and filter),
  `techeu.py` (tech.eu sitemaps), `prof.py` / `grab.py` (article, site and job-board extracts), `screen.py`,
  `build.py` (pins, wording checks, appends to `raw.jsonl`), `recs*.py` (the hand-checked record specs).

## Sources and reliability

- **FinSMEs WP REST API** (`/wp-json/wp/v2/posts`): high for city, one-line description and round size.
  - Its robots.txt (version of 2026-09-29) allows `*` but sets **`Crawl-delay: 10`**. Round 6 used 1.2 s; I kept
    10 s, so a full scan from 2024-01 needs about 40 minutes.
  - Scanned 2026-12-05 back to 2025-08-01 (91 pages, 9,100 posts) before the outage and the budget cut stopped it.
    **2024-01 to 2025-07 is not scanned**: resume with `python -I tools/fin_scan.py` (it continues from
    `dl/finsmes_state.json`, page 92).
  - The excerpt format is "X, a City, Country-based provider of ...", which `fin_filter.py` reads.
- **tech.eu post sitemaps** (19 files, 18,718 posts; robots allows ClaudeBot): high.
  - 2023-24: 114 AI funding slugs of 20m+, 103 unscreened. Many slugs drop decimals ("4275m" is $42.75M,
    "45m" for Gleamer is €4.5M), so amounts were taken from article text.
  - 2025-26 article URLs were used as the citable source for European firms found through FinSMEs.
- **Firm sites and boards:** robots.txt checked in code before the first request to each host.
- **Geocoders:** postcodes.io (Lawhive EC1V 8AB, Quantexa SE1 7ND) and the Census geocoder (DataSnipper and Biorce
  in New York, Biorce in Austin), all exact matches. Other pins are city centres from English Wikipedia (round 4's
  `city_pins.tsv` cache, plus fresh `/wiki/` fetches in `dl/pins_new.tsv`).
- **Web searches:** none used.

## Blocked or not fetched

- **robots.txt gave no answer (stayed away):** verne.hr, p3m.com, scintil-photonics.com.
- **robots.txt bars us:** boltz.bio and boltz.com (Boltz's website field comes from tech.eu's link; the site was
  not read).
- No Windows Defender events.

## Decisions for a human

- **Scope calls (included, flagged):**
  - DataSnipper: started as an Excel audit-automation add-in; now sells itself as an agentic AI platform.
  - Quantexa: AI "decision intelligence" for financial crime; could be read as analytics software. 900+ staff;
    only its London HQ is listed, as the about page counts 17 offices without naming them.
  - Lawhive: an SRA-regulated law firm run on its own AI; filed `applied_ai`.
  - Agon: AI training and simulation infrastructure for autonomous weapons; filed `ai_infra`. Defence drone makers
    (Quantum Systems, Tekever, Stark, Uforce) were rejected on round 5's Singularity precedent.
- **Funding floors kept out of `funding_usd_bn`:** Lawhive ("over $100m", firm) and Biorce ("surpassed $60
  million", tech.eu). Approximate totals copied as stated: Agon ("around $100m") and Conduct ("around $72m").
  Dexory's "$120 million over the past three years" is not a total to date, so its field is null. FinSMEs
  (2025-10-14) also reports a later $165M Dexory round that I didn't read: worth a review update.
- **Employees set to a stated floor:** Gleamer (firm: "120+ employees") and Quantexa (firm: "900+").
  News headcounts (Boltz 40 researchers, Conduct about 35) were not used.
- **HQ calls:** DataSnipper is Amsterdam, by listing order and its B.V. on the contact page. Robovision's US office is
  a "#1088" suite in Davie, FL, which may be a mail drop; it is the firm's own listed US office, pinned at city level.
- **Founders:** Conduct lists Haas "and others" (tech.eu: founded by three former Palantir employees). Callosum
  ("Cambridge neuroscientists") and Boltz ("the co-founders", ex-MIT) have no named founders in the sources read.
- **HOLD rows** in `rejected.tsv`: Starship Technologies (HQ conflict, San Francisco vs Tallinn/London) and
  Project 3 Mobility (no readable site; rename to Verne unsourced).

## Not reached (leads for the next round)

From the FinSMEs filter, unscreened and $50M+, not profiled for budget:
- **Likely in scope:** Volta Infrastructure (London; AI infrastructure and NVIDIA Cloud Partner, $300M,
  2026-08-10), Dream (Tel Aviv; sovereign AI and cyber defence, $260M, 2026-06-18), Rylo (formerly Nagish; Tel Aviv
  and New York, $85M, 2026-06-09), Decade (São Paulo; AI-native wealth advisory, $85M seed, 2026-08-04),
  Endra (Stockholm; AI for MEP design, 2026-06-02), NexGen Cloud (London; GPU cloud; $45M Series A, tech.eu
  2025-04-08, plus a $106M loan), Vitestro (Utrecht; autonomous blood-drawing robot, $70M, 2026-03-10),
  SkillCorner (Paris; AI sports tracking, $60M, 2025-12-18).
- **Security for AI or AI-native security (scope calls):** Zenity is in batch 3 below; also Tenzai ($75M seed),
  Novee ($51.5M), Gambit Security ($61M), Sweet Security ($75M), Bay ($50M total), Lasso, Geordie.
- **Fintech and data with AI branding:** 9fin ($170M), Signal AI ($165M), Shop Circle ($100M), Aries Global
  ($500M, unclear what it does).
- **tech.eu 2023-24 leftovers:** Caresyntax ($180M, likely US HQ), Huma ($80M, digital health), Robin AI (status not
  checked), Cast AI (Miami HQ, for cov_us).
- **Regional sources** (Globes, Geektime, WAM, LAVCA, Contxto, TechCabal, Disrupt Africa, SmartCompany,
  startupdaily.net) and UK Companies House were not reached. FinSMEs' excerpts already cover Israel, the Gulf,
  Brazil and Australia, but only for 2025-08 onward.

## Batch 3 outcome (added after the budget cut)

- Added from FinSMEs posts plus the firms' own sites: NestAI, Euclyd, iPronics, Wordsmith, Metaview, Enter, Viktor,
  42AI, SolveAI, Zenity and Gravis Robotics. Every FinSMEs URL in `sources` is the exact post the quote came from
  (checked against the post links; one guessed slug, Viktor's, was corrected).
- **Gravis Robotics:** FinSMEs (2026-08-17) says a $200M Series A; tech.eu's earlier article (2025-11-28) was $23M,
  and a tech.eu roundup slug says "200m", which could be a decimal-dropped $20.0M. Confidence is medium: a human
  should confirm the amount.
- **HQ calls:** Wordsmith is Edinburgh per FinSMEs and job weight (Ashby: Edinburgh 14, New York 9, London 9), though
  its site's JSON-LD gives the London address. Viktor is Warsaw by FinSMEs' listing order ("Warsaw, Poland- and
  Munich, Germany-based").
- **NestAI:** defence AI lab; its headcount conflicts on its own site (JSON-LD 150 and 160, text "close to 250"), so
  `employees` is empty. Filed `embodied_ai` ("physical AI lab").
- **Zenity:** security for AI agents, filed `ai_infra` (scope call, like the other AI-security leads listed above).
- **Metaview:** a second JSON-LD address ("75 Federal Street, 2nd Floor") had no city in the extract, so it was not
  added.
- **Not written up:** microagi and Origen (see rejected.tsv).
- **Cleanup:** no raw HTML was stored (scripts parse in memory). The cached robots.txt bodies in `dl/robots/` were
  deleted at the end. `dl/` keeps only parsed extracts: FinSMEs titles and excerpts, tech.eu URL lists, per-firm
  text snippets and city pins.
