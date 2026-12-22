# figures, round 7: notes (2026-12-07)

Output: `review.jsonl` holds update records only, one per firm. Each record names its sources and gives the source
date in `reason`. There are no new firms, so there is no raw.jsonl or rejected.tsv.

## Part 1: status checks

| Firm | Result | Record |
|---|---|---|
| Hugging Face | **Not closed.** Nvidia agreed to buy it on 2026-09-02/03. SiliconANGLE (2026-09-16) still says Hugging Face "is now being acquired by Nvidia". No completion notice turned up on huggingface.co (home and blog, 2026-12-07), in Nvidia's newsroom feed, in SiliconANGLE posts since 2026-10-01 or in a web search. One search headline said the close was "targeted for 2027"; I couldn't read the article behind it. | none |
| Taalas | **Closed.** TelecomTV (2026-11-24) and Engineering.com carry AMD's release: "AMD today announced the completion of its acquisition of Taalas ... With Taalas now part of AMD". taalas.com is still live under its own name with no AMD branding, so I set `parent: "AMD"` and nulled funding. AMD says it will fold Taalas's technology into its accelerator roadmap, so a human may prefer a drop later. | update |
| Aleph Alpha | **Not closed.** The merger agreement was signed on 2026-09-16; aleph-alpha.com/news still shows only the agreement. SiliconANGLE (2026-09-16) says the companies will use Cohere's brand "once the deal clears regulators". On closing, make it a `drop` (brand gone). | none |
| Applied Compute | **Not closed.** Palo Alto Networks agreed to buy it on 2026-11-18; SiliconANGLE (2026-12-04) still writes "announced it's acquiring Applied Compute". investors.paloaltonetworks.com/news-releases returned 404. | none |
| OpenRouter | **Already in our data:** `parent: "Stripe"`, and the funding note says the deal closed in 2026-10. The site still runs as OpenRouter, so nothing changes. | none |
| Augment Code | **Brand lives on.** augmentcode.com (read 2026-12-07) is titled "Augment Code: Agentic software development at organizational scale". Its banner says "Augment Code Joins Harness" and it sells Cosmos. Harness bought "select assets" (SiliconANGLE, 2026-10-08). We already hold `parent: "Harness"`. Our `funding_usd_bn` 0.252 for an acquired firm may need nulling, which is a human call. | none |
| Appier | **No change.** The site never says "headquarters". The contact page lists Taipei first (123 Songren Road), and the about-page timeline says "Founded Appier in Taipei, Taiwan". The ja-jp about page gives no 本社 line. The listed parent, Appier Group, is a Japanese company, but no page names a head office. | none |
| Glean | **Moved to San Francisco.** The only address Glean gives is 634 2nd Street, San Francisco, CA 94107, in every page footer and in its privacy policy. Neither uses the word "headquarters", and the culture page still lists Mountain View first among its offices, so a human may prefer to keep Mountain View. The same page lists a **Sydney** office we don't have; I didn't add it. | update (hq_city) |
| Firmus | **No change.** The legal entity is Firmus Technologies Pty Ltd (ABN 28 655 498 105), "Incorporated in Australia". No page names a head-office city, so Sydney stays. | none |
| Positron | **No change.** The privacy policy gives "1695 Meadow Wood Lane #228, Reno NV 89502" (a #-suite, possibly a mail drop). The about page lists Reno, with Seattle and Tel Aviv "coming soon". Reno stays. | none |
| PrismML | **No change.** The terms and privacy pages name Prism ML, Inc. with no address; /contact returned 404. Pasadena stays. | none |
| Unconventional AI | **No change.** The site names "Unconventional, Inc." with no address; /privacy and /terms returned 404. The homepage reports that it acquired NeuReality, which may explain the Tel Aviv office. | none |
| Corma | **No change.** The privacy policy names Corma Labs Ltd. and the contact address "Leonardo da Vinci St 2, Tel Aviv, Israel". That matches our Tel Aviv HQ. | none |
| Orbital | **No change; a human call.** The contact page lists New York (40 West 25th Street, 6th Floor) first, then London (Fox Court, 14 Gray's Inn Road) and Los Angeles. The privacy policy's legal entity is **Orbital Witness Inc.** (US), but Companies House still has Orbital Witness Limited (10732703) at the London address. No page says "headquarters", so London stays. | none |
| Emergent | **No change.** emergent.sh has no readable legal, terms or about pages (404s). Its YC profile says San Francisco. | founded only |
| Trillion Labs | **Category set to `applied_ai`.** The homepage is now "Trillion Labs \| Industrial Superintelligence" and sells only Space, a plant model with agents, trained on each customer's drawings and records. `model_builder` is the other possible reading. | update |
| Hedra | **Category set to `ai_infra`.** It calls itself "a research and infrastructure company bringing frontier inference to multimodal and physical AI". It sells production inference and a "Model Factory"; its own video models are now a side line. | update |

Two of my 10 web searches went on the status checks (Hugging Face and Taalas closings).

## Part 2: missing figures

Evidence extracts (short matching sentences only, no saved pages) are in `ext/`: `sa_*.jsonl` (SiliconANGLE),
`fs_*.jsonl` (FinSMEs), `bk*.jsonl` (BetaKit), `sites_*.jsonl` and `jp.jsonl` (firm sites), `gleif.jsonl`, `ch.jsonl`
and `ch_accounts.jsonl` (Companies House), `yc.jsonl` and `yc_pages.jsonl` (YC), `wiki.jsonl` (Wikipedia infoboxes),
`taalas.jsonl`, `techeu.jsonl`. Scripts are in `scripts/`. `lib.py` checks robots.txt in code for every host
(ClaudeBot, anthropic-ai, Claude-Web and `*`), honours crawl-delay, waits at least 1.2 s between requests to a host and
re-checks robots after a redirect to a new host. Robots files were also fetched in a separate step before each batch.

### Sources and what they gave
- **SiliconANGLE WP REST** (51 new non-Chinese, non-division targets, plus status queries; 5 s delay, no 429s). It
  gave Runware's total ($66m, 2025-12-11), Eleos's total (more than $120m, 2025-01-22) and Arcee's founding year (2023).
- **FinSMEs WP REST** (the same 51 names; crawl-delay 10 honoured). It gave Mujin's total ($411m, 2025-12-02) and
  founding year (2011), Netradyne's 800 employees and founding year (2015), and Lexroom's founding year.
- **Firm sites** (40 new targets: home plus same-host about, company, careers and team links). It gave Humanoid (300+),
  Abnormal AI (1,300+), Deep Origin (100+), Mujin (463, group, 2026-09) and founding years for Netradyne and Buildots.
- **UK Companies House** (the search returns JSON when asked). It gave incorporation dates, with directors that match
  our founders, for SKL Robotics Ltd (Humanoid, 2024-05-03), Recursive Superintelligence Ltd (2025-12-31, director
  Tim Rocktäschel) and Fluidstack Ltd (2017-09-28, directors Maklary and Wu). The latest accounts PDFs for Orbital
  Witness Ltd, SKL Robotics Ltd and Runware Ltd are scanned images with no text layer, so no headcounts came from them.
- **GLEIF**: LEXROOM S.R.L. (Milan, created 2023-06-26). There were no other matches in the right country; Netradyne,
  Inc. has no creation date.
- **YC**: the yc-oss all.json file had no new team sizes for targets missing employees. ycombinator.com company pages
  (robots allow) gave Emergent's "Founded: 2024" and Moonvalley's "Founded: 2023". Numerion Labs' page has no
  founding year.
- **tech.eu**: confirmed Lexroom's "total funding to more than $73 million" (2026-05-19).
- **Wikipedia** (`/wiki/` infoboxes for targets missing employees or founding year): none of the employee cells we
  need cites a source, so none was used: Reflection AI 320, SSI 50, 01.AI 100+ (2023), Baichuan 170 (2023), Sakana
  20 (2024), Multiverse 480, Nebius 1,371, H Company 90, Owkin 250, Netradyne 1,000 (2025), Aleph Alpha 51-200.
- **BetaKit** (Sanctuary, Ideogram, Waabi, Deep Genomics, Veeda): no headcounts or totals.
- **Japanese sites**: Sakana's company page confirms its 2023 founding (already held). KARAKURI's and Stockmark's
  pages gave no headcount.
- **Founding-year pass** (SiliconANGLE and FinSMEs search for 67 older non-Chinese, non-division targets still
  missing a founding year; I kept only sentences that name the firm next to a year). It gave Inception Labs 2024,
  Tandem Health 2023, Gamma 2020, humans& 2025 ("established in late 2025", FinSMEs; humansand.ai itself is barred),
  Wonderful 2025, Abridge 2018, Granola 2023, Profluent 2022, 11x 2022 and Luminary 2019. Luminary is Luminary
  Cloud, founded by Jason Lango and Juan Alonso, who match our founders.
  - **Etched** not set: SiliconANGLE (2026-08-18) says "Etched launched in 2021"; "launched" may not mean founded.
  - Wrong-firm hits were thrown out: "Dust" matched an industrial knowledge-graph startup and a firm called 009,
    "Corti" matched Complaion, "Modal" matched Isomorphic and OmicsBank, "Abridge" matched Attention, and
    "Inception" matched ZTX, and Town, Axiom Math, Hume AI, Arize AI, Dyna Robotics
    and Nixtla matched other firms (Meanwhile, Axiomatic AI, Poetiq, Phia, Generalist, MindsDB).

### Blocked or skipped
- robots.txt disallows us (root) at flappingairplanes.com. The robots.txt of www.preferred.jp, www.dexterity.ai,
  rinna.co.jp, bot.co, veeda.ai and www.cohere.com returned 5xx, no answer or HTML, so I stayed away.
- Barred hosts were skipped (odyssey.ml, simile.ai, reflection.ai and others in `scripts/lib.py`).
- I sent nothing to www.sec.gov, even where a web-search result pointed at an EDGAR filing.

### Decisions for a human
- **"N+" recorded as N**, as in earlier rounds: Humanoid 300, Abnormal AI 1,300, Deep Origin 100, Netradyne 800.
  Lexroom ($73m) and Eleos ($120m) are "more than" totals.
- **Netradyne**: 800 employees is from FinSMEs (2025-01-16). Wikipedia's uncited cell says 1,000 (2025).
- **Mujin**: I replaced the stale 0.159 (2023) with FinSMEs' "raised a total of $411M" (2025-12-02).
- **Eleos Health**: the $120m total dates from 2025-01, with no later round found.
- **Buildots** founded 2018 comes from "Since 2018, Buildots has championed..." on its about page. That wording isn't
  an explicit founding statement.
- **Moonvalley** founded 2023 per its YC profile, though it sits in YC's Winter 2021 batch (a restart?).
- **Recursive Superintelligence** and **Fluidstack**: the founding years are UK incorporation years. A US parent
  could be older (Fluidstack's HQ is now New York).
- **Firmus**: FinSMEs (2026-04-08) says $1.35bn "total equity raised ... over the past six months". That isn't a
  lifetime total, so I didn't use it.
- **Deep Origin**'s "$50M + $32M capital raised" gives two amounts, not a total, so I didn't add them up.
- **Emergent**'s $30m total (SiliconANGLE, 2025-09) predates its $70m and $130m rounds, so I left it out.

## Not reached
- **Wikipedia pass stopped early.** I stopped it after 34 infoboxes to stay in budget; it was slow, with long 404 runs.
  It gave nothing usable: every employee cell we need is uncited.
- **No Chinese firm work this round.** Chinese private firms' founding years and headcounts (Galbot, LimX, Robotera,
  ShengShu, Infinigence, Zhuiyi, HiDream, Lingxin, SoundAI, OrionStar, PharMolix, EFFYIC, West Lake Xinchen, Xiaoduo,
  Tecorigin) are still open. HKEX filings for SmartMore and Silicon Intelligence weren't read.
- **Divisions** have no public headcounts, as in earlier rounds.
- **Big US funding totals** (OpenAI, Databricks, Scale AI, Glean, Harvey, Figure, Perplexity, Thinking Machines, Crusoe
  and others) are still open: no new source states a lifetime equity total.
- **UK headcounts from accounts** need OCR: the PDFs are scanned images.

## Counts
28 update records in `review.jsonl`, one per firm; `check.py` reports 0 issues.
- Status: 4 records:
  - Taalas: `parent` AMD, funding nulled, new note
  - Glean: `hq_city` San Francisco
  - Trillion Labs: `category` applied_ai
  - Hedra: `category` ai_infra
- Status checks needing no record: Hugging Face, Aleph Alpha and Applied Compute (not closed); OpenRouter and Augment
  Code (nothing changes); seven HQ calls (no change).
- `founded`: 20
- `employees`: 5 (Humanoid, Netradyne, Abnormal AI, Deep Origin, Mujin)
- `funding_usd_bn` totals: 4 (Runware, Eleos Health, Lexroom, Mujin). The fifth `funding_usd_bn` key is Taalas's null.
- `funding_note`: 3

Budget: about 80 tool calls in all, across the outage. I used 2 of the 10 web searches. Raw downloads (the yc-oss
all.json file and the Companies House PDFs) were deleted after parsing. The robots copies and `dl/` were removed at
the end.
