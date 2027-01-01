# aero_cov27 (wave 42) notes

Run 04:24-04:32 UTC. The coordinator called wrap-up at about 04:30, so I stopped fetching. Every request went through work/lib.py, a
copy of wave 41's wrapper around tools/t.py (robots-aware, UA company-globe-research/0.1). It keeps the per-host refusal memory in
work/refused.json, carried over from wave 41, plus the BRIEF's barred list, and checks both before each request. Web searches used: 0.
Wikipedia requests: 9 en pages, each at least 3.2 s apart, with no 429s. One background fetch (task by06thgkh: home pages of
intermarine.it, aviointeriors.it, ayesas.com, ocius.com.au, yoncaonuk.com and uconsystem.com) was stopped by its ID at wrap-up before
it printed any result. dl/ holds only the robots cache, and no raw pages were saved.

## Records
- raw.jsonl: 0. No firm was verified far enough to write before wrap-up.
- rejected.tsv: 4 (Jihostroj, Aviointeriors, Taurus Armas, Intermarine). The reasons and sources are in that file.

## Screening done (to save the next agent time)
I screened about 150 names against ../known_*.tsv and prior-rejected*.tsv. Most of the obvious leads in Japan, Korea, India, Brazil,
Spain, Italy, Poland, Czechia, Turkey and Australia are already held or rejected. These names were in neither list:
Intermarine, Jihostroj, Ayesas, Ocius Technology, Silentium Defence, Uconsystem, STX Engine, EtherealX, Taurus Armas, Ares Aeroespacial
e Defesa, Showa Aircraft Industry, Aerosense, Yonca-Onuk, Aviointeriors, e-GEOS, UAV Navigation.
- No en Wikipedia page (404): e-GEOS, Ocius Technology, Yonca-Onuk, STX Engine.
- Same-name trap: en /wiki/Avantel is a Mexican telecom, not the Indian defence-electronics firm.
- Probably out: EtherealX (rounds under USD 50m, from memory and not checked), e-GEOS (a Telespazio subsidiary, and Telespazio was rejected
  as covered by Leonardo), UAV Navigation (a Grupo Oesía unit, and grupooesia.com answered a 302 with an empty body before), Showa
  Aircraft (now mainly real estate, from memory).

## For a human to check
- Taurus Armas: should firearms makers be in scope? Colt CZ Group and CBC (Taurus's owner) are held as defense_prime. Taurus is a
  distinct listed brand (B3) with a dated headcount, so it would qualify if the answer is yes.
- Jihostroj: 430 staff (2023), but it is unclear whether aerospace or industrial hydraulics is its larger line.

## Refusals and blocks met
- None new this run. work/refused.json still holds only wave 41's entries (www.nippi.co.jp 403, www.manufacturingdive.com 403,
  es.wikipedia.org flagged as a bot check, probably a false positive).

## Not reached
- Own sites of the fresh names above, starting with intermarine.it, aviointeriors.it, ayesas.com, ocius.com.au, silentiumdefence.com.au,
  yoncaonuk.com and uconsystem.com.
- Wave 41's list, still open: Avantel, Asisguard and Sagar Defence through pages that aren't script-only; Urovesa and TL-Ultralight
  headcounts; the USD 50m+ space and defense-tech funding-round sweep (SpaceNews, Breaking Defense); VMZ Sopot and STM headcounts;
  Wingtra founders and year; the Norwegian legal-name screen (Eidsvoll Electronics, Vinghøg, Nordic Air Defence).
