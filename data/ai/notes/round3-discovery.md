# Discovery round 3: notes

All pages were read on 2026-12-03. The outputs are `review.jsonl` (6 updates), `raw.jsonl` (13 new firms) and
`rejected.tsv` (10 rows). The scripts are `tools/t.py` (robots, fetch, wiki, boards, census), `tools/sa.py`
(SiliconANGLE REST search) and `tools/build.py` (writes the outputs). `dl/` holds parsed text extracts only; no raw
HTML was kept. Budget used: about 75 tool calls and 10 web searches. Two of the searches were rejected outright because
barred domains were in the allow-list.

## 1. Held firms (review.jsonl)

| Firm | Result | Evidence |
|---|---|---|
| Arcee AI | HQ **San Francisco** | About page ("right here in San Francisco"); Greenhouse `arceeai` office "San Francisco, CA" |
| Gray Swan AI | HQ **Pittsburgh** | Careers page ("Pittsburgh office"); the terms name Pittsburgh courts. No street address |
| Nous Research | HQ **New York**; `founded` 2023; funding note updated | FinSMEs 2025-04-29 ("NYC-based"); careers page has one in-person NY role, the rest remote |
| Reve | HQ **Palo Alto**, 250 Cambridge Ave Suite 301 (Census exact match) | **Needs confirming.** The address comes from a web-search extract of app.reve.com/100k/rules; our fetch got only the JS shell. Reve's blog says OpenAI invested and some researchers joined OpenAI, while "Reve will continue to operate independently" |
| Genmo | **Still held** | The only address is 2261 Market St STE 5329, SF, a mailbox. The careers page mentions an office (meals, commuter subsidy) but no city. SiliconANGLE, VentureBeat and a web search give no city |

## 2. Checks on existing records

- **Glean (review: HQ to Mountain View).**
  - Press releases from 2026-05-12, 2026-05-28 and 2026-06-04 are datelined "Mountain View, CA". The 2026-08-26 release is datelined SF, where its Glean:GO conference was held.
  - The Greenhouse `gleanwork` board lists a Mountain View office and has no Palo Alto office. Mountain View is its top job location: 28 roles, plus 15 shared with SF.
  - The site's JSON-LD still gives 260 Sheridan Ave, Palo Alto, and the footer gives 634 2nd St, SF. I kept both offices.
  - Wikipedia still says Palo Alto. Please confirm this move; a human may prefer to keep Palo Alto until Wikipedia or a filing changes.
- **Appier: unresolved, no change.**
  - Its contact page lists Taipei first (6F, No. 123 Songren Road) and Tokyo second (MORI Tower, 2-5-1 Atago, Minato-ku).
  - The IR disclosure policy confirms that Appier Group, Inc. is TSE-listed.
  - I couldn't read the head office from the securities report or governance report. The governance-report PDF is in Japanese, and the local `pdftotext` lacks the Japanese CMap, so no text came out. The financial-results page is rendered by JavaScript.
  - A human with EDINET access can settle it from the 有価証券報告書 cover ("本店の所在の場所").
- **Moonvalley: HQ stays Toronto, no change.**
  - FinSMEs (2025-07-14) calls it "a Toronto, Canada-based AI research company". BetaKit says "Toronto-based ... raised $154 million since founding in 2023".
  - A Los Angeles office is likely: a web search showed Variety saying "offices in L.A." and press datelines reading "TORONTO & LOS ANGELES & LONDON". But Variety's robots.txt bars us, and Business Wire wasn't fetched, so I didn't add it.
- **Wonderful: HQ stays Tel Aviv, no change.**
  - The privacy policy (updated 2026-09-08) names "Wonderful Systems Ltd., its subsidiary, and its affiliates". It says Wonderful "is incorporated under the laws of the State of Israel and acts as the data controller", and uses Prighter as its EU representative.
  - The footer's "© 2026 Wonderful AI B.V." is the Dutch entity, so Amsterdam stays a non-HQ office.
- **Augment Code (review: `parent` Harness).**
  - Harness's blog (2026-10-08) says it "acquired select Augment Code assets, including Cosmos, the Auggie CLI, the Code Context Engine", and that the team joins Harness. It adds that "Cosmos will become the Harness Cosmos Software Factory Agent".
  - augmentcode.com still runs under the Augment Code name, with footer "© 2026 Harness, Inc.". I kept it as a distinct brand with parent Harness.
  - **Decision for a human:** Harness itself is not AI-native, so if the brand is folded into Harness, use `drop`. I left `funding_usd_bn` (0.252) as is.
- **Character.ai: confirmed bankrupt, kept out (rejected.tsv).**
  - Axios (2026-10-13) ran the headline "Character.AI files for bankruptcy". Wikipedia gives 2026-10-12; the round-1 note's "November" was wrong.
  - Deadline, Variety and Fortune report Disney as stalking-horse bidder (about $20M for an IP licence) and hiring most of the staff.
  - Fortune (2026-12-01) calls it "the bankrupt chatbot company" auctioning its platform, opposed by 42 state AGs. The app still runs during the case.
  - Recheck after the auction.
- **Hume AI: HQ New York confirmed, San Jose left in place (decision for a human).**
  - The careers page's "Where We Work" lists only "New York: Our headquarters in the heart of Manhattan" and Remote. The Ashby board (`hume-ai`) has 6 jobs, all at "Hume AI HQ", 51 Madison Ave 31st Fl. The privacy policy gives the same address.
  - But the Greenhouse board (`humeai`) still has 5 live jobs, 3 of them "NYC, San Jose, or Remote", and an office entry "San Jose Office".
  - So San Jose may be stale, but current evidence doesn't clearly rule it out.
- **SoundHound AI: Santa Clara confirmed as the HQ city; street address unconfirmed.**
  - A 2026-09-04 release (completing its acquisition of LivePerson) is datelined "SANTA CLARA, Calif.". Wikipedia's infobox also says Santa Clara.
  - No 2026 page repeats 5400 Betsy Ross Dr; the homepage, contact page and newsroom give no address. investors.soundhound.com returned 403.
  - Keep the address pin, flagged as dated 2022; or fall back to a city pin. Separately, the LivePerson acquisition may be worth a description update.

## 3. Discovery (raw.jsonl, 13 firms)

| Firm | Criterion met | Offices | Main sources |
|---|---|---|---|
| Xaira Therapeutics | 3: >$1B committed at launch, 2024-04 | South SF HQ (700 Gateway Blvd, Census match), Seattle, London | site footer, Greenhouse, FinSMEs, Axios |
| Braintrust | 3: $80M Series B, 2026-02 | SF HQ, Seattle, New York | Ashby, SiliconANGLE |
| The Bot Company | 3: $150M + $150M, 2024–25 | SF | Ashby, The Robot Report |
| Dexterity | 3: total $291M (2025-03) | Redwood City HQ, Tokyo | Lever, Robot Report, SiliconANGLE |
| Stack AV | 3: SoftBank, reported >$1B, 2023-09 | Pittsburgh | Greenhouse, SiliconANGLE |
| Gatik | 3: $200M Series D, 2026-08 (firm homepage) | Mountain View HQ, Fort Worth, Toronto | Wikipedia, gatik.ai |
| Sanas | 3: total >$100M after $65M Series B, 2025-02 | Palo Alto HQ (437 Lytton Ave, Census match) | SiliconANGLE, site JSON-LD |
| Gradium | 3: $100M total (self-reported), 2026-07 | Paris HQ, SF | Gradium blog (dateline "PARIS & SAN FRANCISCO") |
| Positron | 2: "100+ employees" (firm); also $875M Series C | Reno, Las Vegas, Spokane, Austin | about page |
| Mirendil | 1: Epoch Mirendil-Base, 2026-10; $1B Series A (self-reported) | SF | Ashby (19 SF roles), mirendil.com |
| Bria | 1: Epoch BRIA 3.1 | Tel Aviv HQ (Kremenetski 10), New York (1412 Broadway, Census match) | privacy-policy footer |
| Applied Compute | 2: "about 70 people in San Francisco"; $350M raise, 2026-11 | SF | careers page, firm post |
| Spellbook | 3: total >$80M after $50M Series B, 2025-10 | St. John's NL HQ | terms, privacy, SiliconANGLE |

### Decisions for a human

- **Positron:** I left `hq_city` null. The site lists in-person offices in Reno, Las Vegas, Spokane and Austin, with Seattle and Tel Aviv "coming soon", but names no HQ. Reno is listed first.
- **Spellbook HQ St. John's:**
  - The terms name "Dialog Enterprises Inc., a Canadian federal corporation with its principal place of business at 99 Airport Road, Suite 101, St. Johns, NL". Toronto appears only as the jurisdiction forum.
  - The US entity's address, 251 Little Falls Dr, is a Delaware registered agent, so I didn't use it.
  - Check whether 99 Airport Rd is a real office.
- **Mirendil** is filed as `frontier_lab` because it calls itself "a frontier lab" that trains frontier models (Fern, pretrained from scratch). Its models specialise in AI R&D, so `model_builder` would also fit.
- **Sanas** is filed as `model_builder` (speech). `applied_ai` would also fit.
- **Dexterity Tokyo** rests on one Lever posting.
- **Braintrust:** Chicago, Austin and Denver appear only as secondary job locations, so I left them out.
- **Stack AV:**
  - Detroit and New Stanton PA, from Greenhouse, and Dallas and Atlanta, from postings, were left out as likely test or terminal sites.
  - SiliconANGLE says it had "150 employees" at launch. That isn't recorded as `employees`, because it's news, not the firm.
- **Self-reported funding:** Gradium ($100M, written to `funding_usd_bn` 0.1 because the firm states it as its funding total), Gatik's Series D, Mirendil's $1B, Applied Compute's $350M and Positron's rounds.
- **The Bot Company:** `website` is null because none was found.

## Rejected (rejected.tsv)

- Character.ai: bankrupt.
- Epoch artefacts and non-firms: the "; MiMo-V2.5-Pro" row, "Inc" (SambaLingo, i.e. SambaNova), Ltd. (APUS), Ltd. (Hikvision), Ltd. (Bilibili), Cylingo Group, BigCode and Indraprastha Institute of IT.
- Salesforce Research: a duplicate of Salesforce AI Research.

## Sources and reliability

- **Firm sites** (robots.txt fetched first in its own step): high for addresses and self-descriptions; funding claims are self-reported.
- **Job boards** (Greenhouse, Lever, Ashby): high for locations. Boards were matched by firm name in the postings or board name.
- **SiliconANGLE** articles and REST search: high.
  - The REST search returned 429 at first; a later retry in the same session worked, with a 4 s pause between queries.
  - Its relevance ranking is loose: many results don't mention the firm searched.
- **FinSMEs, The Robot Report, BetaKit and Fortune:** medium-high.
- **Wikipedia:** used for Gatik, Character.ai and Glean, plus city pins for Fort Worth, Reno, Spokane and St. John's. Other pins reuse round-1 Wikipedia pins in `data/ai/raw`.
- **Census geocoder:** exact matches for 700 Gateway Blvd, 437 Lytton Ave, 250 Cambridge Ave and 1412 Broadway.

## Blocked or limited

- **robots.txt bars us:**
  - theverge.com (all agents) and variety.com.
  - generalintuition.com, so General Intuition was not reached.
  - openprotein.ai, so OpenProtein.ai was not reached.
  - gradium.ai `/contact`.
- **robots.txt gave no answer** (status 0), so these sites were not fetched: nexusflow.ai, rhymes.ai, rinna.co.jp, corp.rinna.co.jp and www.petuum.com.
- **Other limits:**
  - investors.soundhound.com: robots 403 (no rules), but the page itself returned 403 "Access Denied".
  - api.ashbyhq.com robots.txt returns 401, treated as no rules, as in earlier rounds.
  - JS-only or empty pages: unconventional.ai (0 bytes), app.reve.com and Appier's financial-results page.
  - `pdftotext` can't decode Japanese CID fonts.
- **Web search** refuses allow-lists that contain apnews.com, nytimes.com, wsj.com or theverge.com.

## Not reached or partial (not rejected; worth a later pass)

- **Notable but no office found:** Unconventional AI (empty JS site), SiMa.ai (`/company` 404, no board) and General Intuition (robots ban).
- **Office found, notability not yet sourced:**
  - insitro: 279 East Grand Ave, South SF; Ashby, all South SF.
  - Inceptive: offices in Palo Alto (3440 Hillview Ave D100), Berlin and Zurich; founded 2021.
  - Lunit: Seoul HQ at 374 Gangnam-daero; KOSDAQ-listed, but no headcount or post-2023 round captured. Its about page lists only a $61M pre-IPO round and a $26M Series C tranche.
- **Iambic:** about page fetched, but no HQ or figures matched.
- **Scope calls:**
  - Abnormal AI: AI email security on the Darktrace precedent. Its Greenhouse board is almost all remote, with hybrid SF and Bangalore.
  - Uber AI Solutions and Qualcomm AI Research: divisions.
  - Krutrim: Ola's AI cloud lists Bangalore and Hyderabad regions, but funding was not captured.
- **Epoch unscreened, not reached:** Trillion Labs, Luminary Cloud, CassetteAI, 310.ai, DeepOrigin, KARAKURI, TensorTour, Wand Technologies, TypeSafe.ai, PrismML and Cortex AI. Nexusflow, Rhymes AI, rinna and Petuum had no robots answer, and OpenProtein.ai bars us.
- **Hand-off:** Positron, Xaira, Braintrust, The Bot Company, Dexterity, Stack AV, Gatik and Bria are listed in round-2 rejected files as "needs evidence". They are now in `raw.jsonl`, so please drop those rejected rows when merging.
