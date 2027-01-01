# Wave 60: tech_cov_aa (continuation of wv59/tech_cov_z)

Started 17:02 UTC. Stopped 17:13 UTC, when the coordinator said to wrap up (usage limit). Every web request went
through tools/t.py (get(), greenhouse(), census(), wiki(), pdf_text()). I ran no prior-tools script: scripts/pg.py
is a copy of the wave 59 pg.py with its tools path pointed at this folder (checked with grep). u1-u8.json are URL
lists, s1-s7.out extracts, wr1-wr3.py writers. I used 1 of 2 web searches (to find Take-Two's Zynga releases). I
started no background processes that are still running (one pg.py run was backgrounded inside a shell call and
finished with DONE).

## Outcome
- raw.jsonl: 3 records (Activision Blizzard, Zynga, Cornerstone OnDemand). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 4 lines plus the header (HashiCorp, Blockdaemon, Chipper Cash, Darktrace).
- review.jsonl: none.

## Sources and how reliable they were
- Activision Blizzard: its official newsroom's about page (newsroom.activisionblizzard.com/about) says 'Activision
  Blizzard is headquartered in Santa Monica, Calif.'. The $68.7bn value is from Microsoft's own release of
  18 January 2022 (news.microsoft.com). Its newsroom post of 13 October 2023 says all approvals to close were in hand.
  The October 13, 2023 completion date and the founding year (2008) are from en Wikipedia. Offices are cities with 2+
  postings on careers.activisionblizzard.com (Phenom facets, 32 postings), which the about page links.
- Zynga: the joint Take-Two/Zynga release on zynga.com (10 January 2022) gives the enterprise value of about
  $12.7bn and 'headquartered in California'. The contact page gives 1200 Park Place, San Mateo (the TASK said the
  San Mateo HQ is settled). The completion in May 2022 and the five founders are from en Wikipedia. Offices are from
  the Greenhouse board zyngacareers (30 postings), which zynga.com/jobs/locations links. The US Census geocoder found
  no match for 1200 Park Place, so the HQ has a city pin.
- Cornerstone OnDemand: its own releases give the $5.2bn enterprise value (5 August 2021) and Clearlake's
  completion (15 October 2021). Its contact page says 'Worldwide corporate headquarters 1601 Cloverfield Blvd, Suite
  600 South, Santa Monica' (Census street match) and lists 26 offices. I kept 15. Founders are from en Wikipedia.
- Take-Two's IR host (ir.take2games.com) now redirects to www.take2games.com/ir/press-releases, which no longer
  has the 2022 Zynga releases. Its old /node/.../pdf links answered 502, so I did not go back to that host.

## Borderline calls for a human
- All three records pass bar 2 only through an acquisition since 2021 (Microsoft $68.7bn, Take-Two $12.7bn,
  Clearlake $5.2bn), as Melio and Just Eat Takeaway.com did. Activision Blizzard and Zynga have parent set (Microsoft,
  Take-Two Interactive) and recruit under their own brands. Cornerstone has no parent set because it is PE-owned.
- Employees are null for all three. The figures I found were approximate: Microsoft's 'nearly 10,000' (2022),
  Zynga's 'nearly 3,000' (2022), and Wikipedia's 17,000 (Activision Blizzard), 2,952 (Zynga) and 'Approx. 3,000'
  (Cornerstone), whose cited sources I did not open.
- Activision Blizzard's HQ wording is on an undated about page that still says 'NASDAQ: ATVI', so it was written
  before the acquisition. Its careers board has only 32 postings and may be partial: Blizzard and King may hire
  through other boards. Offices are Santa Monica, Raleigh, Middleton (Wisconsin), Los Angeles, Vancouver, Warsaw and
  Malmö. Sherman Oaks (3 postings) and Playa Vista (2), both parts of Los Angeles, were not added as separate offices.
- Zynga's Austin office rests on 1 Austin-only posting plus 5 postings that list Austin among other cities.
- Cornerstone's products are the names in its site footer's PLATFORM list (Saba, SumTotal, TalentLink, Skill
  Passport). Dublin (California) is a listed office but was left out because known_pins.tsv has no pin for it.

## Blocked or refused
- hashicorp.com: HTTP 429 on /en/careers. t.py marked it refused (refused_hosts.txt).
- ir.take2games.com: 502 on /node/28766/pdf and /node/28346/pdf. pdf_text on a static-files PDF returned nothing.

## Not reached
- From the wave 59 list, still open: Mysten Labs, Ava Labs, Aptos Labs, Clip, Qi An Xin, Discord, Framer, SmartNews,
  Barracuda, Ola. Remote and Supabase are held for a human. Chainalysis is out per the wave 59 merge.
- New leads I screened (none is in known_*.tsv), not yet researched: EngageSmart (Vista take-private, about $4bn,
  2024), Pluralsight (Vista, $3.5bn, 2021), athenahealth (Bain/H&F, 2022; health IT, so scope needs a call),
  KnowBe4 (the Vista announcement with the deal value is still unfound), Verint and Olo (Thoma Bravo deals of about
  $2.0bn: borderline). The sitemap fetch for EngageSmart, Pluralsight and athenahealth (scripts/u8.json) did not run.
- Informatica (Salesforce) and Splunk (Cisco; cisco.com is barred) look absorbed or unreachable.

## Files
- scripts/ (pg.py, u*.json, s*.out, wr1-wr3.py). No raw downloads are kept, and dl/robots was cleared.
  refused_hosts.txt (hashicorp.com) is kept.
