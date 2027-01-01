# Aero round 7, careers: open-role counts for firms without one (2026-12-14)

No web searches. Every request went through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` checked
before any other request to a host, Crawl-delay, 1.1 s per host) via `tools/run.py` (round 5's reader, copied). Pages were parsed in
memory; `work/` holds compact extracts only (`probe.jsonl` slug/tenant probe hits, `boards.jsonl` reader results, `pages.jsonl`
link-pattern extracts, `office_cands.json`). Scripts: `tools/probe.py` + `probe2.py` (slug and Workday-tenant probe), `boards.py`,
`boards2.py`, `boards3.py` (readers), `assemble.py`, `review.py`, `final.py`.

## Outputs

- `careers.jsonl`: 28 complete lines, `checked: "2026-12-14"`; existing lines keep their `careers_url`, `students_url` and
  `evidence` (round-7 evidence appended). Lines for firms with no current line use the board page as `careers_url` (loaded, HTTP 200).
- `careers_sitebans.jsonl`: 4 lines kept apart on purpose (see "For a human").
- `review.jsonl`: 4 records, 22 `add_offices` (city pins from English Wikipedia, `precision: city`); `python ../check.py review.jsonl aero`: 0 issues.
  - Blue Origin (Workday, postings per city): Denver 407, Los Angeles 152, Reston 106, Cupertino 87, Hutto 75, Longmont 53, San Diego 25,
    Arlington VA 24, Kraków 19. Regional labels ("Greater Seattle Area", "Space Coast", "Central Texas") were not pinned.
  - Sonaca (Workday): Mirabel QC 10, Cottonwood Falls KS 8, Washington MO 7, San Diego 4, Fredonia KS 3. "Charleroi" (10) is our Gosselies
    site; "Bădeni (lângă Turda), Cluj" (3) has no English Wikipedia page and was skipped.
  - ORBCOMM (ADP): Ottawa 4. Kaman (ADP): Long Beach 8, Tempe 8, San Fernando 4, San Clemente 3, Fountain CO 3, Ontario CA 3, Lenexa 2
    ("Lake Forest" 5 is next to our Foothill Ranch site and was skipped).
- `rejected.tsv`: every candidate board checked and left out, with the reason.

## Sources and how reliable

- **Workday** (`t.workday`): reliable. Tenants found by name for RTX (`globalhr`, site `REC_RTX_Ext_Gateway`, the gateway RTX's Phenom
  site applies through), Northrop Grumman (`ngc`), Leidos (`leidos`; 2,342 = sum of the single-choice timeType facet since `total` caps
  at 2,000), Blue Origin, Hexcel, Rolls-Royce (site `professional`). Sonaca's linked board read directly. Oshkosh Defense = parent
  Oshkosh Corporation's site filtered by its `hiringCompany` facet "Oshkosh Defense LLC" (49 of 511; 12 student postings).
- **Greenhouse/Ashby/Recruitee by slug**: kept only where the board name or posting text names the firm and locations fit (Rocket Lab
  "Rocket Lab Corporation", Relativity Space, Isar Aerospace SE, Vertical Aerospace (Valo eVTOL), ISISPACE). Many same-name traps
  rejected (see `rejected.tsv`).
- **ADP Workforce Now** public job-requisitions list (cid from the firm's own careers link): Sidus Space 10, ORBCOMM 17, Hidden Level 19,
  Kaman 57. For Hidden Level and Kaman the API's `meta.totalNumber` (32, 117) is larger than the requisitions it lists; the listed
  number is used and both are in `evidence`.
- **iCIMS** (`/jobs/search?ss=1&in_iframe=1`, distinct job ids over all pages): Joby 134 (7 pages), Cirrus 91 (2 pages). No city facet.
- **Teamtailor** own-host career sites (job ids over paged /jobs): Tekever 123, MilDef 33, Exotrail 22. **Oracle HCM**: Hispasat 35
  (location facet gives countries only). **Recruitee**: Hemeria 33. **d.vinci** list.json: Deutsche Aircraft 22 (apprenticeships included).
  **Rippling**: Forterra 67 (board id from its page), Astra 25 (the API URL its own careers page script reads).
- **Job lists on the firm's own pages** (distinct posting links): Unseenlabs 37 (werecruit), HERP Interstellar 18 job ads,
  Manna 9 (Workable links), Epic 6 (AcquireTM), Diamond 5 (Dayforce links). These are lower-confidence: a page may list only some roles.
- `jobs_by_city`: top 10 city labels, normalised (country/state prefixes, building codes, "(Corporate)", " Area" dropped; RTX labels
  are site codes such as "ANDOVER-AN1 ~ 350 Lowell St", reduced to the city). Base, range and test-site labels are dropped.
  `jobs_early`: Workday student/intern `workerSubType` values; otherwise intern/student/stage/thesis titles (apprenticeships excluded).

## For a human

- **`careers_sitebans.jsonl`** holds Northrop Grumman, Hexcel, Rocket Lab and Isar Aerospace: their own websites' robots.txt bars our
  user agent, so their boards were found by name on the ATS host, not reached from their sites. Round 5 chose not to guess hosts for
  such firms; merge these only if that's acceptable.
- Blue Origin (429 on its site in round 5), Vertical Aerospace (403) and Leidos (careers site 403) are in `careers.jsonl`; their boards
  are on ATS hosts that allow us and are named for the firm.
- Rolls-Royce 540 is the Workday site `professional` only; graduate/apprentice roles may sit elsewhere.
- Helsing: Greenhouse/Ashby boards named Helsing (165 postings) exist but Helsing was barred in earlier rounds; not used.
- Hidden Level "East Syracuse" (3) not added (likely the same site as our Syracuse office).
- Cape Canaveral, Andenes, Kiruna, Canso postings (launch sites) are in `jobs_by_city` only; never pinned.

## Blocked or not read

- An attempt to read Cornerstone (CSOD) boards (Nammo, OHB, Ducommun, Figeac) through their bearer-token search API was refused by
  the session's permission check and dropped; those counts stay null.
- Workable answered 429 ("temporarily throttled") to the slug probe; that lane was stopped (process stopped by PID) and not retried.
- robots.txt disallows us on elmotalent (Quickstep), Ciphr (Martin-Baker), jobs.cz (Aero Vodochody). HiBob's job-ad API answers 401
  (Volocopter, SWISSto12). JS-only lists: Exail, Elixir, Textron, EchoStar, Parry Labs, Zipline, Nara Space, ArkEdge (Notion), WB Group.
- Workday guesses that found no tenant: BAE Systems, Textron, Leonardo DRS, Iridium, Triumph, Sierra Space, Viasat, Teledyne, Kratos,
  GKN/Melrose, Astronics, HEICO, Mercury, Intuitive Machines.

## Not reached

- The slug probe was stopped before its Lever lane (about the first 100 of 239 firms done, in `targets.tsv` order) and Ashby lane
  (restarted from firm 64) finished; Greenhouse, Personio, Recruitee and Teamtailor lanes covered all 239 non-East-Asian targets.
- `dl/robots/` (robots.txt cache, small JSON files) was left in place.
- Most of the ~120 `unknown`-ATS targets (careers pages with no board in their HTML: General Dynamics, Rheinmetall, Fincantieri,
  Elbit, Naval Group, MTU, QinetiQ, Kongsberg, Kratos, Redwire, Saildrone ...) and the Chinese, Japanese and Korean firms (not probed).
- Offices from the big boards (RTX, Northrop Grumman, Leidos, Rocket Lab) were not proposed: primes take offices from their own
  locations pages, and the site-ban firms are held back.
