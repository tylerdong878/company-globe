# Wave 10, ai_careers3: open-role counts for AI targets with no careers line or no count (2026-12-16)

Web searches: 0. Every request went through `tools/t.py` (robots.txt first, 1.1 s per host). Raw pages and API answers
were parsed in memory with `python -I`; `work/` keeps only compact extracts (guess hits, counts, host lists).

## Method

1. **Slug guesses** (`tools/g10.py`, one thread per API host): 232 targets after dropping barred firms, Chinese
   job-system hosts (Feishu, Moka, zhiye, hotjob, .cn), divisions of big groups and Hugging Face profiles. Up to three
   slugs each: the website's domain stem, the compacted name and the hyphenated name (round 11 used name slugs, so the
   domain stem is the new part). Hosts: Greenhouse, Lever, Ashby and SmartRecruiters.
   - **SmartRecruiters' API robots.txt disallows `*`** (it allows only LinkedInBot), so no SmartRecruiters request was
     made. It is a dead end for later rounds.
   - A guessed board is kept only if 60%+ of its postings name the firm (name or domain) and its cities fit the firm.
2. **Careers-page host scan** (`tools/hosts.py`): 18 bigger targets' careers pages, listing outside hosts and
   job-system keywords in the HTML. This found Comeet on AI21 Labs and UVeye, a Workable widget on Deep Origin,
   Talentio on Preferred Networks, Jobylon on Einride, greetinghr on Rebellions and job-shop on NEURA Robotics.
3. **Comeet** (`tools/p2.py`): the company UID and token are in the careers page's HTML; the count is from
   `www.comeet.co/careers-api/2.0/company/<uid>/positions` (robots.txt allows it).
4. **Counts** (`tools/count.py`): full posting lists; `jobs_early` uses round 11's title rule; `jobs_by_city` is the
   top 10, one count per city per posting, multi-location labels split, remote labels as "Remote", country labels
   kept as the boards give them.

## Outputs (stopped early on the coordinator's wrap-up call, 04:12 UTC)

- `careers.jsonl`: 13 lines dated 2026-12-16, each repeating the firm's current line (Niantic Spatial had none) and
  adding ats, slug, `jobs_total`, `jobs_early`, `jobs_by_city` and evidence. 12 were "no count" firms, 1 "no line".
  - Guessed boards kept (100% of postings name the firm): Nebius (greenhouse, 331), Parloa (ashby, 36), Augury
    (greenhouse, 9), Phaidra (greenhouse, 8), PhaseV (greenhouse, 11), Niantic Spatial (ashby, 15).
  - Boards linked from the firm's own page: Gray Swan AI (ashby 'Gray Swan AI', 17), AI21 Labs (Comeet, 2), UVeye
    (Comeet, 17), Novee (Comeet, 10), Deep Origin (Workable, 3), Pathos AI (Rippling, 6), Dream (37 Comeet position
    links on its own jobs page, no city split).
  - Augury, Phaidra, PhaseV and Niantic Spatial counts come from the guess run's first read (city labels normalised
    offline); the others from a full read.
- `review.jsonl`: 1 record (PhaseV, Cambridge MA office, city pin with the posting address). Checker run below.
- `rejected.tsv`: guessed boards and pages left out, and office candidates not added.

## Decisions for a human

- **Nebius**: the board is not linked from nebius.com (its careers page links Comeet 'tripleten'), but all 331
  postings name Nebius. Its Palo Alto (4), Chennai (4) and Hyderabad (4) postings could be offices; data-centre sites
  were left out.
- **PhaseV**: 5 postings give One Broadway, Cambridge MA, while we hold Boston as HQ. It may be the same office.
- **Niantic Spatial** has no `careers_url` (the board was guessed; its site was not checked for the link).
- **Dream**: the count is unique position links on its own Webflow jobs page.

## Not reached

- The slug-guess run was stopped at about firm 150 of 232 on Greenhouse/Ashby (Lever logged no hits); the
  remaining smaller targets were not guessed. Any later hits printed as UNVETTED were not used.
- SmartRecruiters is closed to us by robots.txt. Talentio, Jobylon, job-shop, TeamMe, Feishu and greetinghr have no
  count path.
- **Unvetted guess hits** (found after the last review, not used; check before adding): Gumloop ashby 'gumloop' (8,
  all name it), Arena ashby 'arena' (21), Boltz ashby 'boltz' (12; boltz.com bars AI crawlers, so it stays out),
  depthfirst ashby 'depthfirst' (28; robots ban precedent), Lexroom ashby 'lexroom' (61; robots ban precedent),
  Laurel ashby 'laurel' (6), Meshy ashby 'meshy' (20; meshy.ai robots ban), Q.ANT ashby 'qant' (17, Stuttgart),
  Horizon3.ai ashby 'horizon3ai' (188, 115 name it), Arcade ashby 'arcadeai' (5), Fourier ashby 'fourier' (4),
  DevRev greenhouse 'devrev' (2), Sanctuary AI ashby 'sanctuary' (5, Indian cities: likely another firm), Rylo lever
  'rylo' (8, 0 name it) and Jump ashby 'jump' (3, 0 name it).
- Phaidra's split of "Remote - US/Canada (Eastern or Central Time)" left a stray "Canada (Eastern" label, removed by hand.
