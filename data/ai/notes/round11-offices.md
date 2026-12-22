# Wave 7, ai_offices: legal, privacy and press pages for AI firms we hold at one or two sites (2026-12-14)

Output: `review.jsonl` has 17 update records that add **22 offices**. 5 of them are pinned to a street address: Tier IV
Santa Clara, Recraft San Francisco, and EdgeCortix Arlington VA and Leesburg VA, all from US Census matches. The rest
are city pins, with the street address kept in `address` where the source gives one.
`python ../check.py review.jsonl ai` reports 0 issues. `rejected.tsv` lists 46 leads I checked and left out.
I used 0 web searches.

## Method

1. **Legal crawl** (`tools/legal.py`): I read all 449 rows of `targets.tsv` this way, with no overlap with round 10,
   which skipped privacy, legal and press links.
   - For each firm it reads the homepage, then up to 3 linked legal pages (imprint, privacy, terms and their CJK
     equivalents). When the homepage links none, it tries `/privacy` and `/legal`. It also reads one press or
     newsroom page.
   - It keeps lines that pair a city we don't hold with an address, a legal entity or office wording. It also keeps
     office-opening headlines with their links.
   - Every request goes through `t.get` (robots.txt first), with a per-host lock. Barred hosts are refused in code.
     No pages were saved; the extracts are in `work/legal.jsonl`.
   - Results: 386 homepages answered 200. Of the legal pages, 672 were read and 122 failed (mostly 404s on the
     guessed `/privacy` and `/legal` paths). 211 press pages were read.
   - I read the hits by hand (`tools/view_legal.py`, `tools/show.py`) and fetched context for the candidates
     (`tools/deep.py`, `work/deep*.json`).
2. **Board guesses** (`tools/boardguess.py`): these covered the 69 targets outside CN, HK, JP and KR whose job board
   is "unknown" or "other" in our careers data, which round 10 did not guess.
   - It tried name-derived slugs on the Ashby, Greenhouse and Lever APIs. A board was kept only if its postings
     name the firm or its domain.
   - 5 boards were found (Surge AI, Luminary, World Labs, Reality Defender, Arcade). None gives two on-site postings
     in a new city.
3. **Workday:** the only Workday board among the targets is Salesforce AI Research, which round 10 already read.
   No other target uses Workday, so there were no facets to read.
4. **Pins** (`tools/build.py`):
   - City pins reuse the pin already in our office tables for that city. Unterschleißheim and Burlingame come from
     English Wikipedia (`work/wiki.json`).
   - US street addresses went to the Census geocoder (`work/census.json`, Public_AR_Current). All 4 matched on
     street and number.

## Records

| Firm | Cities added | Evidence |
|---|---|---|
| QCraft | Beijing, Suzhou, Unterschleißheim (Munich) | Homepage "Global Offices & Engineering Network" with addresses |
| EdgeCortix | Hyderabad, Arlington VA*, Leesburg VA*, Singapore | Homepage footer office list by country |
| iFlytek | Hong Kong | Firm news release (2025-07-04): "grand opening of its Hong Kong office" |
| Noxtua | Warsaw | Press release (2026-11-26): "has opened an office in Warsaw", ul. Bonifraterska 17 |
| Overland AI | Burlingame | News post (2026-08-12): new Bay Area office in Burlingame |
| Tacta Systems | Singapore | News page (2026-09-24): "opens new Singapore office and production facility" |
| Novee | London | Company-news listing (September 2026): "Novee Opens in London" / "is opening a London office" |
| 11x | London | Homepage location list: Brickfields Workspace, London E2 8HD |
| Anakin | Bengaluru | Footer "Austin, TX · Bengaluru"; address in the privacy policy |
| Tier IV | Santa Clara* | Privacy policy: Tier IV North America Inc., 2445 Augustine Dr Suite 150 |
| Recraft | San Francisco* | Privacy policy: Recraft, Inc. (controller), 450 Townsend St Ste 100 |
| Skywork AI | Singapore | Privacy policy: SKYWORK AI PTE. LTD., 2 Science Park Drive, Ascent |
| Pano AI | Sydney | Terms: Pano AI PTY LTD, Tower 2 Darling Park, Level 16 |
| D-Robotics | Shenzhen | Privacy policy: Shenzhen D-Robotics Co., Ltd., Nanshan District address |
| Dream | Vienna | Privacy notice: "Our address in Austria is Fichtegasse 9/4th floor, 1010 Vienna" |
| Infinigence AI | Beijing | Privacy policy: 北京无问芯穹科技有限公司 with its 实际经营地 (actual place of business) |
| Cambricon Technologies | Shenzhen | Legal statement names 上海寒武纪信息科技有限公司深圳分公司 (Shenzhen branch) |

\* street-address precision (US Census match).

## Sources and reliability

| Source | Reliability |
|---|---|
| Firm office lists (QCraft, EdgeCortix, 11x, Anakin footer) | High |
| Firm press releases and news posts that say an office opened, with a date (iFlytek, Noxtua, Tacta, Overland) | High |
| Entity addresses in privacy and terms pages (Tier IV, Recraft, Skywork, Pano, D-Robotics, Dream, Infinigence) | Medium to high: an entity's address, usually a real office |
| Novee listing ("is opening"; headline "Opens in London") | Medium |
| Cambricon branch named in a legal statement (no address) | Medium |
| US Census geocoder; English Wikipedia; dataset pins | High |

## Decisions for a human

- **Possible HQ issues** (I left `hq_city` alone):
  - EdgeCortix's footer gives its Japan office as KDX Musashi Kosugi Bldg 10F, which is in Kawasaki; we hold Tokyo.
  - D-Robotics' privacy contact is a Shenzhen company; we hold Hong Kong as its HQ.
  - Recraft's controller is Recraft, Inc. in San Francisco, and Recraft AI Limited is called its UK subsidiary.
    We hold London as its HQ.
  - Centific's mail address is in Redmond (14980 NE 31st Way); we hold Seattle.
- **Overseas entity addresses added as offices:**
  - Skywork AI Singapore (Science Park).
  - Pano AI Sydney (the contracting entity in the terms). Darling Park may be a serviced office.
- **Novee London and Overland Burlingame:** the posts say "is opening". The headlines say "Opens", and Overland
  mentions its "current Bay Area headcount". Drop them if a planned office isn't enough.
- **Cambricon Shenzhen:** a registered branch with no address given.
- **Not added, possibly offices:**
  - Kling AI's terms give a mail address for the "KlingAI Team" at 1 Raffles Place #36-01, Singapore.
  - Ultromics: "Office address", 3343 Peachtree Rd NE Ste 145-1626, Atlanta. It looks like a mailbox.
  - Maven AGI: 67 South Bedford St, Burlington MA.
  - ChipAgents: 110 Castilian Drive Suite 102, Goleta. It sits next to our Santa Barbara pin; consider set_coords.
- **Possible set_coords on held cities (not done):**
  - Tennr: 345 Hudson St, Floor 4, New York.
  - Hume AI: 51 Madison Ave, New York.
  - SiMa.ai: 333 W San Carlos St, Suite 1100, San Jose.
  - Charta Health: 600 Harrison St Suite 110, San Francisco.
  - Medra: 1301 Folsom St, San Francisco.
  - Nscale: 16 New Burlington Place, London.
  - QCraft's HQ city is held as Hong Kong, but the homepage contact block gives a Beijing address (Guanghua Pioneer
    Park). That is worth a look.

## Blocked or limited

- **robots.txt blocked the homepage for 25 firms:** 13 gave no answer, 10 banned us, and 2 answered 5xx. They are:
  Wenge AI, Joinsilicon, CloudWalk, May Mobility, Tage iDriver, Cohere Health, Town, Silicon Intelligence,
  Telexistence, Verge Genomics, ServiceNow AI Research, LightOn, Tabnine, Boltz, depthfirst, DP Technology, Laurel,
  Galbot, Meshy, K Health, Q.ANT, Reactor, rinna, Wabi and X Square Robot.
- **Other failures:** 9 homepages answered 403, 2 answered 429 and 2 answered 202. 21 targets have no website.
  4 firms are barred.
- **JS-only legal pages:** these yield little. Termly, iubenda and OneTrust policy hosts were not followed. Many
  Chinese firms' legal pages give only the registered HQ.

## Not reached

- Press-release bodies beyond the newsroom index page: only the headlines and summaries on one press page per firm
  were read. Firms whose newsroom is paginated or JS-rendered may have office announcements I didn't see.
- Japanese HERP and HRMOS boards and Chinese feishu, moka and zhiye boards, as in round 10.

## Files

- `review.jsonl`, `rejected.tsv`, `NOTES.md`
- `tools/`: `t.py`, `legal.py`, `boardguess.py`, `view_legal.py`, `view_boards.py`, `show.py`, `deep.py`, `build.py`
- `work/`:
  - `legal.jsonl`, `boardguess.jsonl` (extracts)
  - `spec1.json`, `spec2.json` (decisions)
  - `census.json`, `wiki.json`, `deep2.txt`, `view_legal2.txt`
  - `pids.txt`: my background crawls, all exited
