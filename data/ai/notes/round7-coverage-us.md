# Round 7, cov_us (US and Canada coverage): notes

All pages were read on 2026-12-07. Outputs in this folder:

- `raw.jsonl`: 100 new firms as full SCHEMA.md records (97 US HQs, 3 Canadian: Blue J, LawZero, Mecka AI; 115 offices).
- `rejected.tsv`: 126 rows, of which 26 are HOLD or NOT REACHED (notable or likely notable, one source short).
- Scripts in `tools/`: `t.py` (robots-aware fetch, honours Crawl-delay), `finsmes.py` (REST pager), `betakit.py`,
  `yc.py`, `ffilt.py`/`desc.py`/`fl.py` (screening), `wp.py` (WordPress post by slug), `site.py` (site + ATS
  scanner), `wk.py` (Wikipedia), `fpost.py` (FinSMEs full posts), `fauto.py` + `recs_*.py` + `build.py` (records).

## Sources and how they were used

- **FinSMEs WordPress REST API** (robots: `*` allowed with `Crawl-delay: 10`, honoured in code at 10.2 s).
  - Paged `posts?after=2024-01-01` newest first. The pager died in the service outage at page 86, so the scan
    covers **2025-08-29 to 2026-12-07 only (8,600 posts)**. 2024-01 to 2025-08 was not reached.
  - Filter: headline amount of $20M+, AI terms, and a US/Canadian "City, ST-based" phrase, screened against
    known.tsv and rejected_before.tsv: 526 candidates; I read the descriptor of every $50M+ one by hand.
  - Every FinSMEs-based record meets criterion 3 with a single round of $50M+ in the cited post. Its HQ is the
    post's "-based" city, at city precision. Its `funding_note` is built from the post headline and date.
  - Full posts were fetched for website links and founder lines; only the first ~20 picks finished in time, so
    44 records have `website: null` (full posts were fetched for 33 of 66 picks before I stopped the fetch). A website is set only from a link in the post whose domain matches the
  firm name, or from a site I read.
- **BetaKit REST search** (robots allows `*`): 1,898 funding posts since 2024. Gave Blue J, Ollama, LawZero and
  Mecka AI, plus several rejections.
- **yc-oss all.json** (robots 404, no rules): active AI-tagged firms with `team_size` 50+ in the US/Canada that were
  unscreened. Six added (Avoca, Triomics, Luminai, Arintra, Human Archive, Verge Genomics) with YC team size as
  `employees`; the rest were rejected as not AI-native.
- **Firm sites and boards** (robots fetched and obeyed in code before the first request to each host): about,
  contact, careers and terms pages, JSON-LD, and Ashby / Greenhouse / Lever slugs taken from the firm's own careers
  links. Used for 50 brainstormed and BetaKit names.
- **Wikipedia /wiki/** (1.3 s spacing): Anduril, Boston Dynamics, Zipline, Torc, Serve Robotics; city pins for
  cities missing from the ai4 pin table.
- **Census geocoder**: 6 exact matches (Blue J New York, Zipline, Parallel Web Systems, Ema, Enveda, Pathos AI
  Chicago). Other offices are city pins (ai4 `city_pins.tsv`, the repo's city-precision pins, or Wikipedia).
- **Web searches: 0.**

## Blocked or limited

- robots.txt bars us on rillet.com and vergegenomics.com (records built from FinSMEs and YC data only).
- horizon3.ai returned a Cloudflare 403 challenge; not retried.
- aisera.com redirects to Automation Anywhere (acquired; rejected).
- biossil.com, eudia.com and helm.ai are JavaScript-only.
- No Windows Defender events.

## Decisions for a human

- **Defence autonomy:** Anduril Industries and Saronic are filed `embodied_ai` on the Shield AI precedent; Overland AI
  (autonomous ground systems) likewise. Mach Industries and Allen Control Systems (weapons makers) were rejected, and
  Scout AI is HOLD. Please confirm the line.
- **Anduril**: `employees` left null. Wikipedia's 7,000 (2026) cites a source I did not capture.
- **Pathos AI**: HQ set to New York because FinSMEs (2026-10-26) calls it "NYC-based". pathos.com gives 600 West
  Chicago Ave, Suite 150, Chicago only as a mailing address for privacy requests, kept as a second office. Confirm
  which city is the HQ.
- **Mecka AI** HQ is Toronto: BetaKit says it is "domiciled in the US" but "40 of its 45 staff are based in Toronto".
  New York has the most Ashby postings.
- **LawZero** is filed `frontier_lab` (non-profit safety lab, Scientist AI). Its $300M CAD is government backing, not
  equity, and sits in `funding_note`.
- **Essential AI**: "raised over $80 million" is a floor, so `funding_usd_bn` is null.
- **Path Robotics** `funding_usd_bn` 0.61 is the "$610M Raised" figure stated on its own site.
- **Scope calls kept in**: Rillet (AI-native ERP), Avoca, Arintra and Luminai (healthcare and services automation),
  interconnect firms filed `ai_hardware` (Lumilens, CScale, Avicena, Nexthop AI, Eridu), and Brahma AI. Rejected for
  consistency: Mytra (warehouse robots), Commure (Athelas), Numeral, Candid Health, insurers, and power or cooling
  for data centres.
- **Two FinSMEs posts for one round**: Mind Robotics ($500M Series A, 2026-03-12; $400M, 2026-05-14) and Reliable
  Robotics. Both are listed as FinSMEs states them; a human may want to merge them.
- **HQ from FinSMEs only, unchecked against firm sites**: Runpod (Newark NJ), Eridu (Saratoga), Brahma AI (Los
  Angeles) and others.

## Not reached (leads)

- FinSMEs 2024-01 to 2025-08 (resume `tools/finsmes.py` at page 87 and rerun `ffilt.py`).
- The rest of the FinSMEs list under $50M: firms with a stated total of $50M+ could still qualify.
- The HOLD and NOT REACHED rows in rejected.tsv: Pathos AI, Typeface, Browserbase, Mythic, Carbon Robotics,
  Formation Bio, Boston Dynamics, Torc, Serve, Blaize, Absci, Vinci (Palo Alto), ASI, Noeri, Scout AI, Phaidra and
  others.
- No site or board scan was run for the 2026 FinSMEs picks, so they carry only their HQ. A board pass would add
  offices.
