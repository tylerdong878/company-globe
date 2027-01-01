# Wave 36: tech_cov_h (continuing wave 34's tech_cov_e)

## Result
- raw.jsonl: 7 records: Western Digital, Seagate Technology, BMC Software, Copart, Foxconn, Quanta Computer, Wistron. `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 50 lines (scope rejections from the three screened lists, robots-barred firms, firms under the bars, and unsettled ones).
- review.jsonl: none written.
- Web searches: 1 of 3 (CDK Global headcount). It found only aggregators (Tracxn, TrueUp, Dice, freehire, Bitscale, MarketScreener) with conflicting figures (4,175 to 10,000+), so nothing from it was used.
- Worked 09:23 to about 09:40 UTC (deadline 10:10).

## Screen
- s1.py read English Wikipedia's 'List of largest technology companies by revenue', 'List of largest Internet companies' and the 'List of S&P 500 companies' rows with GICS sector Information Technology or Communication Services. It matched names against ../known_*.tsv (names and aliases), prior-rejected*.tsv and prior-output*.jsonl. Its output is in s1.out (FREE = unheld).
- The older 'Not reached' names from prior-notes-recheck.md (Kaspi.kz, Sorare, Talkdesk, Anaplan, UKG and the rest) are all now held or done; the prior screen script printed none of them as free.

## Sources and reliability
- Own sites (robots.txt checked in code through tools/t.py before each host):
  - westerndigital.com/company/office-locations: the office list, plus JSON-LD with foundingDate, numberOfEmployees 40000 and the HQ address. Good.
  - seagate.com/careers/: '~30,000 employees', '30+ countries', and JSON-LD with the Fremont HQ address. Good.
  - bmc.com about, contacts and careers-locations pages: '6,500+ employees in more than 40 countries', 'Founded in 1980', the HQ address and photos of eight offices. Good.
  - foxconn.com group-profile and worldwide pages: 'Established in Taiwan in 1974', 'world's largest electronics manufacturer' and the HQ address. Good.
- Wikipedia infoboxes (one request per 3.5 s or more; no 429s): used for founders and founding years, and for the employee counts of Foxconn, Quanta and Wistron. Each of those three counts is dated 2025 and cites the firm's 2025 annual report, but I didn't read the reports.
- companiesmarketcap.com, December 2026 market caps: Seagate $140.85bn, Western Digital $136.66bn, Foxconn $97.16bn, Quanta $35.44bn, Copart $28.18bn, Wistron $15.83bn (end of 2025: $14.83bn), Sabre $0.69bn, GoTo $1.39bn (end of 2025: $4.10bn).
- Geocoding: the US Census geocoder gave street matches for Seagate Fremont, WD Fremont, Irvine and Roseville, and BMC Houston. WD's San Jose HQ (5601 Great Oaks Pkwy) missed on the default benchmark and the ACS2026 benchmark, but matched on Public_AR_Census2020. postcodes.io gave the WD Guildford pin (GU1 3BS), written as precision 'address'; a human may prefer 'city'. All other pins are city centres from ../known_pins.tsv, except Winnersh, whose pin came from its English Wikipedia page (51.4281, -0.8794).
- Blocked or refused:
  - robots.txt bars us on www.bloomberg.com, www.bet365.com and www.yahoo.com.
  - www.bet365group.com's robots.txt did not answer.
  - quantatw.com returned a Radware bot-manager block page, and www.wistron.com answered 403. Neither was retried.
  - copart.com pages are a JavaScript shell (about 900 bytes), so they gave no data.

## Borderline calls for a human
- **ODMs and EMS firms (Foxconn, Quanta, Wistron)** are written as big_tech hardware makers. Foxconn is on Wikipedia's largest-tech-by-revenue list, and all three build PCs, servers and phones, which the big_tech definition names, much like Supermicro, which is held. No EMS or ODM firm was held before. If a human rules this class out, drop all three. If the human keeps them, Jabil and Flex (S&P 500 EMS firms, both written to rejected.tsv as 'not written (borderline)') should follow the same call. Quanta and Wistron rest on Wikipedia and companiesmarketcap only, because their own sites refused us, so their confidence is low.
- **Seagate and Western Digital** (hard drives) are written as big_tech, tagged devices, by analogy with NetApp, Supermicro and Logitech. Sandisk and Kioxia sit in the semi dataset.
- **Copart** (online vehicle auctions) is written as consumer_internet/marketplace with low confidence. Wikipedia lists its industry as Automotive, and it runs about 281 yards. Employees is null: Wikipedia's 11,600 (2025) most likely comes from the 10-K, and copart.com gave no text. The record has the HQ only.
- **BMC Software** split in 2025 into BMC and BMC Helix (Wikipedia). The record describes the current BMC (Control-M, BMC AMI), and employees is the 6,500+ on bmc.com's About page. funding_note says it is owned by KKR. It has no funding total.
- **Seagate offices:** Fremont (HQ), plus Singapore and Amsterdam. The careers page places a research engineer in Singapore and an analyst in Amsterdam. That page has no office list, and no Workday board was found (the guessed boards answered 422).
- **Otto Group** (41,186 employees in 2023) was not written because it is a retail group. It would qualify if a human counts it as consumer_internet, the way Zalando is.
- **CDK Global** was left unsettled. The only headcount (6,500 in 2021) is from an SEC 10-K, and the 2022 Brookfield take-private at $8.3bn enterprise value was not traced to a readable source. If a human counts a buyout as a 'share sale', it would qualify. The careers page lists offices in Austin (HQ, 11809 Domain Drive, Census match 30.405383, -97.721405), Hoffman Estates (42.064364, -88.152471) and Portland (45.529556, -122.684309).

## Not reached
- Further offices for Seagate, Foxconn, Copart, Quanta and Wistron. Their own location pages are either missing, factory-only or refuse us.
- Headcounts and offices still missing for wave 34's firms: Toss, CRED, Zepto, Pine Labs, OYO, Cars24, ShareChat, Just Eat Takeaway.com and Chargebee. Their careers pages gave no office lists, and Wikipedia's Zepto figure (16,898, March 2026) still has no traced source.
- Bloomberg L.P., bet365 and Yahoo can't be written while their own sites bar us.
- Advance Intelligence Group (from wave 34's screen) has no English Wikipedia page and was not checked further.

## Files
- s1.py: the list screen. w1.py-w19.py: fetches through tools/t.py, with extracts in w*.out. wr1.py-wr3.py: the record writers.
- No raw downloads were saved: t.get keeps bodies in memory, and dl/ holds only robots files.
