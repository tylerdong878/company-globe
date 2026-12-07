# Ratings and asset-manager employer evidence: round 3 notes

## Outputs
- `ratings.jsonl`: 61 firms, all from Blind company review pages, fetched 2026-11-30.
  - Each line has the overall rating and review count, plus sub-scores for WLB, compensation/benefits and culture. It also carries two extra fields, `career` and `management`.
  - 38 firms have 5 or more reviews. 7 have a single review and no sub-scores.
- `lists.jsonl`: 5 sources.
  - P&I Best Places to Work in Money Management: the full 2023 list (123 winners) and the full 2024 list (113 winners). Each is a `grouping` with `measures: "wlb"`, and its tiers are P&I's US-headcount size categories. Within each category, `category_rank` gives the published top 5 to 8.
  - P&I 2025: partial, only AQR and Jacobs Levy are confirmed.
  - Quant Blueprint's companies-directory tiers (2026, 49 firms).
  - eFC's 2020 article citing WSO employee-satisfaction ranks. It is old and weak.
- `pay.jsonl`: 14 rows, covering 7 US job ads, each with a low and a high row. They come from the public Greenhouse API and give posted base ranges for AQR, Graham and Man Group, dated 2026-09 to 2026-11.

## What worked and what was blocked
- **Blind**
  - Status: works with curl. The sitemaps `teamblind.com/sitemaps/company-*.xml.gz` list about 15k company slugs, which I used to map names.
  - Data: each page carries JSON-LD `EmployerAggregateRating`, with the company's website in `sameAs`. I accepted a match only when that domain equals our website, or for a few checked aliases.
  - Rejected slugs that pointed at the wrong company: TGS (tgs.com), GSA (gsa.gov), HBC (Hudson's Bay), Lynx (lynx.com), Campbell (Campbell Soup), Canvas.
  - No rating shown (0 reviews): Renaissance, Numeric, Aspect and Stevens. About 70 firms have no Blind page.
  - Volume: 125 requests at a 1.5 s gap, with no blocking.
  - robots.txt: Blind's file disallows `ClaudeBot` and `anthropic-ai` but allows `/company/` for `*`. We sent `company-globe-research/0.1`. Decide whether that's acceptable before re-running.
- **Indeed** returned 403 to both curl and WebFetch, so I stopped.
- **Comparably** returned 403 to both, so I stopped.
- **Glassdoor** returned 403 to curl. I didn't try anything else.
- **Kununu** returned 202 with an empty body to curl, and an empty page to WebFetch (a bot challenge). I stopped, so there are no DACH ratings.
- **P&I (pionline.com)** returned 403 to WebFetch.
  - web.archive.org has `pionline.com/best-places-to-work/2023/winners` and `/2024/winners`. The lists are embedded HTML inside the page JSON.
  - 2025 is not archived. The partial record uses AQR's press release (2025-12-10) and Jacobs Levy's P&I profile PDF.
- **eFC**: the asset-management Ideal Employer article (2025-11) names only BlackRock, Allianz and Fidelity, and we already hold that report's top 10. I didn't add it again.
- **Vault**: I found no asset-management ranking; Vault publishes banking and consulting lists only.
- **Reddit/WSO**: no tier list of quant asset managers or CTAs exists in search results. The 2019 Blind "Tier 1 quant" poll hides its results behind login, so I skipped it.

## Reliability
- **Blind ratings**
  - These are verified-employee reviews, but the sample is small for most firms.
  - Treat fewer than 10 reviews as anecdotal. Rows under 5 reviews carry a note saying so.
  - "BlackRock Systematic" is the whole of BlackRock.
  - Cubist's page links to point72.com.
  - Wolverine's page is the Wolverine Trading group.
- **P&I Best Places**
  - Firms apply to take part, and Best Companies Group runs the survey of US employees only. Firms that don't apply can't win, so a missing firm proves nothing. Show these as awards rather than scoring them, as with Built In.
  - The ranks inside size categories are real survey ranks.
  - Quant winners: AQR (2023: No. 4 in 100–499; 2024: unranked winner; 2025: winner, its ninth straight year), Campbell & Co. (No. 2 in 50–99 in both 2023 and 2024), Jacobs Levy (2024: No. 4 in 50–99; 2025: winner), Los Angeles Capital (2023 and 2024, unranked), PanAgora (2023 only, won 2018–2023), Balyasny (No. 2 in 1,000+ in 2024) and Bridgeway.
- **Quant Blueprint directory**
  - No method is stated, and it may duplicate the Quant Blueprint blog we already hold.
  - It is the only source here that tiers AQR and Arrowstreet (Tier 3) and Acadian and GMO (Tier 4).
- **Pay**
  - These are posted base ranges from single ads, and bonus is excluded.
  - AQR's QR Analyst ad wants 2–4 years of experience and Graham's wants 2+ years, so they are not true new-grad figures.
  - The cleanest new-grad figure is AQR's Junior Trading Analyst at $145–155k, open to Spring 2027 graduates.
  - Arrowstreet, Acadian, PanAgora, Dimensional, Two Sigma and Winton don't use Greenhouse with US pay, so I found no figures for them.

## Candidate firms / follow-ups
- Unmatched P&I winners that may be quant or systematic: SECOR Asset Management (2023 small category). NISA Investment Advisors is derivatives/overlay, so it is probably not quant.
- For the remaining CTAs and European quant managers (Winton, Aspect, Lynx, Transtrend, CFM, Systematica, Graham, Capula), no public ratings source works from here, since Kununu and Glassdoor are blocked. They need another source if they are to be covered.
