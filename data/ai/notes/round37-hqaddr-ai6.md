# hqaddr_ai6, wave 34 (started 05:14 UTC, deadline 05:50)

Rows taken: the even-numbered data rows of `targets.tsv` (header not counted; data row 2, 4, 6 ... = 161 firms).
All fetches went through the robots-aware `tools/t.py`. No web searches, no Photon/Nominatim/OneMap/PDOK/DAWA.
Scripts in `scripts/`; extracts (no raw pages) in `dl/crawl*.jsonl` and `dl/census.json`.

## What was run
- `cr.py`: the 29 even-row targets no earlier round had touched (home, contact, about, company, privacy, legal,
  terms, imprint pages, then sitemap legal/contact pages; JSON-LD plus city-and-postcode windows).
- `cr2.py`: 44 even-row targets that earlier rounds left as "no street address" after only 7 pages (mostly CN,
  CA, KR, GB, AE, IL), with wider paths and sitemaps.
- `cr3.py`: 63 US targets, raw HTML (unescaped Next.js/JSON payloads) of home/privacy/terms/legal/contact for a
  US street address in the HQ city. Found only mailboxes (listed in rejected.tsv).
- `cn.py`: address-label scan (地址/주소/Address) of 15 CN/KR targets still without a hit: nothing.
- `tg.py`: guessed legal-page URLs for 9 large US firms (Perplexity, Groq, Crusoe, Labelbox, Instabase,
  Inflection AI, Gatik, DevRev, Turing.com): nothing (mostly 404).
- Geocoders: US Census one-line (Public_AR_Current), France IGN Géoplateforme (`data.geopf.fr/geocodage/search`),
  postcodes.io (looked up for Orbital Industries, record held back).

## Results (review_ai.jsonl, 18 records, checker: 0 issues)
- Street level (precision address), 11: Blue River Technology, Chef Robotics, Crosby, Hyro, Ketryx, Mithril,
  Primer, Replit, Sycamore, Tabs (all US Census exact matches, 1-4 km from the old pins) and Shift Technology
  (IGN housenumber match, 14 Rue Gerty Archimède, 75012 Paris).
- City precision with the firm's address recorded, 7: Hone (Census matched a different address), doubleAI (IL),
  Resistant AI (CZ), Rebellions (KR), OrionStar, Infinigence AI, Galbot (CN; addresses kept in Chinese as on the
  page).

## A human should check
- Mithril: the address is the copyright designated agent's ("Copyright Manager", 101 University Ave. #101, Palo
  Alto) in its terms of service; used as the HQ address.
- Sycamore: address comes from the notices clause of its terms (1881 Page Mill Road, Palo Alto).
- Primer: terms give Suite 200 in the contact block and Suite 400 in the opt-out clause, same building (244
  Jackson St); recorded Suite 200.
- Hone: hone.com's privacy policy is written by Mobius Labs Inc. (the controller it names), at 2 Embarcadero Ctr,
  San Francisco; check that Mobius Labs Inc. is Hone's legal entity. City pin kept.
- Resistant AI: Lazarská 8 is called the registered office and postal address in the privacy policy.
- Galbot: the address is the one the privacy policy gives for the legal entity 北京银河通用机器人股份有限公司.
- Orbital Industries (not written): privacy policy gives the UK registered office and UK postal address 10 John
  Street, London WC1N 2EB (Orbital Materials Ltd), and a US office at 360 N Sepulveda Blvd #2000, El Segundo.
  Not clear the London address is a working office; postcodes.io has WC1N 2EB at 51.522261, -0.115139 if a human
  accepts it.
- Fathom (not written): only 2261 Market Street #4156, San Francisco, an address earlier rounds found used as a
  virtual mailbox.

## Blocked / refused
- robots.txt no answer or deny: rinna, Telexistence (again), Prewave (503), Tabnine (502), G42, Xiao-i, Silicon
  Intelligence (guiji.cn), CloudWalk, ShengShu (vidu.com). servicenow.com answered 403 to every page (ServiceNow
  AI Research); perplexity.ai legal pages 403; devrev.ai 429 (not retried).

## Not reached / dead ends
- About 60 US targets: still no own street address after this round's raw-HTML pass; the only addresses found
  are mailboxes (2261 Market St, 548 Market St PMB, 169 Madison Ave STE, 712 H St NE PMB, Avery Ranch Blvd Box).
- CN targets (about 20) whose sites gave nothing on served pages; no approved geocoder anyway.
- CA targets (Waabi, LawZero, Mecka AI, Veeda AI, ServiceNow AI Research) and GB (Google DeepMind, SolveAI):
  no address on served pages or sitemaps. Isomorphic, Recraft, Ineffable, Leonardo.Ai, Firmus, Mindee keep the
  earlier rounds' rejections (registered-office/agent/regulator/Cedex addresses).
- Next idea: Companies House registered offices for the GB firms if a human accepts registered offices as HQ.
