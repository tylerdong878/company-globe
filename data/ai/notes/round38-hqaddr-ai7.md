# hqaddr_ai7, wave 35 (started 05:48 UTC; paused at the usage limit ~05:54, resumed 09:21; deadline 09:55)

All fetching through the robots-aware `tools/t.py`, Python `-I`. No web searches. No Photon/Nominatim/OneMap/PDOK/DAWA.
Geocoders used: US Census one-line (Public_AR_Current, then ACS2026 and Census2020 on a miss), France IGN
Géoplateforme (`data.geopf.fr/geocodage/search`), Japan GSI address search, postcodes.io (UK full postcodes).

## Method
- `scripts/gl.py`: GLEIF (`api.gleif.org/api/v1/lei-records?filter[fulltext]=<name>&page[size]=20`) for all 304
  targets not already in prior outputs. Kept only records whose normalised legal name starts with our name, then
  compared `headquartersAddress` city and country with targets.tsv. Extract in `dl/gleif.jsonl`.
  Yield is low: most AI startups have no LEI (Hugging Face, Groq, Instabase... return nothing). City+country
  matches: Anduril, Gatik, SkillCorner, D-Robotics, Volta Infrastructure, G42 (subsidiaries); same city in another
  language: Telexistence (東京都), StepFun (上海), Prewave (Wien); plus WeRide, Cradle, Euclyd, Firmus.
- `scripts/gl2.py`: second GLEIF pass for targets with no same-country hit, with
  `filter[entity.legalAddress.country]=<cc>` and 50 results, so common-word names (Fathom, Kernel, Pearl) are not
  buried. (`filter[entity.headquartersAddress.country]` answers HTTP 400.) Extract in `dl/gleif2.jsonl`.
- `scripts/cr1.py`: wave-34 raw-source crawler (cr7.py) pointed at the 32 targets with no earlier rejection or
  output ("fresh" rows): home, contact, privacy, privacy-policy, terms, terms-of-service, about, legal plus 17 more
  legal/company paths. Extract in `dl/crawl1.jsonl`. Hits: Cinder, Alaffia Health, Artera, CodaMetrix, Daydream,
  Mithril, Orbital Industries, Monumental (no street).
- `scripts/jb.py`: Ashby, Greenhouse and Lever boards (slugs guessed from our names) for the 180 US targets not yet
  done; this time the scan includes Ashby's per-job `address.postalAddress.streetAddress` field (wave 30 scanned
  only description text, a dead end). `scripts/ab.py` / `ab2.py` read the street fields of every matching board;
  `ab3.py` did the same for the 54 non-US, non-CN targets; `gho.py` read Greenhouse `/offices` (only PhaseV and an
  unrelated "ASI" gave street text). Boards used only when the postings name the firm. Extracts in `dl/jb.jsonl`,
  `dl/ab2.jsonl`, `dl/ab3.jsonl`. **This is the productive new angle**: 9 street addresses.
- `scripts/ab4.py`: Ashby by website domain stem for the remaining non-CN targets: 6 boards, no street fields.
- `scripts/w.py` writes records (asserts the geocoded point is within 30 km of the current pin); `scripts/cen.py`
  Census helper; `scripts/geo2.py` IGN + GSI calls.

## Results (review_ai.jsonl, checker 0 issues)
- Street level: Gatik (161 E Evelyn Ave, Mountain View; GLEIF HQ address; Census exact; 1.8 km from pin),
  CodaMetrix (399 Boylston St Suite 700, Boston; home footer; Census exact; 1.4 km), Daydream (27 W 20th St Ste 900,
  NY; its terms name Dahlia Labs Inc.; Census exact; 3.3 km), Mithril (101 University Ave #101, Palo Alto; terms'
  copyright-agent address; Census exact; 1.9 km), SkillCorner (26 Rue d'Athènes, 75009 Paris; GLEIF; IGN
  housenumber match; 3.0 km), Telexistence (東京都中央区晴海4丁目7番4号; GLEIF; GSI 番地 match; 8.9 km).
- City precision, address text only: Anduril (1400 Anduril, Costa Mesa; GLEIF; Census found no match on three
  benchmarks), WeRide (Guangzhou International Biotech Island; GLEIF, registration LAPSED), Cradle (Radarweg 60,
  Unit 5.2, Amsterdam; GLEIF), Euclyd (High Tech Campus 42, Eindhoven; GLEIF), Prewave (Rothschildplatz 4,
  Austria Campus 4, 1020 Wien; GLEIF), StepFun (上海市徐汇区云锦路701号30楼; GLEIF).

- Street level from Ashby job addresses (on-site postings naming the firm): Rad AI (55 2nd St, SF), Aaru (10 Harrison
  St, NY 10013), Bunkerhill Health (144 2nd St, SF 94105), Meshy (111 W Evelyn Ave Suite 304, Sunnyvale), Reactor
  (539 Bryant St, SF), Rowspace (930 Alabama St, SF; it also has a 379 W Broadway NYC office, not added), Hone
  (1725 Montgomery St, SF): all Census exact matches within 4 km of the pin. Solve Intelligence (53-64 Chancery
  Lane, WC2A 1QS) and Orbital Industries (Embassy Tea House, 195-205 Union St, SE1 0LN): postcodes.io full-postcode
  centroids, 1.5-2 km from the pin.
- City precision from GLEIF: Monumental (Plantage Middenlaan 62, 1018 DH Amsterdam).

## A human should check
- Job-board addresses are where on-site roles sit; for these small firms that is the HQ office, but it is not a
  page saying "headquarters". Meshy's board spells the locality "Sunnycale".
- Monumental: GLEIF's Monumental B.V. (KvK 83427007, created 2021-07-15) matches name, city and founding year
  (site: "Founded 2021, Headquarters Amsterdam") but the site names no legal entity; same-name risk remains.
- Mithril: the only address is its DMCA designated agent's "101 University Ave. #101 Palo Alto"; pinned as the HQ.
  "#101" may be a suite or a mailbox.
- Daydream: the terms are issued by Dahlia Labs Inc.; maybe add "Dahlia Labs" as an alias.
- WeRide: GLEIF registration is LAPSED (not renewed), so the address may be stale; the record spells the building
  "Guanzhou Life Science Innovation Center" (written as Guangzhou in our address).
- Anduril: GLEIF HQ "1400 Anduril, Costa Mesa, CA 92626" (a renamed private street); Census can't match it, so city
  precision. It is the corporate HQ, not a test site.
- D-Robotics: GLEIF's only address is Suite 603, 6/F Laws Commercial Plaza, Cheung Sha Wan, Kowloon, which looks
  like a company-secretary address; not used.
- Volta Infrastructure: GLEIF gives 66 Lincoln's Inn Fields, a law firm's address; not used.
- Firmus: GLEIF's FIRMUS GRID LIMITED (Level 14, 333 George St, Sydney) may or may not be the same group; not used.
- Orbital Industries: its privacy policy still names Orbital Materials, Inc. (El Segundo, CA) and Orbital Materials
  Ltd (registered office 10 John Street, London WC1N 2EB). Name in our data vs the legal entity may need a look.

## HQ city differs on the firm's own page or register (not moved)
- Artera: privacy policy "ArteraAI is headquartered at 108 1st St, Los Altos, CA 94022" (we have San Francisco).
- Crusoe: GLEIF gives Denver for Crusoe Energy Systems LLC (1641 California St Suite 400) and Crusoe Cloud
  Holdings LLC (255 Fillmore St Suite 400) (we have San Francisco).

- Formation Bio: all 22 Ashby postings at 116 Huntington Ave, Boston, MA 02116 (we have New York).
- Laurel: Ashby postings at 2 Gansevoort St Ste 801, New York, NY 10014 (we have San Francisco).
- Wordsmith: Ashby postings at 154 W 14th St, New York, NY 10011 (we have Edinburgh).
- PhaseV: Greenhouse office "Boston Office" is One Broadway, 11th floor, Cambridge, MA 02142 (we have Boston);
  Cambridge is a separate city, so not pinned; also a "TLV Office" at Dereck Ha'Shalom St 4, Tel Aviv.

## Blocked / dropped
- Astrocade: its Ashby board gives 300 Hamilton Ave, Palo Alto, but astrocade.com is robots-barred in the brief,
  so left out. Odyssey and Rillet boards skipped for the same reason.
- robots: apollogo.com (no answer), prewave.com (503): stayed away from both sites.
- Cinder and Alaffia Health: only 169 Madison Ave #NNNN, New York, a virtual-mailbox address.

## Not reached
- Most US targets still have no own street address, no LEI and no street field on an Ashby board. Not tried:
  Ashby/Greenhouse for CN targets; Lever has no street field. GLEIF did not help for divisions of big groups
  (ByteDance Seed, Qwen, Tencent Hunyuan...) and those remain a human call.
- No-website targets (All Purpose, Brahma AI, Fragment, Humble Robotics, Nevis) still need web search.

## Totals
review_ai.jsonl: 22 records (15 street level, 7 city precision), checker 0 issues. rejected.tsv: 41 rows.
