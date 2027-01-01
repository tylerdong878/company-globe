# figures agent (aero round 2): headcount and founding years

Output: `review.jsonl`, 46 update records (40 `employees`, 9 `founded`) for the 164 firms in `targets.tsv`.
`python ../check.py review.jsonl aero` reports 0 issues. Each record's `reason` names the page and the date of the
figure, or the date the page was read (2026-12-07/08) when the page gives no date.

## Sources and how reliable they were

- **Firm sites (most records).** A script (`lib/site_scan.py`) read each firm's home page plus up to 5 about, company
  and careers pages, then ran a second, deeper pass. Every value is copied from a phrase on the firm's own page
  ("approximately 121,000 employees", "2,000+ employees"). Figures given with a "+" or "over" are stored as the
  stated number. Some of these are rounded marketing figures without a date.
- **Annual reports and CSR reports I read myself (pdftotext):** L3Harris 2025 AR (45,000, 2 Jan 2026), Howmet 2025
  AR (25,430, end of 2025), Teledyne CSR 2024 supplement (14,900).
- **German Wikipedia citations** to firms' own reports, cited directly rather than Wikipedia: Palantir FY2025 10-K
  on investors.palantir.com (4,429), Northrop 2024 AR on cdn.northropgrumman.com (97,000, end of 2024; I didn't fetch
  it because robots.txt bars us from www.northropgrumman.com), Intuitive Machines 2024 AR (435, 31 Dec 2024, before
  the Lanteris acquisition). I re-read Rheinmetall's and Pilatus's pages myself. They now say about 38,000 and over
  3,500, against 34,000 and 3,678 in de.wikipedia, and I used the pages' current figures.
- **Companies House** (iXBRL accounts; the PDF scans have no text layer): Open Cosmos group accounts for 2025 give
  an average of 164; Cambridge Aerospace Ltd (15935962, SIC 30300) was incorporated 4 Sep 2024 and averaged 45 in
  the period to 30 Sep 2025. I matched Cambridge Aerospace on name and SIC code only; please confirm.
- **English Wikipedia infoboxes were almost no use.** Most headcounts have no citation. The rest cite www.sec.gov,
  LinkedIn, TechCrunch, Forbes or Revelio Labs (an estimate built from LinkedIn data), so I left them all out.
- **data.sec.gov XBRL** `dei:EntityNumberOfEmployees` isn't tagged by these filers (404). It's a dead end.

## Borderline calls for a human

- Lockheed Martin: the page gives both "Approximately 121,000 employees" and "123K employees worldwide". I used 121,000.
- Kongsberg Gruppen: the firm page says more than 7,500. The uncited en.wikipedia figure is 14,629 (2024), perhaps from before the Kongsberg Maritime spin-off.
- MBDA: the firm's pages say 18,000, over 22,000 and nearly 22,000. I used 22,000, from the governance page.
- TKMS: 9,700 includes temporary workers.
- Apex: "over 400 engineers and builders" comes from its Factory 2 page.
- **Bombardier: not written.** Search extracts of its 2025 Financial Report and Annual Information Form give 18,900
  (31 Dec 2025, including contractual and inactive staff). The employee overview page gives 18,919 headcount and
  18,043 employees. The PDF served us a bot wall, so I couldn't confirm any of these.
  Sources: https://bombardier.com/en/Bombardier-2025-Financial-Report-en.pdf?attachment= and
  https://bombardier.com/en/sustainability/social/employee-overview
- **Dassault Aviation: not written.** A search extract of the 2025 annual financial report gives 15,024 at the end
  of 2025 (14,838 without Dassault Reliance Aerospace), but pdftotext got no text from the file, so I couldn't confirm
  it. Source: https://www.dassault-aviation.com/wp-content/blogs.dir/2/files/2026/03/2025.12_Rapport_Annuel_v11.03.26_EN.pdf
- Quantum Systems: its US careers page says "over 400 talents", which looks old for a firm of its size, so I didn't write it.
- Shield AI: its leadership page says "grew to 1,000 teammates" in a past-tense bio, so I didn't write it.
- Colt CZ: cs.wikipedia cites the 2023 annual report for 2,087, but the uncited figure is 3,952 (2025), so I didn't write it.
- AeroVironment: de.wikipedia cites the 2023 annual report for 1,254, which predates the BlueHalo merger, so I didn't write it.
- Diehl Defence (founded): en.wikipedia's text says "established in 2004" with no citation. The firm site is barred by robots.txt.
- Kraken Technology Group Ltd (13099283, incorporated Dec 2020 as Kraken Marine Group) is a holding company with 0
  employees. I didn't use it as the founding year without the firm's own confirmation.
- Uforce Global Ltd (16172901) was incorporated 9 Jan 2025 (SIC 64202 holding company). I didn't use it: the match
  to our Uforce is not confirmed.
- Williams International's about page shows template text ("35 Amazing employees", lorem ipsum), so I ignored it.

## Blocked or skipped (not worked around)

- **robots.txt bars us:** northropgrumman.com, hexcel.com, ramon.space, new.diehl.com (Diehl Defence), and
  divergent3d.com and dorbit.space (no answer to the robots.txt request).
- **Bot walls or 403:** edgegroup.ae, he360.com, iridium.com, gilat.com (307), heico.com and vertical-aerospace.com
  and sierraspace.com (202 challenge), iai.co.il and rafael.co.il (247), hondajet.com, transdigm.com subpages, the
  Bombardier report PDF.

## Not reached (still missing after this pass)

- Employees, listed: Kratos, AeroVironment, Colt CZ, Woodward, Moog, TransDigm, HEICO, Hexcel, Astronics, Ducommun,
  Magellan, Figeac, Archer, Planet, Spire, BlackSky, EchoStar, Telesat, Virgin Galactic, Sidus, Gilat, HawkEye 360,
  Iridium, Momentus, Voyager, York, Eve, Vertical, Bombardier, Dassault, IAI, Rafael, EDGE.
- Employees, private: most venture-backed firms (Saronic, Hadrian, Zipline, Skydio, Castelion, Epirus, Anduril-type
  firms) don't state a headcount on their sites.
- Founded: Diehl Defence, Viasat, Mercury, Karman, BlackSky, Sidus, Harmattan AI, CHAOS, Alta Ares, Gallatin, Xona,
  Zeno Power, Electra, Firehawk, Heaviside, Hubble, Northwood, PDW, Smack, Aalyria, Agon, Allen Control Systems,
  Beyond Gravity, Fortem, H55, Hypersonica, Kraken, MD Helicopters, Parry Labs, Ramon.Space, Scout AI, Star Catcher,
  Stark, Uforce, Venus.
- The next agent should try each listed firm's own annual report PDF on its investor site. Those hold dated
  headcounts; the about pages mostly don't.

## Files

- `lib/` holds the scripts (t.py copy, site_scan, wiki_scan, wiki_intl, found_scan, ch, add, from_site).
- `site.json`, `site2.json`, `found.json`, `wiki2.json` and `wiki_intl.json` hold the snippets the records were taken from.
- Raw downloads (`dl/`) are deleted.
