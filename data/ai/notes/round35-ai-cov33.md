# ai_cov33, wave 32 (2026-12-20, 08:58-09:07 UTC)

Output: `raw.jsonl` (3 records: Harmony, Nuance Labs, Personetics), `rejected.tsv` (28 lines plus header).
`python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Web searches: 2 of 3 (Personetics HQ; Elementum AI funding).
No barred hosts used; no raw pages kept (only robots files in dl/robots). Scripts in `work/`: m.py (Lightspeed
company .md fields), g.py (keyword snippets, log in work/g_out.txt), f.py (page text), k.py (page links), ab.py
(Ashby locations), geo.py (US Census geocoder), d.py (Lightspeed names not in our data or prior rejects), w1-w3.py
(record writers). lsvp_meta.txt holds the Lightspeed fields read this round.

## Sources and reliability
- Harmony: harmony.io/about/facts (firm-maintained facts page, "Last updated October 4, 2026"): legal name Harmony
  IT Inc., founded 2025, founders Nitzan Shapira (Co-Founder & CEO) and Ran Ribenzaft (Co-Founder & CTO), HQ 54 W
  21st St, New York, NY 10010, R&D 1 HaSolelim St., Tel Aviv 6789701, "Employees 60 (as of September 2026)", seed
  $34M announced 2026-07-28 led by Lightspeed. HQ geocoded by the US Census geocoder (Public_AR_Current, street
  match 54 W 21ST ST); Tel Aviv is a city pin from ../known_pins.tsv with the street address kept. Ashby board
  `harmony` (linked from harmony.io): 16 roles, New York City 9, Israel 3, US remote 4.
- Nuance Labs: nuancelabs.ai/press/nuance-labs-series-a-release (SEATTLE, 2026-09-14): "$50 million in Series A
  funding led by returning investor Lightspeed Venture Partners", founders Fangchang Ma, Edward Zhang, Karren Yang
  (former Apple PhD researchers); nuancelabs.ai/press lists a 2025-09-09 item "Ex-Apple PhDs raise $10M"; about page
  confirms the three co-founders. Founded 2025 from lsvp.com. Seattle city pin from ../known_pins.tsv.
- Personetics: personetics.com/company/ ("350 Employees", "11 Locations Worldwide", "34 Global Markets"; page footer
  (c)2025, read 2026-12-20); personetics.com/contact/ ("Our Offices": Singapore, Tel Aviv, New York, Paris, Berlin,
  London, Sydney, Hong Kong); personetics.com/leadership-2/ (board lists "David Govrin, Co-Founder Personetics";
  CEO Udi Ziv); its 2024-02-20 release (NEW YORK, NY dateline: offices in New York, London, Singapore, Sao Paulo,
  Tel Aviv). Founded 2010 from lsvp.com. All offices are city pins from ../known_pins.tsv.
- SiliconANGLE's WP REST search now answers HTTP 403 to our fetcher (tried once per query, not retried).

## Borderline calls for a human
- Personetics: written as applied_ai with confidence medium. It sells AI-driven personalization ("Cognitive
  Banking", "AI-based personalized engagement") to banks and has done so since 2010, so it is AI-native rather than
  software with an added assistant, but a human may see it as an established fintech-software vendor. HQ set to New
  York from the firm's release datelines and the web search (older releases say "headquartered in New York" with R&D
  in Israel); its current site names no headquarters. Founders: only David Govrin is named ("Co-Founder"), so the
  list ends "and others". No funding written (rounds found are pre-2023: $75M Warburg Pincus and "over $160M in 2021"
  per search results, not used).
- Harmony: funding_usd_bn null; the facts page lists one round (seed $34M) but does not call it a total.
  Qualifies on the firm-stated 60 employees (criterion 2). The name is generic: aliases Harmony IT Inc. / Harmony IT.
- Nuance Labs: funding_usd_bn null (a $50M Series A plus an earlier $10M seed; no stated total). Qualifies under
  criterion 3 via the $50M round (Sept 2026). Category model_builder (audiovisual foundation model). products left
  empty (the site names an API and "Meet our AIs" demos but no product names).
- Nominal (rejected): hardware test-and-evaluation data platform with large 2026 rounds (its press list: $80M led by
  Founders Fund, Bloomberg Mar 2026; $71M, Oct 2026). Not AI-native; might fit aero or tech instead.
- Elementum AI (rejected): Lightspeed says Series B, founded 2022, but only aggregators give amounts; the $50M 2014
  Series B belongs to the older supply-chain Elementum. Needs a primary source.

## Not reached
- Lightspeed leftovers: d.py finds 368 private Lightspeed names not in our data or any reject list; only AI-looking
  names were filtered (apex-ai, resolve-ai [already known], nextbillion-ai, endor-labs, kalam-labs, mitti-labs,
  people-ai [=Backstory, rejected wave 31]). Others not probed.
- Radical Ventures slugs not probed: artificial-agency, attuned-intelligence, delphina, intrepid-labs, mantic,
  signal-1, solver, spara, synex.
- Kleiner Perkins domains not probed: litellm.ai, okayhq.com, tracedata.io, withforge.com, terrafirma.inc, mai.co.
- Index, General Catalyst and Bessemer portfolios (JS-built); Greylock and Accel (robots-barred).
