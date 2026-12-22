# ai_leads, wave 9b: AI leads left by wave 9 (2026-12-15)

Output: `raw.jsonl` (2 records, 19 offices; `python ../check_raw_ai.py raw.jsonl` reports 0 issues), `rejected.tsv`
(8 lines: 6 HOLDs, 2 already held). No `review.jsonl`: Prometheus's Wikipedia infobox states no website, so there was
nothing to update. Scripts are in `work/` (`f1.py`-`f10.py` fetches, `build.py` writes raw.jsonl); `work/*.json` hold
short extracts only. City pins are English-Wikipedia city centres read this round (`t.wiki`); one street pin from the
US Census geocoder (Cerence, Farmington Hills; Burlington HQ missed on Current, ACS2026 and Census2020, so city pin).

## Sources and reliability

- **TechNode WP REST** (full article text): reliable and dated, but it states no HQ for Sand.ai or Kairos and no round
  size for Fangqing. Searches for Sand AI, MAGI, Cao Yue, Huixi, Kairos, Fangqing, Youibot, Leju found nothing new
  beyond one 2022 Huixi lead.
- **Wikipedia** (Niantic_Spatial, Plus_(autonomous_trucking), Cerence, Project_Prometheus_(company)): no 429s this
  round. Youibot and Sand_AI have no page.
- **Firm sites**: nianticspatial.com/careers lists offices (San Francisco HQ, Sunnyvale, Bellevue, London research HQ,
  Tokyo); cerence.com/about/careers lists 16 offices with addresses; plus.ai pages now render text (offices, SPAC
  releases); ricursive.com gives no figures; en.youibot.com is a JS shell.
- **Cerence IR** (investors.cerence.com, the firm's own IR host): its copy of the FY2026 10-K says "As of September 30,
  2026, we had approximately 1,200 full-time employees". No sec.gov host was contacted.
- **HKEXnews** active-applications JSON (`ncms/json/eds/appactive_app_sehk_e.json` and `_c.json`) answers, but
  Youibot is not in it under any name I matched (Youi, 優艾/优艾, 機器人); its PHIP list was not found.

## Borderline calls for a human

- **Cerence headcount** comes from a 10-K, read on the firm's own IR host, not on sec.gov. The brief allows IR-host
  reports but says not to use a figure whose only source is an SEC filing; please confirm. Category `applied_ai`
  (in-car conversational AI); `model_builder` (speech) is arguable. Listed, so funding null. Founders empty (2019
  spin-off from Nuance). Two Shanghai offices on the page (Century Avenue office and a Xinjinqiao Road "GARAGE"):
  recorded once, with the Century Avenue address.
- **Niantic Spatial funding 0.25**: Wikipedia says it "was initially capitalized with $250 million", $200m from
  Niantic's balance sheet plus a $50m investment from Scopely (Barron's, paywalled, not read). Only the $50m is outside
  money; if parent capital should not count as funding, set `funding_usd_bn` null and keep the note. It then meets
  criterion 3 only at the $50m line. Category `model_builder` (Large Geospatial Model). Founder John Hanke per the
  Wikipedia infobox. Employees unknown.
- **Sand.ai** still lacks an HQ city source; it likely qualifies (model_builder, $300m raised in 2026).
- **Huixi**: TechNode 2022 names "Hefei Huixi Intelligent Technology"; whether this is the same firm as the 2026
  robotics-chip Huixi, and whether Hefei is its HQ, is unconfirmed.

## Not reached

Youibot's HKEX prospectus (would give headcount and HQ); Barron's on Niantic Spatial; any source for Kairos Materials'
HQ; Ricursive funding amounts (NYT/WSJ, paywalled). No web searches, nothing sent to barred hosts, no background
processes.
