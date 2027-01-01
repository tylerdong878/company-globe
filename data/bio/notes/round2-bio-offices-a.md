# wave 54, bio_offices_a: notes

Every request went through tools/t.py. No web searches used.

## Workday location facets (read 2026-12-29, t.workday, one page each)
- Worked and written to review.jsonl: Pfizer (pfizer.wd1/PfizerCareers, 546 postings), Thermo Fisher (thermofisher.wd5/
  ThermoFisherCareers, 3,073), IQVIA (iqvia.wd1/IQVIA, 1,752), Regeneron (regeneron.wd1/Careers, 696), CSL
  (csl.wd1/CSL_External, 162; company facet: CSL Behring, Seqirus, Plasma, Vifor only), Lonza (lonza.wd3/Lonza_Careers, 535),
  BMS (bristolmyerssquibb.wd5/BMS, 632; tenant is "bristolmyerssquibb", not "bms" as wave 53 tried).
- Rule used: a city counts with 2+ postings at a named site; "Remote", "Field-based", "Any Pfizer Site" and WeWork
  entries skipped. The firms' own sites refused us in wave 53 (pfizer.com, bms.com, lonza.com, regeneron.com, csl.com),
  so the board link could not be confirmed from their sites; each board is the firm's own Workday tenant, so every
  posting is the firm's (90% rule).
- Not used: Novartis (novartis.wd3/Novartis_Careers gives country facets only, also when filtered by country);
  Danaher (danaher.wd1/DanaherJobs: state facets only, and postings are its operating companies', which the
  subsidiary rule keeps off Danaher's record); Labcorp (labcorp.wd1/External: city facets work, but many are patient
  service centres and some Labcorp drug-development sites are preclinical/animal sites (sensitive-site rule), so I left
  it for a human or a site-by-site check). Wrong tenant/site (422/404/0): bms/BMS, bayer/Bayer_Careers, teva/TEVA,
  alkermes/Alkermes, jazzpharma/JazzCareers, exelixis/Exelixis, amneal/Amneal, exactsciences/Exact_Sciences (0 postings).

## Borderline calls for a human
- BMS: "Princeton - NJ - US" (133 postings) not added: our HQ is Lawrenceville and BMS's Lawrence Township campus
  uses a Princeton mailing address, so it is likely the same site. "Indianapolis - RayzeBio" not added (RayzeBio is a
  BMS subsidiary brand; subsidiary rule). Houston, San Francisco, Pittsburgh (4-5 postings) left out as likely field roles.
- Pfizer: "United Kingdom - Walton Oaks" (17) not added because the facet gives no town name.
- CSL: Holly Springs NC (Seqirus, 4) left out because I could not confirm its containment level; plasma collection
  centres (Brownsville, Hidalgo, North Miami) are not offices. Glattbrugg (CSL Behring) and Opfikon (CSL Vifor) are
  merged as Opfikon (Glattbrugg is part of Opfikon).
- Lonza: "CN - Nansha" pinned as Guangzhou (Nansha is a district of Guangzhou); "SG - Tuas" pinned as Singapore.
- IQVIA: US entries without a country suffix (Chicago, Dallas, Phoenix, Seattle) look like field territories and were
  skipped; office-coded US entries (Parsippany, Carlsbad) kept.
- Regeneron: Sleepy Hollow is a separate village next to Tarrytown (HQ); kept as its own pin. "RENSS - ..." entries
  merged into Rensselaer.

## Later finds (2026-12-29)
- Sartorius: sartorius.wd3/SartoriusCareers (217 postings, location facets). 14 sites added. Left out: "Mohamdia" (Tunisia;
  no coordinates on the Wikipedia page I tried, "Mohamedia"), Royston and Stonehouse (UK; each name matches two English
  towns, facet gives no county), "San Francisco Bay Area", and all "Home Office" entries. Aubagne is Sartorius Stedim
  Biotech's base; it is on the parent's own board, so it is pinned on Sartorius.
- Natera: Greenhouse board "natera" (204 postings; all 204 name Natera, so the 90% rule holds although natera.com
  refused us). San Carlos added (44 postings). Pleasanton (3) and the many 1-2-posting cities look like field roles.
- Vaxcyte: Greenhouse "vaxcyte" (37 postings, all name Vaxcyte): 6 on-site postings in Visp, Switzerland (QC/QA,
  MSAT roles for external manufacturing). A human may want to confirm that Vaxcyte has its own office in Visp and is not
  only placing staff at Lonza's Visp plant.
- ImmunityBio: nant.wd5/ImmunityBio (linked from immunitybio.com/careers/; hiring-company facet 100% ImmunityBio).
- Amneal: Oracle Recruiting site CX on hcfa.fa.us2.oraclecloud.com (linked from amneal.com/careers/); the other
  linked site (KashivUSCareers) is Kashiv's and was not used.
- Same-name traps rejected: Greenhouse "kodiak" is Kodiak Robotics (Lancaster/Kermit/Odessa TX), not Kodiak Sciences;
  Greenhouse "protagonist" (3 postings in Washington DC) is not Protagonist Therapeutics.
- Small-biotech boards with no new city (HQ only or field roles only): Altos Labs, Septerna, Tango, Stoke, Cogent,
  Mirum, Roivant, ReCode, Travere (travere.wd1/TravereCareers), Axsome (field sales roles in many cities).
- Not usable: STADA (jobs.stada.com is a SuccessFactors page that renders its list in JavaScript); STADA, Teva and
  Novo Nordisk location pages list countries only; Celltrion's directions page lists only Incheon sites (already
  held); Fosun Pharma's contact page has no site list; almirall.com answered a bot check (refused, not retried);
  Viking's board is on recruiting.paylocity.com (www.paylocity.com is barred; I left the whole domain alone);
  Xencor's BambooHR list answered a redirect; Exact Sciences' Workday (exactsciences.wd1/Exact_Sciences, linked from
  careers.exactsciences.com) returned 0 postings.
- Wikipedia: about 40 page requests at 3 s spacing, no 429s.
- Jazz: careers.jazzpharma.com (Radancy) city facets, 63 postings. Durham NC (5) and San Diego (4) left out as
  possibly field roles; a human could check. Sittingbourne (2) is the former GW Pharma production site.
- Teva: www.careers.teva/search-jobs is robots-denied for us.

## Not reached
Bayer, Fosun Pharma, STADA, Novo Nordisk, Teva, Novartis, Labcorp, Danaher, Eurofins (its boards are on SmartRecruiters,
which is barred), Kyowa Kirin, Hisamitsu, Nippon Shinyaku, DiaSorin, Eppendorf, Apotex, Aurobindo, Ipca, Zydus, Hypera,
Square Pharmaceuticals, Hanmi, ABL Bio, LigaChem, SK bioscience, Voronoi, RemeGen, ALK-Abelló, BioArctic, Servier,
Madrigal, Alkermes, Arrowhead, Rhythm, Exelixis (refused site), BioNTech, Qiagen, Zealand (refused sites), and the
small private biotechs at the end of targets.tsv.

Raw downloads (page text, saved HTML, raw API replies) were deleted after parsing; work/ keeps only my scripts and
work/wikipins.json (city-centre coordinates with their Wikipedia URLs).
