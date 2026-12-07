# India round 3: notes

## Outputs
- `lists.jsonl`: 8 sources, all scope `india`, measuring comp. 6 are dated 2023-2026; 1 is from 2020 and flagged OLD.
- `pay.jsonl`: 35 INR pay records. Each record states its exchange rate in `notes`: 73.6 (2020-12), 75 (2022-02),
  83.3 (2023-12), 84.7 (2024-12), 89.5 (2025-12), and an assumed 88 for 2026.

## Sources by placement season
- **2023-24:** The Wire citing Mint, 1 Dec 2023 (read directly). Collegedunia on IIT Roorkee Day 1, Dec 2023 (search
  excerpt only, `explicit: false`).
- **2024-25:** Free Press Journal on IIT Bombay Day 1, 2 Dec 2024 (read directly). NewsX was already held.
- **2025-26:** Mint pre-season, 1 Dec 2025 (search excerpt only; Magzter returns 403). LatestLY on phase 1 (search excerpt
  only; the site returns 502). Let's Data Science, 2 Dec 2025 (read directly; it confirms Da Vinci at over Rs 2.8 crore).
- **2026-27:** Day 1 is 1 Dec 2026, so there are no reports yet. The intern-cycle pieces stand in:
  - Business Today, Jul 2026: Quadeye's minimum is 93 LPA, plus a group the r/Btechtards community calls the
    highest payers.
  - Multibagg, Aug 2026: intern pay for Quadeye, Optiver, Graviton and IMC, citing Bloomberg-linked reports.
- **Older (flagged):**
  - Business Today / ET, Dec 2020 (Graviton and Quantbox about 80L, Quadeye over 58L, WorldQuant 39.7L). Read through
    the IIT Madras ACR repost; its WordPress date is 2020-12-02.
  - LinkedIn post, Feb 2022 (Quantbox CTC 90L with base 40L; Tower 65L with base 45L).
- From Dec 2024 the All-IITs Placement Committee stopped publicising packages. As a result, Dec 2025 coverage has
  fewer per-firm figures and leans on pre-season or anonymous numbers.

## Blocked or dead ends (not worked around)
- **AmbitionBox:** 403 to WebFetch, and curl got a connection reset. I stopped there, as instructed, and recorded no
  AmbitionBox data.
- **Levels.fyi:** 403. **LeetCode** discuss post 4622899, "200+ Company Compensation for Freshers at Tier-1 (IITs),
  Placement Season December 2023": 403, and there are no Wayback captures. This is probably the best single per-firm
  table for 2023-24, if someone can read it legitimately.
- **Search restrictions:** the search tool refuses ET, ToI, HT, Indian Express, Mint, NDTV, Moneycontrol,
  Financial Express, India Today, The Hindu, News18 and Telegraph as domains.
- **Fetch failures:** Magzter, Collegedunia, Lokmat, The Statesman and Medium return 403. Teamblind returns 402.
  LatestLY returns 502.
- **Reddit through Wayback:** CDX finds many r/quantindia threads, including "help me compare offers of these firms"
  (Jul 2026), "companies coming to top IITs" (Oct 2026), "QR vs SWE salary progression at Indian firms" (Aug 2026),
  "reviews of APT Portfolio", "Pace Stock HFT" and "Mathisys QR". The captures are only Reddit's JavaScript challenge
  page (about 8 KB, no content), and no old.reddit captures exist. CDX returned nothing for r/developersIndia,
  r/Indian_Academia or r/JEENEETards, and the archive was briefly offline during the run.
- **Skipped as off-target:** a Quora question listing HFT firms, a 2021 Blogspot list, and a GitHub resource list.
  None of them compares firms.
- **Skipped as off-target:** algomatrix.blogspot (Oct 2025), which ranks international firms by presence in Indian
  markets, not as employers.

## Reliability
- **Read directly, best:** FPJ 2024 and The Wire 2023. Both are newspaper reports built on student or placement-team
  sources, not official figures, and IIT Bombay denied the 2024 figures.
- **Medium:** the Mint 2025 pre-season and LatestLY figures. They are expectations or shared ranges, seen as search
  excerpts. LatestLY's "Rs 90L-1.6cr" is one range covering 5 firms, so it is not firm-specific.
- **Low:** Multibagg and the Business Today Reddit group, which are secondhand. The 2020 and 2022 records are old.

## Coverage, counting sources from 2023 on
- Quadeye 6, Graviton 4, Quantbox 2, NK Securities 2, Squarepoint 2, Maverick 2, APT Portfolio 1, WorldQuant 1,
  Tower 1.
- Global firms: Optiver 4, IMC 3, Da Vinci 3, Jane Street 1.
- Estee Advisors appears only in a note (Bloomberg via Business Today, "raised pay").
- Ebullient was only listed as a Day 1 participant at IIT Kharagpur on Careers360, 2 Dec 2024, with no figure, so I did
  not record it.
- No comparative source found for AlphaGrep, iRage, Dolat, Futures First, Alphanumeric or Pace.

## Candidate firms to add (not in known_firms.tsv)
- **Pace Stock Broking:** HFT software roles, from an r/quantindia thread title.
- **Alphanumeric.**
- **ClearQuant:** an r/quantindia post asks whether its internship is legitimate.
- **BestEx Research:** quant developer OA thread.
- **Patronus Research LLP:** may be the same firm as Patronus Tradetech in the dataset.
