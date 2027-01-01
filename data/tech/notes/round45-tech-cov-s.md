# Wave 52: tech_cov_s (continuation of wv51/tech_cov_r)

Started about 12:43 UTC (17 minutes before the 13:00 deadline), finished about 12:51 UTC. No background processes.
Web searches used: 2 of 2 (Yanolja valuation; Karrot valuation). Every web request went through tools/t.py's get().

## Outcome
- raw.jsonl: 2 records (Jamf, Karrot). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 9 lines (plus header). None is a firm "below the bar" call: Discord, Yanolja, Tuya and Hi Sun are not
  settled; Kakao Mobility, Sky Mavis, Akulaku, Duolingo and Doximity were not reached.
- review.jsonl: none.

## How the bar was met
- Jamf: bar 2 (private, valued at USD 2bn or more at a share sale since 2021). Its own press release (29 Oct 2025)
  says Francisco Partners 'will purchase all the outstanding shares ... valued at approximately $2.2 billion' and that
  Jamf keeps its HQ in Minneapolis. en Wikipedia gives 'Type Private', 'Owner Francisco Partners' and completion on
  30 Jan 2026.
- Karrot (Danggeun Market): bar 2. KED Global (18 Aug 2021) says the valuation rose 'to $2.6 billion' ('around 3 trillion
  won ($2.6 billion)'). Asia Economy (18 Aug 2021) says 'the company was valued at 3 trillion KRW' in the Series D.

## Borderline calls for a human
- Jamf: (1) the $2.2bn is a take-private price, not a funding round. I counted it as a share sale (every share was
  bought). (2) The deal completion and 'private' status come from Wikipedia, whose citation for completion is
  BusinessWire (barred). The firm's own 2026 press releases no longer carry the 'NASDAQ: JAMF' tag that the
  October 2025 release has. (3) Founded: Wikipedia says 2002, but jamf.com/about says Zach Halmstad 'co-founded Jamf in
  2000'. I used 2002 and quoted both in sources. (4) Employees left null. Wikipedia gives 2,700 (2024), citing the
  firm's Purpose and Impact Report 2024 PDF, but I didn't read that PDF, so I couldn't rule out a floor ('2,700+').
  (5) HQ only. jamf.com/about/offices and /about/locations answer 404, and the careers page names no cities.
- Karrot: (1) The founders list is only Kim Yong-hyun, because KED calls only him co-founder. Asia Economy calls Kim
  Yong-hyun and Kim Jae-hyun co-CEOs. (2) The HQ city (Seoul) comes from the footer address on about.daangn.com,
  '서울특별시 구로구 디지털로 300 10층 (당근서비스)'. The '(당근서비스)' label may mean a subsidiary, so I left out the
  street address and used a city pin. (3) Founded left null: none of the pages read states it. (4) The USD figure ($2.6bn) is
  KED's conversion of 3 trillion won.

## Blocked or refused
- businesswire.com: barred (standing bar), so nothing was sent.
- investors.duolingo.com: robots.txt answered 403. Nothing else was sent there.
- m.kedglobal.com/newsView/ked202107150012: 404.
- refused_hosts.txt: no domain was marked refused this wave.

## Not reached / still open
- Tuya (2391) and Hi Sun (0818): their HKEXnews annual reports are PDFs. tools/t.py's get() decodes bodies as text, so
  it can't fetch a PDF intact, and the wave-51 script used its own curl call for that, which is no longer allowed.
  A later wave needs a binary-safe get() in t.py (for example a get_bytes that makes the same checks).
- Discord: the only valuation source ($15bn, Sept 2021) is Bloomberg (robots-barred for us). It has 501 staff, below
  bar 3. If its 2026 IPO happens, bar 1 may apply.
- Yanolja: only hedged valuation wording ('may top 10 trillion won') found. Kakao Mobility, Sky Mavis and Akulaku
  still need allowed valuation sources (web searches).
- Duolingo and Doximity: only intra-2025 peaks would qualify, and they need a non-SEC dated source.
- Also from earlier waves: PowerSchool (own site on the never-contact list), Euronet, Western Union, Vipshop, iQIYI.

## Files
- scripts/d1-d3.py (Discord), w1.py (Wikipedia infoboxes), j1-j9.py (Jamf), y1.py (Yanolja), k1-k2.py (Karrot),
  wr1.py and wr2.py (writers). Fetch extracts are in d1.out, d2.out, w1.out, j1.out, j4.out, j5.out, j8.out, j9.out,
  y1.out, k1.out and k2.out. No raw downloads are kept.
