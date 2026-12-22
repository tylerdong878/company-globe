# hqaddr_ai5, wave 34 (started 05:14 UTC, deadline 05:50)

Odd-numbered rows of `targets.tsv` only (162 rows). 142 of them already had a prior-wave rejection; 20 were new.
Scripts in `scripts/` (all through the robots-aware `tools/t.py`, Python `-I`):
- `cr.py`: the 20 new targets plus 10 older ones in geocoder countries (GB, FR, CA, HK, EE): home, contact, privacy,
  terms, legal, imprint/impressum, about, mentions-legales and up to 10 sitemap-listed legal pages; JSON-LD
  PostalAddress plus country patterns (US street + ZIP, UK postcode, DE/FR postcode + city, CA postal code).
- `cr2.py`: new angle for the 58 odd US targets whose earlier rejections were "no address found": scans the **raw**
  page source (script data such as Next.js/Framer payloads included; earlier waves stripped scripts before matching).
  Only 2 hits (Normal Computing, Prodigal), so JS payloads are mostly a dead end too.
- `cr3.py`: same raw scan for non-US odd targets (IL, NL, SE, IN, AE, IT, SG, TH, CN) with HQ-city windows.
- `cr4.py` / `cr5.py`: guessed domains for three no-website targets; specific pages for Anduril, IBM Research,
  Hugging Face, Midjourney. `cr6.py`: "地址/Address" labels on CN firms' pages.
- `cr7.py` / `cr8.py`: second raw pass over the same US / non-US targets on 16-17 more paths (legal/privacy-policy,
  legal/terms, terms-and-conditions, terms-of-use, privacy-notice, careers, company, security, dpa, msa,
  mentions-legales, cookie-policy...). Found Inferact (MSA) and Zenity (job data embedded in its careers page).
- Companies House search (find-and-update.company-information.service.gov.uk) for Solve Intelligence and Agon.
- `w.py` writes records (asserts the geocoded point is within 30 km of the current pin); `rej.py` writes rejected.tsv.
Extracts in `dl/crawl*.jsonl`; no raw pages kept. Geocoders: US Census one-line (Public_AR_Current) and Japan GSI
address search. No Photon/Nominatim/OneMap/PDOK/DAWA. No web searches used.

## Results (review_ai.jsonl, 15 records, checker: 0 issues)
- Street level (precision address), Census exact match unless noted: Abacus.AI (1 Sutter St, SF; JSON-LD + terms;
  2.4 km from pin), Fiddler AI (550 California Ave, Palo Alto; Census matched "550 S California Ave"; 2.0 km),
  TENEX.AI (2407 Bee Ridge Rd, Sarasota, "Sarasota Headquarters" on the contact page; 4.6 km), Zest AI (3900 W
  Alameda Ave, Burbank; 3.3 km), Patlytics (30 W 24th St, NY; 3.6 km), Normal Computing (27 W 20th St, NY; 3.3 km),
  EdgeCortix (KDX Musashi Kosugi Bldg, 3-1200 Shin-Maruko Higashi, Kawasaki; GSI 番地-level match; 7.4 km),
  Inferact (660 Market St 5th Floor, SF, "principal place of business" in its MSA; 1.8 km).
- City precision, address text only (no approved geocoder): Tacto (Sandstraße 33, 80335 München), Synthflow
  (Kurfürstendamm 15, 10719 Berlin), Starship Technologies (Teaduspargi 8, 12618 Tallinn), X Square Robot (Chinese
  footer address, Nanshan, Shenzhen), Typhoon (SCB 10X) (18 Rutchadapisek Road, Chatuchak, Bangkok 10900),
  Denglin Technology (first-listed Suzhou Industrial Park address on its home page), Zenity (Azrieli Sarona Tower,
  121 Menachem Begin Road, 45th Floor, Tel Aviv; from job data embedded in its careers page).

## A human should check
- Patlytics: English terms (Last Updated 2026-10-28) give 30 W 24th St Fl 11; the undated Chinese-language terms
  still give 110 West 40th Street Floor 7 Suite 700. Used the dated English one.
- Fiddler AI: privacy policy gives 550 California Ave Suite 200, Palo Alto; its terms of use give a billing-dispute
  address at 275 Moffett Blvd, Mountain View (likely older). Used the Palo Alto one (our HQ city).
- Typhoon (SCB 10X): opentyphoon.ai's privacy notice is issued by SCB DataX Co., Ltd., not SCB 10X; the address is
  SCB DataX's "head office". Maybe our name/parent should reflect SCB DataX.
- Starship Technologies: the privacy notice calls Teaduspargi 8 the place the OÜ is "registered at" (also its
  Finnish entity's); recorded at city precision only.
- Definely: only address is the terms-of-use notice address for Defeyene Legal Solutions Limited, 19 Edenvale Road,
  Mitcham CR4 2DP; looks like a registered office on a residential street, so not used.
- Meta Superintelligence Labs: earlier waves deliberately skipped the parent's 1 Hacker Way / 1 Meta Way address;
  left alone (a division of Meta; whether to pin the parent campus is a human call).

- Solve Intelligence: Companies House gives SOLVE INTELLIGENCE LIMITED (15206817) at Enterprise House First Floor,
  2 The Crest, London NW4 2HN, a shared registered-office address in Hendon; not used as the HQ.
- EdgeCortix: an earlier wave rejected the Kawasaki address because our HQ was Tokyo; targets.tsv now says Kawasaki,
  so it was pinned.

## HQ city differs on the firm's own page (not moved)
- Prodigal: footer and privacy policy give 655 Castro Street Suite 2, Mountain View, CA 94041 (we have San Francisco).
- Midjourney: terms give takedown notices to 611 Gateway Blvd Ste 120, South San Francisco, CA 94080 (we have SF).
- TENEX.AI also lists an Overland Park KS office (10975 Benson Drive, Suite 400) on its contact page; not added
  (this task is HQ coordinates only).

## Blocked / dropped
- robots.txt: Lexroom, Rillet (rillet.com), Astrocade (astrocade.com) disallow; Nano-core Chip and West Lake Xinchen
  robots.txt unreachable, so stayed away.
- Casap: casap.com redirects to Orisha (French real-estate software): same-name trap; we hold no website for Casap.
- Anduril was skipped in the bulk raw scan; its /contact and /terms are 404 and /privacy-policy has no US address.

## Not reached
- About 55 US odd targets still show no own street address even in raw page source (list in rejected.tsv).
- Odd targets with no website in our data: All Purpose, Brahma AI, Fragment, Humble Robotics, Nevis (General
  Intuition is barred). Finding their sites needs web search, not allowed this wave.
- 17 standalone CN targets were raw-scanned (cr3.py, cr6.py): only X Square Robot and Denglin gave street addresses.
  Divisions of big groups (ByteDance Seed, Tencent Hunyuan, Qwen, inclusionAI, Meituan LongCat, Huawei Noah's Ark)
  were not tried: their only address would be the parent's (human call). Leju Robotics robots.txt unreachable.
- KR/IL/NL/SE targets: no approved geocoder, so only address text could be added; most gave no street address.
