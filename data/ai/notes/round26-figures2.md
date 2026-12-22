# figures_ai2, wave 23 (headcounts and founded for AI firms)

Started 11:45 UTC with a hard deadline of 11:55, so this is a short run (about 15 tool calls).

## What was done
- `scripts/site.py` (wave-22 site.py pointed at this folder, skipping the 263 firms in prior-data/site_out.jsonl): robots-aware
  scan of homepage, /about, /about-us, /company, /careers for the remaining independent targets. Output `site_out.jsonl`
  (119 firms). With the wave-22 output this covers all independent targets with a website except the barred ones
  (Reflection AI, Upstage, humans&, Hark, Odyssey) and two slow Chinese sites (Tecorigin, X Square Robot) that had not
  answered when the scan stopped.
- `scripts/mk.py` turns single, consistent JSON-LD `foundingDate` values into `founded` records (review.jsonl).
- `scripts/wk.py` / `wk2.py`: hand-check of the Wikipedia infobox headcounts that the wave-22 notes listed (`scripts/wk_out.jsonl`).

## Sources and reliability
- Firm JSON-LD `foundingDate` on the firm's own site: recorded as `founded`. The checker reported no clash.
- No new headcount was found: the JSON-LD `numberOfEmployees` values seen were ranges (Meshy 50-100, Traversal 11-50,
  Nooks min 200) or text (Qualified Health), and the two text hits were founder bios about other companies (Nscale,
  Qualified Health). All are in rejected.tsv.

## Wikipedia hand-check (all rejected)
- Safe Superintelligence 50 (July 2025), Multiverse Computing 480 (2026), Baichuan AI 170 (2023), Runway 265: the infobox
  figure carries no citation at all.
- Sakana AI 20 (2024): cites a Bloomberg article dated 2024-09-17 (paywalled, not read) and sakana.ai/seed-round. The firm's
  seed-round (2024-01-16), series-a (2024-09-04) and series-b (2025-11-17) pages state no headcount. A human with Bloomberg
  access could confirm the 20 figure.
- No 429s from Wikipedia (5 pages, 3.2 s apart).

## Borderline / for a human
- Founded values are from JSON-LD only (one value per firm; a homepage JSON-LD block can describe a product rather than the company).
- Appier (TSE-listed): /ja-jp/company, /en/company, /en/about-us all 404; its 有価証券報告書 was not found in time.

## Not reached
- Divisions, cninfo annual reports, Japanese yuho (Appier), Korean firms, Companies House for the remaining UK firms, and the
  wider Wikipedia scan (~400 lookups; wave 22 covered 63).
