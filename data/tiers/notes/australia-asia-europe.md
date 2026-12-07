# APAC / Australia / Europe round 3: notes

## Output
- `lists.jsonl`: 10 sources, all `scope: australia`. Matched quant firms per source: 3 to 7.
- `pay.jsonl`: 15 records. Australia 2, Singapore 9 (8 from MyCareersFuture plus HRT intern pay), Hong Kong 1, Amsterdam 3.
- Exchange rates used, all approximate: AUD->USD 0.65, SGD->USD 0.77, EUR->USD 1.10.

## What worked
- **r/cscareerquestionsOCE (via web.archive.org).** The 2024 "Updated Australian Company Tier List" (score 252, 184 comments) and the same author's 2023 original (score 85).
  - Both are SWE-oriented and mix trading firms with big tech, banks and consultancies (non-quant firms are `match: null`).
  - The 2024 list states that row order within a tier is meaningful, so each row is its own rank.
  - Same author for both lists, so de-duplicate if you count authors.
- **GradConnection Top100, read from archived au.gradconnection.com/top100/2023|2024|2025.**
  - Three lists per year: "Most Popular Investment Banking & Trading Employer", "Internship Employers - Small", and the overall AFR Top 100 (quant firms only, at their true positions).
  - The award lists are named on the page but not labelled in the extracted text. I mapped each list to its award by section order and checked one against GradConnection's own 2024 IB & Trading article.
  - These measure **popularity with students**, not pay or quality. They overlap within a year, so weight each year's lists together.
  - The 2025 page carries no month, and no 2026 page is archived.
- **MyCareersFuture API** (`api.mycareersfuture.gov.sg/v2/jobs?search=...`, public JSON). Singapore employer-posted monthly base ranges for entry-level quant roles at QRT, Squarepoint and Virtu.
  - Optiver, Jane Street, IMC, HRT, Jump, Tower and Citadel Securities had no matching postings under their own names.
  - Other postings found were for experienced roles: Millennium, DRW, Balyasny and WorldQuant.
- **Capital Brief (2025-05, archived):** Optiver Australia "starting salaries of up to $350,000".
- **Tradermath Amsterdam and hub pages:**
  - Da Vinci's graduate trader base is EUR 100k in its 2026 ad (EUR 80k in its 2024 ad), and the same base applies to Hong Kong.
  - HRT Singapore intern pay is S$7,650/week.
  - IMC, Flow Traders, Maven, Mako and All Options state no pay. Tradermath says London ads rarely state pay, so I found no firm-level London figures.

## What failed or was blocked
- **r/auscorp:** I found no employer tier list (CDX shows only grad salary survey threads, which give results by industry). The Australia-vs-auscorp tier lists people cite are the r/cscareerquestionsOCE ones above.
- **Prosple/GradAustralia** "how much do grads make at trading firms in Australia 2023": 404 live, and the archive has no copy.
- **Bloomberg 2023 "Rookie traders earning $400,000":** paywalled, so not used. The Standard HK piece is a reprint with no firm figures.
- **SG/HK Reddit** (SGExams, askSingapore, singaporefi, HongKong, r/quant SG/HK threads): archived copies contain only the opening post, no comments, and no rankings. HardwareZone gave only anecdotes (e.g. an undated "Jane Street intern $18K"), which I did not record.
- **Europe:** I found no Dutch tier list, no r/cscareerquestionsEU, r/UniUK or Student Room ranking of trading firms, and no eFC London/Amsterdam graduate-pay article comparing named firms that is not already in `have_sources`. The 2024 and 2026 eFC articles I read are US-centric.
- The Wayback CDX regex filter only works when URL-encoded (`curl -G --data-urlencode`). Large-subreddit prefix scans are slow, so run them in parallel to separate files.

## Reliability
- **GradConnection: high** as a measure of what it is (an aggregate of application data), but **low** as a quality signal. Banks dominate the top spots.
- **OCE tier lists: medium-low.** One author's crowd-edited opinion with visible pushback (Akuna and IMC placement disputed; "Jane Street alone in Tier -1").
- **MyCareersFuture ranges: high** for posted base. The ranges are wide, exclude bonus, and are current postings (Nov 2026).
- **Single Reddit offer (VivCourt): low.** Its level is unclear.

## Gaps and suggestions
- **Singapore/HK still has no regional list.** GradConnection HK's Top100 page (archived 2022) has no rankings. The best remaining options are GradSingapore/Prosple SG "Top Graduate Employers" category lists, or a Universum Singapore/HK report, if either includes trading firms.
- **Europe:** consider Universum or Intelligence Group Netherlands "most attractive employers" (business/IT student lists sometimes include Optiver, IMC and Flow Traders), and the TargetJobs/RateMyPlacement UK awards.
- **Global (not my scope, not recorded):** Quantt "Quant Graduate Pay Index 2026: 62 Firms Ranked" (2026-09-24, https://www.quantt.co.uk/resources/quant-graduate-pay-index-2026). It ranks firms by midpoint of Glassdoor/levels.fyi-derived first-year total comp, in USD, with no regional split.

## Candidate firms to add or check
- Bell Financial Group (AU stockbroker, in the 2025 IB & Trading list; not quant).
- Fenix One (Singapore HFT, 20-30 staff, posting on MyCareersFuture).
- All the firms these lists place are already in `known_firms.tsv`: Tibra, VivCourt, Akuna, Citadel Securities, IMC, Optiver, SIG and Jane Street.
