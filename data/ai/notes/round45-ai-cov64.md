# ai_cov64, wave 43 (2026-12-25, 08:13-08:18 UTC; stopped early on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 0 records. No firm was verified on its own site before the wrap-up order. `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 8 rows (Q2-2025 FinSMEs names that fall under the project decisions, plus Anysphere, which wave 42 already settled).
- Web searches: 0 of 2 used.
- No background processes started.
- Raw downloads: none saved. Pages were parsed in memory and only robots files are in dl/robots. `work/fin.jsonl` holds the FinSMEs REST titles and excerpts (1,400 posts, search=AI, 2025-04-23 to 2025-06-30). Scripts are in `work/`: f.py (refusal memory checked before every request), fin2.py, screen2.py, pr.py and lk.py (own-site probes), plus wlib.py and w1.py (writers, not used).

## Refusals met
- None. No 403/429/430, bot check or 202. work/refused.txt was never created.
- Note: https://sema4.ai/company/ redirects to an aijourn.com article. Nothing from that page was used.

## Sources and reliability
- FinSMEs WP REST (titles and excerpts only), pages 1-14 of search=AI, after=2025-04-01, before=2025-07-01. All 14 answered 200. The oldest post reached is dated 2025-04-23.
- Screened against ../known_*.tsv and the prior rejected files with screen2.py (rounds of $50M or more). Excerpts that state a total were also checked.

## Borderline calls for a human
- Akido (Los Angeles, "AI and care delivery company", $60M Series B, FinSMEs 2025-05-16; site akidolabs.com, title "Re-engineering healthcare around AI"): it is a care provider using its own AI (ScopeAI). It may be AI-native applied_ai, or it may be healthcare delivery with AI added. Not settled. The /about page (it redirects to /about2) renders its text in scripts, so no founders, founding year or HQ were read.
- Sema4.ai (enterprise AI agent company; FinSMEs 2025-06-04 says Atlanta, GA and "total Series A funding to $55.5m"): this looks like it meets the bar as a stated total of $50M or more with a 2025 round. It is not written because the own-site about and contact pages (https://sema4.ai/about-us/, /contact-us/) were not read before wrap-up. Robocorp is listed on its site as a product, so a human should also check that Robocorp is not already in our data.

## Not reached
- FinSMEs Q2-2025 posts from 2025-04-01 to 2025-04-22: REST pages 15 and later of search=AI were not fetched.
- Q2-2025 rounds under $50M without a stated total were not screened. This includes Pano AI's stated $89M total, but Pano AI is already known.
- Sema4.ai and Akido records: see above.
- Arbiter (NYC care orchestration, $52M at a $400M valuation, FinSMEs 2025-11-19): own website not found or checked.
- Hypha (NYC "AI-native asset intelligence platform", $50M seed, FinSMEs 2026-06-11): unsettled. hypha.ai may be a different firm (wave 42).
- Manifest (SF, Harbor Hub, $60M seed, FinSMEs 2026-12-17): unsettled. It is not the Westport, CT cybersecurity Manifest ($15M Series A, 2025-04-30), which is a same-name trap.
- Aries Global (London, "AI platform supporting B2B technology businesses", $500M, FinSMEs 2026-12-01): website not found.
- Tessera Labs, Entire: unsettled. entire.io answered 200 in wave 42 but no text was parsed.
- Wave-15 leftovers in TASK.md (Netic, Fortell, Monaco, Enter, the a16z names after "Inductive Bio", Letta, Ello, Undermind, Scite, Handshake AI, and the Index, Khosla, General Catalyst and Air Street portfolio pages).
