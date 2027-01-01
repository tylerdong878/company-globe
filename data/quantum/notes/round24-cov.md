# Quantum coverage, wave 30 (quantum_cov3): notes

Started 08:06 UTC, deadline 08:22 UTC. All fetches through tools/t.py (robots-checked). Scripts in scripts/.

## Quantum Secure Encryption (formerly Scope Technologies), decided on criterion 1
- scopetechnologies.io and scopetech.ai both redirect to qse-corp.com (read 2026-12-20). The footer reads
  "© 2026 Quantum Secure Encryption Corp. · CSE: QSE"; the investors page says "2025 reports were filed under the
  company's former name, Scope Technologies Corp." and lists CSE: QSE, OTCQB: QSEGF, Frankfurt: VN80.
- Criterion 1 met: the whole site (home, products, platform) is post-quantum security plus QRNG entropy; no AI-only
  product line is presented any more. Category `software` (to match BTQ Technologies, another Vancouver PQC firm; Arqit
  is held as `sensing_networking`, so a human may prefer that for consistency).
- Offices from qse-corp.com/contact ("Where to find us"): QSE Global (HQ) 1000 - 1055 West Hastings St., Vancouver;
  QSE Vancouver 2109 - 4710 Kingsway, Burnaby. NRCan gave only street centroids (no civic-number match), so both are
  city pins (coordinates as in known_pins.tsv / en.wikipedia city pages).
- For a human: the contact page also lists "QSE Global (India)" at a housing-society address (C3/108, Rudraksha
  CSHLtd, Padmavati Nagar, Bolinj, Virar West, Palghar, Maharashtra), which looks like a residential flat; left out.
- No founding year, founders or headcount on the pages read (leadership page 404); left null/empty. Confidence medium.

## MatriQ (new, criterion 3)
- Lead from a web search on late-2026 quantum rounds. Dealroom News (2026-11-20, "Neutral-atom quantum startup MatriQ
  raises Series B, tops $140M in a year") and 36Kr's English article (eu.36kr.com/en/p/4077393088386184, read
  2026-12-20) both say Hangzhou MatriQ Computing Co., Ltd. closed a Series B of several hundred million RMB, its fifth
  equity round within a year, with total financing above 1 billion RMB; founded 2025; founder Xia Xiyuan; full-stack
  neutral-atom machines, defect-free array of up to 2,310 physical qubits.
- funding_usd_bn 0.14 is Dealroom's stated USD figure ("tops $140M"); 36Kr gives only "exceeding 1 billion RMB". A
  human may prefer null with the RMB total in funding_note.
- No website found in the time available (website null); HQ pinned at Hangzhou city centre (known_pins.tsv value);
  no street address. Both articles also say the founder did doctoral work under Anton Zeilinger at Heidelberg/MPQ,
  which looks garbled (Zeilinger is in Vienna); left out of the record.

## KOSDAQ / TSE listed pure plays (task lead 2)
- Web searches used: 3 of 4 (KOSDAQ quantum list; TSE quantum pure play; late-2026 quantum rounds).
- KOSDAQ names surfaced (from one third-party tracker, entangledfuture.com, whose robots.txt disallows us, so its pages
  were not read): Dream Security, CATIS, ICTK, RaonSecure, Woorinet, ATON, ITCEN PNS, AXGATE, Green Optics, Sensorview.
  ICTK and Axgate were rejected before. Own sites read: Dream Security, RaonSecure, Green Optics (rejected: quantum not
  the main business). Woorinet's robots.txt gave no answer. Not reached: CATIS, ATON, ITCEN PNS, Sensorview, Uriro
  (uriro.com returned an empty page) - all security, network or component makers with a PQC/quantum line per the tracker,
  so unlikely pure plays.
- TSE: TOYO Corporation (IQM partner; quantum is one of ~12 segments, rejected) and Quantum Solutions (robots.txt no
  answer; AI data-centre business) - no TSE-listed quantum pure play found.
- Montana Instruments (a "not reached" lead from wave 1): site read, no notability figure; rejected.

## Not reached / leads
- Other names from the searches that are already held: ORCA (Series B GBP 32M, 2026-12-17), planqc (Series B first
  stage, 2026-12-03), Oratomic. A human may want ORCA's funding figures refreshed.
- Small unchecked names: Qubitcore (Okinawa), Miraex, QC Design, Xairos, Alea Quantum, A*Quantum, Q*Bird.

## Youzheng Quantum (new, criterion 3 borderline)
- 36Kr English (eu.36kr.com/en/p/3923194941156997, dated 2026-08-03, read 2026-12-20; headline calls it "Unitary
  Quantum"): Hefei Youzheng Quantum Technology Co., Ltd. closed a Series A of "several hundred million yuan" led by
  Shenzhen Venture Capital Group, under four months after its Pre-A; trapped-ion QCCD machines.
- For a human: criterion 3 rests on reading "several hundred million yuan" as at least ~200M RMB (about US$28M, over
  the US$20M single-round bar). No USD figure or total is stated, so funding_usd_bn is null and confidence low.
  No website, founding year or founders found in the time available; Hefei city pin. Drop it if that reading is
  too generous.

## More not reached
- Zhongwei Daxin: Chinese quantum measurement-and-control firm (founded 2017; Series B of several hundred million
  yuan, 36Kr 2026-08-25, eu.36kr.com/en/p/3954561144683657); founder Zeng Genghua per the article; its legal name and HQ city were not found in the article
  extract read; next lead.
- Logic Bit (Pre-A+ of hundreds of millions of yuan, March 2026, per a search summary of 36Kr) and Fuxi Quantum (36Kr
  2026-06-25) not checked. 36Kr's English site (eu.36kr.com) allowed us and was a good source for Chinese rounds.
- Web searches used: 4 of 4.

## Results
- raw.jsonl: 3 records (Quantum Secure Encryption, MatriQ, Youzheng Quantum). Checker: 0 issues.
- rejected.tsv: 7 rows (Dream Security, RaonSecure, TOYO Corporation, Green Optics, Quantum Solutions, Woorinet, Montana Instruments).
- Finished 08:14 UTC.
