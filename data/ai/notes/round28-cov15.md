# ai_cov15, wave 25 (2026-12-20, 03:07-03:14 UTC)

Output: `raw.jsonl` (3 records: Slingshot AI, Distyl AI, Abacus.AI), `rejected.tsv` (6 lines: Replicate, Insitro,
Descript, Anyscale, Adept, Adaptive ML). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Scripts in `work/`
(b.py = Ashby/Greenhouse/Lever location counts; g/k/n/q/v/p.py = robots-aware page fetch + regex extracts; e.py = Epoch
all_ai_models.csv organisation filter). Every fetch went through tools/t.py. Web searches: 4 of 4 (Distyl funding, Slingshot
funding, Anyscale recent rounds, Descript recent rounds). No barred hosts used; no raw pages kept.

## Sources and reliability
- Firm sites (distyl.ai about/news, talktoash.com news, insitro.com, abacus.ai/about, descript.com, anyscale.com/careers,
  replicate.com/blog, adaptive-ml.com): good; main source for HQ, offices, founders.
- PR Newswire (Distyl $175M release, linked from distyl.ai/news) and PRWeb (Descript 2022 release): firm press releases, good.
- goodwinlaw.com (Slingshot "based in New York City and London", total $93M): law-firm deal note, good.
- Ashby boards: distyl (SF 22, NY 22+, London 2), slingshotai (London 3, New York 1), anyscale (SF, Bengaluru, Palo Alto),
  insitro (South San Francisco 17), mintlify (SF 6); descript on Greenhouse (SF / remote).
- epoch.ai/data/all_ai_models.csv: Smaug-34B and Smaug-72B credited to "Abacus AI" (2024-07-03) -> criterion 1.
- SiliconANGLE REST search now answers 403 (nginx) to us; don't rely on it this wave.
- businesswire.com: robots deny. www.adept.ai: HTTP 403 (robots allows).

## Borderline calls for a human
- Distyl AI: The Information headline calls it an "AI consulting startup"; the firm presents a platform (Distillery) and
  forward-deployed AI systems. Written as applied_ai; check against the "consultancies selling AI services" exclusion.
  Funding total not stated by a source (only round sizes), so funding_usd_bn is null.
- Slingshot AI: HQ set to New York (goodwinlaw lists "New York City and London"; New York first). Founders and founding year
  not found in a primary source (search snippets name Daniel Cahn as CEO and Neil Parikh as President), so founders [] and
  founded null.
- Abacus.AI: category applied_ai (ChatLLM, agents) though it also fine-tunes Smaug models; founding year not on its page.
- Replicate: joined Cloudflare (blog post 2025-11-17) but replicate.com still runs; may count as a distinct brand.
- Insitro, Descript, Anyscale: likely notable but bar not confirmed from allowed sources (no round since 2023, no firm-stated
  headcount, no Epoch credit). Anyscale: one aggregator claims an Nscale acquisition (2026-07), unverified.

## Not reached
- Mintlify (no funding/headcount found; Ashby shows 6 SF roles), V7 (v7labs.com gave no facts; no board under v7/v7labs),
  Ambient.ai (no facts on homepage; /company 404; no board), General Reasoning (gr.inc no facts; no board found).
- Wave 23's "Not reached" list and the wave-15 leads (Founders Fund AI leads, a16z names after "Inductive Bio", Letta, Ello,
  Undermind, Scite, Index/Khosla/General Catalyst/Air Street portfolios): not started this wave.
