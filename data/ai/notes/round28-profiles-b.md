# profiles_ai_b, wave 25 (products / founders / founded for AI firms, list B)

Ran from 03:07 to about 03:16 UTC (13-minute slot). Records: 9 in review.jsonl (products 5, founders 3, founded 1); checker 0 issues. Scans stopped by PID at 03:14 UTC.

## Method
- `tools/wikiscan.py` (copied from prior-tools, spacing raised to 3.2 s, stops after two HTTP 429s): en.wikipedia `/wiki/<name>` then
  `/wiki/<name> (company)`, infobox Founders/Founded/Products and website match. Ran in the background (PID in dl/wikiscan.pid),
  reached about the first 50 of 234 targets; no 429s seen. Output dl/wiki.jsonl (parsed extracts only).
- `tools/sitescan.py` (copied, now also scans firms missing `founded`): JSON-LD founder/foundingDate and "co-founder"/"founded in"
  snippets on homepage, /about, /company. Reached about 55 firms. Output dl/site.jsonl.
- `tools/gp.py` (new): fetch one page with t.get and print regex hits plus JSON-LD founder/foundingDate; used for hand checks
  of product and team pages. `tools/links.py`: product/solution nav links on a homepage. `tools/add.py` appends a review record
  after checking the name is in known_ai.tsv.

## Sources and reliability
- Firms' own pages (preferred.jp, xverse.cn, pkshatech.com, inclusion-ai.org, Motif's Hugging Face org page, mujin.co.jp,
  firmus.co, abejainc.com, qdrant.tech JSON-LD): direct statements, good.
- en.wikipedia infoboxes: most targets (Chinese/Korean labs, corporate units, young startups) have no page; low yield this round.

## For a human
- ABEJA founder name is romanised by us from 岡田 陽介 (Japanese company page); the English spelling Yosuke Okada is standard.
- Motif Technologies products come from its Hugging Face org page (our stored website for it); these are model releases.
- inclusionAI products (Ming-flash-omni-Preview, Ming-Omni-TTS) are model names; the page also says inclusionAI was founded by
  Ant Group, so no founders.
- Lightning AI: lightning.ai/about has "Founded in 2023 and backed by the Navigation Fund", which looks like it describes a
  partner organisation; not used.
- Modal: en.wikipedia "Modal (company)" is a different firm (modalup.com, 2015); same-name trap, not used.
- Eudia: en.wikipedia "Eudia (company)" infobox lists founders Omar Haroun, Ashish Agrawal, David Van Reyk; we already have founders.

## Blocked / dead ends
- lovable.dev and enflame-tech.com and inceptionai.ai and harrison.ai answer 403; wayve.ai answers 202 (bot challenge);
  metax-tech.com no answer; minieye.cc robots.txt denies us.
- Many product pages (HappyRobot, Eudia, Assort Health, PhysicsX, UVeye, Encord, Qodo, Zoox, Reka) are JS-rendered or use only
  generic names, so a plain fetch gives no named products.

## Not reached
- Wikipedia scan beyond about row 50 and site scan beyond about row 60 of targets.tsv (rest of 234); hand checks only for the
  top ~50 plus a few mid-list firms. Scans resume from dl/wiki.jsonl and dl/site.jsonl.
