# aero_cov8 (wave 22) notes

I started at 11:26 UTC. The coordinator moved the deadline from 12:05 to 11:35, so this run was about 9 minutes long. Everything was fetched through tools/t.py on 2026-12-19. I used 0 of 4 web searches.

## What was done
- I ran the batch of names that wave 20 had prepared (about 300 space, drone and defense-tech names) against every known_*.tsv (names and aliases) and the prior rejected files. The script is work/names.py.
- About 85 names were neither held nor rejected. Many of them are defunct, small, or part of a firm we hold.
- I read en Wikipedia for 18 of them. Wikipedia returned 429 (rate limit) for most of those titles. I did not retry beyond one backoff.

## Records
- See raw.jsonl. The only candidate that clearly qualifies is **Aeronautics Defense Systems** (Yavne, Israel). en Wikipedia gives:
  - founded 1997 by Zvika Nave, Moshe Caspi and Avi Leumi
  - 600 employees (2015)
  - owned by Rafael, which we hold, but it still trades as a distinct brand (Orbiter UAVs)
  - website aeronautics-sys.com
- I left `employees` null because the only figure is from 2015. Notability rests on that dated figure.
- **For a human:**
  - Category: I chose aircraft (drones). defense_prime or defense_tech may fit better.
  - Should it be listed separately from Rafael at all?
  - If the Yavne pin got a 429, the firm is in rejected.tsv with its facts instead of in raw.jsonl.

## Not reached (leads for the next round)
- **The four own-site leads:** Origin Robotics, Delian Alliance, Theseus and Twenty Technologies. Their domains are still unknown, and one web search would find them.
- **Already rejected in wave 17 with reasons:** Easy Aerial and Darkhive. I did not re-check them.
- **Candidates that may meet criterion 1 (listed on an exchange):**
  - AIRO Group (Nasdaq: AIRO)
  - Starfighters Space (its en Wikipedia page exists, but I parsed no infobox from it)
  - Nordic Unmanned (Euronext Growth Oslo)
- **Wikipedia returned 429 for these titles. Retry them:** REGENT, Radia, MARSS, Elistair, Supernal, Hypersonix, Flytrex, XPeng AeroHT/Aridge and Air Space Intelligence.
- **Unheld names to check next:** Robin Radar, Tytan Technologies, EarthDaily Analytics (rejected twice already; no figures found), constellr, Aldoria, Magdrive, Atomos, Kayhan, Quindar, Venturi Space, Mangata, Skylock, Sentrycs, Germandrones and Donaustahl.
- **Not checked:** STM Turkey headcount, Cummings Aerospace headcount, and USD 50m+ rounds from SpaceNews and Breaking Defense.
