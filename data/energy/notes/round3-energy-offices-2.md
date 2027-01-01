# Wave 69, energy_offices_2

Read 2027-01-01. Output: `review.jsonl`, 39 firms, 220 offices, 1 `employees` value (Legrand 35,967 at year-end 2025, URD 2025).
Every office comes from the firm's own locations, contact or country pages, listed in each record. Checker: 0 issues.
All pins are city centres (`precision: city`), from `../known_pins.tsv`, else English Wikipedia (`scripts/pins.tsv`). Street addresses are in `address` where the page gives one.
Rebuild with `python -I scripts/build.py` (reads `scripts/data/*.txt`, overwrites `review.jsonl`).

## HQ questions for a human (nothing changed)
- Oil India: its page calls New Delhi (World Trade Centre, Nauroji Nagar) the Corporate Office; we hold Noida as HQ. New Delhi is added as an office.
- Centrica: centrica.com gives One Station Hill, Reading as registered office; we hold Windsor.
- NTPC Green Energy: its page puts the Corporate Office at Netra Complex, Greater Noida, and the registered office in New Delhi; we hold New Delhi. Nothing added.

## Held
- TC Energy, Houston (700 Louisiana St): the page calls it only a "Houston mailing address". Kept in `scripts/held/tce.txt`.

## Borderline calls
- SSE: offices are SSE Renewables' (division). Lyon, Madrid, Bilbao, Santiago, Zaragoza, Rome, Athens, Warsaw, Rotterdam are named as offices without a street. Tokyo: the page says the development team is "based in" Azabudai Hills Mori JP Tower 46F, without the word office. At the 15 cap.
- Enel: from Enel Green Power's contacts page (division).
- APA: Cairo is the Apache Egypt Companies office.
- Devon: the Coraopolis office is filed under Pittsburgh, as the page labels it.
- SLB: partial (Beijing, Shenzhen, Lagos; Lagos from a 2023 news item). Beijing Geoscience Center is a second Beijing site, not added.
- Sungrow: Tokyo is a serviced office, left out.
- Tata Power: Ebene and Batumi left out.
- Hyosung: trading arms of other group companies and Moscow left out.
- Field offices, asset bases, supply bases and plants left out: Cenovus, CNRL, Pembina, Ovintiv, Tourmaline, Devon (Montrose), Santos (Narrabri, Roma), ONGC, Aker BP (Sandnessjoen), Var Energi (Floro).

## Over the cap
- Vestas (15; its Q3 2026 report gives only FTE): Vienna, Varna, Videbaek, Vaasa, Puteaux, Perols, Berlin, Husum, Rheine, Athens, Dublin Airport, Arnhem, Trondheim, Szczecin, Warsaw, Loures, Bucharest, Istanbul, Kyiv, Edinburgh, Cairo, Casablanca, Dakar, Johannesburg, Amman, Seoul, Pasay, Riyadh, Taipei, Bangkok, Dubai, Buenos Aires, Santiago, Montevideo, Palmerston North.
- Legrand (25): Algiers, Cotonou, Ouagadougou, Douala, Dakar, Lagos, Amman, Almaty, Phnom Penh, Doha, Beirut, Jeddah, Zagreb, Hvidovre, Tallinn, Riga, Vilnius, Lysaker, Kyiv, Belgrade, Sarajevo, Tirana, Auckland, Noumea and others.
- RWE (15; reports FTE): Singapore. Sungrow (15): Mutilva Alta, Kaohsiung.

## Refusals (`refused_hosts.txt`)
- naturgy.com (redirect to a Radware bot check, not followed), engie-africa.com, engiemiddleeast.com, engieindia.com (202), engie.pt and globalpower-generation.com (403), constellationenergy.com (status 0).

## Mistakes in my fetching
- `scripts/pg.py` first ran 20 threads with no per-domain lock, so 24 Constellation location pages were requested at once. All returned status 0; recorded as refused, not retried. Early batches also sent small parallel bursts to slb, engie, rwe, se.com and others. Later batches used a per-domain lock.
- I later put constellationenergy.com in another batch by mistake. The permission check denied the command, so nothing was sent. I reran the other firms' URLs only.
- After Naturgy refused, I tried its subsidiary's site, globalpower-generation.com (a guessed domain). It answered 403. I should not have tried it.
- Some URLs were guessed and gave 404; a few requests used made-up `.invalid` hosts, which reach nobody.

## Not reached, or partial
- Partial: Engie (German branches left out, several country sites refused), Schneider Electric (Gulf and Australia only), SLB, Prysmian, Nexans (map loaded by script; Canada only).
- Lists loaded by script or near-empty pages: ABB, NKT, Shell, Energy Transfer, LS Electric, HD Hyundai Electric, Power Assets, ATCO, Snam.
- No usable addresses on the pages read: GE Vernova, Repsol (Madrid only), Hubbell, Cameco, NextEra, Duke, Southern, Galp, MOL, BHEL, ACWA, Acciona, Kinder Morgan, Kazatomprom, Chubu, TNB, Ormat, NTPC, EnBW, CEZ, Verbund, Inpex, Idemitsu, ENEOS, Ecopetrol, YPF.
- Omterra: says "offices in 84 locations" but the contact pages give only Orlando (4400 N Alafaya Trail); not added.
- robots.txt: TAQA's gave no answer; Endesa's bars the offices page.
- HQ-only firms not named in this file were not checked.
