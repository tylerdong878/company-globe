# NOTES: bio_cov_private8, wave 61 (stopped on the coordinator's wrap-up call, about 17:41 UTC)

## Output
- raw.jsonl: 2 records (HIPRA, AusperBio). `python ../check_raw_bio.py raw.jsonl`: 0 issues.
- rejected.tsv: 15 candidates (plus the header line).
- 1 web search used (AusperBio total funding). One background FinSMEs sweep (scripts/fq.py) was stopped on the
  wrap-up call by its task id before it printed results; nothing from it was used. dl/ holds only robots files and t.py's PDF temp files are deleted.

## Sources and reliability
- HIPRA: 2025 Non-Financial Information Statement PDF (static-web.hipra.com/2026-09/einf-2025.pdf, verified Apr 2026):
  "A 31 de diciembre de 2025, el equipo humano de HIPRA estaba compuesto por 2.757 personas" (average 2,782); head office
  Avda. la Selva 135, 17170 Amer (Girona). History page: a 1954 Madrid lab named HIPRA (after its creators' surnames,
  Hidalgo and Prada) bought in 1971 and moved to Amer: founded 1954, founders left empty (surnames only). Product
  BIMERVAX (human COVID-19 vaccine, named in the report). HQ pinned at Amer city centre (en.wikipedia Amer, Girona).
- AusperBio: total from Pulse 2.0 (28 Aug 2026: "brings AusperBio's total capital raised since 2024 to $360 million")
  and Value Add VC (27 Aug 2026, same figure, and "AusperBio is headquartered in San Francisco with research and
  development operations in China"). Hangzhou office from FinSMEs REST excerpts ("San Francisco, CA- and Hangzhou,
  China-based") and its own site's Hangzhou entity name. Its own site (ausperbio.com) is a script-rendered app, so the
  firm's own release could not be read; PR Newswire and AOL copies are robots-denied.

## Borderline calls (for a human)
- HIPRA's category: animal health is its largest line; I used `biotech` with tag animal_health (vaccine developer).
  Per the animal-health rule only the HQ city is pinned: its Arbusset site is an experimentation (animal) centre, and the
  other Amer/Aiguaviva sites and the Brazil plant were not type-checked one by one.
- AusperBio: HQ rests on a news report (Value Add VC), not the firm's own page (its site is unreadable by script).
  Confidence medium. Funding total is the stated $360M, not a sum of rounds.

## Blocked this wave
- kmbiologics.com: HTTP 403 (domain refused). Robots deny: www.prnewswire.com /search, www.aol.com /articles.

## Not reached / leads
- Norbrook: its Companies House full accounts (NI007665) are image scans; a text copy or another dated source is needed.
- Sanbe Farma: own page says 8,000 personnel but undated; a dated figure would qualify it.
- Chia Tai Tianqing: no headcount on its overview (Sino Biopharmaceutical is held).
- Not reached: União Química (IR documents load by script), Cristália, USV; Japanese subsidiaries beyond those listed;
  a fresh FinSMEs sweep of $150M+ rounds since 2025 (scripts/fq.py is ready).
