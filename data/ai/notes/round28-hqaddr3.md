# hqaddr_ai3, wave 25 (started 03:07 UTC, deadline 03:23)

Scripts in `scripts/` (robots-aware `tools/t.py`): `v.py` checked the stored addresses of 21 US/GB/CA targets on the
firms' own pages; `cr.py` and `cr2.py` crawled home/contact/privacy/legal/imprint/terms/about pages of 177 US, GB, CA,
FR, JP and AU targets with no stored address (JSON-LD PostalAddress plus address regexes); `g.py` geocoded with the
US Census batch endpoint (Public_AR_Current, then ACS2026 and Census2020); `w2.py` used postcodes.io. Extracts in
`dl/verify.jsonl`, `dl/crawl.jsonl`, `dl/crawl2.jsonl` (no raw pages kept).

## Results (review_ai.jsonl, 17 records, checker: 0 issues)
- Street-level (precision address): Yellow.ai, Tractian, Profound, Listen Labs, Reevo, Unify (US Census exact
  matches) and Signal AI (postcodes.io full-postcode centroid EC1Y 8RN). All within 3.3 km of the current pin.
- City precision, address recorded (address confirmed on the firm's page; Census gave no match, also by the
  single-line endpoint on both benchmarks): d-Matrix, BrightAI, Uniphore, DualEntry, ChipAgents, Blitzy,
  Forterra, Norm Ai, Apple Machine Learning Research; Harrison.ai (AU, no approved geocoder).

## A human should check
- Unify: privacy page writes "353 Sacramento Street, 14FL, San Francisco, CA 94114"; Census matched the street and
  number with ZIP 94111. Address kept as the page writes it.
- Signal AI: page lists the UK contact address first and a New York office second; our HQ stays London.
- Apple Machine Learning Research: address is Apple's corporate address (apple.com/contact), as a division of Apple.
- Invisible Technologies: our stored "410 Townsend St, Suite 300, New York, NY 10011" looks wrong (Townsend St is
  in San Francisco); the firm's privacy page gives only a San Francisco mail drop. Left unchanged.
- Isomorphic Labs (registered office 280 Bishopsgate) and Leonardo.Ai (registered address North Sydney) not used.

## HQ city differs on the firm's own page (not moved)
GC AI (San Mateo vs San Francisco), Runpod (San Francisco vs Newark), Meshy (Santa Clara vs Sunnyvale), Centific
(Redmond vs Seattle), ZeroEyes (Conshohocken vs Philadelphia), Hub Labs (East Palo Alto vs SF), Regard (New York vs
Los Angeles), Suno (Cambridge MA vs Boston), Inception Labs (Redwood City vs Palo Alto), EdgeCortix (Kawasaki vs
Tokyo), plus Gleamer and Wordsmith already noted in wave 23.

## Blocked / dropped
- Mail drops, registered agents and notice addresses: Decagon, Tavus, Domu, Gamma, Artisan (2261 Market St boxes),
  Prime Intellect, Kernel (Delaware agents), AssemblyAI, EvenUp, Doppel, Sublime Security, Scaled Cognition,
  Arintra, Arize AI, Cohere Health (PO box), Sesame (Woodbury NY), Pangram (apartment), Ineffable, Runware, Mindee.
- robots.txt disallows us: Town, Unconventional AI, Verge Genomics, Arena (redirect), depthfirst, Laurel, Reactor,
  Wabi. No robots answer: Telexistence, rinna.
- Stored addresses not found on the firm's pages fetched: Tenstorrent, RBC Borealis, Mythic, Agility Robotics,
  Spellbook, Ideogram, MatX, Dexory (JS-rendered or on other pages).

## Not reached
- About 130 US/GB/CA targets whose served pages hold no street address (JS-rendered sites), and all CN, KR, IL, DE,
  NL, IN, SG, SE, AE targets (no approved geocoder for most; city precision only would add little).
- Canada (NRCan) and Hong Kong (ALS) geocoding not attempted: no CA address was confirmed on a firm page this round.
