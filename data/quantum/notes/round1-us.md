# quantum_us (wave 7): notes

26 records in `raw.jsonl` (checker: 0 issues), 78 rejections in `rejected.tsv`. Fetched 2026-12-14.
Scripts are in `scripts/`. Parsed extracts are in `dl/` (wiki.json, sites.json, boards.json, finsmes_bulk.json, geo.json).

## Sources and how reliable each was
- **Firms' own sites** (about, contact and home pages, JSON-LD): the main source for HQs, addresses, founders, products and listings. Reliable.
  - Blocked by robots or unreachable: psiquantum.com (disallowed), strangeworks.com (disallowed), qunnect.com (robots did not answer), zapata.ai (did not answer),
    01quantum.com (robots 522), projecteleven.com (disallowed), qrypt.com (403). I did not fetch them.
- **Wikipedia** `/wiki/` pages: infoboxes and article text for founders, founding years, HQs, listings and acquisitions (D-Wave's Quantum Circuits deal,
  Quantinuum's June 2026 IPO, D-Wave's July 2026 move to Nasdaq). I fetched the "List of companies involved in quantum computing..." page and took its 55
  US and Canada rows as candidates.
- **FinSMEs WordPress REST API** (excerpts only, no article pages): HQ city and round size for private firms. I read 590 posts for "quantum", "qubit" and
  single names. Reliable for round size and HQ city. It rarely states totals; Oratomic's $775M total is the only total used.
- **The Quantum Insider REST API** (robots allow it): listings (SEEQC's S-1, Quantum eMotion, SuperQ), Microsoft's Lyngby lab and Cisco Quantum Labs.
- **SiliconANGLE REST search returned 403** to every query this round, so I did not use it. BetaKit was never reached, because the REST script died
  after its output was cut off.
- **Job boards:** IonQ (Greenhouse, company_name IonQ), PsiQuantum (Greenhouse, company_name PsiQuantum), Maybell (Greenhouse, "Maybell Quantum
  Industries"), Rigetti and Atom Computing (Lever; the descriptions name the firm), Oratomic and SandboxAQ (Ashby; the descriptions name the firm).
  I counted a city as an office only with 2 or more on-site postings there, and skipped postings shared across several cities.
- **Geocoding:** US Census geocoder for street addresses (QuEra, Atom Computing, Infleqtion x4, SandboxAQ Tarrytown, BTQ New York and Portland).
  IonQ's 4505 Campus Drive and QCi's 5 Marine View Plaza got no Census match, so they have city pins with the address kept. NRCan matched Nord
  Quantique's "1950 Rue Roy" (a Street-type result whose title has the house number; I counted it as an address match). It found no house number for
  1QBit's West Pender address, so that is a city pin. Every other office has a city-centre pin from the city's English Wikipedia page.

## Borderline calls for a human
- **Infleqtion category:** set to `atoms_ions`. Its site presents computing (Sqale) and sensing (Tiqker clocks, RF) as equal lines, and I found no
  revenue split. Switch it to `sensing_networking` if its filings show sensing is larger.
- **D-Wave HQ:** the contact page lists the HQ as "Boca Raton, Florida COMING SOON" and Palo Alto as the current HQ. Wikipedia says the move is due by
  the end of 2026. I kept Palo Alto and left Boca Raton out, because it has not opened yet. On founders, Wikipedia's infobox also names a "Juan Nohandz",
  which looks like vandalism. I kept the four well-known names (Farris, Rose, Wiens, Zagoskin). D-Wave's JSON-LD says numberOfEmployees 500 and
  Wikipedia says 388 (2025, from SEC filings), so employees is null.
- **IBM Quantum HQ:** no fetched page names the unit's home site. I used Armonk, which is IBM's HQ and the city Wikipedia's quantum-company list gives
  for IBM. The research centre in Yorktown Heights is the more likely real base; a human should source it. Ehningen is included because Wikipedia says
  IBM put its first European Quantum System One at its German HQ there. The Poughkeepsie data centre is unsourced and left out.
- **AWS Center for Quantum Computing:** the only source is the Wikipedia list row ("Amazon, 2021, Superconducting, Caltech, Pasadena"). Its website
  field points to Amazon Braket.
- **Microsoft Azure Quantum:** categorised as `photonic_spin` (topological), as the schema says. Redmond is from the Wikipedia list and Lyngby from The
  Quantum Insider (2025-11-13: "the company's largest quantum site").
- **Cisco Quantum Labs:** included as a named quantum unit (Santa Monica, opened May 2025, per The Quantum Insider). Its website is the parent's
  homepage, because no Cisco page was fetched.
- **Atom Computing HQ:** the site footer (2026) gives 1901 Fourth St, Berkeley, but FinSMEs's December 2026 excerpt calls it "Boulder, CO-based", and
  most of its job postings are in Boulder. I kept Berkeley as HQ, with Boulder as an office.
- **SandboxAQ:** FinSMEs says Palo Alto; the JSON-LD on the firm's contact page gives 303 South Broadway, Tarrytown, NY, which I added as an office.
  No source found states a funding total (reports elsewhere put it near $950M+). Category `software`, as the schema lists it.
- **Photonic Inc.:** FinSMEs says Vancouver-based (2023, 2026). No street address was found (photonic.com/about returns 404). Funding total not stated.
- **Sygaldry Technologies:** the modality is not stated ("quantum-accelerated AI servers"), so `photonic_spin` (other modalities) is a placeholder, and
  tags are left empty. Its site headline says "Sygaldry raises $139M". FinSMEs gives a $105M Series A (April 2026). I put neither into the funding total.
- **1QBit:** included on Wikipedia's infobox figure of 100 employees (2019). I did not see the cited source, so employees is null. Confidence is
  low: the evidence is old, and the firm now also sells medical-imaging AI.
- **Project Eleven:** included on a $20M Series A (January 2026, FinSMEs). It does post-quantum security for digital assets, which is in scope only
  through the schema's `post_quantum_crypto` tag. Its site disallows crawling. Confidence low.
- **BTQ Technologies:** listed on Nasdaq and Cboe Canada (BTQ) per its footer. The site says "offices in Vancouver and Sydney" and lists eight
  cities. I picked Vancouver as HQ (the first named, and listed in Canada).
- **Qolab:** the HQ moves between sources: FinSMEs says Madison (2025-01), Los Angeles (2025-03) and Santa Barbara (2026-07). I used Santa
  Barbara, the latest. Madison is kept as an office, because the site lists two roles there. The founder list ends "and others", because the site
  only labels people as co-founders.
- **Quantum Computing Inc.:** the founding year is left null, because sources differ: the Wikipedia list gives 2001, and the site's copyright starts
  in 2018.
- **Xanadu:** its site says "350+ People", which is not an exact figure, so employees is null.
- **Employees are null for listed firms:** the figures I found (IonQ 1,132, Rigetti 140, D-Wave 388) trace only to SEC filings, which we can't use.
  Investor-relations pages were not reached.

## Not reached
- Funding totals for PsiQuantum, QuEra, Atom Computing, SandboxAQ, Photonic and Nord Quantique. The sources I could use give only single rounds.
- Quantum eMotion and SuperQ: both are listed and qualify, but I found no HQ city on the fetched pages.
- SEEQC: check whether its Nasdaq IPO (S-1 filed June 2026) completed. If it did, it qualifies: HQ is 150 Clearbrook Road, Elmsford, NY 10523, with
  sites in London (Cargo Works, 1-2 Hatfields) and Naples (University of Naples Federico II), per seeqc.com/contact.
- Intel's quantum group, Nvidia's quantum research centre, Montana Instruments, AOSense, evolutionQ, ISARA and Atlantic Quantum.
- Office lists for Google Quantum AI and AWS beyond their HQs.
