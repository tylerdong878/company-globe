# Aero wave 11, aero_offices4: offices for aero firms held at their HQ only (2026-12-17)

Output: `review.jsonl` has 3 update records with 15 `add_offices`; `python ../check.py review.jsonl aero` reports 0 issues.
`rejected.tsv` has 42 rows. No web searches, about 20 tool calls, started 00:35 UTC with a 01:00 deadline. Every request went
through `tools/t.py` (robots.txt first, 1.1 s per host; Wikipedia requests spaced 2-2.5 s after one 429). No background
processes. No page bodies were saved to disk; scripts printed short extracts only (`work/o*.out`).

## What was added

| Firm | Offices | Source | Reliability |
|---|---|---|---|
| Héroux-Devtek | 13: Montreal, Laval, Kitchener, Cambridge ON, Toronto, Springfield OH, Strongsville OH, Wichita, Everett WA, Livonia MI, Runcorn, Nottingham, Getafe | English Wikipedia, "Production facilities" section | Medium (Wikipedia, undated list; own site unreachable in earlier rounds) |
| Pindad | 1: Jakarta (Kantor Perwakilan, Jl. Batu Ceper No. 28) | pindad.com/profil-perusahaan and homepage contact block | High |
| H55 | 1: Montreal (4 hybrid engineering postings, 2026-12-10) | Ashby board `h55`; all 6 descriptions name H55 | High |

All 15 pins are city centres from each city's English Wikipedia page (`precision: "city"`); Pindad's street address is kept
in `address`.

## Decisions for a human

1. **Héroux-Devtek.** The firm was taken private by Platinum Equity in 2025 and Wikipedia's list carries no date, so some
   sites may have changed. Left out: Saint-Hubert (a landing-gear drop-test laboratory, kept out under the test-site rule)
   and Seville (work done at customer assembly lines). With Longueuil the firm now has 14 sites, under the 15 cap.
2. **Pindad, Turen.** The profile page also lists a Kantor Cabang (Divisi Munisi) at Jl. Jend. Panglima Sudirman No. 1, Turen,
   Malang 65175. Not added: English Wikipedia has no page for the Malang district ("Turen" redirects to a Slovak village), and
   it is the ammunition plant, which a human may consider sensitive. The same page gives "Jumlah Karyawan 2.536 orang" (we
   hold 2,196) but no date, so the figure wasn't changed.
3. **H55, Montreal.** Postings are "Hybrid" with isRemote true in Ashby's feed; the roles (manufacturing and prototyping, test
   and validation, chief engineer) imply an on-site engineering office. Drop it if hybrid-flagged roles shouldn't count.
4. **Aura Aero, Daytona Beach.** A piper.com press release says ERA entry into service is "scheduled for 2030 from AURA AERO's
   manufacturing facilities in Daytona Beach, Florida and in Toulouse". Reads as planned; not added.
5. **Eutelsat (London via OneWeb)** and **Axiom Space (Los Angeles)**: Wikipedia sentences exist but are marked "citation
   needed"; not added.

## Sources and reliability

- Firms' own contact/about pages (Pindad, Piper, Robinson, MD Helicopters, Epic, ThinKom, Horizon, CPI Aero, FAdeA,
  Indonesian Aerospace, Goa Shipyard, ADASpace, Kepler): readable but all except Pindad name only the held HQ.
- Job boards (Greenhouse, Lever, Ashby) tried for 30 slugs: only `h55` (Ashby), `hawkeye360` (Greenhouse, Herndon only) and
  `momentus` (Greenhouse, San Jose only) answered with postings. No postings for starcloud, spinlaunch, stark, starkdefence,
  hiddenlevel, axiomspace, intuitivemachines, singularity, space42, auraaero, volocopter, fortem, redcat, tealdrones, thinkom,
  epicaircraft, horizonaircraft, skyrora, pldspace, dorbit, arkedgespace, axelspace, robinsonheli, mdhelicopters,
  yorkspacesystems, merlinlabs.
- English Wikipedia: useful only for Héroux-Devtek. Bombardier, TransDigm, HEICO, Triumph, Gilat, Arianespace, Intuitive
  Machines, Honda Aircraft, Comac and AVIC pages name no current site lists with cities.

## Blocked or not reached

- **robots.txt bars us:** PAL Indonesia, Space42. **No robots answer:** i-Space, TCab Tech. **403:** Spacecom.
  **Malformed redirect:** Grob Aircraft (`/en/contact` redirected to host `grob-aircraft.comen`).
- **Script shell:** Hindustan Shipyard (152 characters).
- **Wrong company:** krakenrobotics.com is Kraken Robotics, not our Kraken Technology (Fareham); not used.
- **Not tried by rule:** Ukrainian targets, Munitions India, Pakistani GIDS, ASMAR (yards sit in naval bases), Indumil, and
  the Turkish, Israeli and Gulf defence groups (own sites blocked or sensitive).
- **Not reached (time):** Chinese state groups beyond AVIC/Comac Wikipedia (CETC, CSSC, CASIC, CASC, Norinco, AECC, CSGC),
  Escribano, Kraken Technology, Singularity, Mitsubishi Electric Space Systems via Japanese Wikipedia.

## Files

- `review.jsonl`, `rejected.tsv`, `NOTES.md`.
- `tools/`: `t.py` (unchanged); new `scan.py` (homepage + up to 3 same-host contact/about links, regex extracts),
  `win2.py` (text windows around a regex for given URLs), `boards.py` (Greenhouse/Lever/Ashby slug sweep, one thread per
  host), `chk.py` (Ashby posting detail + wiki pins), `pins.py` (Wikipedia city coordinates), `wk*.py` (Wikipedia section
  and sentence extracts).
- `work/`: `j*.json` (request lists), `o*.out` (short extracts), `rec*.py` (record builders), `wiki.json` (pin cache).
