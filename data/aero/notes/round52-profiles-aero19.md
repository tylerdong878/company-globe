# profiles_aero19, wave 52: notes

Started 12:43 UTC on 2026-12-27 (deadline 13:00, about 17 minutes). All fetches through tools/t.py get().

## Processes
- 12:46 UTC: work/yr.py on work/u1.txt (37 IR/about/news URLs, 15 firms), foreground, timeout 150.
- 12:47 UTC: work/hl.py (home page -> up to 4 about/company/history/investor links -> year grep) on 12 firms, foreground, timeout 150.
- 12:48 UTC: 2 web searches used (Sidus Space founding, Quickstep history); fetching the pages they pointed to.
- 12:48 UTC: Samyang Comtech (untried; missing founders and products): home page and product links read in a foreground script.
- 12:46 UTC: work/hl.py rerun (fixed a link-filter bug on mailto/tel links) on 8 firms. All runs foreground; no background process started, none left.

## Approach
- Started from wave 51's "Not reached" founded-year list. Tried each firm's investor pages (Q4-hosted IR sites have a
  company-information/faq page that states incorporation dates), then home page -> about/company/history/investor
  links with a founding-year grep (work/yr.py, work/hl.py; results in work/y1.jsonl, work/h1.jsonl, work/h2.jsonl).
- Then listed targets.tsv firms named in no prior file (64; most already have founders, products and founded and are
  in targets only for a missing headcount). Read Samyang Comtech (missing founders and products): nothing usable.

## Sources and reliability
- Both records come from the firms' own pages (Sidus Space investor FAQ; Quickstep news post), quoted in reason with
  read date. Reliable.

## Borderline calls for a human
- Beyond Gravity: own 17.12.2026 release says the space business has operated 'under the Beyond Gravity brand since
  March 2022' (RUAG unbundling decided 2018, separation 1 Jan 2020). Not written (brand launch of a renamed unit, like
  Lyntris); a human may choose 2022.
- Red Cat Holdings: its own investor FAQ gives 1984 (incorporation of the shell Oravest International), renamed
  TimefireVR in Nov 2016 and Red Cat Holdings in July 2019. Not written; a human may choose 2016 or 2019, or leave it.
- Sidus Space 2012: the FAQ says it was formed as Craig Technologies Aerospace Solutions LLC on 17 July 2012 and
  reincorporated in Delaware in 2021 (same entity, renamed). Written as 2012.
- Quickstep 2001: "Our genesis as a company was as an R&D business back in 2001" (own 2019 post). Written as 2001.
- Samyang Comtech: products on its site are descriptive (tank special armor, add-on armor kits, ballistic plates and
  helmets), not named products; its 2013 history line mentions 'steel ball filling for Chunmoo missiles' (a munitions
  component) as one development among many armor lines; treated as an armor maker, but nothing was written anyway.

## Web searches (2 of 2 used)
- "Sidus Space founded in 2012 Craig Technical Consulting", limited to sidusspace.com and investors.sidusspace.com:
  pointed to the investor FAQ (fetched, used).
- "Quickstep Holdings composites company history founded", limited to quickstep.com.au: pointed to the
  2019 post 'Quickstep's Expansion into Commercial Markets' (fetched, used) and a 2023 Modern Slavery Statement PDF
  (not fetched).

## Refusals and blocks met (wave 52)
- HTTP 403: tecnam.com (on /, during the 12:48 headcount sweep); t.py wrote it to refused_hosts.txt; not contacted again.
- Barred by barred_hosts.txt (not contacted): dorbit.space, destinus.com, ehang.com, gilat.com, iai.co.il, pldspace.com, tcabtech.com.
- No Wikipedia requests this wave.

## Outcome
- review.jsonl: 2 records (founded: Sidus Space 2012, Quickstep 2001). check.py: 0 issues.
- rejected.tsv: 24 rows (Red Cat and Beyond Gravity founded years held for a human; the rest are dead ends).
- Headcount sweep (work/hc.py) over ~50 untried targets: only floor figures or non-headcounts found (Embention '+180', NextVision 'over 100', Portal '40 to 100'); nothing written.

## Not reached
- Founded years still missing: PDW, Allen Control Systems, NewSpace, Smack, Beyond Gravity, Scanway, Scout AI,
  Aalyria, Rivet, constellr, Blue Water Autonomy, AnySignal, Red Cat (held), plus Maris-Tech (refused us; never contact).
  Next step: Quickstep-style news posts; Beyond Gravity (2022 brand date held, see above); Scanway's Polish investor reports (relacje-inwestorskie page read: no year in the HTML text).
- Founders and products for the remaining targets.tsv firms (mostly state-born primes already tried in earlier waves).
- Employees for the ~60 targets missing only a headcount: not tried.
- 12:48 UTC: work/hc.py (headcount grep: home page + up to 3 about/company/careers/investor links) on the untried targets missing employees (sensitive and state firms skipped), foreground, timeout 120.
- 12:49 UTC: work/nw.py (home page -> up to 6 news/press/blog links -> founding-year grep) on 10 firms, foreground, timeout 120.
- 12:50 UTC: foreground follow-up: Beyond Gravity holding-name release; Rivet newsroom and Blue Water press posts (3 each), founding grep.
- 12:51 UTC: wrap-up. All scripts ran in the foreground and have ended; no process left.
- 12:50 UTC: last foreground batch (work/yr.py on work/u2.txt: Scanway Polish pages, constellr and Aalyria extra paths).
- 12:51 UTC: last batch found nothing (Scanway /o-nas/, /aktualnosci/; Aalyria /careers; constellr extra paths 404). Done; no process left.
