# Wave 59: tech_cov_z (continuation of wv58/tech_cov_y)

Started at 15:11 UTC. Stopped at 15:23 UTC, when the coordinator said to wrap up (usage limit). Every web request
went through tools/t.py (get(), greenhouse not reached). I ran no prior-tools script: scripts/pg.py is a copy of the
wave 58 pg.py with its path pointed at this folder (checked with grep), and sm.py, links.py, miss.py, wr1-wr2.py and
rej.py are new. Extracts are in scripts/s1-s17.out. I used 0 of 2 web searches. I started no background processes.

## Outcome
- raw.jsonl: 2 records (Chainalysis, Just Eat Takeaway.com). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 13 lines plus the header.
- review.jsonl: none.

## Sources and how reliable they were
- The Block (www.theblock.co) answers us and its post sitemaps (sitemap_tbco_post_type_post_0..35.xml) list every
  article slug. Scanning the slugs for crypto valuation headlines was the most useful route this wave. Leads from it
  are in scripts/s2.out and s4.out.
- Chainalysis: $4.2bn valuation (June 2021) and $2bn (March 2021) are from The Block headlines. HQ (114 Fifth Avenue,
  New York), founders and founding year are from the en Wikipedia infobox and lead. The Dubai office is Wikipedia's
  May 2024 regional-HQ statement.
- Just Eat Takeaway.com: its own newsroom (joint Prosus/JET releases of 2 and 17 October 2025) gives
  'headquartered in Amsterdam' and the Prosus deal (198,371,989 shares, aggregate value about EUR 4.03bn, 98.19%).
  The street address is the home-page contact block 'International headquarters ... Piet Heinkade 61'. Founder and
  founding year are from en Wikipedia.
- Both records use city pins from ../known_pins.tsv. The Netherlands has no allowed geocoder, and I did not geocode
  the New York street address because it comes only from Wikipedia.

## Borderline calls for a human
- **Just Eat Takeaway.com notability:** it clears bar 2 only through the October 2025 sale to Prosus (EUR 4.0bn, well
  over USD 2bn), as Melio cleared it through its sale to Xero. No headcount was found: Wikipedia's infobox has none,
  and the investor reports page now redirects. Parent is set to Prosus. It recruits under its own brand
  (careers.justeattakeaway.com). Products are left empty because I read no brand list.
- **Chainalysis category:** fintech (crypto compliance and investigation software), following Fireblocks. security
  would also fit. The May 2022 $8.6bn valuation (The Block, citing The Information) was not used. Wikipedia's 900
  employees (2023) cites Forbes and Bloomberg Tax, so employees is null. Products are empty (none read). The HQ
  comes only from Wikipedia. Chainalysis's own company and careers pages name no headquarters.
- **Zynga:** I was working on it at wrap-up. The HQ is settled (San Mateo, from Wikipedia; its own site says
  'headquartered in California'), but the $12.7bn Take-Two deal value was read only on Wikipedia, which cites Reuters.
  Next step: Take-Two's own completion release, then the Greenhouse board 'zyngacareers', which is linked from
  zynga.com.

## Blocked or refused
- starlingbank.com: /about/ answered, then /sitemap.xml returned HTTP 403. t.py marked the domain refused.
- sabre.com: bot-check page on /about/. t.py marked it refused.
- www.justeattakeaway.com/investors/... now redirects to the home page. Its sitemap.xml is 404.

## Not reached
- Zynga (see above), Activision Blizzard (Microsoft subsidiary; HQ and headcount not read).
- Leads with a valuation but no stated HQ: Blockdaemon ($3.25bn, Jan 2022) and Chipper Cash ($2bn, Nov 2021).
- From the wave 58 list, still open: Aptos Labs (no USD 2bn+ valuation on The Block), Mysten Labs, Ava Labs, Clip,
  Qi An Xin, Discord, Framer, Supabase, Remote. Jeeves's HQ is now conflicting: an article it lists says Mexico.
- Other unscreened names from my miss.py screen: SmartNews (needs its 2021 funding release; its news URLs are
  numeric), Ola, Bandai Namco (likely out: toys may be its largest line), Barracuda (needs the KKR deal value),
  HashiCorp (IBM-owned; check whether it still recruits under its own brand).

## Files
- scripts/ (fetch scripts and .out extracts). No raw downloads are kept, and dl/robots was cleared.
  refused_hosts.txt (starlingbank.com, sabre.com) is kept.
