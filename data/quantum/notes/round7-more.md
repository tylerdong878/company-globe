# Quantum more, wave 13 (quantum_more): notes

Stopped at the coordinator's wrap-up call (about 14:12 UTC). 1 web search used (of 3). Scripts in scripts/; page extracts in dl/s1-s4.jsonl (text snippets only, no raw pages saved; can be deleted). Background jobs s1 (PID 2093, finished), s2 (PID 2183) and s3 (PID 2693) were stopped by PID at wrap-up; s4 ran as a tool background task.

## Results
- raw.jsonl: new firms (see check_raw output in the final reply). Quantum eMotion: qualifies on its NYSE American listing (QNC; TQI 2026-02-20, homepage ticker). HQ 2300 Boul Alfred Nobel, Saint-Laurent (Montreal) and US subsidiary at 5270 California Avenue, Irvine, from its contact page. Montreal pin from NRCan (street and number, qualifier INTERPOLATED_POSITION; a human may prefer precision city). Irvine from the US Census geocoder (exact match). Founded year, founders and headcount not found (the about-us page has none). Category sensing_networking (QRNG plus PQC, like PQShield and Arqit).
- Sparrow Quantum (if written): EUR 21.5M Series A (TQI 2025-04-10), Series A total EUR 27.5M (TQI 2025-12-01). Founded 2015 by Peter Lodahl (TQI 2023-05-11, 2026-10-22). Address from its homepage footer (Nordre Fasanvej 215, Frederiksberg). City pin only (DAWA is barred). Category enabling_tech (photon-source chips and systems sold to quantum builders); photonic_spin is defensible. funding_usd_bn null because no source states total equity.
- Quantum Source: see below.
- review.jsonl: not written. Gap extracts reached before wrap-up add nothing new: BTQ products (QCIM, QSSN, QLU, OSS, Bitcoin-Quantum, MIMIQ) and Infleqtion/Diraq founders (Dana Anderson; Andrew Dzurak) we already hold; btq.com says only "Founded by a group of cryptography experts" with offices in Vancouver and Sydney.
- rejected.tsv: 9 lines (Wikipedia-list leftovers and TQI rounds below the bar).

## Sources and reliability
- Wikipedia list of quantum companies (en, 146 rows): only 4 names unmatched to our files and rejected_before (Aliyun, Qubrid, plus Nu Quantum and ORCA, which we hold).
- TQI WordPress REST (10 s crawl delay): reliable for press-release facts; searches "raises", "Series A/B", "funding round" since 2025-06 found no other unheld firm with a qualifying round.
- quantumemotion.com and sparrowquantum.com load without JavaScript; useful.

## Borderline calls for a human
- Sparrow Quantum: qualifies (EUR 21.5M Series A, TQI 2025-04-10; EUR 27.5M Series A total, TQI 2025-12-01) but no Frederiksberg pin was fetched before wrap-up; record not written.
- Fortaegis ($50M, TQI 2026-09-14): check whether its chip-based security is quantum (PQC/QRNG) as main business.

## Not reached
- Quantum Source record if not written above (needs HQ page and website confirmation).
- TQI "raises" pages 2-4 (rounds from 2024 to mid-2025): s3 was stopped before or during them; see s3.log.
- Programme member lists (QED-C, Quantum Delta NL, Q-NEXT, NQCC, Quantum Industry Canada, QuIC): not read.
- Gaps: most of targets.tsv. dl/s2.jsonl holds about/home-page extracts (founders, headcount lines, product links) for the firms s2 reached (BTQ, Pasqal, Infleqtion, Archer, QCi, CIQTEK, Diraq, Quandela and onward); Wikipedia infobox founders step not reached.

## Corrections after the build (supersede the lines above)
- Quantum Source WAS written to raw.jsonl. Rehovot HQ rests on the Eclipse portfolio jobs page (jobs.eclipse.capital; Eclipse led its Series A), which names Rehovot. A web-search summary also mentions a 2022 Business Wire release datelined Rehovot, but that page did not confirm Rehovot. website is null because no firm domain was confirmed (quantum-source.com is unrelated, per an earlier round). The Ness Ziona office from that page was left out (no pin fetched). Rehovot is a city-centre pin from English Wikipedia. Employees 45 is the firm's figure in its September 2024 Series A release (TQI). funding_usd_bn 0.077 comes from "total funding to over $77M".
- Sparrow Quantum was NOT written: English Wikipedia's Frederiksberg page returned no geo coordinate to the parser. A human or the next round only needs a city pin to add it. The facts are listed above.
- s3 had finished (DONE) before the kill. TQI "raises" pages 2-4 (2024 to mid-2025) are listed in s3.log. The rounds of USD 18m+ there were only skimmed: those seen (QuantWare, Quantum Machines, IonQ) are firms we hold, and Hitachi's is a fund.
