# profiles_ai_d, wave 31 (products / founders / founded for AI firms, list B, continuation)

Ran 08:28 to about 08:36 UTC. Started from the wave-30 "Not reached" list (products-only firms from targets row 111 on,
founders for Chinese firms), then other targets rows 116-232 not rejected before, then firms missing founders.

## Method
- tools/: t.py, gp.py and add.py (from prior-tools/wave30-tools), plus new heads.py (homepage title, h1-h3 headings and
  product/platform/solution links; writes parsed extracts to dl/heads.jsonl) and wk.py (Wikipedia infobox reader,
  3.2 s spacing, stops after two 429s).
- 1 web search used (Nooks founders); the answer was confirmed on nooks.ai's own blog before use.
- Wikipedia: 5 requests, all 404 (zh 硅基流动, zh 声智科技, en Nooks_(company), ja Rinna, en Reve_(company)); no 429s.

## Sources and reliability
- Firms' own pages, direct statements: skillcorner.com, gradium.ai, alembic.com/platform, dreamgroup.com, dreamlabs.ai,
  enveda.com/pipeline, traversal.com/about, nooks.ai blog post (2024-12-05) and nooks.ai/about.

## For a human
- SkillCorner: wave 30 rejected these same names (Physical Data, Game Intelligence, XY Tracking Data) as generic data
  types. I kept them because the site's Products menu lists them as its products (/products/football/...); drop the
  record if you agree with wave 30.
- Gradium: "Full-Duplex TTS" is a model name on the homepage but reads close to a generic phrase; Phonon is clearly named.
- Enveda: products are drug candidates (ENV-294, ENV-308, ENV-6946) from the pipeline page, not software.
- Alembic: products are "Alembic Causal Intelligence Platform" and "Alembic Intelligence Brief"; the site also says Alembic
  Guitars is a different firm (same-name trap for anyone searching).
- Tenzai: tenzai.com JSON-LD lists founders Pavel Gurvich, Ariel Zeitlin, Ofri Ziv, Itamar Tal and Aner Mazur and
  foundingDate 2025; targets.tsv says founders are already stored, so nothing written. Worth a cross-check.
- Single-product firms left out (task needs 2-8): Scout AI (Fury), DatologyAI (Datology Curation Studio),
  Elorian (Glimpse), ForSight Robotics (JASPER), TypeSafe AI (Jev), Avicena (LightBundle, wave 30), Labelbox (Alignerr).
  If one named product is acceptable, these are ready to add from the pages listed in rejected.tsv.

## Blocked / dead ends
- robots.txt denies us: lexroom.ai, depthfirst.com, reactor.inc, rinna.co.jp, xinchenai.com.
- JS-rendered or empty: periodic.com, neolix.ai, hidreamai.com, aurascape.ai/platform, reve.com (redirects to app),
  outrider.ai (HTTP 202).
- Most remaining targets name only "the X platform" or generic solution areas.
- Chinese firms: siliconflow.cn/about gives founded 2023 (already stored) but no founder; soundai.com, pharmolix.com,
  lingxinai.com served no founder names.

## Not reached
- Founders for LiblibAI, SoundAI, PharMolix, West Lake Xinchen, EFFYIC, Lingxin AI, SiliconFlow (need a news source;
  TechNode REST search not tried).
- Founders for Reve, Lyte, Embo, Inherent, Accrual, Walden Robotics, Parallel Systems (own pages name none).
- Products for Physical Intelligence (429 in wave 30, not retried), Infinigence AI (Chinese product names not parsed),
  Gambit Security, Kai, General Compute and other platform-only firms.
- Targets rows 57-110 were covered by earlier waves; rows without a website (AIM, Anew Labs, Brahma AI, Casap, Humble
  Robotics, Ivo, Moffett AI, Nevis) not tried.

## Counts
- review.jsonl: 8 records (products 6: SkillCorner, Gradium, Alembic, Dream, Dream Labs, Enveda; founders 2: Traversal,
  Nooks). Checker: 0 issues.
- rejected.tsv: 57 rows (one per firm checked and left out).
