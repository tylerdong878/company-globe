# wave 13 leads: notes

Six candidates. None was in any `known_*.tsv` or in another wave 13 folder's raw file. Five records written; one rejected.
All four checkers report 0 issues. No raw downloads were kept: pages were parsed in memory, and `dl/robots/` holds only t.py's robots cache.
Web searches used: 1 of 2 (/dev/agents funding).

## Records
- **Sparrow Quantum** (`raw_quantum.jsonl`): address from the sparrowquantum.com footer (Nordre Fasanvej 215, 2000 Frederiksberg).
  City pin from en Wikipedia "Frederiksberg" (55.667, 12.533), so DAWA was not needed. The Series A total (€27.5M) and "founder
  Peter Lodahl" were re-checked on TQI (2025-12-01 and 2026-10-22). Founded 2015 comes from the earlier agent's reading of
  TQI 2023-05-11 and was **not re-read** this round. Category is `enabling_tech` (photon-source chips sold to quantum builders),
  following quantum_more's call; `photonic_spin` is defensible. funding_usd_bn is null because no source gives total equity raised.
  Lodahl's quote "We founded Sparrow" may mean there were co-founders; we list only him, as the sources name no one else.
- **Toyo Gosei** (`raw_semi.jsonl`): the HQ address, 972 employees (as of 2026-03-31) and the 1954-09-27 establishment date come
  from toyogosei.co.jp/english/company/outline.html and base.html. The HQ pin comes from Japan GSI and matches to the house
  number (浅草橋一丁目22番16号). Only the HQ is written. The other bases on base.html (Chiba Plant and Fragrance Plant in
  Tōnoshō; Ichikawa Plant; Awaji Plant; Takahama tank terminal; the photosensitive-materials research centre in Inzai; the
  West Japan sales office in Osaka; overseas offices in Shanghai and the Netherlands) are left for a later round. GSI matched
  the Chiba Plant address only to block level (宮野台1番地), not to the house number. funding_note is null because no
  listing source was read: the listing and ticker still need a source.
- **DI Corporation** (`raw_semi.jsonl`): every fact comes from en Wikipedia: KRX 003160, founded 1955-06-10, HQ in Gangnam
  District, burn-in testers and wafer test boards. di.co.kr was not contacted. Website is null because the domain wasn't
  confirmed from a source. Wikipedia's 107 employees is undated, so it was not used. City pin from en Wikipedia
  "Gangnam District". Confidence medium.
- **Netskope** (`raw_tech.jsonl`): HQ address from netskope.com, pinned with a US Census street match. The St. Louis office
  comes from the careers "Locations" section. The other offices are named only by country (UK, France, Spain, Australia,
  Singapore, India, Japan, Taiwan), so they were not added. Employees 3000 is the company page's "~3,000 Employees worldwide"
  (read 2026-12-17), an approximate figure. Founders: the leadership page lists Sanjay Beri and Krishna Narayanaswamy as
  "Co-founder". A human may want to check whether there were more co-founders; we did not add "and others". Founded 2012 comes
  from en Wikipedia ("May 2012"). Market cap $15.01bn (companiesmarketcap.com, December 2026) meets the bar.
  investors.netskope.com returned 403 (Akamai), and we did not retry.
- **Coupang** (`raw_tech.jsonl`): the Seattle HQ and 20 office cities come from aboutcoupang.com/where-we-operate. All pins are
  city pins from en Wikipedia. Pangyo is pinned at Seongnam. No street address for Seattle was found on the firm's pages.
  95,000 employees comes from the aboutcoupang.com homepage (undated, read 2026-12-17). Founded 2010 and founder Bom Kim
  come from en Wikipedia, **but the infobox cites CNBC (a barred site) for both**. A human should decide whether to keep them
  or find another source. Wikipedia's infobox names Harold Rogers as interim CEO, while aboutcoupang.com/who-we-are still
  lists Bom Kim as CEO. That doesn't affect the record. Market cap $31.40bn (companiesmarketcap.com, December 2026). The
  ir.aboutcoupang.com pages render their content with JavaScript, so we read nothing useful from them.

## Rejected
- **/dev/agents**: the $56M seed is confirmed (SiliconANGLE 2024-11-26; CapitalG insight post). But the same CapitalG page says
  the Dreamer (previously /dev/agents) team (Singleton, Barra, Jitkoff) joined Meta Superintelligence Labs sixteen months after
  the seed. The firm is not active, so it fails SCHEMA_ai's active-firm rule. If Meta keeps it as a unit, it could be listed
  under Meta instead.

## Sources and reliability
- Firm sites (sparrowquantum.com, toyogosei.co.jp, netskope.com, aboutcoupang.com): high.
- en Wikipedia: good for pins and basic facts; one Coupang citation is to a barred site (see above).
- TQI, SiliconANGLE, CapitalG: reliable for funding.
- companiesmarketcap.com: market caps, December 2026.
- GSI and Census geocoders: street-level matches.
