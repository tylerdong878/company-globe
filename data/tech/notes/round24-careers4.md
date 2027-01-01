# careers_tech4, wave 30 (08:06-08:15 UTC)

Method: work/probe.py (robots-aware tools/t.py, 12 threads) re-read every "no count" target with a careers_url (65 firms;
Epic, Dayforce, Visma, Zoho, LY Corp, NetEase, Sega Sammy and Avature firms skipped as prior dead ends) plus Oracle
(careers.oracle.com). Unlike wave 25 it also looked for Oracle HCM, Phenom, Eightfold, iCIMS, SmartRecruiters,
SuccessFactors and Avature markers and listed every external host each careers page names (work/hosts.py), which found
boards the earlier scan missed (myworkdaysite.com, Jobvite widget, Deel, Oracle Recruiting Cloud). work/p2-p6.py read them.

## Results
- careers.jsonl: 5 lines, all with open-role counts read 2026-12-20:
  - Oracle (new line): Oracle Recruiting Cloud site CX_45001 behind careers.oracle.com/en/sites/jobsearch, 3,414
    postings (TotalJobsCount); jobs_by_city = the 8 city-level entries of its location facet (Nashville 1,064 ...).
  - SS&C Technologies: Workday wd1.myworkdaysite.com/recruiting/ssctech/SSCTechnologies (linked from ssctech.com), 410.
  - Tyler Technologies: Jobvite public XML feed for company q6NaVfwI (widget on tylertech.com/careers/job-openings), 240,
    jobs_early 15.
  - Postman: Workday postman.wd108.myworkdayjobs.com/careers (linked from postman.com/company/careers), 52.
  - Klarna: Deel board jobs.deel.com/job-boards/klarna (linked from klarna.com careers), 96 = distinct job-details
    entries in the page's schema.org ItemList.
- review.jsonl: 3 records, 22 offices from boards (2+ non-remote postings in a city we lack): SS&C 13 (Hyderabad,
  Luxembourg, Hong Kong, Singapore, Toronto, Bangkok, Atlanta, Braintree, Basildon, West Palm Beach, Los Angeles,
  San Francisco, Chicago), Tyler 5 (Falmouth ME, Lakewood CO, Herndon VA, Latham NY, Dayton OH), Postman 4 (New York,
  Austin, Hyderabad, Cupertino). City-centre coordinates from English Wikipedia (precision city); street addresses
  copied from SS&C's Workday location names where given (Luxembourg, Braintree, San Francisco). Checker: 0 issues.
- rejected.tsv: 33 firms with reasons.

## For a human
- Klarna's 96: the Deel board page may paginate its ItemList; check jobs.deel.com/job-boards/klarna shows ~96 roles.
- Tyler's Jobvite feed does not flag remote roles; the 5 offices come from cities with 5+ postings named as a city.
  Tyler's Maine sites (Yarmouth, Falmouth) may be one campus.
- Oracle's location facet also lists Abilene, TX (109 postings, data-centre build roles); kept in jobs_by_city only, no
  office added. Oracle's facet lists only 8 city-level entries.
- SS&C's jobs_by_city keys are Workday location names as given (some are site names such as
  "Boston MA - One Post Office Square"); "Mumbai India - Nirlon Knowledge Park" and "Mumbai, India" are separate keys.
- SS&C Hong Kong count combines "Hong Kong (JP)" 13 and "Hong Kong, Hong Kong" 2.

## Blocked / dead ends (new)
- Microsoft: apply.careers.microsoft.com (Eightfold) robots.txt bars us; Ericsson: jobs.ericsson.com bars us.
- Infor: infor.pinpointhq.com robots bars postings.json. Mambu: careers-mambu.icims.com robots.txt 504 (stay away).
- Check Point careers.checkpoint.com search: HTTP 403. Lenovo Avature SearchJobs: 10 links per page, no total.

## Not reached
- "no line" targets (Amazon, SAP, Mercado Libre and Spotify are robots-barred; JD.com, Xiaomi, ZTE, Baidu and other
  Chinese firms need their own recruiting APIs). Script-rendered careers pages (Coupang, Grab, Sage, Fanatics,
  Booking Holdings, Dassault, Flutter, Evolution) still have no readable board.
