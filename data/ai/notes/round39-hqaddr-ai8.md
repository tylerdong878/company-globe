# hqaddr_ai8, wave 37 (resumed 12:03 UTC after the usage reset; deadline 14:05)

All fetching through the robots-aware `tools/t.py`, Python `-I`. No web searches. No Photon/Nominatim/OneMap/PDOK/DAWA.
Geocoders: US Census one-line (`scripts/cen.py`), postcodes.io full postcodes (`scripts/pc.py`).

## Method
- `scripts/disc.py`: for the 219 non-CN targets with a website and no robots/refusal note in prior rejections
  (barred domains skipped), fetched home, /careers, /jobs, /company/careers, /about/careers, /join, /join-us,
  /about, /company and pulled (a) job-board links (Ashby, Greenhouse, Lever, Workable, Gem, Recruitee,
  SmartRecruiters, Teamtailor, Rippling, Breezy, Pinpoint, JazzHR, Jobvite, Workday...) so boards come from the
  firm's own site with their exact slugs, and (b) JSON-LD `streetAddress`. The 18 targets never tried before
  ("fresh") also got contact, privacy, terms, legal and imprint pages scanned for street addresses.
  Extract in `dl/disc.jsonl` (one line is garbled by a concurrent write).
- `scripts/bd.py`: reads each linked board's API and collects every street/address/postal field plus US-style
  street addresses in posting text. Extract in `dl/bd.jsonl`.
- `scripts/w.py` writes records (asserts a street-level point is within 30 km of the current pin).

## Results (appended as written)
- Own pages, street level: Dataiku (privacy: Dataiku Inc., 125 West 25th St, 7th Fl, NY), Pylon (privacy notice
  address, 144 Townsend St, SF), Axion (privacy "main registered office" 10 Grand St, Floor 11, Brooklyn),
  CassetteAI (contact "Salt Lake City Headquarters", 26 S Rio Grande St #2072), Intrinsic (privacy/terms, 640 Clyde
  Ct, Mountain View): Census exact. Definely (home JSON-LD, Aldgate Tower, 2 Leman St, E1 8FA) and Chemify (contact
  page, Advanced Research Centre, 11 Chapel Lane, G11 6EW): postcodes.io centroids. All 1-4 km from the pin.
- Ashby street fields on boards linked from the firms' own sites (new slugs this wave): Within (71 Stevenson St
  Ste 1900, SF; 16 on-site postings), Edison Scientific (1405 Minnesota St, SF; 24), Ellipsis Health (114 Sansome
  St, SF; 12 hybrid; replaces its PMB-only rejection): Census exact. Summize (contact page, 4th Floor, 117 Portland
  St, M1 6ED): postcodes.io. Aiforia (contact page, Pursimiehenkatu 29-31 D, 00150 Helsinki): city precision, no
  allowed Finnish geocoder.
- Greenhouse, Lever, Gem and Workable boards linked from sites (about 30) gave no street fields.
- French register API (recherche-entreprises.api.gouv.fr) tried for Kyutai, Bioptimus, Mindee, AMI Labs: seats
  found but none usable (see rejected.tsv); no records from it.

## Outcome
review_ai.jsonl: 12 records (11 street level: Dataiku, Pylon, Axion, CassetteAI, Intrinsic, Definely, Chemify,
Within, Edison Scientific, Ellipsis Health, Summize; 1 city precision: Aiforia). rejected.tsv: 18 rows.

## A human should check
- CassetteAI: "26 S Rio Grande St #2072" is called its Salt Lake City headquarters on its contact page, but the
  building may be a coworking space and "#2072" may be a member mailbox.
- Intrinsic (an Alphabet company): 640 Clyde Ct is its own privacy/terms address, not Google's HQ; worth a glance.
- Chemify: contact page lists the Advanced Research Centre first; its legal pages give the School of Chemistry,
  G12 8QQ (university address), and it also runs the Maryhill "Chemifarm" (G20 7LU).
- Axion: privacy says "main registered office" 10 Grand St, Floor 11, Brooklyn (NYC); terms give it as mailing
  address. Its support email is at axionray.com.
- Ashby job addresses (Within, Edison Scientific, Ellipsis Health) are where on-site roles sit, not a page saying HQ.
- Bioptimus: French register seat 1 B avenue de la République, 75011 Paris could be pinned (IGN) if a human
  accepts a register seat.
- Recursive Superintelligence: one Ashby posting at Suite 3.10 MYO, 50 York Way, London N1 9AB.

## HQ city differs on the firm's own page (not moved)
- OpenHands: All Hands AI, 24 Oak Street, Unit 2, Cambridge, MA (we have Boston).
- SuperDial: its "San Francisco" office is 111 Anza Blvd, Suite 100, Burlingame (also 322 Eighth Ave, NYC).
- GC AI: JSON-LD 20 N San Mateo Dr, San Mateo. Hub Labs: 1950 University Ave, East Palo Alto. Pearl: Ashby
  posting in Lehi, UT. Toloka: Schiphol Boulevard 165, Luchthaven Schiphol.

## Not reached
- Two crawls were launched at 12:12 and not reviewed before the wrap-up: `scripts/cn.py` (Chinese-language
  contact pages of 43 CN/HK targets, regex on 北京/上海... addresses, extract `dl/cn.jsonl`; prior regexes only
  matched English city names, so this is a real gap) and `scripts/sm.py` (sitemap-listed legal/contact pages of
  194 targets, extract `dl/sm.jsonl`). Both append to dl/ only and stop on their own; their PIDs were not recorded,
  so they were left to finish rather than killed. A next agent should read both extracts first.
- Canada (NRCan allowed): Waabi, Taalas, Sanctuary AI, Mecka AI, Veeda AI, LawZero still have no own street
  address; Corporations Canada not tried.
- Israel, India, Korea, UAE, Saudi, CN: no allowed geocoder; city-precision address text only, not attempted
  beyond the CN crawl above.
- One discovery line in dl/disc.jsonl was garbled by a concurrent write (one target's board links lost).
