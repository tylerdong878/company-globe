# auto_cov_makers, wave 66 (auto dataset, round 2: automakers and EV makers)

Run 03:09-03:58 UTC, 2027-01-01. `raw.jsonl` holds 17 records and the checker reports 0 issues: BYD, Hyundai Motor Company, Kia, Honda,
Suzuki, Mazda, Mitsubishi Motors, Isuzu, Maruti Suzuki, Mahindra & Mahindra, Rivian, Bajaj Auto, TVS Motor Company,
Hero MotoCorp, Yamaha Motor, Ather Energy and Dongfeng Motor Corporation. `rejected.tsv` has 13 lines.
No web searches were used.

## Sources and how reliable they were
- **GLEIF** (`api.gleif.org` lei-records, fulltext filter; the brackets must be URL-encoded or curl treats them as a glob
  and returns status 0). It gave active (ISSUED) headquarters addresses for BYD (Kuichong, Dapeng New District, Shenzhen),
  Hyundai and Kia (12 Heolleung-ro, Seocho-gu, Seoul), Honda (2-2-3 Toranomon, Tokyo), Suzuki, Mazda, Mitsubishi Motors,
  Isuzu (1-2-5 Takashima, Yokohama), Maruti Suzuki (Vasant Kunj, New Delhi), Rivian (14600 Myford Road, Irvine), Bajaj
  Auto (Akurdi, Pune), TVS Motor (Nungambakkam, Chennai), Hero MotoCorp (Vasant Kunj, New Delhi), Yamaha Motor
  (2500 Shingai, Iwata) and Ather Energy (IBC Knowledge Park, Bengaluru). High reliability. Each record cites its LEI URL.
  I translated the Chinese, Japanese and Korean GLEIF addresses into English without changing them.
- **Firms' own pages** (high): Suzuki corporate outline (head office in Hamamatsu, plants, Yokohama Labo, Tokyo office;
  17,871 employees at the end of March 2026, probably the parent company alone, since no group figure is given); Mazda
  outline (head office in Fuchu-cho, Hiroshima, founded 1920, 47,144 consolidated employees at 31 March 2026) and facilities
  page (dated 24 December 2026); Mitsubishi Motors company information (head office in Shibaura, Tokyo, established
  1970-04-22, 27,695 consolidated employees at 18 June 2026) and facilities page; Isuzu profile (43,005 consolidated
  employees at the end of March 2026, Fujisawa and Tochigi plants); Yamaha Motor overview (headquarters in Iwata, 55,176
  consolidated employees at 31 December 2025); Mahindra contact page ("Mahindra Group (Head office) Mahindra Towers ...
  Worli, Mumbai"); Rivian newsroom ("HEADQUARTERS Irvine, CA") and our-company page (office list); Hero MotoCorp contact
  page (corporate office and zonal offices); Dongfeng's company introduction (Chinese; HQ moved from Shiyan to Wuhan in
  2003; 115,000 staff at the end of 2025; founded 1969 as the Second Automobile Works).
- **companiesmarketcap.com** (fetched 2027-01-01, figures as of late December 2026): automaker ranking (BYD $107.67bn,
  Hyundai $62.71bn, Honda $46.06bn, M&M $44.65bn, Maruti $43.26bn, Kia $31.90bn, Suzuki $26.36bn, Rivian $18.80bn, Isuzu
  $9.34bn; Mazda $4.21bn and Mitsubishi Motors $2.55bn are below the bar, so those two qualify on dated headcount).
  India ranking pages 1-2 (Bajaj Auto $31.79bn, Eicher $24.86bn, TVS $21.95bn, Hyundai Motor India $15.76bn, Hero
  MotoCorp $11.38bn, TMPV $9.68bn, Ather Energy $8.89bn, Ashok Leyland $8.36bn). Japan page 2 (Yamaha Motor $10.47bn).
- **English Wikipedia infoboxes**: founding years, founders and native names only, plus city-centre coordinates for towns
  that are not in known_pins (Kosai, Makinohara, Kakegawa, Fuchu in Hiroshima, Hofu, Okazaki, Kurashiki, Trebur, Tochigi,
  Normal IL). No Wikipedia headcounts were used. I had no 429s.
- All pins are city precision. Other city centres come from `../known_pins.tsv`. No geocoder was used.

## Borderline calls for a human
- **Dongfeng Motor Corporation**: employees 115,000 come from "从业人数11.5万人" (end of 2025) on its own page. That is a dated figure, but it is rounded to the nearest
  thousand; null it if that counts as "around". Dongfeng makes Mengshi (military light vehicles), so it is tagged
  `military_vehicles` and gets its HQ city only, with no street address because the page gives none. Confidence is medium. I did not check
  the listing status of its Hong Kong unit, Dongfeng Motor Group (0489), so the record covers the state group.
- **Mahindra & Mahindra** has a defence line (Mahindra Defence), so it is tagged `military_vehicles` and gets its Worli head
  office only. The group's "327K+ employees" is a floor and was not used.
- **Kia**'s parent is set to "Hyundai Motor Company" (Wikipedia's infobox). **Maruti Suzuki**'s parent is set to "Suzuki Motor
  Corporation"; our record for that firm is named "Suzuki".
- **BYD**: GLEIF's HQ is Kuichong, Dapeng New District, but Wikipedia says Pingshan District. Both are in Shenzhen, so the
  city pin is unaffected.
- **Isuzu** founded 1934, from Wikipedia's "(as Isuzu)". The firm's own history may give 1937 for the company itself.
- **Suzuki** founded 1909 (as Suzuki Loom Works, per Wikipedia).
- **Mazda**: the Miyoshi site was left out because a proving ground sits alongside the plant there. The Mazda and Suzuki proving grounds and
  Mitsubishi's Tokachi R&D centre (a test course) were not pinned. Rivian's Wittmann AZ test site, its Stanton Springs plant
  (still under construction) and its London hub (not open yet) were not added.
- **Tata Motors Passenger Vehicles** ($9.68bn; GLEIF HQ at Bombay House, Mumbai) is held. After the 2025 demerger,
  tatamotors.com serves both the passenger and commercial businesses, so it is unclear which firm the site belongs to.
- **Hyundai Motor India** ($15.76bn) is held. GLEIF's HQ is the Irungattukottai plant, which is also its registered office, while
  Wikipedia gives Gurugram as the corporate office.
- **Ather Energy**: products (Ather 450X, Rizta) come from Wikipedia's infobox.

## Held: notable, but I found no page calling an address the headquarters
- Geely Auto ($20.16bn): GLEIF's HQ is a Hong Kong suite (Great Eagle Centre) for a mainland-run firm. global.geely.com
  says only "based in Hangzhou".
- Changan ($9.42bn): the GLEIF record for Chongqing Changan Automobile is LAPSED. The globalchangan.com about page states no HQ.
- GAC ($6.43bn): the GLEIF record is LAPSED. gacgroup.com/en/about/ returned 404.
- Seres ($9.82bn): its contact page gives a "公司地址" (company address: No. 7 Wuyunhu Road, Shapingba, Chongqing), not a
  headquarters. The GLEIF "SERES GROUP" record is a Belgian firm (same-name trap), and ir.seres.cn gave no robots answer.
- VinFast ($7.27bn): GLEIF's HQ is a Singapore Robinson Road suite, and vinfastauto.com redirects to vinfastauto.us.
- JAC Motors ($5.14bn): the GLEIF record is LAPSED.
- Eicher Motors ($24.86bn): the GLEIF record is inconsistent (the HQ line reads Sholinganallur, Chennai, but the city field says Gurgaon; the legal
  address is in New Delhi). Its contact page names a "Corporate Office" without an address in the text.
- Ashok Leyland ($8.36bn, trucks): GLEIF fulltext returned only other firms. It is not researched further.

## Blocked this run (now in refused_hosts.txt)
- HTTP 403: tesla.com, porsche.com, leapmotor.com, polestar.com (and investors.polestar.com), lucidmotors.com,
  renaultgroup.com (assets host, after the main pages had worked).
- Near-empty pages: mercedes-benz.com (group.mercedes-benz.com/company/locations/), saicmotor.com.
- No robots.txt answer (stay away): corporate.ferrari.com, zeekrgroup.com, gwm-global.com, chery.cn, ir.seres.cn.
- Client-side pages with no HQ text: hyundai.com, worldwide.kia.com, global.honda profile, bydglobal.com, byd.com,
  geelyauto.com.hk, seres.cn/en (404), cheryinternational.com.

## Not reached
- Offices beyond the HQ for BYD, Hyundai, Kia, Honda, Maruti Suzuki, Bajaj, TVS, Yamaha and Ather (R&D centres, regional HQs,
  plants). Hyundai's Namyang R&D, Honda's R&D sites and BYD's plants all need readable own pages.
- Headcounts for BYD, Hyundai, Kia, Honda, Maruti, M&M, Rivian, Bajaj, TVS, Hero and Ather (annual reports not read).
- Harley-Davidson (about page 404), Yadea (no GLEIF hit), Ola Electric (cap unclear), Ford Otosan, Polaris, KG Mobility,
  Hotai Motor (a distributor, probably out as a dealer), Volvo Cars (the suppliers agent's list).
- Tesla is also worth checking against known_tech at merge (it is not there now).

## Late checks (03:26-03:28)
- Seres' company page gives "现有员工 18000+" (a floor, so not usable) and founding year 1986. It states no HQ, so Seres stays held.
- gacgroup.com/en renders client-side and has no links or HQ text. Yadea: yadea.com redirects to the bare domain, which was not
  followed; GLEIF fulltext "雅迪" returned only unrelated firms; Yadea is not on companiesmarketcap's Hong Kong page 1.
- Bajaj's contact page gives only "Bajaj Auto Ltd., Akurdi, Pune 411035" (no plant list). TVS's contact page redirected
  (307) and I did not follow it.
- Raw extracts in dl/ were deleted after parsing; dl/robots/ (t.py's cache) is kept.
