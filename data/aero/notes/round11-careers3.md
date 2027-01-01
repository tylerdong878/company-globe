# Aero wave 11, careers counts, third pass (2026-12-16/17 UTC)

No web searches. Every request went through `tools/t.py` (robots.txt first per host, 1.1 s per host). Scripts:
`tools/p20.py` (reads each target's careers page, looks for Greenhouse / Lever / Ashby / Workday links in the HTML,
follows up to two "jobs / open positions / search" links one hop if none, then reads the board's public API),
`tools/p21.py` (same, with a start row), `tools/asm20.py` (writes careers.jsonl and rejected.tsv). One background run
of p20 (it finished by itself after its 420 s cap); p21 ran in the foreground. `work/p20.jsonl` keeps compact
extracts (title, location per posting). No pages saved.

## Outputs

- `careers.jsonl`: 1 line. Saildrone: Greenhouse board `saildroneinc`, reached from saildrone.com/careers ->
  /careers/available-jobs. 45 postings on 2026-12-16; 44 after dropping the "Don't see your role? Apply here!"
  general application. jobs_early 0 (no intern/student/apprentice titles). jobs_by_city: Alameda 32, Dubai 4,
  Washington 3, Abu Dhabi 3, Remote 1 (one "Alameda or Washington" posting is left out of the city split).
- `review.jsonl`: empty. Saildrone's posting cities (Alameda, Dubai, Washington, Abu Dhabi) are all offices we already have. check.py: 0 issues.
- `rejected.tsv`: 109 firms checked and left without a count (reason given per firm).

## For a human

- Astrobotic: our careers line points to the parent Voyager Technologies' Greenhouse board (`voyagertechnologiesinc`,
  193 postings on 2026-12-16). That covers all of Voyager, so Astrobotic's count stays null. known_aero lists
  Voyager Technologies as Astrobotic's parent. Worth confirming that this parent link is right.
- Most rows below the top 70 have careers pages whose job lists load by script, or that use systems with no public
  count API we use (Cornerstone/CSOD: Ducommun, OHB, Figeac; UltiPro: Globalstar; Paycom: Red Cat, Robinson; ADP:
  Parry Labs; ApplicantPro: X-Bow; HiBob: Volocopter, SWISSto12; greetinghr: Contec; herp: ArkEdge; Notion: Latitude;
  SuccessFactors: SABCA, John Cockerill). Startups such as Zipline, Archer, Stoke Space, Castelion, Heart Aerospace, Open Cosmos and
  EnduroSat show no board link in their careers-page HTML (probably loaded by script). Their boards may well be on
  Greenhouse/Ashby, but we didn't guess slugs: the rules need a link from the firm's site or 60%+ of postings naming the firm.

## Blocked or not read

- Skyeton: robots.txt bars us (not opened). SABCA: careers page returned 429. Héroux-Devtek: 403.
- Not probed on purpose: rows with no careers URL in targets.tsv ("no line"), and careers URLs on .cn / .co.jp / .in / .kr / .tr / government
  hosts or hotjob/feishu/zhiye/ibtexamination boards (CETC, AVIC, Indian PSUs, Japanese recruit pages, Turkish firms). Earlier
  rounds found no public counts there.
- Skipped per the task: Northrop, Rocket Lab, Isar, Hexcel, Helsing; Amazon Leo (an Amazon-wide jobs site).
- Not tried: Workable, Personio, Recruitee, Teamtailor or Breezy endpoints for these rows. Prior notes record Workable 429s
  and slug misses; a later pass could add Personio XML and Recruitee for the European startups.
- Follow-up (`tools/p22.py`, `work/p22.jsonl`): re-read 32 European and startup careers pages, looking for Personio, Workable,
  Breezy, Recruitee and Teamtailor links. None appeared in the served HTML (all HTTP 200), so these firms' boards load by script.
  Space Forge's Workable mention from an earlier round wasn't in the page this time.
