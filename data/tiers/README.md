# Tier list inputs

`scripts/build_tiers.py` pools these into `data/tiers.json`, which the app's Tier list page reads. Nothing here is
anyone's opinion of ours: every line is a public source, copied as the source states it, with its URL and date.

## `lists.jsonl`: one public tier list or ranking per line

```json
{
  "source_id": "quantblueprint-2026-top-quant-firms",
  "title": "…", "publisher": "Quant Blueprint", "author": null,
  "url": "https://…", "date": "2026-10",
  "kind": "tiers",
  "measures": "prestige",
  "scope": "all",
  "w": 1.0,
  "sectioned": false,
  "tiers": [{"label": "Tier 1", "rank": 1, "firms": [{"firm": "Jane Street", "match": "Jane Street"}]}],
  "explicit": true,
  "credibility": "…", "notes": "…"
}
```

- `kind`:
  - `tiers`: ranked tiers.
  - `ranking`: one firm per tier, with `rank` as its position.
  - `grouping`: unordered. A grouping is kept for reference but adds no comparisons.
- `rank`: 1 is the best tier.
- `match`: our firm's exact `name` in `quant_firms.json`, or `null` when we don't list the firm.
- `scope`: picks the board.
  - **Global:** `all`, `prop`, `hedge_funds`, `asset_managers`, `cta`, `crypto`, `us`, `europe`.
  - **Regional boards (Europe, India, Australia, Singapore & HK):**
    - They use the global scopes plus their own (`india`, `australia`, `apac`).
    - Only firms with an office in the region count.
    - A local firm is therefore compared with the global firms that local lists name beside it.
    - A regional board is published only when its own lists place at least 6 firms. As of this round, Europe,
      India and Australia qualify; Singapore & HK doesn't (only pay figures, no ranked lists).
  - **China:** `china` only. Chinese media rank quant funds by size and returns rather than as employers.
- `sectioned: true` marks a list that tiers each category separately (labels like "HFT - Big Names", "HFT - Other
  Players"). Firms are then compared only within their own section.
- `w`: how much the source can be trusted, set by hand when the source is added. Recency multiplies it in the build:
  2025+ ×1, 2023–24 ×0.85, 2021–22 ×0.6, older ×0.4.

  | w | Source |
  |---|--------|
  | 1.5 | a survey with a stated large sample (eFinancialCareers' Ideal Employer surveys) |
  | 1.2 | the best community list (stated criteria, 141 points, revised from comments) |
  | 0.8–1.0 | a career site's explicit tier list, a widely used student list, China's size-band tables |
  | 0.6 | lists by pay, or by interview difficulty |
  | 0.3–0.5 | a single forum post, a small blog, returns |
  | 0 | kept for reference but not scored: groupings with no order, a ChatGPT-made list, 2014 lists, job-posting counts, a duplicate list by the same author, superseded partial versions of the eFC report |

- `top_of_field: true` marks a list that names only the top of the whole field, such as a survey's top 3 or China's
  RMB 10bn club. Each firm it names gets a win over an average firm, worth half the list's weight. Groupings with this
  flag count toward that win, and toward the two sources a firm needs to be tiered.
- `as_fact: "<text>"` marks an unscored list whose membership is worth showing on the firm card, such as Built In's
  Best Places to Work, SG CTA Index membership, HFM performance awards, or being named in r/quant crypto threads.
  Built In and HFM awards aren't employer rankings, since employers enter them or they reward fund returns, so they
  are facts, not scores.

## How tiers are cut

1. The pooled Bradley-Terry scores are split into S, A, B, C and D at their **natural breaks** (Jenks: each tier's
   scores as close together as possible). The target shares are 8 / 15 / 22 / 25 / 30%, and each tier stays between
   half and 1.6 times its target size.
2. 300 refits on resampled sources give each firm a stability figure: the share of refits in which it stays in its
   tier. Firms under 60% are drawn with a dashed outline, and the card says where else they land.

## `pay.jsonl`: one pay figure per line

Each line has `firm`, `match`, `role`, `level`, `base_usd`, `total_usd`, `stat`, `n`, `year`, `source`, `url` and
`notes`. Some lines also have `currency`, `base_local`, `total_local`, `total_low_usd` or `total_high_usd`.

Two pay figures become tier lists on the Global board, each with weight 0.6:

- **Posted graduate base pay** in 2026 job ads, collected by Quant Blueprint (`source: quant_blueprint`, new-grad or
  entry level). Each firm's best-paid graduate role is banded: $300k, $250–299k, $200–249k, $150–199k, under $150k.
- **Quantt's Quant Graduate Pay Index 2026:** entry-level total pay ranges for 62 firms, mostly from Glassdoor. Each
  distinct range is a tier.

Intern pay is shown on firm cards and in the list but not scored, because too few firms have it. It is the hourly
pay posted in firms' own US job ads (`source: job_board`; quant and trading internships first, else software; annual
figures at 2,080 hours), or else what eFinancialCareers reported from job listings and offers. It covers 24 firms.

US H-1B medians (`source: h1b_lca`) are kept for reference only. They pool every role a firm sponsors, so they
mislead: SIG's median is $91k against a posted $300k graduate base. Average pay per employee from company accounts is
kept for the same reason; it includes support staff and bonuses.

## `size.jsonl`: size and results

These figures are shown beside the tiers and are not scored:

- prop firms' net trading revenue and profit, from filings, accounts and bond-offering coverage
- LCH Investments' net gains since inception
- hedge fund AUM from P&I and With Intelligence
- 2025 returns
- China's AUM bands

The three Chinese size and return tables are also copied into `lists.jsonl`, as China-board lists. China's media rank
quant funds by size, so that board measures standing in the industry, not workplace prestige.

- One line per figure: `{"kind": "fact", "firm", "match", "metric", "value", "unit", "year", "url", "date", "notes"}`
- One line per table: `{"kind": "list", "list", "metric", "url", "date", "entries": [{"rank", "firm", "match", "value", "unit", "year"}]}`

The `unit` field (`usd_bn`, `eur_bn`, `gbp_bn`, `pct`, `cny_band`) is authoritative. Metric names end in `_usd_bn`
even when the figure is in euros or pounds.

## Not used: sites that bar AI crawlers

Nothing comes from a site whose robots.txt bars Anthropic's crawlers, even when an earlier research round fetched it.
The curation step drops these sources and every pay row read off their pages.

- **Blind (teamblind.com):** nothing from the site is used. 61 firms' company ratings were collected in round 3 and
  left out; in round 11 the nine tier-list posts from Blind were dropped too (five had been scored), because the
  robots.txt bar covers the whole site. `build_tiers.py` still reads a `ratings.jsonl` if one is added from a source
  that allows it.
- **TraderMath:** removed in round 4. This was its graduate base pay list and 107 pay rows. In round 11 the firm data
  stopped citing it too: `scripts/merge_firms.py` drops tradermath.org and teamblind.com links from every firm's
  sources (104 firms cited TraderMath beside other sources; the two that had no other source were re-checked against
  their own sites).
- **levels.fyi:** its robots.txt lets Anthropic's crawlers read only its editorial pages, which include the 2025
  year-end report, so that report's two rankings stay. Its internship data (225 intern pay rows, which were a scored
  tier list at weight 0.6), its 2024 year-end report and its company salary pages were dropped on 2026-12-02. Other
  publishers' figures that cite levels.fyi among their own sources (Quantt's index, some eFinancialCareers articles)
  are kept, since those pages were read, not levels.fyi's.
- **Vendor-funded and promotional pages:** a crypto "top market makers" review that its vendors co-funded (Gitnux)
  and a press-release comparison (Blockonomi) were collected in round 11 and left out entirely.

The research notes in `notes/` still describe what was fetched.

## `notes/`

The research notes for each source group, covering:

- what was searched
- what was blocked
- how reliable each source is
- firms that sources rate highly but our dataset lacks (mostly discretionary hedge funds and bank desks)
