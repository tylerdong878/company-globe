# Wave 35: tech_cov_g (continuing wave 34's tech_cov_e, second half of its unheld list)

## Result
- raw.jsonl: 4 records: VerSe Innovation, MoMo, Coda Payments, Innovaccer. `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 12 lines: Zetwerk, Immutable, Payoneer, Playtika, Careem, Lazada, VNG, Ola Consumer, Papaya Global, TOTVS, Traveloka, Noon.
- Every name was screened against ../known_*.tsv, the prior rejected files and prior outputs first (screen.py); none was held. No overlap with other wave-35 folders' raw files.
- 3 web searches used (the limit): the Immutable, Coda Payments and MoMo valuations.
- Worked 05:48-05:54 UTC, then (after the usage reset) 09:21-09:28 UTC. Deadline 09:55.
- Own-site robots.txt checked in code for every firm written (verse.in, momo.vn, coda.co, innovaccer.com all allow us).

## Sources and reliability
- Entrackr article pages and tag pages (entrackr.com/tag/<name>/, links are relative) work well and are dated: VerSe ($5bn, 5 Apr 2022), Innovaccer (over $3.4bn, $675m raised to date, 10 Jan 2025), Zetwerk (listed Oct 2026), Ola Consumer (Vanguard mark-down to $70m, June 2026).
- VnExpress International (22 Dec 2021): MoMo valuation over $2bn. Good.
- GamesBeat and 80.lv (both 15 Apr 2022): Coda $2.5bn, but both attribute the figure to Bloomberg; it was a secondary recapitalisation (a share sale), which bar 2 allows.
- The Block and Decrypt (7 Mar 2022): Immutable $2.5bn. coindesk.com and afr.com bar us in robots.txt.
- Own sites: momo.vn JSON-LD (foundingDate 2007, legal name, a co-founder, HQ address); momo.careers footer (HCMC, Hanoi, Da Nang offices); coda.co/about-us and /careers ('13 global offices'); its Lever board (api.lever.co/v0/postings/Coda, 21 postings); innovaccer.com /about, /careers, /leadership (offices with street addresses, co-founders); verse.in footer address.
- Innovaccer's HQ street pin is from the US Census geocoder (201 Mission St, exact match). All other pins are city centres from ../known_pins.tsv.
- Wikipedia (one request per 3 s, no 429s): Dailyhunt (VerSe founded 2007 by Virendra Gupta), Immutable, VNG, Lazada, Careem, Payoneer, Playtika, Traveloka, Papaya Global, pt TOTVS.
- Refused or barred: papayaglobal.com (CloudFront 403 'Request blocked'), careem.com (403), noon.com (robots.txt unanswered: stay away), techinasia.com (403), bnamericas.com (403), msn.com and coindesk.com and afr.com (robots deny), paymentweek.com (521).

## Borderline calls for a human
- Innovaccer: written as enterprise_software (healthcare data platform, founded 2014) with confidence low. Entrackr calls it both 'SaaS unicorn' and 'Healthcare AI company', and its own site sells 'healthcare-native AI' agents. A human may move it to the AI dataset or drop it. Founders end with 'and others' because its own pages name two co-founders (Abhinav Shashank, Sandeep Gupta) and I read no source for a full list. funding_usd_bn 0.675 is Entrackr's 'raised $675 million to date'; its own About page still says '$375M Raised'. Its 'Delhi' office on the About page is at Sector 62, 201309 (Noida); its careers page calls it Noida, so it's written as Noida.
- Coda Payments: the $2.5bn figure is Bloomberg's as reported by GamesBeat and 80.lv. Its own About page says the CEO 'splits his time between our headquarters in Singapore and Amsterdam'; Singapore is the HQ (both articles call it Singapore-based), Amsterdam an office. Offices beyond those two come from its Lever board (2+ hybrid postings per city: Bangkok, Manila, Kuala Lumpur, Shanghai). Employees left null: its pages say '600+ Codans', not an exact figure.
- MoMo: founders = 'Nguyễn Mạnh Tường' plus 'and others', because the own JSON-LD calls him 'Co-Founder & CEO' and names no one else. Valuation 'over $2bn' (the company would not state an exact figure). Employees not found.
- VerSe Innovation: name is the company, with Dailyhunt (its best-known app) as an alias; founders is only Virendra Gupta (Wikipedia: he 'had started Verse in 2007'); Umang Bedi is called co-founder in VerSe's press list headlines but joined in 2018, so he is left out. Only the Bengaluru HQ is written; no employee count found. Category consumer_internet (news aggregation and short video), which could be read as media; a human may check.
- Immutable (rejected): it passes the valuation bar ($2.5bn, March 2022), but its own site now calls it an 'AI-native growth platform for game studios', so it was left out under the TASK's AI-native exclusion. A human may decide it is a blockchain-games firm instead.
- Papaya Global (rejected): passes the valuation bar ($3.7bn, Fortune, 11 Sep 2021), but its own site blocks us (403), so it was left out by the 'refusing us' rule; a human may override.

## Not reached / not settled
- Employees for all four written firms; more VerSe offices.
- Traveloka's January 2022 $3bn valuation (only Tech in Asia sources, which refuse us); Lazada and VNG headcounts; TOTVS headcount (its 2025 Integrated Report PDF is loaded by script on ri.totvs.com; the ESG overview gives revenue and R&D but no headcount).
- The wave-15 'Not reached' list (prior-notes-recheck.md) is now fully held or rejected across waves (checked with screen.py).

## Files
- Scripts w1.py-w18.py (fetches through tools/t.py; extracts in w*.out), screen.py (name screen), wr1.py-wr3.py (write and amend records). No raw downloads were saved; dl/ holds only robots files.
