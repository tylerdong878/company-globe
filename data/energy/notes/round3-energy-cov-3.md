# energy_cov_3, wave 69 (1 January 2027)

62 firms, 123 offices in raw.jsonl (written by scripts/write.py; rerunning it overwrites the file).

## Sources
- HQ: each firm's own contact/about page or annual report, or an ISSUED GLEIF record of the firm itself. Sources are in each record.
- Market caps: companiesmarketcap.com year-end tables, read 2027-01-01 (end 2025 / end 2026, USD bn):
  Reliance 234.89/178.93; WEC 34.31/38.77; DTE 26.80/28.68; TechnipFMC 18.35/24.27; ADNOC Drilling 23.61/26.00; Neste 17.08/18.04;
  EDP 19.07/21.94; SDIC Power 15.33/18.78; Gulf 20.34/26.12; Romgaz 8.91/16.16; Whitecap 10.34/13.69; AltaGas 9.59/12.77; Tupras 8.31/12.88;
  Sunoco 9.97/12.61; AES 10.01/10.73; LONGi 20.57/11.25; BKW 11.26/7.06; NHPC 8.76/8.26; A2A 8.43/7.35; Enel Americas 10.13/8.21;
  YTL Power 7.27/7.25; PBF 3.02/7.39; Forgent none/7.21; National Fuel Gas 7.33/6.75; SM 2.12/7.02; Solaris 3.20/7.09; Chord 5.15/6.72;
  Technip Energies 6.68/6.68; Noble 4.48/6.68; TXNM 6.41/6.53; Motor Oil 4.00/5.96; Tamarack 2.90/5.96; EVN 5.63/5.37; ONE Gas 4.65/5.38;
  NJR 4.63/5.29; Ithaca 3.58/5.15; Origin 13.10/13.99.
- Headcounts: Neste 5,214 (average 2025); JERA 6,271 (31 Mar 2026); EDF 197,363 (2025); Orano 21,222 (31 Dec 2025); Urenco 2,620 (average 2025);
  A2A 14,959 (2025); Vattenfall 20,869 (2025 report highlights); Hydro-Québec 23,915 (31 Dec 2025, 21,146 permanent + 2,769 temporary);
  EWE 11,159 (average 2025); ESB 9,968 (average 2025); Energy Queensland 9,491 (end June 2026); Enexis 6,602 (end 2025, own staff only);
  Cadent 5,923 (average, year to 31 Mar 2026); Amprion 3,400 (31 Dec 2025, own page); Statnett 2,372 (end 2025).
- Web searches: 3 of 3 used.

## Checker hints, kept on purpose
- TerraPower: $650m June 2025 plus at least $750m August 2022 (own posts). Stegra: over EUR 1.8bn equity by Sept 2023, EUR 1.4bn June 2026 (own posts).
- Alliander (8,608 permanent FTE, end 2025) and Manitoba Hydro (5,653 FTE, year to March 2026): a dated FTE of 2,000+ meets the staff bar, so employees is null (BRIEF, Biotest rule).
- Zenobe: over GBP 850m equity by Sept 2023 (own post); no USD total stated.
- Antora: $550m round (July 2026). The figure is a Bloomberg headline listed on Antora's own home page; the article was not opened. Medium confidence.

## Borderline calls
- Categories: AltaGas utility_power (FY2025 normalized EBITDA: Utilities C$1,086m, Midstream C$818m; revenue split not read, and midstream was larger in Q3 2026).
  Reliance oil_gas (FY2025-26 O2C Rs 662,401 crore against Retail 371,085). Segment tables NOT read for National Fuel Gas (oil_gas), Solaris (grid_storage),
  Neste (oil_gas), Gulf, YTL Power, BKW and EWE (utility_power).
- Technip Energies is in as an energy contractor, like Saipem. Sunoco LP: general partner controlled by Energy Transfer, parent left null.
- TechnipFMC HQ Houston from its "Operational headquarters" wording; registered office and GLEIF are Newcastle.
- A2A HQ Brescia from GLEIF; its own page says management offices are in Milan, added as an office. Brescia address null (the site may adjoin a plant).
- NHPC: "Corporate Office" taken as HQ. Origin: home page gave us a 404, HQ from GLEIF.
- LONGi and Forgent: HQ city pin without address (possible factory campus). Aalo: HQ shares its building with manufacturing, so city pin without address.
- Hydro-Québec: head office building closed for renovation until 2029, so city pin without address.
- AES: $15-a-share take-private pending, still listed when read. JERA: 50/50 venture, parent null. Enel Americas: parent Enel.
- Intersect: acquired by Google in March 2026, kept as a unit with its own brand and site (parent Google). Drop it if Google units should stay inside Google.
- DTE "more than 13,877" staff is a floor, so null. TerraPower founding year null.
- Funding: Climeworks 1.0 is "over USD 1 billion"; Aalo 0.3 is "$300M+"; Base Power $2.5bn "raised to date" and Proxima $740m ("private and public") may include debt or grants.
- Octopus: valued at $9bn May 2024, no total raised.
- EDF, Orano, Urenco and Vattenfall: no nuclear or plant sites pinned. Technip Energies' Barcelona office is in Cornella.
- Cadent: HQ is in Ansty Park, postal town Coventry (Rugby district). Zenobe: Sint-Niklaas and Breda are listed as local offices, in business parks. Sint-Niklaas was not checked further.
- Statnett: Alta and Sunndalsora offices left out (no pin read).
- Descriptions: EVN's Bulgaria/North Macedonia, Chord's North Dakota/Montana, SM Energy's states and Tamarack's Alberta are general knowledge; pages confirmed only the
  basins (Williston; Permian, South Texas, Uinta, DJ; Clearwater). Cadent's and Amprion's regions, and "mostly hydropower" for Manitoba Hydro and Hydro-Québec, are also general knowledge.
  Exchange names behind some tickers were not checked on exchange pages.
- New domain refusals are in refused_hosts.txt (33 lines); reasons per firm in rejected.tsv.

## Worth another look
- Valar Atomics (needs an HQ statement), Radiant (needs a funding total), EnerVenue (HQ), Sunfire (equity total), Statkraft, Axpo, Eskom, BC Hydro, Hafslund (dated staff figure).
- State-owned and unlisted utilities with an annual report gave the best yield; this round only sampled them.

## Not reached
- Pages opened but not followed up: Pertamina, PGE, Stadtwerke Munchen, Ausgrid, Stedin, Newcleo, Enpal, Infinium, Terrestrial Energy, General Matter, The Nuclear Company, 1KOMMA5, Zap Energy, Twelve, Ohmium, Span, Sonnen.
- Not tried: Swissgrid, KenGen, EGAT, Vietnam Electricity, PLN, Taiwan Power, Enedis, RTE, 50Hertz, TransnetBW, SP Energy Networks, Northern Powergrid, SGN, Western Power, Transgrid, New York Power Authority, Santee Cooper, Calpine, NB Power, State Grid, China Southern Power Grid.
- Extra offices for most utilities and producers (HQ only unless the firm's own contact page listed them).
