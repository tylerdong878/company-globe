# ai_cov77, wave 50 (2026-12-27, 11:34-11:48 UTC)

## Outcome
- raw.jsonl: 1 record (Constructor). `python -I ../check_raw_ai.py raw.jsonl` gives 0 issues.
- rejected.tsv: 19 rows plus the header. They cover Datasaur and West Lake Xinchen (the Epoch re-check), Zephyr AI,
  Forta, BigID, Carlsmed, Reveleer, Napier AI, Bugcrowd, Kao Data, Fabric, AdTheorent, Medal, BlueFlame AI, Vantage
  Data Centers, ceti AI, OxeFit, Zircuit and Foretellix.
- Web searches: 1 of 2 used, for a list of AI rounds over $50M in Feb-Mar 2024. It led to funding.fru.dev monthly
  pages and an alexsandu.substack.com article. Every firm in both was already known or already rejected.
- No barred hosts, archives or keys were used. Two background sweeps ran (PIDs 1888 and 3518, both `python -I sw.py`).
  Each finished on its own, and no process of mine is left running. The substack page text was deleted after parsing.
  The FinSMEs REST extracts were kept.
- Scripts are in work/. f.py is the wave-49 fetcher with the wave-50 never-contact list appended. It does not follow
  redirects automatically and keeps a per-domain refusal memory in work/refused.txt.
  - sw.py: FinSMEs WP REST date sweep. Takes the search term, after date, before date and output file.
  - scr.py, scr2.py and scr2_all.py: screen USD 48m+ titles against known_*.tsv and every rejected list. The scr2
    versions also count amounts in the excerpt.
  - ep.py: Epoch CSV check. chk.py, grab.py and multi.py are copied from wave 49.
  - Extracts: work/h1a.jsonl (2,043 posts, 2024-01-02 to 2024-04-15), work/h1b.jsonl (1,904 posts, 2024-04-15 to
    2024-07-17) and work/fru.txt.

## Epoch re-check (task step 1)
- epoch.ai/data/all_ai_models.csv, read 2026-12-27.
- Datasaur: listed as one of seven organisations on EleutherAI's Pythia models (2023-04-03). Its own site
  (/about, /privacy-policy, /terms-of-service) states no HQ city or address. It gives only "Designed in California",
  California governing law and "$8m in venture funding". GLEIF has no record. Not written because no HQ is stated.
- West Lake Xinchen: Epoch credits RIO (2023-03-15), the West Lake LLM (2023-07-09) and Xinchen Lingo (2024-09-05),
  so criterion 1 is clearly met.
  - www.xinchenai.com is on the wave-50 never-contact list, so it was not contacted.
  - The 36kr article that Epoch cites came back as a script shell with no text.
  - GLEIF has nothing.
  - There is no readable HQ statement, so it was not written.

## FinSMEs sweep, 2024-01-01 to 2024-07-17 (task step 2)
- The search "AI" matches almost every FinSMEs post (WordPress substring search), so this is close to a full listing.
- Wave 46's Q3 extract (fin3.jsonl, 2024-07-17 to 09-30) was re-screened and gave nothing new. Q3 is done.
- About 90 titles of USD 48m+ were screened. Only about a dozen were AI-related and not already known or rejected.
- Constructor (written):
  - FinSMEs REST, 2024-06-17: "San Francisco, CA-based", $25M Series B at a $550M valuation.
  - constructor.com /about: founded 2015 by Eli Finkelshteyn and Dan McCormick; "400+ Team Members". That count meets
    the 50+ staff bar, but employees stays null because it is a floor.
  - Its careers page says "100% remote-first company".
  - The only address on its site is a copyright-agent address, "600 California St, Suite 14023", which looks like a
    mailbox suite. So the office is San Francisco at city precision with no address, using the known_pins
    San Francisco/CA pin.
  - Products are from /product: Commerce Reasoning Engine and AI Shopping Agents.
- Zephyr AI ($111M Series A, 2024-03) met the round bar, but www.zephyrai.bio answered HTTP 202 to the first request.
  That is a refusal; it is in work/refused.txt and was not contacted again.

## Borderline calls for a human
- Constructor:
  - Scope: an ecommerce search SaaS from 2015 that calls itself AI-first. It is filed as applied_ai, like Coveo.
  - HQ: the firm is remote-first, and the HQ rests on FinSMEs' dated "San Francisco, CA-based" plus the San
    Francisco copyright-agent mailbox.
  - Funding: only the June 2024 round is in funding_note; funding_usd_bn is null because no total is stated.
- Forta: $55M Series A (2024-01). Its site calls it an "AI healthcare" company, but it is a virtual ABA therapy
  provider (schema.org MedicalOrganization), so I rejected it on scope.
- Zephyr AI: it meets the bar, but its site refused us. A human could decide whether to source it some other way.
- Datasaur: does a co-author organisation credit on another lab's model count for criterion 1?
- West Lake Xinchen: it meets the bar, but its own site is off limits.

## Not reached
- Amounts written only in non-USD/EUR/GBP units, such as INR crore, were not parsed by the screen.
- Untitled-amount posts where the amount appears only deep in the article were not checked.
- Rounds that FinSMEs did not cover at all were not looked for, apart from the one web search.
- Foretellix, Diligent Robotics and Pickle Robot came from a memory list, not the slice. Diligent Robotics and
  Pickle Robot were already rejected in earlier waves. Foretellix's own pages state no bar figures.
