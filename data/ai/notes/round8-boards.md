# Round 8, boards: careers links, job-board counts and offices for the 219 AI companies with no careers data (2026-12-07)

Web searches: 0. No raw pages were kept: every page and API answer was parsed in memory with `python -I`. `work/boards/`
holds only compact per-posting extracts (title, location labels, workplace type, posting address, short workplace snippet).

## Outputs

- `careers.jsonl`: 90 lines in the `ai_careers_format.jsonl` shape (89 of them round-7 newcomers).
  - 85 have a careers link. 66 have an open-role count from a public board API: Ashby 51, Greenhouse 10, Lever 3,
    Pinpoint 1 (BigHat), Gem 1 (Blue J). 22 have early-career postings. 5 have a students link.
  - No count: 18 careers pages with no board we could read (JS-loaded or none). Also Rippling (Pathos AI, Lyte, Walden Robotics),
    Comeet (Zenity) and Moka (StepFun), which have no public count API we use.
- `unresolved.jsonl`: 129 lines, with the reason in `evidence`. 57 of them are round-7 newcomers.
- `review.jsonl`: 35 update records. They add **81 offices** (2 at address precision: Avoca Santa Barbara and Rhoda AI
  Sunnyvale) and carry **7 `set_coords`** (6 geocoded at the address, plus Blitzy's address kept with its city pin). They also
  set **12 websites** that are null in our data. `python ../check.py review.jsonl ai`: 0 issues.

## Method

1. **Fetcher:** round 6's `net.py`, copied to `tools/`.
   - robots.txt is fetched in code per origin before any other request, and rechecked on every redirect hop.
     ClaudeBot, anthropic-ai, Claude-Web, `*` and our UA must all be allowed. A 4xx means no rules; a 5xx, 429,
     timeout or DNS failure means stay away.
   - Requests to one host are spaced 1.1 s apart, with UA `company-globe-research/0.1`.
   - The brief's barred hosts, plus wayve.ai, helsing.ai, fluidstack.io, flappingairplanes.com and lexroom.ai, are
     refused in code.
   - `work/robots_log.jsonl` has 579 origin verdicts. Most of the 333 "deny" verdicts are careers-subdomain probes
     (careers.<domain>, jobs.<domain>) that don't resolve.
2. **Careers crawl:** `tools/crawl.py` wraps round 6's `task1.crawl` unchanged: homepage link, sitemap, common paths,
   careers subdomains, JS bundle, ATS links, then slug guesses with the 30% ownership check. It also saves posting
   extracts for the office work.
3. **Firms with no website (64 newcomers):**
   - FinSMEs article pages now answer **403**, so they were not used, and the article text was not fetched through
     another route either.
   - Instead, outside China and Hong Kong, the crawler guessed Ashby, Greenhouse and Lever slugs. A board counts
     when at least 30% of its first 40 postings name the firm. For one-word common names the domain must also appear.
   - A website was adopted only if a domain named in the postings loads with a title that names the firm (LiveKit,
     Reducto, Doppel, GC AI, Neurophos, Remedy Robotics, Reliable Robotics), or if a likely domain links the same
     board (Charta Health, WitnessAI, RoboForce, Rhoda AI).
   - CScale's cscale.ai names the firm but its board is not linked from the site (JS page). It was kept on the board's
     own evidence (board name "CScale", every posting names it).
4. **Fixes by hand** (`work/hand.json`, applied by `tools/assemble.py`):
   - Labelbox: the matched link was a sales page; replaced with /company/careers/.
   - Anakin, Qure.ai and Inception Labs: their links (a product page, an events page, and a link back to the homepage)
     were dropped.
   - Blue J (Gem) and BigHat (Pinpoint) were counted through their public APIs.
5. **Offices:**
   - `tools/analyze.py` counts postings per city we don't hold, by workplace type.
   - The rule: two or more on-site, hybrid or unspecified postings in the city, or a posting address. Remote,
     countries, metro labels ("SF Bay Area", "Toronto GTA"), variants ("India - Bengaluru") and multi-city "or"
     postings are left out.
   - `tools/sites.py` (round 7) read the careers and contact pages of Quantexa, Zipline, Anduril, Manus, Saronic,
     DataSnipper, Metaview and Dexory.
   - `tools/build.py` sets the pins. City pins reuse a pin already in our data, otherwise the English Wikipedia `/wiki/`
     page. US addresses go to the Census geocoder (Public_AR_Current); a match needs the same number and street and
     must fall within 30 km of the city pin.
   - The decisions are in `tools/spec.py`.

## Records (cities added; * = address precision)

- Anduril Industries (31): the board's own coded office entries with 2+ postings.
  - California: Irvine, Santa Ana, Tustin, Newport Beach, Goleta.
  - Ohio, the capital area and the South: Ashville (Arsenal 1), Washington DC, Reston, Chantilly, Herndon, Atlanta,
    McHenry MS, Huntsville, Morrisville NC (RTP-01), Honolulu.
  - Massachusetts and New Hampshire: Waltham, Quincy, Boston, Lexington, Hudson NH.
  - Colorado and Washington: Broomfield, Fort Collins, Boulder, Colorado Springs, Seattle.
  - Outside the US: Sydney, Melbourne, London, Dublin, Abu Dhabi, Amsterdam.
- Quantexa (13):
  - Board and careers list: New York, Boston, Toronto, Brussels, Málaga, Melbourne, Sydney.
  - Board only: Ottawa, Manchester, Copenhagen.
  - Careers list only: Amsterdam, Dublin, Luxembourg.
- New York: Charta Health, Conduct, Doppel (and Toronto), General Compute, Kernel, Lawhive, Metaview (and San Francisco),
  Reducto, Scaled Cognition.
- Others:
  - Avoca: Santa Barbara*, Sydney
  - ChipAgents: Santa Barbara
  - CScale: Bengaluru, Shanghai
  - Delos Data: Cambridge UK
  - Dexory: Wallingford (Verda Park), Nashville, Bucharest (contact-page address)
  - Ema: Vancouver
  - Enveda: Hyderabad
  - Firecrawl: Toronto
  - GC AI: San Mateo
  - GMI Cloud: Taipei
  - Lumilens: Bengaluru, Singapore (1 Bulim Drive), Kraków
  - Neurophos: Sunnyvale
  - Parallel Web Systems: Austin
  - Radical Numerics: Tokyo
  - Reliable Robotics: Seattle, San Diego
  - Rhoda AI: Sunnyvale*, Munich
  - Saronic: New Orleans
  - WitnessAI: Atlanta
- `set_coords` (posting addresses in held city-pinned offices):
  - Avoca: 55 5th Ave #1701, New York
  - Delos Data: 2175 Park Blvd, Palo Alto
  - Gimlet Labs: 255 Potrero Ave, San Francisco
  - Neurophos: 7600 N Capital of Texas Hwy, Austin
  - Parallel Web Systems: 19 Union Square, New York
  - Wordsmith: 154 W 14th St, New York
  - Blitzy: 1 Kendall Square, Cambridge. No Census match, so the address is kept with the current pin.

## Decisions for a human

- **The board's weight suggests the HQ is elsewhere** (noted, not moved):
  - Rhoda AI: 40 on-site postings in Sunnyvale and none in Palo Alto, which we hold as its HQ.
  - Dexory: 23 Wallingford postings vs. London.
  - GC AI: its San Mateo "hub" vs. San Francisco.
  - Neurophos: 31 Austin and 18 Sunnyvale postings.
  - Metaview: 32 US on-site postings vs. London.
- **Small corrections:**
  - Gimlet Labs: the posting spells the street "Portrero". The address is written as Census matched it, "Potrero".
  - Parallel Web Systems: the posting says "19 Union Square". The query used "19 Union Square W", which Census matched;
    the address text keeps the posting's wording.
- **Boards left out because the firm's own site bars AI crawlers** (Lexroom precedent). They are good boards if that
  precedent is dropped:
  - Rillet: Ashby `rillet`, 45 postings, all naming rillet.com.
  - depthfirst: Ashby `depthfirst`, 28 postings. Its domain is unconfirmed.
  - Humble Robotics: Lever `humble-robotics`, 21 postings.
- **Boards left out on ownership:**
  - One-word common names with no domain in the postings: Fundamental (23), Jump (3), Engram (7), Alembic (13).
  - Arcade (5 postings that never name arcade.dev).
  - RadixArk (1 posting that doesn't name it).
- **Kept with a weaker tie:**
  - Ema: only 3% of postings name ema.ai, but its board cities match our three offices.
  - Blitzy, Bretton AI, Network Bio and ai&: guessed boards with no website (blitzy.com answers 403).
- **Sites not added:**
  - Customer, partner or test sites:
    - Mind Robotics Normal IL (100 Rivian Motorway, Rivian's plant)
    - Gravis Taylor TX (field operators)
    - Lumilens Chon Buri (optical manufacturing, possibly a contract manufacturer)
    - Saronic Gulfport (test site)
    - Reliable Robotics San Martin (flight test) and Albuquerque (line pilot, maintenance)
    - Anduril test ranges (Fort Stockton, Llanbedr, San Clemente, Victorville, Las Vegas, Channel Islands)
  - Anduril sites needing a check: Quonset RI (QRI-01, 25 postings; likely North Kingstown), Foothill Ranch (OC-71),
    Aberdeen MD, Arsenal-2 (Sparrows Point MD), Alexandria NSW (inside Sydney).
  - Multi-city or remote postings:
    - ai& Yokohama (every posting says "Yokohama; Tokyo")
    - Path Robotics San Francisco ("Columbus, OH / San Francisco, CA")
    - Kernel Cincinnati and Seattle (with SF and NY)
    - GC AI Chicago and NYC (with San Mateo)
    - ChipAgents Tokyo (a country manager and a multi-city role)
    - HiddenLayer Lisbon ("Fully Remote")
    - Quantexa Munich ("based in Munich and remote")
  - Metro labels: Arcade, Labelbox, LanceDB, Luminai ("SF Bay Area"), Mecka AI ("Toronto GTA", 27 postings; we hold
    Toronto).
- **Zipline:** its about page lists "Accra | Dallas | Rowlett" among delivery stats, not as offices. Nothing was added;
  its board wasn't found.

## Blocked or not fetched

- robots.txt disallows our agents: hark.com, vergegenomics.com, boltz.com, meshy.ai, reactor.inc, wabi.ai, rillet.com,
  depthfirst.com and humblerobotics.com. Older targets: as in round 6.
- Bot walls (403): horizon3.ai and blitzy.com; the 11 older ones from round 6 still answer 403 (AI inside, Arena,
  Ayar Labs, Enflame, G42, Harrison.ai, Humain, Inception (G42), Leonardo.Ai, OpenEvidence, Standard AI).
- FinSMEs article pages: 403 (robots.txt allows them).
- Barred by the brief, skipped: Upstage, humans&, Insilico Medicine, Odyssey, General Intuition. Flapping Airplanes and
  Lexroom were skipped on their robots bans.

## Not reached or nothing usable

- No website and no board found under guessed slugs:
  - CADDi, Acrab, Mathpresso, Accrual, Avicena, Brahma AI, DeepInfra, Dulo, EdgeCortix, Elorian, Eridu, Giga, Ivo, Kai
  - Marlowe, Medra, Nexthop AI, Overland AI, Parallel Systems, Physical Superintelligence, Qualified Health
  - Sail Research, Sublime Security, Tala Health, Video Rebirth, WisdomAI, Wrtn Technologies
  - Their FinSMEs sources (403) were the only lead to a domain.
- China and Hong Kong firms with no website were not guessed (round 6 rule): Synyi, Joinsilicon, DataCanvas, Tage iDriver,
  Airdoc (HKEX prospectus sources only), Pudu Robotics, Anew Labs, D-Robotics, Gausium, Neolix, QCraft,
  Simplexity Robotics, Spirit AI.
- Careers pages with no readable board:
  - Gleamer, Biorce, Viktor, iPronics, Arintra, Robovision, SolveAI, Dream Labs, Euclyd, Exaforce, Manus, NestAI
  - Scintil Photonics, Straiker, Volantis, Zipline, iMotion
  - Essential AI: its linked Ashby `essentialai` answers 404.
- Older targets (73): one rerun of round 6's crawler only. It added StepFun (Moka, no count). Everything else is
  unchanged from round 6.
- Websites for HQ-only firms that would help a later round: Blitzy (blitzy.com, bot wall), Bretton AI (bretton.ai
  loads but has no careers link) and depthfirst (depthfirst.com, robots ban).

## Files

- `careers.jsonl`, `unresolved.jsonl`, `review.jsonl`, `NOTES.md`
- `tools/`:
  - from round 6: `net.py` (with more barred hosts), `task1.py`
  - from round 7: `geo.py`, `sites.py`
  - new: `t.py` (a shim to net.py), `crawl.py`, `find_sites.py`, `fix1.py`, `fix2.py`, `assemble.py`, `analyze.py`,
    `spec.py`, `build.py`
- `work/`:
  - `raw.jsonl` and `trace.jsonl` (crawl rows and traces)
  - `hand.json`, `fix1.json`, `fix2.jsonl`, `spec.json`
  - `office_cands.json`, `site_cands.jsonl`
  - `geo.json` (pins and Census answers, with query URLs)
  - `robots_log.jsonl`
  - `boards/`: posting extracts only
