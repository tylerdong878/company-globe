# wave 69, consulting_cov_4 (read 2027-01-01)

15 new firms in raw.jsonl; office additions for 6 held firms in review.jsonl. No web searches used. All pages fetched through tools/t.py.

## New firms: sources and borderline calls
Sources are each firm's own site, annual or quarterly report, and GLEIF (ISSUED records of the firm itself).

- BayCurrent: 7,551 staff (April 2026). Osaka is a city pin: GSI matched only the town.
- Dentsu Soken: 4,618 consolidated (31 Dec 2025). Medium: I did not read its segment table, so the category is from its business description.
- GSI pins for BayCurrent Tokyo, Dentsu Soken Tokyo, Nagarro Tokyo, Capgemini Tokyo and Roland Berger Tokyo are block level (chome and ban), marked "address" as in wave 67.
- Netcompany: employees null on purpose. Its annual report gives 7,942 own employees at end 2025 and 8,929 average FTE including Netcompany Banking Services. Either meets bar 2; the checker's "no bar shown" hint is for this.
- Tieto: 14,966 headcount (31 Dec 2025). Tech Consulting is the largest of four segments (EUR 789.2m); it also sells software.
- Nagarro: 18,003 (end 2025). Persistent Systems has a public takeover offer open; parent left null.
- Sopra Steria: 52,814 (30 Sep 2026). HQ is 6 avenue Kleber, Paris, which its report calls "Head office"; the registered office and GLEIF address are in Annecy. 38 offices is within the 50 cap for its size; check_raw_consulting.py still has the old cap of 25.
- GFT: 11,884 employees (2025 sustainability statement); 11,772 elsewhere is FTE.
- Birlasoft 11,142, Happiest Minds 6,466: both 30 Sep 2026. Tata Elxsi 11,540: FY2025-26 annual report.
- Happiest Minds Pune: the checker hint is a false alarm, "Pentagon P-2" is a building in Magarpatta City.
- Wavestone: 6,365 (30 Sep 2026), HQ Puteaux from GLEIF.
- AFRY 17,179 (30 Sep 2026), Rejlers 3,383 (31 Dec 2025), Multiconsult 4,078 (Q3 2026): HQ only, branch lists not read. A Multiconsult and Rejlers merger was planned but not complete in the Q3 2026 report, so both are in.
- Inetum: passes on private revenue of EUR 2.2bn in 2025 (bar 3). "26,000" staff is round and undated, so employees is null. HQ from GLEIF; its locations page lists the same address without calling it HQ. Medium. Left out: 1 Poultry, London (coworking building) and 255 Giralda Avenue, Coral Gables (could be a serviced office; not checked).

## Held firms: review.jsonl
- HCLTech: 27 cities from its global-presence page, city pins only (the page has no street addresses). employees 227,181 (31 Mar 2026).
- Wipro: 80 cities. employees 236,328 (30 Sep 2026 datasheet). Left-out serviced and shared offices are named in the record's reason. Jefferson City: the page says "3600 Country Club Road", Census matched "3600 Country Club Dr" in the same ZIP.
- Capgemini: 100 cities, my choice of the larger ones out of about 250 entries. employees 417,500 (30 Sep 2026, published to the nearest hundred; drop it if only unit-exact figures are wanted, but then the office cap falls to 15).
- Jacobs: 15 offices, the cap without a headcount; my choice of large cities. Every city has a street address on its country pages, so a dated headcount would allow many more.
- Roland Berger: 11 offices. Country pages for Germany, France, UK, Spain, Italy, Switzerland, Belgium, Portugal, China, UAE and USA showed no local address in the page text.
- Simon-Kucher: 15 offices, the cap without a headcount, from its country pages; my choice of large cities. The record's reason lists the other cities with addresses.
- Serviced and client sites were judged by name and address only; I did not check each building.

## Refused or barred
- Refused (refused_hosts.txt): abeam.com, hlb.global, devoteam.com, horvath-partners.com, adlittle.com, crowe.com, sjgroup.com, sia-partners.com (403); systra.com (429).
- robots.txt: bearingpoint.com, msg.group, knowit.eu; accenture.com location pages; simon-kucher.com/en/offices (its country pages are allowed); lgcns.com contact page; investor.norconsult.com /media/ PDFs.
- PDFs with no extractable text: COWI annual report, Assystem URD 2025 and 9M 2026, SONDA integrated report.

## Not reached
- Offices for Tetra Tech (list needs scripts), Accenture (robots), NTT DATA, LTM and Hexaware (location URLs 404 or need scripts).
- Branch offices of AFRY, Rejlers and Multiconsult.
- The firms marked HELD in rejected.tsv: each needs one more fact (an HQ statement or a dated figure). Mott MacDonald, Ramboll and Turner & Townsend are the largest. Ramboll's UK page names a "Head office" in London, but that is its UK and Ireland head office, not the group's.
