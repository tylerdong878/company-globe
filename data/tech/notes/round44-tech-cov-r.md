# Wave 51: tech_cov_r (continuation of wv50/tech_cov_q)

No background processes left running (one screen run was moved to the background by the harness and finished on its own).
Web searches used: 0 of 2. Finished about 12:32 UTC, before the 12:40 deadline.

## Outcome
- raw.jsonl: 1 record (Kingsoft Cloud). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 24 lines (plus header). 16 "below the bar" calls from HKEXnews annual reports, 2 left out because
  their own sites refuse us (Tongcheng Travel, TravelSky Technology), 3 not settled (Tuya, OneConnect, Hi Sun), and
  3 not reached (PowerSchool, Discord, Jamf).
- review.jsonl: none.

## How the bar was met
- Kingsoft Cloud: bar 3. Its own 2025 Annual Report on HKEXnews (stock 3896, 23 Apr 2026) says 'The Company had
  15,225 employees as of December 31, 2025'. The same report gives the HQ (Building D, Xiaomi Science and Technology
  Park, No. 33 Xierqi Middle Road, Haidian District, Beijing), the website ksyun.com, the Nasdaq ticker KC and
  'incorporated in the Cayman Islands on January 3, 2012' (used as founded 2012).

## Sources and how reliable they were
- HKEXnews (prefix.do, titleSearchServlet.do, then the PDF): reliable and fast. scripts/hk3.py is wave 50's hk2.py
  rebuilt on tools/t.py, with a tighter regex ('D. Employees', no bare 'headquartered in', which flooded Qifu's
  output with PCAOB boilerplate). About 25 firms were screened in two runs.
- www.ksyun.com home page: HTTP 200, allowed by robots (cloud and AI-model product listings). /about was 404.
  ir.ksyun.com answered 403, so I sent nothing more to ksyun.com.
- en Wikipedia: /wiki/Kingsoft_Cloud is 404; /wiki/TravelSky was read for the HQ and services cross-check only.

## Borderline calls for a human
- Kingsoft Cloud: (1) its parent Kingsoft is barred by name in barred_hosts.txt (kingsoft.com, robots). Kingsoft Cloud
  is a separately listed firm with its own domain (ksyun.com, not listed as barred), and no data came from
  kingsoft.com, but a human may want to decide whether the parent's bar covers it. (2) The 15,225 headcount includes
  the Camelot group (IT services such as design, coding and testing, acquired 2022, per the same report), so much of
  the staff is IT-services work. I filed it as dev_cloud (a cloud provider) and kept the stated figure. (3) Founded
  2012 is the Cayman holding company's incorporation date. (4) HQ only: the Hong Kong 'principal place of business'
  (Lee Garden One, Causeway Bay) looks like a listing-rule address, so I left it out. Products and founders empty.
- Tongcheng Travel meets bar 3 (11,249 full-time employees) but the company website its report names
  (www.tongchengir.com) denies us in robots.txt. ly.com was not checked. A human may decide whether ly.com counts.
- TravelSky Technology meets bar 3 (6,901 employees) but www.travelsky.com.cn gave no robots answer. Wikipedia calls
  its services IT services, so it may be out under the IT-services rule anyway.
- Qifu Technology: 3,557 employees (below bar 3); its market cap was not checked against the USD 10bn bar.

## Blocked or refused (recorded in refused.txt)
- ir.ksyun.com: 403 Access Denied.
- www.tongchengir.com: robots.txt denies us.
- www.travelsky.com.cn: robots.txt no answer.

## Not reached / still open
- PowerSchool, Discord, Jamf: not reached (they need web searches for completion or valuation sources; PowerSchool's
  own site is on the never-contact list).
- Tuya (2391) and Hi Sun (0818): the HK annual reports were read, but the headcount grep found nothing. Try a looser
  pattern, such as 'full-time employees' near a number, or 'staff' tables.
- OneConnect (6638): the HKEXnews prefix search found no stock (it may have delisted).
- Wave-45 leftovers still untouched: Yanolja, Kakao Mobility, Karrot, Sky Mavis and Akulaku valuations; Insta360
  headcount; Seismic details; Patreon and Sorare headcounts. Also Euronet, Western Union, Vipshop, iQIYI, Duolingo
  and Doximity from wave 50.
- More HK-listed candidates not screened: China Literature (likely out as a publisher), Kingdee is known, and
  Chinasoft and Digital China are probably out as IT services.

## Files
- scripts/hk3.py: HKEXnews annual-report headcount screen (robots and barred checks via tools/t.py, deletes PDFs).
  scripts/kc.py, kc2.py, tt.py, tt2.py: one-off report greps and own-site checks. scripts/wr1.py, wr2.py: writers.
- hk3.out, kc.out, kc2.out, tt.out, tt2.out: fetch extracts. No raw downloads are kept.
