# coverage_rest (round 4): notes

Task: notable AI companies outside the US, Canada, Europe, Israel and China/HK that `known.tsv` (399) is missing.
I read every page on 2026-12-03. The outputs are `raw.jsonl` (13 new firms, 29 offices) and `rejected.tsv` (17 rows).
The scripts are `tools/t.py` (robots, fetch, Wikipedia infobox), `tools/epoch2.py` (Epoch filter), `tools/sa.py`
(SiliconANGLE REST search), `tools/boards.py` (Greenhouse, Lever and Ashby) and `tools/build.py` (writes `raw.jsonl`).
`dl/` holds parsed text only. Raw HTML and the PDF were deleted after parsing.
Budget used: about 75 tool calls and 1 web search.

## New firms (raw.jsonl)

| Firm | HQ | Criterion | Key evidence |
|---|---|---|---|
| KARAKURI | Tokyo | 1 (Karakuri LM, 2024-01) | Company page: founded 2016-10-03, Tsukiji address |
| Trillion Labs | Seoul | 1 (Trillion-7B, Tri-21B, 2025) | Careers page: all roles in Seoul |
| Sapient Intelligence | Singapore | 1 (HRM, 2025-08) | Site: "Founded and headquartered in Singapore"; also Palo Alto and Beijing |
| Lunit | Seoul | 2 (300 employees) | 2024 Sustainability Report (EN PDF on lunit.io); Wellington and Seattle offices (Volpara) |
| Krutrim | Bengaluru | 3 ($50M round, 2024-01) | Entrepreneur India; registered office in its privacy policy |
| Mujin | Tokyo | 3 ($85M, 2023-09; total >$159M) | SiliconANGLE; office page (Tokyo, Okazaki, Suwanee GA, Guangzhou) |
| Telexistence | Tokyo | 3 ($170M, 2023-07; >$190M total) | SiliconANGLE only (site robots gave no answer) |
| Neysa | Mumbai | 3 (up to $1.2B financing, 2026-02) | SiliconANGLE; contact page (Mumbai, Bengaluru, Chennai) |
| Firmus | Sydney (inferred) | 3 ($505M 2026-04, $327M 2025-11) | SiliconANGLE; Greenhouse `firmus` |
| NAVER LABS | Seongnam | 4 (NAVER division) | Contact page (Seongnam, NAVER LABS Europe in Meylan) |
| XCENA | Seongnam | 3 ($135M Series B, 2026-05) | SiliconANGLE; contact page |
| Presight | Abu Dhabi | 3, read loosely (ADX IPO raised $496M, 2023-03) | Its about page |
| AIQ | Abu Dhabi | 4 (ADNOC–Presight AI joint venture) | aiq.ae |

These close two round-2 leftovers, **Lunit and Krutrim**. When merging, drop their rows in
`rejected-w2_discovery.tsv`.

## Sources and reliability

- **Epoch AI `all_ai_models.csv`** (robots allows `/data/`): high. I filtered industry organisations in the target
  countries with a model since 2023 and found 114 org rows, most of them academic or already known or rejected. New
  industry names: KARAKURI, Trillion Labs, Sapient Intelligence, rinna, Kotoba, GoTo, Discover Dollar, OpenProtein.ai
  (robots bars us) and Petuum (US).
- **Wikipedia `/wiki/`** (en, ja, ko): medium-high. I used it for the unicorn list (Krutrim, Insider), the
  ExaWizards, Wrtn and Lunit infoboxes, and city pins for Wellington, Meylan, Astana, Launceston (geo span), Batam and
  Okazaki. Other pins reuse `city_pins.tsv`. ja/ko pages for Mujin, Telexistence, HEROZ, AI Medical Service,
  KARAKURI, Trillion Labs and Presight returned 404.
- **SiliconANGLE REST search:** high for funding, with loose relevance. It returned nothing for Krutrim, Wrtn, Liner,
  Naver Labs or Presight.
- **Firm sites** (robots.txt checked first, each in its own step): high for addresses and self-descriptions.
  Self-reported claims are marked as such.
- **Greenhouse** (`firmus`) and **Ashby** (`relevanceai`, `42dot`): high for cities. Ashby's robots.txt returns 401,
  which I treated as no rules, as in earlier rounds.
- **Census geocoder:** one exact match (Mujin Corp., 7250 McGinnis Ferry Rd, Suwanee GA).
- **Web search (1 used):** Krutrim's funding. YourStory came up but bars ClaudeBot, so I didn't fetch or cite it. I
  used Entrepreneur India instead (robots allows us).

## Blocked or not fetched

- **robots.txt bars ClaudeBot:** scatterlab.co.kr (Scatter Lab not covered) and yourstory.com.
- **www.ai-ms.com (AI Medical Service):** robots.txt has both a ClaudeBot `Disallow: /` group and a later ClaudeBot
  `Allow: /` group. I read the conflict as a ban and fetched nothing.
- **robots.txt gave no answer:** rinna.co.jp and telexistence.com.
- **No Windows Defender events.**

## Decisions for a human

- **Firmus:**
  - Its HQ is not stated anywhere I fetched. Sydney comes from job-board weight; Launceston, its first campus, is the
    alternative.
  - Is it a GPU cloud (in scope) or an AI data-centre builder (perhaps out)? I filed it as `ai_infra`.
  - An ASX IPO was expected in mid-2026; I didn't confirm whether it happened.
- **Presight:**
  - The G42-group analytics firm is partly national digital-transformation contracting, so the IT-services exclusion
    may apply.
  - Notability rests on its 2023 IPO proceeds. I found no headcount.
- **AIQ:** a joint venture, not a division. `parent` is ADNOC; the site names ADNOC and Presight as owners but gives no
  stakes.
- **Mujin:** is it embodied AI driven by learned models, or classic motion planning? I kept it in, flagged.
- **Telexistence:** rests on one news source. The website URL is unverified.
- **Lunit:** I used the report's company-overview figure of 300. Other tables in the same report give 367 (training)
  and 199 (injury scope).
- **Sapient Intelligence:** filed as `model_builder` (small reasoning models). Its Beijing office is part of a
  Singapore firm, so I kept it in this record.
- **NAVER LABS:** filed as a `division` of NAVER, separate from NAVER Cloud. It may belong to the labs agent's scope.
- **ExaWizards (rejected):** a human might include it as `applied_ai`. It has 277 staff and is TSE Growth-listed.

## Not reached (worth a later pass)

- **Japan:** rinna (needs a city source), AI Medical Service (robots), Spiral AI, Rapyuta Robotics, newmo,
  Preferred Robotics.
- **Korea:**
  - Liner, Riiid, VUNO and Mobilint (not checked) and Scatter Lab (robots).
  - 42dot: Hyundai Motor Group software-defined-vehicle unit. Ashby shows 82 Pangyo and 29 Sunnyvale roles. I didn't
    decide whether it is AI-native or only an SDV OS maker.
  - Rainbow Robotics.
- **India:**
  - Gnani.ai (robots, round 1), CoRover, Soket AI Labs, Netradyne (likely US HQ).
  - Emergent (vibe coding, $70M in 2026-01 per SiliconANGLE; HQ not checked; possibly US).
  - Yotta and E2E Networks: GPU clouds, but perhaps data-centre landlords.
- **Southeast Asia:** WIZ.AI (robots loop, round 1), VinAI, Trax, ADVANCE.AI, YTL AI Labs (Malaysia), Viettel AI.
- **ANZ:**
  - Relevance AI: its robots.txt allows us, and Ashby has one Sydney role. I didn't check its funding.
  - Lyrebird Health.
  - BrainChip: rejected for now, pending a headcount.
- **Gulf and Africa:** Mozn and Lucidya (Riyadh; funding likely below $50M), AI71 (Abu Dhabi, Falcon
  commercialisation; government-owned via ATRC).
- **Latin America:** no qualifying firm found. Earlier rounds found the same (Tractian is Atlanta-HQ).
- **Bulk lists not used:**
  - National lists (J-Startup, Korea's government AI lists, IndiaAI/MeitY, AI Singapore) and exchange listings (TSE
    Growth, KOSDAQ, NSE).
  - I skipped them for budget: they are mostly general startup lists and need a firm-by-firm check.
  - The Epoch CSV and the Wikipedia unicorn list were the bulk sources used.
