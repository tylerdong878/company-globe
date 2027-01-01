# careers_aero9, wave 39 (2026-12-22)

Started 13:02 UTC, finished about 13:15 (deadline 13:30). Every fetch went through tools/t.py, which checks robots.txt for each host.
No web searches, no sub-agents. One Wikipedia request (Hämeenlinna city centre). Scripts are in work/: f1.py/f1b.py fetch pages and extract
text, f3.py scans for job boards, f7.py reads Stark's Greenhouse titles and Exosens' pages, f12.py reads Navantia's pages, rx.py
parses rexx lists, and w1-w6.py write the output through wr.py. The page-text extracts (work/g*.jsonl) were deleted after parsing.

## Outcome
- careers.jsonl: 14 lines.
  - Leads from wave 37: Schiebel 9, Dynamit Nobel Defence 63 (new line), Latitude 17, Weibel Scientific 26 (new line),
    SSC Space 76 (adds jobs_early 4 and per-city counts), Flying Whales (adds per-city counts), Data Patterns 11, Renk 85.
  - Firms new to the careers file or newly counted: Stark 182 (Greenhouse `skdse`, linked from its careers page), Exosens 35,
    NextVision 8, Navantia 103 (SuccessFactors jobs2web /go/ list, server-rendered), BRM Aero 5, Skyrora 0 (the page says
    'all our positions are filled').
  - Each line repeats the firm's existing fields. The old evidence is kept after " | earlier: ".
- review.jsonl: 3 records with 4 offices: SSC Space (Milan, Rome), Flying Whales (Bordeaux) and Patria (Hämeenlinna, from
  wave 37's Teamtailor count of 14). City-centre pins come from known_pins.tsv; Hämeenlinna's comes from its English Wikipedia
  page. `check.py`: 0 issues.
- rejected.tsv: 24 rows.

## Sources and reliability
- rexx lists (career.schiebel.net, karriere.dn-defence.com): server-rendered title and place pairs. The job-link count matches
  the parsed rows (DN 63/63).
- softgarden widget (renk-group.softgarden.io/de/widgets/jobs, embedded on Renk's Europe page): 85 rows, each with a date,
  title, target group and place, and 85 distinct /job/ ids.
- Greenhouse API (skdse): reliable.
- SSC's own table: 76 job links but only 71 rows parsed. Navantia's jobs2web: it states 103, and 99 rows parsed.

## Human checks
- Stark makes loitering munitions. Under the munitions rule I added no offices beyond Berlin (HQ), even though its board shows
  Munich 87, Kyiv 19, Thessaloniki 18, Stockholm 5 and Swindon 3. A human should decide whether the rule applies to it.
- Renk: 85 is the RENK Group softgarden board, which covers Germany, the Netherlands, Italy and France. RENK America's roles
  are not shown in HTML and are not counted. This departs a little from the MBDA/KNDS precedent (leave out partial national
  boards), because this board covers the whole group outside the US.
- Flying Whales: 41 table rows against 40 job links. 'Responsable de l'équipe thermique' (Suresnes) appears twice, so
  Suresnes may be 29, not 30.
- SSC Space: Esrange (15) and Kiruna (8) are in jobs_by_city but were not added as offices (launch-site rule). Spring House, PA
  is our Lower Gwynedd office. The Darmstadt, Noordwijk and Madrid ESAC postings sit at ESA sites, and those cities are already
  in our data. Milan and Rome come from postings only (AIT engineers and ground operations).
- Latitude: one card (Test Engineer) has no place; it is likely at the Vatry test site. The 11th hollo link wave 33 saw is the
  spontaneous 'Candidatures' form.
- Weibel Scientific: the 26 roles give no place per role.
- Dynamit Nobel Defence and EDePro make munitions or rocket motors, so they get no offices beyond HQ. DN's Flintbek, Leipzig
  and Berlin postings were not added as offices.
- The Wikipedia fetch was flagged 'refused' by my bot-check regex. It was HTTP 200, so the flag was probably a false positive
  from a word in the page; I did not contact Wikipedia again in any case.

## Blocked or refused (don't retry)
- invisio.easycruit.com answered an empty HTTP 202 (treated as a refusal).
- robots.txt disallows our agent on: recruiting.ultipro.com (Globalstar), career5.successfactors.eu job listing (Terma),
  myrecruit.actionhrm.com (CEA Technologies).

## Not reached
- Israel Shipyards (Hebrew positions page), Tata Advanced Systems (chroma.tcsapps.com), Magellan (PCRecruiter frame), ideaForge
  (webbtree app), Stoke Space (roles loaded by script), Cohort subsidiaries' own boards, Turkish Aerospace (kariyer.net).
- Wave 37 items still open: Creotech multi-city postings, H&K and ELT per-city counts.
- Big Chinese, Japanese and Korean state or group sites: still dead ends (see earlier notes).
