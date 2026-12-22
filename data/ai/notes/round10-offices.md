# Wave 6b, ai_offices: offices for AI firms we hold at one or two sites (2026-12-09)

Output: `review.jsonl`, 31 update records: 24 add **60 offices** (2 at address precision: Hub Labs East Palo Alto,
Runpod San Francisco) and 7 carry `set_coords` (6 Census address matches, plus Forterra's address kept with its city pin).
`python ../check.py review.jsonl ai`: 0 issues. `rejected.tsv`: 80 leads checked and left out. Web searches: 0.

## Method

1. **Fetching:** `tools/t.py` (robots.txt first, 1.1 s per host). `tools/common.py` wraps it with per-host locks, so
   threads never break the spacing, and refuses the brief's barred hosts (plus wayve, helsing, fluidstack,
   flappingairplanes, lexroom) in code. UA `company-globe-research/0.1`. No raw pages saved; everything parsed in memory.
2. **Boards** (`tools/boards.py`): 162 boards from `targets.tsv` re-read through the public APIs (Ashby, Greenhouse
   `?content=true`, Lever, Gem, Workable, Pinpoint, Personio XML, Workday CXS for Salesforce AI Research). 150 returned
   postings. Compact extracts are in `work/boards/`. `tools/analyze.py` (round 8's, unchanged rule): 2+ on-site, hybrid
   or unspecified postings in a city we don't hold, or a posting address. Metro, country and district labels and
   multi-city postings don't count.
3. **Firm sites** (`tools/crawl.py`): all 463 targets: homepage plus up to 4 same-host contact, about, locations and
   careers pages. It keeps short contexts (18 characters on Chinese pages) for gazetteer cities we don't hold, plus
   JSON-LD addresses (`work/crawl.jsonl`, `tools/view.py`). 399 homepages answered 200.
4. **Pins** (`tools/geo.py`, `tools/build.py`, cache `work/geo.json`): city pins reuse the pin already held in our
   data for that city. Edmonton, Manila and East Palo Alto come from English Wikipedia `/wiki/` pages. US street
   addresses went to the Census geocoder (Public_AR_Current, then ACS2026 and Census2020). A match was kept only when
   number and street matched and it fell within 30 km of the city pin. Taiwan, China, India, Brazil, Israel and
   Germany addresses are kept as text with a city pin.

## Records (cities added)

- **Firm office lists:**
  - Huawei Noah's Ark Lab (8): Hong Kong, Beijing, Shanghai, London, Paris, Toronto, Montreal, Edmonton
  - Deepexi (10): its footer list
  - Xiaoduo AI (6): its "办公团队覆盖" list
  - Gausium (4), DEEPX (Taipei and Shenzhen, with addresses), Nexthop AI (Bengaluru, Seattle, Vancouver, Dublin)
  - Unframe (Tel Aviv, Berlin), Instabase (3), Lightning AI (3), Sanas (Manila, Bengaluru)
  - EvenUp Toronto, Deep Origin Yerevan, Broccoli AI Lehi, GovDash Arlington VA, XCENA Sunnyvale
  - Collaborative Robotics Seattle, Phaidra London, SiMa.ai Bengaluru (press release, 2026-12-08)
- **JSON-LD addresses:** Hub Labs (East Palo Alto*, São Paulo), Runpod (San Francisco*), PixVerse Singapore (AI-info page)
- **Boards:** Cartesia Bengaluru (postings name the office), voize Warsaw ("our Warsaw, Poland HUB") and New York
  (4 hybrid), Human Archive Gurugram (3 on-site)
- **set_coords:** fal (300 Mission St, 36 postings), Ricursive Intelligence (325 Lytton Ave), OpenRouter, Navina,
  IVIX, Weights & Biases (JSON-LD), Forterra (no Census match, so the address is kept with its city pin)

## Sources and reliability

| Source | Reliability |
|---|---|
| Office lists with "office", "hubs", "headquarters", "locations" or "办公团队" wording (Noah's Ark, Xiaoduo, Unframe, DEEPX, Nexthop, Instabase, Lightning, Sanas, EvenUp, Deep Origin, Broccoli, GovDash, XCENA, co.bot, Phaidra) | High |
| Deepexi footer city list (no "offices" label); Gausium "Our Global Locations" sentence | Medium |
| Hub Labs JSON-LD addresses (unlabelled); PixVerse AI-info page | Medium |
| Ashby / Greenhouse boards (workplace type, posting text checked) | Medium to high |
| Census geocoder; English Wikipedia; dataset pins | High |

## Decisions for a human

- **PixVerse HQ:** the firm's AI-info page says "Headquarters Singapore, as stated in the Terms of Service", naming
  the operator AIVORA PTE. LTD. We hold Beijing (Aishi Technology) as HQ. I added Singapore as an office and left
  `hq_city` alone, because the page may describe only the overseas operating entity.
- **HQ may be elsewhere:**
  - Straiker: the homepage JSON-LD gives 157 S Murphy Ave, Sunnyvale, but we hold 321 Castro St, Mountain View.
  - ZeroEyes: its JSON-LD gives 555 E North Lane, Conshohocken PA, but we hold Philadelphia.
  - Toloka: its JSON-LD gives Schiphol Boulevard 165 (Haarlemmermeer), but we hold Amsterdam.
- **voize New York:** 4 single-city hybrid US postings but no named office. Kept on the board rule.
- **Deepexi** adds 10 cities from a footer list. Drop it if a footer list isn't enough.
- **Not added, possibly offices:**
  - HiddenLayer Lisbon: 3 postings with Greenhouse office "Remote", one saying "In person" for a new R&D team.
  - Kernel Cincinnati and Seattle: every posting lists SF, NY, Seattle and Cincinnati together.
  - Tavus London and Munich ("teams in").
  - Zhuiyi: service teams in Shanghai, Beijing and Chengdu.
  - Formation Bio: "Research Triangle" and "SF Bay Area" hubs.
  - EFFYIC: a "Silicon Valley" AI lab.
  - Coco Robotics: its "new Venice Beach HQ" may replace our Los Angeles pin.
- **Mindee:** the homepage's Santa Monica address is a sample driver's licence in an OCR demo, not an office.

## Blocked or limited

- **robots.txt gave no answer or banned us:**
  - The EU Greenhouse API (boards-api.eu.greenhouse.io) gave no answer, so Stability AI and PolyAI boards weren't read.
  - The site crawl was denied by robots for 25 firms: 14 with no answer, 9 bans, 2 with 5xx. Among them are Wenge AI,
    May Mobility, CloudWalk, LightOn, Tabnine, DP Technology, Galbot, ServiceNow AI Research and Q.ANT. The full list is
    in `work/crawl.jsonl`.
- **Other failures:** 9 homepages answered 403, 3 answered 202 (bot challenge), 2 answered 429, and 25 errored (no
  website or network).
- **Barred firms, skipped:** humans&, Flapping Airplanes, Hark, Lexroom.
- **Boards with no count:** Jasper (0 postings), Noxtua (Personio 404), Safe Superintelligence, Arcee, Deep Genomics
  and Tutor Intelligence (0 postings). Salesforce AI Research (Workday) shows only Palo Alto and San Francisco.

## Not reached

- JS-only sites, where the crawl saw no office text: most Chinese firms' careers hosts (zhiye, moka, feishu were not
  fetched), and Japanese firms whose pages give only the HQ.
- The careers-subdomain boards of firms whose ATS is "unknown" (69 targets) were not guessed this round.

## Files

- `review.jsonl`, `rejected.tsv`, `NOTES.md`
- `tools/`: `t.py`, `common.py`, `boards.py`, `analyze.py`, `crawl.py`, `view.py`, `geo.py`, `build.py` (the decisions)
- `work/`:
  - `boards/` (posting extracts), `boards.jsonl`, `analyze.txt`, `crawl.jsonl`, `view_*.txt`
  - `geo.json` (Wikipedia pins and Census answers with query URLs), `pids.txt`
