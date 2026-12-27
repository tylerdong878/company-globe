# ai_cov73, wave 48 (2026-12-26, 09:57-09:59 UTC; stopped on the coordinator's wrap-up order)

## Outcome
- raw.jsonl: 0 records (none fully verified before the wrap-up). No checker run needed on an empty file; none written.
- rejected.tsv: 6 rows plus the header (Seeq, Gcore, IntelePeer are scope rejections; Gradient AI, Genmo, PayZen are
  "not finished" rows with the facts already read, not final rejections).
- Web searches: 0 of 2 used. No barred hosts, no archives, no keys.
- Scripts in work/: f.py (copied from wave 47 with the wave-48 never-contact hosts added), multi.py, cand.py (FinSMEs
  WP REST name search), grab.py (keyword contexts plus legal/contact/career links). Data: work/cand1.out.
- My edit to drop the bare "ashbyhq.com" entry from f.py's never list (so the allowed api.ashbyhq.com could be read)
  was denied by the session's permission check, as in wave 47. The block stays; no Ashby API reads were made.
- Background process: cand.py (timeout wrapper PID 490, python child PID 492), started from work/. Stopped by PID 490
  at the wrap-up order; both confirmed gone. PID 484 (another agent's f3.py) was seen and not touched.
- Raw downloads: parsed in memory; only robots files are saved, in dl/robots.

## Refusals met
- None. No 403, 429, 202, bot-check or near-empty answers; work/refused.txt was not created.
- genmo.ai/privacy and /terms answered 404 (wrong paths, not refusals); the real pages are /privacy-policy and
  /terms-of-service.

## Sources and reliability
- gradientai.com (who-we-are, leadership-team, contact, careers), read 2026-12-26: reliable for founder, HQ address,
  founded year. Its /news page lists no round text in HTML; its WordPress REST was not tried (wrap-up).
- boards-api.greenhouse.io/v1/boards/gradientai/jobs: 5 jobs (3 Remote, 2 Boston); linked from the firm's careers page.
- genmo.ai (home, about, privacy-policy, terms-of-service): reliable that Genmo Inc. is active and runs Mochi 1/2.
- FinSMEs WP REST excerpts: round size, date and the "X-based" line only.

## Borderline calls for a human
- Genmo HQ: the only address on its own pages is a legal-notice mailing address (2261 Market St STE 5329, San
  Francisco), which looks like a mail drop. City-level San Francisco may be acceptable; a human should decide.
  Home and about pages say members of the team joined Amazon FAR, but the privacy notice was updated 2026-12-16.
- IntelePeer: rejected as AI added to a communications product; it now markets itself as AI-first.
- Gradient AI and PayZen: insurance AI and healthcare-payments fintech; both meet the round bar if a source is read.

## Not reached
- Gradient AI: a source for the $56.1M round (try gradientai.com/wp-json/wp/v2/posts?search=funding after a robots
  check) and its record.
- Genmo: founders (genmo.ai/about.md), a funding total, and the HQ decision above.
- Fetcherr: a stated funding total (offices are in the wave-47 rejected row).
- PayZen: own site (HQ, founders, staff).
- Ujet, finally, Range, Pantheon AI, Vizit, boon AI, Revv: not checked. The FinSMEs REST run was stopped; work/cand1.out
  shows no hits for Gradient AI, and it is unclear whether Ujet or the later names were reached.
- Akur8 and Fortell stay held for a human (not written).
