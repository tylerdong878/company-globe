# addr_intl3 (wave 14): street addresses for offices outside the US, round 3

## What was done
- Reused wave 13's tools (tools/crawl.py, extract.py, geo.py, geo2.py, build2.py), patched: the crawler now also saves the homepage
  text (footer addresses) and tolerates countries without a postcode rule; tools/extract3.py adds city aliases and postcode rules for
  IN, CN, KR, TW, IT, SE, PL, AE, BR, MX, CZ, AT, DK, NO, FI, PT, HU, RS, MY, PH, RO, TR, NZ and a keyword rule (street word + number)
  for AE/KR/TW/CN/SA/VN/TH and others; tools/filt.py drops extracted texts that carry phone numbers, only a postal box, no number,
  or name another target city of the same country (likely a different office); tools/build3.py writes the review files.
- Targets run (targets_run.tsv): the 153 firms wave 13 listed as not reached (131 sites with targets), then firms wave 13 did not
  reject, for their offices outside the 14 countries already done. Firms that wave 13 crawled and found nothing for were skipped.
- Crawler: first run PID 1465 stalled after ~297 firms (slow hosts) and was stopped by PID; second run PID 2138 on the unvisited firms (250-firm cap)
  ended on its own before the deadline. robots.txt obeyed in code via t.get (ClaudeBot, anthropic-ai, Claude-Web, *); the TASK.md list of
  ClaudeBot-barred firms and wave 12's no-address big firms were skipped. Page text in dl/pages was deleted after parsing.
- Geocoding (tools/geo2.py): only postcodes.io, NRCan, IGN Géoplateforme, CartoCiudad, geo.admin.ch, GSI and ALS, with "address"
  precision only for a street-and-number (or full UK postcode) match within 30 km of the current pin. Every other country keeps
  the current pin at precision "city" with the street address recorded.

## Output
- 89 firms, 4 offices at precision "address", 139 at precision "city". Firms per dataset: {'aero': 19, 'ai': 7, 'quant': 4, 'quantum': 2, 'semi': 42, 'tech': 15}.
  Offices per dataset/precision: {('aero', 'address'): 2, ('aero', 'city'): 28, ('ai', 'city'): 6, ('ai', 'address'): 1, ('quant', 'city'): 5, ('quantum', 'city'): 2, ('semi', 'city'): 74, ('semi', 'address'): 1, ('tech', 'city'): 24}. Offices per country: {'IN': 34, 'CN': 33, 'TW': 20, 'SE': 5, 'DE': 4, 'KR': 4, 'GB': 3, 'PL': 3, 'AT': 3, 'MY': 3, 'IT': 3, 'PH': 2, 'JP': 2, 'BG': 2, 'LU': 2, 'TH': 2, 'SA': 2, 'VN': 2, 'IE': 1, 'BR': 1, 'CA': 1, 'SG': 1, 'ZA': 1, 'CL': 1, 'RS': 1, 'AR': 1, 'NZ': 1, 'NO': 1, 'HU': 1, 'EG': 1, 'AE': 1, 'CZ': 1}.
- rejected.tsv: robots-barred / wave-12-dead firms, filtered address texts (with the reason), and reached firm/cities where no
  street address was found on the home page or up to 5 contact/location/imprint pages.

## Reliability and borderline calls for a human
- All addresses are copied from each firm's own pages, but extraction is automatic (regex over page text); spot-check city-level rows,
  especially CN/TW/IN, where an address block may begin with a building or company name, or a Chinese-plus-English duplicate.
- Some "city" targets are satellite towns: e.g. Silicon Motion "Zhubei" (Hsinchu County), Tata Electronics "Kelamangalam" (Hosur),
  SS&C "Navi Mumbai" (Airoli), Entegris "Hsinchu" (Chutung Town, Hsinchu County), Salience Labs "Oxford" (Milton Park, Abingdon,
  OX14 4RY). Check the rows whose address names a different town than the city label.
- Defence firms (Bharat Electronics, Woodward, Moog, TKMS, Paramount, ASMAR): their offices are kept at city precision unless
  an official geocoder matched a civil industrial/office address; nothing was pinned at a military base, range or test site.
- English-language Japanese addresses were not sent to GSI (needs Japanese), so they stay at city precision.
- Rows extracted for one city sometimes came from a block for a nearby office of the same firm; filt.py removed the obvious ones.

## Not reached
- 174 of 718 firms in targets_run.tsv were not crawled before the deadline, including 18 of wave 13's
  not-reached list: aero|Theon International, ai|Prometheus, semi|Lapis Semiconductor, aero|Escribano Mechanical & Engineering, semi|Advanced Micro Foundry, semi|Tekscend Photomask, aero|Cambridge Aerospace, ai|Volta Infrastructure, aero|H55, aero|Kraken Technology, quant|Liquid Capital Group, quant|Silver Valley Management, quant|ThirdYear Capital, quant|Yue Kun Research, ai|White Circle, aero|Stark, semi|Chain Reaction, quantum|Bosch Quantum Sensing.
- Not attempted at all: offices of firms wave 13 rejected as "nothing found" (per TASK.md), and the remaining countries'
  firms beyond targets_run.tsv's order.

## Rows to check by hand
- GomSpace "Luxembourg" is 1 Boulevard du Jazz, Esch-sur-Alzette (~15 km); Moog "Dublin" is Ballyboughal, north Co. Dublin;
  Woodward "Stuttgart" text begins with a repeated "Stuttgart Porschestrasse"; Cvent "Gurugram" lists several floors/towers of DLF Cybercity.
- Filtered out (see rejected.tsv): Satellogic Buenos Aires (incomplete "146, 5th Floor"), Contec Luxembourg (garbled, Steinsel),
  Fincantieri Monfalcone (postal box only), GigaDevice/Qnity rows that mixed offices.
- Chinese addresses had trailing text after ", China" trimmed (e.g. EHang Guangzhou).
