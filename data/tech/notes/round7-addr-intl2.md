# addr_intl2 (wave 13): street addresses for international offices

## What was done
- tools/crawl.py (wave 12 crawler, extended with DE/NL/IE/SG/AU/IL/BE postcode patterns and city aliases) fetched each target firm's
  homepage via t.get (robots.txt obeyed in code, ClaudeBot-barred firms skipped) plus up to 5 contact/location/imprint links.
  Crawler PID 1811/1813 (the only copy) was stopped by PID on the wrap-up order. Saved page text in dl/pages was deleted after parsing.
- tools/extract.py pulls address blocks next to each target city with country postcode rules (UK/CA/IE/AU/SG postcodes after the city,
  FR/ES/DE/CH/NL/BE postcode before the city, Japanese addresses for GSI) and drops lines that belong to another office (other
  country names, US addresses, a second postcode). tools/geo2.py geocoded the first 196 pairs with official geocoders only
  (postcodes.io, NRCan, IGN Géoplateforme, CartoCiudad, geo.admin.ch, GSI, ALS) and kept "address" precision only for a
  street-and-number (or full UK postcode) match within 30 km of the current pin. Later candidates were not geocoded (wrap-up).
- tools/build2.py writes the review files.

## Output
- 112 firms, 49 offices at precision "address", 142 at precision "city" (address recorded, current pin kept).
  Per dataset: {('tech', 'city'): 68, ('semi', 'city'): 39, ('aero', 'city'): 18, ('semi', 'address'): 9, ('quantum', 'city'): 6, ('tech', 'address'): 23, ('ai', 'city'): 8, ('aero', 'address'): 8, ('quantum', 'address'): 3, ('quant', 'city'): 3, ('ai', 'address'): 5, ('quant', 'address'): 1}
- rejected.tsv: robots-barred and wave-12-dead firms, address texts that mixed offices, and reached firm/cities with no address found.

## Reliability and borderline calls for a human
- All addresses are copied from each firm's own site, but extraction was automatic (regex over page text). Spot-check the
  city-level rows for DE/NL/SG/AU/IE/IL, where no geocoder could confirm them; a few may carry a building or company-name prefix.
- Salience Labs "Oxford" is Milton Park, Abingdon (OX14 4RY, 14.7 km from the pin). Dayforce Toronto is 4110 Yonge St (North York).
  SiTime "Ottawa" is 603 March Road, Kanata. Trend Micro / Okta "Sydney" are North Sydney (NSW 2060). Manhattan Associates "Paris" is
  Paris La Défense. QinetiQ Canberra is at Canberra Airport business park (office, city precision).
- Interactive Brokers Dublin/Singapore come from registered-office footers. Gausium Hong Kong is a registered "FLAT/RM" address.
- English-language Japanese addresses were not sent to GSI (needs Japanese), so they stay at city precision.
- Nothing was pinned at street level for military, test or government sites; TKMS shipyards (Wismar, Bremen) are city precision.

## Not reached (153 firms; crawler stopped before their pages were read)
aero|Anduril Industries, aero|Theon International, ai|Prometheus, ai|Shield AI, semi|Lapis Semiconductor, aero|Escribano Mechanical & Engineering, tech|Mastercard, tech|Snap, ai|Tenstorrent, semi|Tenstorrent, tech|Fortinet, tech|Global Payments, tech|Rubrik, ai|Upstage, ai|Ineffable Intelligence, tech|Toast, quant|Centiva Capital, semi|EM Microelectronic, ai|LawZero, semi|Pragmatic Semiconductor, aero|Israel Aerospace Industries, aero|Plasan, aero|Rafael Advanced Defense Systems, semi|Advanced Micro Foundry, ai|Wayve, tech|Guidewire Software, ai|XtalPi, tech|SentinelOne, tech|GoDaddy, tech|Wayfair, tech|Moon Active, tech|Cohesity, tech|Lalamove, quantum|Rigetti Computing, quant|Jump Trading, ai|Mobileye, aero|Vertical Aerospace, aero|Gilat Satellite Networks, aero|Spacecom, aero|Synspective, semi|Melexis, semi|Tekscend Photomask, ai|Perplexity, ai|Lovable, ai|Xiao-i, tech|Contentful, quant|Quantlab, semi|Altera, ai|Groq, semi|d-Matrix, ai|CuspAI, quant|BHFT, semi|SambaNova, quantum|Multiverse Computing, quant|Alber Blanc, quant|BlueCrest Capital Management, quant|G-20 Group, quant|Kronos Research, ai|Vinci, semi|Axelera AI, tech|Booking.com, tech|Doctolib, tech|Personio, ai|ANYbotics, quant|Da Vinci Trading, ai|Fluidstack, ai|Skydio, semi|Nexthop AI, semi|Olix, ai|Speak, ai|Juicebox, semi|Retym, quant|Sumo, quant|Jump Crypto, quant|Parhelion, quant|Rock Bund Capital, quant|Wintermute, ai|IBM Research, quant|Laurion Capital Management, quantum|Classiq, quantum|planqc, aero|Cambridge Aerospace, quantum|Alice & Bob, ai|Mecka AI, semi|Acrab, quant|Anti Capital, quant|Nine Mile, quant|Vatic Labs, ai|Inceptive, ai|Isomorphic Labs, ai|Odyssey, ai|Volta Infrastructure, semi|AttoTude, semi|EdgeCortix, semi|Tensordyne, tech|Strava, ai|Harrison.ai, quant|Order Capital, ai|Agon, quant|OSTC, ai|Salience Labs, quant|Nino Options, quant|Quant Matter, quant|Aquion, quant|Mathrix, quant|Presto Labs, quant|Spartak Trading, ai|Inferact, ai|Noeri, ai|Periodic Labs, ai|PhaseV, ai|Unconventional AI, aero|Agon, aero|H55, aero|Subaru Aerospace Company, semi|Avicena, semi|MatX, semi|Unconventional AI, tech|Clio, quantum|Quantum Machines, aero|Kraken Technology, ai|Telexistence, ai|LightOn, quant|qSpark, semi|NeuReality, ai|Tabnine, quantum|QuamCore, quant|Cohen Capital, quant|Dexterity Capital, quant|Folkvang, quant|Liquid Capital Group, quant|MThales, quant|Silver Valley Management, quant|ThirdYear Capital, quant|Yue Kun Research, ai|Euclyd, ai|Kyutai, ai|Leonardo.Ai, ai|rinna, ai|Taalas, ai|White Circle, aero|PLD Space, aero|Stark, semi|Chain Reaction, semi|D-Robotics, semi|Euclyd, semi|Taalas, semi|Xsight Labs, quantum|Bosch Quantum Sensing, quantum|Fujitsu Research Quantum Laboratory, quantum|Quantum Motion, tech|IFS, tech|Zepz
