# finance_cov_am (wave 63): asset and wealth managers

## Method and sources
- Firms' own about / locations / contact pages fetched with tools/t.py (scripts/crawl.py follows same-site links with
  about/office/location keywords; scripts/g.py and g2.py grep the saved text). Reliable where pages are server-rendered.
- Founded year and founders mostly from the English Wikipedia infobox (fetched 3+ s apart, no 429s).
- HQ: the firm's own page where it says "headquarters"/"head office"; otherwise the GLEIF LEI record's
  headquartersAddress (api.gleif.org, allowed register). GLEIF name searches are fuzzy: several hits were other
  entities (Toronto/Saint-Pierre noise), ignored.
- US HQ street pins only where the Census geocoder matched the street and number (Invesco, AllianceBernstein, Capital
  Group, Wellington, MFS). 50 Hudson Yards (BlackRock) and 1307 Point Street (T. Rowe) did not match: city pins.
- City pins from ../known_pins.tsv; missing cities from the city's English Wikipedia page (Henley-on-Thames, Strassen).
- Currency conversion: ECB euro reference rates (eurofxref-hist.zip from ecb.europa.eu) on the figure's date;
  GBP, CHF and CAD crossed through EUR.
- Market caps (listing bar, where no AUM was usable): companiesmarketcap.com, "As of December 2026".

## Borderline calls for a human
- Capital Group ("$3.6T+ AUM", data as of 30 Jun 2026) and Wellington ("USD 1.3 T+ client assets", all figures as of
  30 Jun 2026): dated floors. I stored 3600 / 1300 with "More than" in aum_note; the bar (100bn) is plainly met, but a
  floor is not an exact figure. Drop to null if floors must never be stored.
- Pictet: the only stated figure is "assets under management or custody" (USD 1,008bn, 30 Sep 2026); used with that
  wording in aum_note. Robeco: "total client assets (AuM and AuA)" EUR 418bn. Aberdeen: AUMA GBP 578.9bn (includes
  administration). IGM: "assets under management and advisement". All flagged in aum_note.
- Schroders: its own home page says it now has "parent company TIAA" (Nuveen/TIAA bought it in 2026); written with
  parent TIAA, no listing note. Nuveen itself was not written (nuveen.com blocked us).
- DWS: its site says "DWS is now Deutsche Asset Management" (Oct 2026). Written as "DWS Group" with Deutsche Asset
  Management as alias: rename at merge if the new brand should lead. AUM not taken (site is JS-rendered); bar = listing
  (companiesmarketcap USD 14.58bn, Dec 2026).
- Natixis Investment Managers: AUM is for affiliated entities (as the page says). HQ Paris from GLEIF; the own-page
  HQ wording is weak ("Natixis Paris headquarter").
- AllianceBernstein: "Over 4,454 employees" (31 Mar 2026) is a floor wording, so employees null. Parent Equitable from
  the Wikipedia infobox (69%).
- Aberdeen HQ Edinburgh: GLEIF HQ address = registered office 1 George Street; no own page says "headquarters".
- Edmond de Rothschild: 2,800 employees at 31/12/2025 (key figures); "CHF 198bn in assets" is not called AUM, so AUM
  null. HQ Geneva (history page and GLEIF HQ of the Swiss bank).
- Ameriprise: largest segment taken as Advice & Wealth Management (wealth manager); insurance/annuities are smaller.
  Columbia Threadneedle stays inside it. Founders left empty (Wikipedia names two; not confirmed elsewhere).
- Edward Jones: its JSON-LD says numberOfEmployees 49000 but undated, so not written (no dated figure reached).
  Category would be asset_manager (wealth management for individual investors).
- Loomis Sayles: HQ address "One Financial Center" left out of `address` only because the checker's branch filter
  matches "financial center" (false positive); Census did not match it either. City pin Boston.
- Fidelity Investments: managed assets USD 7.9tn (Q3 2026 business update); "over 80,000 associates" is a floor, so
  employees null. Vanguard: "over AUD 19.30 trillion" (30 Jun 2026, Vanguard Investments Australia annual report) is a
  dated floor, stored as converted USD 13,292bn with "More than" (same caveat as Capital Group). Vanguard HQ uses the
  GLEIF legal address (100 Vanguard Blvd, Malvern); GLEIF's HQ field is a Valley Forge PO box.

## Refusals and blocks this wave (added to refused_hosts.txt by t.py unless noted)
pimco.com (403), juliusbaer.com (403), fidelityinternational.com (403), efginternational.com (403), hdfcfund.com (403),
nb.com (429), fisherinvestments.com (429), americancentury.com (block page), nuveen.com (block page on HTTP 200,
added by hand), artisanpartners.com (robots.txt disallows). eurizoncapital.com redirect loop (not retried).
JS-rendered sites with no usable text: franklintempleton.com, group.deutsche-am.com, federatedhermes.com,
edwardjones.com, dodgeandcox.com, ninetyone.com, corporate.vanguard.com.

## Web searches used: 2 of 4
Fidelity business-update URL; Vanguard figures (only used to find the Vanguard Investments Australia report URL).

## Not reached (leads for the next round)
- Janus Henderson (AUM about USD 500bn rounded, 30 Sep 2026, own who-we-are page; now private, owner Trian): no page
  or register naming the group HQ (London per Wikipedia; GLEIF hit was its pension-trustee company at 201 Bishopsgate).
- Federated Hermes (Pittsburgh, GLEIF HQ 1001 Liberty Ave): site JS-rendered, no dated AUM reached.
- Edward Jones (St. Louis, GLEIF HQ 12555 Manchester Rd; founder Edward D. Jones Sr., 1922): needs a dated figure.
- Lombard Odier (Geneva; CHF 349bn total client assets at 31 Dec 2025, not AUM): needs AUM or dated headcount
  (annual report on lombardodier.com financial-reports page).
- UBP (Geneva HQ stated; AUM CHF 193.5bn and 2,667 staff on home page but undated).
- Mirae Asset Global Investments (USD 439bn AUM as of H1 2026, Seoul office address; no HQ wording found).
- E Fund Management (Guangzhou per GLEIF; "USD 652bn total AuM" undated). China AMC not parsed.
- Lord Abbett (HQ Jersey City stated; AUM not found). Asset Management One (Tokyo head office stated; AUM not found).
- Vontobel (HQ Zurich stated; AUM not found; "2200+ employees" floor). Nippon Life India AM (QAAUM below 100bn USD;
  market cap source not found). ICICI Prudential AMC, Nomura AM, Amova AM, Daiwa AM, Sumitomo Mitsui Trust AM.
- Crawl 6 started but stopped at wrap-up (not parsed): Insight Investment, Aegon AM, Columbia Threadneedle, PGIM,
  Generali Investments, St. James's Place, Rathbones, Azimut, Principal AM.
- Office lists are short for T. Rowe Price, Capital Group, Aberdeen, DWS, Franklin, Amundi, Candriam, IGM, Edmond de
  Rothschild, Russell, Vanguard, Fidelity (HQ plus only what pages showed): a later round can fill them.
- M&G plc: not checked (likely insurer-led by segment; check its segment table). Out of slice and left: Charles
  Schwab, LPL, Raymond James (brokers, finance_cov_ib); Northern Trust, State Street (banks); bank AM divisions.
