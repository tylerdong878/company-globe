# apac_americas: notes

Segment: AI firms with HQs in Asia-Pacific (excluding China and Hong Kong), Canada and Latin America.
Output: 35 records with 71 offices in `raw.jsonl`, and 48 rejections in `rejected.tsv`.
Budget used: about 60 tool calls and all 10 web searches.

## What I checked and the sources I used

| Source | Used for | Reliability |
|---|---|---|
| Firms' own sites (company, about, contact pages) | Addresses, founding dates, headcounts, office lists | High. Japanese 会社概要 pages are the best. Many sites render with JS, so their pages had little text |
| Job boards: Greenhouse (tenstorrent, appier, furiosaai), Lever (waabi), Ashby (ideogram, sarvam) | Office cities | High for city lists. I dropped two boards with the same name that belonged to other firms: Ashby `sanctuary` (civil engineering) and Greenhouse `turing` (Turing.com, US) |
| YC company pages (superb-ai, adalat-ai, flux-auto, vahan, openscale) | Team size, location, founding year | High (the firm states these to YC) |
| en / ja / ko Wikipedia `/wiki/` pages | HQ address, listing status, headcount | Medium-high. Infoboxes cite filings. The ja and ko pages filled gaps for PKSHA, Tier IV, Ubie, Lunit, DeepX, Saltlux, Konan and FuriosaAI |
| Wikipedia "List of unicorn startup companies" | Tenstorrent country (Canada), Krutrim unicorn status | Medium |
| News found by web search: BetaKit, Bloomberg, The Logic, SiliconANGLE, Business Wire, TechCrunch, DatacenterDynamics, The Bridge, North Shore News | Funding figures | Medium-high. I never used figures from CB Insights, Crunchbase, PitchBook or Forbes, even when search results showed them |
| Epoch AI seeds (`targets.tsv`) | Notability criterion 1 and model names | High |
| US Census geocoder | 2 US street addresses (Rebellions in Santa Clara, Haptik in Frisco) | High. It did not match 1 Canal Park, Cambridge MA or 5201 Great America Pkwy, Santa Clara, so those two use city pins with the address kept |
| City pins | 38 city pages on en.wikipedia (`/wiki/<City>`), read from the `geo` span | As the brief specifies. Tokyo's pin is the Wikipedia point in Shinjuku |

## Blocked or skipped

- **gnani.ai:** robots.txt disallows ClaudeBot, anthropic-ai and Claude-Web for everything, so I fetched nothing from it. Gnani.ai is not in the output.
- **Returned 403 to our client:**
  - ada.cx, including its robots.txt. Ada (Toronto) is not in the output.
  - ideogram.ai/about. The Ideogram record rests on its Ashby board and news.
  - leonardo.ai. The Leonardo.Ai record rests on news.
- **wiz.ai:** robots.txt redirect loop, so I skipped it (WIZ.AI not covered).
- **api.ashbyhq.com:** robots.txt returns 401. Under RFC 9309, a 4xx answer means no restrictions, and the brief recommends this API, so I used it. Flag this if you read the rule more strictly.

## Borderline cases for a human

### HQ uncertain

- **Tenstorrent:** I set the HQ to Toronto, from the unicorn list (Canada) and a Toronto-heavy Greenhouse board. Its Santa Clara roles are about as numerous, and one article says it "re-incorporated in the U.S.". It may belong to a US segment.
- **Appier:** I set the HQ to Taipei, because its site says it was founded there and Taipei has the most roles on its board. The TSE-listed parent, Appier Group, Inc., may register its head office in Tokyo. Either way the firm stays in this segment.
- **Moonvalley:** I set the HQ to Toronto, from its own press-release datelines ("TORONTO & LONDON"). TechCrunch calls it Los Angeles-based. A search-result summary mentioned an unverified 2026 merger with Reka AI, which needs checking.
- **Typhoon (SCB 10X)** and **Sea AI Lab:** the city pins (Bangkok, Singapore) are where the parents are based. Neither lab's page states its city.

### Notability resting on Wikipedia headcounts

The schema wants headcounts stated by the firm, a register or YC. These rest on Wikipedia instead:

- Rebellions: 224 (FY25)
- Haptik: 196
- DEEPX: about 80–96 (2024–25)
- Saltlux: 198 (2023). Saltlux is also credited by Epoch.

Coveo has 500+ staff per Wikipedia (2020).

### Category judgement

- **Coveo:** an established search SaaS company (2005). I kept it because its core product is ML relevance and AI search, but the "software company that added AI" exclusion could apply.
- **Appier:** I kept it because its core is AI marketing and advertising technology.
- **Vahan:** YC calls it an "AI recruiter", but it began as a jobs platform.
- **Divisions:** SB Intuitions (SoftBank Corp.), Sea AI Lab (Sea Limited) and Typhoon (SCB 10X) are tagged `division`. They are not in `labs_names.txt`, so I included them. Hand them to the labs agent if it claims big-company divisions.
- **Haptik and ELYZA:** these are subsidiaries (of Jio Platforms and KDDI), so `parent` is set without the `division` tag.

### Clearly notable but no criterion evidence fetched

I left these out. Add them if a headcount or a 2023+ funding source turns up:

- **Lunit** (Seoul, KOSDAQ-listed): HQ at 374 Gangnam-daero, Seoul.
- **Qure.ai** (Mumbai): offices in Mumbai and Bengaluru, plus a New York registered address.
- **Telexistence** (Tokyo, Ota-ku; robot foundation models; deploying robots across FamilyMart stores).
- **BenchSci** (Toronto, 559 College St.): more than US$200m raised in total, but the dates of its rounds weren't confirmed.
- **BrainChip** (Sydney, ASX-listed neuromorphic chips).
- **ADVANCE.AI** (Singapore, identity verification; its last round shown on its site is from 2019).
- **Trax** (Singapore, retail computer vision; its US$640m Series E date was unclear).
- **Wrtn** (Seoul, Seocho-daero 77-gil 17).

### Epoch-credited but HQ city not found

These meet notability criterion 1, but no fetched page gave a city, so they have no office pins:

- **KARAKURI Inc.** (Japan): AI customer-support agents, Karakuri LM.
- **Trillion Labs** (South Korea): Tri-21B.

Each needs one page that states the city.

### For other agents

- **PixVerse:** listed as a Singapore AI unicorn (2026-07) on the Wikipedia unicorn list. Its origins are Beijing (AIsphere), so it is for the china agent.
- **Skywork AI and Hailuo:** routed to the china agent.
- **Twelve Labs, Uniphore, Tractian and Dreamfold:** routed to the US agents.

## Candidates not reached

- **Canada:** Ada, Blue J, Cohere-adjacent spin-outs, Botpress, Xanadu (not AI), Kepler (not AI).
- **Japan:** Kotoba Technologies, Mujin (Wikipedia title didn't resolve), HEROZ, ExaWizards, AI Medical Service.
- **Korea:** Moreh, Liner, Riiid, Scatter Lab, VUNO, Mobilint, 42dot (a Hyundai unit, possibly labs).
- **India:** Krutrim (no fetchable text and no Wikipedia article; India's first AI unicorn, 2024-01), Gnani.ai (blocked), Soket AI, CoRover, Karya, Ati Motors, Addverb.
- **Southeast Asia:** WIZ.AI (robots loop), VinAI (Vietnam; its gen-AI unit was reportedly sold to Qualcomm in 2025), AI Singapore spin-outs (none checked), Sapient Intelligence (Singapore), Manus (moved to Singapore; reported Meta deal).
- **Australia and New Zealand:** Firmus Technologies / Sustainable Metal Cloud (AI GPU cloud; its Greenhouse board shows Singapore, Sydney, Launceston and Batam; is it a data-centre landlord or a GPU cloud?), Relevance AI (Sydney), Lyrebird Health, Annalise.ai (merged into Harrison.ai, which is labs).
- **Latin America:** no qualifying firm found. Tractian, the strongest candidate, gives an Atlanta address.
- **Epoch seed not reached:** OpenProtein.ai, listed by Epoch as Singapore. I didn't check whether its HQ is in the US.
