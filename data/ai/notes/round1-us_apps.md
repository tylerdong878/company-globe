# us_apps (US AI-native applications): round 1 notes

## Output

- `raw.jsonl` has 59 firms: 38 found by discovery and 21 YC seeds that passed screening.
  - By category: 54 `applied_ai`, 4 `model_builder` (HeyGen, Mirage/Captions, Sesame, Numerion Labs), 1 `ai_infra` (You.com).
  - The records hold 141 offices; 29 are Census street-address pins and the rest are city-centre pins.
  - Confidence: 31 high, 28 medium.
- `rejected.tsv` has 47 rejections: 46 of the 67 YC seeds, plus Replit.
- Budget used: about 50 tool calls and 9 of 10 web searches.
- Scripts are in `scripts/`. Parsed extracts are in `out/*.json`; no raw HTML was saved.

## Sources and how reliable they are

- **Firm websites:** robots.txt was checked first for every host, and redirected hosts were re-checked.
  - Privacy, terms and contact pages gave HQ addresses (good).
  - Blog, press and newsroom posts gave funding rounds, found through each firm's `sitemap.xml` (good; this is the firm's own claim).
- **Job boards** (Ashby, Greenhouse and Lever public APIs): the office-city lists are good evidence. Remote-only locations were dropped, and so were cities with only one or two postings unless the board lists them as offices.
- **YC company pages:** team size, founded year and location. These are self-reported by the firm and count for notability under SCHEMA criterion 2.
- **Wikipedia `/wiki/` pages:** infobox founded year and HQ, and funding sentences with citations. These are medium-reliability secondary sources. City-centre coordinates also come from each city's Wikipedia page.
- **News:**
  - SiliconANGLE: Gamma, Tennr, Sesame, Crescendo.
  - Fierce Healthcare: Tennr.
  - LawSites (lawnext.com): Eve.
  - Dealroom news: Genspark.
  - Unite.AI: Gamma.
  - Road to VR: Sesame.
  - All are solid trade press; robots.txt allowed each one.
- **Epoch:** `epoch_all_orgs.tsv` credits Factory with "Code Droid" (criterion 1).
- **Census geocoder:** 31 addresses sent, 30 matched. Suki's 1823 El Camino Real, Redwood City didn't match, so Suki is a city pin with the address kept.

## Blocked, or not used

- **Barred by robots.txt:**
  - techcrunch.com disallows ClaudeBot and anthropic-ai.
  - reuters.com disallows all bots.
  - mobihealthnews.com disallows ClaudeBot, anthropic-ai and Claude-Web.
  - None of them were fetched.
- **Robots.txt not usable, so the host was skipped:**
  - businesswire.com timed out; globenewswire.com returned 403.
  - standard.ai returned an HTTP 202 challenge page, so its site was not fetched; the Standard AI record uses YC only.
  - akidolabs.com was unreachable.
- **Page refused:** an axios.com local article returned 403 and was not used.
- **No content:** gamma.app pages returned nothing, so Gamma's facts come from news and its job board.
- **Ashby:** `api.ashbyhq.com/robots.txt` returns HTTP 401. Under RFC 9309 a 4xx response means "unavailable", so access is allowed, and the brief recommends this API. It was used for job-board office lists only. Please confirm this reading.
- **Job boards that belong to other companies, ignored:**
  - Greenhouse `otter` is Otter, the restaurant-software firm, not Otter.ai.
  - Lever `prosper` is Prosper Marketplace (SF and Phoenix), not Prosper AI.
  - Ashby `maven` could not be verified as Maven AGI.
- **Labs list:** Cognition, Perplexity, Writer, Cursor and Character.ai were skipped because they are on `labs_names.txt`.

## Borderline cases for a human

- **HQ conflicts:**
  - Glean: Wikipedia and Glean's June 2025 press-release dateline say Palo Alto, so the HQ is set to Palo Alto as a city pin. The privacy policy gives 634 2nd Street, San Francisco, which is recorded as an SF office. Mountain View has the most job postings.
  - Jasper: the HQ is set to San Francisco from its terms page (575 Market St, Unit 507, which may be a mailbox). YC lists Austin, which is kept as an office.
  - Observe.AI: the HQ is set to Redwood City from its privacy policy; YC lists San Francisco.
  - Cresta: the HQ is set to Sunnyvale from the homepage-footer address. Greenhouse lists a San Francisco hybrid office.
- **HQ taken from the main job-board city or a dateline, not a stated HQ:**
  - From the job board: Gamma (SF), Genspark (Palo Alto), Tennr (New York), Assort Health (SF), CodeRabbit (SF), Rogo (NY; the privacy address agrees).
  - Sesame (SF): its team page lists offices in "San Francisco, Bellevue, and New York".
  - Eve (San Mateo): Greenhouse lists a San Mateo office, and search snippets from Built In and ZoomInfo call it the HQ; those pages were not fetched.
  - From press-release datelines: Abridge (Pittsburgh), Hippocratic AI (Palo Alto), Augment (Palo Alto), Ambience (SF), Kore.ai (Orlando).
  - Search snippets give Abridge's address as 500 Grant St #2900, Pittsburgh. It was not fetched, so it was not used.
- **Mailbox or registered-agent addresses, not used as pins (city pin instead):**
  - 2261 Market St "STE" virtual mailboxes: Decagon, Artisan, Domu.
  - EvenUp's 548 Market St PMB.
  - HappyRobot's Dover, DE agent.
  - Sesame's terms address in Woodbury, NY.
  - The Sacramento registered-agent addresses on several terms pages.
- **Possible overlaps with other agents:**
  - Factory is also in `us_infra/targets.tsv`. Its website `factory.ai` now redirects to factory.com.
  - You.com is tagged `ai_infra`, because its site now sells "search and inference for AI". It may belong to us_infra.
- **Category calls:** HeyGen, Mirage and Sesame are `model_builder` because they build their own video and voice models. Numerion Labs is `model_builder` for drug discovery. Each could arguably be `applied_ai`.
- **Included but borderline on "AI-native":**
  - Qventus: hospital-operations automation since 2012.
  - Prodigal: collections AI since 2018; its last round was a small Series A.
  - Within: maps work into a "Work Brain" for people and agents.
  - Broccoli AI.
- **Replit** (rejected as borderline): HQ 1001 E Hillsdale Blvd, Suite 400, Foster City, CA (privacy page). Its Ashby board lists Foster City, NYC (SoHo) and London. Add it if the owner counts its Agent business as AI-native.
- **Employees not from the firm, a register or YC:**
  - SoundHound (700, 2024) and C3.ai (1,181, 2025-04-30) come from Wikipedia infoboxes, which draw on 10-K figures.
  - Bland's 100 is the firm's own "~100 people".
- **Undated rounds:** Hebbia ($130M Series B), EvenUp ($150M Series E), Rogo ($160M Series D) and Kore.ai ($150M) had no date in the extracts. Notability for Hebbia, EvenUp and Rogo rests on these rounds.
- **Funding totals:** a total is set only where a source states one. Otherwise `funding_usd_bn` is null and the rounds are in `funding_note`; none were summed.

## Candidates not reached or unresolved

These are likely in scope, but no allowed source gave notability evidence:

- Otter.ai: last round 2021, no headcount found.
- Fireflies.ai: a $1B valuation in 2025-06, but the amount raised was not captured.
- ASAPP: no round since 2023 was found.
- Forethought: last round was a $65M Series C in 2021.
- PathAI: no recent evidence. Its Boston office is 1325 Boylston St.
- Viz.ai: last round was a Series D in 2022.
- BigBear.ai: a public company, not fetched.

Not attempted: Clay, Rillet, Basis, Lindy, Tavus, Typeface, Moveworks (check its acquisition status), Hume and other voice-model firms (these are in us_infra), Luminance and Legora (Europe), and Spellbook (Canada).
