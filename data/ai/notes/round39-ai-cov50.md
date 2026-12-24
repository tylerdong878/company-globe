# ai_cov50, wave 37 (2026-12-22; 12:03-12:16 UTC, stopped early on the coordinator's wrap-up)

## Outcome
- `raw.jsonl`: 4 records (Method Security, Daylight, Harmonic Security, Reach Security). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 9 lines plus header (Oolka, Karta, Scarlet; Thrive names Nudge, Base Power, Benchling, Crete
  Professionals Alliance, Thrive Holdings, Helion Energy).
- Web searches: 3 of 3 (Reach Security Series B; Thrive Capital-led AI rounds 2026; Karta Series B). Search
  summaries were used only to find pages; facts in records come from pages fetched with t.py (robots checked),
  except Karta's rejection reason, which cites the search results.
- Raw downloads: none kept (`dl/` holds only robots files). `work/` holds scripts and short extracts.

## Sources and reliability
- Method Security: own post method.security/blog/series-b (Sam Jones, December 3, 2026: $140M Series B at $1.4B, led
  by Elad Gil and Thrive Capital; founded 2023; cofounders Sean Hacker and Daniel Kelly); /about FAQ "Method has
  offices in New York City and Washington D.C."; Ashby board method.security: 14 New York City Office roles, 2
  Washington DC Office roles. No funding total stated, so funding_usd_bn null.
- Daylight: own release (daylight.ai blog, "NEW YORK, November 10, 2026"): $80M Series B led by Growth Equity at
  Goldman Sachs Alternatives, "brings Daylight's total funding to $120 million"; founders Hagai Shapira and Eldad
  Rudich (also /about JSON-LD). Greenhouse board daylightsecurity: Tel Aviv 10 on-site roles, New York 1, rest remote.
- Harmonic Security: fintech.global (October 15, 2026): $50m Series B led by Crosspoint Capital Partners, total $76m,
  "headcount has passed 90 across the US and UK" (not used as employees: not an exact firm figure); own /about
  JSON-LD foundingDate 2023-08-01, founders Alastair Paterson and Bryan Woolgar-O'Neil; /contact-us JSON-LD lists
  San Francisco (1390 Market St #200, Census-geocoded, street match) then London (1 Old Street Yard EC1Y 8AF, city pin).
- Reach Security: fintech.global (October 15, 2026): "more than $50m in a Series B round led by Top Tier Capital
  Partners"; own site JSON-LD founded 2021-02-01, founders Garrett Hamilton and Colt Blackmore, 100 South Murphy Avenue,
  Sunnyvale (Census-geocoded, street match). No total stated, so funding null.
- General Catalyst: generalcatalyst.com/sitemap.xml lists 628 /companies/ pages (this is the route past the A-C limit
  of the Webflow list). Crawled all 379 unheld pages from D onward (work/gc_pages.jsonl: name, site, Industry).
- Thrive Capital: thrivecap.com is a Framer site with no portfolio list (sitemap has 5 pages; /incubations is
  JS-only). Names came from en.wikipedia.org/wiki/Thrive_Capital and a feedtheai.com tracker; all AI names there are
  already held except the six rejected ones.
- City pins from known_pins.tsv (New York NY, Washington DC, Tel Aviv District, London England).

## Borderline calls for a human
- HQ choices: Daylight HQ set to New York (press-release dateline; only 1 on-site NY posting, R&D in Tel Aviv);
  Harmonic Security HQ set to San Francisco (listed first on its contact page; London has most postings). Method
  Security HQ New York from its board (14 of 16 roles); the firm names no HQ.
- AI-native calls: Daylight is an agentic MDR (AI agents plus human security engineers), close to the "services"
  exclusion; Method Security serves government cyber operations, including offensive operations (an office, not a
  sensitive site). Harmonic Security filed ai_infra, as Neo was in wave 35.
- Reach Security's JSON-LD gives postcode 94806; the Census match is 94086 (Sunnyvale), so the address is kept without a postcode.

## Not reached
- General Catalyst D-Z: 68 AI-sector or .ai-domain candidates not in our data are listed in `work/gc_cand.tsv`.
  A site probe (`work/pa_out.txt`, `work/pb_out.txt`, partial; stopped at the wrap-up) began but no candidate was
  judged. Biggest first: Otter.ai, Hive (thehive.ai), Modular, PathAI, Rossum, Langfuse (check its acquisition
  status), Transcarent, Symbolica, Tahoe Therapeutics, Long Lake and Titan (AI roll-ups, probably services), Kite
  (crypto, probably out). Most of the rest look like small seed-stage firms.
- GC A-C names from wave 35's list (Accordance, AgentMail, Arga Labs, Aries, Autoscience, Beacon, beautiful.ai,
  Bindwell, Bolna, Bridge Neurotech) were not re-checked here.
- Thrive Capital: no full portfolio source found beyond Wikipedia and the tracker.
