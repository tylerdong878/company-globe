# careers_tech6, wave 32 (08:58-09:10 UTC)

Method: work/s1.py probed the careers pages of the 13 "no line" firms from wave 31's Not-reached list for board
markers and tried Greenhouse/Lever/Ashby slugs (60% naming rule); s2-s4 followed leads (Ashby links, Jobvite,
Personio XML feed, WordPress REST job type, Workday); s5 tried Workday tenant guesses for Sage, Fanatics, Booking
Holdings, Flutter, Dassault, Genesys, Experian; work/wr1.py wrote the count lines. All reads 2026-12-20 via tools/t.py
(robots-aware). One Wikipedia request (Exton, Pennsylvania), no 429. Web searches: 0.

## Results
- careers.jsonl: 9 lines (all firms had no line before, so no existing fields to repeat).
  - With counts: Illumio (Ashby illumio, 95, linked from illumio.com/company/job-listing; 13 intern titles),
    Webflow (Ashby webflow, 19, linked from webflow.com/company/careers/roles; all remote, jobs_by_city empty),
    Guidewire Software (Workday guidewire.wd5/external, 135; 6/6 sampled descriptions name Guidewire),
    Personio (own feed personio.jobs.personio.de/xml, 74, all name Personio), Exabeam (Jobvite exabeam, 13, linked
    from exabeam.com/company/careers/), Adevinta (own WordPress job post type, adevinta.com/wp-json/wp/v2/job, 5).
  - Link only: Nuvemshop (careers page links an InHire board whose host bars us), OBIC (obic.co.jp/recruit/),
    Dahua Technology (dahuatech.com/global/about-dahua/career/join-the-team).
- review.jsonl: 2 records, 2 offices: Guidewire +Exton PA (4 postings), Exabeam +Mexico City (2 postings + 1 titled
  '(Mexico City)'). Checker: 0 issues.
- rejected.tsv: 17 rows (Clio, Getir, Futu, Pro Medicus, MPL, IFS, Genesys, Flutter, Sage, Fanatics, Booking Holdings,
  Dassault, Experian, Baidu, plus count-left-out notes for Nuvemshop, Dahua, OBIC).

## Sources and reliability
- Ashby, Workday cxs, Jobvite HTML list, Personio XML and WordPress REST: direct reads of live boards; counts are a
  snapshot of 2026-12-20.
- guidewire.com, personio.com and ifs.com careers pages answered HTTP 429 with the same ~21 KB bot-wall page, so the
  link from those sites to the board was not seen; Guidewire and Personio were kept on the naming rule.

## For a human
- Personio jobs_early (2) counts 'Working Student' titles (regex extended with working student/werkstudent).
- Adevinta's corporate site lists only 5 jobs (all with location 'Spain'); its marketplaces recruit on their own sites.
- Exabeam Mexico City: Jobvite does not mark remote vs on-site; Saudi Arabia (3) is country-level only (Riyadh exists).
- Guidewire jobs_by_city uses Workday facet entries as given ('India - Bangalore' etc.); 'Krakow Office, Poland' (2)
  and 'Poland - Krakow' (5) are separate entries; only the top 10 are kept.
- Genesys has a readable Workday board (genesys.wd1/Genesys, 189) but genesys.com's robots.txt bars us: left out.
- Baidu: talent.baidu.com/jobs/social-list states 1,583 experienced-hire listings, but www.baidu.com bars us: left out.
- Flutter: flutterbe.wd3/FlutterUKI_External holds 3 postings only (UK&I subset): not used.

## Blocked / dead ends (new)
- 403: clio.com/about/careers, getir.com. 500: futuholdings.com careers. 429 bot wall: guidewire.com, personio.com,
  ifs.com. InHire host nuvemshop-tiendanube.inhire.app robots-barred.
- No careers link and /careers 404: promed.com.au, mpl.live. No Greenhouse/Lever/Ashby under the obvious slugs for
  Clio, Getir, Futu, Pro Medicus, MPL, IFS, Nuvemshop, Adevinta, Guidewire, Personio, Exabeam.
- Workday 422 (site name wrong or no tenant): sage.wd3, fanatics.wd1/wd5, bookingholdings.wd1, dassaultsystemes.wd3,
  flutterint.wd3, experian.wd3, ifs.wd3, guidewire.wd1.

## Not reached
- JD (zhaopin.jd.com list pages need a form POST; t.post_json sends JSON only), Kuaishou (script-only shell at
  zhaopin.kuaishou.cn), Xiaomi (hr.xiaomi.com loads its API from JS), ZTE, Hikvision: own recruiting APIs not read.
- Other Workday site names for Sage, Fanatics, Booking Holdings, Dassault (only 3-4 guesses each tried).
