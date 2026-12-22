# Round 8, cov_west: notes

All pages were read on 2026-12-07. Scope: AI companies missing outside Asia, round 7's leads first, then the
FinSMEs back-scan (2024-01 to 2025-08).

## Outputs (this folder)

- `raw.jsonl`: 71 new firms as full SCHEMA.md records (counts by category and country in the final reply).
- `rejected.tsv`: candidates checked and left out, including HOLD rows (notable-looking, one source short) and
  "Not profiled" rows (screened in, not written up for budget).
- `tools/`: `t.py` (round 7's robots-aware fetcher, plus a per-host minimum spacing), `wp.py` and `fin.py`
  (FinSMEs posts via the WP REST API), `site.py` (site and ATS scan), `wk2.py` (Wikipedia infobox and the citation
  behind the employees row), `sa2.py` (SiliconANGLE REST search), `leads.py` (local search of FinSMEs files),
  `mk.py` + `recs1-4.py` (record specs and builder), `fix2.py` + `fix_*.py` (hand-checked fixes).

## Sources and how they were used

- **FinSMEs.** robots.txt allows `*` with `Crawl-delay: 10`.
  - Leads were searched locally first, in `finsmes_posts.jsonl` (2025-08 to 2026-12) and the shared back-scan.
  - Full posts came through the REST API. While the shared back-scan was still running from the same IP, I spaced
    requests 20.5 s apart, so the two processes together kept to the 10 s Crawl-delay. 35 of the 61 queued posts
    were read before I stopped the fetch.
- **Back-scan.** `../fin/tools/filt.py` ran on `../fin/dl/finsmes_back.jsonl` when the scan had reached
  2024-01-12 (page 124; no `done` line yet).
  - It found 149 west candidates, 2025-08 back to about 2024-01. I screened all of them by hand from the excerpts.
  - Any part of January 2024 that the scan wrote after my last filter run is not covered.
- **How the back-scan records were built.** Records from 2025-01 to 2025-08 were mostly checked against the full
  post. Records from 2024 rest on the post excerpt, which gives the HQ city, a one-line description and the round.
  - `website` is set only from a link in the fetched post whose domain contains the firm's name. Otherwise it is
    null, and `founders` is empty unless a post or site names them.
- **Firm sites and boards.** robots.txt is checked in code before the first request to each host. Used for leads
  and new firms: about, contact, careers, terms and offices pages, JSON-LD, and Ashby / Greenhouse boards linked
  from the firm's own site.
- **Wikipedia** `/wiki/`, spaced 1.3 s. Used for the Boston Dynamics, Serve, Starship and Huma infoboxes, and for
  city pins missing from the ai4 cache (Hannover, Teaneck, Yokneam Illit, Louisville CO, Clarksburg MD, Brighton CO
  and others).
- **SiliconANGLE** REST search: 13 queries, all answered (no 429).
  - Gave Typeface's $100M round (2023-06-29), Celestial AI's sale to Marvell, Cursor's purchase of Graphite and
    Caresyntax's $180M.
- **yc-oss** `all.json`: none of the leads have a YC profile under their names.
- **Census geocoder:** exact matches for Mythic (Palo Alto), Typeface, Carbon Robotics, Starship (San Francisco),
  Noeri, PaleBlueDot AI and Signal AI (New York). Typeface came back as "260 S California Ave", the Census form of
  the address the firm gives. Mythic's Austin address (3200 Gracie Kiltz Ln) missed, so it is a city pin with the
  address kept.
- **Web searches:** 0.

## Blocked or not fetched

- **robots.txt gave no answer, so I stayed away:** robinai.com.
- **robots.txt bars us:** truspera.com, which caresyntax.com now redirects to.
- **Not answered:** p3m.com and verne.hr were not retried (round 7 got no robots answer).
- **Placeholder site:** asi.inc, the link in ASI's FinSMEs post, serves a placeholder page ("Coming soon"). ASI's
  `website` is null.
- No Windows Defender events.

## Decisions for a human

- **HQ calls**
  - Starship Technologies: Tallinn. Its own site says "business and engineering headquarters are in Estonia";
    Wikipedia says San Francisco; FinSMEs says Tallinn and London. San Francisco (535 Mission St) and Helsinki
    (R&D) are offices.
  - Gambit Security: New York. Its careers page says "New York headquarters", with a Tel Aviv office; FinSMEs
    calls it Tel Aviv-based.
  - Mythic: Austin, per FinSMEs. mythic.ai/offices lists four offices (Palo Alto, Austin, Bengaluru, Hannover)
    without naming an HQ.
  - Cohere Health: Boston, per FinSMEs. Its site gives only a PO Box in Portsmouth NH, plus a Hyderabad office.
  - Rylo: Tel Aviv, listed first by FinSMEs. Its New York address on its site is a PMB (mail drop), so it is not
    used.
- **Scope calls kept in (flagged)**
  - Security: Dream (sovereign AI and cyber defence), Tenzai and Novee (AI offensive security, on round 7's
    Armadin precedent) and Gambit Security (AI-native resilience). Bay, Noma Security and Aurascape are filed
    `ai_infra` as security for AI, on the Zenity precedent.
  - AI-native analytics firms from the 2010s: Signal AI, Dataminr and Augury.
  - Others: Xelix (agentic accounts-payable software), Laurel (AI timekeeping), Formation Bio (AI-native pharma,
    filed `applied_ai`) and Volta Infrastructure (vertically integrated AI factories and NVIDIA Cloud Partner, not a
    general landlord).
- **Scope calls left out (in rejected.tsv):** 9fin, Huma, Numeric (Rillet precedent could argue for
  it), Clay, Decade, 5C Group, StackBlitz, Cast AI, Sweet Security, plus the 2024 fintech and analytics names.
- **Defence autonomy:** Scout AI (Fury, a vision-language-action model for unmanned systems) and Forterra are filed
  `embodied_ai` on round 7's Shield AI line.
- **Funding wording**
  - Eudia: FinSMEs says "a Series A funding round for up to $105M". It is kept as notable, but "up to" is a
    ceiling.
  - Floors are kept out of `funding_usd_bn`: Phaidra ("more than $50M"), Chai AI ("over $55M" total) and Gensmo
    ("$60M+").
  - Rylo's post has a garbled total ("the total amount other than $100M"), so its field is null.
  - Totals copied as stated: UVeye $380.5M, Cohere Health $200M, Pano AI $89M, Novee $51.5M and Bay $50M.
- **Employees:** none set. Vitestro ("nearly 100") and Huma ("~500") gave approximate figures only.
- **Same-name names to watch:** Bay, Dream, AIM, AMP, Laurel, Salient, Siro, Pearl, Regard and Vinci (FinSMEs also
  has a Vinci Pharmaceuticals, a different firm). Each record follows its own FinSMEs post's city and description.
  Websites are set only where the post links a matching domain.
- **Tensordyne** is listed under its new name, with Recogni as an alias. The rename comes from round 7's reading of
  tensordyne.ai; the $102M Series C was raised as Recogni (FinSMEs 2024-02-20).

## Not reached

- **26 queued FinSMEs posts** (mostly 2025 back-scan picks) were not read in full. Those records carry only the
  excerpt facts, with no founders and website null unless set.
- **Offices:** no site or board scan was run for the back-scan picks, so most have only their HQ.
- **"Not profiled" rows** in rejected.tsv: Prepared, Rivos, Cognigy, Protect AI, Sana, SmarterDx and Enfabrica
  (check that each is still independent), plus Heartflow, Capacity, Utilidata, Outpace Bio, Superluminal, Standard
  Bots, AiDash and Gradient AI (scope calls).
- **HOLD rows** still one source short: Browserbase, micro1, Helm.ai, Boston Dynamics, Torc, Serve, Blaize, Absci,
  Notable Health and Project 3 Mobility.
- **Back-scan rounds under $50M** were not scanned for stated totals of $50M+.

## Back-scan status at hand-off

- The shared scan finished (`done` in scan.log): 12,608 posts. A last filter run (`dl/back_final_west.tsv`) gives
  167 west candidates. My screening covered the run that reached 2024-03-25.
- **Not screened:** about 18 candidates dated 2024-01-01 to 2024-03-24 in `dl/back_final_west.tsv`. Among them are
  Zephyr AI, Exodigo, Intenseye, Bear Robotics, Overjet, Unlearn, Napier AI, Reveleer, Carlsmed and Kao Data.
  Recogni is among them and is done (as Tensordyne); AiDash is in rejected.tsv.
- After the last fix pass, raw.jsonl has 71 records and 100 offices, and every line passes my check: it parses,
  has the full key set and one HQ office matching `hq_city`, has sources and pins, and has no wording to us or hype
  in `description` or `funding_note`. 33 records have a website.
- **Cleanup left to a human:** no raw HTML was stored, because the scripts parse in memory. `dl/` keeps parsed text
  extracts (`txt/`, `site/`, `fin_posts*.txt`) and the cached robots.txt bodies in `dl/robots/`. A glob delete of
  these was refused by the harness's safety check, so I did not delete them.
