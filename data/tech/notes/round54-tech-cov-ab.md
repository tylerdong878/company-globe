# Wave 61: tech_cov_ab (continuation of wv60/tech_cov_aa)

Started 17:26 UTC. Stopped 17:40 UTC, when the coordinator said to wrap up (usage limit). Every web request went
through tools/t.py (get(), greenhouse(), ashby(), lever(), census(), wiki()). I ran no prior-tools script:
scripts/pg.py is a copy of the wave 60 pg.py with its tools path pointed at this folder (checked with grep). show.py,
esc.py, links.py, wk.py, gl.py (GLEIF), geo1.py/geo2.py and wr1-wr3.py are new. Extracts are in scripts/s1-s13.out.
I used 2 of 2 web searches (to find the KnowBe4 and Pluralsight deal releases). I started no background processes.

## Outcome
- raw.jsonl: 3 records (KnowBe4, Pluralsight, Mysten Labs). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 10 lines plus the header (EngageSmart, Discord, Framer, Clip, SmartNews, Barracuda, Qi An Xin,
  Ava Labs, athenahealth, Olo).
- review.jsonl: none.

## Sources and how reliable they were
- KnowBe4: Vista's own copy of the October 2022 Business Wire release (vistaequitypartners.com/news/...) gives the
  deal 'valued at approximately $4.6 billion on an equity value basis'. KnowBe4's own release of Feb 1, 2023 gives
  the completion. No KnowBe4 page calls Clearwater its headquarters. The HQ comes from GLEIF (LEI
  64883ZJ0RS5039H4PN24, ACTIVE/ISSUED, updated 2026-12-08: headquarters address 33 N. Garden Avenue, Suite 1200,
  Clearwater). The contact page lists Clearwater first among 14 locations, which are the offices. Census street
  matches for Clearwater, Arlington and New York. The other pins are city pins from known_pins.tsv.
- Pluralsight: its offices page says 'Corporate Headquarters ... Westlake, TX 76262' and lists Dublin. Its own Dec 13,
  2020 release gives Vista's deal 'valued at approximately $3.5 billion'. The April 2021 completion and the four
  founders come from en Wikipedia. The Census geocoder found no match for 1500 Solana Blvd (current, ACS2026 and
  Census2020 benchmarks), so Westlake has the city pin from its en Wikipedia page.
- Mysten Labs: its news page says 'Headquartered in Palo Alto, CA' and 'Founded in 2021'. The Block (2022-09-08)
  says it 'has closed a $300 million fundraise at a valuation that tops $2 billion'. The Block's post sitemaps were
  again the best route to crypto valuation headlines.
- GLEIF's API needs its brackets URL-encoded (filter%5Bfulltext%5D): unencoded, curl returns status 0.

## Borderline calls for a human
- KnowBe4 and Pluralsight clear bar 2 only through take-private deals (Vista, $4.6bn completed Feb 2023; $3.5bn
  announced Dec 2020 and completed April 2021), as Cornerstone and Zynga did. Pluralsight's agreement predates 2021,
  but the share sale closed in April 2021. Since August 2024 it has been owned by a Blue Owl-led lender group, so
  parent is null.
- KnowBe4's HQ rests on the GLEIF headquarters address (a register), not on a page of its own that says
  'headquarters'. Its release datelines say 'TAMPA BAY, FL'.
- Employees are null for all three. The figures I saw were floors or dated: KnowBe4 had 1,000 employees in August 2020
  (timeline); Pluralsight's site says '1,000+', its 2020 release 'over 1,700', and Wikipedia gives 2,000 (2025)
  from a source I did not open; Mysten Labs says 'more than 150'.
- Mysten Labs: founders are left empty. Its about page names four co-founders (Evan Cheng, Adeniyi Abiodun, Kostas
  Chalkias, George Danezis) but not Sam Blackshear, whom The Block tags, so the list may be incomplete. Category is
  fintech (blockchain infrastructure; Blockchain.com is fintech in known_tech). Its products (Sui, Enoki, Seal) are
  names from its own sitemap and posts. Sui itself may count as the Sui Foundation's. Its only office is the HQ:
  the Ashby board has remote roles only.
- Pluralsight: products are empty (none read).
- SmartNews is now listed on the TSE Growth Market (676A). I rejected it, since bar 2 covers private firms only. A
  human may decide whether its 2021 private valuation still counts.
- Olo: Thoma Bravo's completed deal was 'approximately $2.0 billion in equity value'. Rejected because it does not
  clear the bar outright.

## Blocked or refused
- athenahealth.com: HTTP 403 on /sitemap.xml. t.py marked it refused (refused_hosts.txt).
- www.engagesmart.com: no robots.txt answer (ROBOTS_DENY(0)), so I stayed away.
- www.qianxin.com: no answer (status 0).

## Not reached
- Verint (Thoma Bravo, about $2.0bn: probably borderline like Olo), Ola (olacabs.com has no sitemap; no valuation
  source was tried), Aptos Labs (The Block slugs show only the $200m raise of March 2022). Remote and Supabase are
  held for a human. Chainalysis and HashiCorp stay out.
- Discord needs a solid source for a 2021 round valuation (its HQ and offices are settled: see rejected.tsv). Framer
  needs a stated HQ (its valuation is settled). Clip needs a valuation source.

## Files
- scripts/ (fetch scripts and .out extracts). No raw downloads are kept, and dl/robots was cleared.
  refused_hosts.txt (athenahealth.com) is kept.
