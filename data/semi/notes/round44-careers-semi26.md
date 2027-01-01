# Semi careers, wave 49 (careers_semi26), 2026-12-26 UTC

Started 10:59 UTC. Every request went through tools/g.py: wave 47's refusal-memory wrapper (no automatic redirects;
each hop checked against the never-contact list, refusal memory and robots.txt), with the wave 48 never-contact list
added. Narrowed two over-broad entries to the hosts the brief names: bare 'vishay.com' -> 'jobs.vishay.com', and
bare 'eightfold.ai' removed (the 'qualcomm' and 'micron' entries still block those firms' Eightfold hosts). A form
POST helper (work/pf.py) runs the same refusal and robots checks. Raw downloads are in dl/pages and are deleted at
the end. No web searches.

Background processes: three runs of work/scan.py (wave 45's homepage/careers-page scanner, done-set = waves 44-45
scans), PIDs 5298 (no-line firms), 5299 and 5300 (no-count firms, halves), each with a 1200 s limit.

## careers.jsonl lines (each repeats the firm's existing fields)
- Park Systems: jobs_total 8, jobs_early None, by city {"Suwon": 5, "Göttingen": 1, "Mannheim": 1}
- SEMIFIVE: jobs_total 12, jobs_early 0, by city {"Seongnam": 12}
- Tera Probe: jobs_total 8, jobs_early None, by city {"Ashikita": 7, "Yokohama": 1}
- Canatu: jobs_total 3, jobs_early 0, by city {"Vantaa": 3}
- Arteris: jobs_total 50, jobs_early 9, by city {"Biot": 28, "Montigny-le-Bretonneux": 17, "Kraków": 7, "Paris": 5, "Campbell": 4, "Austin": 1}
- Cornelis Networks: jobs_total 16, jobs_early 0, by city {"Wayne": 2}
- Fine Semitech: jobs_total 24, jobs_early None, by city null
- Ferroelectric Memory Company: jobs_total 2, jobs_early 0, by city {"Dresden": 2, "Milan": 1}
- SEALSQ: jobs_total 12, jobs_early 0, by city {"Meyreuil": 10, "Austin": 1, "Paris": 1}
- BluGlass: jobs_total 2, jobs_early 0, by city {"Fremont": 1, "Nashua": 1}
- CG Semi: jobs_total 6, jobs_early 0, by city {"Ahmedabad": 5, "Sanand": 1}
- Atomera: jobs_total 0, jobs_early 0, by city null
- OpenLight: jobs_total 12, jobs_early 0, by city {"Goleta": 10, "Santa Clara": 10}
- Dynex Semiconductor: jobs_total 1, jobs_early 0, by city {"Lincoln": 1}
- EdgeQ: jobs_total 16, jobs_early 2, by city {"Santa Clara": 8, "Bengaluru": 8}
- TESEC: jobs_total 12, jobs_early None, by city {"Higashiyamato": 10, "Minowa": 4}
- Upscale AI: jobs_total 42, jobs_early 1, by city {"Santa Clara": 32, "Bengaluru": 8, "Ahmedabad": 1}
- Tachyum: jobs_total 16, jobs_early 0, by city {"Las Vegas": 10, "Sunnyvale": 6}
- Volantis: jobs_total 18, jobs_early 0, by city {"Raleigh": 2, "San Francisco": 1}
- Canon Anelva: jobs_total 21, jobs_early None, by city {"Kawasaki": 18, "Narusawa": 6}
- xMEMS Labs: jobs_total 3, jobs_early 0, by city {"Shenzhen": 2, "Santa Clara": 1}
- Zinitix: jobs_total None, jobs_early None, by city null
- Actron Technology: jobs_total None, jobs_early None, by city null
- Leadtrend Technology: jobs_total None, jobs_early None, by city null
- Nissin Ion Equipment: jobs_total None, jobs_early None, by city null
- Enplas: jobs_total 0, jobs_early None, by city null
- Exicon: jobs_total 0, jobs_early 0, by city null
- MK Electron: jobs_total 0, jobs_early 0, by city null
- Intekplus: jobs_total 0, jobs_early 0, by city null

29 lines. 22 update existing lines (each repeats the firm's existing fields); 7 are new lines for firms that had none:
Canon Anelva, xMEMS Labs (both with counts), and Zinitix, Actron Technology, Leadtrend Technology and Nissin Ion
Equipment (careers link only). Sources: Jobvite (Arteris), Teamtailor (Canatu), BambooHR careers/list JSON
(Cornelis), Personio HTML page (FMC; not the /xml feed), Lever posting API (Upscale AI), Kula board data (OpenLight),
Ninehire page data (SEMIFIVE, Fine Semitech), Park Systems' own careerCFList endpoint (form POST, robots checked),
and the firms' own pages for the rest. All read 2026-12-26.

## review.jsonl: 3 records, 4 offices (check.py: 0 issues)
- Arteris: Kraków (7 single-location postings) and Montigny-le-Bretonneux (9). City pins (known_pins.tsv; Wikipedia).
- Upscale AI: Bengaluru (8 on-site postings). xMEMS Labs: Shenzhen (2 postings). City pins from known_pins.tsv.

## rejected.tsv: 23 rows (checked, no line written; reasons in the file)

## For a human
- Park Systems: 4 of the 8 postings are standing talent-pool registrations (상시채용 인재풀 등록) in Suwon.
- Cornelis Networks: I read BambooHR's locationType 1 as remote and 2 as hybrid. That is an inference from the data
  shape (type 1 rows have only an "allowed area"), so only Wayne (2) is in jobs_by_city.
- Fine Semitech: total 24 is the board's own count. Only page 1 (10) was readable (robots bars page=), so no cities.
- CG Semi: 5 postings say "Ahmedabad, India". The plant (our Sanand office) is in Ahmedabad district, so I added no
  Ahmedabad office.
- Volantis: 2 postings in Raleigh, NC with no work model shown. No office added.
- Canon Anelva: I mapped 富士事業所 (Yamanashi) to our Narusawa office. Counts are job types, not headcount.
- Tera Probe, TESEC, Canon Anelva, Kokusai-style pages: counts cover experienced-hire job types; jobs_early null.
- Enplas: 0 is for experienced hires ("no open job types"); new-grad intake has no count.
- Exicon, Intekplus, MK Electron, Atomera: jobs_total 0 (closed or empty boards, or an explicit "no openings").
- EdgeQ and Upscale AI: "Bangalore" postings are counted under our office name Bengaluru.
- JT Corp, Synic, Anapass: boards with posts that may be stale. Listed in rejected.tsv, not counted.
- Semidynamics: its Teamtailor list showed 20 Barcelona postings (2 early), but the page may paginate ("show more"
  marker found). I wrote no line. Worth a recheck.
- g.py's substring never-list blocked www.aemc.com.tw (Advanced Echem Materials) because it contains "emc.com.tw"
  (ELAN's barred host). That is a false block, and the firm was not read.

## Refusals and dead ends met
- www.genesem.com: HTTP 403 (during the scan). arwrk.net (Stella Chemifa's board): HTTP 403.
- www.nanyapcb.com.tw: bot-check page (scan). www.zinitix.com was flagged as a bot-check by the scan's short-page
  rule, but the page I read was a normal 14 KB board page. It looks like a false positive; not contacted again.
- Robots bars: rebellions.career.greetinghr.com (ClaudeBot disallowed), cvdequipment.zohorecruit.com public API,
  fstcareers.ninehire.site ?page=, careers.guc-asic.com/Jobs, www.fortiortech.com /en/join/list, unconv.ai /careers.
- POET Technologies' careers link redirects to apply.workable.com (never-contact). Stopped before following it.
- NextSilicon (Comeet) needs a page-embedded token: not used.
- 104.com.tw boards (Sunplus, ITE, Etron, VIA, PixArt, Actron, Leadtrend, CHPT Taiwan, SiS, Gallant, YoungTek): not
  contacted.
- SkyWater (dayforcehcm.com), Tecorigin, Wavice, Unimicron, Xsight, Hana Micron, ASE, Nano-core, NEXT Biometrics:
  never-contact or skipped by the scanner.
- Background scans: PIDs 5298, 5299 and 5300 all finished on their own (checked: gone). Raw pages (dl/pages) were
  deleted.

## Not reached
- Most of the 132 no-ATS rows in work/scan_nc0.jsonl and work/scan_nc1.jsonl. They are scan results only, not
  read further. Notable open leads:
  - Alpha and Omega (aosmd.applicantpro.com regional boards)
  - Cognichip and Avicena (talent.octopyd.com apply links on their own pages)
  - IMS Nanofabrication (/karriere/jobs/), Acconeer (WP Job Manager), VIGO (erecruiter.pl)
  - Nextchip (nextchip.ninehire.site: /jobs gave 404; try the root), Mobilint and XCENA (greetinghr: robots
    likely deny)
  - SMEE (smee.zhiye.com), PSK and PSK Holdings (recruiter.co.kr, script-loaded), KCTech (KC group board, likely
    group-wide)
  - Blaize, BrainChip (careers.brainchip.com ax.do), Hailo, Kneron, QuickLogic, Magnachip, Scintil, Primemas, nEye,
    Samco, Beneq, JF Technology
  - Sivers, poLight, Stathera, Lightelligence, Speedata, Smart Photonics: no list in static HTML.
- The no-line firms NAMICS, Ajinomoto Fine-Techno, YC Chem and Zaram: the scan found no careers link.
- Qualcomm and Micron were skipped as told. MACOM, Sanan and Sony Semiconductor were not touched.
