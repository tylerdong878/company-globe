# profiles_aero15, wave 46: notes

Started 09:23 UTC on 2026-12-26 (deadline 10:05). Every fetch goes through work/rf.py (copied from wave 45's
wrapper): curl without -L, each redirect hop re-checked against the DENY list (barred and refusing domains from BRIEF
waves 26-46, now including the wave-46 list), the per-domain refusal memory (work/refused_hosts.tsv, seeded with
wave 45's three entries) and the target host's robots.txt. New this wave: an HTTP 200 HTML page with under 200
characters of text is recorded as a refusal and the domain gets nothing more. Redirect code tested on one URL first
(http://www.renk.com/ -> https://www.renk.com/, 200). UA company-globe-research/0.1, 1.1 s per host.

## Processes
- 09:25 UTC: work/cr.py batch b1 (Renk IR, TKMS, CETC, CSSC; work/b1.txt) PID 1967 (timeout 420 wrapper);
  batch b2 (18 younger/smaller firms, founders/founded; work/b2.txt) PID 1968 (timeout 420 wrapper).
- 09:26 UTC: work/wk.py Wikipedia batch w1 (16 titles; work/w1.txt) PID 2175 (timeout 300 wrapper).
- 09:29 UTC: wrap-up order received. b1 (1967), b2 (1968) and w1 (2175) had all ended on their own (checked by PID
  with ps: none running), so nothing had to be stopped. The Magellan/Chemring annual-report download (work/pdfs.py)
  never ran: no web request was sent after the order. No PDFs or page bodies were saved (work/pdf/ does not exist).
  The robots.txt copies in dl/robots were left in place.

## Outcome
- review.jsonl: 0 records. Nothing found this wave was both new and verified: every founder name or founding year
  met on own pages either matched our data already (KP Labs 2016, ThinKom 2000, Radionor 2000, Schiebel 1951,
  Axelspace 2008, GomSpace 2007) or belonged to firms that already have founders (Wingtra, Maris-Tech, NewSpace
  Research, Allen Control Systems), with no founding year.
- rejected.tsv: 30 rows.
- Wikipedia: 16 requests (12 en, 1 pt, 2 pl, 1 it, 1 fr, minus overlaps), no 429s. Web searches: none used.

## Sources and reliability
- Own sites via work/rf.py: reliable where they answered. Wikipedia infobox figures for Chemring (2,716, 2026) and
  Magellan (3,723, 2025) look current but were not traced to the firms' own reports.

## Borderline calls for a human
- Chemring: homepage (read 2026-12-26) 'employing approximately 2,500 people worldwide' vs Wikipedia 2,716 (2026)
  vs our 2,822. The annual reports page is https://www.chemring.com/investors/annual-reports.
- Magellan Aerospace: Wikipedia 3,723 (2025) vs our 3,973. The 2025 reports are listed at
  https://magellan.aero/investors/shareholder-reports/?year=2025.
- Allen Control Systems' Company page says 'ACS was founded by Mike Wior, Steve Simoni and Luke Allen': a human may
  check that our founders list matches it.

## Refusals and blocks met (wave 46)
- renk.com: ir.renk.com answered HTTP 403 -> whole renk.com domain recorded in work/refused_hosts.tsv.
- tkmsgroup.com: ir.tkmsgroup.com answered HTTP 200 with an empty body -> recorded as a refusal (whole domain).
  www.tkmsgroup.com/de/about-us returned 404 (not a refusal).
- foundryrobotics.com: homepage HTTP 200 with an empty body -> recorded as a refusal.
- No robots.txt answer (status 0, stay away): en.cetc.com.cn, en.cssc.net.cn, www.cssc.net.cn, aviointeriors.it.

## Not reached
- Dated headcounts: Renk (refused), TKMS (refused; thyssenkrupp's own 2024/25 annual report might give the
  Marine Systems segment headcount at 30 Sept 2025, not tried), Magellan and Chemring annual reports (stopped by the
  wrap-up order).
- Products: CETC and CSSC (no English host answered robots.txt), Norinco (firearms, skipped), Teledyne, Indra.
- Founders: AutoFlight, Aalyria and BlackSky were skipped (every earlier wave hit dead ends on their sites and
  Wikipedia); Stark's founders are only in the German Wikipedia history section (held earlier). Remaining young
  firms listed in targets.tsv without founders were not reached.
- Founded years: most targets.tsv rows without a year were not reached beyond the firms listed in rejected.tsv.
