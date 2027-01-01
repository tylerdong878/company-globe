# Semi careers, wave 17 (careers_semi6), 2026-12-19 UTC

No web searches. Every request through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` first).
Started 05:19 UTC with a 05:45 deadline, so this round is short. Scripts: `tools/p1.py`, `p2.py` (Silvaco), `wk.py` (Wikipedia pins).

## Counts found
- **Silvaco 12** (4 interns): the public SmartRecruiters career page careers.smartrecruiters.com/Silvaco1 (linked from silvaco.com)
  is robots-allowed and lists postings grouped by location with counts; earlier rounds had tried only api.smartrecruiters.com,
  which is barred. Offices to review.jsonl: Cairo (6) and Da Nang (2, labelled 'Hai Chau', a Da Nang district).
- **Credo Technology Group 25**: Ashby `credo`, linked from credosemi.com/about-credo/careers/ (page holds jobs.ashbyhq.com/credo);
  all 25 descriptions name Credo. Office to review: Modiin, Israel (10 postings at 'Modiin Office'). Pittsburgh has 1 (not added).
- **Nuvacore 24** (1 new-grad): Lever `nuvacore` found by slug guess (`tools/guess.py`); 24/24 descriptions name Nuvacore, all hybrid;
  cities match our three offices. Review sets website https://nuvacore.ai (nuvacore.com redirects there; we had none).

## Dead ends and borderline calls
- Slug guessing (Greenhouse, Lever, Ashby; `tools/guess.py`, hits in `work/guess.jsonl`) over 49 Western/Israeli/Korean startups and
  small listed firms found only Credo and Nuvacore; Polaris Electro-Optics' Greenhouse slug `polaris` is an empty board (0 jobs, owner unverified).
- zhiye (Beisen) boards (SMIC, Black Sesame, Bestechnic, Awinic, Kunlunxin): portal pages are script-rendered; the Beisen CDN
  scripts (stc-cms.beisen.com, stc.beisen.com) are robots-barred, and a guessed list endpoint `/api/Jobad/GetJobAdPageList` 404s.
- Silvaco jobs_by_city keeps country-only labels ('Any, United Kingdom', 'Multiple, France', 'multiple, India') as country keys.
  Silvaco Da Nang office comes from 2 postings labelled 'Hai Chau' (a Da Nang district): a human may want to confirm.
- Nuvacore careers_url: taken from the 'View open roles' link on nuvacore.ai (falls back to the home page if none was found).

## Not reached (deadline moved to 05:31 UTC)
- Cirrus Logic Workday retry; every other `no count` / `no line` firm. Only ~10 minutes of work this round.
