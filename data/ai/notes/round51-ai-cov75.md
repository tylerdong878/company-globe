# ai_cov75, wave 49 (2026-12-26, 10:59-11:23 UTC)

## Outcome
- `raw.jsonl`: 6 records (TJM Labs, Enigma, Ultra Robotics, Learn Vector, UnifyApps, Ortet).
  `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `review.jsonl`: none.
- `rejected.tsv`: 27 rows plus header (one row per firm checked and left out).
- Web searches: 2 of 2 (Flourish; Enigma). No barred hosts, no archives, no keys, no sub-agents.
- Scripts in `work/` (copied from wave 46 and extended): f.py (refusal memory by whole domain, barred list, no
  automatic redirects), fin5.py (FinSMEs WP REST titles+excerpts, search "AI", 2025-07-01 to 2026-12-31),
  scr.py (title-verb screen against ../known_*.tsv, every prior rejected file in this wave's folders and
  data/*/rejected/*.tsv, held list, and my own outputs), scr2.py (excerpt-based screen for titles like
  "X Launches With $500M"), kx2.py/pg.py/pgx.py (page extracts), sm.py (sitemaps), geo.py (US Census), rj.py and
  w1-w5.py (writers). Data: work/fin5.jsonl (9,597 posts, 2025-07-01 to 2026-12-24).
- Background process: fin5.py (PID 4878) finished by itself ("DONE" in work/fin5.log); confirmed gone. Nothing
  else started, nothing killed.

## Screening result
- USD 50m+ rounds with AI wording, 2025-07 to 2026-12: almost all were already in known_ai.tsv or a prior
  rejected file (scr.py counts: 588 known, 292 previously rejected). New AI-related names were few; each is either
  written to raw.jsonl or has a rejected.tsv row.
- Screener bug found and fixed mid-run: titles like "Novee Emerges ..." and "AI Video Startup Video Rebirth ..."
  parsed to the wrong name, so Novee and Video Rebirth (both already in known_ai.tsv) looked new. A Novee record
  had been written and was removed from raw.jsonl before finishing; Video Rebirth was never written.

## Refusals and robots
- robots.txt bars us: www.robots.online (Enigma's demo site), enigma.ai (not Enigma's site), www.ultrarobotics.com
  (not Ultra's site; Ultra is ultra.tech), www.adaptiveinnovations.com and www.pulley.build (guessed domains,
  not confirmed as the FinSMEs firms). No data from any of them.
- No 403/429/bot-check refusals met.

## Sources and reliability
- Firms' own sites (read 2026-12-26) for founders, offices, HQ, stated totals and headcounts; FinSMEs WP REST
  excerpts for round size, date and HQ city; newswire.com release for Enigma (dateline San Francisco,
  2026-07-27, founders); thenextweb.com article for Flourish (rejected).
- Geocoding: US Census (street matches) for Ultra Robotics (68 35th St, Brooklyn) and UnifyApps (575 5th Ave).
  City pins from ../known_pins.tsv with matching region; Wilmington, DE from its English Wikipedia page
  (39.74583, -75.54667).

## Borderline calls for a human
- TJM Labs: HQ Wilmington, DE comes from the firm's own funding release dateline ("Wilmington, Delaware, July 2,
  2026") and FinSMEs; the about page calls the company remote-first, so Wilmington may be a legal seat.
  funding_usd_bn 0.1 is the firm's stated "$100 million across three funding rounds"; employees 155 is the about
  page's "155 Team members".
- Enigma: the firm's own name is "Enigma" (legal name Enigma AI Labs, Inc.). known_quant.tsv has "Enigma Quant
  Capital" (alias "Enigma Quant") and "Enigma Nordic" as an alias of Hilbert Group: not the same name, but check
  the merge doesn't conflate them. The home page shows "SFO NYC LDN TLV BOM SHA TYO SYD", which is not stated as
  offices, so only San Francisco is listed. Founded: "less than a year ago" in July 2026, so left null.
- Enigma was rejected in an earlier wave (data/ai/rejected: "Enigma (enigma.inc)", Index Ventures portfolio, 2026-12-22, because its site gave no funding). This record overturns that with new evidence: the $71M seed (FinSMEs REST 2026-07-27 and the firm's newswire.com release). My screener missed the earlier row because of the "(enigma.inc)" suffix; please confirm.
- Learn Vector: FinSMEs (2026-07-29) says Palo Alto-based; the firm's careers page says "a small, fast-moving team
  in Mountain View, California, working on-site". Mountain View used. Product is waitlist-only; it qualifies on
  the $100M Coursera investment (criterion 3). Founded not found.
- UnifyApps: scope call. Founded by Sprinklr's Ragy Thomas and others; sells a "horizontal AI operating system"
  (enterprise knowledge layer, agent/workflow/app builders, 1,000+ connectors). Written as applied_ai because the
  firm is AI-first; a human may judge it an integration/automation platform with AI added. Founded year, total
  funding and headcount not found; the nine co-founders are as the about page lists them.
- Ortet: "$500m commitment from Thoreau" (FinSMEs 2026-09-30) is a commitment, so funding_usd_bn is null.
  All eight Ashby postings (api.ashbyhq.com, linked from ortet.ai/careers) are on-site in New York City.
- Ultra Robotics: founders not named on its site; founded 2024 ("Established 2024"); no headcount (careers page
  lists 21 open roles, all Brooklyn, which is not headcount).
- Rejected on scope but worth a second look: Skan AI (process intelligence built on computer vision, rounds
  $14M+$40M+$63M, no stated total), Valarian ("$70M raised to date", secure-communications company turned
  isolation infrastructure for AI workloads), Manifest OS (AI-native law-firm network), PassiveLogic.
- Flourish ($500m, Thomas Reardon) meets the bar but has no confirmable own site: flourish.ai shows only a
  "Coming soon" page that names no firm. Recheck later.
- Havoc AI is in known_aero.tsv, not known_ai.tsv; Saronic, Shield AI and Anduril are in both. A human may want
  it added to the AI dataset too (own about page: HQ Rumford, RI; "$200M Total capital raised"; co-founders Paul
  Lwin and Joe Turner). Not written here because the name is already in a known_*.tsv.

## Not reached
- USD 35-50m AI rounds (2025-07 to 2026-12) that would need a stated total of USD 50m+ or 50+ staff: Dalpha,
  Launchpoint, Lucidean, Perimeter Compute, Inco AI, Formal, Obin, Everful, Humyn Labs, Knit Health, Mount Thor,
  Mosaic Intelligence Labs, Sirona Medical, Miter, Noetive, AIUC, Flam, SciFin, Sapiom, Mate Security, DataBahn,
  Arrakis Technologies, Genius AI, Whale, Bespoke Labs. List: `python -I work/scr.py work/fin5.jsonl 35`.
- Founders for Ultra Robotics; founding years for Learn Vector, UnifyApps and Ortet.
