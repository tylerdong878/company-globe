# ai_cov78, wave 51 (2026-12-27, 12:18-12:28 UTC)

## Outcome
- `raw.jsonl`: 2 records: Pixellot, Letter AI. `python -I ../check_raw_ai.py raw.jsonl` gives 0 issues.
- `review.jsonl`: none.
- `rejected.tsv`: 27 rows plus the header.
- Web searches: 2 of 2 (Archetype AI total, Letter AI total). No barred hosts, no archives, no keys, no
  sub-agents, no background processes. Fetches all went through tools/t.py (barred list, robots per RFC 9309,
  no redirects followed). Raw portfolio HTML was deleted after parsing.
- Scripts in `work/`: pf.py (page fetch), ex2.py/ex3.py (portfolio name extraction and screening against
  ../known_*.tsv and every rejected file, via chk.py copied from wave 50), gc.py (General Catalyst pagination,
  slugs in work/gc_slugs.txt), gcp.py (GC company pages, extracts in work/gcp_out.txt), pg.py (page key lines).

## Portfolio pages (the TASK's "Not reached" list)
- Read 2026-12-27 (robots allowed all four): airstreet.com/portfolio (83 links), khoslaventures.com/portfolio
  (116 names; the page is a first load, other sections may hold more), indexventures.com/companies/ (336 slugs),
  generalcatalyst.com/portfolio plus 6 more pages of its main list (?f75a35e2_page=2..7; 636 slugs in all).
- Almost every AI name on them is already in known_ai.tsv or an earlier rejected file (Abacus.AI, Hebbia, Cradle,
  Tessl, Ineffable Intelligence, Rad AI, Lambda, Tolan, Wordsmith, Lightning AI, PolyAI, Ellipsis Health,
  Recursive Superintelligence, Vinci, Portola; rejected before: Covariant, Chroma, V7, Jack & Jill, Thread AI,
  Duvo, nexos.ai, Terra AI, Ankar, Fern Labs, Lato, Reflex, Vayu, Unit, Valence, General Reasoning, Basis).
- Basis (Khosla) was rejected in wave 20 because getbasis.ai bars us in robots.txt; that still stands.
- New AI-looking names were triaged on GC's own company pages ("Industry: Artificial Intelligence" and blurbs) and,
  for five, their home pages: none showed a stated total of USD 50m+ or 50+ staff (rows in rejected.tsv).
- GC's 300+ other new names are non-AI by their slugs (health services, consumer, fintech, energy). I did not open
  each one. Index's new names are mostly consumer, fintech and SaaS. None was written from a slug alone.

## Records
- Letter AI (overturns wave 50's rejection): the YC profile (read 2026-12-27) gives "Team Size: 70", "Founded:
  2023" and "Location: Chicago, IL". That meets the 50+ staff bar (YC profile). Founder: YC lists Ali Akhtar as
  its only active founder. The funding note is the firm's own blog post of 2026-02-24 ($40M Series B led by
  Battery Ventures). No total is stated, so funding_usd_bn is null (one outlet's "nearly $51 million across two
  rounds" was seen only in a search summary and was not used). San Francisco was left out: the YC job page has only
  one posting, listing Chicago/SF/remote. Product "Letter Compass" comes from the same blog post.
- Pixellot (wave 50's "second look"): pixellot.tv/about says "Founded in 2013" and that it does automated sports
  production "Utilizing Artificial intelligence (AI), machine learning, fixed and portable camera arrays". The
  press-release index lists "PIXELLOT RAISES $161 MILLION" (Series D led by PSG, 2022-06-21). FinSMEs REST excerpt
  (2026-01-29): "a Petach Tikva, Israel-based provider of AI-automated sports production and streaming solutions,
  raised $35m". That meets bar 3 (a round of USD 50m+ plus a round since 2023). No total is stated, so funding is
  null. Founders "Gal Oz, and others": the team page calls him "Co-Founder and CTO" and says "In 2013, he
  co-founded Pixellot"; other co-founders are not named. Products come from press-release titles (Show S3 camera,
  DoublePlay baseball camera system). HQ is a city pin (Petah Tikva, from ../known_pins.tsv, Central District). The
  site gave no street address on the pages read, and other offices were not checked.

## Borderline calls for a human
- Pixellot scope: an AI-native sports-video company from its founding, but it sells camera hardware plus a streaming
  and OTT platform. I judged it AI-native (the product is automated production by computer vision), not hardware
  with AI added. A human may disagree. Category set to applied_ai.
- Letter AI scope: generative-AI sales enablement, founded 2023 as AI-native. I treated it as applied AI, not as an
  existing software category with AI added.
- Second looks kept out: Sapiom (payments for AI agents: out under the project decision on fintech, though one could
  argue it is infrastructure built for AI), Sirona Medical (imaging IT), Sona (workforce software), Genius AI
  (GlossGenius salon software). Archetype AI: one search found only $35M Series A and $13M seed coverage, and no
  stated total, so it stays under the bar.

## Refusals and robots
- None met. recursive.com's www host 308-redirects to the bare domain (followed by hand, same site).
  supportlogic.io 301s to supportlogic.com: not followed (time).

## Not reached
- Stated totals for Bespoke Labs, Flam and Dalpha (not re-checked). Their YC profiles, if any, were not looked up.
- Khosla sections beyond the first page load. Each GC and Index non-AI-looking name was not opened.
- Unopened leads from these pages: New Quest (new.quest, Air Street), Villa Moves, SupportLogic (.com),
  Polimorphic, Coval and Context.dev own sites.
- Wave 50's own-site-not-read list (NeoCognition, Poetiq, Standard Template Labs, Convey, Lassie, Nova
  Intelligence) is still open.
