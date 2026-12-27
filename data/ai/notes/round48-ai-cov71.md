# ai_cov71, wave 46 (2026-12-26, 09:23-09:31 UTC; stopped on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 1 record (Globality). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `review.jsonl`: none written (Atomicwork's founding year was not found; see below).
- `rejected.tsv`: 15 rows plus header.
- Web searches: 0 of 2. No barred hosts, no archives, no keys. Pages parsed in memory; only robots files saved (dl/robots).
- Scripts in `work/`: f.py, scr_q1.py, geo.py, kx.py, sm.py (copied from wave 45: refusal memory by whole domain, barred
  list, no automatic redirects), fx.py (sitemap-driven keyword/JSON-LD extract), yx.py (founding-year extract),
  fin3.py (FinSMEs WP REST, Q3 2024), w_out.py (writer). Data: work/fin3.jsonl (1,500 Q3 2024 posts from search "AI",
  2024-07-17 to 2024-09-30), work/fx_out.txt (extract lines).
- Background processes: fx.py (three runs) and kx.py (two runs) finished by themselves. fin3.py (timeout wrapper PID
  2221, python child PID 2223) was stopped by PID 2221 at the wrap-up order (page 14 of the search, 2024-07-17
  reached); both PIDs confirmed gone. Nothing else left running; nothing else killed.

## Refusals met
- robinai.com: robots.txt bars us (ROBOTS_DENY on / and /about-us). No data.
- www.play.ai: robots.txt bars us (ROBOTS_DENY on /). No data.
- www.evoluteiq.com: HTTP 202 on the home page (refusal). Domain put in work/refused.txt; nothing more sent.
- No other refusals. (fixify.com's sitemap listed a page with "linkedin" in its URL; the barred-list filter skipped it.)

## Sources and reliability
- Firms' own sites (read 2026-12-26): reliable for founders, offices and firm-stated totals.
- FinSMEs WP REST titles and excerpts: round size, date, HQ city.
- Globality: about page (Joel Hyatt "Co-Founder & Chairman", Lior Delgo "Co-Founder & Vice Chairman"; "pioneered the
  use of AI to transform enterprise sourcing and procurement"); contact page (HQ 395 Page Mill Road, Palo Alto CA
  94306; London Office LABS 90 High Holborn WC1V 6LJ; Bozeman Office 219 N 19th Ave, MT 59718); news post 2021-01-19
  "brings Globality's total funding to $310.3 million"; FinSMEs REST 2024-10-22 "$47M in Series D-1 and Series D-2".
  Coordinates are city pins from ../known_pins.tsv (geocoding not run because of the wrap-up order).

## Borderline calls for a human
- Globality, scope: AI-driven sourcing and procurement platform for services, AI-based since its founding (about
  page). Zip (procurement software with AI added) was rejected in wave 45; Globality was written because AI matching
  is its core product. Please confirm.
- Globality, funding: the last stated total is $310.3M (January 2021); the October 2024 $47M round came later, so the
  total is a floor: funding_usd_bn null, figures in funding_note. FinSMEs calls the 2024 round "Series D-1 and D-2"
  although the 2021 round was a Series E.
- Globality, founded: null. Only relative phrases were found ("founded just over three years ago" in a 2019-01-21
  post; "founded five years ago" in 2021) and a "©2015 - 2026" footer; a human may set 2015 from a dated source.
  Employees not found.
- Neara was rejected on scope (3D simulation and analytics for power networks) even though its own release states
  total funds of about AUD 180 million; please overrule if AI is judged its core.

## Not reached
- Atomicwork founding year: about, founding-team (2022-12-02) and seed (2023-09-05) posts give no founding year; no
  review line written.
- Q4 2024 USD 20-50m rounds not checked: Range, Pantheon AI, Vizit, boon AI, Revv.
- Q3 2024 USD 50m+ rounds (FinSMEs REST pulled 2024-07-17 to 2024-09-30; 2024-07-01 to 07-16 not pulled). AI-related
  titles screened as new but not checked: HPC-AI Tech ($50M Series A, 2024-09-30), Akur8 ($120M, ML insurance pricing,
  scope check), Gradient AI ($56.1M, insurance AI), Protect AI ($60M, AI security; check acquisition status), PayZen
  ($232M, healthcare fintech), IntelePeer ($140M, communications), Ujet ($76M, contact center), finally ($50M, finance
  suite), Seeq ($50M, industrial analytics: likely out), Outpace Bio and Brenig Therapeutics (biotech), Gcore
  ($60M, edge cloud). Superluminal Medicines' host is barred (wave 42). The full screen: `python -I work/scr_q1.py
  work/fin3.jsonl raise`.
