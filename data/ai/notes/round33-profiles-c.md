# profiles_ai_c, wave 30 (products / founders / founded for AI firms, list B, continuation)

Ran 08:06 to about 08:15 UTC. Started from wave-25 "Not reached" (targets.tsv rows 57-235).

## Method
- tools/ copied from prior-tools/wave25-tools. sitescan.py and wikiscan.py set to start at targets row 57 (prior scans reached ~50-60).
- sitescan.py (own sites: homepage, /about, /company; JSON-LD founder/foundingDate and co-founder snippets) ran in background,
  PID in dl/sitescan.pid; reached about 70 firms past row 57. Output dl/site.jsonl (parsed extracts only).
- Ordered wikiscan.py stopped by PID after ~17 firms (mostly 404s); replaced by tools/wikiscan2.py, which takes a
  "|"-separated list of names and checks only firms likely to have an en.wikipedia page (3.2 s spacing; no 429s seen).
  Output appended to dl/wiki.jsonl.
- tools/gp.py (now prints UTF-8) for hand checks of product and about pages; tools/add.py appends review records.
- No web searches used.

## Sources and reliability
- Firms' own pages (firmus.co/about, coherehealth.com, attotude.com/about-us, worldlabs.ai/about, stockmark.co.jp,
  resemble.ai, pixverse.ai/en, realitydefender.com, deeprobotics.cn/en): direct statements, good.
- en.wikipedia infoboxes: Qodo (employees 100, 2025), G42 (company) (employees 25,000, 2024). Most targets have no page.

## For a human
- G42 employees 25,000 (2024) is the Wikipedia infobox figure for the whole group, including subsidiaries.
- OpenRouter: en.wikipedia infobox shows "Owner: Stripe, Inc."; we did not read a source for an acquisition, so parent
  was not set. Worth checking.
- PixVerse products include R2, named on pixverse.ai next to V7/V6; we did not confirm what R2 is (C1, API, CLI dropped to keep 5 items).
- Deep Robotics: J60 is a joint module, DR02 a robot; both are named product lines on the English homepage.
- Mythic: mythic.ai/company names Laura Fick as co-founder only; founders not set (would need "and others").
- Arcade (arcade.dev): "Arcade Registry" and "Arcade Runtime" may be product names; left out.
- en.wikipedia "World Labs" serves the Fei-Fei Li article (redirect); not used.

## Blocked / dead ends
- horizon3.ai 403; physicalintelligence.company 429; lejurobot.com robots.txt denies us.
- Many homepages are JS-rendered (hume.ai, robotera.com, chaidiscovery.com, normalcomputing.com, nixtla.io) or use only
  generic names, so a plain fetch gives no named products or founders.
- Site scan mostly finds founders for firms that already have them (it scans firms missing `founded`), low yield.

## Not reached
- Site scan beyond about targets row 125; hand product checks for most "products-only" firms from row 111 on
  (e.g. Gradium, Salience Labs, Charta Health, Corma, DeepInfra, Infinigence AI, Periodic Labs, Regard, Vahan,
  Alembic, Numerion Labs, OpenScale, Bretton AI, Lexroom, Anthrogen, Aurascape, Blitzy, DatologyAI, Neolix,
  Outrider, Playground, Siro, SkillCorner, Tenzai, Theker, TypeSafe AI, Volantis, Scout AI, Qualified Health, Marlowe)
  and founders for Chinese firms (SiliconFlow, LiblibAI, Lingxin AI, SoundAI, PharMolix, West Lake Xinchen, EFFYIC).
- World Labs: checker flags "founders on a division" because known_ai.tsv stores parent AMD. worldlabs.ai/about describes an
  independent startup founded by Fei-Fei Li and three others; AMD is an investor. The stored parent looks wrong; record kept.
- Resemble AI products trimmed to 5 (Resemblyzer dropped) for the checker limit.
- Same-name trap: en.wikipedia "Playground (company)" is a personal-lubricant firm, not our Playground (playground.com).
- Background scans stopped by PID at about 08:15 UTC (sitescan 36728, wikiscan2 9500). dl/robots (cached robots.txt files)
  deleted; dl/site.jsonl and dl/wiki.jsonl are parsed extracts and can seed a later round.

## Counts
- review.jsonl: 11 records (products 6: Cohere Health, Stockmark, Resemble AI, PixVerse, Reality Defender, Deep Robotics;
  founders 3: Firmus, AttoTude, World Labs; employees 2: Qodo, G42). Checker: 1 issue (World Labs founders on a division,
  explained above).
