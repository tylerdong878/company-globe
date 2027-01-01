# profiles_aero12, wave 43: notes

Started 08:13 UTC on 2026-12-25 (deadline 08:35). The coordinator told me to wrap up at about 08:17 UTC; I sent no web
request after that, stopped my about-page script (PIDs 1948 timeout wrapper and 1951 python, stopped by PID), and deleted
the raw robots.txt copies in dl/robots. work/*.jsonl hold only short extracts. No web searches used.
Every fetch went through tools/t.py (robots-aware, 1.1 s per host, UA company-globe-research/0.1) wrapped by work/rf.py,
a refusal memory (refused_hosts.tsv) that blocks a whole registered domain after a 403/429/430, any 202 or a short
bot-check page, plus a DENY list of the hosts the brief bars; it is checked before every request.

## Outcome
- `review.jsonl`: 0 records. Nothing new was verified in the time available.
- `rejected.tsv`: 33 rows.

## What was done
- Ran the Wikipedia pass wave 42 queued (30 titles, one request per 3.6 s, no 429s). Infoboxes mostly repeat what we
  already have (founded years, Epic Aircraft 475, Griffon 121) and name no founders. 13 titles are 404s at the guessed
  title; BlackSky's title is a disambiguation page and Wingtra's is about the WingtraOne aircraft.
- Fixed the lead extraction (Wikipedia's Parsoid HTML puts attributes on <p>) and re-read 10 leads: no founder names.
- Started the own-site about/press pass (work/ab.py, from wave 42) on 36 large firms wave 42 had not covered; 17 had
  finished when I stopped it. I did not review those extracts (work/ab1.jsonl).

## Borderline calls for a human
- AAC Clyde Space: Wikipedia infobox says founded 2019 (merger of ÅAC Microtec and Clyde Space); we have 2005.
- MD Helicopters: began 1947 as a Hughes unit, MD Helicopters name from 1999; which year counts is a project call.
- UVision Air: Wikipedia infobox 300 employees (2025) without a citation; not written.
- Ducommun: Wikipedia lead "approximately 2,500 employees" undated; we have 2130.
- Many of the biggest targets (AVIC, RTX, Airbus, Lockheed Martin, Safran, Leonardo, HII, L3Harris, MBDA, KNDS, ...)
  lack founders because they are state groups or merger products; founders should probably stay empty for them.
  General Atomics and Sierra Nevada Corporation are exceptions worth a Wikipedia infobox read (not done).

## Refusals and blocks met
- www.safran-group.com: HTTP 403 on the home page at about 08:17 UTC; marked, nothing more sent.
- Polska Grupa Zbrojeniowa's site: robots.txt bars us; nothing fetched.
- China Aerospace Science and Industry Corporation: robots.txt gave no answer (status 0); stayed away.
- No Wikipedia 429s.

## Not reached
- Review of work/ab1.jsonl extracts (Bharat Electronics, AVIC, Aselsan, Ukrainian Defense Industry, Hensoldt, QinetiQ, HII,
  KAI, Airbus, Lockheed Martin, Munitions India, AIDC, L3Harris, Fincantieri).
- Not fetched at all: RTX, Leonardo, GE Aerospace, Honeywell Aerospace, Global Industrial & Defence Solutions, MBDA, Elbit,
  Naval Group, Turkish Aerospace, General Atomics, MTU Aero Engines, KNDS, ArianeGroup, Kongsberg Gruppen, Navantia,
  Mazagon Dock, Roketsan, Sierra Nevada Corporation, Colt CZ Group.
- Wikipedia: General Atomics and Sierra Nevada Corporation founders; better titles for the 404s (Red Cat, Sidus Space,
  XTEND, Stark, AutoFlight, Aalyria, ThinKom, Electro Optic Systems, Kinéis, INVISIO, Scanway, Radionor, Unusual Machines,
  Quickstep); BlackSky's firm page (likely "BlackSky Technology").
- Everything in wave 42's "Not reached" lists for founded, founders and products remains open.
