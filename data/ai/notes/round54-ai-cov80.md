# ai_cov80, wave 52 (2026-12-27, 12:43-12:47 UTC)

The agent started at 12:43 UTC with 17 minutes left before the deadline, so this was a short pass over wave 51's
"Not reached" list.

## Outcome
- `raw.jsonl`: none written. No lead met the bar, so there was nothing for check_raw_ai.py to check.
- `review.jsonl`: none.
- `rejected.tsv`: 14 rows plus the header. Most re-check names that earlier waves had already rejected, as TASK.md
  asked. Each row now cites the firm's own site, read today.
- Web searches: 1 of 2 (Flam total funding).
- All fetches went through tools/t.py get(), which checked the barred list and robots and followed no redirects.
  refused_hosts.txt stayed empty. No archives, keys, sub-agents or background processes were used. The raw Khosla
  HTML was deleted after parsing.
- Scripts are in `work/`: pg.py (a copy of wave 51's key-line extractor, with the path updated), hd.py (page head
  plus key lines), kh.py (Khosla page fetch and endpoint scan), chk.py (wave 51's screener against
  ../known_*.tsv and the rejected files). The Khosla item list is in work/kh_names.txt.

## Khosla portfolio "beyond the first page load"
- khoslaventures.com/portfolio was read on 2026-12-27; robots allowed it. It is a Webflow page with 162 list items
  and 116 distinct outbound company domains. It has no Webflow pagination links (`?xxx_page=N`), no "load more", no
  wp-json and no other API endpoint. So the first load is the whole list, and its 116 names match the 116 that
  wave 51 already screened. Nothing more is left there.

## Leads checked (all rejected, details in rejected.tsv)
- Coval: its YC profile says "Team Size: 25" (San Francisco, S24).
- Context.dev: its own site says "We raised a $9M seed".
- Nova Intelligence: its own about page says "We raised $40M".
- Poetiq, Lassie, New Quest, Villa Moves, Polimorphic: their own sites state no headcount and no total. The only
  rounds known for them are under USD 50m.
- SupportLogic: AI added to support software, which the project decision puts out of scope.
- Flam: its own Series B post (2026-09-18) states no total. Trackers (FundedIQ, Exa, Tracxn) estimate USD 58-63m
  in a search summary. Those are third-party sums, not a stated total, so they were not used.

## Items for a human to check
- Dalpha: robots.txt on www.dalpha.so now bars our agents (t.py ROBOTS_DENY). Wave 50 had read the bare domain
  dalpha.so. I left Dalpha out under the robots rule. It was under the bar in any case.
- NeoCognition, a same-name trap: neocognition.ai is a French AI training and consulting firm. The Palo Alto agent
  lab's own domain is still unknown.
- Standard Template Labs: www.standardtemplatelabs.com 302-redirects to a link-shortener host (l.ink). I did not
  follow it.
- Flam: if a human accepts a tracker's cumulative figure, Flam (founded 2021, Series B in 2026) would be borderline.
  Under the brief's rule it stays out, and its scope (interactive ad content) is also debatable.

## Not reached
- Convey: own site not found. convey.com is probably a different (logistics) company, so it was not tried.
- Bespoke Labs: not re-read beyond the www-to-bare redirect. Wave 50's reading stands.
- The Index Ventures and General Catalyst names that do not look like AI were not opened one by one. That is
  unchanged from wave 51.
