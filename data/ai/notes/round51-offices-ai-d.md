# offices_ai_d (wave 49) notes

Method: reused wave 48's tools (tools/s.py: no automatic redirects, robots.txt checked per hop, BRIEF barred list,
whole-domain refusal memory in refused.txt, near-empty/bot-check detection; tools/scan.py: home page, up to 5 linked
contact/office/careers/about pages plus /careers and /contact guesses, address-like lines, JSON-LD addresses, and any
Greenhouse/Lever/Ashby/Workday board linked from those pages; tools/mk.py: city pins from ../known_pins.tsv, US Census
geocoder). Office rule: a city the firm's own page lists as an office, or 2+ on-site/hybrid postings in one city on a
firm-linked board. Started offline with prior-data/scan_0.jsonl (wave 48's unreviewed extracts), then scanned the 17
firms wave 48 never reached, then other targets.tsv firms not in a prior rejected file (order.txt).
Two scan workers launched once at ~11:00 UTC (PIDs in pids.txt: 4199, 4201; background task b56gvtzol), new firms stop at 11:36.

## Offline review of prior-data/scan_0.jsonl
- Reach Security: Palo Alto office (contact page address, careers page wording), Census street pin. Written.
- Mind Robotics: 2 on-site Normal, IL postings sit at 100 Rivian Motorway (Rivian's plant): customer site, rejected.
- Nixtla, Nuance Labs, Playground, Radical AI: nothing beyond HQ; rejected.

## Scan review (scan_0.jsonl, scan_1.jsonl; all 207 firms in order.txt read by 11:13 UTC; workers exited on their own)
Written to review.jsonl (checker 0 issues at 11:14):
- Tenzai: Boston (about nine 'Boston, USA' roles on tenzai.com/careers, separate from its remote-US roles).
- ExaWizards: Hamamatsu, Nagoya, Osaka, Fukuoka (Access section of exawizards.com/company/). GSI street pins for
  Nagoya, Osaka, Fukuoka (matched to the 号); Hamamatsu matched only to the 番地, so city pin.
- Neurotechnology: Gurugram (India branch page with its office address). US office is a PMB mailbox: not added.
- Triomics: Bengaluru (4 'India Office' postings on its site-linked Ashby board; posting address is HSR Layout
  Sector 6, which is in Bengaluru, but the posting names no city: a human may want to confirm).
- Emergent: Bengaluru (India operating office on emergent.sh/about-us).
- Kognic: Shanghai and Munich (careers page: "offices in China and Germany"; its news page, 2024-09-28, names the
  Shanghai office and existing Tokyo, US and Munich offices; Tokyo/US not added since the current page omits them).
Slug guesses (tools/guess.py, background, PID in pids.txt): Greenhouse/Lever/Ashby APIs with name-derived slugs for
firms whose pages linked no board; a hit counts only if nearly every posting names the firm.
- Slug-guess results: Flagler Health (Ashby 'flaglerhealth': Vancouver, BC, 2 hybrid postings plus "hybrid offices in
  NYC and Vancouver") and Proxima (Ashby 'proxima', "Proxima (formerly VantAI)": Boston lab, 14 postings; Zurich, 2
  postings with 5-day in-office lunch) written. Neither board is linked from the firm's pages we read; both pass the
  "nearly every posting names the firm" rule. Rejected as same-name boards: Magic ('magic', NYC), Turing
  ('turing', the US Turing), Moonshot AI ('moonshot', Texas). Scout AI's Paso Robles postings are at "our test site":
  not pinned. Sardine's Berkeley postings say "remote-first ... no office": not used.

## Results (wrapped up on coordinator's order, 11:21 UTC)
- review.jsonl: 9 records, 14 added offices (checker: 0 issues): Reach Security (Palo Alto), Tenzai (Boston),
  ExaWizards (Hamamatsu, Nagoya, Osaka, Fukuoka), Neurotechnology (Gurugram), Triomics (Bengaluru), Emergent
  (Bengaluru), Kognic (Shanghai, Munich), Flagler Health (Vancouver), Proxima (Boston, Zurich).
- rejected.tsv: every other firm in order.txt plus the 5 left from scan_0 (checked and left out, or barred and not contacted).
- Background processes: scan workers (PIDs 4199, 4201) and guess.py (PID 10454) finished on their own; guess2.py
  (PID 13101) stopped by PID at wrap-up; one sleep/read task stopped by its task ID.

## For a human to check
- Reach Security: its contact page and careers page point to Palo Alto (445 Sherman Ave Suite 110, "an office in Palo
  Alto"), but the home-page JSON-LD still gives Sunnyvale (our HQ). The HQ may have moved; I left it unchanged.
- Triomics Bengaluru: the posting address is "HSR, Sector 6" with no city named. I took it as Bengaluru's HSR Layout.
- Kognic: its 2024 news also names Tokyo and an unnamed US office. Not added, because the current careers page
  names only China and Germany.
- ExaWizards Nagoya and Fukuoka are shared offices (the page says シェアオフィス).
- Flagler Health and Proxima rest on unlinked Ashby boards whose postings name the firm.
- Mind Robotics: its 2 Normal, IL postings are at Rivian's plant (100 Rivian Motorway). Rejected as a customer site.
- Mailbox or registered-agent addresses not pinned: Neurotechnology US (PMB), Infermedica US (PMB), Xelix US,
  Bay US (Wilmington, DE), Arintra (Austin suite), Daytona, Protege, Hedra, CassetteAI, FASHN AI.
- Office cities that firm pages mention without naming them: Fiddler AI ("Palo Alto and India"), Moore Threads ("nine
  offices"), Tavus ("teams in London and Munich"), DeepJudge, Zhuiyi.

## Refusals met
- api.lever.co gave no answer (HTTP 0, timeout) on https://api.lever.co/v0/postings/modelbesthq?mode=json during guess2.py at about 11:21 UTC. My fetcher logged it in refused.txt and blocked the whole lever.co domain for the rest of the run, so later Lever checks in guess2 were skipped. This may have been a one-off timeout, since Lever answered normally all session; a human should decide whether to list it. No 403, 429, 430, bot check or near-empty page otherwise. Robots denials
  on single paths only: ollama.com /teams/new, all-hands.dev /joinslack, claraanalytics.com /careers. Barred
  hosts were never contacted: jobs.ashbyhq.com careers redirects (Mind Robotics, Trajectory, TypeSafe AI, LanceDB,
  XBOW, OpenHands, Ollama) and apply.workable.com (Nixtla, Sakana AI). Firms whose site is barred were skipped
  without contact (see rejected.tsv).

## Not reached
- guess2.py (more slug variants: domain label, name+"ai", name+"hq") was stopped after 16 of about 124 firms.
- I did not search investor-site annual reports (Moore Threads, Deep Robotics) or JavaScript-only location pages
  (Konan Technology, Fourier, Galbot).
- Firms already in a prior rejected file were left out, as TASK says. Coco Robotics, AMP and the BRIEF wave-49
  holds were not touched.
