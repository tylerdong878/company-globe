# europe_rest: semiconductors round 1 notes

69 records in `raw.jsonl` (check_raw.py: 0 issues): 26 fabless, 16 idm, 16 equipment, 4 foundry_osat, 4 eda_ip,
3 materials. By HQ country: Germany 12, Israel 12, Netherlands 9, UK 9, Switzerland 8, France 6, Austria 3, Canada 3,
Belgium 2, and one each in Norway, Italy, Sweden, Poland and Spain. There are 167 offices. 35 candidates are in `rejected.tsv`.
I ran no web searches (0 of 4 used).

## Sources and reliability

- **English Wikipedia `/wiki/` pages** (infobox parsed by `scripts/wiki.py`): founded, founders, HQ, headcount with
  year, listing. Reliable for big listed firms. I kept headcounts only when the infobox gives a year. I dropped
  undated figures (Soitec 2,044, Nova 1,612, Technoprobe 2,700, Ampleon "1200+ [citation needed]", Altair 450).
  Imagination's "c. 500 (2020)" and Teledyne DALSA's 1,000 (no year shown) are kept; please check both.
- **Wikipedia "List of semiconductor fabrication plants"**: European/Israeli/Canadian/Brazilian fab rows (Infineon, ST,
  NXP, Nexperia, ams OSRAM, X-FAB, Bosch, Semikron, EM Microelectronic, TDK-Micronas, Pragmatic, Tower, HT Micron,
  CEITEC). The table uses rowspans, so some fabs of the same firm (e.g. ST Catania/Rousset/Tours) were not captured.
- **Other-language Wikipedia**: nl (Melexis HQ Ieper, "listed"), de (Sensirion, Comet, EV Group, Semikron Danfoss:
  Sitz Nürnberg, founded 1951), fr (Kalray headcount 92, 31 Dec 2025), he (Camtek: Migdal HaEmek, Nasdaq).
- **Firms' own sites** (via `tools/t.py`, robots obeyed): about, contact, locations and investor pages. Good for HQ
  addresses and office lists (Arm offices page, Besi locations, Technoprobe worldwide, Imagination contact, Mobileye
  contact, Tower facilities, IQE sites, Infineon press contacts, Sivers contact, Codasip contact).
- **FinSMEs WordPress REST API** (`/wp-json/wp/v2/posts?search=`): funding facts for startups. I cite the REST query URL,
  never the article pages. For records copied from the AI dataset I removed the FinSMEs article URLs it cited and
  added the REST query instead.
- **AI dataset** (`data/ai/ai_firms.json`, copied to `ai_src.jsonl`): the 11 `ai_hardware` firms in this region (Axelera AI,
  Euclyd, Fractile, Graphcore, Hailo, iPronics, Olix, Q.ANT, Salience Labs, Scintil Photonics, Taalas). I kept their
  offices, coordinates and sources, set category `fabless`, rewrote funding notes from the FinSMEs REST text, and
  replaced the Fractile and Olix descriptions. I dropped Taalas's "sum of rounds" figure.
- **Coordinates**: every new pin is a city centre taken from the city's English Wikipedia page (`geo` span), with
  `precision: "city"`. Street addresses we have (Lynred, POET, IMS, SiPearl, Black Semiconductor, TDK-Micronas) stay
  in `address` and are not geocoded. EM Microelectronic is pinned at Marin-Epagnier. X-FAB's
  Tessenderlo-Ham uses the Tessenderlo centre. Haag uses the Sennwald centre. Pragmatic's fab is pinned at Durham city
  (the fab list says "Durham").

## Blocked / unavailable

- SiliconANGLE's REST search returned HTTP 403 this session (shared quota?), so I used FinSMEs REST instead.
- These sites gave a robots.txt error or no answer (status 0/5xx), so I stayed away: asml.com (locations; 500), st.com,
  untether.ai, ceitec-sa.com, cmlplc.com, emmicroelectronic.com. The robots.txt of silexmicrosystems.com disallows us.
- HTTP 403 to our client: melexis.com, neureality.ai, pragmaticsemi.com, nexperia.com, nordicsemi.com,
  micronas.tdk.com. xmos.com returned 406.
- JS-rendered pages with no readable facts: camtek.com, valens.com, nextsilicon.com, ranovus.com/about, u-blox.com.

## Borderline calls for a human

- **Elmos Semiconductor** is set to `idm` because the Wikipedia fab list shows a Dortmund fab. I believe Elmos sold
  that fab (to Littelfuse, 2024/25). If so, Elmos is now fabless. Not confirmed from a fetched source.
- **X-FAB HQ**: English Wikipedia says Erfurt. X-FAB's own investor releases are datelined Tessenderlo-Ham, Belgium,
  and its ISIN is Belgian. I used Tessenderlo-Ham.
- **Lynred HQ**: Wikipedia says Palaiseau. The company's site says "Headquarters, development & production" at
  Veurey-Voroize. I used Veurey-Voroize. Lynred makes infrared detectors for defence among other uses, and the pin is
  its commercial plant.
- **Equipment-component suppliers** (VAT valves, Comet RF power/X-ray, Inficon instruments, Edwards vacuum pumps):
  included as `equipment` because their sources tie them to semiconductor manufacturing. Edwards is included as a named
  Atlas Copco unit, but whether it counts as a "semiconductor unit" is arguable.
- **Teramount** is set to `foundry_osat`: it makes fiber-to-chip optical interconnects for co-packaged optics. No
  category fits well.
- **Sensirion and Teledyne DALSA** are set to `idm`: both are sensor makers with in-house manufacturing. DALSA also
  makes cameras.
- **Listing status not confirmed in fetched text**: u-blox (Wikipedia still shows SIX: UBXN; I believe it was taken
  private by Advent in 2025), SUSS MicroTec (its IR page lists German voting-rights notices), Sivers (its IR page has a
  prospectus and financial calendar). Their `funding_note` is empty. Sivers and SUSS keep the `public` tag.
- **Parents left empty although likely**: Camtek (he-wiki calls it part of the Priortech group), IMS Nanofabrication
  (majority Intel-owned per press), Okmetic/NSIG (rejected), Lynred (Thales/Safran joint venture).
- **Acquired, kept as distinct brands**: Hailo (Microchip, September 2026, still sold as Hailo per the AI dataset) and Taalas
  (AMD, completed November 2026). Taalas's brand status after the deal was not checked. Alphawave was dropped because
  its site redirects to Qualcomm.
- **Funding in EUR or not equity-only**: kept in `funding_note` with `funding_usd_bn` null: Axelera's "over $450m"
  includes grants and venture debt; Black Semiconductor's €254.4m includes public funding; Prophesee's "nearly €150m"
  is in EUR.
- **IMS Nanofabrication**: included under criterion 2 because its careers page says 130 employees are "regularly
  abroad on foreign assignments", which implies more than 50 staff. The headcount field stays empty.
- **Codasip**: its own timeline says it "reaches 100 employees" (undated). The headcount field stays empty.
- **Seeds for other agents**: CEVA (Rockville HQ), Peraso (San Jose HQ), Wiliot (San Diego HQ) and Annapurna Labs go to the
  `us` agent.

## Not reached

Teledyne e2v, Swissbit, Beneq, Acconeer, Riber (MBE equipment; listing not confirmed), Merck KGaA's Electronics
business (a possible criterion-4 unit), SiCrystal (ROHM), Hitachi Energy's Lenzburg semiconductor unit, Freiberger
Compound Materials, Smart Photonics funding, EFFECT Photonics, LFoundry status, Ranovus headcount. I did not look
for notable firms in Latin America (beyond Brazil's HT Micron and CEITEC, both rejected), the Gulf or Africa. Big
equipment firms (ASML, ASM International, Aixtron, Nova, Camtek, VAT, Sensirion, EV Group) have their HQ only,
because their locations pages were blocked or unreadable.

## Files

- `raw.jsonl` holds the records. It is generated by `scripts/build.py` from `dl/coords.json` and `ai_src.jsonl`.
- `rejected.tsv` lists the candidates I checked and left out.
- `scripts/` holds the fetch and parse helpers: wiki.py, site.py, locs.py, news.py, fs.py, verify.py, coords.py and fabs.py.
- `dl/` holds parsed summaries only (wiki*.json, coords.json, fabs.json, text extracts) and robots caches. No raw HTML
  was saved.
