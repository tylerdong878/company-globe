# Quantum Asia-Pacific (wave 7): notes

16 records in `raw.jsonl` (check_raw: 0 issues), 39 candidates in `rejected.tsv`. That is short of the 40-record aim: most
APAC quantum startups fail the notability rule (small rounds, no stated headcount), and several Chinese sites were
unreachable. No quantum firm was already in `known_*.tsv` (only unrelated "Quantum" quant funds or semis).

## Sources and reliability
- **Firms' own sites** (high): Q-CTRL (about + home: founded 2017, 220+ team, US$420M+ raised, office list), Diraq (about:
  150+ employees, $140M+ raised, 8 sites), SQC, Horizon Quantum (about + JSON-LD), Quantum Brilliance (footer addresses),
  Origin Quantum (en/zh about), SpinQ (about timeline: RMB 1bn Series D Jun 2026), CIQTEK (homepage: STAR listing
  688828 on 2026-08-11), Bose Quantum / TuringQ (footer addresses), Archer (JSON-LD), toshiba.eu/quantum.
- **The Quantum Insider** WordPress REST search (robots allows): main source for funding, China landscape (2026-04-06
  investment article, 2026-05-15 China companies article), CTQG HQ/founding (2024-12-06), Horizon's Nasdaq listing
  (press release 2026-12-10). Its "Total Raised (Est.)" table sums disclosed rounds, so I did not use it for
  `funding_usd_bn`; funding notes cite single stated rounds instead.
- **Wikipedia**: list page (22 APAC rows) and infoboxes for Diraq (150 employees), SQC, QuintessenceLabs, QNu Labs; most
  APAC firms have no en/zh/ja page. City pins from each city's English Wikipedia page (all `precision: "city"`; no APAC
  official geocoder applies, Japan GSI not needed since no Japanese street address was pinned).

## Blocked / unreachable
- SiliconANGLE REST API: HTTP 403 for every query (stopped after one batch). TechNode search: no matching posts.
- robots.txt gave no answer (status 0) for www.originqc.com.cn, qudoor.com, qasky.com: stayed away (originqc.com.cn
  without www worked).
- global.fujitsu: HTTP 429 Vercel security checkpoint; not retried. investors.horizonquantum.com: 403.

## Borderline calls for a human
- **Origin Quantum**: included though the strict criterion 3 needs a round since 2023; sources give US$148M Series B
  (Jul 2022) and STAR IPO tutoring (Sep 2025), no headcount. TQI estimates ~US$165M total.
- **China Telecom Quantum Group**: category `superconducting` (Tianyan-504, Tianyan cloud) though it also runs QKD;
  QKD hardware sits in QuantumCTek (its subsidiary, separate record with `parent` CTQG). No website sourced.
- **Quantum Brilliance HQ**: site footer lists its Australian address as 477 Pitt Street, Sydney (used as HQ); TQI
  (2026-07-10) says headquartered in Canberra. Canberra kept as a site.
- **Fujitsu Research Quantum Laboratory**: named in a Fujitsu quote ("Head of Quantum Laboratory, Fujitsu Research");
  HQ Tokyo only from the Wikipedia list row, confidence low. Fujitsu's site blocked us.
- **Toshiba Quantum Technology**: the unit's site is Toshiba Europe's (Cambridge, UK), so HQ is Cambridge; the
  Europe agent may also write it. Founded left null (research began 1999).
- **QuintessenceLabs** rejected (A$20M round 2025, no headcount) though SEALSQ is negotiating a ~US$100M acquisition.
- Q-CTRL 220 and Diraq 150 come from "220+" / "150+" stated figures (Diraq's page also says "130+ team").
- Archer Materials: ASX-listed and calls itself a quantum technology company, but also develops a biochip.

## Not reached
- Qualifying per TQI but unidentified: **Zhongke Qingneng** (cryogenics, US$72M Pre-A Jan 2026) and **YOFC's quantum
  unit** (US$146M Series A Feb 2026): no HQ, site or proper name found.
- Not checked: EYL (Korea), S-Fifteen Instruments (Singapore), Nomad Atomics and QuantX Labs (Australia), Sigma-i,
  Quemix, MDR (Japan), Taiwan firms other than Hon Hai. Founders for Bose Quantum, TuringQ, CIQTEK, Quantum Brilliance
  and founding year for QpiAI were not sourced and are left empty.
