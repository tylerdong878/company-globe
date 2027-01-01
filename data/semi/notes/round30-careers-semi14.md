# Semi careers, wave 34 (careers_semi14), 2026-12-21 UTC

Started 05:14 UTC (deadline 05:50). No web searches; every request through tools/t.py (robots.txt checked first).
Skipped every firm already in prior-rejected-* or prior-output-* (147 of 466 targets), leaving 115 "no line" and 204
"no count" firms. Script work/s.py (homepage -> careers link -> one hop -> ATS links; reads Workday, Greenhouse, Lever,
Ashby, SmartRecruiters, Personio XML, Recruitee and Oracle HCM public endpoints; notes Phenom "totalHits") ran as five
background processes (PIDs 1944-1948, chunks work/cA-cE.tsv, 900 s cap each); results in work/oA-oE.jsonl.
Moka (app.mokahr.com): robots.txt allows us, but a wave-14 line (Empyrean) found its job API answers in encrypted
form, so Moka boards get link-only lines.

## Findings (semi)
- Counted lines: Lumotive (Lever 'lumotive', 14 on-site postings), Substrate (Ashby 'substrate', 7, all San Francisco),
  Dolphin Semiconductor (Teamtailor site careers.dolphin-semiconductor.com/jobs lists 5), Racyics (own site
  racyics.de/career/jobs/ links 24 posting pages, 6 early; German and English pages may duplicate a role: human check).
- Link-only lines (careers page linked from the homepage, HTTP 200 unless noted): Horiba, Toyo Gosei, Canatu, Axiro,
  EdgeQ, Weltrend, Cornelis Networks, Mobilint, NEXT Biometrics, Primemas, SEALSQ, Kneron, Nan Ya PCB, poLight,
  Stella Chemifa, Upscale AI; Bright Power Semiconductor (zhiye/Beisen portal); Moka boards for Cambricon, Iluvatar
  CoreX and Anlogic (links answer 302 into Moka's script app).
- review.jsonl: Lumotive offices Burnaby (3 on-site postings) and Muscat, Oman (4 on-site postings); checker 0 issues.
  A human may want to confirm the Muscat roles are Lumotive's own site (postings say 'Muscat, Oman', on-site).
- Dead ends this wave (don't repeat): UTAC Dayforce portal (jobs.dayforcehcm.com/en-US/utac/CANDIDATEPORTAL) holds only
  site-info in __NEXT_DATA__, jobs load client-side; Sensirion's umantis list (recruitingapp-2625.umantis.com/Jobs/All)
  answered 403; SUSS career.suss.com/en/jobs (d.vinci) has no job rows statically; GreetingHR boards
  (*.career.greetinghr.com: DEEPX, S&S Tech, HyperAccel, Sapien, Mobilint) bar us in robots.txt; ADTechnology's
  recruit site adtechrecruit.designpixel.or.kr gave no robots answer; Ferroelectric Memory's Personio XML feed
  answered 404; Jobvite (SiMa.ai, Arteris) only iframe scripts; Korean recruiter.co.kr / careerlink.kr boards
  (SEMES, KCTech, PSK) have no count API seen.
- Skipped as not careers pages (first careers-like homepage link was something else): Wafer Works (learning and
  development page), Taiwan Semiconductor (talent attraction page), Richtek (HR policy page, redirect to a robots-barred
  host), Hermes Testing Solutions (job-safety ESG page), GigaVis (talent and benefits page), Openchip (blog post).

## Quantum (targets_quantum.tsv, all 28 scanned; work/qQ.jsonl, PID 6135)
- careers_quantum.jsonl: 9 lines. Aqarios counted from its own careers site (careers.aqarios.com links 10 posting
  pages, 3 working-student roles). Link-only: ORCA Computing, QNu Labs, Quantum eMotion, Quantum Secure Encryption,
  SEEQC (link text not readable), Sparrow Quantum (Teamtailor via a proxy script), Quantum Machines (Comeet site
  qm.teamme.link; Comeet's feed wants a token, not used), Bose Quantum (Moka boards, homepage www.qboson.com).
- Dead ends: ID Quantique's Greenhouse EU board 'idquantique' shows 0 jobs on boards-api.greenhouse.io and the EU API
  host gave no robots answer; Qubit Pharmaceuticals' Teamtailor /jobs shows no job links; Google Quantum AI links
  www.google.com (barred); Project Eleven robots bars us; Fujitsu answered 429, Quantum Motion 202 (bot check).

## Output (2026-12-21)
- careers.jsonl 27 lines (4 with counts), careers_quantum.jsonl 9 lines (1 with a count), review.jsonl 1 record
  (2 offices; checker 0 issues), rejected.tsv 311 rows (292 semi, 19 quantum, quantum reasons prefixed).
- Path probe (work/pp.py, PIDs 7813-7815): for the 49 no-line firms whose homepage showed no careers link, tried
  /careers, /career, /en/careers, /recruit, /join-us, /jobs; kept a page only if its URL and title both read as careers.
  Found Tachyum (/jobs/), Sumitomo Bakelite (/recruit/, Japanese recruiting site) and Semidynamics (/careers): link-only lines.
- Every scanned firm not written is in rejected.tsv with the scan status (robots bans, 403/5xx homepages, no careers
  link, or careers page with no readable board).

## For a human
- Racyics count (24) may double-count roles posted in both German and English.
- Lumotive's Muscat, Oman postings (4, on-site) added as an office: confirm it is a Lumotive site.
- Link-only lines whose link text was Chinese/Japanese: Weltrend (/tw/careers), Stella Chemifa (recruit subdomain),
  Bright Power Semiconductor (zhiye portal), Moka boards (Cambricon campus board, Iluvatar, Anlogic, Bose Quantum).

## Not reached
- Counts behind script-rendered boards: Moka (encrypted API), Beisen zhiye, Dayforce (UTAC), Comeet (token),
  GreetingHR and recruiter.co.kr (Korea), Jobvite iframes, SuccessFactors. Static-HTML scanning is exhausted for the
  semi target list; what remains needs a browser or a public JSON API per vendor.
