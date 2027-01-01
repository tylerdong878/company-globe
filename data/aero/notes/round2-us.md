# cov_us, round 2: notes

`raw.jsonl` has 18 new US records: 6 defense_tech, 5 propulsion_systems, 4 aircraft, 1 defense_prime, 1 launch and
1 spacecraft. They have 35 offices, 13 of them geocoded to the building by the US Census geocoder. `rejected.tsv`
has 44 rows. `build.py` regenerates `raw.jsonl` from `pins.json` and `addr.json`. It rewrites the file, so the
records went in at the end in one pass instead of one by one as I went. Every name, alias and website was checked
against `known_aero.tsv` and `known_ai.tsv`, and none clashed.

All fetching went through my copy of `t.py`, which obeys robots.txt, waits 1.1 s per host and uses
User-Agent company-globe-research/0.1. I patched it to keep its robots cache inside this folder and to refuse the
barred and blocking hosts. The search quota was 4 and I used all 4 searches: Warhound, Singularity, Auterion and
Merlin. Two Bash calls were refused by the permission classifier: an efts.sec.gov query and a data.sec.gov query
for guessed CIKs. I did not retry them, and no SEC data is used.

## Sources and how reliable they were

- **Wikipedia /wiki/ pages** (`wiki.json`; infobox and lead extracts) were used for founded year, founders, HQ,
  owner and listing. Employee figures were copied only with a date:
  - Epic Aircraft: 475 (2024), citing Cascade Business News.
  - Triumph Group: 4,530 (2024). The infobox footnote is the FY2024 10-K, which is on www.sec.gov and which I did
    not read. A human may prefer to null this.
  - Not used: Heart Aerospace's 126 (2023, cites Sifted, which is barred), AstroForge's 51 (data broker), Kymeta's
    275 and Kaman's "2,000+" (both uncited), and Stratolaunch's 360 (cites a tweet).
- **Firm sites** (`sites.json`):
  - Staff and funding stated by the firm: Stratolaunch has "over 200 engineers and technicians" (careers page),
    recorded as employees 200. Havoc AI states "200+ employees globally" and "$200M+ funding raised" (home page),
    recorded as 200 and USD 0.2bn. Heart Aerospace says it is "backed by $190 million" (home and company pages).
  - Addresses: Kaman's contact page (ten unit sites), Stratolaunch's locations page, CPI Aero, Air Industries,
    Loar's IR page, Red Cat's contact page and Auterion's footer. JSON-LD addresses came from Epic, SpinLaunch,
    Hidden Level and Heart.
- **FinSMEs** (excerpts from `../finsmes_posts.jsonl` and `../fin_us.tsv` only; no article pages fetched) for
  rounds of SpinLaunch, LeoLabs, Heart, Havoc AI, Blue Water Autonomy, Hidden Level and Singularity. Hidden Level's
  headline says $65M but its excerpt says $64M; I used $64M.
- **News:** the SiliconANGLE article on Singularity (2026-07-14) gave roughly 65 employees and the founders.
  DroneLife (2025-09-23) gave Auterion's $130M Series B and its Arlington HQ.
- **Job boards** (`boards.json`) gave offices where 2+ postings name a city: Stratolaunch (Greenhouse, all 83 in
  Mojave), Auterion (Greenhouse: Munich 13, Manassas 7, Zurich 5, Arlington 2) and Havoc AI (Ashby: North
  Kingstown RI and San Diego). Every posting named the firm. No record got `itar`: only Echodyne's postings were
  mostly ITAR, and Echodyne was rejected.
- **Pins:** the US Census geocoder was used only where the house number matched exactly. Bellprat View
  (Colorado Springs), Performance Drive (Bennington), Riccomini Ave (Mojave) and Stineman Court (Long Beach) did
  not match, so those have city pins with the address kept. Other pins are city centres from English Wikipedia
  pages. The Wikipedia page `Edgewood,_New_York` is a different Edgewood, so its pin was not used; CPI Aero has the
  Census address pin. No military bases or government sites were pinned.

## Borderline calls for a human

- **Re-checked rejections from round 1:**
  - LeoLabs: a $65M Series B (2021) plus a $29M round (2024).
  - SpinLaunch: $150M raised by Sept 2022 (Wikipedia) plus $12M and $30M rounds in 2025.
  - Both meet criterion 3: at least $50M raised in total, with a round since 2023. Their `funding_usd_bn` stays null
    because no source states a current total.
- **Red Cat:** the HQ is the contact page's South Salt Lake, UT address. Its 2025 press releases are datelined San
  Juan, Puerto Rico.
- **Loar:** the IR page shows "Loar Holdings Inc. (LOAR)" but no exchange name, so `funding_note` names no exchange.
- **Hidden Level:** the HQ is the JSON-LD address in Syracuse, NY. FinSMEs calls it NYC-based.
- **Havoc AI:** the HQ is Providence, per FinSMEs (May 2026). Its postings are in North Kingstown, RI.
- **Singularity:** `website` is null. singularitydefense.com answered with an empty page, so it could not be tied
  to the firm.
- **Heart Aerospace:** recorded as US, with its HQ in Torrance since its 2025 move. cov_world may also pick it up as
  a Swedish firm.
- **Auterion:** Swiss-founded, with its HQ in Arlington since 2024. It is defense software (AuterionOS), so I used
  defense_tech.
- **Kaman:** private (Arcline) and formerly NYSE-listed. It is kept as a clearly established manufacturer with ten
  sites, but no dated headcount was found. Drop it if the rule is applied strictly.
- **Stratolaunch and Triumph:** both are PE-owned (Cerberus; Warburg Pincus and Berkshire Partners), so `parent`
  is null and the owners are in `funding_note`. Triumph's site is barred, so it has its HQ only.
- **Wing:** a criterion 4 unit of Alphabet, with its HQ only (wing.com is script-rendered). Amazon Prime Air also
  qualifies, but no HQ city was found.
- **Leonardo DRS:** the locations and who-we-are pages returned 403, so it has its HQ only. Wikipedia's 7,300
  employees cites only the firm's home page, which does not show the figure, so employees is null.

## Lead list items already held

These leads are already in `known_aero.tsv`: Cirrus, Joby, Moog, Curtiss-Wright, Mercury Systems, Ducommun,
Woodward, Hexcel, Astronics and Sierra Space. Skipped per TASK.md: Textron Aviation, Gulfstream and AAR.

## Not reached or blocked

- **Blocked:** red6ar.com (202 challenge), parkaerospace.com and leonardodrs.com/locations (403), finance.yahoo.com
  (robots), and senrasystems.com (no robots answer). Triumph, Slingshot and Lunar Outpost sites are barred by
  robots.txt.
- **Most likely to qualify in a later round:**
  - Merlin: Nasdaq MRLN, seen only in search results.
  - Bollinger Shipyards: needs a headcount.
  - Long Wall: needs a post-2023 round or a dated headcount.
  - Echodyne: fold into Shield AI once the acquisition closes.
  - Amazon Prime Air: needs an HQ.
- **GCAT seeds:** only screened by name and FinSMEs scan; no qualifying firm found beyond the leads above.

## Review on staging (2026-12-08)
- Triumph Group: the 4,530 headcount is Wikipedia's, whose footnote is a 10-K on www.sec.gov that we can't read, so
  `employees` was cleared. Triumph and Kaman stay in as long-established manufacturers now owned by private equity
  (formerly NYSE-listed), the same call round 1 made for Continental Aerospace Technologies.
- Red Cat Holdings: its 2025 press releases give San Juan, Puerto Rico; its contact page gives South Salt Lake, Utah,
  which is used. Worth a check.
- Echodyne: when Shield AI's purchase closes, add Echodyne's Kirkland and Woodinville offices to Shield AI.
