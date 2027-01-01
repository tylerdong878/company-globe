# careers_industrial_b notes (wave 73, 2027-01-01)

All 299 firms in targets.tsv were visited; nothing was left unreached at the homepage step.

## Method
- Homepage HTML -> linked careers page -> linked openings page, then linked about, history, profile and products pages.
  `tools/crawl.py` holds one request at a time per domain and follows a redirect only within the same site.
- Totals come only from a results page that the firm's own pages link to ("Results 1 - 25 of N"). No Greenhouse, Lever or
  Ashby board was linked by any of these firms. No `jobs_by_city`: the boards list countries or work sites.
- Wikipedia: only pages already cited in our industrial dataset (64 firms), no 429s.
- careers URLs are kept as the homepage links them, so some carry utm tracking parameters (Hager, DMG Mori, Boskalis,
  Flowserve, Heidelberg, VDL).

## Borderline, for a human
- Founder names romanised by me from kanji: AGC (岩崎俊彌, Toshiya Iwasaki), Amada (天田勇, Isamu Amada), SG Holdings (佐川清, Kiyoshi
  Sagawa, who founded Sagawa Express, the group's origin).
- Haniel's founder Jan Willem Noot comes only from Wikipedia's infobox; Haniel's own site was not seen to name him.
- Founding year is the business's origin, not the present company's: Körber 1946 (AG 1987), Wannianqing Cement 1958 (listed company
  1997), Southeast Space Frame 1984, Dalian Huarui 1914, Otis 1853 (first sale), Rexel 1967 (as CDME), Hudbay 1927,
  Sulzer 1834 ("headquartered in Winterthur since 1834"), RPM 1947 (as Republic Powdered Metals), Transdev 1954.
- Metso 1999 and Graybar 1869 with its founders come from structured data on their homepages, not visible text.
- Stena Metall: the page names Sten Allan Olsson as "the founder of Stena", the wider group.
- James Hardie: the founder rests on the phrase "our namesake founder" on the firm's page.
- Product lists that are product categories more than brands: Hongfa, Xinfengming, Billerud, Shenma, YUTO, Zhejiang NHU.
  Translated from Chinese: Hongfa.
- Founding years left out: Yunnan Copper (1958 is a predecessor), NX Group (the holding dates from 2022), JBT Marel
  (structured data says 1884, the history page 2008 and 1983), Sinomach Precision (2001 and 1981 both appear).
- Founders left out: DMG Mori AG (has a parent), Mota-Engil and Tutor Perini (formed by mergers), Avery Dennison (merger).
- Samsung C&T's 9,261 employees is the company's own count at the end of 2025; the page does not say consolidated.
- Headcounts seen and left out: Kajima 8,959, Kandenko 8,110 and Sekisui House 14,178 (March and January 2026; the last is parent-only
  and the other two look it); Beckhoff 5,450 (February 2026, looks rounded); Alpla 25,440, Hellmann 12,207, Umicore 11,230,
  Novelis 12,750 and SG Holdings 105,764 (no date for the headcount); AngloGold 38,243 (average, with contractors);
  Voestalpine 48,777 (FTE); Ferrovial "more than 22,609"; Wates 6,000 (2025, rounded).
- Implenia: results page is filtered to Switzerland (143 jobs), so no count. Heidelberg Materials' "42 / 42" was not used.
- FedEx 2,680 and Hitachi 3,407 are their group boards' printed totals; FedEx may leave out roles held on other boards.
- Norfolk Southern, Yancoal, Chandra Asri, Nakilat and Bane NOR boards are mostly one country because the firms are.
- Careers pages that are thin: Gansu Energy Chemical, BNBM, ORG Technology, Capchem, Dayuan (HR philosophy pages with recruitment
  links), Logista ("Our values" under Join us), Eldorado Gold ("Life at Eldorado"), RPM (link goes straight to its Oracle board),
  Hunan Yuneng (campus application page), BASF (German careers site).

## Refused or unreadable
See refused_hosts.txt: powerchina.cn, conch.cn, meitetsu.co.jp, chinalco.com.cn, shuangliang.com, sinomach-pi.cn, bilfinger.com,
sabic.com, globalpsa.com, occ.com.mx, eightfold.ai.
- chinalco.com.cn (Yunnan Copper), sinomach-pi.cn and bilfinger.com turned near-empty only after their careers page had loaded with
  HTTP 200, so those three links are kept.
- bilfinger.com is my mistake: my script requested a CSS file under 200 characters. Nothing more was sent afterwards.

## Requests I should not have made
- Four URLs typed without a page linking them: novelis.com/about-us/, thyssenkrupp.com/de/karriere, sika.com/en/career/jobs.html and
  jobs.koerber.com/search/ (the last turned out to be linked from Körber's careers page). No data was taken from the first three.
- A few placeholder hosts ending in .invalid, which do not resolve.

## Not done
- jobs_early only for Körber, Union Pacific and A. O. Smith. Founders and products for most Chinese firms.
