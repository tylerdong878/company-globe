# AI careers, wave 52 (careers_ai21), 2026-12-27 UTC

Started 12:43 UTC (17 minutes before the deadline). No web searches, no sub-agents. Every request went through
tools/t.py's get() (barred_hosts.txt, refused_hosts.txt per-domain memory, robots.txt per RFC 9309, no automatic
redirects; work/scan.py follows at most 3 hops, each hop re-checked by get()). Redirect code tested on one URL first.

## Method
- Targets: the 118 'no line' AI firms in targets.tsv (held firms skipped).
- work/scan.py site: homepage + up to 2 career-like links per firm, regex for Greenhouse/Lever/Ashby/Workday/Personio/
  Rippling/Workable/Teamtailor/Recruitee links (log work/scan.jsonl).
- work/scan.py ashby|gh|lever: guessed slugs (domain root, squashed name) on the three public posting APIs, one thread
  per API host. Saved board JSON summarised offline by work/an.py (counts, early titles, single-location on-site cities,
  share of postings naming the firm).
- Keep rule: board linked from the firm's site, or 90%+ of postings name the firm (wave 52 rule).
- work/mk.py builds each line offline from the saved board JSON: leaves out talent-pool postings ("General
  Application", "Future Opportunity", "Tell us more") and postings first published over a year ago (before
  2025-12-27; Ashby publishedAt, Greenhouse first_published, Lever createdAt); jobs_by_city counts every listed
  location of a posting ("X Office"/"X Hub" labels shortened to the city).
- work/scan2.py (12:48-12:53): a second slug pass (Ashby: full name, hyphenated name, domain; Greenhouse: root+ai,
  name without AI/Labs, root+labs) for firms whose homepage loaded.

## Findings (all sources dated 2026-12-27)
- Linked from the firm's own pages: Gather AI (Greenhouse 'gatherai', 3 after 3 'Future Opportunity' pools left out),
  Gradient AI (Greenhouse 'gradientai', 5), &Truth (Ashby 'andtruth', 1), Ortet (Ashby 'ortet', 7), Zocks (Lever
  'zocks', 13; 7 postings older than a year left out).
- Guessed, not linked, 100% of postings name the firm (wave 52 rule 90%+): Forus (Ashby 'forus', 45 after 8 old ones
  left out), Havoc AI (Ashby 'havocai', 10), Code Metal (Ashby 'code-metal', 48).
- Same-name boards rejected: Sola (workflow agents) for Sola Security, a hydrogen Fourier, Gather (another firm) for
  Gather AI, an employee-benefits 'si' for Standard Intelligence, Ultra nicotine pouches for Ultra Robotics.
- Barred firms: guessed boards answered for Laurel, Boltz, depthfirst, DevRev, Hark, Reactor, OpenEvidence, Odyssey
  (only the ATS API hosts were contacted, never the firms' domains); no lines written. 40 of the 118 firms' websites are
  on barred_hosts.txt and were not contacted.
- Blocked routes: Letter AI (jobs.gem.com, robots 503), Prewave (Personio, never-contact), Slang AI (ats.rippling.com,
  never-contact; a guessed Lever board holds only postings over a year old), Motif Technologies and Nanbeige LLM Lab
  (huggingface.co pages; huggingface.co answered HTTP 202, now in refused_hosts.txt).

## Offices (review.jsonl)
- None: every on-site city on the new boards is already in ai_offices.csv (Havoc AI North Kingstown/San Diego, Zocks
  Budapest/Denver, Code Metal Boston/SF/Washington, Gather AI Pittsburgh, Gradient AI Boston, Forus/Ortet New York).
  review.jsonl is empty; check.py: 0 issues.

## For a human
- Forus, Havoc AI and Code Metal boards were found by guessed slug, not from a site link (all postings name the firm).
- Havoc AI builds uncrewed autonomous vessels for defence customers: if it falls under the loitering-munition /
  one-way-attack rule, drop its jobs_by_city.
- Gather AI's 'Field / Travel (USA)' location label kept as the board gives it; Code Metal 'Virginia' is a state label.
- Gather AI also has an Ashby board 'gatherai' (6 postings) besides the linked Greenhouse board; only Greenhouse used.

## Not reached
- The 'link but no count' firms in targets.tsv (handled by waves 49-51; not retried this wave).
- 'No line' firms whose careers pages render boards by script or use other ATSs (Chinese firms: UBTech, CiDi,
  DataCanvas, Denglin, AgiBot, ...): no Moka/Feishu/token routes were tried.
- Gem boards (Groq, 11x, Supio, Letter AI): left.

## Results
- careers.jsonl: 8 lines (Gather AI, Gradient AI, &Truth, Forus, Havoc AI, Ortet, Zocks, Code Metal), one per firm, all new firms.
- review.jsonl: 0 records (check.py 0 issues). rejected.tsv: 113 rows.
- Raw board JSON deleted after parsing; logs in work/scan.jsonl. No processes of mine still running (all five scans printed done).
