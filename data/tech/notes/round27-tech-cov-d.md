# Wave 33: tech_cov_d (continuing wave 32's tech_cov_c)

## Result
- raw.jsonl: 4 records (Blue Yonder, Kingdee, Hundsun Technologies, Sangfor Technologies). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 3 lines (Epicor, Toss, Just Eat Takeaway.com).
- 3 web searches used (the continuation section's limit): Kingdee headcount (found the HKEXnews ESG report URL), Hundsun 2024 annual report (found the cninfo PDF), Toss audit report on static.toss.im (not found).
- Worked 09:25-09:26 UTC, then paused at the usage limit; resumed 13:12 and finished about 13:19 UTC (deadline 13:36).

## Sources and reliability
- Blue Yonder: own Locations page blueyonder.com/about/locations ('With more than 8,000 associates'; full office list with addresses). Good. Wikipedia infobox for founded 1985 (as JDA), founders, HQ Scottsdale, parent Panasonic. Coppell street pin from the US Census geocoder; the Scottsdale address had no Census match (city pin).
- Kingdee: ESG Report 2024 on HKEXnews (2025042300811.pdf, 23 Apr 2025): KPI table 'Total number of employees 12,149' (2024). Good. Annual results announcement (2025031701376.pdf) for product names. Wikipedia infobox for founded 1993 and founder Xu Shaochun.
- Hundsun Technologies: 2024 annual report on static.cninfo.com.cn (1222946269.PDF, 29 Mar 2025): 在职员工的数量合计 10,927 (parent 7,072 + main subsidiaries 3,855); business description; registered address. Good. No English or Chinese Wikipedia page found (en 'Hundsun_Technologies' and zh '恒生电子' both 404), so founded and founders are left empty.
- Sangfor Technologies: own profile page sangfor.com.cn/about-us/company-profile ('员工规模超 7000 名', founded 2000, five R&D centres Beijing/Shenzhen/Changsha/Chengdu/Nanjing). Good for headcount. English Wikipedia lead for founders (He Zhaoxi and Xiong Wu) and the 2018 Shenzhen Stock Exchange IPO.
- Epicor: Wikipedia infobox 4,600 employees (private, CD&R); own company page states no headcount. Rejected.
- Toss: toss.im/company, /en-us/company, /en-us/ethics, the 2024-results tossfeed article and the sitemap show no headcount, no valuation and no audit-report PDF link.
- Just Eat Takeaway.com: own home, our-story and our-markets pages give the Amsterdam HQ only; no annual report link found.

## Borderline calls for a human
- Sangfor HQ city: written as Shenzhen, but no page read says 'headquarters'. Basis: Shenzhen is one of the five R&D centres on its profile page, and the site's public-security filing number (粤公网安备44030502002384号) carries the Shenzhen Nanshan code 440305. Confidence set to low. Products are written as the firm's two Chinese brand names (智安全, 信服云), as no English product page was read (the English site www.sangfor.com answered 403 in an earlier wave and was not retried). Website set to sangfor.com.cn.
- Sangfor and Blue Yonder headcounts are the pages' 'more than 7,000' and 'more than 8,000' (undated, read 2026-12-20).
- Blue Yonder HQ: the Locations page calls Scottsdale the 'Administrative Office' and the Coppell (Dallas) site the 'Global Innovation Center'; HQ kept as Scottsdale per the Wikipedia infobox. The Blue Yonder Defense Solutions offices (Dallas, Arlington VA) were left out. funding_note is 'Subsidiary of Panasonic' (no acquisition date read). Tag 'supply_chain' is not in the schema's example list.
- Hundsun: category fintech (financial software for brokerages, fund managers and banks), not enterprise_software. Tag 'financial_software' is not in the schema's example list. products left empty (the annual report names product lines, not branded products). Street address from the registered-address note, not geocoded (no official Chinese geocoder in the brief).
- Kingdee: only the Shenzhen HQ office written; products limited to the two names read (Kingdee Cloud Constellation, Cosmic APP).

## Not reached
- CRED (no new lead; wave 32 found no valuation on cred.club and this wave had no search left).
- Toss: a 2021+ valuation statement or a 5,000+ headcount; the static.toss.im audit report URL is still unknown.
- Just Eat Takeaway.com headcount (annual report not found from its site's pages).
- Founded year and founders for Hundsun; more offices for Kingdee and Hundsun (no locations pages read).

## Files
- Scripts w1.py-w15.py (fetches via tools/t.py; extracts in w*.out), wr1.py-wr4.py (write records). PDFs were deleted after parsing; dl/ holds only robots files.
