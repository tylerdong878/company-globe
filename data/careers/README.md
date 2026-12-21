# Careers links and open roles

`careers.jsonl` holds one line per firm, last line wins (543 firms after round 18): the most prominent firms, all tiered
firms, every crypto firm and round 18's crawl of the rest.
`scripts/build_careers.py` turns it into `data/careers.json` for the app. Checked 2026-11-30, with links for a few more
tiered firms added 2026-12-02; `notes.md` and `recruiting-notes-2.md` have the research notes.

Fields:
- `careers_url`: found from the firm's homepage, and loaded (`careers_status` is the HTTP status).
- `students_url`: the students, campus or early-careers page.
- `ats` and `ats_slug`: the job board behind it (Greenhouse, Lever, Ashby, Workday and others).
- `jobs_total`, `jobs_early` and `jobs_by_city`: live counts from that board's public API.
- `kadoa_jobs` and `kadoa_early`: counts from Kadoa's open quant jobs dataset.

Coverage: 413 firms have a careers link and 151 an open-role count. Round 18 (2026-12-14) gave 145 (`notes-round7.md`
has that round's notes and `rejected-round7.tsv` the firms checked without a result). Round 19 (2026-12-15,
`notes-round9.md`, `rejected-round9.tsv`) added 6 counts from HiBob, Comeet, Homerun and Greenhouse boards linked
from the firms' careers pages: Dymon Asia 22, InCommodities 11, Aspect 8, Final 6, Record 6 and LO:TECH 4. Record's and
InCommodities' are counts of posting links on their own pages, not API totals. Round 12's link check (2026-12-02)
cleared three dead links (Parallax, Barak, Prime Trading) and moved Quantinv's to its working host.

Things to know:
- **Kadoa's data:** https://github.com/kadoa-org/quant-jobs (MIT licence), commit `6f2595e8`, refresh of
  2026-11-27. It has 4,484 postings from 89 firms. Where we also have a job-board count, 49 of 54 firms agree within
  10%. Kadoa counts every role at a firm, not only quant ones.
- **Counts are a snapshot,** and the app says so. Rebuild from a fresh run of the research script to update them.
- **Blocked pages:** Citadel, Citadel Securities and HRT block automated clients (403), so their careers URLs come from
  their own posting links and were not loaded. A 404 link is dropped by the build.
- **Approximate counts:** Man AHL, Man Numeric and Cubist counts are their parent's board filtered by name.
- **Posted pay:** the intern and new-grad pay ranges from the same job boards are in `data/tiers/pay.jsonl`
  (`source: job_board`). The tier list uses the new-grad ranges for research, trading and engineering titles.

## `recruiting.jsonl`: application timing, early programs, interview stages

This file has 139 lines, one per firm that the internship trackers mention: the 103 tiered firms from round 9, plus
36 more from round 10. Round 11 filled gaps for tiered firms. `recruiting-notes.md` and `recruiting-notes-2.md` have
the method and its gaps.

- **`intern_opens`:** the month applications opened for the main quant internships, per internship year, e.g.
  `{"2027": "2026-07"}`.
  - It comes from the commit history of the Northwestern FinTech quant internships tracker on GitHub and from
    snapshots of SimplifyJobs' listings, taking whichever saw the role first.
  - The dates are when a role reached a tracker, so the real opening can be a few weeks earlier.
  - The Northwestern tracker stops in July 2026. Round 11 added later Summer 2027 dates from the first-published
    dates of firms' open postings on Greenhouse, Lever, Ashby and Workable, and from Wayback captures of internship
    pages. Those dates are the latest the opening can have been. Where two sources disagree, the earlier month wins.
  - 81 firms have this field.
- **`newgrad_first_seen`:** the same, for new-grad roles (60 firms).
- **`programs`:** early programs for first- and second-year students, from the firms' own careers pages (20 firms).
  Citadel, Citadel Securities and HRT block automated clients, so their entries are names and URLs only.
- **`interview`:** the interview stages in the firm's own words, from its own site, with no review sites (34 firms). A few borrow a parent's or a sibling
  page's text (Man AHL uses Man Group's; BlackRock Systematic's is BlackRock-wide), and the notes say so.
- **Skipped:** firms whose robots.txt bars AI crawlers were left out: Jump, Virtu, QRT, Da Vinci, Teza, Quantlab,
  Valkyrie and Millennium's campus board. The 22 Chinese firms aren't covered.
