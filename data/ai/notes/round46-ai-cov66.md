# ai_cov66, wave 44 (2026-12-25, 12:30-12:41 UTC; stopped on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 5 records (Sema4.ai, Tessera Labs, Arbiter, Hypha, Veesion). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 43 rows plus the header.
- Web searches: 2 of 2 used (Hypha, Aries Global).
- Background processes: FinSMEs fetch (task bcr1xcw38) and one probe run (PID 2410). Both finished on their own, so neither needed stopping.
- Raw downloads: none kept. Pages were parsed in memory, and only robots files are in dl/robots.
- Scripts in `work/`: f.py (refusal memory now blocks whole domains, a NEVER list, and any 202 counts as a refusal), fin2.py (takes a start page), screen2.py (rounds of $50M+), screen20.py (rounds of $20-49M), pr.py, probe.py, kw.py, sec.py, raw.py, geo.py (US Census), fs.py (FinSMEs REST name search), wlib.py (writers).
- `work/fin.jsonl`: FinSMEs REST pages 15-18 of search=AI for 2025-04-01 to 2025-07-01 (451 posts, 2025-04-01 to 04-22). With wave 43's pages 1-14, Q2 2025 is now fully read. `work/finall.jsonl` holds both.

## Refusals met (do not contact again)
- yupp.ai: HTTP 429.
- morningstar.com: HTTP 403 (Business Wire copy of Hypha's release).
- hypha.co: www.hypha.co/careers redirected to jobs.ashbyhq.com/hypha, which the BRIEF says never to contact. The fetcher followed the redirect on its own. The page was marked refused, and all of ashbyhq.com went into the refusal memory as well. No data from that page was used.

## Sources and reliability
- Firms' own sites gave the HQ, founders and descriptions:
  - Sema4.ai: about-us and privacy-policy pages.
  - Tessera Labs: /about, whose careers list says "San Jose Office (HQ)".
  - Arbiter: home, /team and /careers.
  - Hypha: home page.
  - Veesion: /en/about, plus JSON-LD with foundingDate 2018 and its founder.
- FinSMEs WP REST (titles and excerpts only) gave round sizes and HQ cities.
- Pulse 2.0 (pulse2.com) gave Hypha's founders and its 2025 founding: "Founded in 2025 by Peter Wang and Simcha Hyman".
- US Census geocoder: Sema4.ai, 3340 Peachtree Rd NE, Atlanta (exact match, Public_AR_Current).
- City pins come from ../known_pins.tsv: San Jose CA, New York NY, Boca Raton FL, Paris Île-de-France.

## Borderline calls for a human
- Veesion: FinSMEs REST (2025-05-26) says it "raised €53M in funding", but Veesion's own timeline lists a "€38M Series B" in 2025. The record uses the FinSMEs figure to meet the bar and has confidence "low". The difference may be debt. If the €53M can't be confirmed, drop the record, since no stated total of $50M+ and no headcount was found.
- Sema4.ai: the only stated figure is a Series A total of $55.5m (FinSMEs, 2025-06-04), so funding_usd_bn is null. Founders Rob Bearden, Ram Venkatesh and Paul Codding are each called co-founder on its about page. Its privacy policy covers "Sema4.ai, Robocorp Technologies, Inc.". Robocorp is not in known_*.tsv. Category is ai_infra (agent platform); applied_ai would also fit.
- Arbiter: the HQ (New York) comes from FinSMEs (2025-11-19). Its own careers page names offices in "NYC, Boca", so a Boca Raton office was added. Only one co-founder is named (Michelle Carnahan, "Co-Founder, Board Member, CEO"), so the founders list ends with "and others". The product name "Eleanor" comes from a customer quote on the home page. Its funding is a single $52M round at a $400M valuation.
- Tessera Labs: no founders or founding year were found on its site. Its HQ is from the site's careers list.
- Hypha: the HQ (New York) is from FinSMEs REST (2026-06-11). Tel Aviv R&D is mentioned in Pulse 2.0 but was not added as an office.
- Rejected but held for human review:
  - Akido: care provider using its own ScopeAI, so the project decision applies.
  - Entire: $60M seed, but its site says remote-first with no stated HQ.
  - Clearspeed: states $110M total raised, but its pages do not call the product AI, and it mainly sells defense and security vetting.

## Not reached
- Rylo (formerly Nagish; Tel Aviv and NYC; AI communication for Deaf and hard-of-hearing users; $85M, FinSMEs REST 2026-06-09). It was not checked against known_*.tsv and its own site was not read.
- Netic: its site (netic.ai/company) names founder Melisa Tokmak but states no funding, and FinSMEs has no item. Bar not shown.
- Fortell: New York "AI hearing aids" per the site's JSON-LD. No funding found, and FinSMEs has no item.
- Ello, Undermind and Handshake AI: still unsettled.
- Q2 2025 rounds of $20-49M: only those whose excerpts mention AI, agents or models were screened. Most fell under the bar (rows in rejected.tsv). Not checked: Knowunity, Pallet, Conveyor, Glass Imaging, Blumind, Gruve.ai, Sweep, Actively AI, Arine, Clarium, Sett, Jaan Health, Maze, Tomorro, WorkWhile, Ciroos, Outcomes4Me, Obvio, Kognitos-style firms with possible 50+ staff.
- The Index, Khosla, General Catalyst and Air Street portfolio pages from the wave-15 list.
