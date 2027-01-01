# finance_cov_ib, wave 63: investment banks and brokers

Output: `raw.jsonl` (12 records, `check_raw_finance.py`: 0 issues), `rejected.tsv` (34 lines: rejections, refusals,
holds and scope notes). Work files: `work/spec*.json` (the record specs), `work/cmc2.tsv` (the companiesmarketcap.com
financial-services ranking, pages 1-5, read 2026-12-31), `scripts/` (fetch, crawl, grep and record-builder scripts,
all going through `tools/t.py`). Raw page extracts were deleted after use.

## Records written

Goldman Sachs, Morgan Stanley, Jefferies, Stifel, LPL Financial, Daiwa Securities Group, CICC, Evercore,
Moelis & Company, Piper Sandler, Macquarie Group, PJT Partners.

Notability (bar 1, market cap), all from companiesmarketcap.com, read 2026-12-31:
- Current values from the financial-services ranking: Morgan Stanley USD 254.8bn, Goldman Sachs 229.5bn, Macquarie
  57.9bn, CICC 31.2bn, LPL 19.1bn, Daiwa 14.5bn, Stifel 9.3bn, Jefferies 9.1bn.
- End-2025 values from each firm's market-cap history page: Evercore USD 13.62bn, PJT 6.84bn, Piper Sandler 5.82bn,
  Moelis 5.30bn. All four are below USD 5bn now (Dec 2026), so they rest on the end-2025 figure.

## Sources and how reliable they were

- **Firms' own pages (good):** GS featured-offices page (main offices) and locations page. MS country office pages
  (US, UK, Hungary, India; the regional pages list only countries). Jefferies global-locations. Stifel contact. LPL
  corporate-office locations (with its JSON-LD HQ address). Daiwa corporate profile, group network and history.
  CICC profile and global pages (Chinese). Evercore contact and overview. Moelis locations. Piper Sandler locations.
  Macquarie office locations and the FY2025 annual-report "About Macquarie" section PDF (19,735 staff, read as the
  annual report's figure; global HQ at 1 Elizabeth Street). PJT our-story page (it opened New York and London
  headquarters in 2015).
- **Wikipedia /wiki/ infoboxes:** used only for founders (GS, MS, Evercore, Moelis, PJT) and for founding years that
  the firm's own pages did not give (LPL 1989).
- **US Census geocoder:** street-level HQ pins for GS, MS, Jefferies, Stifel, LPL, Evercore, Moelis and Piper (all
  matched on street and number). Every other pin is a city centre from `../known_pins.tsv`. Fort Mill, Tempe,
  Alpharetta and Xiamen came from their English Wikipedia pages (`work/extra_pins.json`).
- **Web searches (2 of 4 used):** one found Macquarie's locations page and annual-report PDF, one found CITIC
  Securities' annual-report company-information PDF. Results were used only to find URLs; facts come from the pages.

## Borderline calls for a human

- **Macquarie:** filed as `investment_bank`. Its largest operating group by net profit contribution is Commodities and
  Global Markets (A$2.8bn in FY2025, from the annual report section; Macquarie Capital gave A$1.04bn). The full segment
  revenue table was not read. The APAC-banks agent may also claim it.
- **LPL Financial:** filed as a broker (`investment_bank`). It is a broker-dealer serving independent advisors, which
  the asset-and-wealth agent could also claim.
- **Daiwa founded 1943:** the year Daiwa Securities Co. was set up by merger. Its predecessor, Fujimoto Bill Broker,
  started in 1902.
- **Jefferies:** founded and founders left empty. Wikipedia's 1979 and Cumming/Steinberg are Leucadia's (the legal
  predecessor), not the Jefferies brokerage's. Its own pages give no year.
- **Moelis founders:** Ken Moelis, Navid Mahmoodzadegan and Jeff Raich, as Wikipedia names them (founder and
  co-founders). Moelis' own pages don't list founders.
- **Employees left null:** GS, MS, Jefferies, Stifel, LPL, Evercore, Piper and PJT. The only figures were SEC-sourced
  infobox numbers, undated round numbers (MS "80,000 employees", Evercore "~2,600"), or floors (Piper "1,850+").
  Because no employee count was recorded, GS and MS were capped at 15 offices plus HQ, although both have more major
  hubs (GS: Geneva, Beijing, Shanghai, Shenzhen, Sydney; MS: Tokyo, Hong Kong, Montreal and others whose country pages
  weren't read).
- **Held:**
  - CITIC Securities (USD 60.2bn). Its 2025 annual report gives a registered address in Shenzhen and office addresses
    in both Beijing and Shenzhen; no page calls either one a headquarters.
  - Yuanta Financial Holding (USD 24.4bn, 15,548 staff at 2026-12-28 per its own page). Its own pages say "balanced
    strength in securities and banking" and give a "company address" in Taipei, not a headquarters.
- **Scope notes:** online brokers Swissquote, Nordnet, Avanza and East Money look like fintech platforms (as Interactive
  Brokers and Robinhood are in the tech dataset), so none was written. Ameriprise (largest segment Advice & Wealth
  Management) and Vontobel belong to the asset-and-wealth slice, Tradeweb to infrastructure, Virtu to quant. Meritz
  and KGI Financial are insurance-heavy.

## Refused or blocked this wave (all in `refused_hosts.txt` or robots-denied)

pwpartners.com (403), aboutschwab.com (403), hl.com (bot check), btgpactual.com (403), nomuraholdings.com (403),
sbigroup.co.jp (403), dfzq.com.cn (near-empty), canaccordgenuity.com (bot check), stonex.com (403). Robots.txt bars us
or gave no answer: raymondjames.com (no answer), motilaloswalgroup.com (no answer), cantor.com, bgcg.com, nhqv.com,
securities.miraeasset.com (no answer). xpinc.com was already barred.

Script-only sites (an empty shell served, no facts readable): htsc.com.cn (also /en/), gtht.com, gf.com.cn,
csc108.com, chinastock.com.cn, nomura.com, edwardjones.com about pages.

## Not reached

- Charles Schwab (USD 159.5bn): aboutschwab.com refused us. Schwab's other domain (schwab.com) was not tried, to avoid
  working around a refusal. A human should decide.
- Chinese brokers above USD 5bn: Huatai (22.95bn), Guotai Haitong (39.9bn), GF Securities (22.3bn), CSC Financial
  (20.9bn), China Galaxy (18.7bn), Guosen (14.3bn), Founder (8.5bn), Industrial Securities (6.7bn), Zhongtai (6.1bn),
  Zheshang (5.7bn) and Changjiang (5.5bn). Their sites are script shells. Their HKEX or SSE annual reports (company
  information pages and headcounts) are the likely route.
- Korean brokers: Samsung Securities (5.3bn), Korea Investment Holdings, Kiwoom.
- Rothschild & Co: needs a dated total headcount; it has been private since 2023.
- Edward Jones: needs a page with a dated headcount and HQ that serves text.
- More offices for GS and MS, once a non-SEC dated headcount lifts the cap to 25.
