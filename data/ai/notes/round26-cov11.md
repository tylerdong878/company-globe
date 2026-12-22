# ai_cov11, wave 23 (2026-12-19, 11:45-11:55 UTC; started at 11:45 with 10 minutes left)

Output: `raw.jsonl` (2 records: Tractable, Yellow.ai), `rejected.tsv` (8 lines, all already held). Checker
`python ../check_raw_ai.py raw.jsonl`: 0 issues. No web searches used.

## Sources and reliability
- tractable.ai/careers/ (robots OK): "London is Tractable's head office"; lists London, Warsaw, Paris, Milan, Spain,
  Romania, New York ("an office in New York"), Toronto, Tokyo ("heart of our Asia Pacific operation"), Bangkok.
  Spain and Romania (no city) left out. Ashby board `tractable` has only 2 US postings (no office evidence).
- en.wikipedia.org/wiki/Tractable_(company): founded 2014, founders Alex(andre) Dalyac, Razvan Ranca, Adrien Cohen
  (Cohen joined as co-founder in 2015), "more than 300 staff" (2021), $1bn valuation June 2021, $65m SoftBank VF2
  July 2023. No funding total stated, so funding_usd_bn is null.
- yellow.ai/about-us/ (robots OK): "Our locations" block with street addresses for San Mateo (HQ), Bangalore,
  Singapore, Abu Dhabi (Yas Creative Zone), Jakarta (PT Bitonic Teknologi Labs) and Kota Kinabalu.
- en.wikipedia.org/wiki/Yellow.ai: HQ San Mateo, founded 2016 in Bangalore, three founders, 650+ employees (2024),
  "has raised a total of $102 million so far" (after the Aug 2021 Series C).
- All pins are city-level from `../known_pins.tsv` (region matched); street addresses kept in `address`.

## Calls for a human
- Tractable HQ: Wikipedia's infobox says New York, NY, but the firm's careers page says London is its head office;
  the record uses London. Employees left null ("more than 300", a floor, 2021); it clears the 50-employee bar.
- Tractable's "locations" (Warsaw, Paris, Milan, Toronto, Bangkok) are listed on its careers page without
  addresses; they may be hubs or hiring locations rather than staffed offices.
- Yellow.ai: Kota Kinabalu (Sabah, Malaysia) office left out: no pin in known_pins.tsv and no time to take the
  Wikipedia city centre; add it (address in NOTES above). Employees "650+" left null. The $102m total is the
  Wikipedia figure as of 2021; later rounds, if any, are not included.
- Latent Labs is now held in known_ai.tsv (wave 22's lead resolved).

## Not reached (start here next time)
- Unheld leads, unresearched: Shift Technology (Paris; fr.wikipedia infobox: SAS, siege Paris 75012, 250-499
  staff 2022, firm founded 2014, raised $220m in 2021 at $1bn+ valuation; founders and offices still needed),
  Flexion Robotics, Prewave, Aqemia, Tractian, ExaWizards (no en.wikipedia page; try ja), Trax, VUNO, Domyn
  (iGenius), Rossum, SpotDraft, Nota AI, Makinarocks, Liner.
- From wave 22's cands2 list, checked and NOT held: Torq, HyperVerge, Northern Data, Mentee Robotics, Pixis,
  Kognic, Highreso, Ada Health, Huma (only Humain/Human Archive/Humanoid matched), LegalOn Technologies,
  StradVision, VinAI, Yalo. The rest of cands2 was never saved and remains unchecked.
- Wave 15 leftovers (Netic, Fortell, Monaco, Enter, EloElo, a16z list, Letta, Ello, Undermind, Scite, Handshake AI,
  portfolio pages) were not reached this wave either.
- Shift Technology attempt (11:48): shift-technology.com/company/about-us is 404 and /contact has no office text in
  its HTML (likely rendered by script); the fr.wikipedia page names no founders. Next time try the site's sitemap,
  careers/job board and en/fr press pages for founders and offices.
