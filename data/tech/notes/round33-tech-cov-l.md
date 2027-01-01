# Wave 39: tech_cov_l (continuation of wv38/tech_cov_k)

## Outcome
- raw.jsonl: 6 records: Info Edge, Advance Intelligence Group, Loft, Honor, Lufax, Qihoo 360 (checker `python ../check_raw_tech.py raw.jsonl`: 0 issues).
- rejected.tsv: 16 lines (Urban Company, PB Fintech, Akulaku, Playtika, Payoneer, Immutable, Lazada, VNG, CloudWalk, MakeMyTrip, Karrot, Yanolja, Kakao Mobility, Sky Mavis, Paylocity, GetYourGuide).
- review.jsonl: none. Web searches used: 2 (Advance Intelligence Group valuation; Loft valuation).

## Sources and reliability
- Info Edge: own Annual Report 2025-26 PDF on infoedge.in ('Headcount: 6,000 employees as of March 31, 2026'), own contact page (Noida corporate office B-8, Sector 132), English Wikipedia infobox (founded 1995, founder Sanjeev Bikhchandani, products). Qualifies on headcount; companiesmarketcap gives $9.84bn end-2025, $13.07bn end-2024, so not on the cap bar. Good.
- Advance Intelligence Group: KrASIA 23 Sep 2021 article (read directly: Series D of USD 400m 'bringing the company's valuation to USD 2 billion'; founded 2016; 'more than 1,500 employees'). Own advancegroup.com about-us page for the office list and business units. Good.
- Loft: own announcement on portal.loft.com.br (22 Apr 2021: 'a Loft passa a ser avaliada em US$ 2,9 bilhões'; founded 2018 by Florian Hagenbuch and Mate Pencz). Own 'Quem Somos' page for current products. Good.
- Honor: own honor.com/global/brand/ ('14000+ Employees'; seven R&D bases) and English Wikipedia infobox (founded 2013, HQ Futian, Shenzhen, parent history). Good.
- Lufax: own 2026 Interim Report on ir.lufaxholding.com ('As of June 30, 2026, we had a total of 29,136 full-time employees') and English Wikipedia (founded 2011, Lujiazui, Shanghai, NYSE LU, Ping An associate). Good.
- Qihoo 360 (360 Security Technology): companiesmarketcap.com/360-security-technology/marketcap/ ($10.88bn at end-2025, so it clears the listed bar) and English Wikipedia infobox (founded 2005, founders Zhou Hongyi and Qi Xiangdong, HQ Beijing, SSE 601360, products). Own site 360.cn not read. Medium.
- companiesmarketcap.com (PB Fintech, Info Edge, Paylocity year-end caps) and stockanalysis.com (MakeMyTrip, Playtika, Payoneer caps and filing-derived headcounts, the latter used only to reject).
- Korean Wikipedia pages for Yanolja, Karrot (당근마켓) and Kakao Mobility: reachable, but no valuations or headcounts.

## Blocked or refused (robots or no answer; nothing retried)
- www.pbfintech.in robots.txt disallows /pdf/ (all its annual reports and financial statements).
- kr-asia.com robots.txt disallows /wp-json/ and /search (article pages allowed).
- valor.globo.com and www.afr.com robots.txt bar us.
- investors.makemytrip.com gave no robots.txt answer: stayed away.
- www.paylocity.com/our-company/about-us/ answered with a 1.5 KB page (possible bot check): not contacted again.

## Borderline calls for a human
- Honor: employees null because the own figure is a floor ('14000+'), but that floor clears the 5,000 bar (same treatment as TOTVS in wave 38). products left empty (no own product names read). parent set to Shenzhen Zhixin New Information Technology per Wikipedia; founders empty (started as a Huawei brand). HONOR France and Japan Institutes left out (no city given).
- Lufax: scope. It is an online lending marketplace (fintech, lending) and an associate of Ping An; if a human sees it as a lender/financial institution rather than tech, drop it. HQ address is from a jumbled two-column PDF layout, so only 'Lujiazui Ring Road, Pudong New District' is given, at city precision. HK listing not written (code not read).
- Advance Intelligence Group: describes itself as 'AI-powered'; its businesses are BNPL (Atome), consumer lending (Kredit Pintar, Atome Financial) and ADVANCE.AI identity/risk SaaS, so fintech, not AI-native. founders empty: no read source gives the founder's full name (the about page only says 'Jefferson and his team'). funding_usd_bn null (only Bloomberg, which bars us, gives a total). Manila office pinned at the Manila city centre though its address is in Makati.
- Loft: category consumer_internet (property portal), but its current offer is largely B2B software and credit for real-estate agencies; enterprise_software or fintech would also fit. funding_usd_bn null: the own April 2021 release says total equity raised was US$800m then; later rounds unknown, so not written. Search snippets (Imobi Report) mention a reported later down round that Loft denied.
- Info Edge: 6,000 is a round figure in the annual report's highlights page; the BRSR table was not parsed. Only the Noida HQ written (no office list read).
- Qihoo 360: employees null (Wikipedia's 4,200 is undated); products are the three Wikipedia names, which may be dated; only the Beijing HQ written (no office list read); no street address.
- Urban Company: listed (NSE URBANCO), so the $10bn bar applies and its $2.8bn pre-IPO valuation (Dec 2021) doesn't count unless a human decides otherwise (same question as GCash/Mynt).

## Not reached
- Valuation sources for Nium, Sky Mavis, Yanolja, Kakao Mobility, Karrot, CloudWalk (no allowed source found; web searches used up), Akulaku.
- PB Fintech headcount (its PDFs are robots-barred); MakeMyTrip own-source headcount.
- Further offices for Info Edge, Loft and Lufax.
- Screened as unheld but not checked: Insta360, Realme, Ele.me, Kredivo, Udaan (no English Wikipedia page), Zetwerk (scope), Noon, Careem.

## Files
- scripts/ws.py (fetch and grep, with per-host refusal stop), sec.py (section extract), links.py, pdf.py (PDF fetch, pdftotext, delete), wps.py (unused: KrASIA bars /wp-json/), wr1.py (first writer). w*.out are fetch extracts. No raw downloads kept (dl/ holds robots files only).
