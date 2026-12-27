# ai_cov70, wave 46 (2026-12-26, 09:23-09:31 UTC; stopped on the coordinator's wrap-up order)

## Outcome
- raw.jsonl: 0 records. No lead was fully verified before the wrap-up. The checker ran on the empty file: 0 issues.
- rejected.tsv: 68 rows plus the header.
- Web searches: 2 of 2 used (Netic total; Fortell total).
- Background processes, all started from work/:
  - fin3.py, pages 1-6: finished.
  - yc.py: finished.
  - multi.py: finished.
  - cand.py (FinSMEs REST name search): stopped by its PID 2156 at the wrap-up. It had covered 20 of 42 names (cand.out).
- Raw downloads: Epoch all_ai_models.csv was parsed and then deleted. Only robots files are left in dl/robots.

## Scripts in work/
- f.py: copied from wave 45. It also has the wave-46 NEVER list and treats a near-empty HTTP 200 (under 200 characters) as a refusal. Redirects are checked hop by hop.
- cand.py: FinSMEs REST search by firm name.
- yc.py: YC profile probe, which reads team size.
- pg2.py and multi.py: page probes.
- scr.py: screens rounds against our data and prior rejections.
- fin4.jsonl: FinSMEs REST search=AI, 2025-07-01 to 07-13. It holds 188 posts, and they were screened.

## Refusals met
- rhymes.ai: robots.txt denies us.
- celestial.ai: redirects to www.marvell.com/ai.html, which is on the refusal list, so the redirect was not followed.
- No 403, 429, 202 or bot-check answers. work/refused.txt is empty.

## Sources and reliability
- FinSMEs WP REST (titles and excerpts) is reliable for round size and city. It rarely states totals.
- YC profiles give team size, but slugs can belong to a different firm. ycombinator.com/companies/april is ProcIndex, and penguin-ai is another Penguin AI.
- Epoch CSV: none of the round leads has an Epoch credit.
- Web-search results for Fortell are aggregator rewrites of a barred outlet (TechCrunch, also syndicated on Yahoo). I did not use them.

## Decisions for a human
- Omnea and Levelpath: rejected as procurement software (an established category) with agentic AI added. Both meet the round-size bar. If AI-native procurement is wanted, they could come in as applied_ai.
- Vega: rejected as security analytics.
- Celestial AI: celestial.ai now redirects to Marvell's AI page, so it is treated as acquired. Marvell's own site bars us, so neither dataset gets a record.

## Not reached (leads)
- Genmo (genmo.ai): Epoch credits Mochi 1 (2024-10-22), so it meets criterion 1. Its home page now reads "Robots that actually generalize", which suggests embodied_ai after a pivot. The about page lists investors and papers, but I found no HQ statement. Ashby, Greenhouse and Lever boards were not checked.
- Peptone (peptone.io): Epoch credits ProteinMPNN-DDG and ESMIF-DDG (2024-09). Its about page names CEO Kamil Tamiola and sites in Bellinzona, London and San Francisco. It is a drug developer, so scope is borderline. HQ is not yet stated.
- Fortell: reported total of $163M, but only in aggregator rewrites. fortell.com press or news pages could state it.
- Fetcherr (fetcherr.io, Netanya per JSON-LD, founded 2019): $42M Series C (2025-09-25). An earlier large round, if one is sourced, would clear the bar. Neither home nor about states a total or headcount.
- Undermind: no total found.
- FinSMEs name search not run for: XOPS, TinyFish, Aurasell, Predoc, Hello Patient, Greptile, Delve, Casca, Lorikeet, MOTOR Ai, Teton, Turnout, Markup AI, Obot, plus the Omnea, Levelpath, Netic, Fortell, Undermind, Celestial, Vega, Tavily, E2B, Cline, Bluefish, Atolio, AmplifAI, WorkFusion and april checks.
- The 43 rejected "Under bar" rows from the Q3 screen were based on the FinSMEs excerpt alone. Their own sites were not read, so a stated headcount there could reverse a rejection.
