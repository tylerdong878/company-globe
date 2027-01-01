# aero_cov10 (wave 24) notes

Started 12:03 UTC, deadline 12:09, so about 6 minutes. Fetched through tools/t.py on 2026-12-19. 0 of 3 web searches used.

## Records (raw.jsonl)
- **constellr** (Munich). Its press release of 10 Feb 2026 (constellr.com/article/constellr-secures-eu37-million-series-a-funding-...) says a EUR 37M Series A "brings total funding to 75 million". That meets criterion 3 (USD 50m+ total, round since 2023). Offices: HQ Planegger Str. 13, Munich, and Freiburg (from /company). Berlin, Brussels, Toulouse and Washington, D.C. come from the footer's "Find us in" list.
  - For a human: the 75 million total has no currency in that sentence (the round is in EUR). funding_usd_bn is left null, not converted.
  - For a human: pins are city centres I entered by hand (precision city), not geocoded. The four footer cities may be small or sales-only offices. Drop them if a footer list doesn't count.
  - employees, founded and founders are null or empty: not stated on the pages I read. CEO Max Gulde is not called a founder.

## Rejected / undecided (rejected.tsv)
- Magdrive: robots.txt on both magdrive.co.uk and magdrive.com denies us. Leave it out.
- Sentrycs: the home page states no figures. /about-us and /company give 404. /news/ calls it "Ondas' Sentrycs", so it is now part of Ondas Holdings, which no known_*.tsv holds. Ondas Holdings: www.ondas.com robots.txt denies us (12:05 UTC), so it is left out (rejected.tsv). Whether Sentrycs still counts as its own brand under criterion 4 is not decided.

## Not reached (leads for the next round)
- origin-robotics.com, delian.ai, theseus.us (domains known; no figures found in wave 23).
- Tytan, Aldoria, Atomos, Kayhan, Quindar, Venturi Space, Mangata, Skylock.
- Everything in prior-notes-wave23.md's "Not reached" list.
