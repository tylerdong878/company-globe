# ai_cov65, wave 43 (2026-12-25, 08:13-08:19 UTC; stopped early on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 0 records. `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 13 rows (plus header): every AI-flavoured round of $50M+ in my slice that was not already known.
- Web searches: 0 of 2. No barred hosts, no archives, no keys. The only host contacted was www.finsmes.com
  (robots.txt, then 13 WP REST pages). No page was saved except robots files in dl/robots (kept by t.py).
- `work/fin.jsonl`: FinSMEs REST titles and short excerpts for 2025-01-01 to 2025-03-31 (1,251 posts,
  `search=funding`, 13 pages, fully paged).
- Scripts in `work/` (copied from wave 42): f.py (now blocks a whole domain, so www.x.com = x.com, and treats any
  HTTP 202 as a refusal), fin2.py (dates changed to my slice), screen.py ($50M+), screen20.py ($20M-$49M), plus the
  unused wave-42 writers and helpers.
- One background command (a local grep of ../known_*.tsv, ID b0k1soho5; the tool moved it to the background) finished
  on its own (exit 0). It made no web requests. Nothing is still running.

## Refusals met
- None. www.finsmes.com answered HTTP 200 to every REST page; work/refused.txt was never created.

## Sources and reliability
- FinSMEs WP REST (titles and excerpts, read 2026-12-25): reliable for round size, date and HQ city. The screen found
  179 rounds of $50M+ in Q1 2025, 62 already in known_*.tsv or prior rejected files. Of the 117 new ones, 13 mention
  AI. None is an AI-native firm: they are insurers, fintechs, data or analytics businesses, or existing software with
  AI added (see rejected.tsv).
- All wave-15 leads in TASK.md (Netic, Fortell, Monaco, Enter, Letta, Ello, Undermind, Scite, Handshake AI) are
  already in the prior rejected files or known_ai.tsv, so I did not check them again.

## Borderline calls for a human
- Sardine AI ($70M Series C, San Francisco) and Graphite ($52M Series B, New York) were rejected from the FinSMEs
  excerpt alone, without reading their own sites. Sardine calls itself an "AI risk platform" (fraud and compliance).
  Graphite is a code-review tool whose AI reviewer came later. Either could be read as AI-native.
- 73 Strings: rejected under the analytics project decision. Its platform is AI-based private-markets data extraction
  and valuation.

## Not reached
- Rounds from $20M to $49M in Q1 2025 (work/screen20.py lists 38 AI-flavoured ones). Firms there could qualify on a
  stated total of $50M or more, or 50+ staff stated by the firm. None of these is in known_*.tsv or the prior rejected
  files. Most promising, to check on their own sites: Auditoria.AI ($38M B), VideaHealth ($40M B), Music AI ($40M A,
  Moises), Unique (Zurich, $30M A), Freed ($30M A), Regie.ai ($30M B), Maki ($28.6M A), Atomicwork ($25M A),
  Voyantis ($41M), Conifers.ai, Paxton, Auxia, Perfect, Layer Health, Ataraxis AI. MemryX (edge AI chips) belongs to
  the semi dataset. Nomagic, Ati Motors and 75F are AI on robotics or HVAC (project decision: likely out).
- Posts whose titles do not use the "X Raises/Secures/..." form (only scanned for AI wording: none qualified), and
  rounds under $20M.
- Own-site checks for Sardine AI and Graphite (see above).
