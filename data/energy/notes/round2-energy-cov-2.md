# wv68 energy_cov_2: notes (energy round 2, leads not reached in round 1)

Outputs: `raw.jsonl` (16 records), `rejected.tsv` (21 lines: refused, below bar, held), this file.
Checker: `python ../check_raw_energy.py raw.jsonl` gives 0 issues. No web searches used. No review.jsonl written.

## Method and sources
- Scripts in `scripts/` (p1-p8 probes, w1-w4 writers); every request went through `tools/t.py` get().
  Probe extracts (short snippets, no raw pages) are in `dl/p*.jsonl`.
- HQ: ISSUED GLEIF records of the listed company itself (api.gleif.org lei-records, by LEI from round 1 notes or by
  exact legal name / fulltext), or the firm's own page where it names the HQ (ACWA Power contact page: "From our
  headquarters in Riyadh, Saudi Arabia"; JSW Energy contact page "Contact Head Office", matching its ISSUED GLEIF HQ).
  Reliable.
- Market caps (bar 1): companiesmarketcap.com `/<slug>/marketcap/` yearly table, read 2026-12-31 / 2027-01-01 UTC.
  End-2025 / 2026 values: Bharat Petroleum $17.67B / $13.62B; ONGC $32.85B / $29.31B; Kyushu Electric $5.07B / $6.20B;
  PGE $5.41B / $9.00B; ACWA Power $37.97B / $34.32B; JSW Energy $9.32B / $9.37B; CG Power $11.50B / $13.18B;
  Inpex $23.57B / $23.53B; ENEOS $18.93B / $19.70B; Idemitsu $9.16B / $8.47B; SK Innovation $13.85B / $6.55B;
  PTTEP $14.26B / $16.57B; Axia Energia $20.87B / $21.51B; LS Electric $9.50B / $17.34B; CEMIG $6.55B / $5.43B; Adani Total Gas $6.97B / $5.80B.
- Tickers in funding_note come from the companiesmarketcap page titles (BPCL.NS, ONGC.NS, 9508.T, PGE.WA, 2082.SR,
  JSWENERGY.NS, CGPOWER.NS, 1605.T, 5020.T, 5019.T, PTTEP.BK, 010120.KS). SK Innovation's page shows 096775.KS (a
  preferred line), so its note says only "Listed on Korea Exchange"; Axia's says "Listed on B3 (São Paulo)" (no ticker read).
- Pins: every HQ is a city-centre pin from `../known_pins.tsv` with the GLEIF street address kept in `address` (no
  street match: Japan GSI matched Inpex only to the block (Akasaka 5-3, no building number) and gave no answer for the
  ENEOS, Idemitsu and Kyushu addresses; the Japanese addresses are kept as GLEIF gives them, in Japanese). ACWA Power has address null
  (its page names only the city).
- Websites: each checked by one homepage request (kyuden.co.jp, ls-electric.com answered 200; gkpge.pl, pttep.com,
  bharatpetroleum.in redirect within their own domain; eletrobras.com redirects to axia.com.br).
- Employees, founded and founders are null / empty in every record: no dated exact headcount was read (only floors:
  Halliburton "40K+", Baker Hughes "more than 68,000", nVent "more than 12,000"), and no founding page was opened.

## Borderline calls for a human
- SK Innovation: written as `oil_gas` (refining) on the usual view that its petroleum business is its largest revenue
  line; the segment table was not read. Its battery unit SK On belongs to the automotive dataset and gets no record here.
- ENEOS Holdings and Idemitsu Kosan: `oil_gas` (refining and fuel marketing); segment tables not read.
- CG Power and Industrial Solutions: `grid_storage`. It reports Industrial Systems (motors, railway traction) and Power
  Systems (transformers, switchgear) segments; which is larger was not read. If motors lead, a human may judge it out
  of scope. It is already the parent of two semi-dataset firms (Axiro, CG Semi); it has no record in another dataset.
- ACWA Power: `utility_power` (independent power and desalinated-water producer); it could be argued as `renewables`.
- Axia Energia: written under its new name with Eletrobras as an alias (GLEIF legal name AXIA ENERGIA S.A.; eletrobras.com
  redirects to axia.com.br). GLEIF's HQ (Rua da Quitanda 196) differs from its legal address (Av. Graça Aranha 26); HQ used.
- PGE: GLEIF HQ is Warsaw (Mysia 2); its legal seat is Lublin. HQ used.
- CEMIG: HQ from the ISSUED GLEIF record of Companhia Energetica de Minas Gerais-CEMIG itself (Av. Barbacena 1200,
  Belo Horizonte), not its distribution or generation subsidiaries. funding_note gives the NYSE ADR ticker CIG from the
  companiesmarketcap title; its home listing on B3 was not read from a source.
- Adani Total Gas: city gas distribution, written as `utility_power` (gas_utility). It is jointly owned by the Adani group
  and TotalEnergies; `parent` left null (no ownership split read). Its HQ (Adani Corporate House, Ahmedabad) is a group
  building; the homepage title confirms the site (adanigas.com answered 200; adanipower.com, barred, was not contacted).
- Kyushu Electric qualifies only narrowly (USD 5.07bn at end-2025, 6.20bn in 2026).
- ONGC and Bharat Petroleum are state-controlled but listed; tag `state_owned` was not added (no source read saying so).

## Refusals (this run)
- HTTP 403: nov.com (investors.nov.com) -> whole domain in refused_hosts.txt; NOV stays out.
- No other refusals. No barred host contacted.

## Not reached (leads for the next round)
- Held with partial data (see rejected.tsv): EDP (HQ from own page + ISSUED GLEIF; needs a market-cap source or a dated
  headcount), Saudi Electricity (cap OK; needs an HQ page), Halliburton and Baker Hughes (caps OK; need an own page
  naming the HQ), nVent (cap OK; HQ), ADNOC Gas (cap OK; GLEIF LAPSED), Western Midstream (cap OK; GLEIF only for the
  operating LP), PRIO (cap OK; HQ), PTT (cap and parent GLEIF not found), Mingyang (GLEIF OK; cap), Meralco (cap, HQ),
  AltaGas (segment table), Electric Hydrogen (equity total, HQ), Generac (GLEIF LAPSED, no cap page), Copel (cap OK;
  GLEIF LAPSED), NHPC (no cap page; GLEIF), Neoenergia (no cap page), Petronas Gas (no GLEIF match for PETRONAS GAS
  BERHAD, no cap page).
- Not tried: Reliance Industries (segment), Gulf Development, EVN (no cap slug found), Tongwei, Canadian Solar,
  X-energy, Kairos, Pacific Fusion (homepage had no funding line), Climeworks (about URL 404), Stegra (about URL 404),
  ADNOC Drilling, Vista Energy, Chord Energy, and the state-owned firms needing dated headcounts (ADNOC, QatarEnergy,
  Pemex, Petronas, Vattenfall, Statkraft, EDF, JERA, State Grid).
- Offices beyond the HQ: none added for the 14 new records (all HQ-only).
