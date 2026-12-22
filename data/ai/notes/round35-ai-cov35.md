# ai_cov35, wave 32 (2026-12-20, 08:58-09:12 UTC)

Output: `raw.jsonl` (5 records: Taktile, /dev/agents, Hone, Daydream, Tacto), `rejected.tsv` (29 lines plus header).
`python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Web searches: 3 of 3 (/dev/agents seed, Daydream seed, Tacto
round). Search snippets from aggregators (Tracxn, Dealroom, Preqin, Bounce Watch, Sacra) were not used as sources.
No barred hosts fetched. No raw pages kept (only robots files in dl/robots). Scripts in `work/`: p.py (Index slug ->
site -> facts probe), md.py (Index slug -> site + meta description), tx.py (keyword extracts), tail.py (text after a
marker), k.py (name check vs known_*.tsv and prior outputs), b.py/j.py/l.py (from wave 31, path changed).

The TASK's "continuation" leads (Radical slugs, Kleiner domains, Lux) were all handled by wave 31 (written or in
prior-rejected-wave31.tsv), so this round went to the "Not reached" list: Index Ventures portfolio
(indexventures.com/companies/, server-rendered, 300+ slugs; each company page links the firm's site).
Air Street's portfolio (airstreet.com/portfolio) was listed too: every AI-looking name there is already known or in
prior outputs/rejects.

## Sources and reliability
- Taktile: taktile.com/newsroom release (NEW YORK, June 22 2026): "$110 million Series C", led by Growth Equity at
  Goldman Sachs Alternatives; boilerplate "Founded in 2020 ... With offices in New York, Berlin, London, São Paulo, and
  Iași, the company has raised $184M". Founders from taktile.com JSON-LD and /about ("Co-Founder and CEO", "Co-Founder
  and President"). Ashby `taktile`: 46 postings (New York 19, Berlin 16, São Paulo 5, London 5, Iași 1).
- /dev/agents: siliconangle.com 2024-11-26: "$56 million in seed funding", led by Index, co-led by CapitalG; co-founders
  David Singleton (CEO), Hugo Barra, Ficus Kirkpatrick, Nicholas Jitkoff. HQ from automationtoday.net ("The San
  Francisco-based company"). sdsa.ai lists the same four people.
- Hone: hone.com site-wide banner "Hone Raises a $60M Seed from Benchmark and Index Ventures"; JSON-LD gives San
  Francisco address and founders Moritz Stephan, Carlo Kobe, Oliver Brady; announcement post dated Aug 12 2026.
- Daydream: siliconangle.com 2024-06-20 ("$50 million in seed funding", co-led by Forerunner and Index; "co-founded by
  Chief Executive Julie Bornstein"); prnewswire release dateline NEW YORK, July 29 2026 (Powered by Daydream).
- Tacto: tacto.ai release (Munich, Dec 12 2023): "raised €50 million" from Sequoia and Index; "founded in 2020 by
  André Petry, Nico Bentenrieder, and Johannes Groll"; Ashby `tacto`: Munich 28, Chicago 2.
- Pins: all from ../known_pins.tsv with region matched (Berlin, New York NY, London England, São Paulo, Iași County,
  San Francisco CA, Munich Bavaria, Chicago IL).

## Borderline calls for a human
- Taktile: AI-native? It sells an "Agentic Decision Platform" for banks/insurers (started as ML decisioning); filed
  applied_ai like Zest AI. HQ: JSON-LD address is Berlin (Torstrasse 177, legal name Taktile GmbH), but the Series C
  release is datelined New York and NY has the most postings. I chose Berlin; New York is defensible.
- /dev/agents: no public product seen yet; included on criterion 3 ($56M seed). Founded year not stated.
- Hone: funding date not on the banner; the Aug 12 2026 post is the likely announcement. Founded year unknown.
- Daydream: HQ New York from a 2026 press-release dateline only. Founders listed as "Julie Bornstein, and others"
  (source says she co-founded it and the founding team includes others, unnamed).
- Tacto: €50M (Dec 2023) taken as meeting the $50M bar (about USD 54M at the time); "more than 40 people" (2023) is
  below the headcount bar so employees left null. Chicago office rests on 2 Ashby postings. AI-native call is
  borderline (AI-based procurement software).
- Duvo (rejected): "~50 people across Europe & the US" and a $32M Series A; an approximate 50 was not taken as 50+.

## Not reached
- Index slugs not reviewed for AI fit: the A-M range was only partly scanned (names checked against known data; many
  are fintech/consumer). Possible leads: Natoma, Glow, Duna (Vetted and Ando checked and rejected).
- Resistant AI and DeepScribe pages gave no figures; a news check could still find a qualifying round.
- Lightspeed leftovers (Mito AI, Neoflo.ai, NextBillion.ai, punctua), General Catalyst, Khosla, Bessemer portfolios.
