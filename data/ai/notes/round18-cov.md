# ai_cov4, wave 15 (2026-12-18, 10:47-11:00 UTC)

Output: `raw.jsonl` (3 records: Bunkerhill Health, Normal Computing, Bear Robotics), `rejected.tsv` (42 lines).
Scripts in `work/`: `s1.py`/`s2.py` (firm pages: JSON-LD + keyword lines), `p1.py` (VC portfolio pages vs held names),
`f3.py` (FinSMEs WordPress REST excerpts, crawl-delay obeyed). No web searches used. No barred or blocked hosts; no
FinSMEs article pages (REST excerpts only). No raw pages kept (t.get returns bodies in memory only).

## Sources and reliability
- FinSMEs REST (`/wp-json/wp/v2/posts?search=`): good for round sizes; most leads fall under the $50M bar.
  Same-name noise is heavy (Chroma -> Chroma Medicine, Atomic AI -> Tesser Atomics, Series Entertainment -> others).
- Firm sites: bunkerhillhealth.com/about (co-founders), normalcomputing.com/about ("$85M+ funding raised";
  "primary offices are in New York City, London, and Mountain View") and home JSON-LD (legal name),
  bearrobotics.ai/company-history (founded May 2017; $81M Series B 2022; $60M Series C from LG Electronics 2024) and
  its JSON-LD LocalBusiness address (785 Broadway St, Redwood City), geocoded with the US Census geocoder (exact match).
- Ashby board `bunkerhillhealth`: 7 postings, SF on-site; two also list NYC.
- VC portfolio pages: foundersfund.com/portfolio parsed (mostly non-AI or held; AI leads Netic, Fortell, Monaco,
  Enter not reached beyond FinSMEs). sequoiacap.com/our-companies, thrivecap.com, lsvp.com/companies and
  conviction.com render names in JavaScript (nothing parseable); conviction.com/portfolio, thrivecap.com/companies,
  lsvp.com/portfolio 404. Accel/Greylock were robots-disallowed per earlier notes (not retried).
- A held-name check of ~286 well-known AI names found only ~40 unheld; most were checked above and fall under the bar
  or were earlier HOLDs (Torc Robotics, Plus, Terray, Iambic: see rejected_before.tsv).

## Calls for a human
- Normal Computing: funding_usd_bn 0.085 is the firm's "$85M+" (a floor, not an exact total). HQ New York from the
  FinSMEs excerpt ("NYC-based"); the firm lists NYC, London and Mountain View as primary offices. Category ai_hardware
  (inference servers/racks on thermodynamic compute-in-memory). Founded year and founders not read.
- Bear Robotics: qualifies on a single $60M round (2024) since 2023; funding_usd_bn left null because no source states
  a total. LG Electronics reportedly took a majority stake in 2025, but the firm's page only says "strategic alliance",
  so `parent` is null: check. Scope embodied_ai (service robots; firm calls them AI-powered autonomous robots).
  Founders not read. Kinisi Robotics acquisition (KR1 humanoid) is mentioned on its history page.
- Bunkerhill Health: founded year not read; NYC office not added (only two postings list it alongside SF).
- City pins (San Francisco, New York, London, Mountain View CA) are the standard English-Wikipedia city centres;
  known_pins.tsv was not used, so the coordinator's same-name-city warning does not affect these rows.

## Not reached
- Founders Fund AI leads: Netic, Fortell, Monaco, Enter (FinSMEs no match; check firm sites/news).
- EloElo Group ($80M Series C 2026-11, Bengaluru, "AI-native media"): seen in a FinSMEs excerpt; scope unclear.
- Remaining a16z names in prior-tools/w1.json past "Inductive Bio" (FinSMEs not run for most), Index/Khosla/
  General Catalyst/Air Street portfolio pages, Sequoia/Thrive/Lightspeed/Conviction lists (need non-JS sources).
- Unheld names not checked: Letta, Ello, Undermind, Scite, Handshake AI (division?), Rain AI (beyond FinSMEs).
