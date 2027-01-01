# figures_tech, wave 22 (headcounts)

Cut short: deadline moved from 12:05 to 11:35 UTC mid-run, so the round only got through about 89 Wikipedia pages and part of an own-site scan.

- Source: en.wikipedia.org /wiki/ infoboxes (work/wk.py parses the 'Number of employees' row and its cited reference). Only 2 figures had a dated citation to an allowed, non-SEC source: The Trade Desk (AdExchanger, 2025-12-17) and ServiceTitan (LA Times, 2024-12-03). Neither cited article was read this round, so a human should confirm both.
- Most big US listed firms cite the 10-K (sec.gov or an IR copy) or barred outlets (CNBC, Reuters, Business Insider, TechCrunch). Those are in rejected.tsv.
- Many infobox employee figures (Cisco, Google, Apple, Dell, Meta, Adobe and others) came back with no parsed reference. Either the citation sits on the year or in a note, or the parser missed it. Not checked by hand.
- The own-site scan (work/site.py: /, /about, /company, and so on, plus JSON-LD numberOfEmployees) was stopped after about 107 of 158 firms. Its hits in work/site.jsonl were not reviewed.
- Leads for next round: anaplan.com/about ('2,000+ expert team members', per prior notes, recorded as 2000 under the N+ rule), harness.io/company/about-us ('1,200+ Employees', per prior notes, recorded as 1200). Both need re-reading with a date. Also review work/site.jsonl hits, and finish the Wikipedia pass for the remaining ~70 firms (work/wk.py resumes from work/wiki.jsonl).
- Nothing was blocked by robots. founded was not filled: every target checked already had it.
