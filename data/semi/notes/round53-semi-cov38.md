# semi_cov38 wave 58: remaining semiconductor leads (continuation of wv57/semi_cov37)

Started 06:41 UTC on 30 December; told to wrap up at about 06:48 UTC (deadline 07:25). Every request went through
tools/t.py (get()), called from small scripts in scripts/ (copied from wave 57 and repointed at this folder; checked
with grep that no other wave's folder is named). No background processes were started.

## Records written (raw.jsonl)
- Tessolve (foundry_osat; Bengaluru). Own about page (read 2026-12-30): "over 4000+ employees across 12 countries"
  (a floor: employees left null, but it clears the 50-staff bar). Own news post (13 Oct 2026): "Vector Line Capital has
  invested $75 million in Tessolve" (criterion 3 also; no total, so funding_usd_bn null). Board page: Hero Electronix
  "and its subsidiary Tessolve Semiconductor" (parent Hero Electronix). Offices: 15 of the ~25 on its contact page,
  all city pins (several are coworking sites: Indiqube, Smart Works). HUMAN CHECKS: (1) scope: it is a semiconductor
  engineering-services firm (IC design services, test and product engineering, labs, embedded and PCB design); the
  schema excludes consultancies; (2) category foundry_osat for its test and product engineering work, not a production
  OSAT; (3) HQ: own news post calls it "a Bengaluru-based chip design and testing company"; no page found that says
  "headquarters", and which of its four Bengaluru offices is the head office is not stated (city pin, no street);
  (4) founded null (only "22+ years history"); founders empty (the leadership page names only Srinivas Chinamilli as
  co-founder); (5) left out: Makati (an accountant's address), Bhubaneswar, Hubli, Mississauga, Eindhoven/Waalre,
  Hamburg, Garbsen and Lehre (Dream Chip Technologies, its subsidiary) to keep to 15.

## Rejected (rejected.tsv): StarFive, Efinix, Quintauris (notability unproven: no stated headcount or funding total),
Zhuzhou CRRC Times Semiconductor (own site sbu.csrzic.com bars us in robots.txt).

## Sources and reliability
- Own sites: tessolve.com, efinixinc.com (home page is a JS timezone redirect; company pages found via sitemap.xml),
  starfivetech.com (about = /en/index.php?c=category&id=1, contact = ...id=4; these answered, unlike in wave 57),
  quintauris.com. Reliable for addresses and history.
- en Wikipedia: Quintauris infobox only (Tessolve, StarFive, Efinix have no page). 3+ s apart, no 429s.
- TechNode WP REST search for StarFive: empty result.
- Web searches: 2 of 2 used (one Chinese search found CRRC Times Semiconductor's site sbu.csrzic.com, which bars us;
  one restricted to tessolve.com found its "Bengaluru-based" news post).

## Refusals and no-answers met
- sbu.csrzic.com: robots.txt denies us. ctsc.csrzic.com: no answer (status 0) on the second request; not contacted again.

## Not reached
- Innox Advanced Materials (domain not confirmed; needs a segment split showing semiconductor materials as largest),
  YIK, Hanyang Digitech, DIT (robots no-answer or unknown domains in wave 57; not retried), Pentamaster and Allied
  Supreme (2025-26 segment splits not read), SiEn (Qingdao), Xpeedic, UniVista, Will Technology.
- StarFive: a funding total or headcount from a solid source would admit it (its HQ and offices are on its contact page).
- Efinix: a headcount or funding total would admit it (HQ Cupertino; offices Toronto, Unterschleissheim c/o ACU GmbH,
  Tokyo, Hong Kong, Penang).

## Process
- Raw downloads: work/pg.jsonl (page-text extracts) deleted at the end; dl/ holds only t.py's robots cache.
