# wv54 offices_tech_e notes

Started 09:25 UTC (deadline 10:15 UTC). Every request went through tools/t.py (get, pdf_text, greenhouse/lever/ashby
helpers). Scratch scripts are in work/; raw pages and PDF text extracts were deleted at the end.

## Written (review.jsonl)
- Garmin (+3): Garmin Ltd. 2025 Annual Report on its investor site (s25.q4cdn.com, linked from
  investors.garmin.com/financials/annual-reports/). Item 2 names Wroclaw, Poland (~319,000 sq ft leased) as a principal
  property; "Garmin Corporation, headquartered in Xizhi, Taiwan" (pinned as New Taipei, address "Xizhi District");
  "Olathe, Kansas and Salem, Oregon (U.S.) aviation operations". UK and other Taiwan sites are not named. Schaffhausen
  (registered office, "did not have any employees") left out.
- Kakao (+1): Q3 2026 quarterly report (분기보고서) PDF on t1.kakaocdn.net, linked from
  kakaocorp.com/ir/referenceRoom/regularReports. Kakao Corp. itself leases the Kakao Pangyo Agit (B7-15F, 판교역로 166,
  Bundang-gu, Seongnam). Address kept in the source's Korean; city pin.
- OPPO (+2): 2025 Sustainability Report (English, June 2026, oppo.com/en/oppo-sustainability/): "domestic manufacturing
  bases (Dongguan and Chongqing factories)"; report address No.18 Haibin Road, Wusha, Chang'an Town, Dongguan. India
  and Indonesia bases have no city named.
- Checker: `python ../check.py review.jsonl tech` -> 0 issues (3 records, 6 added offices). All pins are city centres
  from ../known_pins.tsv (no Wikipedia requests, no geocoder calls).

## Sources and how reliable they were
- t.pdf_text works for annual and sustainability reports on firms' own hosts (Garmin q4cdn, Kakao kakaocdn, OPPO,
  Lufax via filecache.investorroom.com). Korean business reports list the company's own real-estate leases in the
  material-contracts section: a good source for Korean firms' offices.
- HK-style annual reports (Lufax) carry no property list; Meituan's 2025 CSR PDF did not return text.
- Careers pages of Indian and Brazilian start-ups: script shells, 404s or no office lists. Board slug guessing (~40
  slugs) found nothing new, as in earlier waves.

## For a human to check
- OPPO: the 2025 Sustainability Report says "Founded in 2004 and headquartered in Dongguan, China"; our record holds
  Shenzhen as HQ. I left the HQ unchanged and added Dongguan as a non-HQ factory site with the report's address.
- Garmin: New Taipei pin stands for Garmin Corporation's Xizhi head office (a Garmin subsidiary named in the parent's
  annual report). Wroclaw is described only as "leased facilities" (use not stated).
- Kakao: Pangyo Agit is also where several Kakao subsidiaries are registered; the lease itself is Kakao Corp.'s.

## Blocked or refused (refused_hosts.txt)
- amadeus.com: bot-check page on the first request (t.py marked it). A prior wave had noted Amadeus refusing; I should
  not have sent it that request.
- garmin.com: careers.garmin.com/api/jobs answered a "Temporarily Unavailable" block-style page (HTTP 200) that t.py
  did not flag; I added garmin.com to refused_hosts.txt by hand.
- zerodha.com: HTTP 429 (t.py marked it).
- www.oyorooms.com: no answer; pagbank.com.br: 307 to "?_rnt=dd" (looks like a bot-check redirect), not followed.
- cdn.sanity.io (Shein's report host) and careers.cars24.com: robots-denied.

## Not reached
- Annual-report office lists for Hundsun, East Money, ASUS (only quarterly decks found), Meituan (CSR text not
  returned), Eternal (report links script-rendered), Nexon (IR pages script-rendered), Acer.
- Naver (its quarterly report would likely give only Seongnam, the held HQ city), PagBank, Physics Wallah, Toss, Loft,
  Ualá, Shopify beyond the careers page, TOTVS reference form (Formulário de Referência is served through a script
  download centre).
- Stopped new requests at about 09:44 UTC.
