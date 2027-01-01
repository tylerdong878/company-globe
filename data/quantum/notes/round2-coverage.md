# Quantum coverage (wave 8): notes

10 records in `raw.jsonl` (check_raw: 0 issues) and 64 rejections in `rejected.tsv`. That is well short of the 30 aimed for.
Most enabling-tech, sensing, QKD and PQC firms that round 1 had not covered fail the notability rule: they have small
rounds and state no headcount. The coordinator called a wrap-up before a second discovery pass.
Scripts are in `scripts/` (s1 is the title scan, s3 checks sites, s4/s6/s7/s8 fetch posts and details, build.py writes the
records). Page-text extracts were deleted after parsing. `dl/tqi_titles.jsonl` (titles and excerpts only) and
`dl/geo.json` are kept.

## Sources and reliability
- **The Quantum Insider** WordPress REST API (robots allow it; 10 s crawl delay honoured): this was the main discovery
  tool. I scanned 1,269 post titles since 2024 (searches for raises, Series A/B/C, seed, secures, funding, IPO, listing,
  acquires), then fetched the full text of candidate posts. It is reliable for press-release facts such as rounds,
  listings, founders and HQ city. Many posts are reprinted press releases.
- **Firms' own sites** through `tools/t.py`: imprints for NVision (Ulm) and Aqarios (Munich), ZuriQ's about page and job
  page (Zurich location), and EPB Quantum's contact and about pages.
- **GLEIF API** (bracket-encoded query): registered HQ addresses for Creotech Quantum (Warsaw), Quantum X Labs Inc. (Tel
  Aviv) and Aqarios Quantum Technologies AG.
- **nasdaq.com press release**: EigenQ's June 2026 release has the dateline "AUSTIN, Texas", so its HQ is set to Austin
  at city level with medium confidence.
- **stockanalysis.com company profile** (found by web search 2 of 2): QTREX's address (2 Ha-Tidhar St, Ra'anana) and its
  2018 incorporation.
- **Coordinates**: every pin is a city centre from that city's English Wikipedia page. The Census geocoder matched EPB's
  "10 W M.L.K. Blvd" only to "10 E M L KING BLVD", which is not an exact street match. I therefore used a city pin and
  kept the address.

## Blocked or unreachable (stayed away)
- robots.txt gave no answer for creotechquantum.com, quantumxlabs.com, bosch-quantum-sensing.com,
  quantum-industries.com, quemix.com and zuriq.ch. eigenq.com and m2lasers.com disallow our agents.
  liquidinstruments.com returned 403. As a result, Creotech Quantum, Quantum X Labs, Taiyi Quantum and Bosch Quantum
  Sensing have `website: null`, because I could not confirm a domain.
- My guess at Taiyi Quantum's domain (taiyiquantum.com) returned 200 on every path with no content, so I did not use it.

## Borderline calls for a human
- **QTREX Quantum**: renamed from Inspira Technologies, a medical-device maker, in May 2026. Its stated focus is
  additively manufactured electronics for quantum infrastructure, but the medical business continues. Its own CEO said it
  had entered quantum computing less than two months before (The Quantum Insider, 2026-09-24). It is included under
  criterion 1. Drop it if quantum is not yet its main business.
- **EigenQ**: included on its ~$45M convertible-note financing (2026-09). The Nasdaq SPAC merger (EIGQ) had not closed as
  of 2026-12-04. Category `sensing_networking` (post-quantum cryptography and QRNG), as for Arqit and PQShield.
- **EPB Quantum**: a named quantum unit of EPB, Chattanooga's municipal utility (state-owned companies are in). I filed
  it as `software`/`cloud_access` because the pages I read describe computing access and education. It is widely known
  for its quantum network, which would make it `sensing_networking`, but no page I read said so. Confidence low.
- **NVision**: `sensing_networking`, because POLARIS (MRI hyperpolarisation) is its commercial product. It announced a
  move into photonic quantum computing with its Series B. It is also building molecule-based qubits.
- **Quantum X Labs**: a Nasdaq-listed holding company (formerly Viewbix) with a portfolio of quantum subsidiaries. I
  categorised it as `sensing_networking` (navigation and clocks).
- **ZuriQ** employees = 18, from "grown from four people to eighteen" (The Quantum Insider, 2026-07-28).
- **Taiyi Quantum**: funding_usd_bn 0.14 comes from the stated cumulative "above RMB 1 billion, approximately $140
  million" (The Quantum Insider, 2026-10-14). It says "nearly 50" staff, so employees is null. The founders are the two
  named co-founders plus "and others".
- **Bosch Quantum Sensing**: a JV in which Bosch leads and Element Six holds 25%. Parent is set to "Bosch". The HQ
  (Ludwigsburg) and founding year (2022, as the in-house startup) come only from The Quantum Insider (2025-04-07).
- **New evidence on candidates rejected in round 1** (not re-checked, as TASK.md says). A human may want to reopen:
  - **QuantumDiamonds** raised EUR 91M (The Quantum Insider, 2026-07-09).
  - **QNu Labs** raised INR 200 crore, about $21M (2026-09-09).
  - **SEEQC** raised $30M (2025-01-14).
  
  All three appear to meet criterion 3 now.
- **Q-Factor** (Israel, neutral atoms, $24M seed 2026-04) qualifies, but I found no HQ city or website, so it is in
  rejected.tsv.

## Not reached
- I did not fetch The Quantum Insider's list articles ("Top Germany Quantum Technology Companies in 2026", the global
  landscape list of 2025-09-23, and the China investment article of 2026-04-06), because my searches returned other
  posts. They are the best next source for more candidates, including Zhongke Qingneng and YOFC's quantum unit.
- Japan, Korea and India produced no new qualifiers in the sources read. Korea's KQC is awaiting a SPAC merger (H1 2027),
  and SDT was rejected earlier.
- I found no founders for NVision (beyond its CEO), EigenQ, Creotech Quantum, Quantum X Labs, QTREX or Aqarios, and no
  founding years for NVision, ZuriQ, EigenQ, Creotech Quantum or Quantum X Labs.

## Process
- Web searches: 2 (EigenQ HQ, QTREX HQ). I launched background jobs once each: PIDs 2733, 3360, 4084, 6012 and 6841.
  All exited on their own, and none was running at the end.
