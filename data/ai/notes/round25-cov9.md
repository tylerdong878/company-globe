# ai_cov9, wave 22 (2026-12-19, 11:26-11:35 UTC; deadline moved from 12:05 to 11:35)

Output: `raw.jsonl` (2 records: DualEntry, Unify), `rejected.tsv` (4 lines: Rox held; Handshake AI, Mytra, Clay
scope). Scripts in `work/` (s.py page/board/FinSMEs-REST reader, g.py/h.py greps, p.py portfolio-page
name extractor vs held names, w.py record writer); all fetches through tools/t.py (robots obeyed). Web searches: 0.
No barred or blocked hosts; FinSMEs REST excerpts only; no raw pages kept.

Already settled by earlier waves (skipped): Enter (held), Scite (acquired), Letta, Ello, Undermind (wave 19 rejects).

## Sources
- DualEntry: home/about JSON-LD (name DualEntry, legalName Entry, Inc., foundingDate 2024, "AI-native ERP");
  footer address "7 World Trade Center, Floor 39, New York, NY 10007" (kept as address, city pin, not geocoded);
  home page banner "DualEntry raises $90M from Lightspeed, Khosla Ventures, Google Ventures ... Series A"; FinSMEs
  REST excerpt 2025-10-02 ($90M Series A, NYC-based); its Ashby board (slug dualentry, 64 jobs, names the firm) says
  "In just 2 years we've raised $100M+ from Lightspeed, Khosla Ventures, Contrary and Google Ventures" (read
  2026-12-19) -> funding_usd_bn 0.1 (a floor). Board cities: New York City 49 on-site, London 5 (hybrid),
  San Francisco 3 (hybrid), rest remote.

- Unify: blog/series-b (Austin Hughes, Co-Founder & CEO; $40M Series B led by Battery Ventures; "We've assembled a
  team of 50 talented individuals", 2025-07) -> employees 50 (bar criterion 2); next-chapter post (2026-06-24):
  "Connor and I founded Unify 2 months after ChatGPT's release in January 2023" -> founded 2023. JSON-LD legalName
  Unify GTM, Inc. HQ San Francisco per FinSMEs REST excerpt; Ashby (slug unify, 13 jobs): SF office 13, NY office 13.

## Calls for a human
- DualEntry: London and San Francisco added from hybrid postings (Ashby flags them isRemote); drop them if hybrid
  does not count as an office. Founders Benedict Dohmen and Santiago Nestares from the "Meet our founders" block on
  /about-us. Employees not found. $100M+ is a floor.
- Unify: co-founder "Connor" is named by first name only, so founders is ["Austin Hughes", "and others"]. Headcount
  50 is from 2025-07. Funding total not stated (rounds not added). Next-chapter post is a product/waitlist note, not an acquisition.

## Not reached
- Portfolio pages were fetched and parsed (robots allowed) but the unheld names were not reviewed for AI scope:
  Index (348 unheld of 438), Khosla (160/202), General Catalyst (100/120), Air Street (56/83), a16z (805/934; the
  wave 15 a16z list w1.json was not in prior-tools, so this re-parse replaces it). Lists are in `work/p_out.txt`.
- Monaco/Campfire employee counts; DualEntry headcount; Unify co-founder Connor's surname.
