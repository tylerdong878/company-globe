# ai_cov67, wave 44 (2026-12-25, 12:30-12:41 UTC; stopped early on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 2 records (Unique, Sardine). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 40 rows plus header: all 15 named Q1 2025 leads, Graphite, and the rest of screen20.py's
  AI-flavoured names.
- Web searches: 0 of 2. No barred hosts, no archives, no keys. Pages parsed in memory; only robots files saved
  (dl/robots, kept by t.py).
- Scripts in `work/`: f.py (wave-43 fetch wrapper with refusal file), b.py (home page plus about/company/careers/contact
  pages: JSON-LD and keyword extracts), b5.py (keyword extracts from named pages), b6.py (sitemap URL filter), yc.py
  (YC profile check), w.py/w1.py (writer), rj.py (rejections). Extract logs: b1-b4, c1-c2, d1-d4, e1, g1, s1, yc .txt.
- Background processes: the extract scripts ran detached (first two were PIDs 1870 and 1872; I did not record the PIDs
  of the later ones). All had exited before wrap-up; a process check at 12:40 UTC found none still running.

## Refusals met
- www.perfect.io redirected to www.atom.com/name/Perfect.io (a domain marketplace), which answered HTTP 403. The
  domain was put in work/refused.txt and got nothing more. perfect.io is not the firm's site.
- No other refusals. Every other host answered 200 or 404.

## Sources and reliability
- Firms' own sites (read 2026-12-25): reliable for founders, offices, founding year and firm-stated totals.
- FinSMEs WP REST titles and excerpts (wave-43 file work/fin.jsonl, Q1 2025): round size, date and HQ city.
- Epoch all_ai_models.csv (epoch.ai/data, 3,746 rows): none of the leads is credited with a model.
- YC company pages: all 16 slugs I tried answered 404 (none of these firms is in YC under those slugs).
- Unique: about-us "100+ team members", 5 offices (Zurich, Berlin, New York, London, Singapore); team page "more than
  100 employees" in Zurich, New York, London, Berlin, Milan and Singapore, Manuel Grenacher CEO/Founder, Michelle
  Heppler CCO/Co-Founder, Andreas Hauri CTO/Founder; 2022 press post: founded 2021 by Grenacher and Hauri, $12M seed;
  privacy policy: Unique AI AG, Stockerstrasse 34, 8002 Zurich (geo.admin.ch address match 47.367035, 8.535231) and
  Unique Applications Inc., c/o Industrious, 776A 6th Avenue, New York 10001 (Census Public_AR_Current matched
  "776 6TH AVE", 40.744963, -73.991215). Series A $30M (Feb 2025). Employees left null (floor).
- Sardine: Series C post (sardine.ai/blog/series-c-announcement, by Soups Ranjan, 2026-02-11): "When we founded Sardine
  in 2020"; "$70M Series C ... led by Activant Capital, bringing our total raised to $145M". Careers: "Our team of 200+
  spans over 20 countries" (notability met; employees null as a floor).

## Borderline calls for a human
- Sardine, HQ: the firm is remote-first ("Work from anywhere"). Its privacy policy's contact address, SardineAI Corp.,
  382 NE 191st St #58243, Miami FL, is a mailbox number, so I did not use it. The HQ is San Francisco (city pin), from
  FinSMEs 2025-02-11 ("San Francisco, CA-based"). Please confirm.
- Sardine, scope: fraud, AML and credit-risk platform, AI/ML-based since 2020, now "agentic risk platform". Written as
  applied_ai like Feedzai, which is already in known_ai. Wave 43 rejected it from the excerpt alone. Founders are
  empty: Soups Ranjan writes "we founded Sardine" but no page names the founders.
- Unique, naming: written as "Unique" with aliases Unique AI AG / Unique AG / Unique AI. The New York pin uses the
  Census match for 776 (the source says 776A, a coworking "c/o Industrious" address).
- VideaHealth: dental AI is in scope (Overjet and Pearl are in known_ai). It was rejected only because its site gives
  the $20M and $40M rounds separately, with no total and no staff figure.
- Graphite: rejected as a developer tool that added AI. Its site map lists a "graphite-joins-cursor" post (the post is
  404 on graphite.com, so I could not read it). If it was acquired, it belongs under Cursor/Anysphere anyway.
- Music AI (Moises) builds its own audio models. It was rejected because it states no total and no staff count.

## Not reached
- Total-funding or headcount checks for Auditoria.AI, Regie.ai, Freed and Atomicwork beyond the pages listed in
  rejected.tsv. Their press pages or Series announcements might state a total. Regie.ai's Series B release was not
  found.
- Any offices from job boards (Ashby/Lever/Greenhouse) for the rejected firms (not needed once rejected).
- Q1 2025 posts not in the "X Raises/Secures..." title form, and rounds under $20M (same gap as wave 43).
