# figures_ai3, wave 25 (founded first, then headcounts, AI firms)

Started 03:07 UTC, deadline 03:23. No web searches used.

## What was done
- `scripts/wikif.py` + `scripts/mkwiki.py`: re-read the wave-22 Wikipedia infobox captures (`prior-output-wv22-figures_ai-wiki_out.jsonl`,
  no new Wikipedia requests) and took the infobox "Founded" year for 15 firms whose article title matches the firm. Vinci was
  rejected (the article is the French construction group).
- `scripts/scan.py`: robots-aware scan (tools/t.py, 24 threads, 320 s cap) of homepage, /about, /about-us, /company for the 352
  independent targets that had no founded record in waves 22-23 (barred hosts skipped). Unlike earlier waves it looks at page
  TEXT for "Founded in YYYY" / "established in YYYY" (not co-founded) and team-size phrases. Output `scan_out.jsonl`.
- `scripts/an.py` lists hits; each hit was read by hand and written via `scripts/rec.py` from decision files `scripts/dec*.txt`
  (F = founded, E = employees, R = rejected with reason).

## Sources and reliability
- Founded from the firm's own page text ("X was founded in 2019", "Founded 2022"): firm's own statement, good.
- Founded from Wikipedia infobox: good for well-known firms; no citation check (founded, not a headcount).
- Headcounts: only the firm's own undated team-size statements ("100+ employees", "team of 400+ engineers", "roughly 100 team
  members"), recorded as N and dated by read date 2026-12-20.

## Borderline / for a human
- Etched 400 ("We're a team of 400+ engineers"): counts engineers; total staff may be higher.
- Deep Origin 100 ("Our team of 100+ scientists"): counts scientists; total staff may be higher.
- Deep Genomics 100 ("roughly 100 team members").
- Lightning AI: own site says "Founded in 2023 and backed by the Navigation Fund", which looks like Voltage Park's history after the
  merger; not recorded. Lightning AI's own founding (as Grid.ai, 2019) needs a source.
- Recursion: founded 2013 from its own timeline ("November 5, 2013 Recursion is founded"); headcount 580 from "team of ~580
  Recursionauts" on /team (undated). Recursion is Nasdaq-listed; a human may prefer its annual-report figure.
- Langboat: own page "Founded in June 2021 in Beijing"; the same pages also matched 2010 and 2019 (probably bios), so 2021 was
  taken from the explicit company sentence only.
- Vinci: Wikipedia infobox match was the wrong company (rejected); founded 2023 taken from getvinci.ai's own team page instead.
- Phaidra 100 ("100+ team members" stat block on /careers), Tutor Intelligence 160 ("Our team of 160+"), Collaborative Robotics 130
  ("team of over 130 employees"), Qdrant 100 ("100+ employees"): firm-stated N+ figures, undated.
- Wikipedia-infobox founded values (15) were captured in wave 22 and not re-fetched; "hasdom" was false for most because the
  saved infobox text was truncated before the website line, so identity rests on title, HQ and industry.

## Second pass
- `scripts/scan2.py`: same text scan on /our-story, /story, /team, /history, /careers, /en/about, /about/ for the 321 firms with no
  founded hit in pass 1 (230 s cap). Output `scan2_out.jsonl` (319 firms written when the run was wrapped up).

## Not reached
- About 300 independent targets still have no founded hit on any of the 11 paths tried (sites built with client-side JS show no
  text to curl). Divisions (targets with a parent), Companies House for UK firms, cninfo / yuho annual reports (Appier, Chinese
  A-shares), Korean firms, and new Wikipedia lookups were not attempted this round.
- No headcount was dated by the source; all are "read 2026-12-20".
