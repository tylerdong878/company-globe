# offices_ai_b (wave 47) notes

Method: reused wave 46's tools (tools/s.py: no automatic redirects, each hop checked against robots.txt, the BRIEF
barred list incl. wave 47 additions, and a whole-domain refusal memory in refused.txt; tools/scan.py: home page, up to
5 linked contact/office/careers/about pages plus /careers and /contact guesses, address-like lines, JSON-LD addresses,
and any Greenhouse/Lever/Ashby/Workday board linked from those pages). apply.workable.com is barred this wave, so
Workable boards were not read. Targets: prior-data/not_reached.txt (174 firms), better-known firms first (order.txt).
Six workers, new firms stopped at 10:00 UTC. Office rule: a city the firm lists as an office, or 2+ non-remote
postings in a city on a board linked from the firm's own site. City pins from ../known_pins.tsv (precision "city").

## Results (wrapped up on coordinator's order, 09:45 UTC; workers stopped by PID 1780-1785)

- review.jsonl: 4 records, 10 added offices (checker: 0 issues).
  - Dataminr: Washington D.C., Denver, London, Dublin, Melbourne, Ottawa, Copenhagen, from the "Our locations" list on
    dataminr.com/company/contact/. Its Workday board also shows 7 on-site postings in Arlington, VA. I took the
    site's "Washington, D.C." wording and didn't add Arlington.
  - K Health: Tel Aviv (2 postings on the Greenhouse board khealthcareers, the minimum).
  - Sema4.ai: Helsinki (EMEA office address on sema4.ai/careers/; city pin, address kept).
  - DP Technology: Shanghai (address on dp.tech/contact; city pin, address kept).
- rejected.tsv: 51 rows (31 checked and left out, 20 barred and not contacted).

## For a human to decide
- Coco Robotics: Ashby on-site postings in San Francisco (3, as secondary locations), Palo Alto (2+1) and Jersey
  City/Hoboken (1+1). These may be delivery-operations markets, not offices. Held.
- Ultromics: the US contact address 3343 Peachtree Rd NE Ste 145-1626, Atlanta, looks like a mailbox suite. Not pinned.
- Replit (1 London Office posting, 2 Japan hybrid with no city) and Iambic (Boston 1+1, UK 1): under the bar.

## Refusals met
- pangram.com: no answer (HTTP 0) on /careers. Logged in refused.txt.
- worldlabs.ai /careers: robots denied.
- krea.ai /careers: blocked by my refusal check.
- No 403s, 429s or bot checks otherwise.
- Barred firms skipped without contact (skipnames.txt): Ayar Labs, Boltz, depthfirst, DevRev, Laurel, Leju Robotics,
  LiblibAI, Manus, Megvii, Meshy, Midjourney, Outrider, Reactor, rinna, Stockmark, EngineAI, Nano-core Chip,
  HiDream.ai, Deemos (hyper3d.ai), Parallel Systems (its news pages refuse us; I skipped the firm to be safe). Also
  X Square Robot (x2robot.com).

## Not reached
- scanned_unreviewed.txt: 95 firms the scan read before the stop that I didn't review. Their raw extracts (addresses,
  job-board location counts) are in scan_0..5.jsonl, so the next wave can review them without fetching again.
- not_reached.txt: 24 firms that weren't scanned at all.
