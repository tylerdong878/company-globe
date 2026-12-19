# Quant firm dataset

**1,314 firms · 2,663 offices · 385 cities · 71 countries and territories** (27 research rounds, last checked 2026-12-19)

| File | What it is |
|---|---|
| `quant_firms.json` | Merged, deduplicated firms with all offices. This is what the app loads. |
| `quant_offices.csv` | One row per office, for spreadsheet review. |
| `raw/*.jsonl` | Research agents' firm records, one per line. `w2-*` to `w13-*` are the later rounds. |
| `review/*.jsonl` | Agent corrections to existing firms (update / drop, extra or removed offices, `set_coords` pin fixes), applied after the merge. |
| `overrides.json` | Hand-written corrections, applied last: merges of duplicates, drops, field fixes, extra offices, aliases. |
| `short_names.json` | Curated short map labels (CFM, SIG, HRT) for names that don't shorten well automatically. |
| `tiers.json` | The app's tier list, built by `scripts/build_tiers.py` from the public sources in `tiers/` (see `tiers/README.md`). |
| `careers.json` | Careers and students pages and a snapshot of open roles per firm, built by `scripts/build_careers.py` from `careers/careers.jsonl`. |
| `SCHEMA.md` | Inclusion criteria, firm record format, review record format. |
| `city_centres.json` | City-centre cache (Photon / OpenStreetMap) used by `scripts/check_coords.py`. |
| `address_geocodes.json` | Street-address geocode cache (US Census batch geocoder, Photon elsewhere) used by `scripts/check_addresses.py`. |

Rebuild after any change to `raw/`, `review/` or `overrides.json`:

```
python scripts/merge_firms.py --report
python scripts/check_coords.py      # flags offices more than 40 km from their city centre
python scripts/check_addresses.py   # flags street-level pins far from where their address geocodes (slow: 1 req/s)
```

The merge deduplicates by website (host plus first path segment, so `man.com/ahl` stays separate from `man.com`), then
by normalized name. A name match is accepted only when the websites don't conflict and the HQ countries agree, and short
acronym aliases are ignored. Each of these rules fixed a false merge (Rokos/Revolution, Simplex JP/US,
Ace Capital/Ace Trading). The dedup can't catch a firm recorded under two website variants, so those pairs are merged by
hand in `overrides.json` (`merge`).

## Coverage

| Category | Firms |
|---|---|
| `quant_hedge_fund` | 634 |
| `prop_trading` | 259 |
| `quant_asset_manager` | 148 |
| `cta` | 133 |
| `crypto_quant` | 103 |
| `multi_strategy` | 40 |

HQ countries: China 516, US 328, India 69, UK 59, Hong Kong 30, Netherlands 27, Singapore 25, Germany 24, Brazil 23,
Australia 23, Switzerland 22, Canada 20, others below 20.

Quality: 466 high / 738 medium / 110 low confidence. 79% of offices are address-level, the rest city-centre. Every firm
has exactly one HQ. Every office is within 40 km of its city's Nominatim centre. The three exceptions are correct:
Chinese offices in outlying counties that belong to their city (Shuiduiquan at Qiandao Lake, Hangzhou; Pulaide in
Tiantai, Taizhou; Yanbo on Chongming, Shanghai).

Rounds 3–4 verified low-confidence firms against regulators and LEI records: 168 were upgraded and 38 dropped. Round 11
checked 37 more. The 110 now at low are unresolved, not rejected: 88 are Chinese managers, and the rest include small
Cboe members known only from that filing and firms whose website went dark in round 12. A few
firms list two street addresses in one city (e.g. PEAK6 New York, confirmed on its site; CFM Paris, GTS New York and
A.R.T. Advisors are unconfirmed).

Chinese AMAC-derived firms were checked against an explicit standard: at least 40% quant-labelled products, quant in the
name, or a quant website. Their descriptions state the ratio, e.g. "8 of 23 funds carry quant labels".

### Caveats on `aum_usd_bn` (see each firm's `aum_note`)

The merge reads each note into `aum_basis` so the app can show what kind of figure it is: `regulatory` (SEC Form ADV,
gross; shown as "gross"), `band_floor` (AMAC size-band floor; shown as "≥") or `reported` (firm, press or other
regulator figure). Of 806 firms with AUM, 127 are regulatory, 221 band floors and 458 reported. The app's
"prominence" ranking scales regulatory AUM of leveraged categories (hedge funds, multi-strats, prop, crypto) by 0.3 as
a rough net estimate; the figure shown is never changed.

- **SEC Form ADV figures are regulatory AUM, which is gross.** For leveraged funds this is many times net AUM, so it was
  only filled where the field was empty. Heavily leveraged multi-strats were skipped.
- **AMAC figures are band midpoints at 7.2 RMB/USD.** The open-ended "100亿元以上" (RMB 10bn+) band is recorded at its
  floor (~$1.39bn), so the true figure is likely higher.
- **Prop and market-making firms** have `aum_usd_bn: null`, since AUM isn't meaningful for them.

Still missing:
- **website, 366:** 285 are Chinese managers. AMAC's website field is empty for them, their domains don't follow their
  names, and ICP-filing lookups and search engines blocked automated access. Round 11 found 17 by guessing domains and
  checking each site's legal name or ICP filing; round 12 cleared 13 sites that were dead, expired or placeholders.
- **AUM, 511:** 259 of these are prop/market makers, which have none by design.
- **employees, 426:** mostly prop shops and non-US managers. Headcount is mainly on LinkedIn.
- **founded, 122**

940 firms show only their HQ office. Job-board and careers-page checks suggest most of these really have one office.

About 100 founding years (round 5) are legal-entity creation dates from GLEIF, BrokerCheck or national registers. Each
review record's `reason` says which. Some may be later re-incorporations rather than the firm's start.

## Known gaps

The shared web-search quota ran out early in every round, so discovery leaned on registers and directories.

- **China:** prop/HFT shops not registered with AMAC. Overseas offices of the big managers (MAS search found only
  Ubiquant and Investmath in Singapore).
- **India:** hundreds of small NSE prop members with no web presence. GIFT City units (IFSCA blocks automated access).
  PMS AUM (the APMI page needs a login).
- **Chicago:** small futures-arcade and floor-heritage options shops (not broker-dealers; CME blocks scripted access).
- **Small US CTAs:** about 15 confirmed by IASG but without a city. Getting them needs NFA BASIC, which was blocked in
  this session.
- **Few or none found** (likely few exist): Japan (domestic), Korea, SE Asia ex-Singapore, Italy, Spain, Norway,
  Eastern Europe, Gulf ex-UAE, Spanish-speaking LatAm, Africa ex-South Africa.
- **Brazil AUM:** these are sums of CVM daily fund net assets per manager, excluding FIC feeders, so some double counting
  remains possible. Giant Steps looks low because some Giant-named funds sit under DAO Capital's CNPJ.
- **US exchange members:** Cboe's member list, filed with the SEC as Form 1 Exhibit M, gave 9 small prop firms with
  no website. Other exchanges file the same list (Nasdaq ISE/PHLX, NYSE Arca, BOX, MEMX), and none have been mined yet.
- **Satellite offices:** the 450 most prominent firms were checked against their office pages, Form ADV Schedule D and
  job boards (rounds 6, 11 and 12). Some large firms' secondary offices are still city-level (e.g. QRT and Squarepoint
  in the US, B2C2, GSR, BHFT).
- **Headcount:** no bulk source outside SEC filers and UK company accounts. About 430 firms, mostly prop shops and
  non-US managers, lack it.

## Round 6 (2026-11-28): verification

Round 6 checked locations rather than adding firms:

- **Office lists of the 200 most prominent firms.** Agents compared the top 60 US, top 70 Europe/RoW and top 70
  Asia-Pacific firms with each firm's own office page. For Chinese managers they also used the AMAC register.
- **Every street address geocoded.** US addresses went to the Census batch geocoder; elsewhere they went to Photon.
  Pins that sat on a different building from their address were moved, after a hand review of each one.
- **Every firm website fetched.** Moved sites were updated and dead ones cleared. The two duplicates this exposed were
  merged: AXQ Capital into Axiomquant, and Dolat Algotech into Dolat Capital.
- **A sweep of Massachusetts.** Every SEC- and state-registered adviser based in the state (1,274 of them) was
  screened, adding 8 firms.

Result:

- 142 pins moved more than 50 m: 37 by over a kilometre, the largest by 15 km.
- 22 offices added and 6 removed.
- 4 headquarters corrected: Record, Final, Xuanyuan and Jasper.
- 24 websites updated.
- 118 firms changed in all.

Still unverified:

- About 720 street addresses, mostly in mainland China, which no free geocoder can place at street level. Their HQ
  addresses match AMAC.
- Firms whose sites block automated reads: Citadel, Hudson River Trading, QRT, Keyrock and others.

## Rounds 7–12 (2026-11-30 to 2026-12-02)

Rounds 7–10 mostly built the tier list and careers data (see `tiers/README.md` and `careers/README.md`). Along the
way they flagged defunct firms (`review/w10-defunct.jsonl`), fixed pins (`w10-pins`), filled SEC figures (`w10-sec`)
and added offices (`w8-offices`, `w9-offices`).

Round 11 (2026-12-02):
- **Verification:** 37 shaky firms checked; 14 confirmed with sources, 2 dropped as defunct (Nyenburgh, NuWave).
- **Offices of the top 150 firms:** 4 added, 18 removed with evidence, 7 pins moved to street level.
- **Figures:** 28 missing headcounts, AUM figures and founding years, mostly headcount from UK company accounts.
- **Chinese websites:** 17 found (see above). One more was found through a page on a site whose robots.txt bars AI
  crawlers, so it was left out.
- **Sources:** `merge_firms.py` strips tradermath.org and teamblind.com from firm sources, since both bar AI crawlers;
  104 firms had cited TraderMath beside other sources.

Round 12 (2026-12-02):
- **Link check of every website and careers page (1,304 URLs).** 34 sites that only work on plain http, or without
  `www`, were switched to the working address after checking the page names the firm. 13 dead, expired or
  placeholder sites were cleared, and 3 of those firms were lowered to low confidence. Sites that only time out were
  left alone, since many Chinese sites time out from abroad.
- **Descriptions and tags:** 89 thin descriptions rewritten from the firms' own sites or regulators, and tags fixed
  on 104 firms. Two firms were dropped as out of scope because their own sites describe value and credit
  investing: Great Entropy and Shaolin Capital.
- **Offices of firms ranked 151–450:** 17 added and 6 pins or addresses improved. 10 of the additions are
  ExodusPoint offices from its Form ADV. Every city on a firm's job board that we lacked was resolved: 1 real
  office, 32 spelling variants and 40 remote or legal-entity labels.
- **2025–26 news:** AlphaQuest closed (dropped). Northpool is now majority-owned by Optiver, Jain Global is returning
  outside capital, and Citadel has set up a systematic equities unit in Irvine. Three firms were added: STG
  Securities (a 2026 market maker affiliated with Squarepoint), Agave Capital and Aethon Fund (both low confidence).
- Millennium's Bellevue address text was corrected from 156th Ave SE to NE, matching its pin; the SE in its Form ADV
  is a typo.

## Round 13 (2026-12-06)

Run alongside AI round 5 (`ai/README.md`):
- **Founders:** a new `founders` field for 115 of the 350 biggest firms, from their own sites (71) or Wikipedia
  infoboxes checked against our city and business (44). A firm is left out when only some of its co-founders could
  be confirmed (Brevan Howard, for example). Cards show them and search finds them ("simons" finds Renaissance).
- **Headcount:** 7 more, from Form ADV Item 5A in the SEC's IAPD feed, Companies House accounts and firms' own sites.
  Most remaining gaps are prop traders and non-US managers with no open register that gives headcount.
- **Websites:** 11 found for firms outside China that had none, each checked to name the firm and fit its city.
- **Exact pins:** 14 offices moved from the city centre to their street address, using Japan's GSI, Hong Kong's
  Address Lookup Service, postcodes.io, Canada's NRCan geolocator and the US Census.
- **Merge:** pin fixes now match spelling variants of a city (a fix for "Bengaluru" finds an office stored as
  "Bangalore").

## Round 14 (2026-12-07)

Run alongside AI round 6 (`ai/README.md`):
- **Founders:** 87 more firms (202 in all), from their own sites (about 62), Wikipedia in several languages (17:
  Virtu, IMC, GMO, CFM, Flow Traders and others) and articles (8, including Sina Finance and Jiemian for Yanfu,
  Jiaqi, Mengxi and Evolution). Unlike round 13, a list may end "and others" (15 firms) when the source calls
  someone a co-founder, or gives a founder count, without naming everyone. Pinyin for Chinese names and the two
  Korean romanisations are ours. Coverage is thin among Chinese funds, whose sites mostly don't answer or don't
  name founders.
- **Exact pins:** 10 more offices at their street address (B2C2 and Kbit in the US from EDGAR, FalconX, LO:TECH,
  Seven Points Capital and others).
- **Wording:** eight descriptions lost promotional adjectives ("pioneering", "leading"), and two India prop shops'
  descriptions no longer read as notes to us.

## Round 15 (2026-12-07)

Run alongside AI round 7 (`ai/README.md`):
- **Founders:** 78 more firms (280 in all), 76 from firms' own sites. A 416-site crawl that also tries plain http
  reached many Chinese fund sites that failed before (19 Chinese firms; the pinyin is ours). Eight lists end
  "and others".
- **Closed or out of scope (dropped):** HAP Trading (FINRA registration terminated 2026-02-16; haptrading.com now
  redirects to a food company), T G Securities (its site is a retail brokerage) and Derivative Sailing (Yanhang),
  whose own pages describe macro and fundamental stock-picking. HAP's place on one community tier list is now an
  unmatched name.
- **Renames:** Henning-Carey is now HC Technologies (from a 2024 copy of hctech.com; the live site didn't answer)
  and Validea is now SignalBridge Wealth, which still runs systematic factor models. The old names are aliases.
  Review records gained a `rename` key for this.
- **Other:** 腾胜投资 (Tengsheng) is Two Sigma's China arm, now an alias; CenturionFX's description was corrected (its
  FX programme has a 17-year record); QI Cap's headcount (160) is from its site.
- **Logos:** 196 icons from Google's favicon service were dropped (google.com's robots.txt disallows `/s2`); 124
  were refetched from firms' own sites or DuckDuckGo, and the rest show initials.

## Round 16 (2026-12-07)

Run alongside AI round 8 (`ai/README.md`), by its addresses agent (`ai/notes/round8-addresses.md`):
- **AJO Vista:** HQ moved to Philadelphia, the only address on its site (230 South Broad Street). Its Form ADV of
  2026-09-15 no longer gives Boston: it names "AJO Vista, an Emerald company", at Emerald's office in Leola, PA.
  Boston stays an office.
- **B2C2:** its Zielona Góra technology hub now carries its street address (Międzyrzecka 12), at city precision
  because Poland has no official geocoder we can use.
- **Office pages checked, nothing removed:** Brevan Howard's contact page no longer lists Chicago or Dubai, Verition's
  no longer lists Houston or Dallas, and Capula's no longer lists Miami Beach or Geneva. Squarepoint's locations page
  lists Santa Monica but not Los Angeles, Denver or Shanghai. None of the pages says an office closed, so the
  offices stay (Brevan Howard's Tel Aviv and Capula's Abu Dhabi are still in 2026 Form ADVs).
- **China:** Securities Times (2023) calls 博润银泰 a Beijing quant private-fund manager that began with bond
  strategies, and Sina Finance (2021-02-27) says 通怡's main business is investment-banking-style deals, so 通怡 is
  left out. Nothing was found for 展弘. None is added.

## Round 17 (2026-12-09)

Run alongside AI round 10 and aerospace round 6 (`ai/README.md`, `aero/README.md`):
- **Founders:** 31 more firms (311 in all).
  - **Firms' own sites (about 22):** from a 582-site re-crawl that also read sitemaps, text inside page scripts and
    JSON-LD `founder` entries.
  - **Chinese financial media (9):** JRJ, Sina, Tencent News, 100wjjw and Eastmoney. The pinyin is ours.
  - **English Wikipedia (8):** Brevan Howard, Jump Trading, HBK, Walleye, GTS, Numerai, Rebellion Research and
    Tradebot.
  - Six lists end "and others". Brevan Howard's names Alan Howard and Jean-Philippe Blochet; Wikipedia says he had
    four co-founders.
- **Founding years:** 25 more, 16 of them from GLEIF registration dates. Five of those accept a nearby or
  registered-office city where the legal name is exact and distinctive.
- **Left out:** 14 firms whose sources title one person "Founder" without saying whether there were others (Luoshu,
  Ruitian, Shenyi, Belvedere, Epoch, OLZ and others), as in rounds 14–15. Firms' own sites are now nearly exhausted
  for founders. About 960 firms still have none, mostly Chinese private funds and small prop firms whose sites name
  nobody.

## Round 18 (2026-12-14)

Careers only, run alongside semiconductor round 3, AI round 11, aerospace round 7 and quantum round 1:
- **Careers:** 130 lines from a crawl of the 859 target firms with a website and a job-board slug probe of 450 more.
  - **Counts for 20 firms that had a line:** SIG 279 (its own careers API), D. E. Shaw 96, G-Research 64, CFM 28,
    Wolverine 17, GTS 16, Renaissance 13, Geode 9. D. E. Shaw's, G-Research's and Renaissance's are distinct job
    links on their own pages, not an API total.
  - **110 firms get their first line:** 17 with a count, 93 with a link only, 9 with a students page.
  - **Left out:** slug-probe boards that belong to other companies or are empty (Dimensional, Seldon, Bridgeway,
    Optiver, Epoch Capital, Laurion), and counts for nine divisions whose only board is their parent's (BlackRock
    Systematic, Robeco QI, Schroders QEP, AlphaSimplex, Allspring and others). Kadoa's data was used only to find
    which board a firm uses.
- **Offices:** SIG's Hamilton (Bermuda) and Richmond (Virginia), 4 on-site postings each on its own board.
- **Still without counts:** Jump and Millennium bar AI crawlers, Citadel and Citadel Securities answer 403, and
  Balyasny, Two Sigma, DRW, Optiver and PEAK6 build their boards with scripts. `careers/rejected-round7.tsv` lists
  the 1,177 firms checked without a result and why.

## Round 19 (2026-12-15)

Run alongside tech round 3, AI round 12, semiconductor round 5, aerospace round 9 and quantum round 3:
- **Careers** (`careers/notes-round9.md`): open-role counts for Dymon Asia 22, InCommodities 11, Aspect 8, Final 6,
  Record 6 and LO:TECH 4, from HiBob, Comeet, Homerun and Greenhouse boards linked from their careers pages.
- **Offices** (`review/w19-offices.jsonl`, notes `careers/notes-round19-offices.md`): the 250 biggest HQ-only firms'
  sites were read (188 had a website); 22 offices for 11 firms. QI Cap (Mumbai, Bengaluru, GIFT City, Singapore,
  Dubai), One River (Santa Barbara, Zurich), Diametric New York, and Chinese managers' second offices (Yanfu Beijing,
  Zhicheng Zhuoyuan Kunming and Shanghai, Uranus Research's Shanghai HQ office, Parigain and Hanrong Shenzhen,
  Berkeley Brothers Changsha and others). QCP Capital's six cities were dropped: its page names a team spread across
  them, not offices. 48 sites gave no robots.txt answer and were not read (`careers/rejected-round19-offices.tsv`).

## Round 20 (2026-12-16)

Run alongside tech round 4, AI round 13, semiconductor round 6, aerospace round 10 and quantum round 4:
- **Headcount** (`review/w20-figures.jsonl`, notes `careers/notes-round20-figures.md`): all 416 firms with no headcount
  were checked on their own sites, Wikipedia and Companies House. Four state one, each an "N+" figure recorded as N:
  Rock Bund Capital 100, CMT Digital 100, Peanut.Trade 70 and Constancia 40. RPM gets its founding year (1993). Most
  firms publish none, and Wintermute's and Fourier's UK accounts are scanned images
  (`careers/rejected-round20-figures.tsv`).

## Round 21 (2026-12-17)

Run alongside tech round 5, AI round 14, semiconductor round 7, aerospace round 11 and quantum round 5:
- **Offices** (`review/w21-offices.jsonl`, notes `careers/notes-round21-offices.md`): the 329 HQ-only firms beyond the
  250 biggest were read; only Nino Options names a second office (Paris). Most small firms name only their HQ.
- **Pins** (`review/w21-pins-intl.jsonl`): one office moved to its street address through an official geocoder.

## Open questions

- **CenturionFX's founding year** (2007) is the incorporation of CENTURIONFX LTD, which is now in liquidation; the
  firm trades through CenturionFX Group Ltd, incorporated in 2024.
- **Possibly defunct:** Duality Group (TLS mismatch; last good archive capture 2025-11-17) and the firms whose sites
  were cleared in round 12. Dexterity Capital's company was dissolved and all of Xantium's UK entities were
  incorporated in 2026, but round 15 found no closure report for them, OSTC or Duality, so they stay (OSTC's and
  Dexterity's sites bar ClaudeBot). CenturionFX, once reported in liquidation, still runs its programmes per its
  site (round 15).
- **OSTC:** in 2024 its trading business was reported as merging into Futures First (Hertshten Group); its UK company
  isn't dissolved, but ostc.com fails TLS.
- **Possibly out of scope:** Deeter Analytics' job postings call it a private family office. (Derivative Sailing and
  T G Securities were dropped in round 15.)
- **From round 13:** QI Cap Investments' site describes asset management rather than prop trading; ExoAlpha
  (now Tellurian ExoAlpha) gives a London address; CMT Digital and Capital Markets Trading point to the same adviser.
  Science Wave Capital's site (swc.ai) carries an injected spam link in its footer, so it isn't linked.
- **From round 14:** CFM's founder is set to Jean-Pierre Aguilar only; Jean-Philippe Bouchaud founded Science &
  Finance, which merged into CFM in 2000. Lang & Schwarz's founders are its "founding board" (Thomas Lang and Jörg
  Schwarz). QCP Capital and Portofino each name a single "Founder" without saying whether there were others, so
  neither is set. QuantPi's site appears to be qpalpha.com (not yet set).
- **O'Shaughnessy:** osam.com and Franklin Templeton's OSAM page redirect to Franklin Templeton's Custom Portfolio
  Group, but the 2026-12-04 Form ADV still gives O'Shaughnessy Asset Management as the primary business name, so the
  record stays.
- **China (rounds 15–16):** 展弘 and 博润银泰 are described as part discretionary, part quant; only press calls 博润银泰
  quant. Neither is added yet. 通怡 is left out (see round 16).
- **Offices (round 16):** Brevan Howard (Chicago, Dubai), Verition (Houston, Dallas), Capula (Miami Beach, Geneva) and
  Squarepoint (Los Angeles, Denver, Shanghai) offices that are no longer on the firms' own pages. They stay until a
  page or filing shows they closed. AJO Vista now belongs to Emerald (its Form ADV's main office is Emerald's, in
  Leola, PA).
- **Plutus Research:** its site carries hidden casino spam links, a sign it was compromised, but the firm's own content
  is intact, so it is still linked.
