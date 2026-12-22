# Wave 11, ai_careers4: open-role counts for AI targets still missing one (2026-12-17 UTC)

Web searches: 0. Every request went through `tools/t.py` (robots.txt first, 1.1 s per host). API answers and pages
were parsed in memory with `python -I`; `work/` keeps only compact extracts (guess hits, counts, vet results).

## Method

1. **Wave 10's unvetted hits** (`tools/vet.py`, `tools/namechk.py`, `tools/count.py` copied from prior-tools):
   for each hit, the firm's homepage and careers paths were loaded (robots-aware) to look for a board link, then
   the share of postings naming the firm was measured and the full board counted.
2. **Slug guesses from firm ~135** (`tools/g11.py`, a copy of wave 10's `g10.py`): targets.tsv was regenerated
   since wave 10 (its 13 kept firms are gone), so positions shifted; the run starts at index 135 of the filtered
   list (wave 10's 15 late-hit firms removed) to overlap rather than skip. Greenhouse, Lever and Ashby only
   (SmartRecruiters' API robots.txt disallows `*`, see wave 10). Self-stops at 00:50 UTC.
   - Ashby answers a missing board with a 404 'Not Found' body, logged as a JSONDecodeError: harmless noise in `work/g11.jsonl`.
   - Result: the run finished all 69 firms on all three hosts by 00:41 UTC. Greenhouse and Lever found nothing; Ashby
     found Reactor, Siro, Snowflake AI Research, Wabi and World Labs (only World Labs kept, see rejected.tsv).
3. **Careers-page host scan** (`tools/hosts.py` from prior-tools, then `tools/scan2.py`, which also reads the linked
   board's API): 29 hand-picked 'no count' careers pages, then the other 76 'no count / unknown' pages outside China,
   Japan and Korea. Found boards on Essential AI, Moonvalley, EvenUp (Ashby links whose posting API answers 404),
   Superhuman (Greenhouse 'grammarly', 0 jobs), Lightricks and Corma (no working slug) and Surge AI (kept: its page's
   own script loads Ashby 'surge-ai'). The second pass of 76 pages found no further board links.

## Outputs

- `careers.jsonl` (dated 2026-12-17):
  - Arena: ashby 'arena', 21 (linked from https://arena.ai/careers; all postings name Arena). City label is the
    board's own 'SF Bay Area'.
  - Gumloop: ashby 'gumloop', 8 (all name Gumloop; its careers page lists roles in its own table, no board link).
  - Horizon3.ai: ashby 'horizon3ai', 184 (all 184 name Horizon3 or NodeZero; horizon3.ai answers 403 to every
    page, a bot check, not a robots.txt ban, so `careers_url` is null). 115 of the 184 are remote.
  - World Labs: ashby 'worldlabs', 8 (all name World Labs). Repeats its existing line (AMD careers link).
  - Surge AI: ashby 'surge-ai', 36 (35 remote, 1 San Diego). Round 12 dropped this count because only 1 posting says
    'Surge AI'; this round found the careers page's own script fetching the Ashby API with slug 'surge-ai', so the
    board is linked from the firm's page. Repeats its existing line (students link kept).
- `review.jsonl`: Horizon3.ai offices Washington DC (9 non-remote postings) and Chicago (4); Gumloop Vancouver
  (2 postings with 'Vancouver Office' as second location). City-centre pins from English Wikipedia pages
  (Washington and Chicago from the page's wgCoordinates, Vancouver from its infobox geo span).
- `rejected.tsv`: every hit checked and left out.

## Decisions for a human

- **World Labs**: our data has AMD as parent and worldlabs.ai's 'Join Us' goes to AMD's careers search; the Ashby
  board is not linked from the site but is live with 8 postings that all name World Labs. Kept on the 60% name rule;
  drop it if the board is a leftover from before the acquisition.
- **Horizon3.ai** passes the name rule with 100% but its site could not be loaded (403), so the board's link was not seen.
  Most Washington DC/Chicago postings carry no workplace type (Ashby `isRemote` false); treated as on-site.
- **Gumloop Vancouver**: both postings are primarily 'San Francisco Office' with 'Vancouver Office' as an option.
- **DevRev**: Greenhouse 'devrev' has only 2 postings (Bangalore, Mumbai), both naming DevRev; left out as unlikely to be
  its main board. devrev.ai answered 429, so its careers page was not seen.
- **Arcade**: ashby 'arcadeai' (5) never names arcade.dev; left out, like round 13's 'arcade'.

## Robots bans met this round (firm sites bar AI crawlers, so they stay out)

laurel.ai, reactor.inc, wabi.ai.

## Not reached

- Workday-keyword pages (Leena AI, Neysa, Pibit.ai) were not followed up; the keyword may be page text, not a board.
- 'No line' targets without a careers URL beyond the slug guesses (126 firms) had no careers-page scan.
- Chinese, Japanese and Korean job systems (zhiye, Moka, Feishu, greetinghr, Talentio and others) still have no count path.
