# Round 7, offices: missing offices from job boards and big firms' own pages (2026-12-07)

Output: `review.jsonl`, 33 update records adding **106 offices**: 15 pinned at the street address, the rest city pins.
One record also removes 2 offices (Humanoid). `python ../check.py review.jsonl ai`: 0 issues. Web searches: 0.

## Method

1. **Robots first.** Every host's robots.txt was fetched in its own step before any other request (`tools/t.py`,
   cache `work/robots.json`). ClaudeBot, anthropic-ai, Claude-Web and `*` must all allow the path. A 4xx (not 429)
   means no rules; 429, 5xx or no answer means stay away. Requests to the same host are at least 1.15 s apart.
   UA `company-globe-research/0.1`. The brief's barred hosts are refused in code.
2. **Boards** (`tools/boards.py`): 74 boards from `board_cities.tsv` (non-noise rows) plus Humanoid, read through the
   public APIs: Ashby posting-api, Greenhouse `/jobs?content=true`, Lever (EU host for Mobileye), Workable v1/v3,
   Gem job_board API (Groq), Workday CXS (Uniphore) and Personio XML (Momenta). Compact per-posting extracts (title,
   location labels, workplace type, posting address, a short workplace snippet) are in `work/boards/`.
   `tools/analyze.py` counts postings per candidate city by workplace type.
3. **Board rule:** two or more on-site, hybrid or unspecified postings in the city, or a posting that names an office.
   Remote-only, country labels, metro labels ("Bay Area", "Boston Area"), districts and spelling variants of held
   cities don't count.
4. **Firm pages** (`tools/sites.py`): home page plus up to 8 same-host contact, about, careers and location links, for
   52 firms. These were the big firms round 4 did not reach or that are new to the top 150, plus firm pages that
   confirm board cities. Pages were parsed in memory only (no raw files saved). It reports cities from our office
   gazetteer that the firm lacks, with short context (`work/site_cands.jsonl`). Chinese pages: 18-character contexts.
5. **Coordinates** (`tools/geo.py`, `work/geo.json`):
   - City pins reuse the pin already held in our dataset for that city. Otherwise they come from the English
     Wikipedia `/wiki/` page: Brisbane, Martinsburg WV, Burnaby, Reston, Arlington VA, Banbury, Somerville,
     Liverpool, Jiashan County, Northville MI, plus several Israeli and German towns.
   - Street addresses went to the official geocoders: US Census (Public_AR_Current), CartoCiudad, GSI and NRCan.
     A match was kept only when street and number matched and it fell within 30 km of the city pin.
   - Rejected matches:
     - Humanoid's 1 Broadway, Cambridge: Census matched "1 Broadway Ct" (02138).
     - Neural Concept's 235 East Main St, Northville: Census matched "235 S Main St".
     - NRCan found nothing for 6060 Silver Dr, Burnaby.
     These three keep their address text with a city pin.
   - GSI matches to the 番 block: Lunit, Mobileye and Neural Concept Tokyo.
   - No Photon, Nominatim, OneMap, PDOK, DAWA or api-adresse.

## Records (cities added; * = address precision)

- **From job boards:**
  - ANYbotics: Barcelona, San Francisco
  - Axelera AI: Bristol
  - CodeRabbit: Austin
  - Decagon: Austin, Sydney (also on its careers list)
  - Eleos Health: Tel Aviv
  - Fireworks AI: Singapore
  - Helsing: Martinsburg WV
  - Hippocratic AI: Menlo Park
  - Prosper AI: Barcelona, Madrid*
  - Rox: New York, Austin
  - Shield AI: Seattle, Dallas, Arlington VA, San Mateo, Melbourne AU, London
  - Uniphore (Workday job sites): New York, London, Bengaluru
  - Within: New York*, Bengaluru
  - Zoox: Banbury
- **From the firms' own office lists:**
  - EliseAI: Boston*, Chicago*
  - EnCharge AI: Bengaluru
  - HappyRobot ("12 offices"): 11 cities
  - Hebbia: San Francisco* (board address), London
  - Heidi Health: 10 cities
  - Invisible Technologies: Reston*, Austin*, Warsaw
  - Lunit: Tokyo*
  - Luminance: New York*, Sydney
  - Mercor: London
  - Mobileye: 12 offices, Madison Heights* and Tokyo* among them
  - Netradyne: Nuneaton, Meerbusch, Utrecht
  - Neural Concept: 10 cities, Jersey City*, San Mateo* and Tokyo* among them
  - Rogo: Paris, Dubai, Tokyo, Sydney
  - Tandem Health: Madrid*, Leiden, Helsinki, plus Berlin from the board
  - Veeda AI: Zurich, Singapore, Mountain View
  - You.com: San Francisco, New York
  - XtalPi: Shanghai, Beijing, Somerville, Liverpool
  - UISEE: Shenzhen, Wuhan, Jiashan
- **Humanoid (the known case):** remove Boston and Vancouver; add Cambridge MA (1 Broadway, 02142, 22 on-site postings)
  and Burnaby BC (6060 Silver Dr, 5 on-site postings). Both are city pins. HQ (London) is unchanged.
- **Cities follow street addresses** when the firm's label differs:
  - Mobileye: "Detroit" is Madison Heights; "Koblenz" is Mülheim-Kärlich and Neuwied
  - Neural Concept: "New York" is Jersey City, "San Francisco" is San Mateo, "Detroit" is Northville
  - Invisible: "Washington, D.C." is Reston
  - Mobileye's two Munich sites (Oberschleißheim, München) and two Shanghai sites became one office each, with the
    first address

## Sources and reliability

| Source | Reliability |
|---|---|
| Firm office lists with addresses (Mobileye, Neural Concept, Tandem, EliseAI, Invisible, Luminance, Lunit, Netradyne, EnCharge) | High |
| Firm lists without addresses (HappyRobot, Rogo, Mercor, You.com, Veeda, Hebbia, XtalPi, UISEE) | High for the cities named |
| Heidi Health careers sentence "We operate globally across Melbourne, Sydney, Brisbane, New York, San Francisco, London, Toronto and Singapore" | Medium. San Francisco, Brisbane, Toronto and Singapore rest on it alone |
| Ashby / Greenhouse / Lever / Workday boards | Medium to high. Workplace type and posting address checked |
| Census, CartoCiudad, GSI; English Wikipedia; dataset pins | High |

## Decisions for a human

- **Possibly gone or renamed** (noted, not removed):
  - Hippocratic AI Palo Alto: no current posting names it, and 28 on-site postings say Menlo Park. The HQ may have
    moved.
  - Kore.ai: its about page puts the "San Francisco" office at 1825 S Grant St, San Mateo. Our SF pin is probably that
    office, so San Mateo was not added.
  - Lunit "Seattle": the contact page gives Lunit Americas at 3500 188th Street SW, Suite 335, Lynnwood, WA.
  - Cradle: postings say "offices in Amsterdam, Boston, and Zurich". We hold Cambridge US.
  - Basecamp Research: its "Boston" lab is LabCentral, 238 Main Street, Cambridge MA 02142 (held as Cambridge), so
    nothing was added. The address is free for the addresses agent.
  - Graphcore: the contact page's Beijing, Shanghai and Shenzhen entries sit inside HTML comments (hidden). We don't
    hold them.
- **Future offices, not added:**
  - Groq: 15 Dallas, 10 San Francisco and 3 New York postings are "in_office", but say "work remotely while we
    establish our local Groq office … transition to onsite once the office opens".
  - Shield AI's site names Newton KS (X-BAT flight test) and Des Moines WA (X-Forge 3 production) as future homes,
    and a "development facility in Frisco, Texas", which may be what the board calls Dallas.
- **Sites that may not be offices, not added:**
  - Aurora Livonia ("on-site at our partner facility")
  - Aurora Coppell: 2 on-site and 1 hybrid; salary text uses "Coppell, TX" where other postings say Dallas, so it may be
    our Dallas office
  - Avride Charlotte, Towson and Corvallis (robot service technicians)
  - Figure Fontana (commercial site team)
  - Field AI Peoria (7 on-site; possibly a customer site, as in round 4)
  - Hippocratic Columbus and Seattle ("five days per week at the client")
  - Sesame Taipei (2 on-site postings that also list Bellevue and SF; contract-manufacturer support)
- **Data-centre sites, not added:**
  - Fluidstack: Phoenix 24, Lubbock 12, New Lebanon 10
  - Lambda: Plano/"Dallas" and Querétaro
  - TensorWave: Tucson, Miami, New Kensington
  - Verda: Riga, Madrid
  - Firmus: Batam, Launceston, Wesley Vale. These are Greenhouse office entries at its AI-factory sites.
  - Krutrim: Bangalore and Hyderabad infrastructure regions
- **Kept but borderline:**
  - Helsing Martinsburg WV may be a production site.
  - Zoox Banbury: 2 on-site chassis and vehicle-attribute engineering roles, unexplained.
  - CodeRabbit Austin: one of its 2 hybrid postings lists four cities.
  - ANYbotics San Francisco: 1 hybrid field engineer and 1 on-site customer-success head.
- **Not added (remote or multi-city only):**
  - Black Forest Labs: Berlin, Frankfurt, Munich, Zurich, London, Paris ("office-based in Freiburg or remote-first")
  - Braintrust: Chicago, Austin, Denver (remote); London (1 hybrid)
  - Cognition Sydney (5 remote); Decagon Boston (remote)
  - Factory: Dallas, Chicago, Washington
  - voize: seven German cities (multi-city, mostly remote)
  - Higgsfield: NY and LA ("fully remote role in NY or LA"), Ireland, Singapore, Seoul
  - Serval Charleston; Runware Palo Alto and San Jose (remote-first)
  - Together AI Pune (board office "Remote"); Verda Palo Alto (1 hybrid); CodeRabbit Tokyo (1 hybrid)
  - Veeda Seattle (multi-city, not in its office list)
  - Axelera Milan and Leuven: labels "(on-site)" but workplaceType Remote, multi-country
- **Ambiguous city, not added:**
  - OpenRouter "San Francisco Bay Area" (4 hybrid)
  - Retell AI "San Francisco Bay Area" (12 on-site; we hold Redwood City)
  - Hume AI "Hume AI HQ" (no address)
  - Rogo "Dubai / Abu Dhabi". Dubai was added from Rogo's own office list.
  - Momenta's Personio board (Momenta Europe GmbH) lists Böblingen, München and Paris, 1–3 postings each. Not checked
    against held offices.
- **Variants or districts of held cities, skipped:**
  - 42dot Pangyo; LG AI Research Gangseo-gu; Nvidia Yokneam; Agile Robots "Palo Ato"; Agility "or Fremont"
  - Appier Hồ Chí Minh; BFL Freiburg; FuriosaAI and Graphcore Hsinchu City; SambaNova Tokyo Prefecture
  - H Company "Hybrid …" labels; Sereact Stuttgart address; Cartesia "*HQ - San Francisco"
  - Generalist (San Mateo / Somerville labels); Read AI Seattle HQ; Skydio San Mateo
  - Nuro "California - LA" (Playa Vista); Mirage Union Square; Corti Brooklyn
  - Eka Robotics and Liquid AI "Boston" (we hold Cambridge)
  - Cresta Cluj (held as Cluj-Napoca); CoreWeave Dallas (the Irving office, per a3-cities)
  - River AI and Salience Labs "Bay Area"; Unconventional AI Caesarea (offered with Tel Aviv)
- **Country labels, skipped:** ElevenLabs Poland, Cerebras Finland and Norway, Qdrant Spain and Netherlands, Wonderful
  (countries), Mercor and Prolific Mexico, Inworld Switzerland and Serbia, Toloka EU, fal Turkey, Deepgram
  Switzerland and Netherlands, Tandem Norway (remote), Decagon Brazil (1 on-site).

## Blocked or limited

- flappingairplanes.com: robots.txt disallows Claude agents, so it was not read.
- cloudwalk.cn: robots.txt gave no answer, so it was skipped.
- anybotics.com and enflame-tech.com returned 403.
- unisound.com: robots answered, but the page fetch got no answer.
- api.gem.com: robots.txt 403 counts as no rules; the API answered.
- Barred hosts (helsing.ai, wayve.ai, fluidstack.io and the brief's list) were refused in code; their public boards
  were used.

## Not reached

- Big firms with nothing new on their own pages:
  - Groq (no office list), Axelera (JS page), Model ML, Observe.AI (held cities only)
  - Trillion Labs, YTL AI Labs, Aleph Alpha
  - Tier IV (Japanese city list limited)
  - Moonshot AI, XVERSE, Xiaomi MiMo, Wenge (Beijing only), 4Paradigm (contact page cities all held)
- No website in our data: Recursive Superintelligence, Nanbeige, RockAI, vivo AI lab.
- Meta Superintelligence Labs and Amazon AGI were skipped (dead ends in rounds 5–6). Round 4's big firms were not
  re-read.
- Workable v3 pagination for Luminance and Lunit was not completed. Their contact pages were used instead.

## Files

- `review.jsonl`: the 33 records.
- `tools/`: `t.py` (robots, fetch), `boards.py`, `analyze.py`, `sites.py`, `geo.py`, `write.py`. Run with `python -I`.
- `work/`:
  - `robots.json`
  - `boards/`: posting extracts, no raw pages
  - `site_cands.jsonl`: short page contexts
  - `geo.json`: pins and geocoder results with query URLs
  - `firm_hosts*.tsv`, `todo_boards.tsv`, `need1.json`
- No raw HTML was saved: every page was parsed in memory.
