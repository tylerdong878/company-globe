# quantum_profiles (wave 8): notes

`review.jsonl` holds 40 update records covering 40 of the 74 target firms with gaps. 39 come from `work/build.py` and SandboxAQ was appended separately. The checker (`python ../check.py review.jsonl quantum`)
reports 0 issues. Pages were read on 2026-12-14. Web searches used: 0.

## Method and sources (how reliable each was)
- **Firms' own sites** (`work/crawl.py`): each target's homepage plus up to 7 linked about, team, contact, locations,
  careers and product pages. All requests went through `tools/t.py`, which checks robots.txt first. This was the main source
  for founders, products, offices and stated headcounts. Reliable. Page texts went to `dl/text/` and were deleted after parsing.
  - Skipped because round 1 found them blocked: psiquantum.com, projecteleven.com and planqc.eu (robots disallow us),
    alice-bob.com and quantummotion.tech (bot challenge), quantum-machines.co (403) and global.fujitsu (429).
    cisco.com returned 403. China Telecom Quantum Group has no website in our data.
- **Investor sites** (these count as the firm's own): IonQ's 2025 Annual Report PDF on s28.q4cdn.com gives 1,132 staff
  (31 Dec 2025). Infleqtion's 10-K on ir.infleqtion.com gives 205 (31 Dec 2025). Arqit's 20-F on ir.arqit.uk gives 79 UK and
  12 US full-time staff (30 Sep 2025). Rigetti's investors.rigetti.com returned 403. QCi's investor page links only to
  sec.gov, which we can't use.
- **UK Companies House**: search, filing history, then the iXBRL accounts (`format=xhtml&download=1`).
  - Average headcounts: Nu Quantum 65 (period to 31 Dec 2025), Phasecraft 36 (year to 28 Feb 2026, UK company only)
    and PQShield 62 (group, 2024). PQShield's record uses the newer "100+ experts" figure from its own site.
  - OQC, Quantum Motion, Universal Quantum, Riverlane and Arqit Limited file PDF-only accounts. OQC's PDF had no
    headcount text, and the Quantum Motion and Universal Quantum PDFs were damaged or image-only.
- **Wikipedia** `/wiki/` infoboxes: used for Multiverse's founders. Most other targets have no English article (404).
- **Geocoding**: the US Census geocoder matched house numbers for Waltham (Zurich Instruments), Albuquerque (QuEra), Milpitas
  (QpiAI) and Monarch's San Diego HQ (10150 Meanley Dr). It found no match for QuEra's 5700 Rivertech Ct, Riverdale, so that
  office has a city pin. Every other new office has a city-centre pin, reused from the same city's pin elsewhere in our
  datasets, which come from the cities' English Wikipedia pages. The street address is kept in `address`.

## Borderline calls for a human
- **"N+" headcounts recorded as N** (the dataset already does this for IQM, Pasqal and Bluefors): Quantinuum 640+,
  D-Wave 375+, Xanadu 350+, Horizon 50+, Quandela +150, PQShield 100+, Qblox 150+, Quantum Art 90+ and Photonic 190+.
  Round 1's US agent left Xanadu and D-Wave empty on purpose. D-Wave's JSON-LD says 500 but its about page shows "375+".
  Photonic's about page says "more than 160" but its careers page says "190+", and I used the careers figure.
- **Arqit employees 91** is the sum of the 20-F's UK (79) and US (12) full-time counts. The 20-F gives no single total.
- **Phasecraft 36** is the UK company's average only. The accounts exclude its US subsidiary, and Wikipedia says 40 (2025).
- **"and others" in founders**: added where the founders come from individual "Co-founder" titles on a team page (Quobly,
  Qblox, Quantum Art, Multiverse) and for eleQtron, whose news names a third co-founder, Christof Wunderlich. Algorithmiq's
  page has a complete "Co-founders" section, so its list has no "and others".
- **Bose Quantum founders** are given in pinyin (Wen Kai, Ma Yin). The source gives them as 文凯 and 马寅.
- **Quantum Design Oxford founded 1959**: the site says this, but it is the Oxford Instruments lineage. The business
  was Oxford Instruments NanoScience until Quantum Design bought it in 2026.
- **C12 funding**: its about page states only a euro total (more than €25m), so `funding_usd_bn` stays empty and the euro
  figure is in `funding_note`.
- **SandboxAQ funding**: The Quantum Insider (2025-07-15) says total funding is 'nearly $1 billion', a figure that includes a $95m
  secondary sale. Because it is approximate, it is in `funding_note` only, and `funding_usd_bn` stays empty. Founded is set to 2022, the year it spun out of Alphabet.
- **The Quantum Insider REST search** (`work/tqi.py`; robots allow it, and its 10 s crawl delay was honoured) ran 16
  queries for stated funding totals. Its other hits were round sizes, not company totals: Nord Quantique's Series A reached
  US$64m and Qolab's Series B $54.2m. No total was found for PsiQuantum, QuEra, Atom Computing, Photonic, OQC, Quantum Motion,
  QuantWare, Qblox, Universal Quantum, PQShield, Maybell, Multiverse or Riverlane.
- **Arqit products** are the three product lines on its site menu. Its quantum-satellite plans are no longer shown.

## Not reached or left empty
- Founders for Quantinuum (a 2021 merger of Honeywell Quantum Solutions and Cambridge Quantum), Archer, CIQTEK, Quantum
  Brilliance, Maybell, QuamCore (its page names a CEO, CTO and a "Scientific Founding Member", but no co-founders), Nord
  Quantique, SandboxAQ (Wikipedia's page now redirects to Jack Hidary's biography) and Photonic (its about page names
  Stephanie Simmons and Michael Thewalt but doesn't call them founders).
- TuringQ's founder: its page says Prof. Jin Xianmin (金贤敏) founded the university research centre in 2014, but it
  doesn't say he founded the company, so I left founders empty.
- Qubit Pharmaceuticals: its founders section did not parse from the saved text. The site says "$25m+ raised" next to
  team statistics. That figure is ambiguous, so it is not used. "Since our inception in 2021" conflicts with other
  reports of a 2020 founding, so founded stays empty.
- Products for Pasqal, Diraq, Classiq, Quobly, Phasecraft, Quantum Brilliance, Quantum Art, QuamCore and Photonic: none
  of the pages I read named a product.
- Employees for Rigetti (IR site 403), QCi (sec.gov only), the Chinese listed firms (annual reports not fetched), OQC and
  Quantum Motion (PDF-only accounts).
- Big-company units (IBM, Microsoft, Google, AWS, Cisco, Fujitsu, Toshiba): nothing new. Their sites give no unit headcount
  and no unit office list.
