# Aero wave 12: HQ street addresses (hqaddr_aero), 2026-12-17

Stopped early at the coordinator's wrap-up call (about 11:17 UTC), before any geocoding. Output: `review_aero.jsonl`, 59 update
records with 59 `set_coords`, all `precision: "city"` (current pin kept, street address recorded). `python ../check.py
review_aero.jsonl aero` reports 0 issues. No web searches were used.

## Method
- `tools/crawl.py` (and `crawl_rev.py`, the same script run over the list in reverse): each target firm's own site through
  `tools/t.py` (robots.txt read and obeyed for ClaudeBot, anthropic-ai, Claude-Web and `*`; 1.1 s per host; robots 429 treated
  as stay away). It read the home page, then up to 10 linked contact, imprint, legal, privacy, about and locations pages, then
  guessed paths. It kept JSON-LD `address` blocks and short address-like lines with the two lines before them (`work/cands2.jsonl`,
  `work/cands3.jsonl`). No page was saved. Chinese lines were cut to 70 characters.
- Sites skipped because robots.txt bars us, or because they refused us before: Amazon, Northrop, Rocket Lab, Isar, Hexcel, Helsing,
  Triumph, Ramon.Space, Blue Origin, Divergent, BAE, Safran, ASC, EDGE, Sierra Space, Iridium, HondaJet, Intuitive Machines.
- I read the extracts and picked addresses by hand (`work/dec.tsv`). `tools/geo.py` (Census, postcodes.io, IGN, CartoCiudad,
  geo.admin.ch, NRCan, GSI) is written but was **not run**. Geocoder robots.txt files were checked: GSI now answers 404 (no
  rules), so it can be used next round. Round 4 saw 504s.

## What the 59 records are
- 50 are in countries with no official geocoder on our list (CN, IN, DE, KR, TR, IT, PL, ID, NO, FI, DK, AT, CZ, NL, IL, BR, CO, SG,
  NZ, TW, BE-Wallonia). For those, an address at city precision is the final answer.
- 9 have a geocoder query ready in `work/dec.tsv`, column 4, for the next round. US Census: Globalstar (1351 Holiday Square Blvd,
  Covington LA), Panasonic Avionics (3347 Michelson Dr), Albany Engineered Composites (325 Corporate Drive, Rochester NH), Virgin
  Galactic and Terran Orbital (both failed Census in round 4). GSI: MHI (丸の内三丁目2-3), ispace (日本橋本町1-9-3), Astroscale
  (錦糸4-17-1), Interstellar (芽武149-7). NRCan: Volatus, Draganfly. Axiom Space has no query ready: an earlier Census match fell
  33 km from our pin, so the city pin stays.

## Borderline calls for a human
- **Interstellar:** the site gives 本社 (head office) 芽武149番地7 and 本店 (registered seat) 芽武690番地4, which is the one we hold.
  I recorded 本社.
- **Satrec Initiative:** the site labels Munji R&D Complex, 441 Expo-ro, as its headquarters. We held the Jeonmin complex address.
- **Space Pioneer:** the site footer gives Fengtai (和义西里36号院A座). We held Yizhuang. Both are in Beijing.
- **Geespace:** the site lists Hangzhou (天马路199号) first and Shanghai second. Our HQ is Shanghai, so I recorded the Shanghai address.
- **Orienspace:** recorded the Shandong address (Haiyang, under Yantai). The site also lists a Beijing office.
- **AECC:** 蓝靛厂南路5号 is given as the 通讯地址 (mailing address).
- **Cochin Shipyard, Mishra Dhatu Nigam, Mazagon Dock, Figeac Aéro, Elixir:** the address has no street number (PO or zone only).
- **Avibras:** the page's address line names no city. I copied it with its ZIP code (12315-020, Jacareí).

## HQ conflicts noticed (nothing moved)
Hanwha Aerospace (site: Seoul HQ, ours Changwon), Tata Advanced Systems (corporate office New Delhi, ours Hyderabad), Nara Space
(Seoul address, ours Busan), Deep Blue Aerospace (site: 总部 Wuxi, ours Nantong), Hellenic Aerospace Industry (Athens office plus
a plant PO box, ours Tanagra), Exotrail (Massy), Eutelsat (Issy-les-Moulineaux).

## Not reached or left out
- `rejected.tsv`: 207 crawled firms left out, each with a reason. Most either already hold an address (only geocoding was left
  to do, and that wasn't run) or showed no street address in the crawled HTML: the Chinese state groups' sites didn't answer,
  and Israeli and Ukrainian sites returned nothing.
- 22 target rows not crawled (`work/notreached.txt`): robots-barred, refused before, or no website. They are Blue Origin, ASC,
  Theon, Escribano, EDGE, Amazon Leo, Intuitive Machines, Iridium, Divergent, Cambridge Aerospace, H55, Heaviside, Singularity,
  Kraken Technology, Fire Point, Honda Aircraft, Ramon.Space, Shanghai Spacecom, Sierra Space, Space42, Stark and Triumph.
- Main-crawl rows after about 166 were viewed only through the reverse crawl's output. A few later rows' extracts were never read.

## Sources and reliability
Firm contact, imprint, legal and privacy pages are high reliability for the address. Privacy and terms pages can give a
registered or notice address instead of the operating HQ. JSON-LD blocks usually match the page, but one (Honeywell) held a
placeholder.
