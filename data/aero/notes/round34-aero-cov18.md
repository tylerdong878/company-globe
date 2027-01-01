# aero_cov18 (wave 34) notes

Started 05:14 UTC, deadline 05:50. All pages read via tools/t.py (robots-aware) on 2026-12-21; helper in work/a.py.
Web searches used: 3 of 3 (XTEND funding/headcount; Sceye headcount; defense drone Series B late 2026 - only held firms, Easy Aerial (prior-rejected) and Hoverfly). Barred hosts in results were not opened.

## Records (raw.jsonl, 5)
- Argotec (San Mauro Torinese, near Turin; spacecraft). Re-checked per TASK (was rejected r1 for no headcount). Criterion 3:
  Payload 29 Oct 2026 "has raised EUR 50M ($55.8M)", round led by NUO Space; no stated total -> funding_usd_bn null.
  argotecgroup.com JSON-LD: foundingDate 2008, founder David Avino, legalName Argotec S.r.l.; footer offices: Via Luigi Burgo 8,
  San Mauro T.se (HQ = the SpacePark, >11,000 sqm, /spacepark/our-home); 744 North Dr Ste B, Melbourne FL (Census street
  match); "744 16800 Valley View Drive, La Mirada, CA 90638" (site typo; Census only matched "16800 Valley View AVE", so La Mirada
  is pinned at city centre from en.wikipedia, address kept as the site gives it). Product: HAWK platform (/products).
  Employees: join-us page counter is JS-rendered (blank), so null.
- Hydrosat (Washington, DC; spacecraft). Re-checked per TASK. Criterion 3: Payload 15 Jan 2026 "$60M Series B" led by Hartree
  Partners, Subutai Capital Partners and Space4Earth. hydrosat.com/contact: Hydrosat USA 1250 Connecticut Ave NW Suite 700-09
  Washington DC and 5441 Avenida Encinas Suite A Carlsbad CA (both Census street matches); Hydrosat Europe 15 rue Bender
  L-1229 Luxembourg (city pin, known_pins) and Agro Business Park 10, 6708 PW Wageningen (city pin, en.wikipedia). Founded and
  founders not stated on pages read (en.wikipedia /wiki/Hydrosat 404) -> null/[]. Products from Payload (VanZyl sats, Osiris,
  Nyktos MWIR) and site (IrriWatch, Discovery Platform).
- SatVu (London; spacecraft). Lead from Payload REST search. Payload 18 Feb 2026: raised GBP 30M ($40.7M), "The round brings
  SatVu's total equity financing to GBP 60M ($81.4M)" -> funding_usd_bn 0.0814; satellitevu.com/about: "GBP 60m raised to date",
  "Founder and CEO Anthony Baker"; JSON-LD address 5th Floor, County Hall, Belvedere Road, London SE1 7PB (postcodes.io SE1 7PB,
  quality 1). Founded year not stated on pages read.
- XTEND (Tampa; defense_tech). Was rejected in waves 1/17/20 (scope at the time; no headcount/total). Now: xtend.me footer
  "XTEND AI Robotics (NYSE: XTND)" Q3 2026 earnings call -> criterion 1, funding_note "Listed on NYSE (XTND)."; xtend.me/contact
  "Headquarters Tampa, Florida, USA; Global Operations United States, United Kingdom, Latvia, Singapore, Israel" (no cities or
  addresses beyond Tampa; Tampa pinned at city centre from known_pins). xtend.me/careers (own page, read 2026-12-21) lists 11
  Tampa and 7 Tel-Aviv postings -> Tel Aviv office added (city pin, known_pins); Swindon, UK has only 1 posting (not pinned). roboticsindustrymonthly.com (Jul 2025): $70M
  Series B, "new headquarters and manufacturing facility in Tampa", "Founded in Israel". Atlas Aerospace (held) already names
  parent "XTEND", so this record fills that parent.
- Advanced Navigation (Sydney; propulsion_systems as navigation avionics sold to others). Lead from Payload REST search.
  Payload (18 Mar 2026) and own /about page: US$110M Series C led by Airtree, Quadrant PE and the NRFC (criterion 3).
  /about: "Chris Shaw CEO & Co-Founder", "Since 2012" -> founded 2012, founders ["Chris Shaw", "and others"]; HQ Level 12,
  255 George Street, Sydney (city pin, known_pins; no official AU geocoder in the brief). Products from the site menu
  (Boreas, Certus, Motus, GNSS Compass) and Payload (LUNA).

## For a human to check
- Advanced Navigation scope: PNT/inertial navigation for defense, maritime, space and autonomous vehicles (also mining);
  Payload says "in many cases focused on terrestrial operations". Category propulsion_systems (avionics) is my call; drop it
  if navigation sensors are judged outside aero scope. It may also fit the tech/semi datasets (not checked there).
- XTEND listing: the NYSE: XTND line comes from the own-site footer (earnings-call banner); a web-search summary tied it to a
  2026 merger with JFB Construction Holdings (not read; aggregator pages not used). Headcount figures in search results
  (150 to 270) came from ynetnews (robots-denied to us) and aggregators, so employees stay null.
- Argotec also lists an office at the European Astronaut Centre, Linder Hoehe, 51147 Cologne (ESA facility): not pinned
  (office inside a space-agency site); add if judged fine.
- Hydrosat HQ: the contact page lists Hydrosat USA (DC first, then Carlsbad) and Hydrosat Europe; DC chosen as HQ.
- Sceye: web search summary says "about 50 people" (circa 2022) and a 2020 plan for 140 New Mexico jobs; "about 50" was
  judged below the bar for Rotor last wave, so rejected. HQ per sceye.com: 50 George Applebay Way, Building 200,
  Moriarty, NM 87035; founded 2014 (Payload). SoftBank five-year HAPS deal (Payload, 3 Nov 2026).

## Rejected (rejected.tsv, 10 rows)
Sirius Aviation (robots no answer), Kapta Space ($30M total), Letara, LiveEO (EUR 28M+ round, no total/headcount), Sceye,
Tetra Aviation (small team, no figures), Antaris ($28M), PAVE Space ($40M), U-Space (EUR 24M), DZYNE Technologies (part of
Ondas Sentinel; Ondas site denies us).

## Sources and reliability
- Payload WordPress REST search (payloadspace.com/wp-json/wp/v2/posts?search=...): reliable, robots allow; its 2024-2026 USD
  50m+ raise headlines are now exhausted (every remaining one is held, rejected, a fund or a contract).
- DefenseScoop WordPress REST search works (robots allow); breakingdefense.com REST answers 401 (auth required): not used.
- Firms' own sites (argotecgroup.com, hydrosat.com, satellitevu.com, xtend.me, advancednavigation.com, tetra-aviation.com,
  dzyne.com, sceye.com, live-eo.com): good. www.sirius-aviation.com robots gave no answer (stayed away).
- Companies House search for "Satellite Vu" only returned GLOBAL SATELLITE VU LTD (10163800, small-company accounts, no
  iXBRL link): not used (same-name risk; not needed once Payload's total was found).
- Census geocoder and postcodes.io: fine. en.wikipedia: 5 requests (Argotec, Hydrosat 404, San Mauro Torinese, Wageningen,
  La Mirada), no 429s.

## Not reached
- Founded year for Hydrosat and SatVu; Argotec and XTEND headcounts; XTEND sites in Latvia (its Atlas unit, held), Singapore, UK.
- Hoverfly Technologies ($20M Series B, Oct 2025, prnewswire): not checked for a total; probably below the bar.
- Older leads remain dead ends (VMZ Sopot, STM, magniX, Vulcanair, Condor, Dedrone: see prior-rejected).
- Defense-tech (non-space) USD 50m+ raises: DefenseScoop titles are mostly contracts; a better bulk source is still needed.

Finished 05:30 UTC. dl/ holds only the robots.txt cache (no raw page downloads were saved).
