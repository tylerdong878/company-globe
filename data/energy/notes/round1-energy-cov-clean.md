# Energy round 1 (clean energy slice), wave 67: notes

Output: `raw.jsonl` (30 records), `rejected.tsv` (held, refused and below-bar candidates), this file.
Checker: `python ../check_raw_energy.py raw.jsonl`. One notability hint is left, on Redwood Materials (see below).
No `prior-notes-*`, `prior-tools/` or `rejected_before.tsv` were in the folder, so this round started fresh.

## Method and sources

- **HQ:** GLEIF Level 1 records (`api.gleif.org/api/v1/lei-records/<LEI>`), used only when the entity's registration
  status is ISSUED and it is the firm's own parent entity, not a subsidiary. A firm's own page was used where it states
  the HQ: Nordex (company page: HQ Hamburg), Trina Solar (about page: Changzhou global HQ, Shanghai international HQ),
  GE Vernova (about page: global HQ Cambridge, MA; its GLEIF record is LAPSED, so no street address is given), First
  Solar (contact page: "World Wide Headquarters ... 4300 E Camelback Road, Suite 220, Phoenix"), Bloom Energy (about
  page: HQ 4353 North First Street, San Jose), Helion (about page: HQ moved from Redmond to Everett, WA), Legrand
  (homepage contact block, matching GLEIF).
- **Market caps (bar 1):** companiesmarketcap.com `/<slug>/marketcap/` yearly tables (end-2024, end-2025, end-2026
  values), read 2026-12-31/2027-01-01 UTC. Every listed firm written has a value of USD 5bn or more at end-2025 or
  end-2026. End-2025 values: GE Vernova 180.6bn, Schneider 155.7bn, ABB 136.1bn, Siemens Energy/Omterra 121.2bn, Sungrow
  53.6bn, Cameco 40.5bn, Legrand 39.2bn, Prysmian 29.0bn, First Solar 28.9bn, Vestas 26.7bn, Hubbell 23.7bn, Bloom 21.3bn
  (62.8bn end-2026), HD Hyundai Electric 19.1bn, Brookfield Renewable 18.6bn, Adani Green 18.7bn, Sieyuan 18.0bn,
  Kazatomprom 16.6bn, Hyosung Heavy Industries 11.5bn, BHEL 10.9bn, Waaree 9.75bn, NTPC Green 8.7bn, Acciona Energía
  8.4bn, Nordex 8.1bn (10.3bn end-2026), Ormat 6.9bn, NKT 6.6bn, Nexans 6.4bn, Uranium Energy 5.9bn, Trina 5.7bn.
- **Coordinates:** US street addresses through the Census geocoder (Bloom, Hubbell, First Solar, Ormat:
  street-and-number matches). Everything else is a city-centre pin from `../known_pins.tsv` (Carson City from its
  English Wikipedia page, one request).
- **Headcounts:** left null everywhere. Only floors or undated key figures were found: Nordex "more than 10,900",
  Schneider "160,000" (undated about page), Omterra "more than 100,000", Trina "nearly 25,000", Legrand "more than
  39,600", Kazatomprom "21554" (undated homepage counter), Urenco "2,700+", BHEL "~28,000".
- Founders and founding years only where the firm's own page states them (Trina: 1997, Gao Jifan; Nordex 1985;
  Redwood 2017; Helion's four founders). Products only where a page names them (First Solar: Series 7).

## Borderline calls for a human

- **Siemens Energy is now "Omterra".** siemens-energy.com and siemensgamesa.com redirect to omterra.com, whose company
  page says "Siemens Energy and Siemens Gamesa are now Omterra. One company, one new brand." GLEIF still lists the
  legal entity as Siemens Energy AG (ISSUED, Otto-Hahn-Ring 6, Munich). Written as **Omterra** with aliases Siemens
  Energy, Siemens Energy AG and Siemens Gamesa; ticker ENR from companiesmarketcap. Siemens Gamesa gets no record of
  its own (the brand is merged).
- **Redwood Materials:** its own news page gives a $425M Series E (final close January 2026) and an "over $1 billion"
  Series D (2023). That meets bar 3 (USD 300m+ raised with a round since 2023), but no source states a company-wide
  total or valuation, so `funding_usd_bn` is null and the checker's notability hint stays. Its Carson City HQ is at
  2801 Lockheed Way (GLEIF), which is also its recycling campus, so the HQ is a city-centre pin with no address; the
  San Francisco office is its R&D centre (own news page: "Redwood expands into San Francisco with new R&D Center").
- **Helion:** valuation "$15.5 Billion" is taken from a press headline (The Information, 4 June 2026) listed on Helion's
  own newsroom; the $465M Series G (May 2026) and $425M Series F (Jan 2025) are Helion's own announcements there.
  Confidence medium. The Information's own site was not contacted.
- **Brookfield Renewable:** HQ set to Hamilton, Bermuda from the ISSUED GLEIF record of Brookfield Renewable Partners
  L.P. (73 Front Street). Its operations are run largely from Toronto by Brookfield; a human may prefer Toronto if a
  page states it. Parent left null (Brookfield Asset Management is in the finance dataset).
- **Categories:** Bloom Energy as `grid_storage` (fuel-cell power equipment; could be `climate_tech`). Sungrow and Trina
  as `renewables`, following the schema's examples. Hubbell, Legrand, BHEL, Hyosung Heavy Industries as `grid_storage`
  (electrical and power equipment); Legrand is building-focused electrical infrastructure and may be judged out of
  scope. Hyosung Heavy Industries also has a construction arm; its heavy-industries (power equipment) line was taken as
  the largest without reading the segment table.
- **HQs at possible plant campuses:** Trina (Trina PV Industrial Park, Changzhou) and Sungrow (1699 Xiyou Road, Hefei)
  are given city-centre pins with no street address in case the HQ sits inside a factory park. Cameco's Saskatoon HQ
  (2121 11th Street West) is its corporate office, not a mine or mill.
- **NTPC Green Energy** has its HQ at NTPC Bhawan (GLEIF, ISSUED); it is a listed subsidiary of NTPC, so `parent` is
  NTPC. City pin.
- **Acciona Energía** parent set to Acciona (listed subsidiary). Kazatomprom is majority state-owned (Samruk-Kazyna) but
  listed (its investor page: LSE and Astana International Exchange IPO in 2018).
- **Uranium Energy Corp:** HQ Vancouver from GLEIF (ISSUED); the firm also runs US operations from Texas.
- **NexGen Energy** held (pre-production); **Doosan Enerbility** held (Bobcat may be the largest revenue line);
  **TAE Technologies** held (a November 2026 release is datelined "HOUSTON and FOOTHILL RANCH"; its merger status needs
  checking).

## Refused or barred in this wave (in `refused_hosts.txt` or robots)

- HTTP 403: framatome.com, eaton.com, orsted.com, rolls-royce-smr.com, chint.com, weg.net. HTTP 406: jasolar.com.
  HTTP 202: formenergy.com. HTTP 429: nextracker.com.
- robots.txt bars us: westinghousenuclear.com, cfs.energy (Commonwealth Fusion Systems), fervoenergy.com (/about/).
- No answer (stayed away): goldwind.com, suzlon.com, ctgne.com; no robots.txt answer: naritech.cn, xd.com.cn,
  clypg.com.cn.

## Not reached

- Offices beyond the HQ for the big groups (Schneider, ABB, GE Vernova, Omterra, Vestas, Prysmian, Nexans, NKT, Cameco):
  only Trina and Redwood got extra offices. Next round should read their locations pages and add regional HQs and R&D
  centres (skip plants).
- Candidates with an ISSUED GLEIF HQ but no market-cap source yet: LS Electric (Anyang), Mingyang Smart Energy
  (Zhongshan). No data found: Tongwei (GLEIF LAPSED; end-2025 cap 13.2bn), EDP Renováveis (edpr.com redirects to edp.com;
  check whether it is still its own brand), Canadian Solar, Jiangxi Jinko, Deye, Generac, nVent, Vertiv, Quanta
  Services (EPC scope question), Fuji Electric, Itron.
- Private firms needing funding totals or dated headcounts: Urenco (annual report headcount), Orano (no GLEIF hit;
  annual report), TerraPower, X-energy, Kairos Power, Oklo HQ, Tokamak Energy (GLEIF LAPSED), Pacific Fusion, General
  Fusion, Climeworks (GLEIF HQ Opfikon; funding total not found), Electric Hydrogen, Stegra, Watershed (own about page:
  Series C Feb 2024, offices San Francisco, London, New York, Sydney), Boston Metal, Sublime Systems, LanzaTech, Enercon,
  Envision.
- Renewables developers that may overlap with the power agent: China Longyuan, China Three Gorges Renewables (site gave
  no answer), Masdar, ACWA Power, Statkraft.
- Web searches: none used.

## Stop

Stopped early at the coordinator's new 04:10 UTC deadline. CG Power and Industrial Solutions, Generac, Itron and nVent were queued but not fetched (add them to "Not reached").
