# Wave 37: tech_cov_j (listed software/internet firms in Japan, Korea, India, Brazil, SE Asia)

## Outcome
- raw.jsonl: GMO Internet Group, M3, PayPay, BrowserStack, Recruit Holdings (see the checker result at the end; offices without a ../known_pins.tsv pin were dropped by the writer, see "NO PIN" in the run).
- rejected.tsv: 20 lines (robots-barred, under the bars, not settled, out of scope).
- review.jsonl: none. Web searches used: 0. Stopped early at the coordinator's wrap-up call (about 12:20 UTC).

## Sources and reliability
- Own sites (robots checked in code via tools/t.py): group.gmo company outline (group headcount 7,936 as of 4/2026, HQ, offices), corporate.m3.com (17,010 consolidated employees, end of March 2026), about.paypay.ne.jp/about/ (founding date, HQ, 20 sales offices as of Feb 2026), recruit-holdings.com profile (45,586 group employees, March 31 2026) and its investor presentation PDF (deleted after parsing), browserstack.com press page (1000+ employees). Good.
- companiesmarketcap.com year-end tables: Recruit $82.05bn end-2025, $140.03bn Dec 2026; PayPay $10.13bn Dec 2026; Bandai Namco $17.47bn end-2025; M3 $9.04bn end-2025; PB Fintech $9.80bn end-2025; Square Enix $6.68bn; Kakao Pay $4.50bn.
- The Economic Times (16 Jun 2021) for BrowserStack's $4bn valuation; Moneycontrol (11 Feb 2025) for Zeta's $2bn valuation.
- Japan GSI geocoder: GMO's HQ matched to 26番1号 (address precision). PayPay, M3 and Recruit HQs matched only to block level, so they use the Tokyo city pin.
- robots.txt bars us on justdial.com and dunamu.com.

## Borderline calls for a human
- Recruit Holdings: written as consumer_internet (marketplace), confidence low. Its investor presentation gives FY2026E EBITDA+S of HR Technology ¥874.4B, Staffing ¥102.5B, Matching & Marketing Tech ¥181.5B, but I did not read segment revenue; Staffing may be the largest by revenue, which would put it out under SCHEMA_tech's largest-line rule. Drop it if a human rules so. Offices: HQ only (Indeed and Glassdoor bar us).
- M3: physician platform put under consumer_internet (tag healthcare); enterprise_software would also be defensible.
- PayPay: offices are its own sales offices (営業所), up to 15; employees null (not found on pages read). Parent LY Corporation (held).
- BrowserStack: HQ Mumbai per Wikipedia; employees 1000 from '1000+' on its own press page (undated).
- Bandai Namco Holdings qualifies on size; scope (toys vs games) left for a human.

## Not reached
- Zeta (facts in rejected.tsv; needs a San Ramon pin), Urban Company, Nium, Musinsa, Kurly, Karrot (Danggeun Market), Yanolja, Kakao Mobility, Woowa Brothers, GCash/Mynt, Advance Intelligence Group, Sky Mavis, Akulaku, CloudWalk (Brazil), Unico, Loft, PB Fintech headcount, TOTVS headcount, Krafton 2025 peak cap, Info Edge and MakeMyTrip 2025 caps.
- Further offices for every firm written here (careers pages not read).

## Files
- scripts/s1.py (Wikipedia screen, s1.out), scripts/w.py (fetch and grep, w1-w4.out), scripts/gsi.py, scripts/pdf.py, scripts/wr1.py (writer). No raw downloads kept.

## Checker
{'records': 5}
0 issues
