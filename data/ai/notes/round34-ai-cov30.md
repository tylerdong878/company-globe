# ai_cov30, wave 31 (2026-12-20, 08:28-08:36 UTC)

Output: `raw.jsonl` (3 records: Emerald AI, Orbital Industries, Zest AI), `rejected.tsv` (46 lines plus header).
`python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Web searches: 4 of 4 (Orbital funding, Vizcom funding,
Summation funding, Aera funding). No barred hosts fetched; search snippets from CB Insights/Crunchbase/PitchBook/
Tracxn/GeekWire/TechCrunch were not used as sources. No raw pages kept (only robots files in dl/robots).
Scripts in `work/`: g.py, b.py (from wave 30, tools path changed), l.py (link + JSON-LD lister), r.py (radical.vc
portfolio slug -> external domain), j.py (JSON-LD printer).

## Sources and reliability
- Emerald AI: emeraldai.co/blog/emerald-ai-raises-150-million-series-a (firm release, WASHINGTON, D.C., Aug 25 2026):
  "$150 million ... Series A financing at a valuation of $1.05 billion", co-led by Energize Capital and DCVC;
  emeraldai.co/company: "Dr. Varun Sivaram CEO and Founder". No job board (greenhouse/lever/ashby 404).
- Orbital Industries (formerly Orbital Materials): thenextweb.com (2026-05-28): "London-and-San-Francisco
  AI-materials startup formerly known as Orbital Materials, has raised $50m in a Series B led by Plural", "founded
  in 2022 by chief executive Jonathan Godwin ..., chief technology officer James Gin-Pollock and chief operating
  officer Daniel Miodovnik"; tech.eu same day; orbitalindustries.com/news (Orb-v4, OrbMol-v4, CurieOS);
  Ashby `orbitalindustries`: 7 postings (London 4, San Francisco 3).
- Zest AI: zest.ai/about-us: "headquartered in Burbank, California", "2009 ... Founded as ZestFinance Inc.";
  zest.ai press release (BURBANK, Dec 13 2024): "$200 million growth investment" from Insight Partners.
- Pins: Washington DC, London (England), San Francisco CA, Burbank CA from ../known_pins.tsv (region matched).
- radical.vc/portfolio/<slug>/ pages give each company's website (used for the 12 remaining Radical names).
- lsvp.com/companies.md and lsvp.com/companies/<slug>.md: reliable for website/founded year; its "Founders" field
  can list a later CEO (Zest AI lists Mike de Vere), so not used for founders.

## Borderline calls for a human
- Emerald AI: HQ Washington DC taken from the release dateline only; founded year not stated; funding_usd_bn null
  (no stated total). Category ai_infra (AI data-centre power flexibility software).
- Orbital Industries: our data already has "Orbital" (London, legal AI, orbital.tech), a different firm. HQ London
  chosen because tech.eu covers it as European and London has most postings; TNW says "London-and-San-Francisco".
  The $50M Series B alone meets criterion 3; earlier $16M Series A (Feb 2024) not added (no stated total).
- Zest AI: founders left empty. The about page says it was founded as ZestFinance "by executives from CapitalOne and
  Google" without names; the Dec 2024 release calls Mike de Vere "Founder and CEO", which conflicts with the usual
  account (Douglas Merrill founded ZestFinance). A human should pick. Category applied_ai (AI credit underwriting).
- Nabla Bio (rejected): AI protein design, Cambridge MA; name close to our "Nabla" (Paris). Bar not shown in time.
- Aera Technology (rejected): Mountain View HQ (707 California Street, JSON-LD), offices listed on its careers page
  (SF, Mountain View, Bucharest, Cluj-Napoca, Paris, Munich ...), Lever board 21 postings incl. Pune 7. Aggregators
  put headcount at 200-440 but the firm states none; last disclosed round 2019. If a firm-stated headcount turns up,
  it is a ready record.
- Gyde ($60M launch round led by Lightspeed, AI-native insurance brokerage that buys agencies) and Modus ($85M,
  'AI-native audit firm' buying audit firms), both rejected as services roll-ups; the owner may decide otherwise.
- Vizcom (rejected): $27M Series B Oct 2025 led by Radical; $52M totals only on aggregators.

## Not reached
- Lightspeed AI-looking names not probed: Mito AI, Neoflo.ai, NextBillion.ai, punctua (doubleAI not in the list).
  Home-page-only checks (no about/news pages) for TreeX, Dialogue AI, Eagle, Stacks AI, Reindeer AI, LogicFlo, Manex,
  Beacon Software: a deeper look at their news pages could still find a qualifying round.
- Index Ventures, General Catalyst, Bessemer portfolios (JS-built), Greylock/Accel (robots-barred), Air Street.
- Wave-15 leftovers (Founders Fund leads, a16z names after Inductive Bio, Letta, Ello, Undermind, Scite, Handshake AI)
  were in earlier waves' outputs/rejects; not revisited.
