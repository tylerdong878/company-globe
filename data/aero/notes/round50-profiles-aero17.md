# profiles_aero17, wave 50: notes

Started 11:34 UTC on 2026-12-27 (deadline 12:25). Fetches go through work/rf.py (copied from wave 49): curl without
-L, every redirect hop checked against the DENY list (BRIEF waves 26-50 bars and refusals, incl. wave 50's list and
launchfirestorm.com, vannevarlabs.com, victek.co.kr, agon.com), a per-domain refusal memory (work/refused_hosts.tsv,
seeded with wave 49's real refusals only; the 14 XML-sitemap over-flags were cleared as TASK.md says) and each host's
robots.txt via tools/t.py. Near-empty rule now applies only to HTML bodies (not XML with a BOM, JSON, JS, PDF).
Redirect code tested on one URL first: http://teledyne.com/sitemap.xml -> https://www.teledyne.com/sitemap.xml, 200
(a sitemap index, 357 bytes: the wave-49 "refusal" was a small XML file).

## Processes
- 11:37 UTC: work/sm.py batch c1 (the 14 formerly over-flagged domains, work/j1.txt), timeout 480 wrapper PID 2314,
  python PID 2316.
- 11:39 UTC: c1 had ended on its own (PID 2316 gone). work/cf2.py batch c2 (18 firms, founded-year/founder greps, work/j2.tsv), timeout 420 wrapper PID 3164, python PID 3166.
- 11:41 UTC: work/cf2.py batch c3 (13 firms, deeper sitemap reads, work/j3.tsv), timeout 400 wrapper PID 3965, python PID 3968. c2 (PID 3166) had ended on its own by 11:40.
- 11:44 UTC: c3 had ended on its own (PID 3968 gone). work/cf2.py batch c4 (21 startups whose founder lists end in
  'and others' or are empty, co-founder greps, work/j4.tsv), timeout 360 wrapper PID 5362, python PID 5364.
- Teledyne's sitemap children (sitemap0.xml) were read with a short inline script (sm.py's child URLs carried ':443',
  which the crawl could not use); product names came from three teledyne.com pages.

## Refusal memory this wave
- reliable.co and lumir-inc.com: /sitemap.xml answered HTML pages with 17 and 8 characters of text (probably
  script shells); counted as refusals under the near-empty HTML rule and not contacted again.
- Epic Aircraft's sitemap links to flightglobal.com, whose robots.txt denied the path; nothing fetched there.
- 11:47 UTC: work/cf2.py batch c5 (32 firms whose founder lists hold one name or end in 'and others', co-founder
  greps, work/j5.tsv), timeout 420 wrapper PID 6087, python PID 6089. c4 (PID 5364) still running then.
- advancednavigation.com answered HTTP 403 to /sitemap.xml in c4: added to the refusal memory, not contacted again.
- 11:49 UTC: c5 had ended on its own (PID 6089 gone). vertical-aerospace.com answered HTTP 202 to /sitemap.xml:
  added to the refusal memory, not contacted again. work/cf2.py batch c6 (15 firms, work/j6.tsv), timeout 360
  wrapper PID 6798, python PID 6800.
- 11:51 UTC: c6 had ended on its own (PID 6800 gone). kacific.com answered HTTP 403 to /sitemap.xml (refusal memory);
  cohortplc.com's robots.txt gave no answer (stayed away). work/cf2.py batch c7 (36 firms with two founders or one
  pre-2012 founder, work/j7.tsv), timeout 420 wrapper PID 7569, python PID 7571.
- 11:54 UTC: c7 had ended on its own (PID 7571 gone); magnix.aero answered HTTP 202 to /sitemap.xml (refusal memory).
  Pixxel (barred since wave 35) added to the copied DENY list. work/cf2.py batch c8 (39 firms with no headcount in
  our data, founded 2010 or later, work/j8b.tsv), timeout 330 wrapper PID 8022, python PID 8024.

## Approach
- First the 14 domains wave 49 over-flagged (TASK): Teledyne products came from three teledyne.com pages; the rest
  gave XTEND founders and nothing new for the others (see rejected.tsv).
- The 12 firms c4 only partly read in wave 49 (Mercury, SRC, Vantor, Ducommun, Exosens, Bittium, Chemring, Patria,
  Magellan, Jamco, Epic, Air Industries Group) are old or state-born firms; prior waves exhausted their own about
  pages and Wikipedia infoboxes. This wave re-read Ducommun, Bittium, Epic and Magellan pages (no founder found) and
  did not spend more on the others.
- Then sweeps of firms' own press releases and about pages (work/cf2.py: sitemap -> about/press pages -> sentences
  with 'co-founder', 'founded by', 'founded in YYYY' or 'N employees' that name the firm): founded-year gaps (c2,
  c3), founder lists that end in 'and others' or hold one or two names (c4-c7), and missing headcounts (c8).
  These found further co-founders for firms whose lists were incomplete.

## Sources and reliability
- Every record comes from the firm's own site (about/team pages, press releases, news posts), quoted in reason
  with the read date; release dates are given where a headcount depends on them. Reliable.
- An investor quote inside Dhruva Space's own release names its four founders; a photo caption in Castelion's own
  release names its three founders.

## Borderline calls for a human
- Teledyne products: five named products from teledyne.com pages (Black Hornet nano-drone, Kobra ground robot,
  Slocum glider, Neutrino and Tura camera modules). Teledyne is a conglomerate; brands such as FLIR, LeCroy and
  DALSA are its business units, not written as products. flir.com is barred, so FLIR's own pages were not used.
- Karman founded 2020 rests on one CEO-change release ('since its founding in 2020'); Karman's predecessor firms are
  older (prior notes: 'over 40 years').
- Founder lists written without 'and others' because a source names the set: Castelion (caption 'Castelion founders
  Sean Pitt, Bryon Hargis and Andrew Kreitz'), Voyager ('led by founders ... Dylan Taylor and Matthew Kuta'),
  Dhruva Space (investor quote listing four founders). The others keep 'and others'.
- XTEND: the CTO is 'Reuven Liani' on the Management Team page and 'Rubi Liani' in releases; the full name was used.
- Open Cosmos: our record spelled the founder 'Rafal Jorda Siquier'; the firm's About page says 'Rafel'.
- Dhruva Space: our 'Sanjay Srikanth Nekkanti' kept; the firm's pages say 'Sanjay Nekkanti'.
- Stark: employees 400 from 'expansion from 120 to 400 employees over the past year' (28 January 2026).
- Headcounts written from dated releases: Dcubed 87 (18 Nov 2026), Starfish Space 70 (13 Nov 2024), SWISSto12 150
  (11 Jun 2024). The last two are over a year old.
- Scanway: releases imply a 2016 start ('in business for 8 years', 'eighth anniversary') but state no year; not
  written. JetZero: team page 'founded in 2021' vs a release boilerplate 'co-founded in 2020'; not changed.
- c8 ended on its own by 11:56 UTC (PID 8024 gone; ps showed no crawler running). No background process is left.
  Raw page bodies were never saved (only short extracts in work/c*.jsonl); robots.txt copies are in dl/robots.

## Web searches (2 of 2 used)
- "Unusual Machines founded in 2019", limited to unusualmachines.com: pointed to the Investor FAQs and Board of
  Directors pages, which were then fetched through work/rf.py (the FAQ URL redirected to /investors/faq/, hop
  checked). Gave founded 2019 (incorporated July 11, 2019) and founder Jeff Thompson.
- "Hydrosat founded in 2017", limited to hydrosat.com: pointed to two articles posted on hydrosat.com, then fetched;
  both say Hydrosat was founded in 2017. (These look like news articles reposted on the firm's site; the firm's own
  host is the source.)

## Refusals and blocks met (wave 50)
- HTTP 403: advancednavigation.com, kacific.com, he360.com (HawkEye 360), edgegroup.ae (all on /sitemap.xml).
- HTTP 202: vertical-aerospace.com, magnix.aero (on /sitemap.xml).
- Near-empty HTML (probably script shells, counted as refusals): reliable.co (17 chars), lumir-inc.com (8 chars).
- No robots answer: cohortplc.com (stayed away).
- robots.txt denied: a flightglobal.com path linked from Epic Aircraft's sitemap.
- All in work/refused_hosts.tsv. The 14 wave-49 XML over-flags were all served normally this wave except
  reliable.co and lumir-inc.com (above).

## Outcome
- review.jsonl: 16 records, checker 0 issues. Products: Teledyne Technologies. Founded: Karman Space & Defense 2020,
  Unusual Machines 2019, Hydrosat 2017. Founders: XTEND, Stark, Unusual Machines (new); Hydrosat, Castelion, Neros,
  True Anomaly, Open Cosmos, Tiberius Aerospace, Voyager Technologies, Dhruva Space (lists completed). Employees:
  Stark 400, Dcubed 87, Starfish Space 70, SWISSto12 150.
- rejected.tsv: 95 rows (firms checked with nothing new, refusals, and figures held back).
- Wikipedia: not used.

## Not reached
- Founded years still missing: PDW, Allen Control Systems, BlackSky, Maris-Tech, NewSpace, Smack, Beyond Gravity,
  Scanway (implied 2016, not stated), MD Helicopters, Stark, Scout AI, Aalyria, Rivet, Quickstep, constellr, Blue
  Water Autonomy, XTEND.
- Founders for the old or state-born firms (Mercury, SRC, Vantor, Exosens, Chemring, Patria, Jamco, Air Industries
  Group): not re-tried beyond Ducommun, Bittium, Epic and Magellan.
- Products for parts makers and Woodward (own pages give categories only); Spacebel, Huneed, AeroEdge, Raphe.
- Founder sweeps covered about 100 startups' own sites; firms with Chinese, Japanese or Korean sites were skipped
  (Latin-script names rule), as were Pixxel (barred) and the refusing hosts above.
