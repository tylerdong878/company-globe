# ai_cov36, wave 33 (2026-12-20; 09:25-09:27 and 13:12-13:36 UTC after the usage-limit reset)

Output: `raw.jsonl` (2 records: Nym, Ketryx), `rejected.tsv` (63 lines plus header).
`python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Web searches: 1 of 3 (Notch funding total).
No barred hosts used; no raw pages kept (fetchers parse in memory; only robots files in dl/robots).
Scripts in `work/` (copied from wave 32 and repointed): d.py (Lightspeed names not in our data or prior rejects;
output d_out.txt, 365 names), m.py (Lightspeed .md fields; log lsvp_meta.txt), g.py (keyword snippets; log g_out.txt),
f.py (page text), k.py (links), seg.py (text after an anchor), wp.py (Wikipedia geo pin), w4.py (record writer).

## Sources and reliability
- Nym: nym.health/company-facts/ (firm's own "grounding page", "Updated: 2026-12-02"): founded 2018 by Amihai
  Neiderman and Adam Rimon; HQ New York City with an additional office in Tel Aviv; "four disclosed rounds ...
  totaling approximately $94.5 million"; latest a $47M growth investment led by PSG (2024-10-01, also the firm's
  press release, NEW YORK dateline: "Based in New York City with R&D capabilities in Tel Aviv"). Both offices are
  city pins from ../known_pins.tsv. CEO per facts page: Lori M. Jones (appointed 2026-04-21), not a founder.
- Ketryx: ketryx.com/about/company timeline: $14M Series A led by Lightspeed (2022), "raised over $18M" by end
  2022, "In September [2024], Ketryx raised a $39M Series B led by Transformation Capital ... Total funding crossed
  $55M", teams in Boston and Vienna; ketryx.com/about/careers: "Offices in Cambridge and Vienna" (Cambridge,
  Massachusetts); home page title "AI-Native Platform for Safety-Critical Products", "AI-native compliance for
  regulated products". Founders Erez Kaminski (Co-founder & CEO) and Jan Poschko (Co-founder & CTO) from
  lsvp.com/companies/ketryx.md; founded 2021 from the same page. Cambridge MA and Vienna pins from ../known_pins.tsv
  (Vienna also matches en.wikipedia.org/wiki/Vienna, 48.2083, 16.3725).
- Lightspeed company .md pages (lsvp.com): reliable for website, stage, founded year and founders; no amounts.
- Notch funding: one web search; several trade outlets (fintech.global, Globes, Carrier Management, 2026-03-26)
  agree: $30M Series A bringing total funding to $45M.

## Borderline calls for a human
- Bar mismatch: the TASK screen accepts "a USD 20M+ round since 2023", but SCHEMA_ai criterion 3 needs USD 50m
  in total. I followed the schema and rejected these AI-native firms that pass only the TASK screen: Sandstone
  (AI legal platform for in-house teams, New York; $30M Series A led by Lightspeed 2026-06-09 + $10M seed Jan 2026;
  CEO and co-founder Nick Fleisher), LightSource (AI-native direct procurement; $33M Series A, Lightspeed and Bain
  Capital Ventures; CEO and co-founder Spencer Penn), Notch (AI agents for insurers; $45M total), ComputeDesk
  ($45M led by Lightspeed; GPU price indexes and compute futures). If the owner prefers the TASK screen, these
  are the first to add (Sandstone's and Notch's facts above are already sourced).
- Ketryx: written applied_ai, confidence medium. It calls itself AI-native and has sold validated AI agents since
  2024, but its base is compliance/traceability software for medical-device development; a human may see it as
  software with added AI. HQ set to Cambridge, MA (first-listed office, US entity; the site never says
  "headquarters"); the timeline says "Boston", the careers page "Cambridge". products left empty. employees null
  (no stated headcount). funding_usd_bn 0.055 from "Total funding crossed $55M" (a floor, as of Sept 2024).
- Nym: name written as "Nym" with alias "Nym Health" (the facts page's "Also Known As"). Its engine combines
  "Clinical Language Understanding" with a rules-based approach; written applied_ai, confidence high.
- Alif Semiconductor (Lightspeed, AI/ML microcontrollers) is in no known_*.tsv; it fits the semi dataset rather
  than ai. Not probed.
- Endor Labs ($93M Series B 2025) rejected as a security vendor; Hasura (now presenting as PromptQL, "raised over
  $135M", no round since 2023 stated) and ThoughtSpot rejected as
  established software with AI added.

## Not reached
- Lightspeed leftovers: of the 365 names d.py lists, I read Lightspeed pages for 57 AI-looking ones and firm pages
  for about 25. Not probed: Alif Semiconductor, Darwinbox, Bloomreach,
  Eightfold (already rejected), Rephrase (acquired by Adobe, not verified), Oligo, P0 Security, ProjectDiscovery,
  Ocean Security's funding, Blink (403), and the clearly non-AI rest (consumer, fintech, biotech, energy).
- Radical Ventures slugs: artificial-agency, attuned-intelligence, delphina, intrepid-labs, mantic, signal-1,
  solver, spara, synex (no portfolio URL pattern found in prior notes). The six Kleiner Perkins domains were probed
  this round (all rejected; TerraFirma's Series B amount was not found on its site).
- Index, General Catalyst and Bessemer portfolios (JS-built); Greylock and Accel (robots-barred).
