# finance_cov_banks_amer (wave 63): notes

## Output
- raw.jsonl: 36 universal/commercial banks headquartered in the Americas (checker: 0 issues). rejected.tsv: 28 lines.
- Market caps (bar 1) from companiesmarketcap.com, dated 2026-12-31 (ranking page) or "December 2026" (per-firm pages).
- HQ sources: the firm's own page calling it a headquarters / principal executive office / corporate office, or the
  GLEIF LEI record's headquarters address (allowed register). LAPSED or RETIRED LEI records and c/o addresses got city
  precision only (Cullen/Frost, Webster, United Bankshares, Intercorp; Inbursa uses its bank's LEI, city pin).
- Street pins: US Census geocoder and NRCan geolocator (now www.geolocator.api.geo.ca) with street-and-number checks.
  Bad matches caught and reverted to city pins: RBC 200 Bay St (matched a Calgary street), Zions 1 S Main St (matched ZIP 84107).
- founded: firm pages where stated (JPM 1799 predecessor per its history page, Wells Fargo 1852, NBC 1859, CIBC 1867,
  Northern Trust 1889, M&T 1856, First Horizon 1864, UMB 1913, RBC 1864); otherwise Wikipedia infobox (cited in sources).
- employees left null throughout: pages gave only floors or undated "about/approximately" lines (BofA 213,000+, TD 100,000+,
  RBC 97,000+, Northern Trust 23,000+, USB ~70,000). CIBC quick-facts says "Employees: 51,000" near an "as of Oct 31, 2026"
  footnote that seems to cover only the investor figures: left null (human may accept).

## Borderline calls for a human
- Wells Fargo HQ: its mailing-address page lists "Corporate Offices: 333 Market Street, San Francisco" (not the word
  headquarters); confidence medium.
- RBC: corporate HQ Toronto (200 Bay St), legal head office Montreal (1 Place Ville Marie) per its 2026-07-08 registration
  document; Toronto used as HQ, Montreal added as an office.
- Wintrust: own page says "based in Rosemont"; HQ address from GLEIF.
- Capital One kept as a bank (credit cards are its largest line; it is a bank holding company).
- Candidates outside the slice or needing a scope call: American Express, Synchrony (cards/consumer finance: tech or here?),
  Desjardins (cooperative, unlisted, large staff: excluded as credit-union federation), Caixa Econômica Federal (state-owned,
  unlisted), BTG Pactual / XP (finance_cov_ib), Santander Brasil/Chile/México and BBVA México/Argentina (subsidiaries under parent brands).

## Refusals / blocks this wave
- HTTP 403: bny.com, itau.com.br, huntington.com, citizensbank.com. Bot check: regions.com.
- No robots answer (stay away): pnc.com, bmo.com, key.com, bancochile.cl. Robots deny: grupocibest.com, ally.com.

## Not reached
- Offices beyond HQ for most big banks (BofA, Wells Fargo, U.S. Bancorp, Truist, TD, Scotiabank, CIBC, NBC have HQ only).
- Banorte (held), Banco do Brasil (no HQ page), Old National, Valley National, Prosperity, Commerce Bancshares, SouthState,
  Pinnacle/Synovus, Comerica and Cadence (check whether absorbed), Central Bancompany, Banco General (Panama), Davivienda,
  Grupo Aval, Banco de Bogotá, Interbank parent done (IFS) but BBVA Peru not checked, Inter&Co (scope check vs tech).
- Dated employee counts for all records.
