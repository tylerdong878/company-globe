# Aero round 4, careers2: careers links, job boards, ITAR and offices for the 83 firms added in rounds 2-3 (2026-12-08)

No web searches. Every request went through the brief's `t.py` (copied to `tools/t.py`), via round 2's `tools/net.py` shim
(per-host lock, barred-host list). About 2,360 requests in all; pages were parsed in memory with `python -I` and never saved.
`work/boards/` holds only compact per-posting extracts (title, location labels, office entries, short ITAR snippets) for the six
boards read. `dl/` (the robots.txt cache) was deleted at the end.

## Outputs

- `careers.jsonl`: 54 lines in the `ai_careers_format.jsonl` shape (`checked: "2026-12-08"`), in `targets.tsv` order.
  - 6 have an open-role count from a public API: Greenhouse 5 (Stratolaunch 85, Rocket Factory Augsburg 65, LeoLabs 43, Wing 43,
    Auterion 30) and Ashby 1 (Havoc AI 5). All six boards are linked from the firm's own careers page; none was guessed.
  - 21 have a careers link and a named ATS or job portal with no public count API from the task's list: SuccessFactors (SABCA,
    John Cockerill Defense, FN Herstal), ADP (Kaman, Hidden Level), Teamtailor (MilDef, Exotrail), softgarden (WB Group), d.vinci
    (Deutsche Aircraft), HiBob (Volocopter), Rippling (Blue Water Autonomy), HERP (Interstellar), GreetingHR (Contec), CIPHR
    (Martin-Baker), ELMO (Quickstep), AcquireTM (Epic Aircraft), Comeet (UVision Air), careers.team (Nara Space), Paycom (Red Cat),
    jobs.cz (Aero Vodochody), Exail's own jobs.exail.com.
  - 27 have a careers link only (the firm's own job pages, or a JS page with no board found).
  - 10 have a students link.
- `unresolved.jsonl`: 29 lines, reason in `evidence`.
- `review.jsonl`: 6 update records. `python ../check.py review.jsonl aero` reports 0 issues.
  - 4 `itar` tags: Stratolaunch, LeoLabs, Havoc AI, Auterion.
  - 6 `add_offices` (city pins): LeoLabs Denver and Chantilly; Auterion Dachau; Rocket Factory Augsburg Inverness; Wing Palo Alto
    and Dallas.
  - 2 `set_coords` (address precision, US Census geocoder street-and-number matches): Havoc AI San Diego (5629 Copley Dr) and
    North Kingstown (121 Ocean State Dr), both posting addresses on its Ashby board.

## Method

1. `tools/crawl.py` + `tools/task1.py` (round 2's, check date changed): homepage, careers link, ATS patterns, Ashby/Greenhouse/Lever
   guesses with the 30% naming rule for firms whose careers page showed no ATS.
2. `tools/diag2.py`: ATS hints and job links on every careers page without a board; guessed slugs on Workable, Recruitee,
   Personio and SmartRecruiters (and Ashby/Greenhouse/Lever where the crawl had not guessed), accepted only if 30% of the first 40
   postings or the board's own name named the firm. No guessed board passed (InSpace's Personio `inspace` hit is a US SaaS firm,
   0%). Tried guessed sites for the three firms with no website (Space42 `space42.ai`, Escribano `eme-es.com`): both are
   disallowed by their robots.txt, so not fetched and not used.
3. `tools/fix2.py` -> `work/hand.json` (applied by `tools/assemble.py`): Grob's and SSC Space's careers links pointed back to the
   homepage; replaced by the pages their menus link (`grob-aircraft.com/en/careers.html`, `sscspace.com/career/job-opportunities/`,
   both HTTP 200). Exotrail's careers link moved to its Teamtailor site `careers.exotrail.com`. Dropped two students links that
   were a single posting (Creotech's paid internship) and a news item (Chang Guang's 2027 campus notice).
4. ITAR (`tools/analyze_aero.py` -> `work/itar.json`, then checked by hand):
   - Stratolaunch: the analyzer's 85/85 was inflated by an EEO boilerplate line ("U.S. Citizenship may be required for some
     positions"). Recounted: 50 of 85 postings require the ability to obtain a security clearance; set to 50.
   - LeoLabs: 39 of 43 (ITAR export-authorization or clearance wording).
   - Havoc AI: all 5 postings list US citizenship and a clearance in their requirements (small board).
   - Auterion: 7 of 30 postings say "US citizenship required" (all US roles); its German/EU clearance lines were not counted.
   - Rocket Factory Augsburg and Wing: 0.
5. Offices (`tools/build_review.py`, spec in `work/spec.json`): board office entries or 2+ postings in a city we don't hold. Pins
   reused from our data where the city is held by another firm (Denver, Chantilly, Palo Alto, Dallas), else English Wikipedia
   (Dachau, Inverness).

## Decisions for a human

- **Left out on purpose:**
  - Rocket Factory Augsburg "Shetland Islands" (3 postings, board office 'Rocket Factory Ltd.'): technician and welder roles at
    its UK launch site (SaxaVord, Unst); a launch/test site and not a city, so not pinned.
  - Wing Durham NC (2 postings, one an "sUAS Flight Operator (FTC)" role): could be a flight-test site, so not pinned.
  - Horizon Aircraft: its careers page filters jobs by "Toronto / Kawartha", "Montreal" and "Ottawa", but no posting counts could
    be read, so no offices added.
  - Creotech: job pages say "Warsaw/Cracow, Poland Hybrid"; we hold Piaseczno (next to Warsaw). Not added.
- **Board weight vs. our HQ:** Wing has 30 of 43 postings at its board office "Palo Alto, California"; we hold Mountain View as HQ.
  Palo Alto was added as an office, HQ not moved.
- **Weaker ties:** LeoLabs Denver has one single-city posting plus multi-city ones, but the board names a Denver office.
  Rocket Factory Augsburg Inverness rests on 3 UK-unit postings (finance, HR, test-site lead) without a board office entry.
  Havoc AI's North Kingstown address is in the Quonset Business Park (a civilian business park); we already hold the city.
- **Guessed sites not verified:** `space42.ai` and `eme-es.com` are my guesses for Space42 and Escribano; robots.txt kept them
  unverified.

## Blocked or not fetched

- **robots.txt disallows our agents:** aerospace.koreanair.com, yuzhmash.com, gids.com.pk, ovzon.com, arcadefense.com.tr,
  havelsan.com, yuzhnoye.com, plasan.com, triumphgroup.com, sami.com.sa, space42.ai, eme-es.com; also api.smartrecruiters.com
  (all SmartRecruiters guesses refused), the Personio job hosts, paycomonline.net, ciphr-irecruit.com and greetinghr.com.
- **403:** leonardodrs.com, motorsich.com, amos-spacecom.com. **202 bot challenge:** tecnam.com. **No answer:** israel-shipyards.com
  on some paths.
- **apply.workable.com answered 429** on 136 of 161 guessed-account requests; not retried, so Workable guesses are incomplete.
- Recruitee subdomains answered 503 to robots.txt in places (stayed away).

## Not reached

- Counts for portals with no public API from the task's list (SuccessFactors, ADP, Teamtailor, softgarden, d.vinci, HiBob,
  Rippling, HERP and others above).
- No careers link found: InSpace, KT SAT, Hellenic Aerospace Industry, Héroux-Devtek, FAdeA, Indumil, Israel Shipyards, Loar Group,
  MKE, SpinLaunch, Victek, Zastava Arms. No website and no board: Singularity.
- Office analysis covered only the six Greenhouse/Ashby boards.

## Files

- `careers.jsonl`, `unresolved.jsonl`, `review.jsonl`, `NOTES.md`
- `tools/`: `t.py` (the brief's), `net.py`, `task1.py`, `crawl.py`, `analyze.py`, `analyze_aero.py`, `assemble.py`,
  `build_review.py` (round 2's, dates updated; ITAR quote picker skips "may be required"), new `diag2.py` and `fix2.py`.
- `work/`: `raw.jsonl`, `trace.jsonl`, `crawl_log.txt`, `fetch_log.jsonl`, `diag2.json`, `diag2_out.txt`, `hand.json`, `spec.json`,
  `itar.json`, `office_cands.json`, `analyze_out.txt`, `geo.json`, `boards/` (posting extracts only).
