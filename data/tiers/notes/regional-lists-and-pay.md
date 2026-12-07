# Regional agent notes (round 2)

Output: `lists.jsonl` (7 sources) and `pay.jsonl` (45 figures). All `match` values checked against known_firms.tsv.
Budget used: about 58 tool calls and 12 web searches.

FX used for `*_usd` (my approximations, not from the sources): 88 INR, 0.65 USD/AUD, 1.32 USD/GBP, 1.16 USD/EUR,
0.77 USD/SGD, 0.128 USD/HKD, 0.14 USD/CNY. I added an extra `period` key to pay rows: `year`, `month` or `day`.
Intern figures are normalised to a monthly amount, and the notes quote the original wording (per week or per 2 months).

## What I found, by region

- **India (best covered).**
  - Lists: `newsx-2024-12-iit-placement-packages` is the fullest list of 2024-25 IIT Day-1 packages. NewsX now
    returns 410, so I read it through Wayback. `careers360-2024-12` covers the same season from the same ET/ToI
    sourcing, so treat the two as one evidence point. `careers360-2026-08` groups foreign quants against Indian quants.
  - Pay: intern pay for 2026 is from the multibagg.ai summary of Bloomberg-linked reports (Quadeye, Graviton, IMC,
    Optiver) and from Careers360's anonymous students. Indian placement packages are CTC-style and rarely split out
    base. Only Jane Street's Rs 4.3 crore is described: base + fixed bonus + relocation.
  - Not reached: a Mint preview of 2025-26 (Quantbox Rs 1.2-1.4 cr; Graviton/NK/Quadeye Rs 80-95 lakh). I saw it only
    in search snippets; Magzter returned 403. I found no Reddit, Quora or GfG tier list for Indian HFTs, and NK
    Securities, iRage and AlphaGrep have no pay figures.
- **Australia.**
  - I found no real tier list. `kadoa-2026-11-sydney` ranks firms by open roles. There is one 2022 Reddit OCE thread
    from the archive: Optiver AUD 250k and IMC AUD 200k for all graduate roles, both from LinkedIn postings, and
    "Citadel and Jump higher".
  - Prosple pages (403) and a search snippet show Optiver Sydney Graduate QT at AUD 250,000 base + bonus. Another
    snippet shows Tibra graduate QT/QD listings at A$150,000 base (+ bonus). Neither is recorded because I couldn't
    read the pages. Worth a manual check.
  - GradConnection now redirects to SEEK Grad. topgraduateemployers.com returned 404. I found no AFR pay article.
- **Europe.**
  - Lists: `kadoa-2026-11-amsterdam` (open roles) is the only new list. I found no cscareerquestionsEU or Student Room
    tier list. The archived "Top paying quant/tech firms for new grad [EU or London]" thread (2023-07) had no comments
    in its snapshot.
  - One 2023-03 comment says XTX pays "200k new grads" (currency not stated), "50% more" than GSA, Maven or Brevan.
    It is not recorded.
  - Pay: TraderMath city pages, updated 2026-09-28 and taken from job ads. Da Vinci Amsterdam graduate trader:
    EUR 100k base + EUR 20k sign-on (EUR 80k in 2024). HRT London intern: £4,350 a week.
  - TraderMath London also has a filed-accounts pay-per-employee table (Jane Street UK $1.88M, G-Research £2.17M,
    HRT £1.47M, Millennium £720k, Citadel Securities Europe $730k, Jump $690k, Two Sigma £500k, XTX £460k). These
    are all-staff averages, not graduate pay, so I left them out. They may suit the pay agent.
- **Singapore and Hong Kong.** No tier list. Pay from TraderMath: DRW SG entry SWE S$120-240k base; HRT SG intern
  S$7,650 a week; Jane Street HK graduate trader listing "HK$2,250,000" (not labelled base or total); Da Vinci HK
  graduate quant EUR 100k + 20k sign-on.
- **China.**
  - No 校招 employer tiers (第一档/第二档) turned up in media. They seem to exist only on 牛客 and 知乎, which I couldn't
    search.
  - Pay is at industry level: 每日经济新闻 2026-10 gives a 3.5-5万 monthly base, 50-80万 total for master's grads and
    800-1500/day for interns. 财联社 2026-03 gives Tianyan 4万+/month and a joint statement on six firms.
  - New size grouping: 财联社 2026-10 "量化六小龙" (AUM over 800亿).

## Blocked or failed

Magzter/Mint (403), Business Standard (403), Prosple (403), NewsX live page (410; Wayback worked), GradConnection
(redirects to SEEK), and the QuantInsti PDF of the Bloomberg intern story (no PDF tools here). WebFetch can't open
web.archive.org; curl to Wayback works. The Wayback CDX prefix query on reddit.com/r/<sub>/comments/ found the threads.
Its 4,000-row limit probably cut off post IDs from 2024 onward, so a narrower query could find newer threads.

## Reliability

- Medium: NewsX and Careers360 (they relay ET/ToI; IITs disclose medians only). TraderMath (cites job ads and filings,
  no author). Kadoa (mechanical counts, says nothing about quality).
- Low: multibagg.ai (a secondary aggregator), Reddit comments (2022-23) and anonymous students.
- 每日经济新闻 and 财联社 are reputable, but their figures are industry ranges, not tied to firms.

## Candidates to add to known_firms.tsv

- **Pace Stock Broking** (India; Rs 75 lakh IIT offer in 2024-25).
- Not quant, appears in the Sydney list: Wellington, PIMCO, Brookfield.
