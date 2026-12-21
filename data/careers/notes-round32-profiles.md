# Wave 22, profiles_quant: founders (and founded) for quant firms

No prior-notes files or prior-tools were in this folder, so the tools are new:
- `tools/wikifounders.py`: for each target, in targets.tsv order, reads `en.wikipedia.org/wiki/<our name>` and
  `/wiki/<first alias>` (and `zh.wikipedia.org/wiki/<native name>` for firms with a Chinese name) through `t.get`
  (robots-aware, 1.1 s per host plus 0.15 s, so about 1.3 s between Wikipedia requests). A page counts only when
  BOTH its infobox website is on the firm's own domain AND its title matches our name or an alias (after dropping
  LLC/Ltd/Inc etc.). Founders come from the infobox `Founders`/`Founder` row only; `founded` only where our record has
  none. Pages that matched on one test only went to `border.jsonl` for hand review.
- `tools/aboutsnips.py`: for the top 210 targets, fetches the homepage and up to 3 about/history/team pages on the
  firm's own domain and saves sentences mentioning founders, plus any JSON-LD `founder`. These were read by hand;
  a record was written only where the firm's own page names the founders.

## Result (deadline moved to 11:35 UTC; sweeps stopped by PID at 11:32)
- Wikipedia sweep reached targets 0-~88 of 998 (progress.log). It found matching pages (domain and title) for few
  firms, and none with a usable named Founders row: Geode has no Founders row; Chicago Trading Company's row reads
  "Five partners formerly of O'Connor & Associates" (no names), so that auto-written record was removed by hand.
  review.jsonl is therefore empty. 6 one-test-only pages are in border.jsonl (none useful; Wanyan is a clan page).
- About-page sweep read 93 of the top 210 targets (about_A/B/C.jsonl). Founder sentences found mostly unnamed
  ("founded by IIT Delhi grads", "founded by experienced high-frequency traders"). For a human: Brummer & Partners'
  own JSON-LD names "Adrian Brummer" as founder, which differs from the usual account (Patrik and Christer Brummer);
  Elequin Capital's team page lists a "Founder & Chief Executive Officer" but the name order on the page is ambiguous;
  Graviton (founded 2014 by IIT Delhi graduates) gives no names. None were written.
- Not reached: targets ~89-998 on Wikipedia, targets ~94-210 (in part) and 211-998 on firms' own pages, zh pages
  for most Chinese firms. Wikipedia robots.txt allowed /wiki/; nothing blocked.
