# Quantum fill, wave 12 (quantum_fill): notes

Stopped early at 11:16 UTC when the coordinator said to wrap up. 1 web search used (of 3). Checkers: review.jsonl 0 issues, raw.jsonl 0 issues.

## Process
- Every fetch went through tools/t.py, which checks robots.txt first. Background jobs, each launched once:
  - s1 (PID 1597): en/fr/de Wikipedia infoboxes for about 60 targets.
  - s2 (PID 1600): Greenhouse, Lever and Ashby slug probes for about 50 held firms.
  - s3 (PID 1774): TQI REST posts, tech.eu, qphox.eu and orcacomputing.com.
  - s5 (PID 2450) and s6 (PID 2828): TQI "Quantum Computing Companies in 2026" list (2026-12-15) and TQI searches.
  - s7 (PID 3067): ATS APIs found on firm sites.
  - s4a/s4b (PIDs 2441/2445): crawled targets' own about, careers and contact pages. I stopped both by PID at wrap-up, partway through the list.
- Scripts are in scripts/. Page extracts are in dl/*.jsonl (English text only) and can be deleted.

## Results
- review.jsonl: 6 records.
  - New offices from job boards: Atom Computing Copenhagen (Lever, 2), QuantWare Zurich (Ashby, 4 as secondary location), Riverlane Boston (Greenhouse, 5), IonQ Toronto (Greenhouse, 3 listed with Göteborg).
  - Quantinuum: Albuquerque 9, San Diego 4 and Arlington VA 2, from the EU Lever board linked from its site.
  - Aqarios founders: Michael Lachner "and others".
- raw.jsonl: 2 new firms. Both were rejected in earlier rounds and now qualify on rounds announced this week:
  - ORCA Computing: £32M Series B (TQI 2026-12-17).
  - QphoX: €25M ($29M) Series A (TQI and tech.eu 2026-12-16).
- rejected.tsv: 10 candidates from the TQI 2026 list that are below the bar or lack figures.

## Sources and reliability
- TQI WordPress REST: reliable for press-release facts.
- Firm sites: orcacomputing.com/about gives co-founders, "45 people", HQ address and the Austin office. qphox.eu gives founded 2021 in Delft, the address Elektronicaweg 10 and "46 Quantum experts globally".
- Job-board APIs: reliable for postings. The firm name was checked in the posting text.
- Wikipedia adds little. Most targets have no article. Infobox headcounts were left out: Quantinuum 450, Alice & Bob 110 and Zurich Instruments 168 are uncited or undated, and Quobly 100 (June 2026) is older than our 140. Quantinuum's Nasdaq listing (QNT) and Xanadu's (XNDU) are already in our data.

## Borderline calls for a human
- ORCA employees 45: the firm's own figure, below 50. ORCA qualifies on criterion 3, not on headcount. Founders are the two people titled Co-founder (Richard Murray, Josh Nunn) plus "and others". Its CFO bio mentions Canadian operations, but no Canadian city is named, so only London and Austin are listed.
- QphoX: employees 46 is the homepage figure "46 Quantum experts globally". Category is enabling_tech (transducers, optical control and cryogenic switch modules), though sensing_networking is defensible. Founder name spelled as TQI gives it ("Groeblacher").
- Quantinuum Arlington, VA may be the same site as our "Washington" office. Drop it if so.
- QuantWare Zurich rests on Ashby secondary locations only.
- Pins: every new office has a city-centre pin from English Wikipedia, reused from our datasets. No geocoder calls were made.

## Not reached
- s4 results were not fully reviewed. dl/s4_*.jsonl hold founder and headcount snippets and ATS links for the targets it reached:
  - Infleqtion uses Workable "coldquanta"; the widget API returned non-JSON.
  - Arqit uses Greenhouse EU "arqitlimited"; the API returned non-JSON.
  - Quandela's Workable board shows only Massy and Palaiseau, which we already hold.
- Still left from the targets list: founders for BTQ, Archer, CIQTEK, QCi, Quantum Brilliance (its page names a "CTO and Co-founder" without the name in the extract), Photonic, Maybell and others. Headcounts for Rigetti, Infleqtion and others. Universal Quantum and Quantum Motion accounts are image-only PDFs.
- Membership lists for QED-C, Quantum Delta NL, Q-NEXT and NQCC were not read, and neither was Wikipedia's list of quantum companies.
