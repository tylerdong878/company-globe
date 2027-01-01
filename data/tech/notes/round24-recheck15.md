# Wave 30: tech_recheck15 (continuing wave 29's tech_recheck14)

## Result
- raw.jsonl: 4 records (Talabat, Dassault Systèmes, Rippling, Airtable); check_raw_tech.py: 0 issues.
- review.jsonl: 2 lines (Ellucian + Malvern PA; ActiveCampaign + Florianopolis, Krakow); check.py tech: 0 issues.
- rejected.tsv: 6 lines (Trip.com Group and Pennylane unsettled; GitLab, Etsy, Lyft under the bar on what was read; Gusto site 403).
- 2 of 4 web searches used (Rippling Series G; Bending Spoons/Airtable). Started 08:06 UTC, deadline 08:22 UTC.

## Sources and reliability
- Talabat: its own 2025 Integrated Annual Report on ir.talabat.com (robots allows; PDF downloaded as bytes, parsed with pdftotext, deleted). Investor-contact block: 'talabat Holding PLC talabat HQ, Office B06 City Walk Al Safa Street P. O. Box No. 36728 Dubai'. The registered address is in ADGM, Abu Dhabi (Sky Tower, Al Reem Island): HQ written as Dubai (operating head office), registered office noted only in sources.
- Dassault Systèmes: www.3ds.com/about/company (robots allows): '25,000 Employees Worldwide', Paris Campus in Vélizy-Villacoublay is global HQ, Boston Campus in Waltham MA, Shanghai Pudong office. HQ street pin from IGN Géoplateforme (housenumber match, score 0.96). Wikipedia infobox for founded 1981, founder Francis Bernard, Euronext Paris DSY, parent Dassault Group.
- Rippling: own blog post on the May 2025 Series G ('values the company at $16.8 billion'), SiliconANGLE 9 May 2025, rippling.com/careers ('6 k+ Global employees', '$1.4 B+ Raised to date', SF and Bengaluru offices), Wikipedia infobox (founded 2017, founders).
- Airtable: Bending Spoons' investor newsroom (4 Aug 2026 agreement: EV $1.285bn, implied equity value about $2.25bn; 4 Sep 2026 completion, 100% all-cash), Wikipedia infobox (founded 2012, founders, One Front Street HQ, former name Formagrid). Wikipedia's $11bn (Dec 2021) valuation ref was not checked and is not used.
- Malvern PA pin: en.wikipedia.org/wiki/Malvern,_Pennsylvania (40.03444, -75.51444). Florianopolis and Krakow: known_pins.tsv rows (spelled without diacritics there, so the review lines use those spellings).
- Blocked/unusable: investors.trip.com 403; group.trip.com is a script app with no readable text; gusto.com 403.

## Borderline calls for a human
- Talabat: HQ Dubai from the annual report's 'talabat HQ' contact address; the listed holding company is registered in ADGM, Abu Dhabi. Pin is the known_pins.tsv row 'Dubai, Dubai' (25.0743, 55.1886), which sits west of the city centre; the blank-region Dubai row (25.2048, 55.2708) is nearer the City Walk address. Only the HQ office written (no page read named other offices).
- Dassault Systèmes: offices only the three named on its About page (HQ, Waltham, Shanghai); its office finder was not read. Products only '3DEXPERIENCE' (the named platform on pages read). tag 'plm' is not in the schema's example list.
- Rippling: employees left null ('6 k+' is a floor). funding_usd_bn 1.4 is from '$1.4 B+ Raised to date' on its careers page (a floor, undated). Founded 2017 per Wikipedia.
- Airtable: qualifies through the Aug 2026 sale at about $2.25bn implied equity value (a share sale since 2021); now a Bending Spoons subsidiary (parent set). Founded: Wikipedia 2012 vs Howie Liu's 'When we founded Airtable in 2013' in the Bending Spoons release; 2012 written. employees null (none read). US Census geocoder missed 1 Front St, so city pin with the street in address. tag 'no_code' not in the example list.
- GitLab/Etsy/Lyft: rejected on employees under 5,000 and no market-cap source read; GitLab's market cap may have passed USD 10bn in early 2025, so a human could revisit with a source that states it.

## Not reached
- Trip.com Group (needs HKEX annual report for employees), Monday.com, Krafton, Dassault's office finder, Rippling's other offices, Pennylane (needs its HQ city and a traced source for the EUR 3.5bn Jan 2026 valuation), Alan (en Wikipedia 404), PhonePe, Razorpay, Toss, Ripple, Tanium, Gong. UKG and McAfee left alone as before.
- Scripts: w1.py-w11.py (fetches via tools/t.py), wr1.py-wr4.py (write records), s1.py (name screen vs known_*.tsv). dl/ holds only robots files (dl/tb emptied).
